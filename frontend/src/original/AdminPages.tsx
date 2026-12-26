// JSX migrated from the existing ClinicalRoots markup. Class names, text and structure intentionally retained.
import {invokeLegacy} from "./bridge";

export function AdminDashboard() {
  return (
    <div id="adminDashboard" className="page hidden">
      <div className="admin-dashboard">
        <div className="hero">
          <button className="back-btn" onClick={(event) => { invokeLegacy("showHome"); }}>{"← Back to Home"}</button>
          <h1>{"Admin Dashboard"}</h1>
          <p>{"Manage your medical notes and content"}</p>
        </div>
        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-number" id="publishedCount">{"0"}</span>
            <span className="stat-label">{"Published Notes"}</span>
          </div>
          <div className="stat-card">
            <span className="stat-number" id="draftsCount">{"0"}</span>
            <span className="stat-label">{"Draft Notes"}</span>
          </div>
          <div className="stat-card">
            <span className="stat-number" id="deletedCount">{"0"}</span>
            <span className="stat-label">{"Deleted Notes"}</span>
          </div>
          <div className="stat-card">
            <span className="stat-number" id="totalViews">{"0"}</span>
            <span className="stat-label">{"Total Views"}</span>
          </div>
        </div>
        <div className="categories">
          <div className="category-card" onClick={(event) => { invokeLegacy("showAdminNotes", 'published'); }}>
            <div className="category-icon" style={{"color":"var(--primary)"}}>
              <i className="fas fa-file-alt" />
            </div>
            <h3>{"Published Notes"}</h3>
            <p>{"View and edit published content"}</p>
          </div>
          <div className="category-card" onClick={(event) => { invokeLegacy("showAdminNotes", 'drafts'); }}>
            <div className="category-icon" style={{"color":"var(--warning)"}}>
              <i className="fas fa-pen" />
            </div>
            <h3>{"Drafts"}</h3>
            <p>{"Manage draft notes and unpublished content"}</p>
          </div>
          <div className="category-card" onClick={(event) => { invokeLegacy("showAdminNotes", 'bin'); }}>
            <div className="category-icon" style={{"color":"var(--danger)"}}>
              <i className="fas fa-trash-alt" />
            </div>
            <h3>{"Recycle Bin"}</h3>
            <p>{"Restore or permanently delete notes"}</p>
          </div>
          <div className="category-card" onClick={(event) => { invokeLegacy("showManageCategories"); }}>
            <div className="category-icon" style={{"color":"var(--primary)"}}>
              <i className="fas fa-list-check" />
            </div>
            <h3>{"Manage Categories"}</h3>
            <p>{"Add, edit, or delete subcategories in Medical, Surgical, and Specialty"}</p>
          </div>
          <div className="category-card" onClick={(event) => { invokeLegacy("showHighYieldAdmin"); }}>
            <div className="category-icon" style={{"color":"var(--primary)"}}>
              <i className="fas fa-bolt" />
            </div>
            <h3>{"Edit High-Yield"}</h3>
            <p>{"Add, edit, or delete High-Yield categories and notes."}</p>
          </div>
          <div className="category-card" onClick={(event) => { invokeLegacy("showAddNote"); }}>
            <div className="category-icon" style={{"color":"var(--success)"}}>
              <i className="fas fa-plus-circle" />
            </div>
            <h3>{"Add New Note"}</h3>
            <p>{"Create new medical content"}</p>
          </div>
          <div className="category-card" onClick={(event) => { invokeLegacy("showQuestionBankAdmin"); }}>
            <div className="category-icon" style={{"color":"var(--primary)"}}>
              <i className="fas fa-circle-question" />
            </div>
            <h3>{"Question Bank"}</h3>
            <p>{"\n                            Create, edit and publish clinical questions.\n                        "}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function AdminNotesPage() {
  return (
    <div id="adminNotesPage" className="page hidden">
      <div className="hero">
        <button className="back-btn" onClick={(event) => { invokeLegacy("showAdminDashboard"); }}>{"← Back to Dashboard"}</button>
        <h1 id="adminNotesTitle" />
        <p id="adminNotesDescription" />
      </div>
      <div className="notes-list" id="adminNotesContainer" />
    </div>
  );
}

export function AddNotePage() {
  return (
    <div id="addNotePage" className="page hidden">
      <div className="note-content">
        <button className="back-btn" onClick={(event) => { invokeLegacy("showAdminDashboard"); }}>{"← Back to Dashboard"}</button>
        <div className="note-header">
          <h1 id="addNoteTitle">{"Add New Note"}</h1>
        </div>
        <form id="noteForm">
          <div className="form-group">
            <label className="form-label" htmlFor="noteFormTitle">{"Title"}</label>
            <input type="text" className="form-input" id="noteFormTitle" required />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="noteFormCategory">{"Category"}</label>
            <select className="form-select" id="noteFormCategory" required>
              <option value="">{"Select Category"}</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="noteFormSubcategory">{"Subcategory"}</label>
            <select className="form-select" id="noteFormSubcategory" required>
              <option value="">{"Select Subcategory"}</option>
            </select>
          </div>
          <div className="note-editor note-editor-content-box">
            <label className="form-label">{"Content Editor"}</label>
            <div className="editor-toolbar note-main-toolbar">
              <button type="button" className="editor-btn" onClick={(event) => { invokeLegacy("formatText", 'bold'); }} title="Bold">
                <i className="fas fa-bold" />
              </button>
              <button type="button" className="editor-btn" onClick={(event) => { invokeLegacy("formatText", 'italic'); }} title="Italic">
                <i className="fas fa-italic" />
              </button>
              <button type="button" className="editor-btn" onClick={(event) => { invokeLegacy("formatText", 'underline'); }} title="Underline">
                <i className="fas fa-underline" />
              </button>
              <button type="button" className="editor-btn" onClick={(event) => { invokeLegacy("insertHeading"); }} title="Insert Heading">
                <i className="fas fa-heading" />
              </button>
              <button type="button" className="editor-btn" onClick={(event) => { invokeLegacy("insertSubHeading"); }} title="Insert Sub-heading">{"\n                                SH\n                            "}</button>
              <div className="color-tool">
                <button type="button" className="editor-btn" onClick={(event) => { invokeLegacy("toggleColorPicker"); }} title="Text Color">{"\n                                🎨\n                            "}</button>
                <div id="colorPickerPanel" className="color-picker-panel hidden">
                  <label className="color-picker-label">{"Pick a color"}</label>
                  <input type="color" id="textColorPicker" className="text-color-picker" defaultValue="#193e37" onChange={(event) => { invokeLegacy("previewPickedColor", event.currentTarget.value); }} />
                  <button type="button" className="btn btn-primary color-action-btn" onClick={(event) => { invokeLegacy("applyPickedColor"); }}>{"\n                                    Apply\n                                "}</button>
                  <button type="button" className="btn btn-secondary color-action-btn" onClick={(event) => { invokeLegacy("savePickedColor"); }}>{"\n                                    Save Color\n                                "}</button>
                  <p className="saved-colors-title">{"Saved colors"}</p>
                  <div id="savedColorsBar" className="saved-colors-bar" />
                </div>
              </div>
              <button type="button" className="editor-btn" onClick={(event) => { invokeLegacy("insertArrow"); }} title="Insert Arrow">{"\n                                →\n                            "}</button>
              <button type="button" className="editor-btn" onClick={(event) => { invokeLegacy("toggleFont"); }} title="Font">{"\n                                T\n                            "}</button>
              <select className="editor-size-select" onMouseDown={(event) => { invokeLegacy("saveEditorSelection"); }} onChange={(event) => { invokeLegacy("changeWritingSize", event.currentTarget.value); }} title="Text Size">
                <option value="">{"Size"}</option>
                <option value="12px">{"12"}</option>
                <option value="14px">{"14"}</option>
                <option value="16px">{"16"}</option>
                <option value="18px">{"18"}</option>
                <option value="20px">{"20"}</option>
                <option value="24px">{"24"}</option>
                <option value="28px">{"28"}</option>
                <option value="32px">{"32"}</option>
                <option value="40px">{"40"}</option>
              </select>
              <div className="section-title-tool">
                <button type="button" className="editor-btn" onClick={(event) => { invokeLegacy("applyStyledSectionTitle"); }} title="Apply numbered section title">
                  <i className="fas fa-list-ol" />
                </button>
                <div id="sectionTitlePanel" className="section-title-panel hidden">
                  <label className="section-title-label" htmlFor="sectionTitleNumberInput">{"\n                                        Number / label\n                                    "}</label>
                  <input type="text" id="sectionTitleNumberInput" className="section-title-input" placeholder="Type 1, 2, 3..." />
                  <button type="button" className="btn btn-primary color-action-btn" onClick={(event) => { invokeLegacy("applyStyledSectionTitle"); }}>{"\n                                        Apply to selected text\n                                    "}</button>
                </div>
              </div>
              <button type="button" className="editor-btn" onClick={(event) => { invokeLegacy("insertList"); }} title="Insert List">
                <i className="fas fa-list-ul" />
              </button>
              <button type="button" className="editor-btn" onClick={(event) => { invokeLegacy("insertLink"); }} title="Insert Link">
                <i className="fas fa-link" />
              </button>
              <button type="button" className="editor-btn" onClick={(event) => { invokeLegacy("insertImage"); }} title="Insert Image">
                <i className="fas fa-image" />
              </button>
              <button type="button" className="editor-btn" onClick={(event) => { invokeLegacy("insertKeyConcept"); }} title="Insert Key Concept Box">{"\n    💡\n                            "}</button>
            </div>
            <div className="rich-editor" id="noteFormContent" contentEditable={true} suppressContentEditableWarning data-placeholder="Enter the medical note content..." />
            <input type="file" id="imageUploadInput" accept="image/*" style={{"display":"none"}} onChange={(event) => { invokeLegacy("handleImageUpload", event.nativeEvent); }} />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="noteFormSources">{"Sources & References"}</label>
            <textarea className="form-input" id="noteFormSources" placeholder="Add sources, references, and external links..." />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="noteFormTags">{"Tags"}</label>
            <input type="text" className="form-input" id="noteFormTags" placeholder="Add tags separated by commas..." />
          </div>
          <div className="form-group">
            <button type="button" className="btn btn-primary" onClick={(event) => { invokeLegacy("saveNote", false); }}>{"Publish Note"}</button>
            <button type="button" className="btn btn-secondary" onClick={(event) => { invokeLegacy("saveNote", true); }} style={{"marginLeft":"1rem"}}>{"Save as Draft"}</button>
            <button type="button" className="btn btn-secondary" onClick={(event) => { invokeLegacy("showAdminDashboard"); }} style={{"marginLeft":"1rem"}}>{"Cancel"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function AdminQuestionBankPage() {
  return (
    <div id="questionBankAdminPage" className="page hidden">
      <div className="admin-dashboard">
        <button className="back-btn" onClick={(event) => { invokeLegacy("showAdminDashboard"); }}>{"\n                    ← Back to Dashboard\n                "}</button>
        <div className="qb-admin-header">
          <div>
            <h1>{"Question Bank"}</h1>
            <p>{"\n                            Manage modules and clinical questions.\n                        "}</p>
          </div>
          <button className="btn btn-primary" onClick={(event) => { invokeLegacy("showQuestionEditor"); }}>{"\n                        + New Question\n                    "}</button>
        </div>
        <div className="qb-admin-toolbar">
          <input id="qbAdminSearch" className="form-input" placeholder="Search questions..." onInput={(event) => { invokeLegacy("loadAdminQuestions"); }} />
          <select id="qbAdminModuleFilter" className="form-select" onChange={(event) => { invokeLegacy("loadAdminQuestions"); }}>
            <option value="">{"\n                            All modules\n                        "}</option>
          </select>
          <select id="qbAdminDifficultyFilter" className="form-select" onChange={(event) => { invokeLegacy("loadAdminQuestions"); }}>
            <option value="">{"\n                            All difficulties\n                        "}</option>
            <option value="easy">{"\n                            Easy\n                        "}</option>
            <option value="medium">{"\n                            Medium\n                        "}</option>
            <option value="hard">{"\n                            Hard\n                        "}</option>
          </select>
          <select id="qbAdminStatusFilter" className="form-select" onChange={(event) => { invokeLegacy("loadAdminQuestions"); }}>
            <option value="">{"\n                            All statuses\n                        "}</option>
            <option value="draft">{"\n                            Draft\n                        "}</option>
            <option value="published">{"\n                            Published\n                        "}</option>
          </select>
        </div>
        <div className="qb-admin-module-tools">
          <button className="btn btn-secondary" onClick={(event) => { invokeLegacy("adminAddQuestionModule"); }}>{"\n                        + Add Module\n                    "}</button>
          <button className="btn btn-secondary" onClick={(event) => { invokeLegacy("adminAddQuestionTopic"); }}>{"\n                        + Add Topic\n                    "}</button>
        </div>
        <div id="qbAdminQuestionList" />
      </div>
    </div>
  );
}

export function QuestionEditorPage() {
  return (
    <div id="questionEditorPage" className="page hidden">
      <div className="note-content">
        <button className="back-btn" onClick={(event) => { invokeLegacy("showQuestionBankAdmin"); }}>{"\n                    ← Back to Question Bank\n                "}</button>
        <div className="note-header">
          <h1 id="qbEditorHeading">{"\n                        New Question\n                    "}</h1>
        </div>
        <section className="qb-editor-section">
          <h2>{"Core Information"}</h2>
          <div className="form-group">
            <label className="form-label">{"\n                            Internal title\n                        "}</label>
            <input id="qbEditorInternalTitle" className="form-input" placeholder="e.g. ACS initial management" />
          </div>
          <div className="qb-editor-grid">
            <div className="form-group">
              <label className="form-label">{"\n                                Module\n                            "}</label>
              <select id="qbEditorModule" className="form-select" onChange={(event) => { invokeLegacy("loadQuestionEditorTopics"); }} />
            </div>
            <div className="form-group">
              <label className="form-label">{"\n                                Topic\n                            "}</label>
              <select id="qbEditorTopic" className="form-select">
                <option value="">{"\n                                    No topic\n                                "}</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">{"\n                                Difficulty\n                            "}</label>
              <select id="qbEditorDifficulty" className="form-select" defaultValue="medium">
                <option value="easy">{"\n                                    Easy\n                                "}</option>
                <option value="medium">{"\n                                    Medium\n                                "}</option>
                <option value="hard">{"\n                                    Hard\n                                "}</option>
              </select>
            </div>
          </div>
        </section>
        <section className="qb-editor-section">
          <h2>{"Question Stem"}</h2>
          <textarea id="qbEditorStem" className="form-textarea qb-large-textarea" placeholder="Write the clinical scenario and question..." />
        </section>
        <section className="qb-editor-section">
          <div className="qb-section-heading">
            <h2>{"Answer Options"}</h2>
            <button className="btn btn-secondary" onClick={(event) => { invokeLegacy("addQuestionEditorOption"); }}>{"\n                            + Add Answer\n                        "}</button>
          </div>
          <p className="qb-editor-help">{"\n                        Select exactly one correct answer.\n                    "}</p>
          <div id="qbEditorOptions" />
        </section>
        <section className="qb-editor-section">
          <h2>{"Teaching Explanation"}</h2>
          <div className="form-group">
            <label className="form-label">{"\n                            Overall explanation\n                        "}</label>
            <textarea id="qbEditorOverallExplanation" className="form-textarea" />
          </div>
          <div className="form-group">
            <label className="form-label">{"\n                            Correct-answer explanation\n                        "}</label>
            <textarea id="qbEditorCorrectExplanation" className="form-textarea" />
          </div>
          <div className="form-group">
            <label className="form-label">{"\n                            Key learning point\n                        "}</label>
            <textarea id="qbEditorLearningPoint" className="form-textarea" />
          </div>
          <div className="form-group">
            <label className="form-label">{"\n                            Clinical tip\n                        "}</label>
            <textarea id="qbEditorClinicalTip" className="form-textarea" />
          </div>
          <div className="form-group">
            <label className="form-label">{"\n                            Common mistake\n                        "}</label>
            <textarea id="qbEditorCommonMistake" className="form-textarea" />
          </div>
          <div className="form-group">
            <label className="form-label">{"\n                            FY1 safety point\n                        "}</label>
            <textarea id="qbEditorSafetyPoint" className="form-textarea" />
          </div>
        </section>
        <section className="qb-editor-section">
          <h2>{"Related High-Yield Note"}</h2>
          <div className="form-group">
            <label className="form-label">{"\n                            Search ClinicalRoots High-Yield\n                        "}</label>
            <input id="qbHighYieldSearch" className="form-input" placeholder="Search high-yield notes..." onInput={(event) => { invokeLegacy("searchQuestionHighYieldNotes"); }} />
            <div id="qbHighYieldSearchResults" className="qb-hy-search-results" />
          </div>
          <div id="qbSelectedHighYield" className="qb-selected-hy hidden" />
          <div className="form-group">
            <label className="form-label">{"\n                            Optional section anchor\n                        "}</label>
            <input id="qbHighYieldAnchor" className="form-input" placeholder="e.g. initial-management" />
          </div>
        </section>
        <section className="qb-editor-section">
          <h2>{"References"}</h2>
          <textarea id="qbEditorReferences" className="form-textarea" placeholder="NICE, BNF, guideline references..." />
        </section>
        <section className="qb-editor-section">
          <h2>{"Publishing"}</h2>
          <div className="qb-editor-actions">
            <button className="btn btn-secondary" onClick={(event) => { invokeLegacy("saveQuestionFromEditor", 'draft'); }}>{"\n                            Save Draft\n                        "}</button>
            <button className="btn btn-primary" onClick={(event) => { invokeLegacy("saveQuestionFromEditor", 'published'); }}>{"\n                            Publish\n                        "}</button>
          </div>
        </section>
      </div>
    </div>
  );
}
