import { useState, useEffect } from "react";
import axios from "axios";
import "./styles.css";

function FetchLocations() {
  const [locations, setLocations] = useState([]); // Fetch locations from API
  const [dimensionFilter, setDimensionFilter] = useState(""); // Filter for dimensions

  useEffect(() => {
    const fetchLocations = async () => {
      try {
        // Fetch locations from the API
        const res = await axios.get("https://rickandmortyapi.com/api/location");
        setLocations(res.data.results); // Update state with the fetched locations
      } catch (error) {
        console.error("Error fetching locations:", error); // Log error if fetching fails
      }
    };

    fetchLocations(); // Call the fetch function when the component mounts
  }, []); // Empty dependency array means this will only run once when the component is mounted

  // Filter locations based on selected dimension
  const filteredLocations = locations.filter((loc) =>
    dimensionFilter ? loc.dimension === dimensionFilter : true
  );

  return (
    <div>
      <h2>Fetched Locations</h2>
      <label>
        Filter by dimension:
        <select onChange={(e) => setDimensionFilter(e.target.value)} value={dimensionFilter}>
          <option value="">All</option>
          <option value="Dimension C-137">Dimension C-137</option>
          <option value="Replacement Dimension">Replacement Dimension</option>
          <option value="Fantasy Dimension">Fantasy Dimension</option>
        </select>
      </label>

      <div className="card-grid">
        {filteredLocations.map((loca) => (
          <div key={loca.id} className="card">
            <img
              src="https://via.placeholder.com/150x150.png?text=Location"
              alt="Location placeholder"
            />
            <h3>{loca.name}</h3>
            <p>{loca.type} — {loca.dimension}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FetchLocations;
