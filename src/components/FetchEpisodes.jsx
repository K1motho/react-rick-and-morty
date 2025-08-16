import { useState, useEffect } from "react";
import axios from "axios";
import "./styles.css";

function FetchEpisodes() {
  const [episodes, setEpisodes] = useState([]); // Store episodes in state
  const [seasonFilter, setSeasonFilter] = useState(""); // Filter for season

  useEffect(() => {
    const fetchEpisodes = async () => {
      try {
        const res = await axios.get("https://rickandmortyapi.com/api/episode");
        setEpisodes(res.data.results); // Set episodes data to state
      } catch (error) {
        console.error("Error fetching episodes:", error); // Log error if fetching fails
      }
    };

    fetchEpisodes(); // Call fetch function when the component mounts
  }, []); // Empty dependency array means it runs only once when component mounts

  // Filter episodes based on selected season
  const filteredEpisodes = episodes.filter((ep) =>
    seasonFilter ? ep.episode.startsWith(seasonFilter) : true
  );

  return (
    <div>
      <h2>Fetched Episodes</h2>
      <label>
        Filter by season:
        <select onChange={(e) => setSeasonFilter(e.target.value)} value={seasonFilter}>
          <option value="">All</option>
          <option value="S01">Season 1</option>
          <option value="S02">Season 2</option>
          <option value="S03">Season 3</option>
          <option value="S04">Season 4</option>
          <option value="S05">Season 5</option>
        </select>
      </label>

      <div className="card-grid">
        {filteredEpisodes.map((epi) => (
          <div key={epi.id} className="card">
            <img
              src="https://via.placeholder.com/150x150.png?text=Episode"
              alt="Episode placeholder"
            />
            <h3>{epi.name}</h3>
            <p>{epi.episode}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FetchEpisodes;
