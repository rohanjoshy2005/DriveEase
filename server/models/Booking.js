import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    car: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Car",
      required: true,
    },

    pickupLocation: {
      type: String,
      required: [true, "Pickup location is required"],
      trim: true,
    },

    dropoffLocation: {
      type: String,
      required: [true, "Dropoff location is required"],
      trim: true,
    },

    pickupDate: {
      type: Date,
      required: [true, "Pickup date is required"],
    },

    returnDate: {
      type: Date,
      required: [true, "Return date is required"],
    },

    totalDays: {
      type: Number,
      required: true,
      min: 1,
    },

    pricePerDay: {
      type: Number,
      required: true,
    },

    totalAmount: {
      type: Number,
      required: true,
    },

    paymentMethod: {
      type: String,
      enum: [
        "Cash",
        "Card",
        "UPI",
        "Net Banking"
      ],
      default: "UPI",
    },

    paymentStatus: {
      type: String,
      enum: [
        "Pending",
        "Paid",
        "Refunded",
        "Failed"
      ],
      default: "Pending",
    },

    bookingStatus: {
      type: String,
      enum: [
        "Pending",
        "Confirmed",
        "Ongoing",
        "Completed",
        "Cancelled"
      ],
      default: "Pending",
    },

    driverRequired: {
      type: Boolean,
      default: false,
    },

    specialRequest: {
      type: String,
      default: "",
      trim: true,
    },

    cancelledAt: {
      type: Date,
    },

    cancellationReason: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

const Booking = mongoose.model("Booking", bookingSchema);

export default Booking;