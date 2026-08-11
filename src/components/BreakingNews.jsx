function BreakingNews({ news }) {
  return (
    <section className="breaking-section">
      <div className="breaking-title">
        🔴 BREAKING NEWS
      </div>

      <div className="breaking-content">
        <span>{news.title}</span>
      </div>
    </section>
  );
}

export default BreakingNews;