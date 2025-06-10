import { Carousel, Container } from "react-bootstrap";
import "./css/style.css";
import { NavLink } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

import React, { useState } from 'react';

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

  return (
    <div>
      <div className="swimming_button" onClick={openPopup}>
        <img className="icon" src="/img/hellow/icon.png" alt="иконка" />
        <p className="text">Дневное пребывание</p>
      </div>

      {isPopupOpen && (
        <div className="overlay" onClick={closePopup}>
          <div className="swimming_popup" onClick={e => e.stopPropagation()}>
            <button type="button" className="btn-close" onClick={closePopup} aria-label="Close"></button>
            <p className="title">Гостевой визит<br />на турбазе «Иволга»</p>
            <img className="picture" src="/img/hellow/picture.webp" alt="картинка" />
            <p className="description">Отличная возможность отдохнуть от городской суеты, поплавать в бассейне и погулять по сказочным дорожкам</p>
            <div className="price">
              <img src="/img/hellow/badge.webp" alt="значок" />
              <p className="text">Дневное пребывание — 300₽<br />Бассейн — 700₽<br />Кейтеринг на территории (шашлычники, повара на выезд) — 2000₽</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PopupComponent;
