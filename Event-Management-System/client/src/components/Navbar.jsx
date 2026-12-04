import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

function Navbar() {
    const { user, logout } = useContext(AuthContext);

    return (
        <nav>
            <h2>
                <Link to="/">EventHub</Link>
            </h2>

            <div>
                <Link to="/">Home</Link>
                <Link to="/events">Events</Link>

                {user ? (
                    <>
                        <Link to="/my-bookings">My Bookings</Link>

                        {user.role === 'organizer' && (
                            <Link to="/organizer-dashboard">
                                Dashboard
                            </Link>
                        )}

                        <button onClick={logout}>Logout</button>
                    </>
                ) : (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/signup">Signup</Link>
                    </>
                )}
            </div>
        </nav>
    );
}

export default Navbar;