import { useState } from "react";
import "../styles/faq.css";

function FAQ() {
  const faqs = [
    {
      question: "How do I book a car?",
      answer:
        "Browse the available cars, select the vehicle you like, choose your pickup and return dates, and complete the booking process.",
    },
    {
      question: "What documents are required?",
      answer:
        "You need a valid driving license, a government-issued ID proof, and a valid payment method.",
    },
    {
      question: "Can I cancel my booking?",
      answer:
        "Yes. Bookings can be cancelled according to our cancellation policy. Refunds depend on the cancellation time.",
    },
    {
      question: "Is there a security deposit?",
      answer:
        "Some premium vehicles require a refundable security deposit before pickup.",
    },
    {
      question: "Can someone else drive the rented car?",
      answer:
        "Yes, provided the additional driver is registered during booking and has a valid driving license.",
    },
    {
      question: "What happens if the vehicle breaks down?",
      answer:
        "Our 24×7 roadside assistance team will help you immediately and arrange assistance if required.",
    },
  ];

  const [active, setActive] = useState(null);

  const toggle = (index) => {
    setActive(active === index ? null : index);
  };

  return (
    <section className="faq-page">
      <div className="container">

        <div className="faq-header">
          <h1>Frequently Asked Questions</h1>
          <p>
            Find answers to the most common questions about DriveEase.
          </p>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div className="faq-item" key={index}>

              <button
                className="faq-question"
                onClick={() => toggle(index)}
              >
                <span>{faq.question}</span>
                <span>{active === index ? "−" : "+"}</span>
              </button>

              {active === index && (
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              )}

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default FAQ;