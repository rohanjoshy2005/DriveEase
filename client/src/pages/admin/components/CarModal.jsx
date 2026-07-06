import { useEffect, useState } from "react";
import ImageUploader from "./ImageUploader";

function CarModal({ car, onClose, onSave }) {
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [registrationNumber, setRegistrationNumber] = useState("");
  const [category, setCategory] = useState("SUV");
  const [fuel, setFuel] = useState("Petrol");
  const [transmission, setTransmission] = useState("Manual");
  const [status, setStatus] = useState("Available");
  const [price, setPrice] = useState("");
  const [seats, setSeats] = useState(5);
  const [rating, setRating] = useState(5);
  const [description, setDescription] = useState("");
  const [images, setImages] = useState([]);

  useEffect(() => {
    if (!car) return;
    setBrand(car.brand || "");
    setModel(car.model || "");
    setRegistrationNumber(car.registrationNumber || "");
    setCategory(car.category || "SUV");
    setFuel(car.fuel || "");
    setTransmission(car.transmission || "Manual");
    setStatus(car.status || "Available");
    setPrice(car.price || "");
    setSeats(car.seats || 5);
    setRating(car.rating || 5);
    setDescription(car.description || "");
    if (car.image) {
      setImages([{ preview: car.image, file: null, name: "Current Image", size: "" }]);
    }
  }, [car]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!brand || !model || !registrationNumber || !price || !category || !fuel || !transmission) {
      alert("Please fill all required fields.");
      return;
    }

    onSave({
      name: `${brand} ${model}`,
      brand,
      model,
      registrationNumber,
      category,
      fuel,
      transmission,
      status,
      price: Number(price),
      seats: Number(seats),
      rating: Number(rating),
      description,
      images,
      image: images.length ? images[0].preview : "",
    });
  };

  return (
    <div className="modal-overlay">
      <div className="car-modal">
        <div className="modal-header">
          <h2>{car ? "Edit Car" : "Add New Car"}</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <form className="car-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Brand</label>
              <input value={brand} onChange={(e)=>setBrand(e.target.value)} required />
            </div>

            <div className="form-group">
              <label>Model</label>
              <input value={model} onChange={(e)=>setModel(e.target.value)} required />
            </div>

            <div className="form-group">
              <label>Registration Number</label>
              <input
                value={registrationNumber}
                onChange={(e)=>setRegistrationNumber(e.target.value.toUpperCase())}
                placeholder="KL07AB1234"
                required
              />
            </div>

            <div className="form-group">
              <label>Category</label>
              <select value={category} onChange={(e)=>setCategory(e.target.value)}>
                <option>SUV</option><option>Sedan</option><option>Luxury</option><option>Jeep</option><option>Hatchback</option>
              </select>
            </div>

            <div className="form-group">
              <label>Fuel</label>
              <select value={fuel} onChange={(e)=>setFuel(e.target.value)}>
                <option>Petrol</option><option>Diesel</option><option>Electric</option><option>Hybrid</option>
              </select>
            </div>

            <div className="form-group">
              <label>Transmission</label>
              <select value={transmission} onChange={(e)=>setTransmission(e.target.value)}>
                <option>Manual</option><option>Automatic</option>
              </select>
            </div>

            <div className="form-group">
              <label>Status</label>
              <select value={status} onChange={(e)=>setStatus(e.target.value)}>
                <option>Available</option><option>Booked</option><option>Maintenance</option>
              </select>
            </div>

            <div className="form-group">
              <label>Price Per Day (₹)</label>
              <input type="number" value={price} onChange={(e)=>setPrice(e.target.value)} required />
            </div>

            <div className="form-group">
              <label>Seats</label>
              <input type="number" value={seats} onChange={(e)=>setSeats(e.target.value)} />
            </div>

            <div className="form-group">
              <label>Rating</label>
              <input type="number" step="0.1" value={rating} onChange={(e)=>setRating(e.target.value)} />
            </div>
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea rows="5" value={description} onChange={(e)=>setDescription(e.target.value)} />
          </div>

          <ImageUploader images={images} setImages={setImages} />

          <div className="modal-footer">
            <button type="button" className="cancel-btn" onClick={onClose}>Cancel</button>
            <button type="submit" className="save-btn">
              {car ? "Update Car" : "Add Car"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CarModal;
