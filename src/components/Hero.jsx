import { useNavigate } from "react-router-dom";
function Hero() {
  const navigate = useNavigate();
  return (
    <div className="hero">   
      <h1>Book Trusted Home Services</h1>
      <p>Electricians, Plumbers, AC Repair & more</p>

      <button
        className="btn-glass"  
        onClick={() => navigate("/services")}
      >
        Explore our services →
      </button>
    </div>
  );
}

export default Hero;