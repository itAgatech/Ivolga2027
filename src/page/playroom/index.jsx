import { Breadcrumb, Container } from "react-bootstrap";
import "./css/style.css";
import Title_block from "../../component/title_block";
import { useEffect, useState } from "react";
import axios from "axios";
import { useLocation } from "react-router-dom";
import { useAppContext } from "../../route/Context";
import ModalForm from "../../modules/popup";
import PopSlider from "../../modules/sliderPop";
import PopFoto from "../../modules/popFoto";

let elem = {
    galary: [
        "/img/rest/playroom/2.webp",
        "/img/rest/playroom/3.webp",
        "/img/rest/playroom/4.webp",
        "/img/rest/playroom/5.webp",
        "/img/rest/playroom/6.webp",
        "/img/rest/playroom/7.webp",
        "/img/rest/playroom/8.webp",
        "/img/rest/playroom/9.webp",
        "/img/rest/playroom/10.webp",
        "/img/rest/playroom/11.webp",
        "/img/rest/playroom/12.webp",
    ],
};

export default function PlayRoom() {
    const location = useLocation();
    const { setFormTheme, modalShow, setModalShow } = useAppContext(); // Используем контекст
    const [menuOpen, setMenuOpen] = useState(false);
    const [foto, setFoto] = useState(false);
    const [index, setindex] = useState(0);

    const hashPopUp = (theme) => {
        setFormTheme(theme);
        setModalShow(true);
    };
    const handlePopForm = (indexindex) => {
        setFoto(true);
        setindex(index);
        setindex(index);
    };
    useEffect(() => {
        const url = window.location.href;

        // Обновляем существующие метатеги
        const metaDescription = document.querySelector('meta[name="description"]');
        const metaOGTitle = document.querySelector('meta[property="og:title"]');
        const metaOGDescription = document.querySelector('meta[property="og:description"]');
        const metaOGUrl = document.querySelector('meta[property="og:url"]');
        const metaOGIMG = document.querySelector('meta[property="og:image"]');

        if (metaDescription)
            metaDescription.content =
                "На нашей яркой и безопасной игровой площадке их ждёт настоящий мир приключений! Горки, игрушки, лабиринты и множество других развлечений гарантируют море веселья и положительных эмоций";
        if (metaOGTitle) metaOGTitle.content = 'Игровая комната | База отдыха в Ульяновске "Иволга"';
        if (metaOGDescription)
            metaOGDescription.content =
                "На нашей яркой и безопасной игровой площадке их ждёт настоящий мир приключений! Горки, игрушки, лабиринты и множество других развлечений гарантируют море веселья и положительных эмоций";
        if (metaOGUrl) metaOGUrl.content = url;
        if (metaOGIMG) metaOGIMG.content = `https://xn--73-6kchf2awx.xn--p1ai/img/rent/houseComplex/prev.jpg`;

        // Обновляем заголовок страницы
        document.title = 'Игровая комната | База отдыха в Ульяновске "Иволга"';
    }, []);
    return (
        <main className="playGrounds">
            <Container className="container-sm">
                <Breadcrumb className="breadcrumbs">
                    <Breadcrumb.Item href="/">Главная</Breadcrumb.Item>
                    <Breadcrumb.Item href="/#rest">Отдых</Breadcrumb.Item>
                    <Breadcrumb.Item active>Игровая комната</Breadcrumb.Item>
                </Breadcrumb>
            </Container>

            <section className="sect-us">
                <Container className="container-sm ">
                    <Title_block title={"Игровая комната"} />

                    <div className="restaurant_info child_info">
                        <div className="child_info-img">
                            <img src="/img/rest/playroom/1.webp" alt={"Игровая комната на территори иволги"} />
                        </div>

                        <div className="child_info-content">
                            <div className="child_info-content_text">
                                <p className="t16">
                                    Подарите своим детям незабываемые впечатления!
                                    <br />
                                    <br />
                                    На нашей яркой и безопасной игровой площадке их ждёт настоящий мир приключений! Горки, игрушки, лабиринты и
                                    множество других развлечений гарантируют море веселья и положительных эмоций.
                                    <br />
                                    <br />
                                    А чтобы отдых стал ещё более увлекательным, с детьми будет заниматься профессиональный аниматор! Он организует
                                    интересные игры, конкурсы, эстафеты и творческие мастер-классы, которые не дадут заскучать даже самым непоседливым
                                    малышам.
                                    <br />
                                    <br />
                                    Пока ваши дети весело проводят время, вы можете спокойно отдохнуть и насладиться природой!
                                </p>
                                {/* <a
                                    href="https://yandex.ru/maps/195/ulyanovsk/?ll=48.533491%2C54.361813&mode=poi&poi%5Bpoint%5D=48.524738%2C54.367372&poi%5Buri%5D=ymapsbm1%3A%2F%2Forg%3Foid%3D1579447149&source=serp_navig&z=15"
                                    className="link"
                                    target="_blank"
                                    rel="noopener noreferrer">
                                    посмотреть на карте ↗
                                </a> */}
                            </div>
                        </div>
                    </div>
                </Container>
            </section>
            <section className="all_inform">
                <div class="container">
                    <div className="advantages">
                        <div className="points">
                            <div className="item">
                                <img src="img/rest/check.png" alt="•" />
                                <p>Безопасное покрытие</p>
                            </div>
                            <div className="item">
                                <img src="img/rest/check.png" alt="•" />
                                <p>Квалифицированный и опытный аниматор</p>
                            </div>
                            <div className="item">
                                <img src="img/rest/check.png" alt="•" />
                                <p>Современное игровое оборудование</p>
                            </div>
                            <div className="item">
                                <img src="img/rest/check.png" alt="•" />
                                <p>Много игрушек</p>
                            </div>
                        </div>
                        <div className="picture">
                            <img src="img/rest/playroom/picture.png" alt="картинка" />
                        </div>
                    </div>
                    <div className="visiting_conditions">
                        <div className="conditions_and_picture">
                            <div className="all_conditions">
                                <p className="subtitle">Условия посещения</p>
                                <div className="item">
                                    <img src="img/rest/check.png" alt="•" />
                                    <p>Иметь при себе вторую обувь</p>
                                </div>
                                <div className="item">
                                    <img src="img/rest/check.png" alt="•" />
                                    <p>Возрастная группа детей в возрасте до 12 лет</p>
                                </div>
                            </div>
                            <div className="picture">
                                <img src="img/rest/playroom/picture2.png" alt="картинка" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <ModalForm show={modalShow} onHide={() => setModalShow(false)} />
            <section className="sect-us">
                <Container className="grid -g4">
                    <div onClick={() => handlePopForm(0)} className="el-set -column-2">
                        <img src="/img/rest/playroom/2.webp" alt="картинка" />
                    </div>
                    <div onClick={() => handlePopForm(1)} className="el-set">
                        <img src="/img/rest/playroom/3.webp" alt="картинка" />
                    </div>
                    <div onClick={() => handlePopForm(2)} className="el-set">
                        <img src="/img/rest/playroom/4.webp" alt="картинка" />
                    </div>
                    <div onClick={() => handlePopForm(3)} className="el-set">
                        <img src="/img/rest/playroom/5.webp" alt="картинка" />
                    </div>
                    <div onClick={() => handlePopForm(4)} className="el-set">
                        <img src="/img/rest/playroom/6.webp" alt="картинка" />
                    </div>
                    <div onClick={() => handlePopForm(5)} className="el-set -column-2">
                        <img src="/img/rest/playroom/7.webp" alt="картинка" />
                    </div>
                    <div onClick={() => handlePopForm(6)} className="el-set">
                        <img src="/img/rest/playroom/8.webp" alt="картинка" />
                    </div>
                    <div onClick={() => handlePopForm(7)} className="el-set">
                        <img src="/img/rest/playroom/9.webp" alt="картинка" />
                    </div>
                    <div onClick={() => handlePopForm(8)} className="el-set">
                        <img src="/img/rest/playroom/10.webp" alt="картинка" />
                    </div>
                    <div onClick={() => handlePopForm(9)} className="el-set">
                        <img src="/img/rest/playroom/11.webp" alt="картинка" />
                    </div>
                    <div onClick={() => handlePopForm(10)} className="el-set">
                        <img src="/img/rest/playroom/12.webp" alt="картинка" />
                    </div>
                </Container>
            </section>
            <PopFoto activeIndex={index} show={foto} setShow={setFoto} array={elem.galary} />
        </main>
    );
}
