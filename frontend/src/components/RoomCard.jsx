import React from 'react';

export default function RoomCard({ room, onJoin }) {
  const hostName = room.hostId?.name || 'Host';
  const members = room.users?.length ?? 0;
  const badge = room.isPrivate ? 'Private' : 'Public';
  const active = room.isActive !== false;

  return (
    <article className={`room-card-mod ${!active ? 'inactive' : ''}`}>
      <div className="room-card-head">
        <span className={`room-badge ${room.isPrivate ? 'priv' : 'pub'}`}>{badge}</span>
        {!active && <span className="room-badge closed">Closed</span>}
      </div>
      <h3 className="room-card-title">{room.name}</h3>
      <p className="room-card-host">Host · {hostName}</p>
      <p className="room-card-meta">
        {members} / {room.maxMembers ?? '—'} members
      </p>
      <button
        type="button"
        className="btn-primary room-join"
        disabled={!active}
        onClick={() => onJoin?.(room)}
      >
        Join
      </button>
    </article>
  );
}
