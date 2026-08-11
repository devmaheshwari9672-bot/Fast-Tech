function NewsCard({ news }) {
  return (
    <article className="news-card">
      <div className="image-container">
        <img src={news.image} alt={news.title} />

        {news.breaking && (
          <span className="breaking-badge">BREAKING</span>
        )}
      </div>

      <div className="card-content">
        <span className="category">{news.category}</span>

        <h3>{news.title}</h3>

        <p>{news.description}</p>

        <div className="card-footer">
          <span>✍️ {news.author}</span>
          <span>📅 {news.date}</span>
        </div>

        <button className="read-more">
          Read More →
        </button>
      </div>
    </article>
  );
}

export default NewsCard;