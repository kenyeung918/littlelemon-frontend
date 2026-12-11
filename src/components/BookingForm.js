import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { submitAPI } from "../api";

function BookingForm({ availableTimes, dispatch }) {
  const navigate = useNavigate();
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState(1);
  const [occasion, setOccasion] = useState("Birthday");
  const isFormValid = 
  date !== "" &&
  time !== "" &&
  guests >= 1 &&
  guests <= 10;

  function handleSubmit(e) {
    e.preventDefault();

    const formData = {
      date,
      time,
      guests,
      occasion,
    };
    const success = submitAPI(formData);
    if (success){
      navigate("/confirmed");
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="res-date">
        Choose Date
      </label>

      <input
        type="date"
        id="res-date"
        required
        value={date}
        onChange={(e) => {
          setDate(e.target.value);

          if (dispatch) {
            dispatch(new Date(e.target.value));
          }
        }}
      />

      <label htmlFor="res-time">
        Choose Time
      </label>

      <select
        id="res-time"
        required
        value={time}
        onChange={(e) => setTime(e.target.value)}
      >
        <option value="">
          Select Time
        </option>

        {availableTimes.map((t) => (
          <option
            key={t}
            value={t}
          >
            {t}
          </option>
        ))}
      </select>

      <label htmlFor="guests">
        Number of Guests
      </label>

      <input
        type="number"
        id="guests"
        required
        min="1"
        max="10"
        value={guests}
        onChange={(e) => setGuests(e.target.value)}
      />

      <label htmlFor="occasion">
        Occasion
      </label>

      <select
        id="occasion"
        required
        value={occasion}
        onChange={(e) => setOccasion(e.target.value)}
      >
        <option value="Birthday">
          Birthday
        </option>

        <option value="Anniversary">
          Anniversary
        </option>
      </select>      

      <button type="submit" disabled={!isFormValid} aria-label="Submit reservation">
        Make Your Reservation
      </button>
    </form>
  );
}

export default BookingForm;