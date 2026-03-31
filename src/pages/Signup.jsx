import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState(""); 
  const handleSignup = () => {
    if (!name || !email || !password) { 
      alert("Please fill all fields");
      return;
    }

    // store user in localStorage
    localStorage.setItem("user", JSON.stringify({ name, email, password })); // store password

    navigate("/dashboard", {
      state: { name: name, isNew: true }
    });
  };

  return (
    <div className="auth-page">
      <div className="auth-card">

        <h2>Sign Up</h2>

        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        /> 
        <button className="btn-glass" onClick={handleSignup}>
          Create Account
        </button>

        <p className="auth-switch">
          Already have an account?{" "}
          <span onClick={() => navigate("/login")}>
            Login
          </span>
        </p>

      </div>
    </div>
  );
}

export default Signup;