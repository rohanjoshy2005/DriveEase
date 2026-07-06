function Stats() {
  const stats = [
    { number: "15K+", label: "Happy Customers" },
    { number: "500+", label: "Premium Cars" },
    { number: "50+", label: "Cities Covered" },
    { number: "24/7", label: "Customer Support" },
  ];

  return (
    <section className="stats-wrapper">
      <div className="stats-grid">
        {stats.map((item, index) => (
          <div className="stat-card" key={index}>
            <h2>{item.number}</h2>
            <p>{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Stats;