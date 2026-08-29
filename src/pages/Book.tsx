import BookingForm from "../components/BookingForm";

function Book() {
  return <BookingForm onBack={() => {
    window.location.href = "/";
  }} />;
}

export default Book;