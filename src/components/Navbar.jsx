import { Link } from "react-router-dom";
function Navbar() {
  return (
    <div style={{
  display: "flex",
  justifyContent: "space-between",
  padding: "15px 30px",
  background: "#6c63ff",
  color: "white",
  borderRadius: "8px"
}}>
      <h2>EasyFix</h2>

      <div style={{display:"flex",gap:"20px"}}>
  <Link to="/" style={{ color:"white", textDecoration:"none"}}>Home</Link>
  <Link to="/services" style={{ color:"white", textDecoration:"none"}}>Services</Link>
  <Link to="/dashboard" style={{ color:"white", textDecoration:"none"}}>
  Dashboard</Link>
  <Link to="/login" style={{color:"white", textDecoration:"none"}}>Login</Link>
  
</div>
</div>
  );
}

export default Navbar;