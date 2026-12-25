//BASIC API HELPER

const API_BASE = "https://imeneee.pythonanywhere.com";

function apiUrl(path) {
    if (path.startsWith("http")) return path;
    return `${API_BASE}${path}`;
}

function apiHeaders() {
    const token = sessionStorage.getItem("jwt");
    return token
        ? {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
          }
        : { "Content-Type": "application/json" };
}

async function api(endpoint, opts = {}) {
    const url = apiUrl(endpoint);
    const options = { headers: apiHeaders(), ...opts };

    let res;
    try {
        res = await fetch(url, options);
    } catch (err) {
        console.error("Fetch failed:", { url, err });
        throw new Error(
            "Backend unreachable (PythonAnywhere app may be paused) or CORS/network error."
        );
    }

    // --- Handle 401 properly ---
    if (res.status === 401) {
        const hasToken = !!sessionStorage.getItem("jwt");

        // If the user was trying to LOGIN and got 401 => wrong credentials
        if (endpoint === "/api/login") {
            const text = await res.text();
            // backend sends {"message":"Invalid credentials"} but text() is fine
            throw new Error(text || "Invalid credentials");
        }

        // If we had a token and got 401 => session expired
        if (hasToken) {
            alert("Session expired. Please log in again.");
            handleLogout(false);
            openLogin();
            throw new Error("Unauthorized");
        }

        // No token + 401 => just unauthorized access attempt
        const text = await res.text();
        throw new Error(text || "Unauthorized");
    }

    if (!res.ok) {
        const text = await res.text();
        throw new Error(text || `HTTP ${res.status}`);
    }

    if (res.status === 204) return {};
    return res.json();
}


function qs(id) {
    return document.getElementById(id);
}

// --------------------------
// GLOBAL STATE
// --------------------------
const elements = {
    pages: {
        home: qs("homePage"),
        library: qs("libraryPage"),
        category: qs("categoryPage"),
        subcategory: qs("subcategoryPage"),
        noteView: qs("notePage"),
        highYield: qs("highYieldPage"),

        questionBank: qs("questionBankPage"),
        questionSession: qs("questionSessionPage"),
        questionResults: qs("questionResultsPage"),
        questionBankAdmin: qs("questionBankAdminPage"),
        questionEditor: qs("questionEditorPage"),

        admin: qs("adminDashboard"),
        adminNotes: qs("adminNotesPage"),
        addNote: qs("addNotePage"),
        tools: qs("Guide"),
        ia: qs("iaPage"),
        about: qs("aboutPage"),
        
    },
    subcategoriesGrid: qs("subcategoriesGrid"),
    notesContainer: qs("notesContainer"),
    adminNotesContainer: qs("adminNotesContainer"),
    noteTitle: qs("noteTitle"),
    noteBody: qs("noteBody"),
    noteMeta: qs("noteMeta"),
    loginForm: qs("loginForm"),
    loginModal: qs("loginModal"),
    loginBtn: qs("loginBtn"),
    userMenu: qs("userMenu"),
    noteForm: qs("noteForm"),
    noteFormTitle: qs("noteFormTitle"),
    noteFormCategory: qs("noteFormCategory"),
    noteFormSubcategory: qs("noteFormSubcategory"),
    noteFormContent: qs("noteFormContent"),
    publishedCount: qs("publishedCount"),
    draftsCount: qs("draftsCount"),
    deletedCount: qs("deletedCount"),
    totalViews: qs("totalViews"),
};

let currentUser = null;
let currentSubscription = {
    plan: "free",
    status: "inactive",
    expires_at: null,
};

let siteFeatures = {};

let currentCategoryId = null;
let categoriesTree = [];
let flatCategories = [];   // {id, name, parent_id, path}
let adminNoteCache = {};   // id -> note
let editingNoteId = null;  // null = create mode
let hasUnsavedChanges = false;

let navStack = []; // stores view names like "library", "category", "subcategory", "noteView"


let savedEditorSelectionRange = null;
let styledSectionCounter = 1;
let activeSectionNumberElement = null;

function saveEditorSelection() {
    const editor = elements.noteFormContent;
    const selection = window.getSelection();

    if (!editor || !selection.rangeCount) return;

    const range = selection.getRangeAt(0);

    if (editor.contains(range.commonAncestorContainer)) {
        savedEditorSelectionRange = range.cloneRange();
    }
}

function restoreEditorSelection() {
    const editor = elements.noteFormContent;
    const selection = window.getSelection();

    if (!editor || !savedEditorSelectionRange) return false;

    selection.removeAllRanges();
    selection.addRange(savedEditorSelectionRange);
    editor.focus();

    return true;
}
function initToolbarSelectionProtection() {
    const toolbar = document.querySelector(".editor-toolbar");
    if (!toolbar) return;

    toolbar.addEventListener("mousedown", (e) => {
        const target = e.target;

        // Let inputs/selects work normally
        if (
            target.tagName === "INPUT" ||
            target.tagName === "SELECT" ||
            target.tagName === "TEXTAREA" ||
            target.closest("input") ||
            target.closest("select") ||
            target.closest("textarea")
        ) {
            saveEditorSelection();
            return;
        }

        // Buttons should not steal focus from the editor
        if (target.closest("button")) {
            e.preventDefault();
            saveEditorSelection();
        }
    });
}

function pushView(name) {
  const last = navStack[navStack.length - 1];
  if (last !== name) navStack.push(name);
}

function goBack(fallback = "library") {
  // remove current view
  navStack.pop();

  // go to previous view
  const prev = navStack[navStack.length - 1] || fallback;

  if (prev === "library") showLibrary();
  else if (prev === "category") switchView("category");
  else if (prev === "subcategory") switchView("subcategory");
  else if (prev === "noteView") switchView("noteView");
  else showLibrary();
}

// --------------------------
// THEME
// --------------------------
function toggleTheme() {
    const body = document.body;
    const current = body.getAttribute("data-theme") || "light";
    const next = current === "dark" ? "light" : "dark";
    body.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
}

function initTheme() {
    const saved = localStorage.getItem("theme");
    if (saved) {
        document.body.setAttribute("data-theme", saved);
    } else if (window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches) {
        document.body.setAttribute("data-theme", "dark");
    } else {
        document.body.setAttribute("data-theme", "light");
    }
}

// --------------------------
// AUTH
// --------------------------


async function handleLogin(e) {
    e.preventDefault();
    const email = qs("loginEmail").value;
    const password = qs("loginPassword").value;

    try {
        const data = await api("/api/login", {
            method: "POST",
            body: JSON.stringify({ email, password }),
        });

        if (!data.token) {
            alert(data.message || "Login failed");
            return;
        }

        sessionStorage.setItem("jwt", data.token);
        sessionStorage.setItem("user", JSON.stringify(data.user));
        currentUser = data.user;
        updateLoginUI();
        closeLogin();
        showAdminDashboard();
    } catch (err) {
        alert("Login error: " + err.message);
    }
}
async function handleSignup(e) {

    e.preventDefault();


    const username =
        qs("signupUsername")
            .value
            .trim();


    const email =
        qs("signupEmail")
            .value
            .trim();


    const password =
        qs("signupPassword")
            .value;


    const confirmPassword =
        qs("signupPasswordConfirm")
            .value;


    if (
        password !==
        confirmPassword
    ) {

        alert(
            "Passwords do not match."
        );

        return;
    }


    if (
        password.length < 8
    ) {

        alert(
            "Password must be at least 8 characters."
        );

        return;
    }


    try {

        const data =
            await api(
                "/api/signup",
                {
                    method: "POST",

                    body:
                        JSON.stringify({
                            username,
                            email,
                            password,
                        }),
                }
            );


        sessionStorage.setItem(
            "jwt",
            data.token
        );


        sessionStorage.setItem(
            "user",
            JSON.stringify(
                data.user
            )
        );


        currentUser =
            data.user;


        updateLoginUI();


        closeSignup();


        alert(
            `Welcome to ClinicalRoots, ${data.user.username}!`
        );


        showHome();

    }

    catch (err) {

        alert(
            "Sign up error: "
            + err.message
        );

    }

}

function updateLoginUI() {
    const stored = sessionStorage.getItem("user");
    currentUser = stored ? JSON.parse(stored) : null;

    const authButtons = qs("authButtons");

    if (!authButtons || !elements.userMenu) {
        return;
    }

    if (!currentUser) {
        // Visitor
        authButtons.classList.remove("hidden");
        elements.userMenu.classList.add("hidden");

        document.body.classList.remove("admin-logged-in");
        document.body.classList.remove("user-logged-in");

        return;
    }

    // Any logged-in account
    authButtons.classList.add("hidden");
    elements.userMenu.classList.remove("hidden");

    document.body.classList.add("user-logged-in");

    // ONLY administrators get admin UI
    if (currentUser.role === "admin") {
        document.body.classList.add("admin-logged-in");
    } else {
        document.body.classList.remove("admin-logged-in");
    }
}

// ==========================================================
// SUBSCRIPTION / ACCESS HELPERS
// ==========================================================

function getCurrentPlan() {
    if (currentUser?.role === "admin") {
        return "premium";
    }

    return (
        currentSubscription?.plan ||
        currentUser?.subscription?.plan ||
        currentUser?.subscription_plan ||
        "free"
    ).toLowerCase();
}


function hasActiveSubscription() {
    if (currentUser?.role === "admin") {
        return true;
    }

    return (
        currentSubscription?.status === "active" ||
        currentUser?.subscription?.status === "active" ||
        currentUser?.subscription_status === "active"
    );
}


function canAccessLevel(accessLevel = "free") {
    if (currentUser?.role === "admin") {
        return true;
    }

    const required = String(accessLevel || "free").toLowerCase();

    if (required === "free") {
        return true;
    }

    if (!currentUser || !hasActiveSubscription()) {
        return false;
    }

    const currentPlan = getCurrentPlan();

    if (required === "standard") {
        return currentPlan === "standard" || currentPlan === "premium";
    }

    if (required === "premium") {
        return currentPlan === "premium";
    }

    return false;
}


function accessLabel(accessLevel = "free") {
    const level = String(accessLevel || "free").toLowerCase();

    if (level === "premium") return "Premium";
    if (level === "standard") return "Standard";

    return "Free";
}


function accessIcon(accessLevel = "free") {
    return canAccessLevel(accessLevel)
        ? ""
        : `<i class="fas fa-lock"></i>`;
}

async function refreshCurrentUser() {
    const token = sessionStorage.getItem("jwt");

    if (!token) {
        currentUser = null;

        currentSubscription = {
            plan: "free",
            status: "inactive",
            expires_at: null,
        };

        return null;
    }

    try {
        const data = await api("/api/me");

        currentUser = data.user || data;

        currentSubscription =
            data.subscription ||
            currentUser.subscription || {
                plan: currentUser.subscription_plan || "free",
                status: currentUser.subscription_status || "inactive",
                expires_at: currentUser.subscription_expires_at || null,
            };

        sessionStorage.setItem(
            "user",
            JSON.stringify(currentUser)
        );

        updateLoginUI();

        return currentUser;

    } catch (err) {
        console.error("Could not refresh account:", err);
        return null;
    }
}

async function loadSiteFeatures() {
    try {
        const data = await api("/api/site-features");

        if (Array.isArray(data)) {
            siteFeatures = {};

            data.forEach(feature => {
                siteFeatures[feature.feature_key] = feature;
            });
        } else {
            siteFeatures = data || {};
        }

    } catch (err) {
        console.error("Could not load site features:", err);
        siteFeatures = {};
    }
}


function getFeatureStatus(featureKey) {
    const feature = siteFeatures[featureKey];

    if (!feature) {
        return "coming_soon";
    }

    if (typeof feature === "string") {
        return feature;
    }

    return feature.status || "coming_soon";
}


function isFeatureAvailable(featureKey) {
    if (currentUser?.role === "admin") {
        return true;
    }

    return getFeatureStatus(featureKey) === "available";
}

// ==========================================================
// SUBSCRIPTION ACCESS
// ==========================================================

function getCurrentPlan() {
    if (currentUser?.role === "admin") {
        return "premium";
    }

    return (
        currentSubscription?.plan ||
        currentUser?.subscription?.plan ||
        currentUser?.subscription_plan ||
        "free"
    ).toLowerCase();
}


function hasActiveSubscription() {
    if (currentUser?.role === "admin") {
        return true;
    }

    return (
        currentSubscription?.status === "active" ||
        currentUser?.subscription?.status === "active" ||
        currentUser?.subscription_status === "active"
    );
}


function canAccessLevel(accessLevel = "free") {
    if (currentUser?.role === "admin") {
        return true;
    }

    const required =
        String(accessLevel || "free").toLowerCase();

    // Everyone can access free content
    if (required === "free") {
        return true;
    }

    // Paid content requires an account + active subscription
    if (!currentUser || !hasActiveSubscription()) {
        return false;
    }

    const plan = getCurrentPlan();

    if (required === "standard") {
        return plan === "standard" || plan === "premium";
    }

    if (required === "premium") {
        return plan === "premium";
    }

    return false;
}


function accessLabel(accessLevel = "free") {
    const level =
        String(accessLevel || "free").toLowerCase();

    if (level === "premium") {
        return "Premium";
    }

    if (level === "standard") {
        return "Standard";
    }

    return "Free";
}

function handleLogout(showAlert = true) {
    sessionStorage.removeItem("jwt");
    sessionStorage.removeItem("user");
    currentUser = null;
    updateLoginUI();
    hideUserMenu();
    showHome();
    if (showAlert) alert("Logged out.");
}

function openLogin() {
    if (elements.loginModal) {
        elements.loginModal.style.display = "flex";
    }
}


function closeLogin() {
    if (elements.loginModal) {
        elements.loginModal.style.display = "none";
    }
}

function showSignup() {
    const modal = qs("signupModal");

    if (modal) {
        modal.style.display = "flex";
    }
}


function closeSignup() {
    const modal = qs("signupModal");

    if (modal) {
        modal.style.display = "none";
    }
}


function switchLoginToSignup() {
    closeLogin();
    showSignup();
}


function switchSignupToLogin() {
    closeSignup();
    openLogin();
}


function toggleUserMenu() {
    const dd = qs("userDropdownContent");
    if (!dd) return;

    dd.style.display =
        dd.style.display === "block" ? "none" : "block";
}

function toggleStudentUserMenu() {

    const dd =
        qs("studentUserDropdownContent");

    if (!dd) return;

    dd.style.display =
        dd.style.display === "block"
            ? "none"
            : "block";
}

function hideUserMenu() {
    const dd = qs("userDropdownContent");
    if (dd) {
        dd.style.display = "none";
    }
}

// --------------------------
// CATEGORY FETCH & HELPERS
// --------------------------
async function fetchCategoriesTree() {
    const tree = await api("/api/categories/tree");
    categoriesTree = tree;

    flatCategories = [];
    function walk(nodes, parentPath = "") {
        for (const n of nodes) {
            const path = parentPath ? `${parentPath} :: ${n.name}` : n.name;
            flatCategories.push({
                id: n.id,
                name: n.name,
                parent_id: n.parent_id,
                path,
            });
            if (n.children && n.children.length) {
                walk(n.children, path);
            }
        }
    }
    walk(tree);

    return tree;
}

function getCategoryById(id) {
    return flatCategories.find((c) => c.id === id);
}

function getRootForCategory(catId) {
    let current = getCategoryById(catId);
    if (!current) return null;
    while (current.parent_id) {
        current = getCategoryById(current.parent_id);
    }
    return current;
}

function getDescendantsOf(rootId) {
    const root = getCategoryById(rootId);
    if (!root) return [];
    const prefix = root.path + " :: ";
    return flatCategories.filter(
        (c) => c.id !== rootId && c.path.startsWith(prefix)
    );
}

// --------------------------
// PUBLIC CATEGORY / NOTES VIEW
// --------------------------

// ONLY renders into Library page (#subcategoriesGrid)
// does NOT touch the big 3 boxes on the Home page anymore
async function fetchAndRenderTopCategories() {
    if (!flatCategories.length) {
        await fetchCategoriesTree();
    }

    const grid = document.getElementById("subcategoriesGrid");
    if (!grid) return;

    grid.innerHTML = "";

    const tops = flatCategories.filter((c) => !c.parent_id);
    tops.forEach((c) => {
        const div = document.createElement("div");
        div.className = "subcategory-card category-card";
        div.style.cursor = "pointer";
        div.onclick = () => openCategoryById(c.id);
        div.innerHTML = `<h4>${c.name}</h4>`;
        grid.appendChild(div);
    });
}

async function openCategoryById(catId) {
    if (!flatCategories.length) {
        await fetchCategoriesTree();
    }

    currentCategoryId = catId;

    const cat = getCategoryById(catId);
    const parentId = cat ? cat.parent_id : null;

    const children = flatCategories.filter((c) => c.parent_id === catId);

    let notes = [];

    try {
        notes = await api(`/api/notes?category=${catId}`);
    } catch (err) {
        console.error("Error fetching notes:", err);
        notes = [];
    }

    const hasChildren = children.length > 0;
    const hasNotes = notes.length > 0;
    const isEmpty = !hasChildren && !hasNotes;

    // =====================================================
    // CASE 1: CATEGORY HAS CHILDREN
    // Show only: Add subcategory
    // Do NOT show add note here
    // =====================================================
    if (hasChildren) {
        switchView("category");

        const categoryBackBtn = document.querySelector("#categoryPage .back-btn");

        if (categoryBackBtn) {
            categoryBackBtn.onclick = () => {
                if (parentId) openCategoryById(parentId);
                else showLibrary();
            };

            categoryBackBtn.textContent = parentId
                ? "← Back"
                : "← Back to Library";
        }

        const header = qs("categoryTitle");
        const desc = qs("categoryDescription");

        if (header) {
            header.textContent = cat ? cat.name : "Category";
        }

        if (desc) {
            desc.textContent = cat
                ? cat.path.replaceAll(" :: ", " | ")
                : "";
        }

        const subcontainer = qs("subcategoriesContainer");

        if (subcontainer) {
            subcontainer.innerHTML = "";
        }

        // Admin button: only add subcategory
        if (currentUser && currentUser.role === "admin" && cat && subcontainer) {
            const btnWrap = document.createElement("div");
            btnWrap.className = "admin-category-action-row single-action";

            const btn = document.createElement("button");
            btn.className = "btn btn-success admin-choice-btn";
            btn.textContent = `+ Add subcategory under "${cat.name}"`;
            btn.onclick = () => promptAddSubcategory(catId);

            btnWrap.appendChild(btn);
            subcontainer.appendChild(btnWrap);
        }

        // Render child subcategories
        if (subcontainer) {
            children.forEach((ch) => {
                const card = document.createElement("div");
                card.className = "subcategory-card";
                card.onclick = () => openCategoryById(ch.id);

                let adminControlsHtml = "";

                if (currentUser && currentUser.role === "admin") {
                    const isRoot = !ch.parent_id;

                    if (!isRoot) {
                        adminControlsHtml = `
                            <div class="admin-controls">
                                <button
                                    class="admin-btn edit"
                                    title="Rename"
                                    onclick="event.stopPropagation(); promptRenameCategory(${ch.id})"
                                >
                                    <i class="fas fa-pen"></i>
                                </button>

                                <button
                                    class="admin-btn delete"
                                    title="Delete"
                                    onclick="event.stopPropagation(); promptDeleteCategory(${ch.id})"
                                >
                                    <i class="fas fa-trash"></i>
                                </button>
                            </div>
                        `;
                    }
                }

                card.innerHTML = `
                    ${adminControlsHtml}
                    <h4>${ch.name}</h4>
                `;

                subcontainer.appendChild(card);
            });
        }

        return;
    }

    // =====================================================
    // CASE 2: EMPTY CATEGORY
    // Show both buttons:
    // Add subcategory + Add note
    // =====================================================
    if (isEmpty) {
        switchView("subcategory");
    
        const subcategoryBackBtn = qs("subcategoryBackBtn");
    
        if (subcategoryBackBtn) {
            subcategoryBackBtn.onclick = () => {
                if (parentId) openCategoryById(parentId);
                else showLibrary();
            };
    
            subcategoryBackBtn.textContent = parentId
                ? "← Back"
                : "← Back to Library";
        }
    
        const subTitle = qs("subcategoryTitle");
        const subDesc = qs("subcategoryDescription");
    
        if (subTitle) {
            subTitle.textContent = cat ? cat.name : "Subcategory";
        }
    
        if (subDesc) {
            subDesc.textContent = cat
                ? cat.path.replaceAll(" :: ", " | ")
                : "";
        }
    
        const notesContainer = qs("notesContainer");
    
        if (notesContainer) {
            notesContainer.innerHTML = "";
    
            if (currentUser && currentUser.role === "admin" && cat) {
                const choiceWrap = document.createElement("div");
                choiceWrap.className = "admin-category-action-row two-actions";
    
                const addSubBtn = document.createElement("button");
                addSubBtn.type = "button";
                addSubBtn.className = "btn btn-success admin-choice-btn";
                addSubBtn.textContent = `+ Add subcategory under "${cat.name}"`;
    
                addSubBtn.addEventListener("click", async () => {
                    await promptAddSubcategory(catId);
                });
    
                const addNoteBtn = document.createElement("button");
                addNoteBtn.type = "button";
                addNoteBtn.className = "btn btn-primary admin-choice-btn";
                addNoteBtn.textContent = `+ Add note in "${cat.name}"`;
    
                addNoteBtn.addEventListener("click", () => {
                    showAddNote(catId);
                });
    
                choiceWrap.appendChild(addSubBtn);
                choiceWrap.appendChild(addNoteBtn);
    
                notesContainer.appendChild(choiceWrap);
            }
    
            const emptyState = document.createElement("div");
            emptyState.className = "empty-state";
            emptyState.innerHTML = `
                <div class="empty-state-icon">📝</div>
                <p>This category is empty.</p>
                <p style="font-size: 0.9rem; opacity: 0.8;">
                    Add notes directly, or create subcategories to organize it further.
                </p>
            `;
    
            notesContainer.appendChild(emptyState);
        }
    
        return;
    }

    // =====================================================
    // CASE 3: CATEGORY HAS NOTES
    // Show only: Add note
    // Do NOT show add subcategory here
    // =====================================================
    switchView("subcategory");

    const subcategoryBackBtn = qs("subcategoryBackBtn");

    if (subcategoryBackBtn) {
        subcategoryBackBtn.onclick = () => {
            if (parentId) openCategoryById(parentId);
            else showLibrary();
        };

        subcategoryBackBtn.textContent = parentId
            ? "← Back"
            : "← Back to Library";
    }

    const subTitle = qs("subcategoryTitle");
    const subDesc = qs("subcategoryDescription");

    if (subTitle) {
        subTitle.textContent = cat ? cat.name : "Subcategory";
    }

    if (subDesc) {
        subDesc.textContent = cat
            ? cat.path.replaceAll(" :: ", " | ")
            : "";
    }

    const notesContainer = qs("notesContainer");

    if (notesContainer) {
        notesContainer.innerHTML = "";
    }

    // Admin button: only add note
    if (currentUser && currentUser.role === "admin" && cat && notesContainer) {
        const btnWrap = document.createElement("div");
        btnWrap.className = "admin-category-action-row single-action";

        const btn = document.createElement("button");
        btn.className = "btn btn-primary admin-choice-btn";
        btn.textContent = `+ Add note in "${cat.name}"`;
        btn.onclick = () => showAddNote(catId);

        btnWrap.appendChild(btn);
        notesContainer.appendChild(btnWrap);
    }

    // Render notes
    if (notesContainer) {
        notes.forEach((n, index) => {
            const card = document.createElement("div");
            card.className = "note-item";
            card.dataset.noteId = n.id;

            const isAdmin = currentUser && currentUser.role === "admin";
            card.draggable = isAdmin;

            card.onclick = () => showNoteView(n.id);

            const orderControlsHtml = isAdmin
                ? `
                    <div class="note-order-controls">
                        <button
                            class="note-order-btn"
                            title="Move note up"
                            ${index === 0 ? "disabled" : ""}
                            onclick="event.stopPropagation(); moveNoteOrder(${n.id}, 'up')"
                        >
                            ⌃
                        </button>

                        <button
                            class="note-order-btn"
                            title="Move note down"
                            ${index === notes.length - 1 ? "disabled" : ""}
                            onclick="event.stopPropagation(); moveNoteOrder(${n.id}, 'down')"
                        >
                            ⌄
                        </button>
                    </div>
                `
                : "";

            const noteAccess = (n.access_level || "free").toLowerCase();
            const noteLocked = !canAccessLevel(noteAccess);
            
            card.classList.toggle("locked-note", noteLocked);
            
            card.innerHTML = `
                <div class="note-info">
            
                    <div class="note-title-row">
                        <h4>${escapeHtml(n.title)}</h4>
            
                        <span class="access-badge access-${noteAccess}">
                            ${accessIcon(noteAccess)}
                            ${accessLabel(noteAccess)}
                        </span>
                    </div>
            
                    <div class="note-meta">
                        ${n.views} views
                    </div>
            
                    ${
                        isAdmin
                            ? `<div class="note-drag-hint">
                                   Hold and drag to reorder
                               </div>`
                            : ""
                    }
            
                </div>
            
                ${orderControlsHtml}
            `;

            notesContainer.appendChild(card);
        });

        if (currentUser && currentUser.role === "admin") {
            initNoteDragOrdering(notesContainer);
        }
    }
}

let searchIndex = {
  categories: [], // {id, name, path}
  notes: [],      // {id, title, category_id}
  ready: false,
};

async function buildSearchIndex() {
  if (!flatCategories.length) await fetchCategoriesTree();

  // Categories
  searchIndex.categories = flatCategories.map(c => ({
    id: c.id,
    name: c.name,
    path: c.path,
  }));

  // Notes (needs category_id from backend — see app.py patch below)
  try {
    const notes = await api("/api/notes");
    searchIndex.notes = notes.map(n => ({
      id: n.id,
      title: n.title,
      category_id: n.category_id,
    }));
  } catch (e) {
    console.warn("Search notes fetch failed:", e);
    searchIndex.notes = [];
  }

  searchIndex.ready = true;
}

function highlightMatch(text, q) {
  const idx = text.toLowerCase().indexOf(q.toLowerCase());
  if (idx < 0) return text;
  return (
    text.slice(0, idx) +
    `<span class="suggestion-highlight">${text.slice(idx, idx + q.length)}</span>` +
    text.slice(idx + q.length)
  );
}

function setupSearch(inputEl, suggEl) {
  if (!inputEl || !suggEl) return;

  let selectedIndex = -1;
  let lastItems = [];

  function close() {
    suggEl.classList.add("hidden");
    suggEl.innerHTML = "";
    selectedIndex = -1;
    lastItems = [];
  }

  function open(items) {
    lastItems = items;
    suggEl.classList.toggle("hidden", items.length === 0);

    suggEl.innerHTML = items
      .map((it, i) => `
        <div class="suggestion-item" data-idx="${i}">
          <div class="suggestion-title">${it.titleHtml}</div>
          <div class="suggestion-meta">${it.meta}</div>
        </div>
      `)
      .join("");

    suggEl.querySelectorAll(".suggestion-item").forEach((row) => {
      row.addEventListener("mouseenter", () => {
        selectedIndex = parseInt(row.dataset.idx, 10);
        renderSelected();
      });
      row.addEventListener("click", () => {
        const it = lastItems[parseInt(row.dataset.idx, 10)];
        if (it) it.onPick();
        close();
        inputEl.value = "";
      });
    });
  }

  function renderSelected() {
    suggEl.querySelectorAll(".suggestion-item").forEach((row) => {
      row.classList.toggle(
        "selected",
        parseInt(row.dataset.idx, 10) === selectedIndex
      );
    });
  }

  async function search(q) {
    if (!q || q.trim().length < 2) return open([]);
    if (!searchIndex.ready) await buildSearchIndex();

    const query = q.trim().toLowerCase();
    const out = [];

    // Notes first
    for (const n of searchIndex.notes) {
      if (n.title.toLowerCase().includes(query)) {
        const cat = getCategoryById(n.category_id);
        const meta = cat ? cat.path.replaceAll(" :: ", " | ") : "Note";
        out.push({
          titleHtml: highlightMatch(n.title, query),
          meta,
          onPick: () => showNoteView(n.id),
        });
      }
      if (out.length >= 6) break;
    }

    // Then categories
    for (const c of searchIndex.categories) {
      if (c.name.toLowerCase().includes(query)) {
        out.push({
          titleHtml: highlightMatch(c.name, query),
          meta: c.path.replaceAll(" :: ", " | "),
          onPick: () => openCategoryById(c.id),
        });
      }
      if (out.length >= 10) break;
    }

    open(out);
  }

  let t = null;
  inputEl.addEventListener("input", () => {
    clearTimeout(t);
    t = setTimeout(() => search(inputEl.value), 150);
  });

  inputEl.addEventListener("keydown", (e) => {
    if (suggEl.classList.contains("hidden")) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      selectedIndex = Math.min(selectedIndex + 1, lastItems.length - 1);
      renderSelected();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      selectedIndex = Math.max(selectedIndex - 1, 0);
      renderSelected();
    } else if (e.key === "Enter") {
      if (selectedIndex >= 0 && lastItems[selectedIndex]) {
        e.preventDefault();
        lastItems[selectedIndex].onPick();
        close();
        inputEl.value = "";
      }
    } else if (e.key === "Escape") {
      close();
    }
  });

  document.addEventListener("click", (e) => {
    if (!inputEl.contains(e.target) && !suggEl.contains(e.target)) close();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setupSearch(qs("searchInput"), qs("searchSuggestions"));
  setupSearch(qs("navSearchInput"), qs("navSearchSuggestions"));

  // Build index early (so first search feels instant)
  buildSearchIndex().catch(() => {});
});


function initCollapsibleHeadings(container) {
  if (!container) return;

  const headingSelector = ".heading-block, .main-heading, h1, h2";
  const headings = Array.from(container.querySelectorAll(headingSelector));

  headings.forEach((heading) => {
    const title = heading.classList.contains("heading-block")
      ? heading.querySelector(".main-heading")
      : heading;

    if (!title) return;

    title.style.cursor = "pointer";

    const contentNodes = [];
    let node = heading.nextElementSibling;

    while (node && !node.matches(headingSelector)) {
      contentNodes.push(node);
      node = node.nextElementSibling;
    }

    if (!contentNodes.length) return;

    contentNodes.forEach((n) => n.classList.add("collapsed-section"));

    title.onclick = () => {
      const shouldOpen = contentNodes[0].classList.contains("collapsed-section");

      contentNodes.forEach((n) => {
        n.classList.toggle("collapsed-section", !shouldOpen);
      });
    };
  });
}



async function showNoteView(noteId) {
  switchView("noteView");

  const note = await api(`/api/note/${noteId}`);

  const noteBackBtn = qs("noteBackBtn");
  if (noteBackBtn) {
    noteBackBtn.onclick = () => openCategoryById(note.category_id);
  }

  elements.noteTitle.textContent = note.title;
  elements.noteBody.innerHTML = note.content;

  const cat = getCategoryById(note.category_id);
  const path = cat ? cat.path.replaceAll(" :: ", " | ") : "";
  elements.noteMeta.textContent = path;

  initCollapsibleHeadings(elements.noteBody);
}

async function moveNoteOrder(noteId, direction) {
    if (!currentUser || currentUser.role !== "admin") {
        alert("Admin only");
        return;
    }

    try {
        await api(`/api/note/${noteId}/move`, {
            method: "POST",
            body: JSON.stringify({ direction }),
        });

        if (currentCategoryId) {
            await openCategoryById(currentCategoryId);
        }
    } catch (err) {
        alert("Error moving note: " + err.message);
    }
}

function initNoteDragOrdering(container) {
    let draggedCard = null;

    container.querySelectorAll(".note-item").forEach((card) => {
        card.addEventListener("dragstart", (e) => {
            draggedCard = card;
            card.classList.add("dragging-note");
            e.dataTransfer.effectAllowed = "move";
        });

        card.addEventListener("dragend", async () => {
            if (!draggedCard) return;

            draggedCard.classList.remove("dragging-note");
            draggedCard = null;

            await saveDraggedNoteOrder(container);
        });

        card.addEventListener("dragover", (e) => {
            e.preventDefault();

            const dragging = container.querySelector(".dragging-note");
            if (!dragging) return;

            const afterElement = getDragAfterElement(container, e.clientY);

            if (afterElement == null) {
                container.appendChild(dragging);
            } else {
                container.insertBefore(dragging, afterElement);
            }
        });
    });
}

function getDragAfterElement(container, y) {
    const draggableElements = [
        ...container.querySelectorAll(".note-item:not(.dragging-note)")
    ];

    return draggableElements.reduce(
        (closest, child) => {
            const box = child.getBoundingClientRect();
            const offset = y - box.top - box.height / 2;

            if (offset < 0 && offset > closest.offset) {
                return {
                    offset: offset,
                    element: child,
                };
            }

            return closest;
        },
        {
            offset: Number.NEGATIVE_INFINITY,
            element: null,
        }
    ).element;
}

async function saveDraggedNoteOrder(container) {
    const noteIds = [...container.querySelectorAll(".note-item")]
        .map((card) => parseInt(card.dataset.noteId, 10))
        .filter(Boolean);

    try {
        await api("/api/notes/reorder", {
            method: "POST",
            body: JSON.stringify({ note_ids: noteIds }),
        });

        if (currentCategoryId) {
            await openCategoryById(currentCategoryId);
        }
    } catch (err) {
        alert("Error saving note order: " + err.message);
    }
}

// ==========================================================
// QUESTION BANK
// ==========================================================

let questionBankModules = [];

let selectedQuestionModuleIds = [];

let selectedQuestionCount = 5;

let questionAvailableCount = 0;


let activeQuestionSessionToken = null;

let activeQuestionSession = null;

let activeQuestionPosition = 1;

let activeQuestionData = null;

let activeQuestionStartedAt = null;


let currentSelectedOptionId = null;

let currentExcludedOptionIds = [];


let questionResultData = null;

let questionResultFilter = "all";


let editingQuestionBankQuestionId = null;

let questionEditorOptions = [];
let questionEditorSaving = false;

let selectedHighYieldNoteId = null;

let selectedHighYieldNoteTitle = "";


async function showQuestionBank() {

    switchView("questionBank");

    await loadQuestionBankModules();

    selectedQuestionModuleIds = [];

    selectedQuestionCount = 5;

    updateQuestionBankLanding();

    const unfinished =
        localStorage.getItem(
            "clinicalrootsActiveQuestionSession"
        );

    if (unfinished) {

        const resume =
            confirm(
                "You have an unfinished question session. Resume it?"
            );

        if (resume) {

            activeQuestionSessionToken =
                unfinished;

            await resumeQuestionBankSession();

        }

    }

}


async function loadQuestionBankModules() {

    questionBankModules =
        await api(
            "/api/question-bank/modules"
        );

    renderQuestionBankModules();

}


function renderQuestionBankModules() {

    const grid =
        qs("qbModuleGrid");

    if (!grid) return;

    grid.innerHTML =
        questionBankModules
            .map(module => `

                <button
                    class="qb-module-card
                    ${
                        selectedQuestionModuleIds
                            .includes(module.id)
                            ? "selected"
                            : ""
                    }"

                    onclick="
                        toggleQuestionModule(${module.id})
                    "
                >

                    <strong>
                        ${escapeHtml(module.name)}
                    </strong>

                    <span>
                        ${module.question_count}
                        questions
                    </span>

                </button>

            `)
            .join("");

}


function toggleQuestionModule(moduleId) {

    if (
        selectedQuestionModuleIds
            .includes(moduleId)
    ) {

        selectedQuestionModuleIds =
            selectedQuestionModuleIds
                .filter(
                    id => id !== moduleId
                );

    }

    else {

        selectedQuestionModuleIds
            .push(moduleId);

    }

    questionBankFiltersChanged();

}


function selectAllQuestionModules() {

    selectedQuestionModuleIds =
        questionBankModules
            .map(module => module.id);

    questionBankFiltersChanged();

}


function clearQuestionModules() {

    selectedQuestionModuleIds = [];

    questionBankFiltersChanged();

}


function getSelectedDifficulties() {

    return [
        ...document.querySelectorAll(
            ".qbDifficulty:checked"
        )
    ].map(
        input => input.value
    );

}


function selectQuestionCount(
    count,
    button
) {

    selectedQuestionCount = count;

    document
        .querySelectorAll(
            "#qbQuestionCountOptions .qb-choice"
        )
        .forEach(btn => {

            btn.classList.remove(
                "active"
            );

        });

    button.classList.add("active");

    updateQuestionBankLanding();

}


async function questionBankFiltersChanged() {

    renderQuestionBankModules();

    await updateQuestionAvailableCount();

    updateQuestionBankLanding();

}


async function updateQuestionAvailableCount() {

    if (
        !selectedQuestionModuleIds.length
    ) {

        questionAvailableCount = 0;

        updateQuestionBankLanding();

        return;

    }

    try {

        const data =
            await api(
                "/api/question-bank/available-count",
                {
                    method: "POST",

                    body: JSON.stringify({
                        module_ids:
                            selectedQuestionModuleIds,

                        difficulties:
                            getSelectedDifficulties(),
                    })
                }
            );

        questionAvailableCount =
            data.count || 0;

    }

    catch (err) {

        console.error(
            "Question count error:",
            err
        );

        questionAvailableCount = 0;

    }

    updateQuestionBankLanding();

}


function updateQuestionBankLanding() {

    renderQuestionBankModules();


    const selectedCount =
        selectedQuestionModuleIds.length;


    const moduleCount =
        qs("qbSelectedModuleCount");

    if (moduleCount) {

        moduleCount.textContent =
            `${selectedCount} module${
                selectedCount === 1
                    ? ""
                    : "s"
            } selected`;

    }


    const availability =
        qs("qbAvailableCount");

    if (availability) {

        availability.textContent =
            selectedCount
                ? `${questionAvailableCount} questions available for your current selection`
                : "Select at least one module.";

    }


    document
        .querySelectorAll(
            "#qbQuestionCountOptions .qb-choice"
        )
        .forEach(btn => {

            const value =
                btn.dataset.count;

            if (value === "all") {

                btn.disabled =
                    questionAvailableCount === 0;

                return;

            }

            const count =
                Number(value);

            btn.disabled =
                count >
                questionAvailableCount;

        });


    const selectedModules =
        questionBankModules
            .filter(module =>
                selectedQuestionModuleIds
                    .includes(module.id)
            )
            .map(module => module.name);


    const difficulty =
        getSelectedDifficulties();


    const summary =
        qs("qbSessionSummary");


    if (summary) {

        if (!selectedCount) {

            summary.innerHTML =
                "Select at least one module to continue.";

        }

        else {

            summary.innerHTML = `
                <p>
                    <strong>Modules:</strong>
                    ${selectedModules
                        .map(escapeHtml)
                        .join(", ")}
                </p>

                <p>
                    <strong>Questions:</strong>
                    ${
                        selectedQuestionCount === "all"
                            ? `All available (${questionAvailableCount})`
                            : selectedQuestionCount
                    }
                </p>

                <p>
                    <strong>Difficulty:</strong>
                    ${
                        difficulty.length === 3
                            ? "Mixed"
                            : difficulty
                                .map(
                                    d =>
                                        d[0]
                                            .toUpperCase()
                                        + d.slice(1)
                                )
                                .join(", ")
                    }
                </p>

                <p>
                    <strong>Mode:</strong>
                    Tutor
                </p>
            `;

        }

    }


    const startButton =
        qs("qbStartButton");


    if (startButton) {

        const countValid =
            selectedQuestionCount === "all"
                ? questionAvailableCount > 0
                : selectedQuestionCount
                    <= questionAvailableCount;


        startButton.disabled =
            !selectedCount
            ||
            !countValid
            ||
            questionAvailableCount === 0
            ||
            difficulty.length === 0;

    }

}
async function startQuestionBankSession() {

    const difficulties =
        getSelectedDifficulties();


    if (
        !selectedQuestionModuleIds.length
    ) {

        return;

    }


    const order =
        document.querySelector(
            'input[name="qbOrder"]:checked'
        )?.value || "random";


    try {

        const data =
            await api(
                "/api/question-bank/session",
                {
                    method: "POST",

                    body: JSON.stringify({

                        module_ids:
                            selectedQuestionModuleIds,

                        difficulties,

                        question_count:
                            selectedQuestionCount,

                        mode: "tutor",

                        order,

                    })

                }
            );


        activeQuestionSessionToken =
            data.session_token;


        localStorage.setItem(
            "clinicalrootsActiveQuestionSession",
            activeQuestionSessionToken
        );


        activeQuestionPosition = 1;


        await loadActiveQuestionSession();


        switchView(
            "questionSession"
        );


        await loadCurrentQuestion();

    }

    catch (err) {

        alert(
            "Could not start session: "
            + err.message
        );

    }

}


async function resumeQuestionBankSession() {

    try {

        await loadActiveQuestionSession();

        if (
            activeQuestionSession.status
            === "completed"
        ) {

            localStorage.removeItem(
                "clinicalrootsActiveQuestionSession"
            );

            return;

        }


        const firstUnanswered =
            activeQuestionSession
                .questions
                .find(
                    question =>
                        !question.submitted
                );


        activeQuestionPosition =
            firstUnanswered
                ? firstUnanswered.position
                : 1;


        switchView(
            "questionSession"
        );


        await loadCurrentQuestion();

    }

    catch (err) {

        localStorage.removeItem(
            "clinicalrootsActiveQuestionSession"
        );

        console.error(err);

    }

}


async function loadActiveQuestionSession() {

    activeQuestionSession =
        await api(
            `/api/question-bank/session/${activeQuestionSessionToken}`
        );

    renderQuestionNavigator();

}

async function loadCurrentQuestion() {

    if (
        !activeQuestionSessionToken
    ) return;


    activeQuestionStartedAt =
        Date.now();


    activeQuestionData =
        await api(
            `/api/question-bank/session/${activeQuestionSessionToken}/question/${activeQuestionPosition}`
        );


    currentSelectedOptionId =
        activeQuestionData
            .selected_option_id;


    currentExcludedOptionIds =
        activeQuestionData
            .excluded_option_ids || [];


    renderCurrentQuestion();

}


function renderCurrentQuestion() {

    const q =
        activeQuestionData;


    if (!q) return;


    qs("qbQuestionNumber")
        .textContent =
        `Question ${q.position} of ${activeQuestionSession.total_questions}`;


    const metaParts = [
        q.module,
        q.topic,
        q.difficulty
            ? (
                q.difficulty[0]
                    .toUpperCase()
                + q.difficulty.slice(1)
            )
            : ""
    ].filter(Boolean);


    qs("qbQuestionMeta")
        .textContent =
        metaParts.join(" · ");


    qs("qbQuestionStem")
        .innerHTML =
        escapeHtml(q.stem)
            .replace(/\n/g, "<br>");


    const percentage =
        (
            q.position
            /
            activeQuestionSession
                .total_questions
        ) * 100;


    qs("qbProgressFill")
        .style.width =
        `${percentage}%`;


    const letters =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZ";


    qs("qbAnswerOptions")
        .innerHTML =
        q.options
            .map(
                (option, index) => {

                    const selected =
                        currentSelectedOptionId
                        === option.id;


                    const excluded =
                        currentExcludedOptionIds
                            .includes(option.id);


                    let resultClass = "";


                    if (
                        q.submitted
                        &&
                        q.feedback
                    ) {

                        if (
                            option.id
                            ===
                            q.feedback
                                .correct_option_id
                        ) {

                            resultClass =
                                "correct";

                        }

                        else if (
                            option.id
                            ===
                            currentSelectedOptionId
                        ) {

                            resultClass =
                                "incorrect";

                        }

                    }


                    return `

                        <div
                            class="
                                qb-answer-option
                                ${selected ? "selected" : ""}
                                ${excluded ? "excluded" : ""}
                                ${resultClass}
                            "

                            onclick="
                                selectQuestionOption(
                                    ${option.id}
                                )
                            "
                        >

                            <span
                                class="qb-answer-letter"
                            >
                                ${letters[index]}
                            </span>


                            <span
                                class="qb-answer-text"
                            >
                                ${escapeHtml(option.text)}
                            </span>


                            <button
                                type="button"

                                class="qb-exclude-answer"

                                aria-label="
                                    Exclude answer
                                    ${letters[index]}
                                "

                                onclick="
                                    event.stopPropagation();

                                    toggleExcludedQuestionOption(
                                        ${option.id}
                                    )
                                "
                            >
                                ×
                            </button>

                        </div>

                    `;

                }
            )
            .join("");


    const submit =
        qs("qbSubmitAnswerButton");


    submit.disabled =
        !currentSelectedOptionId
        ||
        q.submitted;


    submit.classList.toggle(
        "hidden",
        q.submitted
    );


    const flagButton =
        qs("qbFlagButton");


    flagButton.classList.toggle(
        "active",
        !!q.flagged
    );


    if (q.submitted) {

        renderQuestionFeedback(
            q.feedback
        );

    }

    else {

        qs("qbFeedback")
            .classList.add(
                "hidden"
            );

        qs("qbFeedback")
            .innerHTML = "";

    }


    renderQuestionNavigator();

}

async function selectQuestionOption(
    optionId
) {

    if (
        activeQuestionData
            ?.submitted
    ) return;


    if (
        currentExcludedOptionIds
            .includes(optionId)
    ) return;


    currentSelectedOptionId =
        optionId;


    await saveCurrentQuestionState();


    renderCurrentQuestion();

}


async function toggleExcludedQuestionOption(
    optionId
) {

    if (
        activeQuestionData
            ?.submitted
    ) return;


    if (
        currentExcludedOptionIds
            .includes(optionId)
    ) {

        currentExcludedOptionIds =
            currentExcludedOptionIds
                .filter(
                    id => id !== optionId
                );

    }

    else {

        currentExcludedOptionIds
            .push(optionId);


        if (
            currentSelectedOptionId
            === optionId
        ) {

            currentSelectedOptionId =
                null;

        }

    }


    await saveCurrentQuestionState();


    renderCurrentQuestion();

}


async function saveCurrentQuestionState(
    skipped = null
) {

    if (
        !activeQuestionSessionToken
        ||
        activeQuestionData
            ?.submitted
    ) return;


    const currentSessionState =
        activeQuestionSession
            ?.questions
            ?.find(
                q =>
                    q.position
                    ===
                    activeQuestionPosition
            );


    const flagged =
        activeQuestionData
            ?.flagged || false;


    await api(
        `/api/question-bank/session/${activeQuestionSessionToken}/question/${activeQuestionPosition}/state`,
        {
            method: "PUT",

            body: JSON.stringify({

                selected_option_id:
                    currentSelectedOptionId,

                is_flagged:
                    flagged,

                is_skipped:
                    skipped === null
                        ? (
                            currentSessionState
                                ?.skipped
                            || false
                        )
                        : skipped,

                excluded_option_ids:
                    currentExcludedOptionIds,

            })

        }
    );


    await loadActiveQuestionSession();

}

async function submitCurrentQuestionAnswer() {

    if (
        !currentSelectedOptionId
        ||
        activeQuestionData
            ?.submitted
    ) return;


    const elapsed =
        Math.max(
            0,
            Math.round(
                (
                    Date.now()
                    -
                    activeQuestionStartedAt
                )
                / 1000
            )
        );


    try {

        await api(
            `/api/question-bank/session/${activeQuestionSessionToken}/question/${activeQuestionPosition}/submit`,
            {
                method: "POST",

                body: JSON.stringify({

                    selected_option_id:
                        currentSelectedOptionId,

                    time_spent_seconds:
                        elapsed,

                })

            }
        );


        await loadActiveQuestionSession();


        await loadCurrentQuestion();

    }

    catch (err) {

        alert(
            "Could not submit answer: "
            + err.message
        );

    }

}

function renderQuestionFeedback(
    feedback
) {

    const container =
        qs("qbFeedback");


    if (
        !container
        ||
        !feedback
    ) return;


    container.classList.remove(
        "hidden"
    );


    const statusHtml =
        feedback.correct

            ? `
                <div
                    class="
                        qb-feedback-status
                        correct
                    "
                >
                    ✓ Correct
                </div>
            `

            : `
                <div
                    class="
                        qb-feedback-status
                        incorrect
                    "
                >
                    ✕ Incorrect
                </div>
            `;


    const optionExplanations =
        feedback
            .option_explanations
            ?.filter(
                item =>
                    item.explanation
            )
            .map(
                item => {

                    const option =
                        activeQuestionData
                            .options
                            .find(
                                o =>
                                    o.id
                                    ===
                                    item.option_id
                            );


                    return `

                        <div
                            class="qb-explanation-card"
                        >

                            <strong>
                                ${
                                    item.is_correct
                                        ? "✓ Correct answer"
                                        : "Why this option is incorrect"
                                }
                            </strong>

                            <p>
                                ${
                                    option
                                        ? escapeHtml(
                                            option.text
                                        )
                                        : ""
                                }
                            </p>

                            <p>
                                ${escapeHtml(
                                    item.explanation
                                )}
                            </p>

                        </div>

                    `;

                }
            )
            .join("")
        || "";


    container.innerHTML = `

        ${statusHtml}


        ${
            feedback
                .correct_answer_explanation

            ? `
                <div
                    class="qb-explanation-card"
                >

                    <h3>
                        Answer Explanation
                    </h3>

                    <p>
                        ${escapeHtml(
                            feedback
                                .correct_answer_explanation
                        )}
                    </p>

                </div>
            `

            : ""
        }


        ${
            feedback.overall_explanation

            ? `
                <div
                    class="qb-explanation-card"
                >

                    <h3>
                        Clinical Reasoning
                    </h3>

                    <p>
                        ${escapeHtml(
                            feedback
                                .overall_explanation
                        )}
                    </p>

                </div>
            `

            : ""
        }


        ${optionExplanations}


        ${
            feedback.key_learning_point

            ? `
                <div
                    class="qb-learning-point"
                >

                    <strong>
                        🌱 Key Learning Point
                    </strong>

                    <p>
                        ${escapeHtml(
                            feedback
                                .key_learning_point
                        )}
                    </p>

                </div>
            `

            : ""
        }


        ${
            feedback.clinical_tip

            ? `
                <div
                    class="qb-learning-point"
                >

                    <strong>
                        Clinical Tip
                    </strong>

                    <p>
                        ${escapeHtml(
                            feedback
                                .clinical_tip
                        )}
                    </p>

                </div>
            `

            : ""
        }

    `;

}
async function previousQuestion() {

    if (
        activeQuestionPosition <= 1
    ) return;


    activeQuestionPosition--;


    await loadCurrentQuestion();

}


async function nextQuestion() {

    if (
        activeQuestionPosition
        >=
        activeQuestionSession
            .total_questions
    ) return;


    activeQuestionPosition++;


    await loadCurrentQuestion();

}


async function skipCurrentQuestion() {

    if (
        activeQuestionData
            ?.submitted
    ) {

        await nextQuestion();

        return;

    }


    await saveCurrentQuestionState(
        true
    );


    await nextQuestion();

}


async function toggleCurrentQuestionFlag() {

    if (!activeQuestionData) return;


    activeQuestionData.flagged =
        !activeQuestionData.flagged;


    await api(
        `/api/question-bank/session/${activeQuestionSessionToken}/question/${activeQuestionPosition}/state`,
        {
            method: "PUT",

            body: JSON.stringify({

                selected_option_id:
                    currentSelectedOptionId,

                is_flagged:
                    activeQuestionData
                        .flagged,

                is_skipped:
                    activeQuestionData
                        .skipped,

                excluded_option_ids:
                    currentExcludedOptionIds,

            })

        }
    );


    await loadActiveQuestionSession();


    renderCurrentQuestion();

}
function renderQuestionNavigator() {

    const grid =
        qs("qbNavigatorGrid");


    if (
        !grid
        ||
        !activeQuestionSession
    ) return;


    grid.innerHTML =
        activeQuestionSession
            .questions
            .map(question => {

                const classes = [
                    "qb-navigator-number"
                ];


                if (
                    question.position
                    ===
                    activeQuestionPosition
                ) {

                    classes.push(
                        "current"
                    );

                }


                if (
                    question.submitted
                ) {

                    classes.push(
                        "answered"
                    );

                }


                if (
                    question.flagged
                ) {

                    classes.push(
                        "flagged"
                    );

                }


                return `

                    <button
                        class="${classes.join(" ")}"

                        onclick="
                            goToQuestion(
                                ${question.position}
                            )
                        "
                    >
                        ${question.position}
                    </button>

                `;

            })
            .join("");

}


async function goToQuestion(
    position
) {

    activeQuestionPosition =
        position;


    await loadCurrentQuestion();


    qs("qbQuestionNavigator")
        ?.classList.remove(
            "mobile-open"
        );

}


function toggleQuestionNavigator() {

    qs("qbQuestionNavigator")
        ?.classList.toggle(
            "mobile-open"
        );

}

async function finishQuestionBankSession() {

    if (
        !confirm(
            "Finish this question session?"
        )
    ) return;


    try {

        await api(
            `/api/question-bank/session/${activeQuestionSessionToken}/finish`,
            {
                method: "POST"
            }
        );


        localStorage.removeItem(
            "clinicalrootsActiveQuestionSession"
        );


        await showQuestionBankResults();

    }

    catch (err) {

        alert(
            "Could not finish session: "
            + err.message
        );

    }

}


function confirmEndQuestionSession() {

    if (
        confirm(
            "Leave the session? Your progress is saved and you can resume later."
        )
    ) {

        showQuestionBank();

    }

}


async function showQuestionBankResults() {

    switchView(
        "questionResults"
    );


    questionResultData =
        await api(
            `/api/question-bank/session/${activeQuestionSessionToken}/results`
        );


    qs("qbResultPercentage")
        .textContent =
        `${questionResultData.percentage}%`;


    qs("qbResultScore")
        .textContent =
        `${questionResultData.score} / ${questionResultData.total}`;


    qs("qbResultCorrect")
        .textContent =
        questionResultData.correct;


    qs("qbResultIncorrect")
        .textContent =
        questionResultData.incorrect;


    qs("qbResultUnanswered")
        .textContent =
        questionResultData.unanswered;


    qs("qbResultTime")
        .textContent =
        formatQuestionBankTime(
            questionResultData
                .total_time_seconds
        );


    renderQuestionBankPerformance(
        "qbModuleResults",
        questionResultData.modules
    );


    renderQuestionBankPerformance(
        "qbDifficultyResults",
        questionResultData
            .difficulties
    );


    filterResultQuestions(
        "all"
    );

}


function formatQuestionBankTime(
    seconds
) {

    const minutes =
        Math.floor(
            seconds / 60
        );


    const remainder =
        seconds % 60;


    return `${minutes}:${String(
        remainder
    ).padStart(2, "0")}`;

}


function renderQuestionBankPerformance(
    containerId,
    data
) {

    const container =
        qs(containerId);


    if (!container) return;


    container.innerHTML =
        Object.entries(data)
            .map(([name, stats]) => {

                const percentage =
                    stats.total
                        ? Math.round(
                            (
                                stats.correct
                                /
                                stats.total
                            )
                            * 100
                        )
                        : 0;


                return `

                    <div
                        class="qb-performance-row"
                    >

                        <div
                            class="qb-performance-row-top"
                        >
                            <strong>
                                ${escapeHtml(name)}
                            </strong>

                            <span>
                                ${stats.correct}
                                /
                                ${stats.total}
                                (${percentage}%)
                            </span>
                        </div>

                        <div
                            class="qb-performance-bar"
                        >

                            <div
                                class="qb-performance-fill"

                                style="
                                    width:
                                    ${percentage}%;
                                "
                            ></div>

                        </div>

                    </div>

                `;

            })
            .join("");

}


function filterResultQuestions(
    filter
) {

    questionResultFilter =
        filter;


    if (!questionResultData) return;


    let questions =
        questionResultData.questions;


    if (filter === "correct") {

        questions =
            questions.filter(
                q => q.correct === true
            );

    }


    else if (
        filter === "incorrect"
    ) {

        questions =
            questions.filter(
                q => q.correct === false
            );

    }


    else if (
        filter === "flagged"
    ) {

        questions =
            questions.filter(
                q => q.flagged
            );

    }


    else if (
        filter === "unanswered"
    ) {

        questions =
            questions.filter(
                q => !q.submitted
            );

    }


    const container =
        qs("qbResultQuestions");


    container.innerHTML =
        questions
            .map(question => `

                <div
                    class="qb-result-question-row"
                >

                    <strong>
                        Question
                        ${question.position}
                    </strong>

                    <div
                        class="qb-admin-question-meta"
                    >
                        ${escapeHtml(
                            question.module
                        )}

                        ${question.topic
                            ? " · "
                              + escapeHtml(
                                  question.topic
                              )
                            : ""
                        }

                        ·

                        ${
                            question.correct === true
                                ? "✓ Correct"
                                : question.correct === false
                                    ? "✕ Incorrect"
                                    : "Unanswered"
                        }
                    </div>

                    <p>
                        ${escapeHtml(
                            question.stem
                        )}
                    </p>

                </div>

            `)
            .join("");

}
async function showQuestionBankAdmin() {

    if (
        !currentUser
        ||
        currentUser.role !== "admin"
    ) {

        alert("Admin only.");

        return;

    }


    switchView(
        "questionBankAdmin"
    );


    await loadQuestionBankModules();


    fillQuestionAdminModuleFilter();


    await loadAdminQuestions();

}


function fillQuestionAdminModuleFilter() {

    const select =
        qs("qbAdminModuleFilter");


    if (!select) return;


    select.innerHTML =
        `
            <option value="">
                All modules
            </option>
        `
        +
        questionBankModules
            .map(module => `
                <option value="${module.id}">
                    ${escapeHtml(
                        module.name
                    )}
                </option>
            `)
            .join("");

}


async function loadAdminQuestions() {

    const container =
        qs("qbAdminQuestionList");


    if (!container) return;


    const search =
        qs("qbAdminSearch")
            ?.value
            ?.trim()
        || "";


    const module =
        qs("qbAdminModuleFilter")
            ?.value
        || "";


    const difficulty =
        qs("qbAdminDifficultyFilter")
            ?.value
        || "";


    const status =
        qs("qbAdminStatusFilter")
            ?.value
        || "";


    const params =
        new URLSearchParams();


    if (search) {
        params.set(
            "search",
            search
        );
    }


    if (module) {
        params.set(
            "module",
            module
        );
    }


    if (difficulty) {
        params.set(
            "difficulty",
            difficulty
        );
    }


    if (status) {
        params.set(
            "status",
            status
        );
    }


    try {

        const questions =
            await api(
                `/api/admin/question-bank/questions?${params.toString()}`
            );


        if (!questions.length) {

            container.innerHTML = `
                <div class="empty-state">
                    <p>No questions found.</p>
                </div>
            `;

            return;

        }


        container.innerHTML =
            questions
                .map(question => `

                    <div
                        class="qb-admin-question"
                    >

                        <div>

                            <strong>
                                ${
                                    escapeHtml(
                                        question.internal_title
                                        ||
                                        question.stem
                                            .slice(
                                                0,
                                                100
                                            )
                                    )
                                }
                            </strong>

                            <div
                                class="qb-admin-question-meta"
                            >
                                #${question.id}

                                ·
                                ${escapeHtml(
                                    question.module_name
                                )}

                                ${
                                    question.topic_name
                                        ? " · "
                                          + escapeHtml(
                                              question.topic_name
                                          )
                                        : ""
                                }

                                ·
                                ${escapeHtml(
                                    question.difficulty
                                )}

                                ·
                                ${escapeHtml(
                                    question.status
                                )}
                            </div>

                        </div>


                        <div>

                            <button
                                class="btn btn-primary"

                                onclick="
                                    showQuestionEditor(
                                        ${question.id}
                                    )
                                "
                            >
                                Edit
                            </button>

                            <button
                                class="btn btn-danger"

                                onclick="
                                    archiveQuestionBankQuestion(
                                        ${question.id}
                                    )
                                "
                            >
                                Archive
                            </button>

                        </div>

                    </div>

                `)
                .join("");

    }

    catch (err) {

        container.innerHTML = `
            <div class="empty-state">
                ${escapeHtml(
                    err.message
                )}
            </div>
        `;

    }

}

async function adminAddQuestionModule() {

    const name =
        prompt(
            "New Question Bank module:"
        );


    if (!name) return;


    try {

        await api(
            "/api/admin/question-bank/module",
            {
                method: "POST",

                body:
                    JSON.stringify({
                        name
                    })
            }
        );


        await loadQuestionBankModules();


        fillQuestionAdminModuleFilter();


        alert(
            "Module created."
        );

    }

    catch (err) {

        alert(
            "Error: "
            + err.message
        );

    }

}


async function adminAddQuestionTopic() {

    if (
        !questionBankModules.length
    ) {

        await loadQuestionBankModules();

    }


    const moduleName =
        prompt(
            "Type the exact module name:"
        );


    if (!moduleName) return;


    const module =
        questionBankModules
            .find(
                item =>
                    item.name
                        .toLowerCase()
                    ===
                    moduleName
                        .trim()
                        .toLowerCase()
            );


    if (!module) {

        alert(
            "Module not found."
        );

        return;

    }


    const topicName =
        prompt(
            `New topic under "${module.name}":`
        );


    if (!topicName) return;


    await api(
        "/api/admin/question-bank/topic",
        {method: "POST",
            body:
                JSON.stringify({
                    module_id: module.id,
                    name:topicName,
                })

        }
    );
    alert("Topic created." );

}
async function showQuestionEditor(questionId = null) {
    if (!currentUser || currentUser.role !== "admin") return;

    switchView("questionEditor");

    editingQuestionBankQuestionId = questionId;
    selectedHighYieldNoteId = null;
    selectedHighYieldNoteTitle = "";

    await loadQuestionBankModules();

    fillQuestionEditorModules();

    if (questionId) {
        qs("qbEditorHeading").textContent = "Edit Question";
        await loadQuestionIntoEditor(questionId);
    } else {
        qs("qbEditorHeading").textContent = "New Question";
        resetQuestionEditor();
    }
}

function fillQuestionEditorModules() {
    const select = qs("qbEditorModule");

    select.innerHTML =
        `<option value="">Select module</option>` +
        questionBankModules
            .map(
                module =>
                    `<option value="${module.id}">${escapeHtml(module.name)}</option>`
            )
            .join("");
}

function resetQuestionEditor() {
    qs("qbEditorInternalTitle").value = "";
    qs("qbEditorModule").value = "";

    qs("qbEditorTopic").innerHTML =
        `<option value="">No topic</option>`;

    qs("qbEditorDifficulty").value = "medium";
    qs("qbEditorStem").value = "";
    qs("qbEditorOverallExplanation").value = "";
    qs("qbEditorCorrectExplanation").value = "";
    qs("qbEditorLearningPoint").value = "";
    qs("qbEditorClinicalTip").value = "";
    qs("qbEditorCommonMistake").value = "";
    qs("qbEditorSafetyPoint").value = "";
    qs("qbEditorReferences").value = "";
    qs("qbHighYieldSearch").value = "";
    qs("qbHighYieldAnchor").value = "";

    qs("qbSelectedHighYield").classList.add("hidden");

    questionEditorOptions = [];

    for (let i = 0; i < 5; i++) {
        questionEditorOptions.push({
            text: "",
            explanation: "",
            is_correct: i === 0,
        });
    }

    renderQuestionEditorOptions();
}

function renderQuestionEditorOptions() {

    const container =
        qs("qbEditorOptions");


    const letters =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZ";


    container.innerHTML =
        questionEditorOptions
            .map(
                (option, index) => `

                    <div
                        class="qb-editor-option"
                    >

                        <div
                            class="qb-editor-option-correct"
                        >

                            <input
                                type="radio"

                                name="qbCorrectOption"

                                ${
                                    option.is_correct
                                        ? "checked"
                                        : ""
                                }

                                onchange="
                                    setCorrectQuestionEditorOption(
                                        ${index}
                                    )
                                "
                            >

                        </div>


                        <div
                            class="qb-editor-option-fields"
                        >

                            <label>
                                Answer
                                ${letters[index]}
                            </label>

                            <input
                                class="form-input"

                                value="${escapeHtml(
                                    option.text
                                )}"

                                oninput="
                                    updateQuestionEditorOptionText(
                                        ${index},
                                        this.value
                                    )
                                "

                                placeholder="Answer option"
                            >


                            <textarea
                                class="form-textarea"

                                oninput="
                                    updateQuestionEditorOptionExplanation(
                                        ${index},
                                        this.value
                                    )
                                "

                                placeholder="
                                    Explain why this option is correct or incorrect...
                                "
                            >${escapeHtml(
                                option.explanation
                            )}</textarea>

                        </div>


                        <button
                            type="button"

                            class="qb-option-remove"

                            onclick="
                                removeQuestionEditorOption(
                                    ${index}
                                )
                            "
                        >
                            ×
                        </button>

                    </div>

                `
            )
            .join("");

}


function addQuestionEditorOption() {

    questionEditorOptions.push({
        text: "",
        explanation: "",
        is_correct: false,
    });


    renderQuestionEditorOptions();

}


function removeQuestionEditorOption(
    index
) {

    if (
        questionEditorOptions.length <= 2
    ) {

        alert(
            "At least two options are required."
        );

        return;

    }


    const removedCorrect =
        questionEditorOptions[index]
            ?.is_correct;


    questionEditorOptions.splice(
        index,
        1
    );


    if (
        removedCorrect
        &&
        questionEditorOptions.length
    ) {

        questionEditorOptions[0]
            .is_correct = true;

    }


    renderQuestionEditorOptions();

}


function setCorrectQuestionEditorOption(
    index
) {

    questionEditorOptions
        .forEach(
            (
                option,
                optionIndex
            ) => {

                option.is_correct =
                    optionIndex
                    === index;

            }
        );


    renderQuestionEditorOptions();

}


function updateQuestionEditorOptionText(
    index,
    value
) {

    questionEditorOptions[index]
        .text = value;

}


function updateQuestionEditorOptionExplanation(
    index,
    value
) {

    questionEditorOptions[index]
        .explanation = value;

}
async function loadQuestionEditorTopics(
    selectedTopicId = null
) {

    const moduleId =
        qs("qbEditorModule")
            .value;


    const topicSelect =
        qs("qbEditorTopic");


    topicSelect.innerHTML = `
        <option value="">
            No topic
        </option>
    `;


    if (!moduleId) return;


    const topics =
        await api(
            `/api/question-bank/topics?module=${moduleId}`
        );


    topics.forEach(topic => {

        const option =
            document.createElement(
                "option"
            );


        option.value =
            topic.id;


        option.textContent =
            topic.name;


        topicSelect
            .appendChild(
                option
            );

    });


    if (selectedTopicId) {

        topicSelect.value =
            selectedTopicId;

    }

}
async function searchQuestionHighYieldNotes() {

    const query =
        qs("qbHighYieldSearch")
            .value
            .trim();


    const results =
        qs(
            "qbHighYieldSearchResults"
        );


    if (
        query.length < 2
    ) {

        results.innerHTML = "";

        return;

    }


    try {

        const notes =
            await api(
                `/api/admin/question-bank/high-yield-search?q=${encodeURIComponent(query)}`
            );


        // Use DOM listeners instead of building JavaScript in HTML attributes.
        // Titles may contain apostrophes, quotes or backslashes.
        if (qs("qbHighYieldSearch").value.trim() !== query) return;
        results.replaceChildren();
        for (const note of notes) {
            const button = document.createElement("button");
            button.type = "button";
            button.className = "qb-hy-search-result";
            button.textContent = note.title || "";
            button.addEventListener("click", () =>
                selectQuestionHighYieldNote(note.id, note.title || "")
            );
            results.appendChild(button);
        }

    }

    catch (err) {

        console.error(err);

    }

}


function selectQuestionHighYieldNote(
    id,
    title
) {

    selectedHighYieldNoteId =
        id;

    selectedHighYieldNoteTitle =
        title;


    qs(
        "qbHighYieldSearchResults"
    ).innerHTML = "";


    const selected =
        qs("qbSelectedHighYield");


    selected.classList.remove(
        "hidden"
    );


    selected.innerHTML = `

        <strong>
            Related note:
        </strong>

        ${escapeHtml(title)}

        <button
            type="button"
            class="qb-text-button"
            onclick="
                clearQuestionHighYieldNote()
            "
        >
            Remove
        </button>

    `;

}


function clearQuestionHighYieldNote() {

    selectedHighYieldNoteId = null;

    selectedHighYieldNoteTitle = "";


    qs("qbSelectedHighYield")
        .classList.add(
            "hidden"
        );


    qs("qbSelectedHighYield")
        .innerHTML = "";

}

async function saveQuestionFromEditor(status) {
    if (questionEditorSaving) return;

    const field = id => (qs(id)?.value || "").trim();
    const enteredOptions = questionEditorOptions.map(option => ({
        text: String(option.text ?? "").trim(),
        explanation: String(option.explanation ?? "").trim(),
        is_correct: Boolean(option.is_correct),
    }));

    // The editor starts with five empty slots, while the API allows two or more.
    // Ignore truly unused slots but never silently discard an explanation.
    if (enteredOptions.some(option => !option.text && option.explanation)) {
        alert("Add answer text to each option that has an explanation.");
        return;
    }
    const options = enteredOptions.filter(option => option.text);
    const payload = {
        internal_title: field("qbEditorInternalTitle"),
        module_id: Number(field("qbEditorModule")),
        topic_id: Number(field("qbEditorTopic")) || null,
        difficulty: field("qbEditorDifficulty"),
        stem: field("qbEditorStem"),
        overall_explanation: field("qbEditorOverallExplanation"),
        correct_answer_explanation: field("qbEditorCorrectExplanation"),
        key_learning_point: field("qbEditorLearningPoint"),
        clinical_tip: field("qbEditorClinicalTip"),
        common_mistake: field("qbEditorCommonMistake"),
        fy1_safety_point: field("qbEditorSafetyPoint"),
        references: field("qbEditorReferences"),
        status,
        options,
        primary_high_yield_note_id: selectedHighYieldNoteId,
        high_yield_anchor: field("qbHighYieldAnchor"),
    };

    if (!payload.module_id || !payload.stem) {
        alert("Module and question stem are required.");
        return;
    }
    if (options.length < 2) {
        alert("Enter at least two answer options. Unused blank slots may be left empty.");
        return;
    }
    if (new Set(options.map(option => option.text.toLowerCase())).size !== options.length) {
        alert("Duplicate answer options are not allowed.");
        return;
    }
    if (options.filter(option => option.is_correct).length !== 1) {
        alert("Select exactly one of the filled answer options as correct.");
        return;
    }

    const questionId = editingQuestionBankQuestionId;
    questionEditorSaving = true;
    const buttons = Array.from(document.querySelectorAll("#questionEditorPage .qb-editor-actions button"));
    buttons.forEach(button => button.disabled = true);
    let result;
    try {
        result = await api(
            questionId
                ? "/api/admin/question-bank/question/" + questionId
                : "/api/admin/question-bank/question",
            {
                method: questionId ? "PUT" : "POST",
                body: JSON.stringify(payload),
            }
        );
    } catch (err) {
        let message = err.message || "Unknown error";
        try { message = JSON.parse(message).message || message; } catch (_) {}
        alert("Could not save question: " + message);
        return;
    } finally {
        questionEditorSaving = false;
        buttons.forEach(button => button.disabled = false);
    }

    // The server accepted the save. A refresh error must not suggest retrying
    // the POST (which could create a duplicate question).
    const savedId = questionId || result?.id;
    if (savedId) editingQuestionBankQuestionId = savedId;
    alert(status === "draft" ? "Draft saved." : "Question published.");
    for (const id of ["qbAdminSearch", "qbAdminModuleFilter", "qbAdminDifficultyFilter", "qbAdminStatusFilter"]) {
        const input = qs(id);
        if (input) input.value = "";
    }
    try {
        await showQuestionBankAdmin();
    } catch (err) {
        console.error("Question saved but list refresh failed:", err);
        alert("Question saved. Return to the Question Bank list to refresh it.");
    }
}

async function loadQuestionIntoEditor(
    questionId
) {

    const question =
        await api(
            `/api/admin/question-bank/question/${questionId}`
        );


    qs("qbEditorInternalTitle")
        .value =
        question.internal_title || "";


    qs("qbEditorModule")
        .value =
        question.module_id;


    await loadQuestionEditorTopics(
        question.topic_id
    );


    qs("qbEditorDifficulty")
        .value =
        question.difficulty;


    qs("qbEditorStem")
        .value =
        question.stem || "";


    qs(
        "qbEditorOverallExplanation"
    ).value =
        question.overall_explanation
        || "";


    qs(
        "qbEditorCorrectExplanation"
    ).value =
        question.correct_answer_explanation
        || "";


    qs(
        "qbEditorLearningPoint"
    ).value =
        question.key_learning_point
        || "";


    qs(
        "qbEditorClinicalTip"
    ).value =
        question.clinical_tip
        || "";


    qs(
        "qbEditorCommonMistake"
    ).value =
        question.common_mistake
        || "";


    qs(
        "qbEditorSafetyPoint"
    ).value =
        question.fy1_safety_point
        || "";


    qs("qbEditorReferences")
        .value =
        question.references_text
        || "";


    questionEditorOptions =
        question.options.map(
            option => ({

                text:
                    option.option_text,

                explanation:
                    option.explanation
                    || "",

                is_correct:
                    !!option.is_correct,

            })
        );


    renderQuestionEditorOptions();


    selectedHighYieldNoteId =
        question
            .primary_high_yield_note_id;


    qs("qbHighYieldAnchor")
        .value =
        question.high_yield_anchor
        || "";


    if (
        selectedHighYieldNoteId
    ) {

        const selected =
            qs(
                "qbSelectedHighYield"
            );


        selected.classList.remove(
            "hidden"
        );


        selected.innerHTML =
            `
                High-Yield note
                #${selectedHighYieldNoteId}
            `;
    }
}

async function archiveQuestionBankQuestion(
    questionId
) {

    if (
        !confirm(
            "Archive this question?"
        )
    ) return;


    try {

        await api(
            `/api/admin/question-bank/question/${questionId}`,
            {
                method: "DELETE"
            }
        );


        await loadAdminQuestions();

    }

    catch (err) {

        alert(
            "Could not archive question: "
            + err.message
        );

    }

}

// --------------------------
// HIGH-YIELD PAGE
// --------------------------

let highYieldRootId = null;
let highYieldSelectedNoteId = null;

function normalizeName(name) {
    return String(name || "").toLowerCase().replace(/\s+/g, "").replace(/-/g, "");
}

async function getHighYieldRoot() {
    if (!flatCategories.length) {
        await fetchCategoriesTree();
    }

    const root = flatCategories.find(
        (c) => !c.parent_id && normalizeName(c.name) === "highyield"
    );

    if (!root) {
        alert('High-Yield root category not found. Check app.py seed and reload PythonAnywhere.');
        return null;
    }

    highYieldRootId = root.id;
    return root;
}

function getDirectChildren(parentId) {
    return flatCategories.filter((c) => c.parent_id === parentId);
}

async function showHighYieldPage() {
    switchView("highYield");

    await fetchCategoriesTree();

    const root = await getHighYieldRoot();
    if (!root) return;

    await renderHighYieldSidebar(root.id);

    qs("highYieldBreadcrumb").textContent = "High-Yield Facts";
    qs("highYieldNoteTitle").textContent = "High-Yield Facts";
    qs("highYieldNoteBody").innerHTML = `
        <p>Select a topic from the left menu.</p>
    `;
    qs("highYieldAtGlance").innerHTML = `
        <p>Select a note to edit or view its At a Glance summary.</p>
    `;
    qs("highYieldKeyPoint").classList.add("hidden");
}

async function renderHighYieldSidebar(rootId) {
    const sidebar = qs("highYieldSidebar");
    if (!sidebar) return;

    sidebar.innerHTML = "";

    // High-Yield categories only: alphabetical order
    const categories = getDirectChildren(rootId, true);

    if (!categories.length) {
        sidebar.innerHTML = `
            <div class="empty-state" style="color: rgba(255,255,255,0.75); padding: 1rem 0;">
                <p>No High-Yield categories yet.</p>
            </div>
        `;
        return;
    }

    for (const cat of categories) {
        // High-Yield notes only: alphabetical order
        const notes = (await api(`/api/notes?category=${cat.id}`)).sort((a, b) =>
            a.title.localeCompare(b.title, undefined, {
                sensitivity: "base",
                numeric: true,
            })
        );

        const group = document.createElement("div");
        group.className = "hy-menu-category";

        const notesHtml = notes.length
            ? notes.map((note) => `
                <button class="hy-menu-note" onclick="openHighYieldNote(${note.id})">
                    ${escapeHtml(note.title)}
                </button>
            `).join("")
            : `<div style="color: rgba(255,255,255,0.55); font-size: 0.85rem; padding: 0.5rem 0.65rem;">No notes yet</div>`;

        group.innerHTML = `
            <button class="hy-menu-category-title" onclick="toggleHighYieldCategory(this)">
                <span>
                    <i class="fas fa-stethoscope"></i>
                    ${escapeHtml(cat.name)}
                </span>

                <span class="hy-category-admin">
                    <span class="hy-mini-btn" title="Rename" onclick="event.stopPropagation(); promptRenameHighYieldCategory(${cat.id})">
                        <i class="fas fa-pen"></i>
                    </span>
                    <span class="hy-mini-btn" title="Delete" onclick="event.stopPropagation(); promptDeleteHighYieldCategory(${cat.id})">
                        <i class="fas fa-trash"></i>
                    </span>
                </span>

                <span>⌄</span>
            </button>

            <div class="hy-menu-notes">
                ${notesHtml}
            </div>
        `;

        sidebar.appendChild(group);
    }

    const firstGroup = sidebar.querySelector(".hy-menu-category");
    if (firstGroup) firstGroup.classList.add("open");
}

function toggleHighYieldCategory(button) {
    const group = button.closest(".hy-menu-category");
    if (!group) return;
    group.classList.toggle("open");
}

async function openHighYieldNote(noteId) {
    highYieldSelectedNoteId = noteId;

    const note = await api(`/api/note/${noteId}`);

    qs("highYieldNoteTitle").textContent = note.title;

    const cat = getCategoryById(note.category_id);
    const path = cat ? cat.path.replaceAll(" :: ", " › ") : "High-Yield Facts";
    qs("highYieldBreadcrumb").textContent = path;

    renderHighYieldNoteContent(note.content);
    renderHighYieldAtGlance(note.high_yield_glance || "", note.id);

    document.querySelectorAll(".hy-menu-note").forEach((btn) => {
        btn.classList.toggle(
            "active",
            btn.textContent.trim() === note.title.trim()
        );
    });
}

function isHighYieldHeadingElement(el) {
    if (!el || el.nodeType !== 1) return false;

    return (
        el.matches(".heading-block, .main-heading, h1, h2, h3") ||
        !!el.querySelector(".main-heading")
    );
}

function htmlHasRealContent(html) {
    const temp = document.createElement("div");
    temp.innerHTML = html || "";

    const text = temp.textContent.replace(/\u00A0/g, " ").trim();
    const hasMedia = temp.querySelector("img, table, iframe");

    return text.length > 0 || !!hasMedia;
}

function renderHighYieldNoteContent(content) {
    const body = qs("highYieldNoteBody");
    const keyBox = qs("highYieldKeyPoint");
    const keyText = qs("highYieldKeyPointText");

    if (!body || !keyBox || !keyText) return;

    const temp = document.createElement("div");
    temp.innerHTML = content || "";

    const nodes = Array.from(temp.childNodes);

    const firstHeadingIndex = nodes.findIndex((node) => {
        if (node.nodeType !== 1) return false;
        return isHighYieldHeadingElement(node);
    });

    // If there is no heading, keep the note normal and hide Key Point
    if (firstHeadingIndex === -1) {
        keyText.innerHTML = "";
        keyBox.classList.add("hidden");
        body.innerHTML = content || `<p>No content yet.</p>`;
        return;
    }

    const keyNodes = nodes.slice(0, firstHeadingIndex);
    const bodyNodes = nodes.slice(firstHeadingIndex);

    const keyContainer = document.createElement("div");
    keyNodes.forEach((node) => keyContainer.appendChild(node.cloneNode(true)));

    const bodyContainer = document.createElement("div");
    bodyNodes.forEach((node) => bodyContainer.appendChild(node.cloneNode(true)));

    const keyHtml = keyContainer.innerHTML.trim();
    const bodyHtml = bodyContainer.innerHTML.trim();

    if (htmlHasRealContent(keyHtml)) {
        keyText.innerHTML = keyHtml;
        keyBox.classList.remove("hidden");
    } else {
        keyText.innerHTML = "";
        keyBox.classList.add("hidden");
    }

    body.innerHTML = bodyHtml || `<p>No note body after the first heading yet.</p>`;
}

function renderHighYieldAtGlance(glanceContent = "", noteId = null) {
    const glance = qs("highYieldAtGlance");
    if (!glance) return;

    const isAdmin = currentUser && currentUser.role === "admin";

    if (isAdmin && noteId) {
        glance.innerHTML = `
            <div class="hy-glance-editor-wrap">
                <div class="hy-glance-toolbar">
                    <button type="button" class="editor-btn" onclick="formatHighYieldGlanceText('bold')" title="Bold">
                        <i class="fas fa-bold"></i>
                    </button>

                    <button type="button" class="editor-btn" onclick="formatHighYieldGlanceText('italic')" title="Italic">
                        <i class="fas fa-italic"></i>
                    </button>

                    <button type="button" class="editor-btn" onclick="formatHighYieldGlanceText('underline')" title="Underline">
                        <i class="fas fa-underline"></i>
                    </button>

                    <button type="button" class="editor-btn" onclick="formatHighYieldGlanceText('insertUnorderedList')" title="List">
                        <i class="fas fa-list-ul"></i>
                    </button>
                </div>

                <div
                    id="highYieldGlanceEditor"
                    class="hy-glance-editor"
                    contenteditable="true"
                    data-note-id="${noteId}"
                >${glanceContent || ""}</div>

                <button
                    type="button"
                    class="btn btn-primary hy-glance-save-btn"
                    onclick="saveHighYieldGlance()"
                >
                    Save At a Glance
                </button>
            </div>
        `;

        return;
    }

    if (htmlHasRealContent(glanceContent)) {
        glance.innerHTML = `
            <div class="hy-glance-view">
                ${glanceContent}
            </div>
        `;
    } else {
        glance.innerHTML = `
            <p>No At a Glance summary yet.</p>
        `;
    }
}

function formatHighYieldGlanceText(cmd) {
    const editor = qs("highYieldGlanceEditor");
    if (!editor) return;

    restoreHighYieldGlanceSelection();

    editor.focus();
    document.execCommand(cmd, false, null);

    saveHighYieldGlanceSelection();
}

async function saveHighYieldGlance() {
    const editor = qs("highYieldGlanceEditor");

    if (!editor || !highYieldSelectedNoteId) {
        alert("No High-Yield note selected.");
        return;
    }

    try {
        await api(`/api/note/${highYieldSelectedNoteId}/high_yield_glance`, {
            method: "PUT",
            body: JSON.stringify({
                high_yield_glance: editor.innerHTML.trim(),
            }),
        });

        alert("At a Glance saved.");
    } catch (err) {
        alert("Error saving At a Glance: " + err.message);
    }
}

async function addHighYieldCategory() {
    const root = await getHighYieldRoot();
    if (!root) return;

    await promptAddSubcategory(root.id);
    await fetchCategoriesTree();
    await showHighYieldPage();
}

async function promptRenameHighYieldCategory(catId) {
    await promptRenameCategory(catId);
    await fetchCategoriesTree();
    await showHighYieldPage();
}

async function promptDeleteHighYieldCategory(catId) {
    await promptDeleteCategory(catId);
    await fetchCategoriesTree();
    await showHighYieldPage();
}

async function showHighYieldAdmin() {
    const root = await getHighYieldRoot();
    if (!root) return;

    openCategoryById(root.id);
}
// --------------------------
// ADMIN – CATEGORIES
// --------------------------
async function promptAddSubcategory(parentId) {
    if (!currentUser || currentUser.role !== "admin") return;
    const parent = getCategoryById(parentId);
    const name = prompt(
        `Add new subcategory under "${parent ? parent.name : "category"}":`
    );
    if (!name) return;

    try {
        await api("/api/category", {
            method: "POST",
            body: JSON.stringify({ name, parent_id: parentId }),
        });
        await fetchCategoriesTree();
        openCategoryById(parentId);
    } catch (err) {
        alert("Error creating subcategory: " + err.message);
    }
}

async function promptRenameCategory(catId) {
    if (!currentUser || currentUser.role !== "admin") return;
    const cat = getCategoryById(catId);
    const name = prompt("New name:", cat ? cat.name : "");
    if (!name) return;

    try {
        await api(`/api/category/${catId}`, {
            method: "PUT",
            body: JSON.stringify({ name }),
        });
        await fetchCategoriesTree();
        const parentId = cat.parent_id || catId;
        if (parentId) openCategoryById(parentId);
    } catch (err) {
        alert("Error renaming category: " + err.message);
    }
}

async function promptDeleteCategory(catId) {
    if (!currentUser || currentUser.role !== "admin") return;
    const cat = getCategoryById(catId);
    if (!cat) return;

    if (
        !confirm(
            `Delete category "${cat.name}"? You must move/delete its content first.`
        )
    )
        return;

    try {
        const res = await api(`/api/category/${catId}`, { method: "DELETE" });
        if (res.message) alert(res.message);
        await fetchCategoriesTree();
        if (cat.parent_id) openCategoryById(cat.parent_id);
        else showManageCategories();
    } catch (err) {
        alert("Error deleting category: " + err.message);
    }
}

// stubs for the admin buttons on the 3 big home cards
async function addSubcategory(rootName) {
    if (!currentUser || currentUser.role !== "admin") return;
    if (!flatCategories.length) {
        await fetchCategoriesTree();
    }
    const root = flatCategories.find(
        (c) => !c.parent_id && c.name === rootName
    );
    if (!root) {
        alert("Root category not found yet, try reloading page.");
        return;
    }
    promptAddSubcategory(root.id);
}

function editCategory(rootName) {
    alert(
        "Editing the 3 main root categories is disabled. You can only edit their subcategories."
    );
}

// --------------------------
// ADMIN – NOTES
// --------------------------
function fillNoteFormSelects(preselectedCategoryId = null) {
    const rootSelect = elements.noteFormCategory;
    const subSelect = elements.noteFormSubcategory;
    if (!rootSelect || !subSelect) return;

    rootSelect.innerHTML = `<option value="">Select Category</option>`;
    subSelect.innerHTML = `<option value="">Select Subcategory</option>`;

    const roots = flatCategories.filter((c) => !c.parent_id);
    roots.forEach((r) => {
        const opt = document.createElement("option");
        opt.value = r.id;
        opt.textContent = r.name;
        rootSelect.appendChild(opt);
    });

    function populateSubs(rootId, selectedLeafId = null) {
        subSelect.innerHTML = `<option value="">Select Subcategory</option>`;
        if (!rootId) return;
        const descendants = getDescendantsOf(parseInt(rootId, 10));
        descendants.forEach((c) => {
            const opt = document.createElement("option");
            opt.value = c.id;
            opt.textContent = c.path.replace(/^.+ :: /, "");
            subSelect.appendChild(opt);
        });
        if (selectedLeafId) {
            subSelect.value = selectedLeafId;
        }
    }

    rootSelect.onchange = () => {
        populateSubs(rootSelect.value);
    };

    if (preselectedCategoryId) {
        const root = getRootForCategory(preselectedCategoryId);
        if (root) {
            rootSelect.value = root.id;
            populateSubs(root.id, preselectedCategoryId);
        }
    }
}

function showAddNote(categoryId = null) {
    if (!currentUser || currentUser.role !== "admin") {
        alert("Admin only");
        return;
    }

    switchView("addNote");

    editingNoteId = null;
    hasUnsavedChanges = false;

    qs("addNoteTitle").textContent = "Add New Note";

    elements.noteFormTitle.value = "";
    elements.noteFormContent.innerHTML = "";

    const sources = qs("noteFormSources");
    const tags = qs("noteFormTags");

    if (sources) sources.value = "";
    if (tags) tags.value = "";

    fillNoteFormSelects(categoryId);

    hasUnsavedChanges = false;
}

function formatText(cmd) {
    document.execCommand(cmd, false, null);
    elements.noteFormContent.focus();
}

function insertHeading() {
  const editor = elements.noteFormContent;
  if (!editor) return;

  const sel = window.getSelection();
  if (!sel.rangeCount) return;

  const range = sel.getRangeAt(0);

  // If selection is outside editor, focus editor and insert at end
  if (!editor.contains(range.commonAncestorContainer)) {
    editor.focus();
  }

  const selectedText = sel.toString().trim();

  // If user selected text -> wrap it as a heading block
  if (selectedText) {
    document.execCommand(
      "insertHTML",
      false,
      `<div class="heading-block"><div class="main-heading">${escapeHtml(selectedText)}</div></div><p><br></p>`
    );
  } else {
    // No selection -> create an empty heading that user can type into
    document.execCommand(
      "insertHTML",
      false,
      `<div class="heading-block"><div class="main-heading" contenteditable="true">Heading</div></div><p><br></p>`
    );
  }

  editor.focus();
}

// helper (safe for headings)
function escapeHtml(str) {
  return str.replace(/[&<>"']/g, (m) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  }[m]));
}


function insertSubHeading() {
  const text = prompt("Sub-heading text:");
  if (!text) return;

  styledSectionCounter = 1;
    
  const editor = elements.noteFormContent;
  const sel = window.getSelection();
  if (!sel.rangeCount) return;

  // Find nearest heading-block before cursor
  const range = sel.getRangeAt(0);
  let node = range.startContainer;

  // walk up to element
  if (node.nodeType === 3) node = node.parentElement;

  // Search for previous heading-block in DOM order
  let headingBlock = node.closest(".heading-block");

  // If not inside a heading-block, find the last heading-block before cursor
  if (!headingBlock) {
    const all = Array.from(editor.querySelectorAll(".heading-block"));
    headingBlock = all.reverse().find(hb => {
      try {
        return hb.compareDocumentPosition(node) & Node.DOCUMENT_POSITION_FOLLOWING;
      } catch(e){ return false; }
    });
  }

  // If still none, create a heading first
  if (!headingBlock) {
    document.execCommand("insertHTML", false, `<div class="heading-block"><div class="main-heading">Heading</div></div>`);
    headingBlock = editor.querySelector(".heading-block:last-of-type");
  }

  const block = document.createElement("div");
  block.className = "subheading-block";
  block.innerHTML = `
    <div class="subheading-title">${text}</div>
    <div class="subheading-body"><p><br></p></div>
  `;

  headingBlock.appendChild(block);

  // Move caret inside the subheading body
  const body = block.querySelector(".subheading-body");
  placeCaretAtStart(body);

  editor.focus();
}

function placeCaretAtStart(el) {
  const range = document.createRange();
  const sel = window.getSelection();
  range.selectNodeContents(el);
  range.collapse(true);
  sel.removeAllRanges();
  sel.addRange(range);
}

function isInsideSubheadingBody() {
  const sel = window.getSelection();
  if (!sel.rangeCount) return null;
  let node = sel.getRangeAt(0).startContainer;
  if (node.nodeType === 3) node = node.parentElement;
  return node ? node.closest(".subheading-body") : null;
}

function moveCaretAfter(element) {
  const range = document.createRange();
  const sel = window.getSelection();
  range.setStartAfter(element);
  range.collapse(true);
  sel.removeAllRanges();
  sel.addRange(range);
}

function isEffectivelyEmpty(el) {
  // empty if only <br> or whitespace
  const text = el.textContent.replace(/\u00A0/g, " ").trim();
  const hasNonEmptyText = text.length > 0;
  const hasMedia = el.querySelector("img, table");
  return !hasNonEmptyText && !hasMedia;
}

function initSubheadingLineBehavior() {
  const editor = elements.noteFormContent;
  if (!editor) return;

  editor.addEventListener("keydown", (e) => {
    const body = isInsideSubheadingBody();
    if (!body) return;

    // SHIFT+ENTER => end the subheading (stop line)
    if (e.key === "Enter" && e.shiftKey) {
      e.preventDefault();
      const subBlock = body.closest(".subheading-block");
      if (!subBlock) return;

      // insert a clean paragraph after the subheading block and move caret there
      subBlock.insertAdjacentHTML("afterend", `<p><br></p>`);
      moveCaretAfter(subBlock);
      document.execCommand("insertHTML", false, `<br>`); // ensures visible caret line
      return;
    }

    // ENTER twice on empty line => end the subheading
    if (e.key === "Enter" && !e.shiftKey) {
      // If current body looks empty-ish, and user presses Enter again, end block
      // We detect: caret is in an empty paragraph inside subheading body
      const currentP = (window.getSelection().rangeCount ? window.getSelection().getRangeAt(0).startContainer : null);
      let pEl = currentP && currentP.nodeType === 3 ? currentP.parentElement : currentP;
      if (pEl && pEl.nodeType === 1) pEl = pEl.closest("p");

      if (pEl && pEl.closest(".subheading-body") && isEffectivelyEmpty(pEl)) {
        // If the previous sibling paragraph is also empty => that's "double enter"
        const prev = pEl.previousElementSibling;
        if (prev && prev.tagName === "P" && isEffectivelyEmpty(prev)) {
          e.preventDefault();
          const subBlock = body.closest(".subheading-block");
          if (!subBlock) return;

          subBlock.insertAdjacentHTML("afterend", `<p><br></p>`);
          moveCaretAfter(subBlock);
        }
      }
    }
  });
}

function initTabBulletBehavior() {
  const editor = elements.noteFormContent;
  if (!editor) return;

  editor.addEventListener("keydown", (e) => {
    if (e.key !== "Tab") return;

    // Let Cmd/Ctrl + Tab be used for the numbered box shortcut
    if (e.metaKey || e.ctrlKey) return;

    // Only affect the editor
    const sel = window.getSelection();
    if (!sel.rangeCount) return;
    const range = sel.getRangeAt(0);
    if (!editor.contains(range.commonAncestorContainer)) return;

    e.preventDefault();

    const li = (range.startContainer.nodeType === 3 ? range.startContainer.parentElement : range.startContainer)
      .closest("li");

    if (li) {
      // already in a list -> indent/outdent like Word
      document.execCommand(e.shiftKey ? "outdent" : "indent", false, null);
      return;
    }

    // not in list -> create bullet list (Tab makes first bullet)
    document.execCommand("insertUnorderedList", false, null);

    // If Shift+Tab on a fresh bullet, outdent immediately
    if (e.shiftKey) document.execCommand("outdent", false, null);
  });
}

function initEditorShortcuts() {
  const editor = elements.noteFormContent;
  if (!editor) return;

  editor.addEventListener("keydown", (e) => {
    const isCmdOrCtrl = e.metaKey || e.ctrlKey;

    if (!isCmdOrCtrl) return;

    // Cmd/Ctrl + H = main heading
    if (e.key.toLowerCase() === "h") {
      e.preventDefault();
      insertHeading();
    }

      
    // Cmd/Ctrl + S = subheading
    if (e.key.toLowerCase() === "s") {
      e.preventDefault();
      applyStyledSectionTitle();
    }
  
  });
}


function insertList() {
    document.execCommand("insertUnorderedList", false, null);
}

function insertLink() {
    const url = prompt("URL:");
    if (!url) return;
    const text = prompt("Link text:") || url;
    document.execCommand(
        "insertHTML",
        false,
        `<a href="${url}" target="_blank">${text}</a>`
    );
}

const SAVED_COLORS_KEY = "clinicalrootsSavedTextColors";
const MAX_SAVED_COLORS = 8;

function getSavedColors() {
    try {
        return JSON.parse(localStorage.getItem(SAVED_COLORS_KEY)) || [];
    } catch (e) {
        return [];
    }
}

function setSavedColors(colors) {
    localStorage.setItem(SAVED_COLORS_KEY, JSON.stringify(colors));
}

function toggleColorPicker() {
    saveEditorSelection();

    const panel = qs("colorPickerPanel");
    if (!panel) return;

    panel.classList.toggle("hidden");
    renderSavedColors();
}
function previewPickedColor(color) {
    const picker = qs("textColorPicker");
    if (picker) picker.value = color;
}

function applyPickedColor(color = null) {
    const picked = color || qs("textColorPicker")?.value;

    if (!picked) return;

    restoreEditorSelection();

    document.execCommand("foreColor", false, picked);

    savedEditorSelectionRange = null;
    hasUnsavedChanges = true;

    if (elements.noteFormContent) {
        elements.noteFormContent.focus();
    }
}

function savePickedColor() {
    const picked = qs("textColorPicker")?.value;

    if (!picked) return;

    let colors = getSavedColors();

    // Remove duplicate first, so saving an existing color moves it to the front
    colors = colors.filter((c) => c.toLowerCase() !== picked.toLowerCase());

    colors.unshift(picked);

    if (colors.length > MAX_SAVED_COLORS) {
        colors = colors.slice(0, MAX_SAVED_COLORS);
    }

    setSavedColors(colors);
    renderSavedColors();
}

function renderSavedColors() {
    const bar = qs("savedColorsBar");
    if (!bar) return;

    const colors = getSavedColors();

    if (!colors.length) {
        bar.innerHTML = `<span class="saved-color-empty">No saved colors yet</span>`;
        return;
    }

    bar.innerHTML = "";

    colors.forEach((color) => {
        const swatch = document.createElement("button");
        swatch.type = "button";
        swatch.className = "saved-color-swatch";
        swatch.style.backgroundColor = color;
        swatch.title = color;

        swatch.onclick = () => {
            previewPickedColor(color);
            applyPickedColor(color);
        };

        bar.appendChild(swatch);
    });
}

// Keep the old function name so any old onclick still works
function changeTextColor() {
    toggleColorPicker();
}

function insertArrow() {
    const arrow = prompt("add arrow: ⟶ , ⮕ ", "⮕ , ⟶");
    if (!arrow) return;
    document.execCommand("insertText", false, arrow + " ");
}

let currentFontMode = "default"; // "default" | "times"

function toggleFont() {
    currentFontMode = currentFontMode === "default" ? "times" : "default";

    // execCommand uses limited font names, Times New Roman usually works as "Times New Roman"
    const font = currentFontMode === "times" ? "Times New Roman" : "Arial";

    // Apply to selected text (or affects typing at caret)
    document.execCommand("fontName", false, font);
    elements.noteFormContent.focus();
}

function changeWritingSize(size) {
    if (!size) return;

    const editor = elements.noteFormContent;
    if (!editor) return;

    restoreEditorSelection();

    const selection = window.getSelection();

    if (!selection.rangeCount) return;

    const range = selection.getRangeAt(0);

    if (!editor.contains(range.commonAncestorContainer)) return;

    if (!selection.isCollapsed) {
        const selectedContent = range.extractContents();

        const span = document.createElement("span");
        span.style.fontSize = size;
        span.appendChild(selectedContent);

        range.insertNode(span);

        range.setStartAfter(span);
        range.collapse(true);
        selection.removeAllRanges();
        selection.addRange(range);

        savedEditorSelectionRange = null;
        hasUnsavedChanges = true;
        editor.focus();
        return;
    }

    document.execCommand(
        "insertHTML",
        false,
        `<span style="font-size:${size};">&#8203;</span>`
    );

    hasUnsavedChanges = true;
    editor.focus();
}

function toggleSectionTitlePanel() {
    saveEditorSelection();

    const panel = qs("sectionTitlePanel");
    if (!panel) return;

    panel.classList.toggle("hidden");

    const input = qs("sectionTitleNumberInput");
    if (input) setTimeout(() => input.focus(), 0);
}

function openSectionNumberEdit(numberElement) {
    const savedScrollY = window.scrollY;
    const savedScrollX = window.scrollX;

    activeSectionNumberElement = numberElement;

    const panel = qs("sectionTitlePanel");
    const input = qs("sectionTitleNumberInput");

    if (!panel || !input) return;

    input.value = numberElement.textContent.trim();

    panel.classList.remove("hidden");

    requestAnimationFrame(() => {
        try {
            input.focus({ preventScroll: true });
        } catch (e) {
            input.focus();
        }

        input.select();

        window.scrollTo(savedScrollX, savedScrollY);
    });
}

function applyStyledSectionTitle() {
    const editor = elements.noteFormContent;
    if (!editor) return;

    const numberInput = qs("sectionTitleNumberInput");
    const panel = qs("sectionTitlePanel");

    // If admin double-clicked an existing number box, edit that number
    if (activeSectionNumberElement) {
        const rawNumber = numberInput ? numberInput.value.trim() : "";

        if (!rawNumber) {
            alert("Please enter a number or label.");
            return;
        }

        activeSectionNumberElement.textContent = rawNumber;

        const numericValue = parseInt(rawNumber, 10);

        if (!isNaN(numericValue)) {
            styledSectionCounter = numericValue + 1;
        }

        activeSectionNumberElement = null;

        if (numberInput) numberInput.value = "";
        if (panel) panel.classList.add("hidden");

        hasUnsavedChanges = true;

        try {
            editor.focus({ preventScroll: true });
        } catch (e) {
            editor.focus();
        }

        return;
    }

    // Normal click: insert number box at cursor.
    // If text is selected, put the number before the selected text.
    restoreEditorSelection();

    const selection = window.getSelection();
    const currentNumber = styledSectionCounter;
    styledSectionCounter++;

    let selectedText = "";

    if (selection.rangeCount) {
        selectedText = selection.toString().trim();
    }

    let html = "";

    if (selectedText) {
        html = `
            <span class="styled-section-number" contenteditable="true">${currentNumber}</span>
            <span class="styled-section-text">${escapeHtml(selectedText)}</span>&nbsp;
        `;
    } else {
        html = `
            <span class="styled-section-number" contenteditable="true">${currentNumber}</span>&nbsp;
        `;
    }

    document.execCommand("insertHTML", false, html);

    if (numberInput) numberInput.value = "";
    if (panel) panel.classList.add("hidden");

    savedEditorSelectionRange = null;
    hasUnsavedChanges = true;

    try {
        editor.focus({ preventScroll: true });
    } catch (e) {
        editor.focus();
    }
}

function insertImage() {
    const choice = prompt("Type 1 for image URL, or 2 to upload from device:");

    if (choice === "1") {
        const url = prompt("Image URL:");
        if (!url) return;

        const alt = prompt("Description:") || "";

        document.execCommand(
            "insertHTML",
            false,
            `<img src="${url}" alt="${escapeHtml(alt)}" style="max-width:100%;height:auto;">`
        );

        return;
    }

    if (choice === "2") {
        const input = qs("imageUploadInput");
        if (input) input.click();
        return;
    }

    alert("Invalid choice.");
}

function handleImageUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Please upload an image file.");
        return;
    }

    const reader = new FileReader();

    reader.onload = function(e) {
        document.execCommand(
            "insertHTML",
            false,
            `<img src="${e.target.result}" alt="Uploaded image" style="max-width:100%;height:auto;">`
        );
    };

    reader.readAsDataURL(file);

    event.target.value = "";
}

// ==========================
// UNSAVED CHANGES WARNING
// ==========================

function initUnsavedChangesWarning() {

    const editor = elements.noteFormContent;
    const title = elements.noteFormTitle;

    if (editor) {
        editor.addEventListener("input", () => {
            hasUnsavedChanges = true;
        });
    }

    if (title) {
        title.addEventListener("input", () => {
            hasUnsavedChanges = true;
        });
    }

    // Browser/tab close warning
    window.addEventListener("beforeunload", (e) => {

        if (!hasUnsavedChanges) return;

        e.preventDefault();
        e.returnValue = "";

    });
}

// Custom warning before leaving editor pages
function confirmLeaveEditor() {

    if (!hasUnsavedChanges) return true;

    return confirm(
        "You sure u dont want to save it zainy? 😭"
    );
}

function initCleanPasteBehavior() {
  const editor = elements.noteFormContent;
  if (!editor) return;

  editor.addEventListener("paste", (e) => {
    e.preventDefault();

    const text = (e.clipboardData || window.clipboardData).getData("text/plain");

    document.execCommand(
      "insertHTML",
      false,
      `<span style="color:#000000; font-family: inherit;">${escapeHtml(text).replace(/\n/g, "<br>")}</span>`
    );
  });
}

function insertKeyConcept() {
  const editor = elements.noteFormContent;
  if (!editor) return;

  const html = `
<div class="key-concept-card">
<div class="key-concept-toggle">💡 Key Concept: <span contenteditable="true">What is this?</span> ⌄</div>

<div class="key-concept-popup">
<div class="key-concept-title" contenteditable="true">Key Concept</div>

<div contenteditable="true">

</div>

</div>
</div>

<p><br></p>
`;

  document.execCommand("insertHTML", false, html);
  editor.focus();
}


async function saveNote(isDraft) {
    if (!currentUser || currentUser.role !== "admin") {
        alert("Admin only");
        return;
    }

    const title = elements.noteFormTitle.value.trim();
    const content = elements.noteFormContent.innerHTML.trim();
    const leafId = elements.noteFormSubcategory.value;

    const categoryId = leafId || null;

    if (!title || !content || !categoryId) {
        alert("Title, content and subcategory are required.");
        return;
    }

    const payload = {
        title,
        content,
        category: parseInt(categoryId, 10),
        is_draft: !!isDraft,
    };

    try {
        if (editingNoteId) {
            await api(`/api/note/${editingNoteId}`, {
                method: "PUT",
                body: JSON.stringify(payload),
            });

            alert("Note updated.");
        } else {
            await api("/api/note", {
                method: "POST",
                body: JSON.stringify(payload),
            });

            alert(isDraft ? "Draft saved." : "Note published.");
        }

        hasUnsavedChanges = false;

        await fetchCategoriesTree();
        showAdminDashboard();
    } catch (err) {
        alert("Error saving note: " + err.message);
    }
}

async function showAdminNotes(status) {
    if (!currentUser || currentUser.role !== "admin") {
        alert("Admin only");
        return;
    }

    switchView("adminNotes");

    const titleEl = qs("adminNotesTitle");
    const descEl = qs("adminNotesDescription");
    if (status === "published") {
        titleEl.textContent = "Published Notes";
        descEl.textContent = "View and edit published content.";
    } else if (status === "drafts") {
        titleEl.textContent = "Draft Notes";
        descEl.textContent = "Notes saved as draft (not visible to users).";
    } else {
        titleEl.textContent = "Recycle Bin";
        descEl.textContent =
            "Recently deleted notes. You can restore or permanently delete them.";
    }

    try {
        const notes = await api(`/api/admin/notes?status=${status}`);
        adminNoteCache = {};
        notes.forEach((n) => {
            adminNoteCache[n.id] = n;
        });

        const container = elements.adminNotesContainer;
        container.innerHTML = "";

        if (!notes.length) {
            container.innerHTML =
                '<div class="empty-state"><div class="empty-state-icon">📝</div><p>No notes in this section yet.</p></div>';
            return;
        }

        notes.forEach((n) => {
            const cat = getCategoryById(n.category_id);
            const catPath = cat ? cat.path : "(no category)";

            const card = document.createElement("div");
            card.className = "note-item";

            let actionsHtml = "";

            if (status === "bin") {
                actionsHtml = `
                    <div>
                        <button class="btn btn-secondary" onclick="event.stopPropagation(); restoreNote(${n.id})">Restore</button>
                        <button class="btn btn-danger" onclick="event.stopPropagation(); hardDeleteNote(${n.id})">Delete forever</button>
                    </div>
                `;
            } else {
                actionsHtml = `
                    <div>
                        <button class="btn btn-primary" onclick="event.stopPropagation(); editNote(${n.id})">Edit</button>
                        <button class="btn btn-danger" onclick="event.stopPropagation(); softDeleteNote(${n.id})">Delete</button>
                    </div>
                `;
            }

            card.innerHTML = `
                <div class="note-info">
                    <h4>${n.title}</h4>
                    <div class="note-meta">${catPath}</div>
                    <div class="note-views">${n.views} views · ${
                n.is_published ? "Published" : "Draft"
            }</div>
                </div>
                ${actionsHtml}
            `;

            container.appendChild(card);
        });
    } catch (err) {
        alert("Error loading admin notes: " + err.message);
    }
}

function editNote(id) {
    const note = adminNoteCache[id];
    if (!note) return;

    editingNoteId = id;
    switchView("addNote");
    qs("addNoteTitle").textContent = "Edit Note";

    elements.noteFormTitle.value = note.title;
    elements.noteFormContent.innerHTML = note.content || "";

    hasUnsavedChanges = false;

    fillNoteFormSelects(note.category_id);
}

async function softDeleteNote(id) {
    const note = adminNoteCache[id];
    if (!note) return;
    if (
        !confirm(
            `Send "${note.title}" to the bin? You can restore it later from Recycle Bin.`
        )
    )
        return;

    try {
        await api(`/api/note/${id}`, { method: "DELETE" });
        alert("Note moved to bin.");
        showAdminNotes("published");
    } catch (err) {
        alert("Error deleting note: " + err.message);
    }
}

async function restoreNote(id) {
    const note = adminNoteCache[id];
    if (!note) return;
    if (!confirm(`Restore "${note.title}"?`)) return;

    try {
        await api(`/api/note/${id}/restore`, { method: "POST" });
        alert("Note restored.");
        showAdminNotes("bin");
    } catch (err) {
        alert("Error restoring note: " + err.message);
    }
}

async function hardDeleteNote(id) {
    const note = adminNoteCache[id];
    if (!note) return;

    if (
        !confirm(
            `Permanently delete "${note.title}"? This cannot be undone.`
        )
    )
        return;
    if (!confirm("Really sure? This is the final confirmation.")) return;

    try {
        await api(`/api/note/${id}/hard_delete`, { method: "DELETE" });
        alert("Note permanently deleted.");
        showAdminNotes("bin");
    } catch (err) {
        alert("Error permanently deleting note: " + err.message);
    }
}

// --------------------------
// ADMIN – STATS & DASHBOARD
// --------------------------
async function fetchAdminStats() {
    try {
        const stats = await api("/api/admin_stats");
        elements.publishedCount.textContent = stats.total_notes;
        elements.draftsCount.textContent = stats.draft_notes;
        elements.deletedCount.textContent = stats.deleted_notes;
        elements.totalViews.textContent = stats.total_views;
    } catch (err) {
        console.error("Admin stats error:", err);
    }
}

async function fetchTopNotes() {
    try {
        await api("/api/note_views");
    } catch (err) {
        console.error("Top notes error:", err);
    }
}

async function showAdminDashboard() {
    if (!currentUser || currentUser.role !== "admin") {
        alert("Admin only.");
        return;
    }
    switchView("admin");
    await fetchCategoriesTree();
    await fetchAdminStats();
}

// change-password endpoint (you still need to add it in Flask)
async function changeAdminPassword() {
    if (!currentUser || currentUser.role !== "admin") {
        alert("Admin only.");
        return;
    }
    const oldPw = prompt("Enter current password:");
    if (!oldPw) return;
    const newPw = prompt("Enter new password:");
    if (!newPw) return;

    try {
        const res = await api("/api/admin/change_password", {
            method: "POST",
            body: JSON.stringify({ old_password: oldPw, new_password: newPw }),
        });
        alert(res.message || "Password changed.");
    } catch (err) {
        alert("Error changing password: " + err.message);
    }
}

// --------------------------
// ABOUT / TOOLS (client-side editing only)
// --------------------------
function editAboutContent() {
    if (!currentUser || currentUser.role !== "admin") return;
    const modal = qs("aboutEditorModal");
    const editor = qs("aboutEditor");
    const aboutContent = qs("aboutContent");
    editor.innerHTML = aboutContent.innerHTML;
    modal.style.display = "block";
}

function closeAboutEditor() {
    const modal = qs("aboutEditorModal");
    if (modal) modal.style.display = "none";
}

function formatAboutText(cmd) {
    document.execCommand(cmd, false, null);
    qs("aboutEditor").focus();
}

function insertAboutHeading() {
    const text = prompt("Heading text:");
    if (!text) return;
    document.execCommand("insertHTML", false, `<h3>${text}</h3>`);
}

function insertAboutList() {
    document.execCommand("insertUnorderedList", false, null);
}

function insertAboutLink() {
    const url = prompt("URL:");
    if (!url) return;
    const text = prompt("Link text:") || url;
    document.execCommand(
        "insertHTML",
        false,
        `<a href="${url}" target="_blank">${text}</a>`
    );
}

function saveAboutContent() {
    const editor = qs("aboutEditor");
    const aboutContent = qs("aboutContent");
    aboutContent.innerHTML = editor.innerHTML;
    closeAboutEditor();
    alert("About page updated for this session. (Not stored in DB yet.)");
}

function editToolsContent() {
    if (!currentUser || currentUser.role !== "admin") return;
    alert("Tools page editing persistence is not wired yet – coming later!");
}

// --------------------------
// NAV / VIEW HELPERS
// --------------------------
function hideAllPages() {
    document.querySelectorAll(".page").forEach((p) => p.classList.add("hidden"));
}

function switchView(name) {
    const currentlyEditingNote =
    !elements.pages.addNote.classList.contains("hidden");

if (
    currentlyEditingNote &&
    hasUnsavedChanges &&
    name !== "addNote"
) {
    const ok = confirmLeaveEditor();

    if (!ok) return;
}
    
  hideAllPages();
  const pageEl = elements.pages[name];

  if (!pageEl) {
    console.error("❌ switchView missing page:", name, elements.pages);

    // Never blank screen again:
    elements.pages.home?.classList.remove("hidden");

    // Visible error banner on screen
    document.body.insertAdjacentHTML(
      "afterbegin",
      `<div style="position:fixed;top:80px;left:0;right:0;z-index:9999;background:#ffeded;color:#7a0000;padding:10px 14px;border-bottom:1px solid #ffb3b3;font-family:sans-serif;">
        Missing page element for <b>${name}</b>. Check the HTML id and elements.pages mapping.
      </div>`
    );
    return;
  }

  pageEl.classList.remove("hidden");
}



function showHome() {
    switchView("home");      // no more dynamic fetch here
}


function showLibrary() {
  switchView("library");

  fetchAndRenderTopCategories().catch(err => {
    console.error("❌ Library load failed:", err);
    const grid = qs("subcategoriesGrid");
    if (grid) {
      grid.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">⚠️</div>
          <p>Could not load categories.</p>
          <p style="font-size:0.9rem;opacity:0.8;">${err.message}</p>
        </div>
      `;
    }
  });
}


function showTools() {
    switchView("tools");
}

function showIA() {
    switchView("ia");
}

function showAbout() {
    switchView("about");
}

async function openRootCategory(rootName) {
  if (!flatCategories.length) await fetchCategoriesTree();
  const root = flatCategories.find((c) => !c.parent_id && c.name === rootName);
  if (!root) {
    alert(`Root category "${rootName}" not found.`);
    return;
  }
  showLibrary();
  openCategoryById(root.id);
}


// Manage Categories: show the 3 roots, then drill down with openCategoryById
async function showManageCategories() {
    await fetchCategoriesTree();

    switchView("category");
    qs("categoryTitle").textContent = "Manage Categories";
    qs("categoryDescription").textContent =
        "Click a category to drill down. You can add/edit/delete subcategories (but not the top 3 roots).";

    const subcontainer = qs("subcategoriesContainer");
    subcontainer.innerHTML = "";

    const roots = flatCategories.filter((c) => !c.parent_id);

    roots.forEach((r) => {
        const card = document.createElement("div");
        card.className = "subcategory-card";
        card.onclick = () => openCategoryById(r.id);

        let adminControlsHtml = "";
        if (currentUser && currentUser.role === "admin") {
            adminControlsHtml = `
                <div class="admin-controls">
                    <button class="admin-btn add" title="Add subcategory"
                        onclick="event.stopPropagation(); promptAddSubcategory(${r.id})">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
            `;
        }

        card.innerHTML = `
            ${adminControlsHtml}
            <h4>${r.name}</h4>
        `;
        subcontainer.appendChild(card);
    });
}

function initNoteToolbarFollow() {
    const editorBox = document.querySelector("#addNotePage .note-editor-content-box");
    const toolbar = document.querySelector("#addNotePage .note-main-toolbar");

    if (!editorBox || !toolbar) return;

    let placeholder = document.querySelector("#noteToolbarPlaceholder");

    if (!placeholder) {
        placeholder = document.createElement("div");
        placeholder.id = "noteToolbarPlaceholder";
        toolbar.parentNode.insertBefore(placeholder, toolbar);
    }

    function resetToolbar() {
        toolbar.classList.remove("toolbar-following", "toolbar-stopped");
        toolbar.removeAttribute("style");
        placeholder.style.height = "0px";
    }

    function updateToolbarPosition() {
        const addNotePage = document.getElementById("addNotePage");

        if (!addNotePage || addNotePage.classList.contains("hidden")) {
            resetToolbar();
            return;
        }

        const navbar = document.querySelector(".navbar");
        const topOffset = navbar ? navbar.offsetHeight + 18 : 115;

        const editorRect = editorBox.getBoundingClientRect();
        const placeholderRect = placeholder.getBoundingClientRect();
        const toolbarHeight = toolbar.offsetHeight;

        const editorHasReachedTop = editorRect.top <= topOffset;
        const editorHasEnded = editorRect.bottom <= topOffset + toolbarHeight + 24;

        if (editorHasReachedTop && !editorHasEnded) {
            toolbar.classList.add("toolbar-following");
            toolbar.classList.remove("toolbar-stopped");

            toolbar.style.left = `${placeholderRect.left}px`;
            toolbar.style.width = `${placeholderRect.width}px`;
            toolbar.style.top = `${topOffset}px`;

            placeholder.style.height = `${toolbarHeight}px`;
            return;
        }

        if (editorHasEnded) {
            toolbar.classList.remove("toolbar-following");
            toolbar.classList.add("toolbar-stopped");

            toolbar.style.left = "2rem";
            toolbar.style.right = "2rem";
            toolbar.style.width = "auto";
            toolbar.style.top = `${editorBox.offsetHeight - toolbarHeight - 32}px`;

            placeholder.style.height = `${toolbarHeight}px`;
            return;
        }

        resetToolbar();
    }

    window.addEventListener("scroll", updateToolbarPosition);
    window.addEventListener("resize", updateToolbarPosition);

    if (elements.noteFormContent) {
        elements.noteFormContent.addEventListener("input", updateToolbarPosition);
    }

    updateToolbarPosition();
}
let savedHighYieldGlanceRange = null;

function saveHighYieldGlanceSelection() {
    const editor = qs("highYieldGlanceEditor");
    const selection = window.getSelection();

    if (!editor || !selection.rangeCount) return;

    const range = selection.getRangeAt(0);

    if (editor.contains(range.commonAncestorContainer)) {
        savedHighYieldGlanceRange = range.cloneRange();
    }
}

function restoreHighYieldGlanceSelection() {
    const editor = qs("highYieldGlanceEditor");
    const selection = window.getSelection();

    if (!editor || !savedHighYieldGlanceRange) return false;

    selection.removeAllRanges();
    selection.addRange(savedHighYieldGlanceRange);
    editor.focus();

    return true;
}

function initHighYieldToolbarFollow() {
    function updateHighYieldToolbarPosition() {
        const wrap = document.querySelector(".hy-glance-editor-wrap");
        const toolbar = document.querySelector(".hy-glance-toolbar");

        if (!wrap || !toolbar) return;

        const highYieldPage = qs("highYieldPage");

        if (!highYieldPage || highYieldPage.classList.contains("hidden")) {
            toolbar.classList.remove("hy-toolbar-following", "hy-toolbar-stopped");
            toolbar.removeAttribute("style");
            return;
        }

        let placeholder = document.querySelector("#hyToolbarPlaceholder");

        if (!placeholder) {
            placeholder = document.createElement("div");
            placeholder.id = "hyToolbarPlaceholder";
            toolbar.parentNode.insertBefore(placeholder, toolbar);
        }

        const navbar = document.querySelector(".navbar");
        const topOffset = navbar ? navbar.offsetHeight + 18 : 115;

        const wrapRect = wrap.getBoundingClientRect();
        const placeholderRect = placeholder.getBoundingClientRect();
        const toolbarHeight = toolbar.offsetHeight;

        const hasReachedTop = wrapRect.top <= topOffset;
        const hasEnded = wrapRect.bottom <= topOffset + toolbarHeight + 20;

        if (hasReachedTop && !hasEnded) {
            toolbar.classList.add("hy-toolbar-following");
            toolbar.classList.remove("hy-toolbar-stopped");

            toolbar.style.left = `${placeholderRect.left}px`;
            toolbar.style.width = `${placeholderRect.width}px`;
            toolbar.style.top = `${topOffset}px`;

            placeholder.style.height = `${toolbarHeight}px`;
            return;
        }

        if (hasEnded) {
            toolbar.classList.remove("hy-toolbar-following");
            toolbar.classList.add("hy-toolbar-stopped");

            toolbar.style.left = "0";
            toolbar.style.right = "0";
            toolbar.style.width = "auto";
            toolbar.style.top = `${wrap.offsetHeight - toolbarHeight}px`;

            placeholder.style.height = `${toolbarHeight}px`;
            return;
        }

        toolbar.classList.remove("hy-toolbar-following", "hy-toolbar-stopped");
        toolbar.removeAttribute("style");
        placeholder.style.height = "0px";
    }

    window.addEventListener("scroll", updateHighYieldToolbarPosition);
    window.addEventListener("resize", updateHighYieldToolbarPosition);

    document.addEventListener("input", (e) => {
        if (e.target && e.target.id === "highYieldGlanceEditor") {
            updateHighYieldToolbarPosition();
        }
    });

    document.addEventListener("mouseup", (e) => {
        if (e.target && e.target.closest("#highYieldGlanceEditor")) {
            saveHighYieldGlanceSelection();
        }
    });

    document.addEventListener("keyup", (e) => {
        if (e.target && e.target.closest("#highYieldGlanceEditor")) {
            saveHighYieldGlanceSelection();
        }
    });

    document.addEventListener("mousedown", (e) => {
        const toolbar = e.target.closest(".hy-glance-toolbar");
        if (!toolbar) return;

        if (e.target.closest("button")) {
            e.preventDefault();
            saveHighYieldGlanceSelection();
        }
    });
}
// --------------------------
// BOOT
// --------------------------
document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    updateLoginUI();

    initUnsavedChangesWarning();

    if (elements.loginForm) {
        elements.loginForm.addEventListener("submit", handleLogin);
    }

    const signupForm =
        qs("signupForm");
    
    if (signupForm) {
    
        signupForm.addEventListener(
            "submit",
            handleSignup
        );
    
    }

    window.addEventListener("click", (e) => {
        if (e.target === elements.loginModal) {
            closeLogin();
        }
        const signupModal = qs("signupModal");
        
        if (signupModal &&
            e.target === signupModal
        ) {
    
            closeSignup();
    
        }
    });

    fetchCategoriesTree().catch((err) =>
        console.error("Error fetching categories:", err)
    );

    initSubheadingLineBehavior();
    initTabBulletBehavior();
    initCleanPasteBehavior();
    initEditorShortcuts();
    initToolbarSelectionProtection();
    initNoteToolbarFollow();
    initHighYieldToolbarFollow();
    renderSavedColors();

    if (elements.noteFormContent) {
        elements.noteFormContent.addEventListener("mouseup", saveEditorSelection);
        elements.noteFormContent.addEventListener("keyup", saveEditorSelection);
    
        elements.noteFormContent.addEventListener("dblclick", (e) => {
            const numberBox = e.target.closest(".styled-section-number");
        
            if (!numberBox) return;
        
            e.preventDefault();
            e.stopPropagation();
        
            openSectionNumberEdit(numberBox);
        });
    }

    document.addEventListener("click", (e) => {
        const colorPanel = qs("colorPickerPanel");
        const colorTool = document.querySelector(".color-tool");
    
        if (colorPanel && colorTool && !colorTool.contains(e.target)) {
            colorPanel.classList.add("hidden");
        }
    
        const sectionPanel = qs("sectionTitlePanel");
        const sectionTool = document.querySelector(".section-title-tool");
    
        if (sectionPanel && sectionTool && !sectionTool.contains(e.target)) {
            sectionPanel.classList.add("hidden");
        }
    });
    
    showHome();
    
});
