import React from "react";
import styles from "./Rewards.module.css";

function Rewards() {
  return (
    <div className={styles.rewards}>
      <h3>Rewards & Unlockables</h3>
      <ul>
        <li>🎁 Raise ₹5000 – Free Swag Pack</li>
        <li>🎉 Raise ₹10000 – Early Access to Event</li>
        <li>🏆 Raise ₹15000 – Certificate of Achievement</li>
      </ul>
    </div>
  );
}

export default Rewards;
