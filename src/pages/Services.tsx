import ServiceCard from "../components/ServiceCard";

function Services() {
  return (
    <section className="services page">
      <h2>Our Services</h2>

      <div className="service-list">
        <ServiceCard
          title="🚗 Car Detailing"
          description="Full vehicle cleaning, interior detailing and exterior detailing."
        />

        <ServiceCard
          title="🧹 Cleaning"
          description="Professional home, office and commercial cleaning."
        />

        <ServiceCard
          title="🔧 Maintenance"
          description="Book reliable maintenance and repair services."
        />
      </div>
    </section>
  );
}

export default Services;