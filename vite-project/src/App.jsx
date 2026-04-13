import "./App.css";

import AboutMe from "./components/AboutMe/about_me.jsx";
import CookieClicker from "./components/CookieClicker/cookie_clicker.jsx";
import Pokedex from "./components/pokedex/pokedex.jsx";
import Top10 from "./components/Top10/top10.jsx";

export default function App() {
  return (
    <div className="app">
      <AboutMe />
      <CookieClicker />
      <Pokedex />
      <Top10 />
    </div>
  );
}
