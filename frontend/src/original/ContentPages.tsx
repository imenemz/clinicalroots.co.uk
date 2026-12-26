// JSX migrated from the existing ClinicalRoots markup. Class names, text and structure intentionally retained.
import {invokeLegacy} from "./bridge";

export function PlansPage() {
  return (
    <div id="plansPage" className="page hidden">
      <div className="hero">
        <button className="back-btn" onClick={(event) => { invokeLegacy("showHome"); }}>{"\n                    ← Back to Home\n                "}</button>
        <h1>{"Choose your ClinicalRoots plan"}</h1>
        <p>{"\n                    Start with the essentials and upgrade when\n                    you want the complete ClinicalRoots learning experience.\n                "}</p>
      </div>
      <div className="pricing-section">
        <div className="pricing-card">
          <div className="pricing-plan-name">{"\n                        Free\n                    "}</div>
          <div className="pricing-price">{"\n                        £0\n                    "}</div>
          <p>{"\n                        Explore ClinicalRoots before subscribing.\n                    "}</p>
          <ul>
            <li>{"Free sample clinical notes"}</li>
            <li>{"ClinicalRoots account"}</li>
            <li>{"Preview the learning platform"}</li>
          </ul>
          <button className="btn btn-primary" onClick={(event) => { invokeLegacy("showSignup"); }}>{"\n                        Create Free Account\n                    "}</button>
        </div>
        <div className="pricing-card">
          <div className="pricing-plan-name">{"\n                        Standard\n                    "}</div>
          <div className="pricing-price">{"\n                        £3.99\n                    "}</div>
          <p>{"\n                        Access the comprehensive ClinicalRoots\n                        clinical notes library.\n                    "}</p>
          <ul>
            <li>{"Everything in Free"}</li>
            <li>{"Full Standard clinical notes"}</li>
            <li>{"Core medical learning library"}</li>
          </ul>
          <button className="btn btn-primary" onClick={(event) => { invokeLegacy("selectPlan", 'standard'); }}>{"\n                        Choose Standard\n                    "}</button>
        </div>
        <div className="pricing-card featured">
          <div className="pricing-recommended">{"\n                        Most Complete\n                    "}</div>
          <div className="pricing-plan-name">{"\n                        Premium\n                    "}</div>
          <div className="pricing-price">{"\n                        £6.99\n                    "}</div>
          <p>{"\n                        The complete ClinicalRoots learning\n                        experience.\n                    "}</p>
          <ul>
            <li>{"Everything in Standard"}</li>
            <li>{"High-Yield revision notes"}</li>
            <li>{"Question Bank"}</li>
            <li>{"AI Tutor"}</li>
            <li>{"AI Ward Rounds & Clinics"}</li>
            <li>{"Future premium learning features"}</li>
          </ul>
          <button className="btn btn-success" onClick={(event) => { invokeLegacy("selectPlan", 'premium'); }}>{"\n                        Choose Premium\n                    "}</button>
        </div>
      </div>
    </div>
  );
}

export function HomePage() {
  return (
    <div id="homePage" className="page">
      <div className="hero">
        <div className="hero-banner">
          <img className="hero-kitty kitty-light" src="images/kitty-light.png" alt="Sleeping cat" />
          <img className="hero-kitty kitty-dark" src="images/kitty-dark.png" alt="Sleeping cat" />
          <h1>
            <span className="hero-accent">{"deepen your roots"}</span>
{" in medical knowledge to "}
            <span className="hero-accent">{"grow your branches"}</span>
{" in clinical practice "}
          </h1>
          <p>{"A concept-first learning platform for medical students and early doctors. Understand the why behind every condition to think and act clinically."}</p>
        </div>
        <div className="search-container">
          <i className="fas fa-magnifying-glass search-icon" />
          <input type="text" className="search-input" placeholder="Search medical topics, conditions, procedures..." id="searchInput" autoComplete="off" />
          <div className="search-suggestions hidden" id="searchSuggestions" />
        </div>
        <div className="categories">
          <div className="category-card" onClick={(event) => { invokeLegacy("openRootCategory", 'Medical'); }}>
            <div className="admin-controls" id="medicalAdminControls">
              <button className="admin-btn edit" onClick={(event) => { event.stopPropagation(); invokeLegacy("editCategory", 'Medical'); }} title="Edit Category">
                <i className="fas fa-pen" />
              </button>
              <button className="admin-btn add" onClick={(event) => { event.stopPropagation(); invokeLegacy("addSubcategory", 'Medical'); }} title="Add Subcategory">
                <i className="fas fa-plus" />
              </button>
            </div>
            <div className="category-icon medical">
              <i className="fas fa-heart-pulse" />
            </div>
            <h3>{"Medical"}</h3>
            <p>{"Deepen your roots in medical understanding and branch out your knowledge across physiology, pathology, and clinical reasoning."}</p>
          </div>
          <div className="category-card" onClick={(event) => { invokeLegacy("openRootCategory", 'Surgical'); }}>
            <div className="admin-controls" id="surgicalAdminControls">
              <button className="admin-btn edit" onClick={(event) => { event.stopPropagation(); invokeLegacy("editCategory", 'Surgical'); }} title="Edit Category">
                <i className="fas fa-pen" />
              </button>
              <button className="admin-btn add" onClick={(event) => { event.stopPropagation(); invokeLegacy("addSubcategory", 'Surgical'); }} title="Add Subcategory">
                <i className="fas fa-plus" />
              </button>
            </div>
            <div className="category-icon surgical">
              <i className="fas fa-notes-medical" />
            </div>
            <h3>{"Surgical"}</h3>
            <p>{"Surgical procedures, techniques, and perioperative care"}</p>
          </div>
          <div className="category-card" onClick={(event) => { invokeLegacy("openRootCategory", 'Specialty'); }}>
            <div className="admin-controls" id="specialtyAdminControls">
              <button className="admin-btn edit" onClick={(event) => { event.stopPropagation(); invokeLegacy("editCategory", 'Specialty'); }} title="Edit Category">
                <i className="fas fa-pen" />
              </button>
              <button className="admin-btn add" onClick={(event) => { event.stopPropagation(); invokeLegacy("addSubcategory", 'Specialty'); }} title="Add Subcategory">
                <i className="fas fa-plus" />
              </button>
            </div>
            <div className="category-icon specialty">
              <i className="fas fa-user-md" />
            </div>
            <h3>{"Specialty"}</h3>
            <p>{"Specialized medical fields and advanced practice areas"}</p>
          </div>
          <div className="category-card" onClick={(event) => { invokeLegacy("showTools"); }}>
            <div className="category-icon guide-book-icon">
              <i className="fas fa-book" />
            </div>
            <h3>{"Guide"}</h3>
            <p>{"Guide on how to use the website to study effectively."}</p>
          </div>
          <div className="category-card" onClick={(event) => { invokeLegacy("showHighYieldPage"); }}>
            <div className="category-icon">
              <i className="fas fa-bolt" style={{"color":"var(--primary)"}} />
            </div>
            <h3>{"High-Yield"}</h3>
            <p>{"Fast, focused clinical facts and reviews organized by module for revision."}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function HighYieldPage() {
  return (
    <div id="highYieldPage" className="page hidden">
      <div className="high-yield-layout">
        <aside className="hy-sidebar">
          <div className="hy-sidebar-header">
            <h3>{"HIGH-YIELD FACTS"}</h3>
            <button className="hy-add-category-btn admin-only" onClick={(event) => { invokeLegacy("addHighYieldCategory"); }} title="Add High-Yield category">{"\n                            + Add Category\n                        "}</button>
          </div>
          <div id="highYieldSidebar" />
        </aside>
        <section className="hy-main">
          <button className="back-btn" onClick={(event) => { invokeLegacy("showHome"); }}>{"← Back to Home"}</button>
          <div className="hy-note-card">
            <div className="hy-breadcrumb" id="highYieldBreadcrumb">{"\n                            High-Yield Facts\n                        "}</div>
            <h1 id="highYieldNoteTitle">{"High-Yield"}</h1>
            <div className="hy-key-point hidden" id="highYieldKeyPoint">
              <div className="hy-key-icon">
                <i className="fas fa-star" />
              </div>
              <div>
                <strong>{"Key Point"}</strong>
                <div id="highYieldKeyPointText" className="hy-key-point-text" />
              </div>
            </div>
            <div className="hy-note-body" id="highYieldNoteBody">
              <p>{"Select a topic from the left menu."}</p>
            </div>
          </div>
        </section>
        <aside className="hy-glance">
          <h3>{"At a Glance"}</h3>
          <div id="highYieldAtGlance">
            <p>{"Select a note to see a quick summary."}</p>
          </div>
        </aside>
      </div>
    </div>
  );
}

export function LibraryPage() {
  return (
    <div id="libraryPage" className="page hidden">
      <div className="hero">
        <button className="back-btn" onClick={(event) => { invokeLegacy("showHome"); }}>{"← Back to Home"}</button>
        <h1>{"Medical Library"}</h1>
        <p>{"Explore our comprehensive collection of medical notes organized by specialty"}</p>
      </div>
      <div className="categories" id="subcategoriesGrid" />
    </div>
  );
}

export function CategoryPage() {
  return (
    <div id="categoryPage" className="page hidden">
      <div className="hero">
        <button className="back-btn" onClick={(event) => { invokeLegacy("showLibrary"); }}>{"← Back to Library"}</button>
        <h1 id="categoryTitle" />
        <p id="categoryDescription" />
      </div>
      <div className="subcategories" id="subcategoriesContainer" />
    </div>
  );
}

export function SubcategoryPage() {
  return (
    <div id="subcategoryPage" className="page hidden">
      <div className="hero">
        <button className="back-btn" id="subcategoryBackBtn">{"← Back"}</button>
        <h1 id="subcategoryTitle" />
        <p id="subcategoryDescription" />
      </div>
      <div className="notes-list" id="notesContainer" />
    </div>
  );
}

export function NotePage() {
  return (
    <div id="notePage" className="page hidden">
      <div className="note-content">
        <button className="back-btn" id="noteBackBtn">{"← Back to Notes"}</button>
        <div className="note-header">
          <h1 id="noteTitle" />
          <div className="note-meta" id="noteMeta" />
        </div>
        <div className="note-body" id="noteBody" />
      </div>
    </div>
  );
}

export function GuidePage() {
  return (
    <div id="Guide" className="page hidden">
      <div className="hero">
        <button className="back-btn" onClick={(event) => { invokeLegacy("showHome"); }}>{"← Back to Home"}</button>
        <div className="admin-controls" id="toolsAdminControls" style={{"position":"absolute","top":"1rem","right":"2rem"}}>
          <button className="admin-btn edit" onClick={(event) => { invokeLegacy("editToolsContent"); }} title="Edit Tools Page">
            <i className="fas fa-edit" />
          </button>
        </div>
        <h1>{"Study Guide"}</h1>
        <p>Plan your revision and practise clinical questions.</p>
      </div>
      <div className="categories">
        <div className="category-card">
          <div className="category-icon">
            <i className="fas fa-book" style={{"color":"rgb(13, 148, 136)"}} />
          </div>
          <h3>{"Study Guide Generator"}</h3>
          <p>Coming Soon - Generate personalized study guides from your notes</p>
        </div>
        <div className="category-card" onClick={(event) => { invokeLegacy("showQuestionBank"); }}>
          <div className="category-icon">
            <i className="fas fa-brain" style={{"color":"var(--primary)"}} />
          </div>
          <h3>{"Question Bank"}</h3>
          <p>{"\n                        Practise clinical questions by module,\n                        combine topics and review detailed explanations.\n                    "}</p>
        </div>
        <div className="category-card" role="button" tabIndex={0} onClick={()=>invokeLegacy("showQuestionBank")} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();invokeLegacy("showQuestionBank")}}}>
          <div className="category-icon">
            <i className="fas fa-chart-line" style={{"color":"rgb(5, 150, 105)"}} />
          </div>
          <h3>{"Progress Tracker"}</h3>
          <p>{"Track your question bank scores, saved sessions and revision progress."}</p>
        </div>
      </div>
    </div>
  );
}

export function AIPage() {
  return (
    <div id="iaPage" className="page hidden">
      <div className="hero">
        <button className="back-btn" onClick={(event) => { invokeLegacy("showHome"); }}>{"← Back to Home"}</button>
        <h1>{"AI Assistant"}</h1>
        <p>{"Coming Soon - AI-powered medical knowledge assistant"}</p>
      </div>
      <div className="note-content">
        <div className="note-header text-center">
          <div style={{"fontSize":"4rem","marginBottom":"1rem","color":"var(--primary)"}}>
            <i className="fas fa-robot" />
          </div>
          <h2>{"AI Medical Assistant"}</h2>
          <p>{"Get instant answers to medical questions, drug interactions, differential diagnoses, and more."}</p>
          <p style={{"color":"var(--text-light)","marginTop":"2rem"}}>{"This feature will be available soon! "}</p>
        </div>
      </div>
    </div>
  );
}

export function AboutPage() {
  return (
    <div id="aboutPage" className="page hidden">
      <div className="hero">
        <button className="back-btn" onClick={(event) => { invokeLegacy("showHome"); }}>{"← Back to Home"}</button>
        <div className="admin-controls" id="aboutAdminControls" style={{"position":"absolute","top":"1rem","right":"2rem"}}>
          <button className="admin-btn edit" onClick={(event) => { invokeLegacy("editAboutContent"); }} title="Edit About Page">
            <i className="fas fa-edit" />
          </button>
        </div>
        <h1>{"About us"}</h1>
        <p>{"ClinicalRoots builds true clinical understanding — exploring each condition from its roots to its management."}</p>
      </div>
      <div className="note-content">
        <div className="note-header" id="aboutContent">
          <h2>{"Our Mission"}</h2>
          <p>{"At ClinicalRoots, we believe mastering medicine means knowing why a condition develops, why it presents the way it does, and what guides effective management.\nOur mission is to take every topic — from core mechanisms to real-world decision-making — and help learners develop the depth, reasoning, and confidence needed to practise medicine at a higher level."}</p>
          <h3 style={{"marginTop":"2rem"}}>{"Features"}</h3>
          <ul style={{"marginLeft":"1.5rem","marginTop":"1rem"}}>
            <li>{"Deep understanding: explore how each condition develops, affects different systems, and produces its clinical features"}</li>
            <li>{"Concept-first learning: understand the why behind every condition"}</li>
            <li>{"Structured notes: well-organised and categorised, helping you map each condition clearly in your mind"}</li>
            <li>{"Clinical connection: learn why symptoms present the way they do and how this guides management"}</li>
            <li>{"Guided learning approach: step-by-step structure showing how to break down, understand, and master each condition"}</li>
          </ul>
          <h3 style={{"marginTop":"2rem"}}>{"Contact Information"}</h3>
          <p>
{"For questions or feedback, please contact us at: "}
            <strong>{"contact@clinicalroots.co.uk"}</strong>
          </p>
        </div>
      </div>
    </div>
  );
}
