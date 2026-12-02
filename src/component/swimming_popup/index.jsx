import React, { useState, useEffect } from 'react';
import "./css/style.css";

const PopupComponent = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const openPopup = () => {
    setIsPopupOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closePopup = () => {
    setIsPopupOpen(false);
    document.body.style.overflow = 'auto';
  };

  useEffect(() => {
    // Устанавливаем таймер для открытия popup через 3 секунды
    const timer = setTimeout(() => {
      openPopup();
    }, 3000); // 3000 миллисекунд = 3 секунды

    // Очищаем таймер при размонтировании компонента
    return () => clearTimeout(timer);
  }, []);

  return (
    <div>
      <div className="swimming_button" onClick={openPopup}>
        <img className="icon" src="/img/hellow/icon.png" alt="иконка" />
        <p className="text">Дневное пребывание</p>
      </div>

      <div className={`overlay ${isPopupOpen ? 'visible' : ''}`} onClick={closePopup}>
        <div className="swimming_popup" onClick={e => e.stopPropagation()}>
          <button type="button" className="btn-close" onClick={closePopup} aria-label="Close"></button>
          <p className="title">Гостевой визит<br />на базе отдыха «Иволга»</p>
          <img className="picture" src="/img/hellow/picture.webp" alt="картинка" />
          <p className="description">Отличная возможность отдохнуть от городской суеты, поплавать в бассейне и погулять по сказочным дорожкам<br />Дети до 3-х лет бесплатно</p>
          <div className="price">
            <img src="/img/hellow/badge.webp" alt="значок" />
            <p className="text">Дневное пребывание — 300₽ (с 10:00 до 21:00)<br />Бассейн — 1000₽ (с 10:00 до 21:00)<br />Аниматоры — 300₽ (с 10:00 до 22:00)<br />Кейтеринг на территории (шашлычники, повара на выезд) — 2000₽ (с 10:00 до 22:00)</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PopupComponent;