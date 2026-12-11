import './Reservation.css';

function Reservation() {
  return (
    <section className="reservation-section" id="reservation">

      <div className="reservation-heading">
        <p>BOOK YOUR EXPERIENCE</p>
        <h2>Reserve Your <span>Table</span></h2>
        <p>Join us for an unforgettable dining experience.</p>
      </div>

      <form
  className="reservation-form"
  onSubmit={(e) => {
    e.preventDefault();
    alert("Thank you! Your reservation request has been received.");
  }}
>

        <div className="form-group">
          <label>Your Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            required
          />
        </div>

        <div className="form-group">
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            required
          />
        </div>

        <div className="form-group">
          <label>Phone Number</label>
          <input
            type="tel"
            placeholder="Enter your phone number"
            required
          />
        </div>

        <div className="form-group">
          <label>Booking Date</label>
          <input type="date" required />
        </div>

        <div className="form-group">
          <label>Booking Time</label>
          <input type="time" required />
        </div>

        <div className="form-group">
          <label>Number of Guests</label>
          <select required defaultValue="">
            <option value="" disabled>Select guests</option>
            <option value="1">1 Person</option>
            <option value="2">2 People</option>
            <option value="3">3 People</option>
            <option value="4">4 People</option>
            <option value="5">5 People</option>
            <option value="6">6 People</option>
          </select>
        </div>

        <button type="submit" className="reservation-btn">
          Confirm Reservation
        </button>

      </form>

    </section>
  );
}

export default Reservation;