import mongoose from "mongoose";

const carSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Car name is required"],
      trim: true,
    },

    brand: {
      type: String,
      required: [true, "Brand is required"],
      trim: true,
    },

    model: {
      type: String,
      required: [true, "Model is required"],
      trim: true,
    },

    category: {
      type: String,
      required: [true, "Category is required"],
      enum: [
        "Sedan",
        "SUV",
        "Hatchback",
        "Luxury",
        "Sports",
        "Convertible",
        "Van",
        "Electric",
      ],
    },

    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
    },

    images: [
      {
        type: String,
      },
    ],

    pricePerDay: {
      type: Number,
      required: [true, "Price per day is required"],
      min: 0,
    },

    transmission: {
      type: String,
      enum: ["Manual", "Automatic"],
      required: true,
    },

    fuelType: {
      type: String,
      enum: ["Petrol", "Diesel", "Electric", "Hybrid"],
      required: true,
    },

    seats: {
      type: Number,
      required: true,
      min: 2,
      max: 12,
    },

    mileage: {
      type: String,
      default: "",
    },

    engine: {
      type: String,
      default: "",
    },

    color: {
      type: String,
      default: "",
    },

    registrationNumber: {
      type: String,
      unique: true,
      required: true,
      uppercase: true,
      trim: true,
    },

    location: {
      type: String,
      default: "",
    },

    available: {
      type: Boolean,
      default: true,
    },

    featured: {
      type: Boolean,
      default: false,
    },

    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },

    totalReviews: {
      type: Number,
      default: 0,
    },

    totalBookings: {
      type: Number,
      default: 0,
    },

    reviews: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Review",
      },
    ],
  },
  {
    timestamps: true,
  }
);

const Car = mongoose.model("Car", carSchema);

export default Car;