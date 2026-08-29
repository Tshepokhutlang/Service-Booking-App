import { useState } from "react";
import type { Booking } from "../types/booking";

interface BookingFormProps {
  onBack: () => void;
}

function BookingForm({ onBack }: BookingFormProps) {
  const [service, setService] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const [booking, setBooking] = useState<Booking | null>(null);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        "http://localhost:5000/api/bookings",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            service,
            date,
            time,
            name,
            phone,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to create booking");
      }

      const newBooking: Booking = await response.json();

      setBooking(newBooking);

    } catch (error) {
      console.error(error);

      setError(
        "Something went wrong. Please try again."
      );

    } finally {
      setLoading(false);
    }
  }

  if (booking) {
    return (
      <section className="booking">
        <h2>✅ Booking Confirmed!</h2>

        <div className="confirmation">

          <p>
            <strong>Service:</strong>{" "}
            {booking.service}
          </p>

          <p>
            <strong>Date:</strong>{" "}
            {booking.date}
          </p>

          <p>
            <strong>Time:</strong>{" "}
            {booking.time}
          </p>

          <p>
            <strong>Customer:</strong>{" "}
            {booking.name}
          </p>

          <p>
            <strong>Phone:</strong>{" "}
            {booking.phone}
          </p>

        </div>

        <button
          className="back-button"
          onClick={onBack}
        >
          Back to Home
        </button>
      </section>
    );
  }

  return (
    <section className="booking">

      <h2>Book a Service</h2>

      <p>
        Choose the service you would like to book.
      </p>

      {error && (
        <p className="error">
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit}>

        <select
          value={service}
          onChange={(event) =>
            setService(event.target.value)
          }
          required
        >
          <option value="">
            Select a service
          </option>

          <option value="Car Detailing">
            Car Detailing
          </option>

          <option value="Cleaning">
            Cleaning
          </option>

          <option value="Maintenance">
            Maintenance
          </option>
        </select>

        <input
          type="date"
          value={date}
          onChange={(event) =>
            setDate(event.target.value)
          }
          required
        />

        <input
          type="time"
          value={time}
          onChange={(event) =>
            setTime(event.target.value)
          }
          required
        />

        <input
          type="text"
          placeholder="Your name"
          value={name}
          onChange={(event) =>
            setName(event.target.value)
          }
          required
        />

        <input
          type="tel"
          placeholder="Phone number"
          value={phone}
          onChange={(event) =>
            setPhone(event.target.value)
          }
          required
        />

        <button
          type="submit"
          className="book-button"
          disabled={loading}
        >
          {loading
            ? "Creating Booking..."
            : "Confirm Booking"}
        </button>

      </form>

      <button
        className="back-button"
        onClick={onBack}
      >
        Back
      </button>

    </section>
  );
}

export default BookingForm;