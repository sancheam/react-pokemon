import "./App.css";
import React, { useState, useEffect, useMemo, useCallback } from "react";
import Footer from "./components/common_files/Footer";
import Header from "./components/common_files/Header";
import PokemonList from "./components/PokemonList";
import Pagination from "./components/Pagination";
import SearchBar from "./components/SearchBar";

const PAGE_KEY = "MY_PAGINATION_KEY";
const API_URL = "https://pokeapi.co/api/v2/pokemon?limit=200";

const App = () => {
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(() => {
    const savedPage = localStorage.getItem(PAGE_KEY);
    return savedPage && Number.parseInt(savedPage, 10) > 0 ? Number.parseInt(savedPage, 10) : 1;
  });
  const [postsPerPage] = useState(20);

  // Scroll to top when page changes
  useEffect(() => {
    localStorage.setItem(PAGE_KEY, currentPage);
    window.scrollTo({ behavior: "smooth", top: 0 });
  }, [currentPage]);

  // Fetch all Pokemon data
  useEffect(() => {
    const getAllPokemons = async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch(API_URL);
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }

        const data = await res.json();

        // Use Promise.all instead of forEach with async
        const pokemonPromises = data.results.map(async (pokemon) => {
          const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon.name}`);
          return res.json();
        });

        const pokemonData = await Promise.all(pokemonPromises);
        setPokemons(pokemonData);
      } catch (error) {
        console.error("Error fetching Pokemon:", error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    getAllPokemons();
  }, []);

  // Filter Pokemon based on search term
  const filteredPokemons = useMemo(() => {
    if (!searchTerm) return pokemons;

    return pokemons.filter((pokemon) =>
      pokemon.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [pokemons, searchTerm]);

  // Get current posts for pagination
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = filteredPokemons.slice(indexOfFirstPost, indexOfLastPost);

  // Change page - wrapped in useCallback to prevent unnecessary re-renders
  const paginate = useCallback((pageNumber) => setCurrentPage(pageNumber), []);

  // Handle search and reset to page 1
  const handleSearchChange = useCallback((value) => {
    setSearchTerm(value);
    setCurrentPage(1);
  }, []);

  if (error) {
    return (
      <div className="container-fluid app_wrapper">
        <Header />
        <div className="alert alert-danger" role="alert">
          Error loading Pokemon: {error}
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="container-fluid app_wrapper">
      <Header />
      <SearchBar searchTerm={searchTerm} onSearchChange={handleSearchChange} />
      {loading ? (
        <div className="text-center my-5">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p>Loading Pokemon...</p>
        </div>
      ) : (
        <>
          <PokemonList pokemons={currentPosts} />
          <Pagination
            postsPerPage={postsPerPage}
            totalPosts={filteredPokemons.length}
            paginate={paginate}
            currentPage={currentPage}
          />
        </>
      )}
      <Footer />
    </div>
  );
};

export default App;
