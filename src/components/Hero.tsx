interface HeroProps {
  onBookNow: () => void;
}

function Hero({ onBookNow }: HeroProps) {
  return (
    <section className="hero">
      <h2>Book a Service Easily</h2>

      <p>
        Find professional services and book them at a time
        that works for you.
      </p>

      <button
        className="book-button"
        onClick={onBookNow}
      >
        Book Now
      </button>
    </section>
  );
}

export default Hero;