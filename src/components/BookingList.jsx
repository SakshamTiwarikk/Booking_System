import BookingCard from './BookingCard';

export default function BookingList({ bookings, latestId, searchQuery, filterRoom }) {
    // Filter by room
    let filtered = filterRoom
        ? bookings.filter((b) => b.room === filterRoom)
        : bookings;

    // Search by room name or date
    if (searchQuery) {
        const q = searchQuery.toLowerCase();
        filtered = filtered.filter(
            (b) =>
                b.room.toLowerCase().includes(q) ||
                b.date.includes(q) ||
                b.startTime.includes(q) ||
                b.endTime.includes(q)
        );
    }

    if (filtered.length === 0) {
        return (
            <div className="booking-list-empty">
                <span className="empty-icon">📭</span>
                <p>{bookings.length === 0 ? 'No bookings yet. Create one!' : 'No bookings match your filters.'}</p>
            </div>
        );
    }

    return (
        <div className="booking-list">
            {filtered.map((b) => (
                <BookingCard key={b.id} booking={b} isNew={b.id === latestId} />
            ))}
        </div>
    );
}
