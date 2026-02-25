import React from "react";
import logo from "../assets/logo.png";
import { CiGlobe } from "react-icons/ci";
function Navbar() {
  return (
    <div>
      <div
        className="navbar"
        style={{
          marginTop: "0px",
          position: "fixed",
          display: "flex",
          gap: "10px",
          backgroundColor: "#fff",
          width: "100%",
          height: "80px",
        }}
      >
        <img
          src={logo}
          alt="Logo"
          style={{ width: "60px", height: "60px", marginTop: "12px" }}
        />
        <p style={{ fontWeight: "700", fontSize: "30px", marginTop: "20px" }}>
          Dropbox
        </p>

        <div className="links" style={{ marginLeft: "1000px" }}>
          <ul
            style={{
              display: "flex",
              gap: "30px",
              listStyle: "none",
              fontSize: "16px",
            }}
          >
            <li>
              <CiGlobe style={{ marginTop: "12px" }} size={30} />
            </li>
            <li style={{ marginTop: "16px" }}>Contact sales</li>
            <li style={{ marginTop: "16px" }}>Sign up</li>
            <li style={{ marginTop: "16px" }}>Login</li>
            <button
              style={{
                backgroundColor: "#0057E5",
                borderRadius: "20px",
                width: "135px",
                height: "50px",
                color: "#fff",
                fontWeight: "600",
                fontSize: "18px",
              }}
            >
              Get started
            </button>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
