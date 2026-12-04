import { Link } from 'react-router-dom';

function Home() {
    return (
        <div className="home">
            <h1>Welcome to EventHub</h1>

            <p>
                Discover amazing events, book your tickets,
                and create unforgettable memories.
            </p>

            <Link to="/events">
                Explore Events
            </Link>

            <Link to="/signup">
                Get Started
            </Link>
        </div>
    );
}

export default Home;