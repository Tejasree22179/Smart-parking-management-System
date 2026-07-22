import "./MyBookings.css";

function MyBookings() {
  const bookings = [
    {
      id: "BK2026001",
      slot: "A1",
      vehicle: "Car",
      date: "22-07-2026",
      time: "10:00 AM",
      amount: "₹100",
      status: "Confirmed",
    },
    {
      id: "BK2026002",
      slot: "B2",
      vehicle: "Bike",
      date: "24-07-2026",
      time: "02:30 PM",
      amount: "₹50",
      status: "Completed",
    },
    {
      id: "BK2026003",
      slot: "C3",
      vehicle: "EV",
      date: "26-07-2026",
      time: "11:30 AM",
      amount: "₹150",
      status: "Cancelled",
    },
  ];

  return (
    <div className="mybookings-container">
      <h1>My Bookings</h1>

      <table className="booking-table">
        <thead>
          <tr>
            <th>Booking ID</th>
            <th>Slot</th>
            <th>Vehicle</th>
            <th>Date</th>
            <th>Time</th>
            <th>Amount</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {bookings.map((booking) => (
            <tr key={booking.id}>
              <td>{booking.id}</td>
              <td>{booking.slot}</td>
              <td>{booking.vehicle}</td>
              <td>{booking.date}</td>
              <td>{booking.time}</td>
              <td>{booking.amount}</td>
              <td>
                <span
                  className={
                    booking.status === "Confirmed"
                      ? "confirmed"
                      : booking.status === "Completed"
                      ? "completed"
                      : "cancelled"
                  }
                >
                  {booking.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default MyBookings;