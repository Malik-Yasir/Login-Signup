import React, { useState } from "react";
import styles from "./SignUp.module.css";
import { MdEmail } from "react-icons/md";
import { FaUser, FaLock } from "react-icons/fa";
import { Link } from "react-router-dom";

const SignupForm = () => {
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [repassword, setRepassword] = useState("");
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    let newErrors = {};
    if (!userName.trim()) newErrors.userName = "Username is required!";
    if (!email.trim()) newErrors.email = "Email is required!";
    if (!password.trim()) {
      newErrors.password = "Password is required!";
    } else if (password.length < 8) {
      newErrors.password = "Password must be at least 8 characters!";
    }
    if (!repassword.trim()) {
      newErrors.repassword = "Please retype your password!";
    } else if (password !== repassword) {
      newErrors.repassword = "Passwords do not match!";
    }
    return newErrors;
  };

  const onSubmitHandle = (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      console.log("Signup:", userName, email, password, repassword);
      setUserName("");
      setEmail("");
      setPassword("");
      setRepassword("");
    }
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Sign Up</h2>
      <form onSubmit={onSubmitHandle} className={styles.content}>
        
        {/* Username */}
        <div className={styles.inputGroup}>
          <FaUser className={styles.icon} />
          <input
            className={styles.inputs}
            type="text"
            placeholder="Enter Username..."
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
          />
        </div>
        {errors.userName && <p className={styles.error}>{errors.userName}</p>}

        {/* Email */}
        <div className={styles.inputGroup}>
          <MdEmail className={styles.icon} />
          <input
            className={styles.inputs}
            type="email"
            placeholder="Enter Email..."
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        {errors.email && <p className={styles.error}>{errors.email}</p>}

        {/* Password */}
        <div className={styles.inputGroup}>
          <FaLock className={styles.icon} />
          <input
            className={styles.inputs}
            type="password"
            placeholder="Create Password..."
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        {errors.password && <p className={styles.error}>{errors.password}</p>}

        {/* Retype Password */}
        <div className={styles.inputGroup}>
          <FaLock className={styles.icon} />
          <input
            className={styles.inputs}
            type="password"
            placeholder="Retype Password..."
            value={repassword}
            onChange={(e) => setRepassword(e.target.value)}
          />
        </div>
        {errors.repassword && <p className={styles.error}>{errors.repassword}</p>}

        {/* Submit Button */}
        <div>
          <button type="submit" className={styles.btn}>
            Signup
          </button>
        </div>

        {/* Bottom row */}
        <div className={styles.linksRow}>
  <p>
    Already have an account?{" "}
    <Link to="/login" className={styles.link}>
      Login
    </Link>
  </p>
</div>


      </form>
    </div>
  );
};

export default SignupForm;
