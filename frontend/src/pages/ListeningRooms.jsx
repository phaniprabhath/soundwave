import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { roomsAPI } from '../services/api';
import TopNav from '../components/TopNav';
import RoomCard from '../components/RoomCard';
import Loading from '../components/Loading';

const ListeningRoomsPage = () => {
  const navigate = useNavigate();
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [name, setName] = useState('');
  const [isPrivate, setIsPrivate] = useState(false);
  const [maxMembers, setMaxMembers] = useState(10);
  const [durationType, setDurationType] = useState('unlimited');
  const [durationPreset, setDurationPreset] = useState('30');
  const [customMinutes, setCustomMinutes] = useState('45');

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await roomsAPI.getAll();
      setRooms(res.data || []);
    } catch {
      setRooms([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
    const t = setInterval(load, 12000);
    return () => clearInterval(t);
  }, [load]);

  const resolveMinutes = () => {
    if (durationType !== 'limited') return null;
    if (durationPreset === 'custom') {
      const n = parseInt(customMinutes, 10);
      return Number.isNaN(n) || n < 1 ? 30 : Math.min(n, 24 * 60);
    }
    return parseInt(durationPreset, 10) || 30;
  };

  const handleCreate = async () => {
    if (!name.trim()) return;
    const minutes = resolveMinutes();
    try {
      const res = await roomsAPI.create({
        name: name.trim(),
        isPrivate,
        maxMembers,
        durationType: durationType === 'limited' ? 'limited' : 'unlimited',
        durationMinutes: minutes,
      });
      setModal(false);
      setName('');
      await load();
      navigate(`/room/${res.data._id}`);
    } catch (e) {
      console.error(e);
      alert('Could not create room');
    }
  };

  const handleJoin = async (room) => {
    try {
      await roomsAPI.join(room._id);
      navigate(`/room/${room._id}`);
    } catch (e) {
      console.error(e);
      alert(e.response?.data?.error || 'Could not join room');
    }
  };

  return (
    <div className="app-page">
      <TopNav />

      <main className="page-pad">
        <div className="rooms-head">
          <div>
            <h1 className="page-title">Rooms</h1>
            <p className="page-lead muted">Listen together with friends in real time.</p>
          </div>
          <button type="button" className="btn-primary" onClick={() => setModal(true)}>
            Create room
          </button>
        </div>

        {loading ? (
          <Loading text="Loading rooms..." />
        ) : rooms.length === 0 ? (
          <p className="muted">No active rooms. Create one to get started.</p>
        ) : (
          <div className="rooms-grid-mod">
            {rooms.map((room) => (
              <RoomCard key={room._id} room={room} onJoin={handleJoin} />
            ))}
          </div>
        )}
      </main>

      {modal && (
        <div className="modal-overlay" role="presentation" onClick={() => setModal(false)}>
          <div className="modal modal-room" onClick={(e) => e.stopPropagation()}>
            <h2>Create listening room</h2>

            <label className="field-label">Room name</label>
            <input
              className="input-dark"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Friday night vibes"
            />

            <label className="field-label">Room type</label>
            <div className="radio-row">
              <label>
                <input
                  type="radio"
                  checked={!isPrivate}
                  onChange={() => setIsPrivate(false)}
                />
                Public
              </label>
              <label>
                <input
                  type="radio"
                  checked={isPrivate}
                  onChange={() => setIsPrivate(true)}
                />
                Private (link invite)
              </label>
            </div>

            <label className="field-label">Max members</label>
            <input
              className="input-dark"
              type="number"
              min={2}
              max={200}
              value={maxMembers}
              onChange={(e) => setMaxMembers(parseInt(e.target.value, 10) || 2)}
            />

            <label className="field-label">Room duration</label>
            <div className="radio-row">
              <label>
                <input
                  type="radio"
                  checked={durationType === 'unlimited'}
                  onChange={() => setDurationType('unlimited')}
                />
                Unlimited (host closes manually)
              </label>
              <label>
                <input
                  type="radio"
                  checked={durationType === 'limited'}
                  onChange={() => setDurationType('limited')}
                />
                Limited time
              </label>
            </div>

            {durationType === 'limited' && (
              <>
                <label className="field-label">Length</label>
                <select
                  className="input-dark"
                  value={durationPreset}
                  onChange={(e) => setDurationPreset(e.target.value)}
                >
                  <option value="30">30 minutes</option>
                  <option value="60">1 hour</option>
                  <option value="120">2 hours</option>
                  <option value="custom">Custom (minutes)</option>
                </select>
                {durationPreset === 'custom' && (
                  <input
                    className="input-dark"
                    type="number"
                    min={1}
                    value={customMinutes}
                    onChange={(e) => setCustomMinutes(e.target.value)}
                  />
                )}
              </>
            )}

            <div className="modal-actions">
              <button type="button" className="btn-ghost" onClick={() => setModal(false)}>
                Cancel
              </button>
              <button type="button" className="btn-primary" onClick={handleCreate}>
                Create
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ListeningRoomsPage;
