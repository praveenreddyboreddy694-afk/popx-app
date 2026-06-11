import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  return (
    <div className="phone">
      <div className="content">
        <h1>Signin to your PopX account</h1>

        <p>
          Lorem ipsum dolor sit amet,
          <br />
          consectetur adipiscing elit.
        </p>

        <input placeholder="Enter email address" />

        <input
          type="password"
          placeholder="Enter password"
        />

        <button
          className="login-btn"
          onClick={() => navigate("/profile")}
        >
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;