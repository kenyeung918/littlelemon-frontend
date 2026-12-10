import "./App.css";

import Header from "./components/Header";
import Main from "./components/Main";
import Footer from "./components/Footer"
import { useReducer} from "react";

const initializeTimes = () => {
  return [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
  ];
};

function updateTimes(state, action) {
  return state;
}

function App() {
  const [availableTimes, dispatch] = 
  useReducer(
    updateTimes,
    [],
    initializeTimes
  );

  <BookingPage
    availableTimes = {availableTimes}
  />

  return (
    <>
      <Header />
      <Main />        
      <Footer />
    </>
  );
}

export default App;