import React, { useState } from "react";
import styles from "./LoginForm.module.css";
import { MdEmail } from "react-icons/md";
import { FaLock } from "react-icons/fa";

const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    let newErrors = {};
    if (!email.trim()) newErrors.email = "Email is required!";
    if (!password.trim()) {
      newErrors.password = "Password is required!";
    } else if (password.length < 8) {
      newErrors.password = "Password must be at least 8 characters!";
    }
    return newErrors;
  };

  const onSubmitHandle = (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      console.log("Login:", email, password);
      setEmail("");
      setPassword("");
    }
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Login</h2>
      <form onSubmit={onSubmitHandle} className={styles.content}>
        
        {/* Email input */}
        <div className={styles.inputGroup}>
          <MdEmail className={styles.icon} />
          <input
            className={styles.inputs}
            type="email"
            placeholder="Enter your email..."
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        {errors.email && <p className={styles.error}>{errors.email}</p>}

        {/* Password input */}
        <div className={styles.inputGroup}>
          <FaLock className={styles.icon} />
          <input
            className={styles.inputs}
            type="password"
            placeholder="Enter your password..."
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        {errors.password && <p className={styles.error}>{errors.password}</p>}

        {/* Forgot password under password field */}
        <div className={styles.forgotRow}>
          <a href="#" className={styles.link}>Forgot password?</a>
        </div>

        {/* Submit button */}
        <div>
          <button type="submit" className={styles.btn}>
            Login
          </button>
        </div>

        {/* Bottom row: Not a member */}
        <div className={styles.linksRow}>
          <p>Not a member? <a href="/signup" className={styles.link}>Sign up Now</a></p>
        </div>

      </form>
    </div>
  );
};

export default LoginForm;
