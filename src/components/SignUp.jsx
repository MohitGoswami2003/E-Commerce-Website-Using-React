import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthProvider";

const title = "Sign Up";
const socialTitle = "Sign Up With Social Media";
const btnText = "Register Now";

const SignUp = () => {
  const [errorMessage, setErrorMessage] = useState("");
  const { createUser, signUpWithGmail } = useContext(AuthContext);
  const navigate = useNavigate();

  // sign up with Google
  const handleGoogleSignUp = () => {
    signUpWithGmail()
      .then((result) => {
        console.log("Google user:", result.user);
        navigate("/", { replace: true });
      })
      .catch((error) => console.error(error));
  };

  // sign up with email/password
  const handleSignUp = (event) => {
    event.preventDefault();
    const form = event.target;
    const name = form.name.value;
    const email = form.email.value;
    const password = form.password.value;

    createUser(email, password)
      .then((result) => {
        console.log("User created:", result.user);
        alert("Account created successfully!");
        navigate("/", { replace: true });
      })
      .catch(() => {
        setErrorMessage("Something went wrong. Try again!");
      });
  };

  return (
    <div>
      <div className="login-section padding-tb section-bg">
        <div className="container">
          <div className="account-wrapper">
            <h3 className="title">{title}</h3>

            <form className="account-form" onSubmit={handleSignUp}>
              <div className="form-group">
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name *"
                  required
                />
              </div>

              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address *"
                  required
                />
              </div>

              <div className="form-group">
                <input
                  type="password"
                  name="password"
                  placeholder="Password *"
                  required
                />
              </div>

              {/* Error message */}
              {errorMessage && (
                <div className="error-message text-danger">{errorMessage}</div>
              )}

              <div className="form-group text-center">
                <button type="submit" className="d-block lab-btn">
                  <span>{btnText}</span>
                </button>
              </div>
            </form>

            <div className="account-bottom">
              <span className="d-block cate pt-10">
                Already Have an Account? <Link to="/login">Login</Link>
              </span>
              <span className="or">
                <span>or</span>
              </span>

              {/* Social sign up */}
              <h5 className="subtitle">{socialTitle}</h5>
              <ul className="lab-ul social-icons justify-content-center">
                <li>
                  <button onClick={handleGoogleSignUp} className="github">
                    <i className="icofont-github"></i>
                  </button>
                </li>
                <li>
                  <button className="facebook">
                    <i className="icofont-facebook"></i>
                  </button>
                </li>
                <li>
                  <button className="twitter">
                    <i className="icofont-twitter"></i>
                  </button>
                </li>
                <li>
                  <button className="linkedin">
                    <i className="icofont-linkedin"></i>
                  </button>
                </li>
                <li>
                  <button className="instagram">
                    <i className="icofont-instagram"></i>
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
