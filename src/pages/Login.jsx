import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const handleLogin = () => {
    const emailInput = document.querySelector('input[type="email"]').value;

    if (!emailInput) {
      alert("Please enter email");
      return;
    }

    const user = JSON.parse(localStorage.getItem("user"));

    if (user && user.email === emailInput) {
      navigate("/dashboard", {
        state: { name: user.name, isNew: false }
      });
    } else {
      alert("User not found. Please sign up.");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">

        <h2>Login</h2>

        <input 
          type="email" 
          placeholder="Enter Email"
        />

        <input 
          type="password" 
          placeholder="Enter Password"
        />

        <button className="btn-glass" onClick={handleLogin}>
          Login
        </button>

        <p className="auth-switch">
          New user?{" "}
          <span onClick={() => navigate("/signup")}>
            Sign up
          </span>
        </p>

      </div>
    </div>
  );
}

export default Login;