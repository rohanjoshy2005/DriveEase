import { FaShieldAlt, FaCarSide, FaMoneyBillWave, FaHeadset } from "react-icons/fa";

function WhyChooseUs() {
  const features = [
    {
      icon: <FaCarSide />,
      title: "Premium Fleet",
      text: "Choose from economy, luxury, SUVs and sports cars maintained to the highest standards.",
    },
    {
      icon: <FaMoneyBillWave />,
      title: "Affordable Pricing",
      text: "Transparent pricing with no hidden charges and competitive daily rental rates.",
    },
    {
      icon: <FaShieldAlt />,
      title: "Safe & Insured",
      text: "Every vehicle is fully inspected, sanitized and insured before every booking.",
    },
    {
      icon: <FaHeadset />,
      title: "24/7 Support",
      text: "Our customer support team is available anytime during your journey.",
    },
  ];

  return (
    <section className="why-section">
      <div className="section-title">
        <h2>Why Choose DriveEase?</h2>
        <p>Everything you need for a comfortable and reliable rental experience.</p>
      </div>

      <div className="why-grid">
        {features.map((item, index) => (
          <div className="why-card" key={index}>
            <div className="why-icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WhyChooseUs;