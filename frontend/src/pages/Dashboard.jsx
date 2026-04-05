import React, { useState, useEffect } from 'react';
import { historyAPI } from '../services/api';
import '../styles/Dashboard.css';

const DashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
    fetchHistory();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await historyAPI.getStats();
      setStats(response.data);
    } catch (error) {
      console.error('[v0] Fetch stats error:', error);
    }
  };

  const fetchHistory = async () => {
    setLoading(true);
    try {
      const response = await historyAPI.get({ limit: 20 });
      setHistory(response.data.history || []);
    } catch (error) {
      console.error('[v0] Fetch history error:', error);
      setHistory([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="back-nav">
        <a href="/">Home</a>
      </div>

      <main className="main-content">
        <h1>Listening Statistics</h1>

        {stats && (
          <div className="stats-container">
            <div className="stat-card">
              <h3>Total Listens</h3>
              <p className="stat-value">{stats.totalListens}</p>
            </div>

            {stats.topSongs && stats.topSongs.length > 0 && (
              <div className="top-songs">
                <h3>Top Songs</h3>
                <ol>
                  {stats.topSongs.map((item, idx) => (
                    <li key={idx}>
                      <span>{item.song?.[0]?.title || 'Unknown'}</span>
                      <span className="count">{item.count} plays</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        )}

        <div className="history-section">
          <h2>Recent Listening</h2>
          {loading ? (
            <div className="loading">Loading history...</div>
          ) : history.length === 0 ? (
            <div className="empty">No listening history yet</div>
          ) : (
            <div className="history-list">
              {history.map((item, idx) => (
                <div key={idx} className="history-item">
                  <div className="item-info">
                    <h4>{item.songId?.title}</h4>
                    <p>{item.songId?.artist}</p>
                  </div>
                  <div className="item-date">
                    {new Date(item.playedAt).toLocaleDateString()}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
