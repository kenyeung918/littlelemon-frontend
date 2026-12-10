import "./App.css";

import Header from "./components/Header";
import Main from "./components/Main";
import Footer from "./components/Footer";

import { useReducer } from "react";
import { fetchAPI } from "./api";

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
    <>
      <Header />
      <Main
        availableTimes={availableTimes}
        dispatch={dispatch}
      />
      <Footer />
    </>
  );
}

export default App;