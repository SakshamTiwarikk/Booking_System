import { useState, useCallback } from 'react';
import BookingForm from './components/BookingForm';
import BookingList from './components/BookingList';
import SearchBar from './components/SearchBar';
import RoomFilter from './components/RoomFilter';
import { validateBooking, findOverlap, uid, ROOMS, formatTime } from './utils/bookingUtils';

export default function App() {
    const [bookings, setBookings] = useState([]);
    const [error, setError] = useState('');
    const [latestId, setLatestId] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [filterRoom, setFilterRoom] = useState('');

    const handleBooking = useCallback(
        (data) => {
            // 1 — Field / time-range validation
            const validationError = validateBooking(data);
            if (validationError) {
                setError(validationError);
                return false;
            }

            // 2 — Overlap detection
            const conflict = findOverlap(data, bookings);
            if (conflict) {
                const room = ROOMS.find((r) => r.id === conflict.room);
                setError(
                    `Overlap! "${room?.name ?? conflict.room}" is already booked on ${conflict.date} from ${formatTime(conflict.startTime)} to ${formatTime(conflict.endTime)}.`
                );
                return false;
            }

            // 3 — All good — add the booking
            const newBooking = { ...data, id: uid() };
            setBookings((prev) => [newBooking, ...prev]);
            setLatestId(newBooking.id);
            setError('');
            return true;
        },
        [bookings]
    );

    return (
        <div className="app">
            {/* ——— Header ——— */}
            <header className="app-header">
                <div className="header-content">
                    <h1 className="app-title">
                        <span className="title-icon">🏢</span>
                        RoomBook
                    </h1>
                    <p className="app-subtitle">Smart Meeting Room Reservations</p>
                </div>
            </header>

            {/* ——— Main layout ——— */}
            <main className="app-main">
                {/* Sidebar — form */}
                <aside className="sidebar">
                    <BookingForm onSubmit={handleBooking} error={error} />
                </aside>

                {/* Content — bookings list */}
                <section className="content">
                    <div className="content-header">
                        <h2 className="content-title">Upcoming Bookings</h2>
                        <span className="badge">{bookings.length}</span>
                    </div>

                    <SearchBar value={searchQuery} onChange={setSearchQuery} />
                    <RoomFilter value={filterRoom} onChange={setFilterRoom} />

                    <BookingList
                        bookings={bookings}
                        latestId={latestId}
                        searchQuery={searchQuery}
                        filterRoom={filterRoom}
                    />
                </section>
            </main>
        </div>
    );
}
