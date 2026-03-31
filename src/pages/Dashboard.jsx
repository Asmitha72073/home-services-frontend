import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

function Dashboard() {
  const navigate = useNavigate();
  const location = useLocation();

  const state = location.state || {};
  const isNew = state.isNew || false;
  const data = state.service ? state : null;
  const name = state.name || "User";

  const [showFeedback, setShowFeedback] = useState(false);
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState("");

  return (
    <div className="dashboard">
      <div className="dashboard-container">

        <h2>
          {isNew ? `Welcome, ${name} 👋` : `Welcome back, ${name} 👋`}
        </h2>

        {/* 🆕 NEW USER */}
        {isNew ? (
          <div className="center-box">
            <p>No bookings yet. Start by booking a service 🚀</p>

            <button
              className="btn-glass"
              onClick={() => navigate("/services")}
            >
              Book Service
            </button>
          </div>

        ) : data ? (

          <div className="booking-card">

            <h3 style={{ marginBottom: "15px" }}>Booking Details</h3>

            <div className="booking-details">

              <span>Service</span>
              <span>{data.service}</span>

              <span>Technician</span>
              <span>{data.technician}</span>

              <span>Date</span>
              <span>{data.date}</span>

              <span>Time</span>
              <span>{data.time}</span>

              <span>Address</span>
              <span>{data.address}</span>

            </div>

            <button
              className="btn-glass"
              onClick={() => setShowFeedback(true)}
            >
              Give Feedback
            </button>

            {showFeedback && (
              <div className="feedback-section">

                <h4>Rate Service</h4>

                <div className="stars">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span
                      key={star}
                      onClick={() => setRating(star)}
                      style={{
                        color: star <= rating ? "#ffc107" : "#ccc"
                      }}
                    >
                      ★
                    </span>
                  ))}
                </div>

                <textarea
                  placeholder="Write feedback..."
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                />

                <button
                  className="btn-glass"
                  onClick={() => alert("Feedback submitted ✅")}
                >
                  Submit Feedback
                </button>

              </div>
            )}
          </div>

        ) : (

          <div className="center-box">
            <p>No bookings yet</p>

            <button
              className="btn-glass"
              onClick={() => navigate("/services")}
            >
              Book Service
            </button>
          </div>

        )}
      </div>
    </div>
  );
}
export default Dashboard;