import "./Reports.css";

function Reports() {
  return (
    <div className="reports-container">

      <h1>Reports Dashboard</h1>

      <div className="report-cards">

        <div className="report-card">
          <h2>Total Users</h2>
          <p>250</p>
        </div>

        <div className="report-card">
          <h2>Total Bookings</h2>
          <p>1,250</p>
        </div>

        <div className="report-card">
          <h2>Available Slots</h2>
          <p>45</p>
        </div>

        <div className="report-card">
          <h2>Occupied Slots</h2>
          <p>75</p>
        </div>

        <div className="report-card">
          <h2>Total Revenue</h2>
          <p>₹1,25,000</p>
        </div>

        <div className="report-card">
          <h2>Today's Bookings</h2>
          <p>38</p>
        </div>

      </div>

      <div className="recent-bookings">

        <h2>Recent Bookings</h2>

        <table>

          <thead>
            <tr>
              <th>Booking ID</th>
              <th>User</th>
              <th>Slot</th>
              <th>Date</th>
              <th>Amount</th>
            </tr>
          </thead>

          <tbody>

            <tr>
              <td>BK001</td>
              <td>Rahul Kumar</td>
              <td>A1</td>
              <td>22-07-2026</td>
              <td>₹100</td>
            </tr>

            <tr>
              <td>BK002</td>
              <td>Priya Sharma</td>
              <td>B2</td>
              <td>23-07-2026</td>
              <td>₹150</td>
            </tr>

            <tr>
              <td>BK003</td>
              <td>Arjun Reddy</td>
              <td>C1</td>
              <td>24-07-2026</td>
              <td>₹200</td>
            </tr>

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Reports;