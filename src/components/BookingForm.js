import { useState } from "react";

function BookingForm() {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState(1);
  const [occasion, setOccasion] = useState("Birthday");

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log({
      date,
      time,
      guests,
      occasion,
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="res-date">
        Choose Date
      </label>

      <input
        type="date"
        id="res-date"
        value={date}
        onChange={(e) =>
          setDate(e.target.value)
        }
      />

      <label htmlFor="res-time">
        Choose Time
      </label>

      <select
        id="res-time"
        value={time}          
        onChange={(e) =>
          setTime(e.target.value)
        }
      >
        <option value="">Select Time</option>
        <option>17:00</option>
        <option>18:00</option>
        <option>19:00</option>
        <option>20:00</option>
      </select>

      <label htmlFor="guests">
        Number of Guests
      </label>

      <input
        type="number"
        id="guests"
        min="1"
        max="10"
        value={guests}
        onChange={(e) =>
          setGuests(e.target.value)
        }
      />

      <label htmlFor="occasion">
        Occasion
      </label>

      <select
        id="occasion"
        value={occasion}
        onChange={(e) =>
          setOccasion(e.target.value)
        }
      >
        <option>Birthday</option>
        <option>Anniversary</option>
      </select>

      <button type="submit">
        Make Your Reservation
      </button>
    </form>
  );
}

export default BookingForm;