import { Carousel, Container } from "react-bootstrap";
import "./css/style.css";
import Title_block from "../title_block";
import { NavLink } from "react-router-dom";

export default function Habitation(params) {
    return (
        <section
            id="habitation"
            className="habitation sect-basa"
        >
            <Container className="container-sm">
                <Title_block
                    title={
                        <>
                            Проведи выходные наедине с
                            природой
                        </>
                    }
                    type={"Аренда"}
                />

                <div className="habitation_content">
                    <div className="habitation_content_item i-1 ">
                        <h3 className="h3">
                            комплекс хаус
                        </h3>
                    </div>
                    <div
                        data-count="8"
                        className="habitation_content_item i-2 counts"
                    >
                        <h3 className="h3">беседки</h3>
                    </div>
                    <div
                        data-count="2"
                        className="habitation_content_item i-3 counts"
                    >
                        <h3 className="h3">бани и сауны</h3>
                    </div>
                    <div
                        data-count="1"
                        className="habitation_content_item i-4 counts"
                    >
                        <h3 className="h3">веранды</h3>
                    </div>
                    <NavLink to={`/rent/guest_home/`} className="habitation_content_item i-5 ">
                        <h3 className="h3">
                            Гостевые дома
                        </h3>
                    </NavLink>
                </div>
            </Container>
        </section>
    );
}
