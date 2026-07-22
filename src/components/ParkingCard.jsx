import "./ParkingCard.css";
import Button from "./Button";

function ParkingCard({ slotNumber, status }) {
  return (
    <div className="parking-card">
      <h3>Parking Slot {slotNumber}</h3>

      <p>Status: {status}</p>

      <Button text="Book Now" />
    </div>
  );
}

export default ParkingCard;