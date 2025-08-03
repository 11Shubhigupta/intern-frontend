import React from "react";
import { useNavigate } from "react-router-dom";
import styles from "./Login.module.css";

function Login() {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/dashboard");
  };

  return (
    <div className={styles.container}>
      <h2>Welcome Intern</h2>
      <button onClick={handleLogin}>Login as Dummy User</button>
    </div>
  );
}

export default Login;
