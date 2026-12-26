// JSX migrated from the existing ClinicalRoots markup. Class names, text and structure intentionally retained.
import {invokeLegacy} from "./bridge";

export function AboutEditorModal() {
  return (
    <div id="aboutEditorModal" className="modal">
      <div className="modal-content" style={{"maxWidth":"800px"}}>
        <div className="modal-header">
          <h2>{"Edit About Page"}</h2>
          <button className="close-btn" onClick={(event) => { invokeLegacy("closeAboutEditor"); }}>{"×"}</button>
        </div>
        <div className="note-editor">
          <div className="editor-toolbar">
            <button type="button" className="editor-btn" onClick={(event) => { invokeLegacy("formatAboutText", 'bold'); }} title="Bold">
              <i className="fas fa-bold" />
            </button>
            <button type="button" className="editor-btn" onClick={(event) => { invokeLegacy("formatAboutText", 'italic'); }} title="Italic">
              <i className="fas fa-italic" />
            </button>
            <button type="button" className="editor-btn" onClick={(event) => { invokeLegacy("formatAboutText", 'underline'); }} title="Underline">
              <i className="fas fa-underline" />
            </button>
            <button type="button" className="editor-btn" onClick={(event) => { invokeLegacy("insertAboutHeading"); }} title="Insert Heading">
              <i className="fas fa-heading" />
            </button>
            <button type="button" className="editor-btn" onClick={(event) => { invokeLegacy("insertAboutList"); }} title="Insert List">
              <i className="fas fa-list-ul" />
            </button>
            <button type="button" className="editor-btn" onClick={(event) => { invokeLegacy("insertAboutLink"); }} title="Insert Link">
              <i className="fas fa-link" />
            </button>
          </div>
          <div className="rich-editor" id="aboutEditor" contentEditable={true} suppressContentEditableWarning />
        </div>
        <div className="form-group" style={{"marginTop":"1rem"}}>
          <button type="button" className="btn btn-primary" onClick={(event) => { invokeLegacy("saveAboutContent"); }}>{"Save Changes"}</button>
          <button type="button" className="btn btn-secondary" onClick={(event) => { invokeLegacy("closeAboutEditor"); }} style={{"marginLeft":"1rem"}}>{"Cancel"}</button>
        </div>
      </div>
    </div>
  );
}

export function SubscriptionModal() {
  return (
    <div id="subscriptionModal" className="modal">
      <div className="modal-content subscription-modal-content">
        <button className="close-btn" onClick={(event) => { invokeLegacy("closeSubscriptionModal"); }} style={{"float":"right"}}>{"\n                ×\n            "}</button>
        <div className="subscription-lock-icon">
          <i className="fas fa-lock" />
        </div>
        <h2 id="subscriptionModalTitle">{"\n                Unlock this content\n            "}</h2>
        <p id="subscriptionModalText">{"\n                This content requires a ClinicalRoots subscription.\n            "}</p>
        <div className="subscription-modal-actions">
          <button id="subscriptionSignupButton" className="btn btn-primary" onClick={(event) => { invokeLegacy("closeSubscriptionModal"); invokeLegacy("showSignup"); }}>{"\n                    Create Free Account\n                "}</button>
          <button id="subscriptionUpgradeButton" className="btn btn-success" onClick={(event) => { invokeLegacy("showPlans"); }}>{"\n                    View Plans\n                "}</button>
        </div>
      </div>
    </div>
  );
}
