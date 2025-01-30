import { Carousel, Container } from "react-bootstrap";
import "./css/style.css";
import { NavLink } from "react-router-dom";
import { useState } from "react";

export default function Habitation(params) {
    return (
        <section className="habitation sect-basa">
            <Container className="container-sm">
                <div className="title flex">
                    <div className="title_text flex">
                        <h2 className="h2">
                            Проведи выходные наедине с
                            природой
                        </h2>
                    </div>

                    <p className="t20">Проживание</p>
                </div>

                <div className="habitation_content">
                    <div className="habitation_content_item i-1 ">
                        <h3 className="h3">
                        комплекс хаус
                        </h3>
                    </div>
                    <div data-count='8' className="habitation_content_item i-2 counts">
                        <h3 className="h3">
                        беседки
                        </h3>
                    </div>
                    <div data-count='2'  className="habitation_content_item i-3 counts">
                        <h3 className="h3">
                        бани и сауны
                        </h3>
                    </div>
                    <div data-count='1'  className="habitation_content_item i-4 counts">
                        <h3 className="h3">
                        веранды
                        </h3>
                    </div>
                    <div className="habitation_content_item i-5 ">
                        <h3 className="h3">
                        Гостевые дома
                        </h3>
                    </div>
                </div>
            </Container>
        </section>
    );
}
