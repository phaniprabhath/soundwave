import React from 'react';
import '../styles/Loading.css';

const Loading = ({ text = 'Loading...' }) => {
  return (
    <div className="loading-container">
      <div className="spinner">
        <div className="spinner-circle"></div>
      </div>
      <p className="loading-text">{text}</p>
    </div>
  );
};

export default Loading;
