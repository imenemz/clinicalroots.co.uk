// JSX migrated from the existing ClinicalRoots markup. Class names, text and structure intentionally retained.
import {invokeLegacy} from "./bridge";

export function Navigation() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div style={{"display":"flex","alignItems":"center","rowGap":"1rem","columnGap":"1rem"}}>
          <button className="theme-toggle" onClick={(event) => { invokeLegacy("toggleTheme"); }} title="Toggle Dark/Light Mode" aria-label="Toggle Dark/Light Mode">
            <i className="fas fa-stethoscope" />
          </button>
          <a href="#" className="logo" onClick={(event) => { invokeLegacy("showHome"); }}>{"ClinicalRoots"}</a>
        </div>
        <ul className="nav-links">
          <li className="nav-search">
            <div className="nav-search-wrap">
              <i className="fas fa-magnifying-glass nav-search-icon" />
              <input id="navSearchInput" className="nav-search-input" type="text" placeholder="Search..." autoComplete="off" />
              <div className="search-suggestions hidden" id="navSearchSuggestions" />
            </div>
          </li>
          <li>
            <a href="#" onClick={(event) => { invokeLegacy("showHome"); }}>{"Home"}</a>
          </li>
          <li>
            <a href="#" onClick={(event) => { invokeLegacy("showLibrary"); }}>{"Library"}</a>
          </li>
          <li>
            <a href="#" onClick={(event) => { invokeLegacy("showTools"); }}>{"Guide"}</a>
          </li>
          <li>
            <a href="#" onClick={(event) => { invokeLegacy("showIA"); }}>{"IA"}</a>
          </li>
          <li>
            <a href="#" onClick={(event) => { invokeLegacy("showAbout"); }}>{"About"}</a>
          </li>
          <li id="authButtons">
            <button className="btn-outline login-btn" id="loginBtn" onClick={(event) => { invokeLegacy("openLogin"); }}>
              <i className="fas fa-right-to-bracket" />{" "}
              <span id="loginText">{"Login"}</span>
            </button>{" "}
            <button className="btn-primary signup-btn" id="signupBtn" onClick={(event) => { invokeLegacy("showSignup"); }}>
              <i className="fas fa-user-plus" />
{" Sign Up\n                    "}
            </button>
          </li>
          <li id="userMenu" className="hidden">
            <div className="user-dropdown">
              <button className="user-btn" onClick={(event) => { invokeLegacy("toggleUserMenu"); }}>
                <i className="fas fa-user-circle" />
                <span id="userButtonLabel">{"\n                                Account\n                            "}</span>
              </button>
              <div className="user-dropdown-content" id="userDropdownContent">
                <a href="#" onClick={(event) => { invokeLegacy("hideUserMenu"); invokeLegacy("showAdminDashboard"); }} id="navDashboardLink">
                  <i className="fas fa-gauge" />
{" Dashboard"}
                </a>
                <a id="navQuestionBankLink" href="#" onClick={(event) => { invokeLegacy("hideUserMenu"); invokeLegacy("showQuestionBank"); }} className="hidden">
                  <i className="fas fa-list-check" />
{" Question Bank & Progress"}
                </a>
                <a href="#" onClick={(event) => { invokeLegacy("hideUserMenu"); invokeLegacy("handleLogout"); }}>
                  <i className="fas fa-right-from-bracket" />
{" Logout"}
                </a>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </nav>
  );
}
