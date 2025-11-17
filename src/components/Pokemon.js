import React from "react";
import { Link } from "react-router-dom";
import PropTypes from "prop-types";

const Pokemon = ({ pokemon }) => {
  // Safely get the first type or default to 'Unknown'
  const primaryType = pokemon.types?.[0]?.type?.name || "Unknown";
  const pokemonImage = pokemon.sprites?.front_default || "";

  return (
    <article className="col-sm-3 pokemon">
      <div className="card">
        <div className="center_img">
          <img
            src={pokemonImage}
            alt={`${pokemon.name} sprite`}
            className="card-img-top"
            loading="lazy"
          />
        </div>

        <div className="card-body">
          <h5 className="card-title" style={{ textTransform: "capitalize" }}>
            {pokemon.name}
          </h5>
        </div>
        <ul className="list-group list-group-flush">
          <li className="list-group-item">
            <strong>Type:</strong> {primaryType}
          </li>
          <li className="list-group-item">
            <span className="badge rounded-pill bg-primary">
              <Link
                to={`/pokemon/${pokemon.name}`}
                aria-label={`View details for ${pokemon.name}`}
              >
                View Details
              </Link>
            </span>
          </li>
        </ul>
      </div>
    </article>
  );
};

Pokemon.propTypes = {
  pokemon: PropTypes.shape({
    name: PropTypes.string.isRequired,
    sprites: PropTypes.shape({
      front_default: PropTypes.string,
    }),
    types: PropTypes.arrayOf(
      PropTypes.shape({
        type: PropTypes.shape({
          name: PropTypes.string,
        }),
      })
    ),
  }).isRequired,
};

export default Pokemon;
