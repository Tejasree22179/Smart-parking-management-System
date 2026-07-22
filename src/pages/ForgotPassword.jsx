import "./ForgotPassword.css";

function ForgotPassword() {
  return (
    <div className="forgot-container">
      <div className="forgot-card">
        <h1>Forgot Password</h1>

        <p>
          Enter your registered email address to receive a password reset link.
        </p>

        <form>
          <label>Email Address</label>

          <input
            type="email"
            placeholder="Enter your email"
          />

          <button type="submit">
            Send Reset Link
          </button>
        </form>
      </div>
    </div>
  );
}

export default ForgotPassword;