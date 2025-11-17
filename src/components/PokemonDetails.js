import React, { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import Header from "./common_files/Header";
import Footer from "./common_files/Footer";

const PokemonDetails = () => {
  const [singlepoke, setSinglepoke] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const fetchSinglePost = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(`https://pokeapi.co/api/v2${location.pathname}`);

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        setSinglepoke(data);
      } catch (err) {
        console.error("Error fetching Pokemon details:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchSinglePost();
  }, [location.pathname]);

  if (loading) {
    return (
      <div className="app-container">
        <Header />
        <div className="text-center my-5">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p>Loading Pokemon details...</p>
        </div>
        <Footer />
      </div>
    );
  }

  if (error) {
    return (
      <div className="app-container">
        <Header />
        <div className="alert alert-danger" role="alert">
          Error loading Pokemon details: {error}
        </div>
        <Footer />
      </div>
    );
  }

  if (!singlepoke) {
    return null;
  }

  const pokemonType = singlepoke.types?.[0]?.type?.name || "Unknown";
  const numberOfGames = singlepoke.game_indices?.length || 0;
  const image = singlepoke.sprites?.front_default || "";

  return (
    <div className="app-container">
      <Header />

      <nav aria-label="breadcrumb">
        <ol className="breadcrumb">
          <li className="breadcrumb-item active" aria-current="page">
            <Link to="/">← Back to all Pokemons</Link>
          </li>
        </ol>
      </nav>

      <div className="card_single_container">
        <article className="card card_single">
          <div className="img_single">
            <img
              src={image}
              alt={`${singlepoke.name} sprite`}
              className="card-img-top"
            />
          </div>
          <div className="card-body">
            <h1 className="card-title" style={{ textTransform: "capitalize" }}>
              {singlepoke.name}
            </h1>
          </div>
          <ul className="list-group list-group-flush">
            <li className="list-group-item">
              <strong>Type:</strong> {pokemonType}
            </li>
            <li className="list-group-item">
              <strong>Height:</strong> {singlepoke.height}
            </li>
            <li className="list-group-item">
              <strong>Game Indices:</strong> {numberOfGames}
            </li>
            <li className="list-group-item">
              <strong>Order:</strong> {singlepoke.order}
            </li>
          </ul>
        </article>
      </div>

      <Footer />
    </div>
  );
};

export default PokemonDetails;
