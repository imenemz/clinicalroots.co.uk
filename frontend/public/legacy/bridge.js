document.addEventListener("DOMContentLoaded", async () => {
    const target = location.hash.slice(1);
    const routes = {home: showHome, guide: showTools, about: showAbout, ai: showIA, admin: showAdminDashboard, "admin-questions": showQuestionBankAdmin, "high-yield": showHighYieldPage};
    const back = document.createElement("a");
    back.href = "../#home";
    back.textContent = "← New ClinicalRoots";
    back.className = "btn btn-secondary";
    back.style.margin = "12px";
    document.querySelector("main")?.prepend(back);
    if (target && Object.hasOwn(routes, target)) {
        try { await refreshCurrentUser(); await routes[target](); } catch (_) { showHome(); }
    }
});
document.addEventListener("DOMContentLoaded", () => {
    showSignup = () => { location.href = "../#signup"; };
    showQuestionBank = () => { location.href = "../#questions"; };
});
