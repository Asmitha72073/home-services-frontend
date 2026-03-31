import "./custom.css";
import ServicesPage from "./pages/ServicesPage";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Booking from "./pages/Booking";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Signup from "./pages/Signup";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={
          <>
            <Hero />
            <Services showDesc={false} showFilter={false} showSearch={false} />
          </>
        } />
        <Route path="/services" element={<Services showDesc={true} showFilter={true} showSearch={true} />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;