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
        "/img/rest/outdoor_swimming/5.webp",
        "/img/rest/outdoor_swimming/10.webp",
        "/img/rest/outdoor_swimming/12.webp",
        "/img/rest/outdoor_swimming/17.webp",
        "/img/rest/outdoor_swimming/19.webp",
        "/img/rest/outdoor_swimming/21.webp",
        "/img/rest/outdoor_swimming/28.webp",
        "/img/rest/outdoor_swimming/36.webp",
    ],
};

export default function OutdoorSwimming() {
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
                "Наш открытый бассейн с кристально чистой водой станет настоящим спасением от летнего зноя. Окруженный величественными соснами, бассейн базы отдыха «Иволга» предлагает уникальное сочетание комфорта и единения с природой.";
        if (metaOGTitle) metaOGTitle.content = 'Открытый бассейн | Турбаза в Ульяновске "Иволга"';
        if (metaOGDescription)
            metaOGDescription.content =
                "Наш открытый бассейн с кристально чистой водой станет настоящим спасением от летнего зноя. Окруженный величественными соснами, бассейн базы отдыха «Иволга» предлагает уникальное сочетание комфорта и единения с природой.";
        if (metaOGUrl) metaOGUrl.content = url;
        if (metaOGIMG) metaOGIMG.content = `https://xn--73-6kchf2awx.xn--p1ai/img/rent/houseComplex/prev.jpg`;

        // Обновляем заголовок страницы
        document.title = 'Открытый бассейн | Турбаза в Ульяновске "Иволга"';
    }, []);
    return (
        <main className="playGrounds">
            <Container className="container-sm">
                <Breadcrumb className="breadcrumbs">
                    <Breadcrumb.Item href="/">Главная</Breadcrumb.Item>
                    <Breadcrumb.Item href="/#rest">Отдых</Breadcrumb.Item>
                    <Breadcrumb.Item active>Открытый бассейн</Breadcrumb.Item>
                </Breadcrumb>
            </Container>

            <section className="sect-us">
                <Container className="container-sm ">
                    <Title_block title={"Открытый бассейн"} />

                    <div className="restaurant_info child_info">
                        <div className="child_info-img">
                            <img
                                src="https://xn--73-6kchf2awx.xn--p1ai/static/media/kb.866da29d3b616287409d.webp"
                                alt={"Открытый бассейн на территори иволги"}
                            />
                        </div>

                        <div className="child_info-content">
                            <div className="child_info-content_text">
                                <p className="t16">
                                    Освежающий Оазис: Бассейн под открытым небом на базе отдыха "Иволга"
                                    <br />
                                    <br />
                                    Устали от городской суеты и ищете идеальное место для летнего релакса? Забудьте о долгих перелетах и утомительных
                                    дорогах – ваш идеальный отдых ждет совсем рядом!
                                    <br />
                                    <br />
                                    Наш открытый бассейн с кристально чистой водой станет настоящим спасением от летнего зноя. Окруженный
                                    величественными соснами, бассейн базы отдыха "Иволга" предлагает уникальное сочетание комфорта и единения с
                                    природой.
                                    <br />
                                    <br />
                                    Представьте: вы нежитесь на удобном шезлонге, потягивая прохладительный напиток, легкий ветерок приятно освежает
                                    кожу, а вокруг вас – только звуки природы и счастливый смех отдыхающих. Разве не об этом вы мечтали долгими
                                    зимними вечерами?
                                    <br />
                                    <br />
                                    Дети особенно оценят наш бассейн – для них это целый мир веселья и игр! Ничто не сравнится с радостными возгласами
                                    малышей, впервые прыгнувших в освежающую воду в жаркий летний день.
                                    <br />
                                    <br />
                                    Важно помнить: даже в контролируемой среде крытого бассейна родительский надзор необходим! Пожалуйста, не
                                    оставляйте детей без присмотра!
                                    <br />
                                    <br />
                                    Посещение бассейна "Иволга" можно превратить в полноценный семейный день отдыха. После плавания вы можете посетить
                                    наш ресторан, прогуляться по живописной территории базы отдыха или воспользоваться другими развлечениями.
                                    <br />
                                    <br />
                                    Ждем всех на территории нашей уютной базы «Иволга»! Создавайте яркие воспоминания, укрепляйте здоровье и
                                    наслаждайтесь общением в приятной атмосфере!
                                </p>
                                <a
                                    href="https://yandex.ru/maps/195/ulyanovsk/?ll=48.533491%2C54.361813&mode=poi&poi%5Bpoint%5D=48.524738%2C54.367372&poi%5Buri%5D=ymapsbm1%3A%2F%2Forg%3Foid%3D1579447149&source=serp_navig&z=15"
                                    className="link"
                                    target="_blank"
                                    rel="noopener noreferrer">
                                    посмотреть на карте ↗
                                </a>
                            </div>
                        </div>
                    </div>
                </Container>
            </section>
            <ModalForm show={modalShow} onHide={() => setModalShow(false)} />
            <section className="sect-us">
                <Container className="grid -g4">
                    <div onClick={() => handlePopForm(4)} className="el-set">
                        <img src="/img/rest/outdoor_swimming/5.webp" alt="картинка" />
                    </div>
                    <div onClick={() => handlePopForm(9)} className="el-set">
                        <img src="/img/rest/outdoor_swimming/10.webp" alt="картинка" />
                    </div>
                    <div onClick={() => handlePopForm(11)} className="el-set">
                        <img src="/img/rest/outdoor_swimming/12.webp" alt="картинка" />
                    </div>
                    <div onClick={() => handlePopForm(16)} className="el-set">
                        <img src="/img/rest/outdoor_swimming/17.webp" alt="картинка" />
                    </div>
                    <div onClick={() => handlePopForm(18)} className="el-set">
                        <img src="/img/rest/outdoor_swimming/19.webp" alt="картинка" />
                    </div>
                    <div onClick={() => handlePopForm(20)} className="el-set">
                        <img src="/img/rest/outdoor_swimming/21.webp" alt="картинка" />
                    </div>
                    <div onClick={() => handlePopForm(27)} className="el-set">
                        <img src="/img/rest/outdoor_swimming/28.webp" alt="картинка" />
                    </div>
                    <div onClick={() => handlePopForm(35)} className="el-set">
                        <img src="/img/rest/outdoor_swimming/36.webp" alt="картинка" />
                    </div>
                </Container>
            </section>
            <PopFoto activeIndex={index} show={foto} setShow={setFoto} array={elem.galary} />
        </main>
    );
}
