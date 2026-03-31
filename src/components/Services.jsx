import { useState } from "react";
import ServiceCard from "./ServiceCard";
import { FaBolt, FaTools, FaSnowflake, FaBroom, FaPaintRoller, FaHammer } from "react-icons/fa";
function Services({ showDesc, showFilter, showSearch }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");
  const services = [
    { title: "Electrician", icon: <FaBolt />, desc: "Fix wiring and electrical issues", category: "Home Repair" },
    { title: "Plumber", icon: <FaTools />, desc: "Repair pipes and leaks", category: "Home Repair" },
    { title: "AC Repair", icon: <FaSnowflake />, desc: "AC servicing and installation", category: "Appliance" },
    { title: "Home Cleaning", icon: <FaBroom />, desc: "Complete home cleaning", category: "Cleaning" },
    { title: "Painting", icon: <FaPaintRoller />, desc: "Wall painting services", category: "Home Repair" },
    { title: "Carpentery", icon: <FaHammer />, desc: "Furniture and wood work", category: "Home Repair" }
  ];

  //  Filter logic
  const filteredServices = services.filter(service =>
    (selectedCategory === "All" || service.category === selectedCategory) &&
    service.title.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <div className="services-page">

       // Search 
      {showSearch && (
        <div className="search-box">
          <input
           type="text"
           placeholder="Search Services..."
           value={search}
           onChange={(e)=>setSearch(e.target.value)}
          />
        </div>
      )}

      {/*  Filters */}
      {showFilter && (
        <div className="filter-box">
          {["All", "Home Repair", "Cleaning", "Appliance"].map((cat) => (
            <button
              key={cat}
              className={`btn-glass filter-btn ${selectedCategory === cat ? "active" : ""}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {/*  No results */}
      {filteredServices.length === 0 && (
        <p className="no-results">No services found</p>
      )}

      {/*  Cards */}
      <div className="services">
        {filteredServices.map((service, index) => (
          <ServiceCard
            key={index}
            title={service.title}
            icon={service.icon}
            desc={service.desc}
            showDesc={showDesc}
          />
        ))}
      </div>

    </div>
  );
}

export default Services;