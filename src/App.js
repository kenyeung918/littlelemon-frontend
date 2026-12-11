import "./App.css";

import Header from "./components/Header";
import Main from "./components/Main";
import Footer from "./components/Footer";

import { useReducer } from "react";
import { fetchAPI } from "./api";

import {BrowserRouter, Routes, Route} from "react-router-dom"
import ConfirmedBooking from "./components/Confirmed Booking";

function initializeTimes() {
  return fetchAPI(new Date());
}

function updateTimes(state, date) {
  return fetchAPI(date);
}

function App() {
  const [availableTimes, dispatch] =
    useReducer(
      updateTimes,
      [],
      initializeTimes
    );

  return (  
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Main availableTimes={availableTimes} dispatch={dispatch} />} />
        <Route path="/confirmed" element={<ConfirmedBooking />} />
      </Routes>

      <Footer />

      </BrowserRouter>      
  );
}

export default App;