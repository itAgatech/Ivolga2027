import { Carousel, Modal } from "react-bootstrap";
import "./css/style.css";
export default function PopFoto({activeIndex=0, show, setShow, array }) {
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
                <Carousel defaultActiveIndex={activeIndex} interval={null}>
                    {array && array.map((e, i) => (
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
