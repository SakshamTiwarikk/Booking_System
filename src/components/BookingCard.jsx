import { ROOMS, formatTime, formatDate } from '../utils/bookingUtils';

export default function BookingCard({ booking, isNew }) {
    const room = ROOMS.find((r) => r.id === booking.room);
    const roomName = room?.name ?? booking.room;
    const roomColor = room?.color ?? '#888';

    return (
        <div className={`booking-card${isNew ? ' booking-card--new' : ''}`}>
            <div className="booking-card__badge" style={{ background: roomColor }}>
                {roomName.charAt(0)}
            </div>
            <div className="booking-card__body">
                <div className="booking-card__room">{roomName}</div>
                <div className="booking-card__date">{formatDate(booking.date)}</div>
                <div className="booking-card__time">
                    {formatTime(booking.startTime)} — {formatTime(booking.endTime)}
                </div>
            </div>
            {isNew && <span className="booking-card__new-tag">NEW</span>}
        </div>
    );
}
