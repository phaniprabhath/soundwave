import React, { useState, useEffect } from 'react';
import { io } from 'socket.io-client';
import { roomsAPI } from '../services/api';
import '../styles/ListeningRooms.css';

const ListeningRoomsPage = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newRoomName, setNewRoomName] = useState('');
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [messages, setMessages] = useState([]);
  const [messageInput, setMessageInput] = useState('');
  const [socket, setSocket] = useState(null);

  const SOCKET_URL = process.env.REACT_APP_SOCKET_URL || 'http://localhost:5000';

  useEffect(() => {
    fetchRooms();
    const newSocket = io(SOCKET_URL);
    setSocket(newSocket);

    return () => newSocket.disconnect();
  }, []);

  const fetchRooms = async () => {
    setLoading(true);
    try {
      const response = await roomsAPI.getAll();
      setRooms(response.data || []);
    } catch (error) {
      console.error('[v0] Fetch rooms error:', error);
      setRooms([]);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateRoom = async () => {
    if (!newRoomName.trim()) return;

    try {
      const response = await roomsAPI.create({ name: newRoomName });
      setRooms([...rooms, response.data]);
      setNewRoomName('');
    } catch (error) {
      console.error('[v0] Create room error:', error);
      alert('Failed to create room');
    }
  };

  const handleJoinRoom = async (room) => {
    try {
      const response = await roomsAPI.join(room._id);
      setSelectedRoom(response.data);

      if (socket) {
        socket.emit('join_room', room._id);
        socket.on('new_message', (msg) => {
          setMessages(prev => [...prev, msg]);
        });
      }

      const messagesResponse = await roomsAPI.getMessages(room._id);
      setMessages(messagesResponse.data || []);
    } catch (error) {
      console.error('[v0] Join room error:', error);
      alert('Failed to join room');
    }
  };

  const handleSendMessage = () => {
    if (!messageInput.trim() || !selectedRoom || !socket) return;

    socket.emit('send_message', {
      roomId: selectedRoom._id,
      message: messageInput,
    });
    setMessageInput('');
  };

  return (
    <div className="page-container">
      <div className="back-nav">
        <a href="/">Home</a>
      </div>

      <main className="main-content">
        <h1>Listening Rooms</h1>

        <div className="create-room">
          <input
            type="text"
            value={newRoomName}
            onChange={(e) => setNewRoomName(e.target.value)}
            placeholder="New room name..."
            onKeyPress={(e) => e.key === 'Enter' && handleCreateRoom()}
          />
          <button onClick={handleCreateRoom}>Create Room</button>
        </div>

        {!selectedRoom ? (
          <>
            {loading ? (
              <div className="loading">Loading rooms...</div>
            ) : rooms.length === 0 ? (
              <div className="empty">No rooms available</div>
            ) : (
              <div className="rooms-grid">
                {rooms.map(room => (
                  <div key={room._id} className="room-card">
                    <h3>{room.name}</h3>
                    <p>{room.users?.length || 0} users</p>
                    <button onClick={() => handleJoinRoom(room)}>Join Room</button>
                  </div>
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="room-detail">
            <button className="back-btn" onClick={() => setSelectedRoom(null)}>Back</button>
            <h2>{selectedRoom.name}</h2>

            <div className="room-content">
              <div className="chat-section">
                <div className="messages">
                  {messages.map((msg, idx) => (
                    <div key={idx} className="message">
                      <strong>{msg.userId?.name || 'User'}:</strong> {msg.message}
                    </div>
                  ))}
                </div>
                <div className="message-input">
                  <input
                    type="text"
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    placeholder="Send message..."
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  />
                  <button onClick={handleSendMessage}>Send</button>
                </div>
              </div>

              <div className="room-info">
                <h4>Users in Room</h4>
                <ul>
                  {selectedRoom.users?.map(user => (
                    <li key={user._id}>{user.name}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default ListeningRoomsPage;
