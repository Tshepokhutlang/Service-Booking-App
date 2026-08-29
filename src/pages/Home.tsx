import Hero from "../components/Hero";
import ServiceCard from "../components/ServiceCard";

function Home() {
  return (
    <>
      <Hero onBookNow={() => {
        window.location.href = "/book";
      }} />

      <section className="services">
        <h2>Our Services</h2>

        <div className="service-list">
          <ServiceCard
            title="🚗 Car Detailing"
            description="Professional vehicle cleaning and detailing."
          />

          <ServiceCard
            title="🧹 Cleaning"
            description="Reliable home and office cleaning services."
          />

          <ServiceCard
            title="🔧 Maintenance"
            description="Book professional maintenance services."
          />
        </div>
      </section>
    </>
  );
}

export default Home;