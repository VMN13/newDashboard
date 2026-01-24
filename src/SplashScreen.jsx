import React, { useEffect, useState } from 'react';
import './SplashScreen.css'; // Подключим CSS для стилей и анимации

const SplashScreen = ({ onFinish }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Таймер для автоматического скрытия заставки через 3 секунды (или можно привязать к загрузке данных)
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(() => onFinish(), 500); // Задержка для анимации исчезновения
    }, 1000); // 3 секунды

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className={`splash-screen ${isVisible ? 'visible' : 'hidden'}`}>
      <div className="splash-content">
        <div className="splash-icon">
          {/* SVG иконка графика */}
          <svg width="80" height="80" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5 35 L15 25 L25 35 L35 20 L45 30 L55 15" stroke="#2f7ed8" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="15" cy="25" r="2" fill="#2f7ed8" />
            <circle cx="25" cy="35" r="2" fill="#2f7ed8" />
            <circle cx="35" cy="20" r="2" fill="#2f7ed8" />
            <circle cx="45" cy="30" r="2" fill="#2f7ed8" />
            <circle cx="55" cy="15" r="2" fill="#2f7ed8" />
          </svg>
        </div>
        <h1 className="splash-title">Твой новый дашборд</h1>
        <p className="splash-subtitle">Загрузка...</p>
      </div>
    </div>
  );
};

export default SplashScreen;