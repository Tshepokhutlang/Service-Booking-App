import { useEffect, useState } from "react";
import type { Booking } from "../types/booking";

function Bookings() {
  const [bookings, setBookings] = useState<Booking[]>([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [editingBooking, setEditingBooking] =
    useState<Booking | null>(null);

  async function loadBookings() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "http://localhost:5000/api/bookings"
      );

      if (!response.ok) {
        throw new Error("Failed to load bookings");
      }

      const data: Booking[] =
        await response.json();

      setBookings(data);
    } catch (error) {
      console.error(error);

      setError("Could not load bookings.");
    } finally {
      setLoading(false);
    }
  }

  async function deleteBooking(id: string) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this booking?"
    );

    if (!confirmed) {
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:5000/api/bookings/${id}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error(
          "Failed to delete booking"
        );
      }

      setBookings((currentBookings) =>
        currentBookings.filter(
          (booking) => booking._id !== id
        )
      );
    } catch (error) {
      console.error(error);

      setError(
        "Could not delete booking."
      );
    }
  }

  async function updateBooking(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (!editingBooking) {
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:5000/api/bookings/${editingBooking._id}`,
        {
          method: "PUT",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            service: editingBooking.service,
            date: editingBooking.date,
            time: editingBooking.time,
            name: editingBooking.name,
            phone: editingBooking.phone,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(
          "Failed to update booking"
        );
      }

      const updatedBooking: Booking =
        await response.json();

      setBookings((currentBookings) =>
        currentBookings.map((booking) =>
          booking._id === updatedBooking._id
            ? updatedBooking
            : booking
        )
      );

      setEditingBooking(null);

    } catch (error) {
      console.error(error);

      setError(
        "Could not update booking."
      );
    }
  }

  useEffect(() => {
    loadBookings();
  }, []);

  if (loading) {
    return (
      <section className="page">
        <h2>My Bookings</h2>
        <p>Loading bookings...</p>
      </section>
    );
  }

  return (
    <section className="page">

      <h2>My Bookings</h2>

      {error && (
        <p className="error">
          {error}
        </p>
      )}

      {bookings.length === 0 && !error && (
        <p>
          You currently have no bookings.
        </p>
      )}

      <div className="booking-list">

        {bookings.map((booking) => (
          <div
            className="booking-card"
            key={booking._id}
          >

            <h3>
              {booking.service}
            </h3>

            <p>
              <strong>Date:</strong>{" "}
              {booking.date}
            </p>

            <p>
              <strong>Time:</strong>{" "}
              {booking.time}
            </p>

            <p>
              <strong>Name:</strong>{" "}
              {booking.name}
            </p>

            <p>
              <strong>Phone:</strong>{" "}
              {booking.phone}
            </p>

            <div className="booking-actions">

              <button
                className="edit-button"
                onClick={() =>
                  setEditingBooking(booking)
                }
              >
                Edit
              </button>

              <button
                className="delete-button"
                onClick={() =>
                  deleteBooking(booking._id)
                }
              >
                Delete
              </button>

            </div>

          </div>
        ))}

      </div>

      {editingBooking && (
        <div className="edit-form">

          <h2>Edit Booking</h2>

          <form onSubmit={updateBooking}>

            <select
              value={editingBooking.service}
              onChange={(event) =>
                setEditingBooking({
                  ...editingBooking,
                  service: event.target.value,
                })
              }
              required
            >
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
              value={editingBooking.date}
              onChange={(event) =>
                setEditingBooking({
                  ...editingBooking,
                  date: event.target.value,
                })
              }
              required
            />

            <input
              type="time"
              value={editingBooking.time}
              onChange={(event) =>
                setEditingBooking({
                  ...editingBooking,
                  time: event.target.value,
                })
              }
              required
            />

            <input
              type="text"
              value={editingBooking.name}
              onChange={(event) =>
                setEditingBooking({
                  ...editingBooking,
                  name: event.target.value,
                })
              }
              required
            />

            <input
              type="tel"
              value={editingBooking.phone}
              onChange={(event) =>
                setEditingBooking({
                  ...editingBooking,
                  phone: event.target.value,
                })
              }
              required
            />

            <button
              type="submit"
              className="book-button"
            >
              Save Changes
            </button>

            <button
              type="button"
              className="back-button"
              onClick={() =>
                setEditingBooking(null)
              }
            >
              Cancel
            </button>

          </form>

        </div>
      )}

    </section>
  );
}

export default Bookings;