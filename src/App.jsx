import { useState, useEffect } from "react";
import "./App.css";
import Pokedex from "pokedex-promise-v2";

function App() {
  const Po = new Pokedex();
  const [pokemons, setPokemons] = useState([]);
  const interval = {
    limit: 1000,
    offset: 0,
  };

  useEffect(() => {
    Po.getPokemonsList(interval).then((response) => {
      const listaDePromesas = response.results.map((pokemonBasico) => {
        return Po.getPokemonByName(pokemonBasico.name);
      });

      Promise.all(listaDePromesas).then((todosLosDetalles) => {
        setPokemons(todosLosDetalles);
      });
    });
  }, []);

  return (
    <>
      <h1>Pokédex</h1>
      <div className="pokedex-grid">
        {pokemons && pokemons.map((elemento) => (
            
            <div key={elemento.id} className="pokemon-card">
              <img src={elemento.sprites.front_default} alt={elemento.name} />
              <h4 className="pokemon-name">{elemento.name}</h4>
              <p><strong>Numero:</strong> {elemento.order}</p>
              <p><strong>Experiencia: </strong>{elemento.base_experience} EXP</p>
              <p><strong>Peso: </strong>{elemento.weight / 10} kg</p>
              <p><strong>Altura: </strong> {elemento.height / 10} m</p>
            </div>
          ))}
      </div>
    </>
  );
}

export default App;
