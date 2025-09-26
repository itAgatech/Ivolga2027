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
        { title: "dom_1", x: 550.584, y: 364.999 },
        { title: "dom_3", x: 587.188, y: 403.81 },
        { title: "dom_6", x: 626.254, y: 448.204 },
        { title: "besedka_1", x: 666.043, y: 494.218 },
        { title: "russ_ban", x: 695.573, y: 536.924 },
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

        const object = data.find(item => item.title === position.title);
        if (object) {
            setSelectedObject(object);

            const rect = event.target.getBoundingClientRect();
            const container = document.querySelector('.interaktivMap-c');
            const containerRect = container.getBoundingClientRect();

            // Высота popup примерно 200px
            const popupHeight = 200;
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
        }
    };

    const handleDetailsClick = (event) => {
        event.stopPropagation();
        event.preventDefault();

        if (!selectedObject) return;
        const url = `/rent/${getCategorySlug(selectedObject.typeTitle)}/${selectedObject.typeTitle}/${selectedObject.title}`;

        handleClosePopup();
        setTimeout(() => {
            navigate(url);
        }, 50);
    };

    const getCategorySlug = (typeTitle) => {
        if (typeTitle.includes('dom')) return 'guest_home';
        if (typeTitle.includes('besedka')) return 'gazebos';
        if (typeTitle.includes('ban') || typeTitle.includes('sauna')) return 'bathsSaunas';
        return 'guest_home';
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
                                    src="/img/map/mapS.png"
                                    alt="Интерактивная карта"
                                    className="interaktivMap-basa"
                                />

                                <svg className="interaktivMap-mask" viewBox="0 0 1289 937" fill="none">
                                    {objectPositions.map((position, index) => (
                                        <rect
                                            key={index}
                                            width="78.6863"
                                            height="53.073"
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
                                        className={`desktop-popup ${popupPosition.direction} ${isOpening ? 'active' : ''} ${isClosing ? 'closing' : ''}`}
                                        style={{
                                            left: `${popupPosition.x}px`,
                                            top: `${popupPosition.y}px`,
                                        }}
                                    >
                                        <div className="popup-content">
                                            <button className="popup-close" onClick={handleCloseButtonClick}>
                                                ×
                                            </button>
                                            <img
                                                src={selectedObject.previevImg}
                                                alt={selectedObject.name}
                                                className="popup-image"
                                            />
                                            <div className="popup-text">
                                                <h4 className="popup-title">{selectedObject.name}</h4>
                                                <p className="popup-type">{selectedObject.typeName}</p>
                                                <Button
                                                    variant="primary"
                                                    onClick={handleDetailsClick}
                                                    className="button"
                                                >
                                                    Подробнее
                                                </Button>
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
                        className={`mobile-popup ${isOpening ? 'active' : ''} ${isClosing ? 'closing' : ''}`}
                        ref={popupRef}
                    >
                        <div className="popup-content">
                            <button className="popup-close" onClick={handleCloseButtonClick}>
                                ×
                            </button>
                            <img
                                src={selectedObject.previevImg}
                                alt={selectedObject.name}
                                className="popup-image"
                            />
                            <div className="popup-text">
                                <h4 className="popup-title">{selectedObject.name}</h4>
                                <p className="popup-type">{selectedObject.typeName}</p>
                                <Button
                                    variant="primary"
                                    onClick={handleDetailsClick}
                                    size="lg"
                                    className="button"
                                >
                                    Подробнее
                                </Button>
                            </div>
                        </div>
                    </div>
                )}
            </Container>
        </section>
    );
}