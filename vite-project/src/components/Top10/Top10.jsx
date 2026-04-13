import "./top10.css";

import witcher from "/src/assets/witcher3.webp";
import rdr2 from "/src/assets/rdr2.webp";
import minecraft from "/src/assets/minecraft.jpg";
import gta5 from "/src/assets/gta5.jpg";
import fortnite from "/src/assets/fortnite.jpg";
import fifa23 from "/src/assets/fifa23.jpg";
import codmw3 from "/src/assets/cod_mw3.jpg";
import cyberpunk from "/src/assets/cyberpunk2077.jpg";
import eldenring from "/src/assets/eldenring.jpg";
import rocketleague from "/src/assets/rocket_league.jpg";

export default function Top10() {
  const games = [
    { title: "The Witcher 3", img: witcher },
    { title: "Red Dead Redemption 2", img: rdr2 },
    { title: "Minecraft", img: minecraft },
    { title: "GTA V", img: gta5 },
    { title: "Fortnite", img: fortnite },
    { title: "FIFA 23", img: fifa23 },
    { title: "Call of Duty MW3", img: codmw3 },
    { title: "Cyberpunk 2077", img: cyberpunk },
    { title: "Elden Ring", img: eldenring },
    { title: "Rocket League", img: rocketleague },
  ];

  return (
    <div className="top10-container">
      <h2>Top 10 Games</h2>

      <div className="top10-grid">
        {games.map((g, i) => (
          <div key={i} className="top10-card">
            <img src={g.img} className="top10-img" alt={g.title} />
            <p>{g.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
