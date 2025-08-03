import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./Leaderboard.module.css";

function Leaderboard() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/leaderboard")
      .then(res => setData(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className={styles.container}>
      <h2>Leaderboard</h2>
      <ol>
        {data.map((user, idx) => (
          <li key={idx}>
            {user.name} - ₹{user.donations}
          </li>
        ))}
      </ol>
    </div>
  );
}

export default Leaderboard;
