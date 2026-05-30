import React, { useContext, useState } from "react";
import { DoctorContext } from "./DoctorContext";
import { FaTrash, FaPlus, FaClock } from "react-icons/fa";

const SlotManagement = () => {
  const { slots, addSlot, removeSlot } = useContext(DoctorContext);
  const [newTime, setNewTime] = useState("");

  const handleAddSlot = (e) => {
    e.preventDefault();
    if (newTime) {
      // Basic formatting, assumes input type="time" HH:mm
      const [hours, minutes] = newTime.split(':');
      let h = parseInt(hours, 10);
      const ampm = h >= 12 ? 'PM' : 'AM';
      h = h % 12;
      h = h ? h : 12; 
      const formattedTime = `${h.toString().padStart(2, '0')}:${minutes} ${ampm}`;
      
      // check duplicate
      if(slots.find(s => s.time === formattedTime)) {
        alert("Slot already exists!");
        return;
      }
      addSlot(formattedTime);
      setNewTime("");
    }
  };

  const availableCount = slots.filter(s => !s.booked).length;

  return (
    <div className="dashboard-page">
      <div className="queue-header-actions">
        <h2 style={{ fontSize: "1.5rem", margin: 0, color: "var(--secondary)" }}>Slot Management</h2>
        <span className="status-badge badge-completed">{availableCount} Slots Available</span>
      </div>

      <div className="slot-section">
        <h3 style={{ margin: "0 0 1rem 0", color: "var(--secondary)" }}>Current Slots</h3>
        
        {slots.length === 0 ? (
          <p style={{ color: "var(--text-muted)" }}>No slots configured.</p>
        ) : (
          <div className="slot-grid">
            {slots.map(slot => (
              <div key={slot.id} className={`slot-card ${slot.booked ? 'booked' : 'available'}`}>
                <h4><FaClock style={{ fontSize: '0.9rem', marginRight: '5px'}}/> {slot.time}</h4>
                <span className={`slot-badge ${slot.booked ? 'booked' : 'available'}`}>
                  {slot.booked ? 'Booked' : 'Available'}
                </span>
                
                {!slot.booked && (
                  <button className="slot-delete" onClick={() => removeSlot(slot.id)} title="Delete Slot">
                    <FaTrash />
                  </button>
                )}
              </div>
            ))}
          </div>
        )}

        <form className="add-slot-form" onSubmit={handleAddSlot}>
          <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
            <label style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--secondary)', marginBottom: '0.5rem' }}>
              Add New Slot
            </label>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <input 
                type="time" 
                className="form-input" 
                value={newTime}
                onChange={(e) => setNewTime(e.target.value)}
                required
              />
              <button type="submit" className="btn btn-primary">
                <FaPlus /> Add Slot
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SlotManagement;
