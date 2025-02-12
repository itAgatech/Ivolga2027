import React from "react";
import { Container } from "react-bootstrap";
import {
    TransformWrapper,
    TransformComponent,
} from "react-zoom-pan-pinch";
import "./css/style.css";
import { Tooltip } from "react-tooltip";
export default function InteraktivMap(params) {
    return (
        <section className="interaktivMap">
            <Container>
                <h1 className="h3">
                    *Карта находится на этапе разработки{" "}
                    <a data-tooltip-id="my-tooltip">◕‿‿◕</a>
                    <Tooltip id="my-tooltip">
                        Hello world!
                    </Tooltip>
                </h1>
                <div className="interaktivMap-map">
                    <TransformWrapper
                        initialScale={1}
                        minScale={1}
                        maxScale={5}
                        className="interaktivMap-a"
                    >
                        <TransformComponent className="interaktivMap-b">
                            <div className="interaktivMap-b">
                                <img
                                    src="/img/map/mapS.png"
                                    alt="Интерактивная карта"
                                    useMap="#map"
                                />
                                <map name="map">
                                    <area
                                        shape="rect"
                                        coords="50,500,270,350"
                                        alt="Домик 1"
                                        data-tooltip-id="house1"
                                        data-tooltip-content="Привет, мир!"
                                    />
                                </map>
                            </div>
                        </TransformComponent>
                    </TransformWrapper>
                    <Tooltip place="top" id="house1">
                        Информация о домике 1
                    </Tooltip>
                </div>
            </Container>
        </section>
    );
}
