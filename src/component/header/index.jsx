import {
    Container,
    Nav,
    Navbar,
    NavDropdown,
} from "react-bootstrap";
import "./css/style.css";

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
                            <Nav.Link
                                className="header_link t18"
                                href="#home"
                            >
                                Проживание
                            </Nav.Link>
                            <Nav.Link
                                className="header_link t18"
                                href="#link"
                            >
                                Отдых
                            </Nav.Link>
                            <Nav.Link
                                className="header_link t18"
                                href="/restaurant"
                            >
                                Ресторан
                            </Nav.Link>
                            <Nav.Link
                                className="header_link t18"
                                href="#link"
                            >
                                Карта
                            </Nav.Link>
                            <Nav.Link
                                className="header_link t18"
                                href="#link"
                            >
                                Карта
                            </Nav.Link>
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
