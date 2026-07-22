import { useState } from "react";
import "./ManageSlots.css";

function ManageSlots() {
  const [slots, setSlots] = useState([
    { id: 1, slot: "A1", type: "Car", status: "Available" },
    { id: 2, slot: "A2", type: "Car", status: "Occupied" },
    { id: 3, slot: "B1", type: "Bike", status: "Available" },
    { id: 4, slot: "B2", type: "EV", status: "Maintenance" },
  ]);

  const [newSlot, setNewSlot] = useState({
    slot: "",
    type: "Car",
    status: "Available",
  });

  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  const handleChange = (e) => {
    setNewSlot({
      ...newSlot,
      [e.target.name]: e.target.value,
    });
  };

  const addSlot = () => {
    if (newSlot.slot.trim() === "") {
      alert("Please enter Slot Number");
      return;
    }

    const slotExists = slots.some(
      (item) =>
        item.slot.toLowerCase() === newSlot.slot.toLowerCase()
    );

    if (slotExists) {
      alert("Slot already exists.");
      return;
    }

    setSlots([
      ...slots,
      {
        id: Date.now(),
        ...newSlot,
      },
    ]);

    setNewSlot({
      slot: "",
      type: "Car",
      status: "Available",
    });

    alert("Slot Added Successfully");
  };

  const deleteSlot = (id) => {
    if (window.confirm("Delete this slot?")) {
      setSlots(slots.filter((item) => item.id !== id));
    }
  };

  const editSlot = (id) => {
    setEditingId(id);
  };

  const saveSlot = () => {
    setEditingId(null);
    alert("Changes Saved Successfully");
  };

  const updateSlot = (id, field, value) => {
    setSlots(
      slots.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const filteredSlots = slots.filter((item) =>
    item.slot.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="manage-container">

      <h1>Manage Parking Slots</h1>

      <div className="top-section">

        <input
          type="text"
          placeholder="Search Slot..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>

      <div className="add-slot">

        <input
          type="text"
          name="slot"
          placeholder="Slot Number"
          value={newSlot.slot}
          onChange={handleChange}
        />

        <select
          name="type"
          value={newSlot.type}
          onChange={handleChange}
        >
          <option>Car</option>
          <option>Bike</option>
          <option>EV</option>
        </select>

        <select
          name="status"
          value={newSlot.status}
          onChange={handleChange}
        >
          <option>Available</option>
          <option>Occupied</option>
          <option>Maintenance</option>
        </select>

        <button className="add-btn" onClick={addSlot}>
          Add Slot
        </button>

      </div>

      <table>

        <thead>

          <tr>
            <th>Slot</th>
            <th>Vehicle Type</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>

        </thead>

        <tbody>

          {filteredSlots.map((item) => (

            <tr key={item.id}>

              <td>

                {editingId === item.id ? (

                  <input
                    value={item.slot}
                    onChange={(e) =>
                      updateSlot(item.id, "slot", e.target.value)
                    }
                  />

                ) : (
                  item.slot
                )}

              </td>

              <td>

                {editingId === item.id ? (

                  <select
                    value={item.type}
                    onChange={(e) =>
                      updateSlot(item.id, "type", e.target.value)
                    }
                  >
                    <option>Car</option>
                    <option>Bike</option>
                    <option>EV</option>
                  </select>

                ) : (
                  item.type
                )}

              </td>

              <td>

                {editingId === item.id ? (

                  <select
                    value={item.status}
                    onChange={(e) =>
                      updateSlot(item.id, "status", e.target.value)
                    }
                  >
                    <option>Available</option>
                    <option>Occupied</option>
                    <option>Maintenance</option>
                  </select>

                ) : (
                  item.status
                )}

              </td>

              <td>

                {editingId === item.id ? (

                  <button
                    className="save-btn"
                    onClick={saveSlot}
                  >
                    Save
                  </button>

                ) : (

                  <button
                    className="edit-btn"
                    onClick={() => editSlot(item.id)}
                  >
                    Edit
                  </button>

                )}

                <button
                  className="delete-btn"
                  onClick={() => deleteSlot(item.id)}
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default ManageSlots;