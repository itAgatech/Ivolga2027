import { useEffect } from "react";
import { useState } from "react";
import { HomeAdm } from "../../ajax";
import { Card, Spinner } from "react-bootstrap";
import RentFormModal from "./popRentRedact";

export default function HomeList({ sect }) {
    const [items, setItems] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [rentData, setRentData] = useState(null);
    const [typeSect, setTypeSect] = useState({sect:"", type:""});

    const handleClose = () => setShowModal(false);
    const handleShow = () => setShowModal(true);

    useEffect(() => { }, [sect]);
    

    const handleSave = (data) => {
        console.log("Saved data:", data);
        setShowModal(false);
        // Здесь можно добавить логику для сохранения данных на сервер
    };

    const handleEdit = (data,type) => {
        setTypeSect({sect:sect, type:type})
        setRentData({...data,sect:sect, type:type });
        setShowModal(true);
    };

    const handleAdd = (type) => {
        setTypeSect({sect:sect, type:type})

        setRentData(null);
        setShowModal(true);
    };

    useEffect(() => {
        const fetchData = async () => {
            const result = await HomeAdm();
            if (result) {
                setItems(result.rent[`${sect}`]);
            }
        };

        fetchData();
    }, []);
    useEffect(() => {}, [items]);

    if (items.length == 0) {
        return (
            <Spinner variant="success" animation="border" />
        );
    }

    return (
        <div className="rent">
            <h1>{items.nameKat}</h1>
            {items.type.map((element, index) => (
                <div
                    key={index}
                    className="rent_sect mt-4 mb-4"
                >
                    <h2>{element.typeName}</h2>

                    <div className="rent_sect_type mt-3 mb-3">
                        {element.list.map((e, i) => (
                            <Card
                                key={`${element.typeTitle}-${i}`}
                                className="rent-card"
                            >
                                <Card.Img
                                    src={e.previevImg}
                                    className="rent-card--img"
                                    variant="top"
                                />

                                <Card.ImgOverlay>
                                    <Card.Title>
                                        {e.name}
                                    </Card.Title>
                                </Card.ImgOverlay>

                                <div className="rent-card-menu">
                                    <div
                                        className="rent-card-menu-item"
                                        onClick={() =>
                                            handleEdit(e,element.typeTitle)
                                        }
                                    >
                                        <svg
                                            width="24"
                                            height="24"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path
                                                d="M11 3.99998H6.8C5.11984 3.99998 4.27976 3.99998 3.63803 4.32696C3.07354 4.61458 2.6146 5.07353 2.32698 5.63801C2 6.27975 2 7.11983 2 8.79998V17.2C2 18.8801 2 19.7202 2.32698 20.362C2.6146 20.9264 3.07354 21.3854 3.63803 21.673C4.27976 22 5.11984 22 6.8 22H15.2C16.8802 22 17.7202 22 18.362 21.673C18.9265 21.3854 19.3854 20.9264 19.673 20.362C20 19.7202 20 18.8801 20 17.2V13M7.99997 16H9.67452C10.1637 16 10.4083 16 10.6385 15.9447C10.8425 15.8957 11.0376 15.8149 11.2166 15.7053C11.4184 15.5816 11.5914 15.4086 11.9373 15.0627L21.5 5.49998C22.3284 4.67156 22.3284 3.32841 21.5 2.49998C20.6716 1.67156 19.3284 1.67155 18.5 2.49998L8.93723 12.0627C8.59133 12.4086 8.41838 12.5816 8.29469 12.7834C8.18504 12.9624 8.10423 13.1574 8.05523 13.3615C7.99997 13.5917 7.99997 13.8363 7.99997 14.3255V16Z"
                                                stroke-width="2"
                                                stroke-linecap="round"
                                                stroke-linejoin="round"
                                            />
                                        </svg>
                                    </div>
                                </div>
                            </Card>
                        ))}

                        <div className="rent_add" onClick={()=>handleAdd(element.typeTitle)}>
                            <svg
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M20 10.5V6.8C20 5.11984 20 4.27976 19.673 3.63803C19.3854 3.07354 18.9265 2.6146 18.362 2.32698C17.7202 2 16.8802 2 15.2 2H8.8C7.11984 2 6.27976 2 5.63803 2.32698C5.07354 2.6146 4.6146 3.07354 4.32698 3.63803C4 4.27976 4 5.11984 4 6.8V17.2C4 18.8802 4 19.7202 4.32698 20.362C4.6146 20.9265 5.07354 21.3854 5.63803 21.673C6.27976 22 7.11984 22 8.8 22H12M18 21V15M15 18H21"
                                    
                                    stroke-width="2"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                />
                            </svg>
                        </div>
                    </div>
                </div>
            ))}

            <RentFormModal
                show={showModal}
                handleClose={handleClose}
                rentData={rentData}
                typeSect={typeSect}
                handleSave={handleSave}
            />
        </div>
    );
}
