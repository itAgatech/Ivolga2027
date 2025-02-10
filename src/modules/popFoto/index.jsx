import { useRef } from "react";
import { Carousel, Modal } from "react-bootstrap";
import Slider from "react-slick";
import "./css/style.css";
export default function PopFoto({ show, setShow, array }) {
    const sliderRef = useRef(null);

    const goToNext = () => {
        sliderRef.current.slickNext();
    };

    const goToPrev = () => {
        sliderRef.current.slickPrev();
    };

    return (
        <Modal
            size="xl"
            className="popFoto"
            show={show}
            onHide={() => setShow(false)}
            dialogClassName="modal-90w"
            aria-labelledby="example-custom-modal-styling-title"
        >
            <Modal.Body>
                <Carousel>
                    {array.map((e, i) => (
                        <Carousel.Item
                            className="popFoto_item"
                            key={i}
                        >
                            <img src={e} alt="" />
                        </Carousel.Item>
                    ))}
                </Carousel>
            </Modal.Body>
        </Modal>
    );
}
