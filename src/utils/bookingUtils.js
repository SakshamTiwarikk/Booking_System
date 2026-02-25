/**
 * Booking utility functions — overlap detection & validation
 */

/** The 3 predefined meeting rooms */
export const ROOMS = [
    { id: 'boardroom', name: 'Boardroom', color: '#6C63FF' },
    { id: 'huddle', name: 'Huddle Space', color: '#00C9A7' },
    { id: 'summit', name: 'Summit Hall', color: '#FF6B6B' },
];

/**
 * Validate a booking object.
 * Returns an error string or null if valid.
 */
export function validateBooking({ room, date, startTime, endTime }) {
    if (!room) return 'Please select a room.';
    if (!date) return 'Please select a date.';
    if (!startTime) return 'Please select a start time.';
    if (!endTime) return 'Please select an end time.';
    if (startTime >= endTime)
        return 'Start time must be earlier than end time.';
    return null;
}

/**
 * Check whether a new booking overlaps with any existing booking.
 *
 * Overlap rule (for the SAME room on the SAME date):
 *   A.startTime < B.endTime  AND  B.startTime < A.endTime
 *
 * This single condition catches every possible overlap case:
 *   • Partial overlap from the left
 *   • Partial overlap from the right
 *   • One interval fully contains the other
 *   • Identical intervals
 *
 * @returns {object|null} The conflicting booking, or null if no overlap.
 */
export function findOverlap(newBooking, existingBookings) {
    return (
        existingBookings.find(
            (b) =>
                b.room === newBooking.room &&
                b.date === newBooking.date &&
                newBooking.startTime < b.endTime &&
                b.startTime < newBooking.endTime
        ) || null
    );
}

/**
 * Format a time string "HH:MM" → "h:mm AM/PM"
 */
export function formatTime(t) {
    const [h, m] = t.split(':').map(Number);
    const suffix = h >= 12 ? 'PM' : 'AM';
    const hour12 = h % 12 || 12;
    return `${hour12}:${m.toString().padStart(2, '0')} ${suffix}`;
}

/**
 * Format a date string "YYYY-MM-DD" → "Mon DD, YYYY"
 */
export function formatDate(d) {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const [y, m, day] = d.split('-');
    return `${months[parseInt(m, 10) - 1]} ${parseInt(day, 10)}, ${y}`;
}

/** Generate a simple unique ID */
let _id = 0;
export const uid = () => `bk_${++_id}_${Date.now()}`;
