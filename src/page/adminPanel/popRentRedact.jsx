import React, { useState, useEffect } from "react";
import {
    Modal,
    Button,
    Form,
    Image,
} from "react-bootstrap";

export default function RentFormModal({
    show,
    handleClose,
    typeSect,
    rentData,
    handleSave,
}) {
    console.log("rentData",rentData);
    console.log("typeSect",typeSect);
    
    const [formData, setFormData] = useState({
        ...typeSect,
        typeName: "",
        title: "",
        name: "",
        pricing: {
            weekdays: "",
            weekends: "",
        },
        previevImg: null,
        galary: [],
        description: "",
        check_in: "",
        check_out: "",
        capacity: {
            total: 0,
        },
        additional_services: [],
        advantages: [],
    });
    useEffect(() => { }, [typeSect])
    
    useEffect(() => {
        if (rentData) {
            setFormData(rentData);
        }
    }, [rentData]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            ...typeSect,
            [name]: value,
        }));
    };

    const handlePricingChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            ...typeSect,
            pricing: {
                ...prevData.pricing,
            },
        }));
    };

    const handleCapacityChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            ...typeSect,
            capacity: {
                ...prevData.capacity,
                [name]: value,
            },
        }));
    };

    const handleAdditionalServiceChange = (
        index,
        field,
        value
    ) => {
        const newServices = [
            ...formData.additional_services,
        ];
        newServices[index][field] = value;
        setFormData((prevData) => ({
            ...prevData,
            additional_services: newServices,
        }));
    };

    const handleAdvantageChange = (index, field, value) => {
        const newAdvantages = [...formData.advantages];
        newAdvantages[index][field] = value;
        setFormData((prevData) => ({
            ...prevData,
            advantages: newAdvantages,
        }));
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        setFormData((prevData) => ({
            ...prevData,
            previevImg: URL.createObjectURL(file),
        }));
    };

    const handleGalleryChange = (index, e) => {
        const file = e.target.files[0];
        const newGallery = [...formData.galary];
        newGallery[index] = URL.createObjectURL(file);
        setFormData((prevData) => ({
            ...prevData,
            galary: newGallery,
        }));
    };

    const addAdditionalService = () => {
        setFormData((prevData) => ({
            ...prevData,
            additional_services: [
                ...prevData.additional_services,
                { description: "", price: 0 },
            ],
        }));
    };

    const addAdvantage = () => {
        setFormData((prevData) => ({
            ...prevData,
            advantages: [
                ...prevData.advantages,
                { nameKat: "", list: [] },
            ],
        }));
    };

    return (
        <Modal show={show} onHide={handleClose} size="xl">
            <Modal.Header closeButton>
                <Modal.Title>
                    {rentData
                        ? "Редактировать данные"
                        : "Добавить новый элемент"}
                </Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Form className="rent-form">
                    <input
                        type="hidden"
                        name="sect"
                        value={formData.sect}
                    />
                    <input
                        type="hidden"
                        name="type"
                        value={formData.type}
                    />
                    <Form.Group controlId="formTitle">
                        <Form.Label>Title (id)</Form.Label>
                        <Form.Control
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                        />
                    </Form.Group>

                    <Form.Group controlId="formName">
                        <Form.Label>Name</Form.Label>
                        <Form.Control
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                        />
                    </Form.Group>

                    <Form.Group controlId="formWeekdays">
                        <Form.Label>
                            Weekdays Price
                        </Form.Label>
                        <Form.Control
                            type="text"
                            name="weekdays"
                            value={
                                formData.pricing.weekdays
                            }
                            onChange={handlePricingChange}
                        />
                    </Form.Group>

                    <Form.Group controlId="formWeekends">
                        <Form.Label>
                            Weekends Price
                        </Form.Label>
                        <Form.Control
                            type="text"
                            name="weekends"
                            value={
                                formData.pricing.weekends
                            }
                            onChange={handlePricingChange}
                        />
                    </Form.Group>

                    <Form.Group controlId="formPreviewImg">
                        <Form.Label>
                            Preview Image
                        </Form.Label>
                        <Form.Control
                            type="file"
                            onChange={handleImageChange}
                        />
                        {formData.previevImg && (
                            <Image
                                src={formData.previevImg}
                                fluid
                            />
                        )}
                    </Form.Group>

                    <Form.Group
                        className="mt-5 mb-5"
                        controlId="formGallery"
                    >
                        <Form.Label>Галерея</Form.Label>
                        <div className="rent-form-group">
                            {formData.galary.map(
                                (img, index) => (
                                    <div key={index}>
                                        <Form.Control
                                            type="file"
                                            onChange={(e) =>
                                                handleGalleryChange(
                                                    index,
                                                    e
                                                )
                                            }
                                        />
                                        {img && (
                                            <Image
                                                src={img}
                                                fluid
                                            />
                                        )}
                                    </div>
                                )
                            )}
                        </div>
                        <Button
                            variant="secondary"
                            className="mb-3"
                            onClick={() =>
                                setFormData((prevData) => ({
                                    ...prevData,
                                    galary: [
                                        ...prevData.galary,
                                        null,
                                    ],
                                }))
                            }
                        >
                            Добавить изображение
                        </Button>
                    </Form.Group>

                    <Form.Group controlId="formDescription">
                        <Form.Label>Description</Form.Label>
                        <Form.Control
                            as="textarea"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                        />
                    </Form.Group>

                    <Form.Group controlId="formCheckIn">
                        <Form.Label>Check In</Form.Label>
                        <Form.Control
                            type="text"
                            name="check_in"
                            value={formData.check_in}
                            onChange={handleChange}
                        />
                    </Form.Group>

                    <Form.Group controlId="formCheckOut">
                        <Form.Label>Check Out</Form.Label>
                        <Form.Control
                            type="text"
                            name="check_out"
                            value={formData.check_out}
                            onChange={handleChange}
                        />
                    </Form.Group>

                    <Form.Group controlId="formTotalCapacity">
                        <Form.Label>
                            Максимальная вместимость человек
                        </Form.Label>
                        <Form.Control
                            type="number"
                            name="total"
                            value={formData.capacity.total}
                            onChange={handleCapacityChange}
                        />
                    </Form.Group>

                    <div className="rent-form-group">
                        {formData.additional_services.map(
                            (service, index) => (
                                <div key={index}>
                                    <Form.Group
                                        controlId={`formAdditionalServiceDescription${index}`}
                                    >
                                        <Form.Label>
                                            Описание
                                            Дополнительной
                                            Услуги
                                        </Form.Label>
                                        <Form.Control
                                            type="text"
                                            value={
                                                service.description
                                            }
                                            onChange={(e) =>
                                                handleAdditionalServiceChange(
                                                    index,
                                                    "description",
                                                    e.target
                                                        .value
                                                )
                                            }
                                        />
                                    </Form.Group>

                                    <Form.Group
                                        controlId={`formAdditionalServicePrice${index}`}
                                    >
                                        <Form.Label>
                                            Цена
                                            Дополнительной
                                            Услуги
                                        </Form.Label>
                                        <Form.Control
                                            type="number"
                                            value={
                                                service.price
                                            }
                                            onChange={(e) =>
                                                handleAdditionalServiceChange(
                                                    index,
                                                    "price",
                                                    e.target
                                                        .value
                                                )
                                            }
                                        />
                                    </Form.Group>
                                </div>
                            )
                        )}
                    </div>
                    <Button
                        variant="secondary"
                        className="mb-3"
                        onClick={addAdditionalService}
                    >
                        Добавить Дополнительную Услугу
                    </Button>

                    <div className="rent-form-group">
                        {formData.advantages.map(
                            (advantage, index) => (
                                <div key={index}>
                                    <Form.Group
                                        controlId={`formAdvantageNameKat${index}`}
                                    >
                                        <Form.Label>
                                            Преимущества имя
                                            категории
                                        </Form.Label>
                                        <Form.Control
                                            type="text"
                                            value={
                                                advantage.nameKat
                                            }
                                            onChange={(e) =>
                                                handleAdvantageChange(
                                                    index,
                                                    "nameKat",
                                                    e.target
                                                        .value
                                                )
                                            }
                                        />
                                    </Form.Group>

                                    <Form.Group
                                        controlId={`formAdvantageList${index}`}
                                    >
                                        <Form.Label>
                                            Описание/Перечисление
                                        </Form.Label>
                                        <Form.Control
                                            as="textarea"
                                            value={advantage.list.join(
                                                ", "
                                            )}
                                            onChange={(e) =>
                                                handleAdvantageChange(
                                                    index,
                                                    "list",
                                                    e.target.value.split(
                                                        ", "
                                                    )
                                                )
                                            }
                                        />
                                    </Form.Group>
                                </div>
                            )
                        )}
                    </div>
                    <Button
                        variant="secondary"
                        onClick={addAdvantage}
                    >
                        Добавить Преимущества
                    </Button>
                </Form>
            </Modal.Body>
            <Modal.Footer>
                <Button
                    variant="secondary"
                    onClick={handleClose}
                >
                    Закрыть
                </Button>
                <Button
                    variant="primary"
                    onClick={() => handleSave(formData)}
                >
                    Сохранить
                </Button>
            </Modal.Footer>
        </Modal>
    );
}
