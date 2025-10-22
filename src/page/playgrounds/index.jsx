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
        "/img/rest/playgrounds/2.webp",
        "/img/rest/playgrounds/3.webp",
        "/img/rest/playgrounds/4.webp",
        "/img/rest/playgrounds/5.webp",
        "/img/rest/playgrounds/6.webp",
    ],
};

export default function PlayGrounds() {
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
                "Две современные детские игровые площадки: просторные, безопасные и оборудованные всем необходимым для активных игр и развлечений. Здесь ваши дети смогут лазать, качаться, прыгать и находить новых друзей";
        if (metaOGTitle) metaOGTitle.content = 'Детские площадки | База отдыха в Ульяновске "Иволга"';
        if (metaOGDescription)
            metaOGDescription.content =
                "Две современные детские игровые площадки: просторные, безопасные и оборудованные всем необходимым для активных игр и развлечений. Здесь ваши дети смогут лазать, качаться, прыгать и находить новых друзей";
        if (metaOGUrl) metaOGUrl.content = url;
        if (metaOGIMG) metaOGIMG.content = `https://xn--73-6kchf2awx.xn--p1ai/img/rent/houseComplex/prev.jpg`;

        // Обновляем заголовок страницы
        document.title = 'Детские площадки | База отдыха в Ульяновске "Иволга"';
    }, []);
    return (
        <main className="playGrounds">
            <Container className="container-sm">
                <Breadcrumb className="breadcrumbs">
                    <Breadcrumb.Item href="/">Главная</Breadcrumb.Item>
                    <Breadcrumb.Item href="/#rest">Отдых</Breadcrumb.Item>
                    <Breadcrumb.Item active>Детские площадки</Breadcrumb.Item>
                </Breadcrumb>
            </Container>

            <section className="sect-us">
                <Container className="container-sm ">
                    <Title_block title={"Детские площадки"} />

                    <div className="restaurant_info child_info">
                        <div className="child_info-img">
                            <img src="/img/rest/playgrounds/1.webp" alt={"Детские площадки на территори иволги"} />
                        </div>

                        <div className="child_info-content">
                            <div className="child_info-content_text">
                                <p className="t16">
                                    Мы знаем, как важен для вас отдых с детьми, поэтому создали все условия для яркого и запоминающегося отпуска для
                                    ваших маленьких гостей.
                                    <br />
                                    <br />
                                    Две современные детские игровые площадки: просторные, безопасные и оборудованные всем необходимым для активных игр
                                    и развлечений. Здесь ваши дети смогут лазать, качаться, прыгать и находить новых друзей
                                    <br />
                                    <br />
                                    Мы уверены, что отдых на нашей базе отдыха подарит вашим детям незабываемые воспоминания!,
                                    <br />
                                    <br />
                                    Любите отдыхать зимой? Тогда вам точно понравится наша горка! Катайтесь с друзьями и семьей на санках, ледянках
                                    или ватрушках — веселье гарантировано!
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
                                <p>Экологичное покрытие</p>
                            </div>
                            <div className="item">
                                <img src="img/rest/check.png" alt="•" />
                                <p>Маленькие уличный зоопарк с ручными белками</p>
                            </div>
                            <div className="item">
                                <img src="img/rest/check.png" alt="•" />
                                <p>Безопасное игровое оборудование</p>
                            </div>
                            <div className="item">
                                <img src="img/rest/check.png" alt="•" />
                                <p>2 большие игровые зоны</p>
                            </div>
                        </div>
                        <div className="picture">
                            <img src="img/rest/playgrounds/picture.png" alt="картинка" />
                        </div>
                    </div>
                    <div className="visiting_conditions">
                        <div className="conditions_and_picture">
                            <div className="all_conditions">
                                <p className="subtitle">Условия посещения</p>
                                <div className="item">
                                    <img src="img/rest/check.png" alt="•" />
                                    <p>Запрещено распитие спиртных напитков</p>
                                </div>
                                <div className="item">
                                    <img src="img/rest/check.png" alt="•" />
                                    <p>Соблюдение чистоты и порядка</p>
                                </div>
                            </div>
                            <div className="picture">
                                <img src="img/rest/playgrounds/picture2.png" alt="картинка" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <ModalForm show={modalShow} onHide={() => setModalShow(false)} />
            <section className="sect-us">
                <Container className="grid -g4">
                    <div onClick={() => handlePopForm(0)} className="el-set -column-2">
                        <img src="/img/rest/playgrounds/2.webp" alt="картинка" />
                    </div>
                    <div onClick={() => handlePopForm(1)} className="el-set">
                        <img src="/img/rest/playgrounds/3.webp" alt="картинка" />
                    </div>
                    <div onClick={() => handlePopForm(2)} className="el-set">
                        <img src="/img/rest/playgrounds/4.webp" alt="картинка" />
                    </div>
                    <div onClick={() => handlePopForm(3)} className="el-set">
                        <img src="/img/rest/playgrounds/5.webp" alt="картинка" />
                    </div>
                    <div onClick={() => handlePopForm(4)} className="el-set">
                        <img src="/img/rest/playgrounds/6.webp" alt="картинка" />
                    </div>
                </Container>
            </section>
            <PopFoto activeIndex={index} show={foto} setShow={setFoto} array={elem.galary} />
        </main>
    );
}
