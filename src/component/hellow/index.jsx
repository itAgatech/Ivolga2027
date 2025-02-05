import { Carousel, Container } from "react-bootstrap";
import "./css/style.css";
import { NavLink } from "react-router-dom";
import { useState } from "react";

export default function Hellow(params) {
    const [indexGo, setIndexGo] = useState(0);
    const handleSelect = (selectedIndex, e) => {
        setIndexGo(selectedIndex);
    };

    return (
        <section id="hellow" className="hellow">
            <Container className="container-sm">
                <Carousel
                    activeIndex={indexGo}
                    onSelect={handleSelect}
                    controls={false}
                    // interval={null}
                    indicators={false}
                    className="hellow_slide"
                >
                    <Carousel.Item className="hellow_slide_item">
                        <div className="hellow_slide_img" style={{background:`url(./img/hellow/slide/1.jpg)`}}></div>
                        <div className="hellow_slide_content flex">
                            <h1 className="h1">Комфортабельный отдых на свежем воздухе</h1>
                            {/* <p>
                                Nulla vitae elit libero, a
                                pharetra augue mollis
                                interdum.
                            </p> */}
                        </div>
                    </Carousel.Item>
                </Carousel>
                <NavLink to={'/#habitation'} className="button flex hellow_cirle">
                выбрать <br /> дом
                </NavLink>
                <a href="" className="hellow_gomap_yan flex ">
                <span className="t26">
                яндекс карта
                </span>
                </a>
                <NavLink to={'interact_carta'} className="button flex hellow_gomap_interact ">
                    <span className="t26">
                     карта турбазы
                    </span>
                </NavLink>
            </Container>
        </section>
    );
}
