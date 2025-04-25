import React, { useState, useEffect } from "react";
import {
    closestCenter,
    DndContext,
    DragOverlay,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
} from "@dnd-kit/core";
import {
    arrayMove,
    verticalListSortingStrategy,
    SortableContext,
    sortableKeyboardCoordinates,
} from "@dnd-kit/sortable";
import { SliderAdm, saveSliderData } from "../../ajax";
import { SortableItem } from "./sortableItem";
import { Button, OverlayTrigger, Tooltip } from "react-bootstrap";

export default function SliderBlock() {
    const [activeId, setActiveId] = useState(null);
    const [items, setItems] = useState([]);

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    useEffect(() => {
        const fetchData = async () => {
            const result = await SliderAdm();
            if (result) {
                setItems(
                    result.map((item, index) => ({
                        ...item,
                        id: `slider-${index}`,
                    }))
                );
            }
        };

        fetchData();
    }, []);

    const handleInputChange = (index, field, value) => {
        const newItems = [...items];
        newItems[index][field] = value;
        setItems(newItems);
    };

    const handleImageChange = (index, field, event) => {
        const file = event.target.files[0];
        const newItems = [...items];
        newItems[index][field] = file; // Сохраняем файл
        setItems(newItems);
    };

    const handleDragStart = (event) => {
        setActiveId(event.active.id);
    };

    const handleDragEnd = (event) => {
        const { active, over } = event;
        if (active.id !== over.id) {
            setItems((items) => {
                const oldIndex = items.findIndex(
                    (item) => item.id === active.id
                );
                const newIndex = items.findIndex(
                    (item) => item.id === over.id
                );
                return arrayMove(items, oldIndex, newIndex);
            });
        }
        setActiveId(null);
    };

    const handleKeyDown = (event) => {
        if (event.key === "Enter") {
            event.preventDefault();
        }
    };

    const handleSave = async () => {
        try {
            await saveSliderData(items);
            alert("Данные успешно сохранены!");
        } catch (error) {
            alert("Ошибка при сохранении данных.");
        }
    };

    const activeItem = items.find(
        (item) => item.id === activeId
    );
    const renderTooltip = (props) => (
        <Tooltip id="button-tooltip" {...props}>
            Нажимая на "Enter" в области слайдеров можно
            включить и выключить перетаскивание
        </Tooltip>
    );
    return (
        <div className="slider_list_main">
            <div
                className="slider_list"
                onKeyDown={handleKeyDown}
            >
                <DndContext
                    sensors={sensors}
                    collisionDetection={closestCenter}
                    onDragStart={handleDragStart}
                    onDragEnd={handleDragEnd}
                >
                    <SortableContext
                        items={items.map((item) => item.id)}
                        strategy={
                            verticalListSortingStrategy
                        }
                    >
                        {items.map((item) => (
                            <SortableItem
                                key={item.id}
                                id={item.id}
                                item={item}
                                index={items.indexOf(item)}
                                handleInputChange={
                                    handleInputChange
                                }
                                handleImageChange={
                                    handleImageChange
                                }
                            />
                        ))}
                    </SortableContext>
                    <DragOverlay>
                        {activeItem ? (
                            <SortableItem
                                id={activeItem.id}
                                item={activeItem}
                                index={items.indexOf(
                                    activeItem
                                )}
                                handleInputChange={
                                    handleInputChange
                                }
                                handleImageChange={
                                    handleImageChange
                                }
                            />
                        ) : null}
                    </DragOverlay>
                </DndContext>
            </div>
            <div className="slider_menu">
                <div className="slider_menu_boy">
                <OverlayTrigger
                    placement="left"
                    delay={{ show: 250, hide: 400 }}
                    overlay={renderTooltip}
                >
                    <span className="info">
                        <svg viewBox="0 0 14 16">
                            <path
                                fill-rule="evenodd"
                                d="M7 2.3c3.14 0 5.7 2.56 5.7 5.7s-2.56 5.7-5.7 5.7A5.71 5.71 0 0 1 1.3 8c0-3.14 2.56-5.7 5.7-5.7zM7 1C3.14 1 0 4.14 0 8s3.14 7 7 7 7-3.14 7-7-3.14-7-7-7zm1 3H6v5h2V4zm0 6H6v2h2v-2z"
                            ></path>
                        </svg>
                    </span>
                </OverlayTrigger>

                <Button className="button" onClick={handleSave}>
                  Сохранить
                </Button>
                </div>

            </div>
        </div>
    );
}
