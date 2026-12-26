// JSX migrated from the existing ClinicalRoots markup. Class names, text and structure intentionally retained.
import {invokeLegacy} from "./bridge";
import {termsUrl,privacyUrl} from "../lib/policy";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h4>{"Platform"}</h4>
          <a href="#" onClick={(event) => { invokeLegacy("showHome"); }}>{"Features"}</a>
          <a href="#" onClick={(event) => { invokeLegacy("showTools"); }}>{"Tools"}</a>
          <a href="#">{"Quizzes"}</a>
        </div>
        <div className="footer-section">
          <h4>{"Resources"}</h4>
          <a href="#">{"Documentation"}</a>
          <a href="#">{"Help Center"}</a>
          <a href="#">{"Community"}</a>
        </div>
        <div className="footer-section">
          <h4>{"Company"}</h4>
          <a href="#" onClick={(event) => { invokeLegacy("showAbout"); }}>{"About Us"}</a>
          <a href="#" onClick={(event) => { invokeLegacy("showAbout"); }}>{"Contact"}</a>
          {termsUrl&&<a href={termsUrl}>Terms of Service</a>}
          {privacyUrl&&<a href={privacyUrl}>Privacy Notice</a>}
        </div>
        <div className="footer-section">
          <h4>{"Development"}</h4>
          <a href="https://github.com" target="_blank">{"GitHub"}</a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>{"© 2025 ClinicalRoots. All rights reserved. Built for medical education excellence."}</p>
      </div>
    </footer>
  );
}
