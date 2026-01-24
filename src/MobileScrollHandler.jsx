// MobileScrollHandler.js
import React, { useState, useEffect } from 'react';

const MobileScrollHandler = ({ selectedRow, onBackToTable }) => {
  const [showBackArrow, setShowBackArrow] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 920); // Используем breakpoint из CSS
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (isMobile && selectedRow !== null) {
      // Прокрутка к графику
      const chartElement = document.querySelector('.chart');
      if (chartElement) {
        chartElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      // Показать стрелку через 1 секунду
      const timer = setTimeout(() => {
        setShowBackArrow(true);
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      setShowBackArrow(false);
    }
  }, [selectedRow, isMobile]);

  const handleBackClick = () => {
    const tableElement = document.querySelector('.table-wrapper');
    if (tableElement) {
      tableElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setShowBackArrow(false);
    if (onBackToTable) onBackToTable();
  };

  if (!isMobile || !showBackArrow) return null;

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        backgroundColor: '#2f7ed8',
        color: 'white',
        borderRadius: '50%',
        width: '50px',
        height: '50px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        boxShadow: '0 2px 5px rgba(0,0,0,0.3)',
        zIndex: 1000,
      }}
      onClick={handleBackClick}
      title="Вернуться к таблице"
    >
      ↑
    </div>
  );
};

export default MobileScrollHandler;