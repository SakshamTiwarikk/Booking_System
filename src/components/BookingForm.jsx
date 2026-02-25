import { useState } from 'react';
import { ROOMS } from '../utils/bookingUtils';

export default function BookingForm({ onSubmit, error }) {
    const [room, setRoom] = useState('');
    const [date, setDate] = useState('');
    const [startTime, setStartTime] = useState('');
    const [endTime, setEndTime] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        const success = onSubmit({ room, date, startTime, endTime });
        if (success) {
            setRoom('');
            setDate('');
            setStartTime('');
            setEndTime('');
        }
    };

    // Get today's date as minimum for the date picker
    const today = new Date().toISOString().split('T')[0];

    return (
        <form className="booking-form" onSubmit={handleSubmit}>
            <h2 className="form-title">
                <span className="form-title-icon">📅</span>
                New Booking
            </h2>

            {error && (
                <div className="error-banner" role="alert">
                    <span className="error-icon">⚠️</span>
                    <span>{error}</span>
                </div>
            )}

            <div className="form-group">
                <label htmlFor="room-select">Room</label>
                <select
                    id="room-select"
                    value={room}
                    onChange={(e) => setRoom(e.target.value)}
                    className="form-control"
                >
                    <option value="">— Select a room —</option>
                    {ROOMS.map((r) => (
                        <option key={r.id} value={r.id}>
                            {r.name}
                        </option>
                    ))}
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="date-input">Date</label>
                <input
                    id="date-input"
                    type="date"
                    value={date}
                    min={today}
                    onChange={(e) => setDate(e.target.value)}
                    className="form-control"
                />
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="start-time">Start Time</label>
                    <input
                        id="start-time"
                        type="time"
                        value={startTime}
                        onChange={(e) => setStartTime(e.target.value)}
                        className="form-control"
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="end-time">End Time</label>
                    <input
                        id="end-time"
                        type="time"
                        value={endTime}
                        onChange={(e) => setEndTime(e.target.value)}
                        className="form-control"
                    />
                </div>
            </div>

            <button type="submit" className="btn-book">
                Book Room
            </button>
        </form>
    );
}
