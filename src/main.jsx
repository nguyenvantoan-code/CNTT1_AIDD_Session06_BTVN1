import {useEffect, useState} from 'react';
import {createRoot} from 'react-dom/client';
import BookingForm from './BookingForm.jsx';
import './styles.css';

function formatDate(yyyyMmDd) {
  if (!yyyyMmDd) return '';
  const [y, m, d] = yyyyMmDd.split('-');
  return `${d}/${m}/${y}`;
}

function RoomsScreen({onBookRoom}) {
  const [date, setDate] = useState('2026-12-14');
  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    fetch(`/api/rooms?date=${encodeURIComponent(date)}`)
      .then((res) => res.json())
      .then(setRooms);
  }, [date]);

  return (
    <section className="page">
      <h2>Phòng họp</h2>
      <div className="date-filter">
        <label className="date-pill">
          <span>Ngày: {formatDate(date)}</span>
          <input
            type="date"
            className="date-input-hidden"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            aria-label="Chọn ngày xem phòng"
          />
        </label>
      </div>
      <div className="card-grid">
        {rooms.map((room) => (
          <article key={room.id} className="card">
            <h3>{room.name}</h3>
            <p className="card-meta">Sức chứa: {room.capacity} người</p>
            <div className="card-slots">
              {room.bookedSlots.length === 0 ? (
                <p>Còn trống cả ngày</p>
              ) : (
                room.bookedSlots.map((slot, idx) => (
                  <p key={idx}>
                    {slot.startTime}–{slot.endTime} đã đặt
                  </p>
                ))
              )}
            </div>
            <button className="btn-primary" onClick={() => onBookRoom(room.id, date)}>
              Đặt phòng này
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

function MyBookingsScreen() {
  const [bookings, setBookings] = useState([]);
  const [confirmingBooking, setConfirmingBooking] = useState(null);
  const [notice, setNotice] = useState('');

  const loadBookings = () => {
    fetch('/api/bookings?owner=Nam')
      .then((res) => res.json())
      .then(setBookings);
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const handleConfirmCancel = async () => {
    if (!confirmingBooking) return;
    const res = await fetch(`/api/bookings/${confirmingBooking.id}/cancel`, {method: 'PATCH'});
    if (res.ok) {
      setNotice(`Đã hủy lịch "${confirmingBooking.title}".`);
      setConfirmingBooking(null);
      loadBookings();
    } else {
      setNotice('Không thể hủy lịch, vui lòng thử lại.');
    }
  };

  return (
    <section className="page">
      <h2>Lịch của tôi</h2>
      {notice && <p className="notice">{notice}</p>}
      <div className="card-grid">
        {bookings.map((b) => (
          <article key={b.id} className="card">
            <h3>{b.title}</h3>
            <p className="card-meta">{b.roomName}</p>
            <p className="card-meta">
              {formatDate(b.date)} · {b.start_time}–{b.end_time}
            </p>
            <div className="card-status-row">
              <span className={b.status === 'Đã hủy' ? 'badge badge-cancelled' : 'badge badge-booked'}>{b.status}</span>
            </div>
            {b.status === 'Đã đặt' && (
              <button className="btn-outline-danger" onClick={() => setConfirmingBooking(b)}>
                Hủy lịch
              </button>
            )}
          </article>
        ))}
      </div>

      {confirmingBooking && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal">
            <h3>Xác nhận hủy lịch</h3>
            <p>
              Bạn có chắc chắn muốn hủy lịch <strong>{confirmingBooking.title}</strong> ({formatDate(confirmingBooking.date)} ·{' '}
              {confirmingBooking.start_time}–{confirmingBooking.end_time}) không?
            </p>
            <div className="modal-actions">
              <button className="btn-secondary" onClick={() => setConfirmingBooking(null)}>
                Quay lại
              </button>
              <button className="btn-primary" onClick={handleConfirmCancel}>
                Xác nhận hủy
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function App() {
  const [tab, setTab] = useState('rooms');
  const [preselect, setPreselect] = useState({roomId: '1', date: '2026-12-16'});

  const handleBookRoom = (roomId, date) => {
    setPreselect({roomId: String(roomId), date});
    setTab('book');
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <span className="brand">Đặt phòng họp</span>
          <nav className="nav">
            <button className={tab === 'book' ? 'nav-item active' : 'nav-item'} onClick={() => setTab('book')}>
              Đặt phòng
            </button>
            <button className={tab === 'rooms' ? 'nav-item active' : 'nav-item'} onClick={() => setTab('rooms')}>
              Phòng họp
            </button>
            <button className={tab === 'my' ? 'nav-item active' : 'nav-item'} onClick={() => setTab('my')}>
              Lịch của tôi
            </button>
          </nav>
        </div>
      </header>
      <main className="main-content">
        {tab === 'book' && <BookingForm initialRoomId={preselect.roomId} initialDate={preselect.date} />}
        {tab === 'rooms' && <RoomsScreen onBookRoom={handleBookRoom} />}
        {tab === 'my' && <MyBookingsScreen />}
      </main>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
