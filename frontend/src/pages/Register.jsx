import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerAPI } from "../api/api";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();

  const submit = async () => {
    await registerAPI(form);
    alert("Account Created!");
    navigate("/login");
  };

  return (
    <div
      style={{
        height: "100vh",
        background: "#EAEDED",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          background: "white",
          width: "350px",
          padding: "30px",
          borderRadius: "8px",
          boxShadow: "0 0 10px rgba(0,0,0,0.2)",
        }}
      >
        <button
          onClick={() => navigate(-1)}
          style={backBtn}
        >
          ← Back
        </button>

        <h2 style={{ textAlign: "center" }}>Create Account</h2>

        <input style={input} placeholder="Name"
          onChange={e => setForm({ ...form, name: e.target.value })}
        />
        <input style={input} placeholder="Email"
          onChange={e => setForm({ ...form, email: e.target.value })}
        />
        <input style={input} type="password" placeholder="Password"
          onChange={e => setForm({ ...form, password: e.target.value })}
        />

        <button style={btn} onClick={submit}>Register</button>

        <p style={{ textAlign: "center" }}>
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </div>
    </div>
  );
}

const input = {
  width: "100%",
  padding: "10px",
  marginTop: "10px",
  borderRadius: "6px",
  border: "1px solid #bbb",
};

const btn = {
  width: "100%",
  marginTop: "15px",
  padding: "10px",
  background: "#FFA41C",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "bold",
};

const backBtn = {
  background: "black",
  color: "white",
  padding: "5px 10px",
  borderRadius: "6px",
  cursor: "pointer",
  marginBottom: "10px",
};
