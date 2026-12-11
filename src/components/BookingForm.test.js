import {render, screen } from "@testing-library/react";
import BookingForm from "./BookingForm";

jest.mock("react-router-dom", () => ({
  useNavigate: () => jest.fn(),
}));

test("renders guests input", ()=>{
    render(
        <BookingForm availableTimes={["17:00"]}
        dispath = {() => {}}
        />
  );
      const guestsInput = screen.getByLabelText(/number of guests/i);
      expect(guestsInput).toBeInTheDocument();
});

test("date input is required", () =>{
    render(<BookingForm availableTimes={["17:00"]} dispatch={() => {}} />);
    const dateInput = screen.getByLabelText(/choose date/i);
    expect(dateInput.required).toBe(true);
});

test("guest minimum is 1", () => {
    render(<BookingForm availableTimes={["17:00"]} dispatch={() => {}} />);
    const guestsInput = screen.getByLabelText(/number of guests/i);
    expect(guestsInput.min).toBe("1");
});

test("guest maximun is 10", () => {
    render(<BookingForm availableTimes={["17:00"]} dispatch={() => {}} />);
    const guestsInput = screen.getByLabelText(/number of guests/i);
    expect(guestsInput.max).toBe("10");
});