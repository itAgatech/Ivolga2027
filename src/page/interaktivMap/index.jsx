import React, { useEffect, useState, useRef } from "react";
import { Container, Button } from "react-bootstrap";
import {
    TransformWrapper,
    TransformComponent,
} from "react-zoom-pan-pinch";
import "./css/style.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function InteraktivMap(params) {
    const [data, setData] = useState(null);
    const [selectedObject, setSelectedObject] = useState(null);
    const [showPopup, setShowPopup] = useState(false);
    const [isClosing, setIsClosing] = useState(false);
    const [isOpening, setIsOpening] = useState(false);
    const [popupPosition, setPopupPosition] = useState({
        x: 0,
        y: 0,
        direction: 'top' // 'top' или 'bottom'
    });
    const popupRef = useRef(null);
    const navigate = useNavigate();

    const objectPositions = [
        { title: "dom_18", x: 870, y: 650, width: 74, height: 51 },
        { title: "dom_21", x: 958, y: 604, width: 73, height: 51 },
        { title: "house_complex", x: 745, y: 663, width: 125, height: 86 },
        { title: "house_complex", x: 590, y: 690, width: 125, height: 86 },
        { title: "veranda_1", x: 528, y: 176, width: 70, height: 53 },
        { title: "dom_1", x: 550, y: 200, width: 70, height: 49 },
        { title: "dom_3", x: 580, y: 230, width: 70, height: 49 },
        { title: "dom_5", x: 600, y: 260, width: 50, height: 49 },
        { title: "dom_7", x: 640, y: 260, width: 50, height: 49 },
        { title: "dom_9", x: 660, y: 285, width: 70, height: 49 },
        { title: "dom_11", x: 700, y: 300, width: 70, height: 49 },
        { title: "dom_13", x: 750, y: 380, width: 70, height: 49 },
        { title: "dom_15", x: 780, y: 420, width: 70, height: 49 },
        { title: "dom_17", x: 840, y: 480, width: 70, height: 49 },
        { title: "dom_19", x: 870, y: 510, width: 70, height: 49 },
        { title: "dom_16", x: 785, y: 550, width: 70, height: 49 },
        { title: "dom_14", x: 745, y: 500, width: 70, height: 49 },
        { title: "dom_12", x: 720, y: 470, width: 70, height: 49 },
        { title: "dom_10", x: 690, y: 440, width: 70, height: 49 },
        { title: "dom_8", x: 660, y: 405, width: 70, height: 49 },
        { title: "dom_6", x: 590, y: 325, width: 70, height: 49 },
        { title: "dom_4", x: 520, y: 310, width: 80, height: 49 },
        { title: "dom_2", x: 440, y: 300, width: 80, height: 49 },
        { title: "dom_22", x: 490, y: 350, width: 80, height: 49 },
        { title: "dom_20", x: 520, y: 400, width: 90, height: 49 },
        { title: "dom_25", x: 440, y: 400, width: 80, height: 49 },
        { title: "dom_24", x: 570, y: 440, width: 70, height: 49 },
        { title: "dom_23", x: 595, y: 510, width: 90, height: 49 },
        { title: "dom_30", x: 650, y: 560, width: 70, height: 49 },
        { title: "dom_29", x: 620, y: 600, width: 70, height: 49 },
        { title: "dom_28", x: 560, y: 610, width: 70, height: 49 },
        { title: "dom_27", x: 550, y: 540, width: 70, height: 49 },
        { title: "dom_26", x: 500, y: 510, width: 70, height: 49 },
        { title: "besedka_1", x: 345, y: 435, width: 40, height: 40 },
        { title: "besedka_2", x: 330, y: 400, width: 50, height: 40 },
        { title: "besedka_3", x: 310, y: 380, width: 50, height: 40 },
        { title: "besedka_4", x: 235, y: 360, width: 50, height: 40 },
        { title: "besedka_5", x: 280, y: 320, width: 50, height: 40 },
        { title: "besedka_6", x: 260, y: 245, width: 50, height: 40 },
        { title: "veranda_3", x: 400, y: 295, width: 50, height: 40 },
        { title: "veranda_2", x: 370, y: 285, width: 50, height: 40 },
        { title: "besedka_7", x: 355, y: 260, width: 50, height: 35 },
        { title: "besedka_8", x: 350, y: 240, width: 50, height: 35 },
        { title: "besedka_9", x: 325, y: 230, width: 40, height: 35 },
        { title: "besedka_10", x: 300, y: 215, width: 40, height: 35 },
        { title: "besedka_11", x: 270, y: 190, width: 50, height: 35 },
        { title: "veranda_4", x: 400, y: 225, width: 30, height: 35 },
        { title: "veranda_5", x: 370, y: 160, width: 40, height: 35 },
        { title: "russ_ban", x: 500, y: 450, width: 60, height: 45 },
        { title: "sauna", x: 620, y: 370, width: 60, height: 45 },
        { title: "kpp", x: 935, y: 690, width: 50, height: 40 },
        { title: "admin", x: 785, y: 600, width: 95, height: 60 },
        { title: "restaurant", x: 425, y: 225, width: 80, height: 40 },
    ];

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (popupRef.current && !popupRef.current.contains(event.target)) {
                if (!event.target.classList.contains('clickable-object') &&
                    !event.target.closest('.popup-content button')) {
                    handleClosePopup();
                }
            }
        };

        if ((showPopup || isOpening) && !isClosing) {
            document.addEventListener('mousedown', handleClickOutside);
            document.body.classList.add('popup-open');
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.body.classList.remove('popup-open');
        };
    }, [showPopup, isOpening, isClosing]);

    useEffect(() => {
        axios
            .get("/data/dataBase.json")
            .then((response) => {
                let list = extractListItems(response.data.rent);
                setData(list);
            })
            .catch((error) => {
                console.error("Error fetching the JSON data:", error);
            });
    }, [params.categor]);

    const extractListItems = (rentObject) => {
        return Object.values(rentObject)
            .flatMap(category => category.type || [])
            .flatMap(type => type.list || [])
            .map(item => ({
                ...item,
                id: `${item.typeTitle}_${item.title}`
            }));
    };

    const handleObjectClick = (index, event) => {
        if (!data) return;

        const position = objectPositions[index];
        if (!position) return;

        // Для house_complex создаем объект вручную
        if (position.title === "house_complex") {
            const houseComplexObject = {
                title: "house_complex",
                name: "Комплекс Хаус",
                typeName: "12 местный дом",
                previevImg: "/img/rent/houseComplex/prev.webp",
                typeTitle: "house_complex" // Добавляем typeTitle для совместимости
            };
            setSelectedObject(houseComplexObject);
        }
        else if (position.title === "restaurant") {
            const restaurantComplexObject = {
                title: "restaurant",
                name: "Ресторан",
                typeName: "",
                previevImg: "/img/restaurant/res/1 (4).webp",
                typeTitle: "restaurant"
            };
            setSelectedObject(restaurantComplexObject);
        }
        else if (position.title === "kpp") {
            const kppComplexObject = {
                title: "kpp",
                name: "КПП",
                typeName: "Контрольно-пропускной пункт",
                isSpecial: true // Добавляем флаг для специальных объектов
            };
            setSelectedObject(kppComplexObject);
        }
        else if (position.title === "admin") {
            const adminComplexObject = {
                title: "admin",
                name: "Администрация",
                typeName: "Административное здание",
                isSpecial: true // Добавляем флаг для специальных объектов
            };
            setSelectedObject(adminComplexObject);
        }
        else {
            // Для остальных объектов ищем в данных
            const object = data.find(item => item.title === position.title);
            if (object) {
                setSelectedObject(object);
            } else {
                return; // Если объект не найден, выходим
            }
        }

        const rect = event.target.getBoundingClientRect();
        const container = document.querySelector('.interaktivMap-c');
        const containerRect = container.getBoundingClientRect();

        // Высота popup зависит от типа объекта
        const popupHeight = (position.title === "kpp" || position.title === "admin") ? 120 : 200;
        const spaceAbove = rect.top - containerRect.top;

        // Определяем направление - если мало места сверху, показываем снизу
        const direction = spaceAbove < popupHeight + 20 ? 'bottom' : 'top';

        // Позиция Y в зависимости от направления
        const yPosition = direction === 'top'
            ? rect.top - containerRect.top - 10  // Над объектом
            : rect.top - containerRect.top + rect.height + 10; // Под объектом

        setPopupPosition({
            x: rect.left - containerRect.left + rect.width / 2,
            y: yPosition,
            direction: direction
        });

        setShowPopup(true);
        setTimeout(() => {
            setIsOpening(true);
        }, 10);
    };

    const handleDetailsClick = (event) => {
        event.stopPropagation();
        event.preventDefault();

        if (!selectedObject) return;

        let url;

        // Особый случай для house_complex
        if (selectedObject.title === "house_complex") {
            url = "/rent/house_complex";
        }
        else if (selectedObject.title === "restaurant") {
            url = "/restaurant";
        }
        else if (selectedObject.title === "kpp") {
            url = "/";
        }
        else if (selectedObject.title === "admin") {
            url = "/";
        }
        else {
            // Для остальных объектов
            url = `/rent/${getCategorySlug(selectedObject.typeTitle)}/${selectedObject.typeTitle}/${selectedObject.title}`;
        }

        handleClosePopup();
        setTimeout(() => {
            navigate(url);
        }, 50);
    };

    const getCategorySlug = (title) => {
        if (title.includes('dom')) return 'guest_home';
        if (title.includes('chelov')) return 'gazebos';
        if (title.includes('verand')) return 'verandas';
        if (title.includes('ba')) return 'bathsSaunas';
        if (title.includes('sauna')) return 'bathsSaunas';
        else
            return "guest_home"
    };

    const handleClosePopup = () => {
        setIsOpening(false);
        setIsClosing(true);
        setTimeout(() => {
            setShowPopup(false);
            setIsClosing(false);
            setSelectedObject(null);
        }, 300);
    };

    const handleCloseButtonClick = (event) => {
        event.stopPropagation();
        handleClosePopup();
    };

    // Функция для проверки, является ли объект специальным (без картинки и кнопки)
    const isSpecialObject = (object) => {
        return object && (object.title === "kpp" || object.title === "admin" || object.isSpecial);
    };

    if (!data) {
        return <Container className="container-sm">Loading...</Container>;
    }

    return (
        <section className="interaktivMap">
            <Container className="container-sm">
                <h1 className="h3">*Карта находится на этапе разработки</h1>
                <div className="interaktivMap-map">
                    <TransformWrapper initialScale={1} minScale={1} maxScale={5}>
                        <TransformComponent>
                            <div className="interaktivMap-c">
                                <img
                                    src="/img/map/map.png"
                                    alt="Интерактивная карта"
                                    className="interaktivMap-basa"
                                />

                                <svg className="interaktivMap-mask" viewBox="0 0 1289 937" fill="none">
                                    {objectPositions.map((position, index) => (
                                        <rect
                                            key={index}
                                            width={position.width}
                                            height={position.height}
                                            transform={`translate(${position.x} ${position.y})`}
                                            className="svg-object clickable-object"
                                            onClick={(e) => handleObjectClick(index, e)}
                                        />
                                    ))}
                                </svg>

                                {/* Desktop Popup */}
                                {(showPopup || isClosing) && selectedObject && (
                                    <div
                                        ref={popupRef}
                                        className={`desktop-popup ${popupPosition.direction} ${isSpecialObject(selectedObject) ? 'special-popup' : ''} ${isOpening ? 'active' : ''} ${isClosing ? 'closing' : ''}`}
                                        style={{
                                            left: `${popupPosition.x}px`,
                                            top: `${popupPosition.y}px`,
                                        }}
                                    >
                                        <div className="popup-content">
                                            <button className="popup-close" onClick={handleCloseButtonClick}>
                                                ×
                                            </button>
                                            {!isSpecialObject(selectedObject) && (
                                                <img
                                                    src={selectedObject.previevImg}
                                                    alt={selectedObject.name}
                                                    className="popup-image"
                                                />
                                            )}
                                            <div className="popup-text">
                                                <h4 className="popup-title">{selectedObject.name}</h4>
                                                <p className="popup-type">{selectedObject.typeName}</p>
                                                {!isSpecialObject(selectedObject) && (
                                                    <Button
                                                        variant="primary"
                                                        onClick={handleDetailsClick}
                                                        className="button"
                                                    >
                                                        Подробнее
                                                    </Button>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </TransformComponent>
                    </TransformWrapper>
                </div>

                {/* Mobile Popup */}
                {(showPopup || isClosing) && selectedObject && (
                    <div
                        className={`mobile-popup ${isSpecialObject(selectedObject) ? 'special-popup' : ''} ${isOpening ? 'active' : ''} ${isClosing ? 'closing' : ''}`}
                        ref={popupRef}
                    >
                        <div className="popup-content">
                            <button className="popup-close" onClick={handleCloseButtonClick}>
                                ×
                            </button>
                            {!isSpecialObject(selectedObject) && (
                                <img
                                    src={selectedObject.previevImg}
                                    alt={selectedObject.name}
                                    className="popup-image"
                                />
                            )}
                            <div className="popup-text">
                                <h4 className="popup-title">{selectedObject.name}</h4>
                                <p className="popup-type">{selectedObject.typeName}</p>
                                {!isSpecialObject(selectedObject) && (
                                    <Button
                                        variant="primary"
                                        onClick={handleDetailsClick}
                                        size="lg"
                                        className="button"
                                    >
                                        Подробнее
                                    </Button>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </Container>
        </section>
    );
}