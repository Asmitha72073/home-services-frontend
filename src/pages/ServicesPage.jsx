import Services from "../components/Services";

function ServicesPage() {
  return (
    <div>
      <h2 style={{ textAlign: "center", marginTop: "20px" }}>
        Our Services
      </h2>

      <Services showDesc={true} showFilter={true} />
    </div>
  );
}

export default ServicesPage;