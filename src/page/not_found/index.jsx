import React from 'react';
import { Link } from 'react-router-dom';
import './css/style.css'; // временно используем CSS вместо SCSS

const NotFound = () => {
  return (
    <div className="not-found-container">
      <div className="not-found-content">
        <div className="not-found-number">404</div>
        <h1 className="not-found-title">Страница не найдена</h1>
        <p className="not-found-text">
          Запрашиваемая страница не существует или была перемещена.
        </p>
        <Link to="/" className="not-found-link">
          Вернуться на главную
        </Link>
      </div>
    </div>
  );
};

export default NotFound;