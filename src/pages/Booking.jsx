import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
function Booking() {
  const location = useLocation();
  const navigate = useNavigate();
  const service = location.state?.service || "Service";
  const [selectedTech, setSelectedTech] = useState(null);
  const [isBooked, setIsBooked] = useState(false);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [address, setAddress] = useState("");
  const [search, setSearch] = useState(""); // Added search state
  const technicians = [
    { name: "Ravi", rating: 4.5, experience: "3 yrs", price: 200, img: "https://ui-avatars.com/api/?name=Ravi&background=6c63ff&color=fff" },
    { name: "Suresh", rating: 4.2, experience: "2 yrs", price: 150, img: "https://ui-avatars.com/api/?name=Suresh&background=6c63ff&color=fff" },
    { name: "Mahesh", rating: 4.8, experience: "5 yrs", price: 300, img: "https://ui-avatars.com/api/?name=Mahesh&background=6c63ff&color=fff" },
    { name: "Arjun", rating: 4.6, experience: "4 yrs", price: 250, img: "https://ui-avatars.com/api/?name=Arjun&background=6c63ff&color=fff" },
    { name: "Kiran", rating: 4.3, experience: "3 yrs", price: 180, img: "https://ui-avatars.com/api/?name=Kiran&background=6c63ff&color=fff" },
    { name: "Vikram", rating: 4.7, experience: "6 yrs", price: 350, img: "https://ui-avatars.com/api/?name=Vikram&background=6c63ff&color=fff" }
  ];
  // Filter technicians based on search
  const filteredTechs = technicians.filter((tech) =>
    tech.name.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <div className="booking-page">

      {/*  FORM */}
      <div className="booking-form">
        <h2>Book {service}</h2>
        <label>Select Date</label>
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
        />

        <label>Select Time</label>
        <input
          type="time"
          value={selectedTime}
          onChange={(e) => setSelectedTime(e.target.value)}
        />

        <label>Service Address</label>
        <textarea
          placeholder="Enter your full address..."
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />
      

      {/*  TECHNICIANS */}
      <label>Select Technician</label>

      {/*  Search Input */}
      <input
        type="text"
        placeholder="Search Technician..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        
      />
      </div>

      <div className="tech-grid">
        {filteredTechs.length > 0 ? (
          filteredTechs.map((tech, index) => (
            <div
              key={index}
              className={`tech-card ${selectedTech === tech.name ? "active" : ""}`}
              onClick={() => setSelectedTech(tech.name)}
            >
              <img src={tech.img} alt={tech.name} />
              <h4>{tech.name}</h4>
              <p>⭐ {tech.rating}</p>
              <p>{tech.experience}</p>
              <p>₹{tech.price}</p>
            </div>
          ))
        ) : (
          <p>No technicians found</p>
        )}
      </div>

      {selectedTech && (
        <p className="selected-tech">Selected: {selectedTech}</p>
      )}

      {/*  BUTTON */}
      <button
        className="btn-glass"
        onClick={() => {
          if (!selectedTech) return alert("Select technician");
          if (!selectedDate) return alert("Select date");
          if (!selectedTime) return alert("Select time");
          if (!address) return alert("Enter address");

          setIsBooked(true);
        }}
      >
        Confirm Booking
      </button>

      {/*  CONFIRMATION */}
      {isBooked && (
        <div className="confirmation-card">

          <h2>Booking Confirmed ✅</h2>

          <div className="confirm-details">
            <p><strong>Service:</strong> {service}</p>
            <p><strong>Technician:</strong> {selectedTech}</p>
            <p><strong>Date:</strong> {selectedDate}</p>
            <p><strong>Time:</strong> {selectedTime}</p>
          </div>
          <button
            className="btn-glass"
            onClick={() => navigate("/dashboard", {
              state: {
                name: "User",
                isNew: false,
                service,
                technician: selectedTech,
                date: selectedDate,
                time: selectedTime,
                address
              }
            })}
          >
            Go to Dashboard
          </button>

        </div>
      )}

    </div>
  );
}
export default Booking;