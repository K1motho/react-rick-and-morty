import React from "react";
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom"; // Use Routes and element in React Router v6
import FetchCharacters from "./components/Character"; // Adjusted import path
import FetchEpisodes from "./components/FetchEpisodes"; // Adjusted import path
import FetchLocations from "./components/FetchLocations"; // Adjusted import path
import "./components/styles.css";

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="navbar">
          <h1>Rick & Morty Explorer</h1>
          <div className="nav-links">
            <Link to="/">Characters</Link> {/* Updated link to use root ("/") */}
            <Link to="/episodes">Episodes</Link>
            <Link to="/locations">Locations</Link>
          </div>
        </nav>

        <div className="container">
          <Routes> {/* Replaced Switch with Routes */}
            <Route path="/" element={<FetchCharacters />} /> {/* Use element prop */}
            <Route path="/episodes" element={<FetchEpisodes />} /> {/* Use element prop */}
            <Route path="/locations" element={<FetchLocations />} /> {/* Use element prop */}
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
