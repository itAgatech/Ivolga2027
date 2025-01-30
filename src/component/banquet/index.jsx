import { Carousel, Container } from "react-bootstrap";
import "./css/style.css";

export default function Banquet(params) {
    return (
        <section className="banquet sect-basa">
            <Container className="container-sm">
                <div className="title flex">
                    <div className="title_text flex">
                        <h2 className="h2">
                            Насладись отличной <br /> кухней
                        </h2>
                        <p className="t20">
                            Мы позаботились о том, чтобы
                            каждому гостю было
                            <br /> комфортно, продумав все
                            до мелочей!
                        </p>
                    </div>

                    <p className="t20">Банкет</p>
                </div>

                <div className="banquet_content">
                    <div className="banquet_content_item i-1 flex">
                        <h3 className="h2">
                            к вашим услугам <br /> уютный ресторан
                        </h3>
                        <p className="t28">
                        Вместительностью до 100 человек 
                        </p>
                    </div>
                    <div className="banquet_content_item i-2">
                        <h3 className="h3">свадьбы</h3>
                    </div>
                    <div className="banquet_content_item i-3">
                        <h3 className="h3">банкеты</h3>
                    </div>
                    <div className="banquet_content_item i-4">
                        <h3 className="h3"> корпоративы</h3>
                    </div>
                </div>
            </Container>
        </section>
    );
}
