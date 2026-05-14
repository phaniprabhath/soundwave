import React, { useEffect, useState, useCallback, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Play, Pause, Copy, LogOut, Trash2 } from 'lucide-react';
import { roomsAPI, songsAPI } from '../services/api';
import TopNav from '../components/TopNav';
import { useAuth } from '../context/AuthContext';
import { usePlayer } from '../context/PlayerContext';
import { resolveCoverUrl } from '../utils/media';

export default function RoomDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const {
    currentSong,
    isPlaying,
    currentTime,
    playSong,
    setPlaying,
    seekTo,
  } = usePlayer();

  const [room, setRoom] = useState(null);
  const [error, setError] = useState('');
  const [warnClose, setWarnClose] = useState(false);
  const [songPick, setSongPick] = useState('');
  const [catalog, setCatalog] = useState([]);
  const lastGuestSync = useRef({ songId: null });

  const hostId = room?.hostId?._id || room?.hostId;
  const isHost =
    hostId && user?._id && String(hostId) === String(user._id);

  const fetchRoom = useCallback(async () => {
    try {
      const res = await roomsAPI.getById(id);
      setRoom(res.data);
      setError('');
      return res.data;
    } catch (e) {
      setError(e.response?.data?.error || 'Room not found');
      return null;
    }
  }, [id]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        await roomsAPI.join(id);
      } catch {
        /* may already be member */
      }
      if (!cancelled) await fetchRoom();
    })();
    return () => {
      cancelled = true;
    };
  }, [id, fetchRoom]);

  useEffect(() => {
    const t = setInterval(() => {
      fetchRoom();
    }, 3000);
    return () => clearInterval(t);
  }, [fetchRoom]);

  useEffect(() => {
    (async () => {
      try {
        const res = await songsAPI.getAll({ limit: 200, page: 1 });
        setCatalog(res.data.songs || []);
      } catch {
        setCatalog([]);
      }
    })();
  }, []);

  useEffect(() => {
    if (!room?.expiresAt || !room.isActive) {
      setWarnClose(false);
      return;
    }
    const exp = new Date(room.expiresAt).getTime();
    const tick = () => {
      const left = exp - Date.now();
      setWarnClose(left > 0 && left <= 60 * 1000);
    };
    tick();
    const iv = setInterval(tick, 5000);
    return () => clearInterval(iv);
  }, [room?.expiresAt, room?.isActive]);

  useEffect(() => {
    if (isHost || !room) return;
    if (!room.isActive) {
      setPlaying(false);
      lastGuestSync.current.songId = null;
      return;
    }
    setPlaying(!!room.isPlaying);
    if (!room?.currentSong?._id) {
      lastGuestSync.current.songId = null;
      return;
    }
    const sid = room.currentSong._id;
    if (lastGuestSync.current.songId !== sid) {
      const q =
        room.queue && room.queue.length
          ? room.queue
          : [room.currentSong];
      playSong(room.currentSong, q);
      seekTo(typeof room.currentTime === 'number' ? room.currentTime : 0);
      lastGuestSync.current.songId = sid;
    }
  }, [room, isHost, playSong, seekTo, setPlaying]);

  useEffect(() => {
    if (!isHost || !id) return;
    const iv = setInterval(() => {
      roomsAPI.updatePlayback(id, {
        currentSong: currentSong?._id || null,
        isPlaying,
        currentTime,
      }).catch(() => {});
    }, 3500);
    return () => clearInterval(iv);
  }, [isHost, id, currentSong, isPlaying, currentTime]);

  const copyLink = () => {
    const url = `${window.location.origin}/room/${id}`;
    navigator.clipboard.writeText(url).catch(() => {});
  };

  const leave = async () => {
    try {
      if (!isHost) await roomsAPI.leave(id);
    } catch {
      /* ignore */
    }
    navigate('/rooms');
  };

  const closeRoom = async () => {
    if (!window.confirm('Close this room for everyone?')) return;
    try {
      await roomsAPI.delete(id);
      navigate('/rooms');
    } catch {
      alert('Could not close room');
    }
  };

  const hostSetCurrent = async (song) => {
    if (!isHost) return;
    try {
      const res = await roomsAPI.updatePlayback(id, {
        currentSong: song._id,
        isPlaying: true,
        currentTime: 0,
      });
      setRoom(res.data);
      playSong(song, room.queue?.length ? room.queue : [song]);
    } catch {
      alert('Could not update playback');
    }
  };

  const hostTogglePlay = async () => {
    if (!isHost) return;
    try {
      const next = !isPlaying;
      const res = await roomsAPI.updatePlayback(id, {
        currentSong: currentSong?._id || room?.currentSong?._id || null,
        isPlaying: next,
        currentTime,
      });
      setRoom(res.data);
      setPlaying(!!res.data.isPlaying);
    } catch {
      /* ignore */
    }
  };

  const addQueue = async () => {
    if (!songPick) return;
    try {
      const res = await roomsAPI.addToQueue(id, songPick);
      setRoom(res.data);
      setSongPick('');
    } catch {
      alert('Could not add to queue');
    }
  };

  if (error && !room) {
    return (
      <div className="app-page">
        <TopNav />
        <main className="page-pad">
          <p className="muted">{error}</p>
          <button type="button" className="btn-primary" onClick={() => navigate('/rooms')}>
            Back to rooms
          </button>
        </main>
      </div>
    );
  }

  if (!room) {
    return (
      <div className="app-page">
        <TopNav />
        <main className="page-pad">
          <p className="muted">Loading room…</p>
        </main>
      </div>
    );
  }

  const current = room.currentSong;
  const inactive = room.isActive === false;

  return (
    <div className="app-page">
      <TopNav />

      <main className="page-pad room-detail">
        {warnClose && (
          <div className="banner-warn" role="status">
            Room will close in 1 minute
          </div>
        )}

        <div className="room-detail-head">
          <div>
            <h1 className="page-title">{room.name}</h1>
            <p className="muted">
              {room.isPrivate ? 'Private' : 'Public'} · {room.users?.length || 0}/
              {room.maxMembers} members
              {room.expiresAt && (
                <> · Ends {new Date(room.expiresAt).toLocaleString()}</>
              )}
            </p>
          </div>
          <div className="room-detail-actions">
            <button type="button" className="btn-ghost" onClick={copyLink}>
              <Copy size={18} /> Copy link
            </button>
            <button type="button" className="btn-ghost" onClick={leave}>
              <LogOut size={18} /> Leave
            </button>
            {isHost && (
              <button type="button" className="btn-ghost danger" onClick={closeRoom}>
                <Trash2 size={18} /> Close room
              </button>
            )}
          </div>
        </div>

        {inactive && (
          <p className="banner-closed">This room is closed.</p>
        )}

        <section className="room-now-playing">
          {current ? (
            <>
              <img
                className="room-cover"
                src={resolveCoverUrl(current)}
                alt=""
              />
              <div>
                <h2>{current.title}</h2>
                <p className="muted">{current.artist}</p>
                {isHost && !inactive && (
                  <button type="button" className="btn-primary" onClick={hostTogglePlay}>
                    {isPlaying ? <Pause size={20} /> : <Play size={20} />}
                    {isPlaying ? ' Pause' : ' Play'}
                  </button>
                )}
                {!isHost && !inactive && (
                  <p className="muted small">Playback syncs from the host.</p>
                )}
              </div>
            </>
          ) : (
            <p className="muted">No song playing yet.</p>
          )}
        </section>

        {isHost && !inactive && (
          <section className="room-queue-add">
            <h3 className="section-label">Add to queue</h3>
            <div className="modal-add-row">
              <select
                className="input-dark"
                value={songPick}
                onChange={(e) => setSongPick(e.target.value)}
              >
                <option value="">Choose a song…</option>
                {catalog.map((s) => (
                  <option key={s._id} value={s._id}>
                    {s.title} — {s.artist}
                  </option>
                ))}
              </select>
              <button type="button" className="btn-primary" onClick={addQueue}>
                Add
              </button>
            </div>
          </section>
        )}

        <section className="room-queue">
          <h3 className="section-label">Queue</h3>
          {!room.queue?.length && <p className="muted">Queue is empty.</p>}
          <ul className="queue-list">
            {room.queue?.map((song) => (
              <li key={song._id} className="queue-item">
                <span>
                  {song.title} — {song.artist}
                </span>
                {isHost && !inactive && (
                  <button
                    type="button"
                    className="btn-ghost sm"
                    onClick={() => hostSetCurrent(song)}
                  >
                    Play in room
                  </button>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section className="room-members">
          <h3 className="section-label">Members</h3>
          <ul className="member-chips">
            {room.users?.map((u) => (
              <li key={u._id} className="member-chip">
                {u.name}
                {String(u._id) === String(hostId) && (
                  <span className="host-tag">Host</span>
                )}
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
