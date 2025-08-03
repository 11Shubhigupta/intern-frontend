import React, { useEffect, useState } from "react";
import axios from "axios";
import Rewards from "../components/Rewards";
import styles from "./Dashboard.module.css";

function Dashboard() {
  const [user, setUser] = useState({});

  useEffect(() => {
    axios.get("http://localhost:5000/api/user")
      .then(res => setUser(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className={styles.container}>
      <h2>Intern Dashboard</h2>
      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Referral Code:</strong> {user.referralCode}</p>
      <p><strong>Total Donations:</strong> ₹{user.donations}</p>

      <Rewards />
    </div>
  );
}

export default Dashboard;
