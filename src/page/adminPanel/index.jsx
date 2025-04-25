import React, { useState } from "react";
import {
    Container,
    Nav,
    Row,
    Tab,
    Tabs,
    Col,
    Accordion,
} from "react-bootstrap";
import "./css/style.css";
import SliderBlock from "./sliderBlock";
import HomeList from "./homeList";

export default function AdminPanel(params) {
    const [activeTab, setActiveTab] = useState("slider");

    const handleSelect = (key) => {
        setActiveTab(key);
    };

    return (
        <Container className="admin">
            <header>
                <img src="/logo.png" alt="" />
            </header>
            <Tab.Container
                id="left-tabs-example"
                activeKey={activeTab}
                onSelect={handleSelect}
            >
                <Row>
                    <Col sm={3}>
                        <Nav
                            variant="pills"
                            className="flex-column admin_menu"
                        >
                            <Nav.Item>
                                <Nav.Link
                                    className="admin_menu_item"
                                    eventKey="slider"
                                >
                                    Слайдер блок
                                </Nav.Link>
                            </Nav.Item>
                            <Nav.Item >
                                <Accordion flush>
                                    <Accordion.Item eventKey="0">
                                        <Accordion.Header>
                                            Аренда
                                        </Accordion.Header>
                                        <Accordion.Body>
                                            <Nav.Link
                                                className="admin_menu_item"
                                                eventKey="guest_home"
                                            >
                                                Гостевые
                                                дома
                                            </Nav.Link>
                                            <Nav.Link
                                                className="admin_menu_item"
                                                eventKey="gazebos"
                                            >
                                              Беседки
                                            </Nav.Link>
                                            <Nav.Link
                                                className="admin_menu_item"
                                                eventKey="bathsSaunas"
                                            >
                                              Баня и сауна
                                            </Nav.Link>
                                            <Nav.Link
                                                className="admin_menu_item"
                                                eventKey="verandas"
                                            >
                                              Веранды
                                            </Nav.Link>
                                        </Accordion.Body>
                                    </Accordion.Item>
                                </Accordion>
                            </Nav.Item>
                            <Nav.Item>
                                {/* <Nav.Link className="admin_menu_item" eventKey="restoran">
                  Ресторан
                </Nav.Link> */}
                            </Nav.Item>
                        </Nav>
                    </Col>
                    <Col sm={9}>
                        <Tab.Content>
                            <Tab.Pane eventKey="slider">
                                {activeTab === "slider" && (
                                    <SliderBlock />
                                )}
                            </Tab.Pane>
                            <Tab.Pane eventKey={"guest_home"}>
                                {activeTab === "guest_home" && (
                                    <HomeList sect={activeTab}/>
                                )}
                            </Tab.Pane>
                            <Tab.Pane eventKey={"gazebos"}>
                                {activeTab === "gazebos" && (
                                    <HomeList sect={activeTab}/>
                                )}
                            </Tab.Pane>
                            <Tab.Pane eventKey={"bathsSaunas"}>
                                {activeTab === "bathsSaunas" && (
                                    <HomeList sect={activeTab}/>
                                )}
                            </Tab.Pane>
                            <Tab.Pane eventKey={"verandas"}>
                                {activeTab === "verandas" && (
                                    <HomeList sect={activeTab}/>
                                )}
                            </Tab.Pane>
                            <Tab.Pane eventKey="restoran">
                                restoran
                            </Tab.Pane>
                        </Tab.Content>
                    </Col>
                </Row>
            </Tab.Container>
        </Container>
    );
}
