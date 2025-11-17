import React from "react";
import PropTypes from "prop-types";
import Pokemon from "./Pokemon";

const PokemonList = ({ pokemons }) => {
  return (
    <section className="container pokemon_list">
      <div className="row">
        {pokemons.length === 0 ? (
          <div className="col-12 text-center">
            <p>Loading Pokemon...</p>
          </div>
        ) : (
          pokemons.map((pokemon) => (
            <Pokemon key={pokemon.id || pokemon.name} pokemon={pokemon} />
          ))
        )}
      </div>
    </section>
  );
};

PokemonList.propTypes = {
  pokemons: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number,
      name: PropTypes.string.isRequired,
    })
  ).isRequired,
};

export default PokemonList;
