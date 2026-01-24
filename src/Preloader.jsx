import React from 'react';
import './Preloader.css'; // Подключим CSS для анимации

const Preloader = () => {
  return (
    <div className="preloader">
      <div className="preloader-icon">
        {/* SVG иконка графика */}
        <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M5 35 L15 25 L25 35 L35 20 L45 30 L55 15" stroke="#2f7ed8" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="15" cy="25" r="2" fill="#2f7ed8" />
          <circle cx="25" cy="35" r="2" fill="#2f7ed8" />
          <circle cx="35" cy="20" r="2" fill="#2f7ed8" />
          <circle cx="45" cy="30" r="2" fill="#2f7ed8" />
          <circle cx="55" cy="15" r="2" fill="#2f7ed8" />
        </svg>
      </div>
      <p className="preloader-text">Загрузка данных...</p>
    </div>
  );
};

export default Preloader;