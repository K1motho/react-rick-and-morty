import { useState, useEffect } from "react";
import axios from "axios";
import "./styles.css";

function FetchCharacters() {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);

  const [speciesFilter, setSpeciesFilter] = useState("");

  useEffect(() => {
    const fetchCharacters = async () => {
      try {
        const res = await axios.get("https://rickandmortyapi.com/api/character");
        setCharacters(res.data.results);
      } catch (error) {
        console.error("Error fetching characters:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCharacters();
  }, []);

  const filteredCharacters = characters.filter((char) =>
    speciesFilter ? char.species === speciesFilter : true
  );

  return (
    <div>
      <h2>Fetched Characters</h2>
      <label>
        Filter by species:
        <select onChange={(e) => setSpeciesFilter(e.target.value)} value={speciesFilter}>
          <option value="">All</option>
          <option value="Human">Human</option>
          <option value="Alien">Alien</option>
          <option value="Animal">Animal</option>
          <option value="Insect">Insect</option>
        </select>
      </label>

      {loading ? (
        <p>Loading Data...</p>
      ) : (
        <div className="card-grid">
          {filteredCharacters.map((char) => (
            <div key={char.id} className="card">
              <img src={char.image} alt={char.name} />
              <h3>{char.name}</h3>
              <p>{char.species}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default FetchCharacters;
