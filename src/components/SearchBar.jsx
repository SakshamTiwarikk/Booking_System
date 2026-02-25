export default function SearchBar({ value, onChange }) {
    return (
        <div className="search-bar">
            <span className="search-icon">🔍</span>
            <input
                id="search-input"
                type="text"
                placeholder="Search by room, date, or time…"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="search-input"
            />
            {value && (
                <button
                    className="search-clear"
                    onClick={() => onChange('')}
                    aria-label="Clear search"
                >
                    ✕
                </button>
            )}
        </div>
    );
}
