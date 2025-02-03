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
                        </Nav>
                    </Navbar.Offcanvas>
                    <Nav.Link
                        className="button flex header_tel t18"
                        href="tel:+79372753515"
                    >
                        +7 (937) 275-35-15
                    </Nav.Link>
                </Container>
            </Navbar>
        </header>
    );
}
