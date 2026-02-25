// src/components/EventCard.jsx

const EventCard = ({ event, onDelete }) => {
  return (
    <div style={{ border: '1px solid #ddd', padding: '10px', margin: '10px' }}>
      <h3>{event.title}</h3>
      <button onClick={() => onDelete(event.id)}>Remove</button>
    </div>
  );
};

export default EventCard; // Making it available to other files