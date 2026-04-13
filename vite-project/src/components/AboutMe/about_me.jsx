import "./aboutme.css";
import foto from "/src/assets/foto_daan.png";

export default function AboutMe() {
  return (
    <div className="aboutme-container">
      <h2>About Me</h2>
      <img src={foto} className="aboutme-img" alt="Daan" />

      <p>Mijn naam is Daan en ik ben 17 jaar oud.</p>
      <p>Ik woon in Purmerend en studeer software development.</p>
      <p>Ik hou van Ajax, Formule 1 en katten.</p>
    </div>
  );
}
