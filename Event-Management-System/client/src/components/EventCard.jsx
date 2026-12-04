import { Link } from 'react-router-dom';

function EventCard({ event }) {
    return (
        <div className="event-card">
            <h3>{event.title}</h3>

            <p>{event.description}</p>
            <p>Category: {event.category}</p>
            <p>Date: {new Date(event.date).toLocaleDateString()}</p>
            <p>Venue: {event.venue}</p>
            <p>Ticket Price: ₹{event.price}</p>
            <p>Available Tickets: {event.availableTickets}</p>

            <Link to={`/events/${event._id}`}>
                View Details
            </Link>
        </div>
    );
}

export default EventCard;