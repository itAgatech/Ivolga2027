import { Breadcrumb, Container } from "react-bootstrap";
import "./css/style.css";
import Title_block from "../../component/title_block";
import { useState } from "react";
import { Specifications } from "../../modules/specifications";

export default function Restaurant(params) {
    const [restaran, setrestaran] = useState(0);

    
    return (
        <main className="restaurant">
            <Container className="container-sm">
                <Breadcrumb className="breadcrumbs">
                    <Breadcrumb.Item href="/">
                        Главная
                    </Breadcrumb.Item>
                    <Breadcrumb.Item href="/#banquet">
                        Банкет
                    </Breadcrumb.Item>
                    <Breadcrumb.Item active>
                        Ресторан
                    </Breadcrumb.Item>
                </Breadcrumb>
            </Container>

            <section className="sect-us">
                <Container className="container-sm ">
                    <Title_block
                        title={"Проведение мероприятий"}
                        type={"Услуги"}
                        discription={
                            <>
                                <p className="t16">
                                    Организация и проведение
                                    мероприятий,
                                    корпоративных
                                    праздников, презентаций,
                                    рекламных акций,
                                    фестивалей и
                                    шоу-программ.
                                </p>

                                <div className="menu flex">
                                    <label
                                        htmlFor="restaurant-r"
                                        className="menu_item t20"
                                    >
                                        <input
                                            type="radio"
                                            name="restaurant"
                                            id="restaurant-r"
                                            defaultChecked={
                                                restaran ===
                                                0
                                            }
                                        />
                                        Ресторан
                                    </label>
                                    <label
                                        htmlFor="restaurant-s"
                                        className="menu_item t20"
                                    >
                                        <input
                                            type="radio"
                                            name="restaurant"
                                            id="restaurant-s"
                                            defaultChecked={
                                                restaran ===
                                                1
                                            }
                                            disabled
                                        />
                                        Свадьбы
                                    </label>
                                    <label
                                        htmlFor="restaurant-b"
                                        className="menu_item t20"
                                    >
                                        <input
                                            type="radio"
                                            name="restaurant"
                                            id="restaurant-b"
                                            disabled
                                            defaultChecked={
                                                restaran ===
                                                2
                                            }
                                        />
                                        Банкеты
                                    </label>
                                    <label
                                        htmlFor="restaurant-k"
                                        className="menu_item t20"
                                    >
                                        <input
                                            type="radio"
                                            name="restaurant"
                                            id="restaurant-k"
                                            disabled
                                            defaultChecked={
                                                restaran ===
                                                3
                                            }
                                        />
                                        Корпоративы
                                    </label>
                                </div>
                            </>
                        }
                    />

                    <div className="restaurant_info child_info">
                        <div className="child_info-img">
                            <img
                                src="./img/restaurant/res.jpg"
                                alt="Ресторан при территории иволги"
                            />
                        </div>

                        <div className="child_info-content">
                            <div className="child_info-content_text">
                                <p className="t16">
                                    Посетив ресторан базы
                                    отдыха Иволга, Вы,
                                    несомненно, ощутите всю
                                    красоту и шарм времен
                                    Пушкина.
                                </p>
                                <p className="t16">
                                    Ресторан оснащен
                                    деревянной мебелью из
                                    сосны, чучела диких
                                    животных, стилизованные
                                    люстры и бра создают
                                    незабываемую атмосферу
                                    19 века. Обеденный зал
                                    готов принять до 100
                                    человек и работает для
                                    вас круглосуточно.
                                </p>
                                <p className="t16">
                                    Мы представляем кухню во
                                    всем ее изобилии, блюда
                                    на мангале, собственная
                                    выпечка, десерты, сырная
                                    карта.
                                </p>
                                <p className="t16">
                                    В нашем ресторане мы
                                    проводим банкеты,
                                    свадьбы, корпоративные
                                    мероприятия и дни
                                    рождения.
                                </p>
                                <p className="t16">
                                    Мы пригласим для вас
                                    тамаду или диджея, у нас
                                    богатый опыт и
                                    доброжелательный
                                    персонал.
                                </p>
                                <a
                                    className="t16 link"
                                    href=""
                                >
                                    посмотреть меню ↗
                                </a>
                            </div>
                            <div className="child_info-content_menu flex">
                                <button className="button">
                                    ЗАБРОНИРОВАТЬ
                                </button>

                                <button className="button -g">
                                    меню
                                </button>
                            </div>
                        </div>
                    </div>
                </Container>
            </section>
            <Specifications
                arrSoec={[
                    {
                        nameKat: "Услуги",
                        list: [
                            " Корпоративы",
                            "Свадьбы",
                            "Деловые обеды",
                            "День рожденья",
                        ],
                    },
                    {
                        nameKat: "Бар ",
                        list: [
                            " В продаже пиво, вода",
                            "Доставка итальянской пиццы",
                        ],
                    },
                    {
                        nameKat: "Кухня",
                        list: [
                            " Собственная кухня",
                            "Разнообразное меню",
                            "Деловые обеды",
                            "День рожденья",
                        ],
                    },
                    {
                        nameKat: "Досуг",
                        list: [
                            " Фотозона",
                            "Локации для выездной регистрации",
                            "Собственная набережная",
                        ],
                    },
                ]}
            />

            <section className="sect-us">
                <Container className="grid -g4">
                    <div className="el-set -column-2"><img src="./img/restaurant/gallary/1.jpg" alt="" /></div>
                    <div className="el-set"><img src="./img/restaurant/gallary/2.jpg" alt="" /></div>
                    <div className="el-set"><img src="./img/restaurant/gallary/3.jpg" alt="" /></div>
                    <div className="el-set"><img src="./img/restaurant/gallary/4.jpg" alt="" /></div>
                    <div className="el-set"><img src="./img/restaurant/gallary/5.jpg" alt="" /></div>
                    <div className="el-set"><img src="./img/restaurant/gallary/6.jpg" alt="" /></div>
                    <div className="el-set"><img src="./img/restaurant/gallary/7.jpg" alt="" /></div>
                    <div className="el-set"><img src="./img/restaurant/gallary/8.jpg" alt="" /></div>
                    <div className="el-set"><img src="./img/restaurant/gallary/9.jpg" alt="" /></div>
                    <div className="el-set -column-2"><img src="./img/restaurant/gallary/10.jpg" alt="" /></div>
                </Container>
            </section>
        </main>
    );
}
