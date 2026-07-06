function Testimonials() {
  const reviews = [
    {
      name: "Rahul Sharma",
      city: "Delhi",
      review:
        "Booking was incredibly easy. The vehicle was clean and exactly as advertised.",
    },
    {
      name: "Priya Nair",
      city: "Kochi",
      review:
        "Excellent customer service and affordable pricing. Highly recommended.",
    },
    {
      name: "Arjun Patel",
      city: "Ahmedabad",
      review:
        "The booking process was smooth, and the car was delivered on time.",
    },
  ];

  return (
    <section className="testimonial-section">
      <div className="section-title">
        <h2>What Our Customers Say</h2>
      </div>

      <div className="testimonial-grid">
        {reviews.map((review, index) => (
          <div className="testimonial-card" key={index}>
            <div className="stars">★★★★★</div>

            <p>"{review.review}"</p>

            <h4>{review.name}</h4>

            <span>{review.city}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;