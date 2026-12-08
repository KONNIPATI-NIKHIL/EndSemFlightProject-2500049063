
import { useState } from "react";
import "./App.css";

function App() {
  const [flights, setFlights] = useState([
    { id: 1, airline: "IndiGo", from: "Hyderabad", to: "Delhi", time: "08:00 AM", price: 5500 },
    { id: 2, airline: "Air India", from: "Vijayawada", to: "Mumbai", time: "11:00 AM", price: 6500 }
  ]);

  const [airline, setAirline] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [time, setTime] = useState("");
  const [price, setPrice] = useState("");

  function addFlight(e) {
    e.preventDefault();
    setFlights([...flights, {
      id: Date.now(), airline, from, to, time, price
    }]);
    setAirline("");
    setFrom("");
    setTo("");
    setTime("");
    setPrice("");
  }

  return (
    <div className="container">
      <h1>✈ Flight Booking System</h1>
      <h2>Available Flights</h2>

      <div className="flight-list">
        {flights.map(flight => (
          <div className="card" key={flight.id}>
            <h2>{flight.airline}</h2>
            <h3>{flight.from} → {flight.to}</h3>
            <p>Departure: {flight.time}</p>
            <h2>₹{flight.price}</h2>
            <button onClick={() => setFlights(flights.filter(f => f.id !== flight.id))}>
              Delete
            </button>
          </div>
        ))}
      </div>

      <h2>Add New Flight</h2>
      <form onSubmit={addFlight}>
        <input placeholder="Airline Name" value={airline} onChange={e => setAirline(e.target.value)} required />
        <input placeholder="From" value={from} onChange={e => setFrom(e.target.value)} required />
        <input placeholder="To" value={to} onChange={e => setTo(e.target.value)} required />
        <input placeholder="Departure Time" value={time} onChange={e => setTime(e.target.value)} required />
        <input type="number" placeholder="Ticket Price" value={price} onChange={e => setPrice(e.target.value)} required />
        <button type="submit">Add Flight</button>
      </form>
    </div>
  );
}

export default App;
