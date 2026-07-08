import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Register.css";
import SigninComp from "./Signin";
import SignupComp from "./Signup";
import { UserContext } from "../../contexts/UserContext";

const signinInitialState = { username: "", password: "" };
const signupInitialState = {
  username: "",
  email: "",
  phoneNumber: "",
  password: "",
  confirmPassword: "",
};

export default function Register() {
  const [isSignup, setIsSignup] = useState(false);
  const [formData, setFormData] = useState(signinInitialState);
  const [feedback, setFeedback] = useState({ type: "", message: "" });
  const navigate = useNavigate();
  const { registerUser, loginUser } = useContext(UserContext);

  const pageText = isSignup
    ? {
        titleSubjectText: "Sign up with",
        showForgetPass: false,
        mainBtnText: "Sign up",
        messageText: "already have an account?",
        changeCompBtnText: "Sign in",
      }
    : {
        titleSubjectText: "Sign in with",
        showForgetPass: true,
        mainBtnText: "Sign in",
        messageText: "Don't have an account?",
        changeCompBtnText: "Sign up",
      };

  const handleChangeSignComponent = (event) => {
    event.preventDefault();
    setIsSignup((n)=>!n);
    setFeedback({ type: "", message: "" });
    setFormData(isSignup ? signupInitialState : signinInitialState);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevState) => ({ ...prevState, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setFeedback({ type: "", message: "" });

    if (isSignup) {
      if (formData.password !== formData.confirmPassword) {
        setFeedback({ type: "error", message: "Passwords do not match." });
        return;
      }

      const result = registerUser({
        username: formData.username,
        email: formData.email,
        phoneNumber: formData.phoneNumber,
        password: formData.password,
      });

      if (result.success) {
        setFeedback({ type: "success", message: result.message });
        setIsSignup(false);
        setFormData(signinInitialState);
      } else {
        setFeedback({ type: "error", message: result.message });
      }

      return;
    }

    const result = loginUser(formData.username, formData.password);

    if (result.success) {
      setFeedback({ type: "success", message: result.message });
      navigate("/");
    } else {
      setFeedback({ type: "error", message: result.message });
    }
  };

  return (
    <div className="login-container">
      <h2 className="form-title">{pageText.titleSubjectText}</h2>
      <SocialLogin />
      <p className="separator">
        <span>or</span>
      </p>
      <form action="#" className="login-form" onSubmit={handleSubmit}>
        {isSignup ? (
          <SignupComp formData={formData} handleChange={handleChange} />
        ) : (
          <SigninComp formData={formData} handleChange={handleChange} />
        )}

        {pageText.showForgetPass && (
          <a href="#" className="forgot-password-link">
            Forgot password?
          </a>
        )}

        <button type="submit" className="login-button">
          {pageText.mainBtnText}
        </button>
      </form>
      {feedback.message ? (
        <p className={`auth-feedback ${feedback.type}`}>{feedback.message}</p>
      ) : null}
      <p className="signup-prompt">
        {pageText.messageText}{" "}
        <a href="#" className="signup-link" onClick={handleChangeSignComponent}>
          {pageText.changeCompBtnText}
        </a>
      </p>
    </div>
  );
}

const SocialLogin = () => {
  return (
    <div className="social-login">
      <button className="social-button">
        <img src="google.svg" alt="Google" className="social-icon" />
        Google
      </button>
      <button className="social-button">
        <img src="apple.svg" alt="Apple" className="social-icon" />
        Apple
      </button>
    </div>
  );
};
