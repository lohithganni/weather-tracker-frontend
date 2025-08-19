import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./navbar.css";
const Navbar = (props) => {
  const isAuthenticated = props.isAuthenticated || false;
  return (
    
    <>
      <nav class="navbar navbar-expand-lg bg-body-tertiary">
        <div class="container-fluid">
          <a class="navbar-brand" href="/">
            Weather Tracker
          </a>
          <button
            class="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNavAltMarkup"
            aria-controls="navbarNavAltMarkup"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="navbarNavAltMarkup">
              <div class="navbar-nav">
                <a class="nav-link active" aria-current="page" href="/">
                  Home
                </a>
                <a class="nav-link" href="/MyLocations">
                  My Locations
                </a>
              </div>
              <div className="navbar-nav login-links">
                <a class="nav-link" href="/Login">
                  {
                    isAuthenticated ? "Logout" : "Login"
                  }
                </a>
              </div>

          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
