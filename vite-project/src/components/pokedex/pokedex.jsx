import { useEffect, useState } from "react";
import "./pokedex.css";

export default function Pokedex() {
  const [pokemon, setPokemon] = useState(null);

  function loadRandomPokemon() {
    const randomId = Math.floor(Math.random() * 898) + 1;

    fetch(`https://pokeapi.co/api/v2/pokemon/${randomId}`)
      .then((res) => res.json())
      .then((data) => {
        setPokemon({
          name: data.name,
          img: data.sprites.front_default,
          id: data.id,
        });
      });
  }

  useEffect(() => {
    loadRandomPokemon();
  }, []);

  return (
    <div className="pokedex-container">
      <h2>Random Pokémon</h2>

      {pokemon ? (
        <>
          <img src={pokemon.img} className="pokemon-img" />
          <p>#{pokemon.id} {pokemon.name}</p>
        </>
      ) : (
        "Loading..."
      )}

      <button onClick={loadRandomPokemon} className="pokedex-btn">
        Nieuwe Pokémon
      </button>
    </div>
  );
}
