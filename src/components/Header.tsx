import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="header">

      <Link
        to="/"
        className="logo"
      >
        Service Booking
      </Link>

      <nav>

        <Link to="/">
          Home
        </Link>

        <Link to="/services">
          Services
        </Link>

        <Link to="/book">
          Book
        </Link>

        <Link to="/bookings">
          My Bookings
        </Link>

        <Link to="/profile">
          Profile
        </Link>

      </nav>

    </header>
  );
}

export default Header;