import { Carousel, Container } from "react-bootstrap";
import "./css/style.css";
import { NavLink } from "react-router-dom";
import Title_block from "../title_block";
import FollowMouseBlock from "../../modules/FollowMouseBlock/FollowMouseBlock";

export default function Banquet(params) {
    return (
        <section id="banquet" className="banquet sect-basa">
            <Container className="container-sm">
                <Title_block
                    title={
                        <>
                            {" "}
                            Насладись отличной <br /> кухней
                        </>
                    }
                    type={"Банкет"}
                    discription={
                        <p className="t20">
                            Мы позаботились о том, чтобы
                            каждому гостю было
                            <br /> комфортно, продумав все
                            до мелочей!
                        </p>
                    }
                />

                <div className="banquet_content">
                    <FollowMouseBlock
                        to={"/restaurant"}
                        className="banquet_content_item i-1 flex"
                        followMouse
                    >
                        <div>
                            <h3 className="h2">
                                к вашим услугам <br />{" "}
                                уютный ресторан
                            </h3>
                            <p className="t28">
                                Вместительностью до 100
                                человек
                            </p>
                        </div>
                    </FollowMouseBlock>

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
