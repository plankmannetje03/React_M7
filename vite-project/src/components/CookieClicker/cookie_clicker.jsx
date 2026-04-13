import { useState } from "react";
import "./cookie.css";
import cookieImg from "/src/assets/cookie.png";

export default function CookieClicker() {
  const [score, setScore] = useState(0);

  return (
    <div className="cookie-container">
      <h2>Cookie Clicker</h2>
      <p>Score: {score}</p>

      <img
        src={cookieImg}
        className="cookie-img"
        onClick={() => setScore(score + 1)}
        alt="Cookie"
      />
    </div>
  );
}
