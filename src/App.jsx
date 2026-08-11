import { useState } from "react";
import Navbar from "./components/Navbar";
import NewsCard from "./components/NewsCard";
import BreakingNews from "./components/BreakingNews";
import Footer from "./components/Footer";
import newsData from "./data/data";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    "India",
    "Technology",
    "Business",
    "Sports",
    "Education",
    "Health",
    "World",
  ];

  const filteredNews = newsData.filter((news) => {
    const matchesSearch =
      news.title.toLowerCase().includes(search.toLowerCase()) ||
      news.description.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      news.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const breakingNews = newsData.find((news) => news.breaking);

  return (
    <div className="app">
      <Navbar search={search} setSearch={setSearch} />

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <span className="hero-tag">📰 YOUR DAILY NEWS</span>

            <h1>
              Stay Updated With
              <span> FAST NEWS</span>
            </h1>

            <p>
              Get the latest breaking news, technology,
              sports, business and world updates in one place.
            </p>

            <button
              className="hero-btn"
              onClick={() =>
                document
                  .getElementById("latest")
                  .scrollIntoView({ behavior: "smooth" })
              }
            >
              Explore Latest News →
            </button>
          </div>

          <div className="hero-icon">
            📰
          </div>
        </section>

        {breakingNews && <BreakingNews news={breakingNews} />}

        <section className="latest-section" id="latest">
          <div className="section-heading">
            <div>
              <span className="small-title">LATEST UPDATES</span>
              <h2>Latest News</h2>
            </div>

            <p>
              Fresh stories from around the world
            </p>
          </div>

          <div className="categories">
            {categories.map((category) => (
              <button
                key={category}
                className={
                  selectedCategory === category
                    ? "category-btn active"
                    : "category-btn"
                }
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="news-grid">
            {filteredNews.length > 0 ? (
              filteredNews.map((news) => (
                <NewsCard key={news.id} news={news} />
              ))
            ) : (
              <div className="no-news">
                <h2>😔 No News Found</h2>
                <p>Try searching with another keyword.</p>
              </div>
            )}
          </div>
        </section>

        <section className="newsletter">
          <div>
            <span>📩 NEWSLETTER</span>
            <h2>Never Miss an Update</h2>
            <p>
              Subscribe to get the latest news directly
              in your inbox.
            </p>
          </div>

          <div className="subscribe-box">
            <input
              type="email"
              placeholder="Enter your email"
            />
            <button>Subscribe</button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;