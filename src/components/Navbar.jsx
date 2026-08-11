import { useState } from "react";

function Navbar({ search, setSearch }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="logo">
          <span>FAST</span> NEWS
        </div>

        <button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        <div className={`nav-content ${menuOpen ? "active" : ""}`}>
          <div className="nav-links">
            <a href="#home">Home</a>
            <a href="#latest">Latest</a>
            <a href="#trending">Trending</a>
            <a href="#technology">Technology</a>
            <a href="#sports">Sports</a>
          </div>

          <div className="search-box">
            <input
              type="text"
              placeholder="Search news..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <span>🔍</span>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;