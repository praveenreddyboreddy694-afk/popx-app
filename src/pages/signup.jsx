import { useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  return (
    <div className="phone">
      <div className="content">
        <h1>Create your PopX account</h1>

        <input placeholder="Full Name" />
        <input placeholder="Phone Number" />
        <input placeholder="Email Address" />
        <input placeholder="Password" />
        <input placeholder="Company Name" />

        <div className="radio">
          <span>Are you an Agency?</span>

          <label>
            <input type="radio" name="agency" />
            Yes
          </label>

          <label>
            <input type="radio" name="agency" />
            No
          </label>
        </div>

        <button
          className="primary create"
          onClick={() => navigate("/profile")}
        >
          Create Account
        </button>
      </div>
    </div>
  );
}

export default Signup;