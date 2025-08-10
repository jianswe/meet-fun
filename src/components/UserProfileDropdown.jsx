import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebase";

export default function UserProfileDropdown() {
  const [open, setOpen] = useState(false);
  const ref = useRef();
  const navigate = useNavigate();
  const user = auth.currentUser;

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (ref.current && !ref.current.contains(event.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!user) return null;

  return (
    <div ref={ref} style={{ position: "relative", display: "inline-block" }}>
      <button
        onClick={() => setOpen((v) => !v)}
        style={{
          background: "none",
          border: "none",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        <img
          src={user.photoURL || "https://ui-avatars.com/api/?name=User"}
          alt="profile"
          style={{ width: 32, height: 32, borderRadius: "50%" }}
        />
        <span>{user.displayName || user.email}</span>
        <span style={{ fontSize: 12 }}>{open ? "▲" : "▼"}</span>
      </button>
      {open && (
        <div
          style={{
            position: "absolute",
            right: 0,
            top: "100%",
            background: "#fff",
            border: "1px solid #ccc",
            borderRadius: 8,
            minWidth: 160,
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            zIndex: 100,
          }}
        >
          <button
            style={dropdownBtnStyle}
            onClick={() => {
              setOpen(false);
              navigate("/settings");
            }}
          >
            Settings
          </button>
          <button
            style={dropdownBtnStyle}
            onClick={() => {
              setOpen(false);
              navigate("/mygroups");
            }}
          >
            My Groups
          </button>
          <button
            style={dropdownBtnStyle}
            onClick={async () => {
              setOpen(false);
              await auth.signOut();
              navigate("/");
            }}
          >
            Sign Out
          </button>
        </div>
      )}
    </div>
  );
}

const dropdownBtnStyle = {
  width: "100%",
  padding: "10px 16px",
  background: "none",
  border: "none",
  textAlign: "left",
  cursor: "pointer",
  fontSize: 16,
};