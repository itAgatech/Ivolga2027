import {
    Container,
    Nav,
    Navbar,
    NavDropdown,
} from "react-bootstrap";
import "./css/style.css";
import { NavLink } from "react-router-dom";

export default function Header(params) {
    return (
        <header id="header" className="header">
            <Navbar expand="xxl">
                <Container className="container-sm">
                    <Navbar.Brand
                        className="header_logo"
                        href="/"
                    >
                        <img src="/logo.png" alt="" />
                    </Navbar.Brand>
                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Offcanvas
                        className="header_menu"
                        id="basic-navbar-nav"
                    >
                        <Nav className="header_nav flex">
                            <NavLink
                                className="header_link t18"
                                to="/#habitation"
                            >
                                Проживание
                            </NavLink>
                            <NavLink
                                className="header_link t18"
                                to="/#rest"
                            >
                                Отдых
                            </NavLink>
                            <NavLink
                                className="header_link t18"
                                to="/restaurant"
                            >
                                Ресторан
                            </NavLink>
                            <NavLink
                                className="header_link t18"
                                to="#link"
                            >
                                Карта
                            </NavLink>
                            <NavLink
                                className="header_link t18"
                                to="/#aboutus"
                            >
                                О нас
                            </NavLink>
                            <div className="header_contact_soc">
                                <a
                                    className="footer_sitemap_contact_tel"
                                    href="tel:+79372753515"
                                >
                                    +7 (937) 275-35-15
                                </a>
                                <a
                                    className="footer_sitemap_link_item"
                                    href=""
                                >
                                    г. Ульяновск, ул.
                                    Оренбургская, 42а
                                </a>
                                <Nav.Item className="footer_sitemap_contact_time">
                                    Время работы: <br />
                                    <p className="t16">
                                        Пн-Вс: с 09:00 д
                                        21:00
                                    </p>
                                </Nav.Item>
                                <Nav.Item className="flex footer_sitemap_contact_icon_box">
                                    <div className="footer_sitemap_contact_icon flex">
                                        <img
                                            src="/img/icon/tg.svg"
                                            alt=""
                                        />
                                    </div>
                                    <div className="footer_sitemap_contact_icon flex">
                                        <img
                                            src="/img/icon/vp.svg"
                                            alt=""
                                        />
                                    </div>
                                </Nav.Item>
                            </div>
                        </Nav>
                    </Navbar.Offcanvas>
                    <Nav.Link
                        className="button flex header_tel t18"
                        href="tel:+79372753515"
                    >
                       <span className="t18">
                       +7 (937) 275-35-15
                       </span>
                    </Nav.Link>
                </Container>
            </Navbar>
        </header>
    );
}
