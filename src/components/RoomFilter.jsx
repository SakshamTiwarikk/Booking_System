import { ROOMS } from '../utils/bookingUtils';

export default function RoomFilter({ value, onChange }) {
    return (
        <div className="room-filter">
            <button
                className={`filter-chip${!value ? ' filter-chip--active' : ''}`}
                onClick={() => onChange('')}
            >
                All Rooms
            </button>
            {ROOMS.map((r) => (
                <button
                    key={r.id}
                    className={`filter-chip${value === r.id ? ' filter-chip--active' : ''}`}
                    style={value === r.id ? { background: r.color, borderColor: r.color } : {}}
                    onClick={() => onChange(r.id)}
                >
                    {r.name}
                </button>
            ))}
        </div>
    );
}
