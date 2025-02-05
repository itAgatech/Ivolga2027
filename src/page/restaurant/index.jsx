import { Breadcrumb, Container } from "react-bootstrap";
import "./css/style.css";
import Title_block from "../../component/title_block";
import { useEffect, useState } from "react";
import { Specifications } from "../../modules/specifications";
import axios from "axios";
import { useLocation } from "react-router-dom";

export default function Restaurant() {
    const location = useLocation();

    const [restaran, setrestaran] = useState("#restaurant");
    const [data, setData] = useState(null);
    const [item, setItem] = useState(null);
    const [menu, setMenu] = useState(null);

    useEffect(() => {
        if (data !== null) {
            setItem(
                data.filter((el) => el.url === restaran)[0]
            );
        } else {
            axios
                .get("/data/dbRestor.json")
                .then((response) => {
                    const hash = location.hash;
                    console.log(hash);
                    
                    setData(response.data.celebrations);
                    if (hash) {
                        setrestaran(hash)
                        setItem(
                            response.data.celebrations.filter(
                                (el) => el.url === hash
                            )[0]
                        );
                    } else {
                        setItem(
                            response.data.celebrations.filter(
                                (el) => el.url === restaran
                            )[0]
                        );
                    }

                    setMenu(response.data.menu);
                })
                .catch((error) => {
                    console.error(
                        "Error fetching the JSON data:",
                        error
                    );
                });
        }
    }, [restaran]);

    if (!data) {
        return (
            <Container className="container-sm">
                Loading...
            </Container>
        );
    }
    const hashChekit = (index) => {
        setrestaran(index);
    };
    console.log(data);
    console.log("item", item);
    console.log(data);

    return (
        <main className="restaurant">
            <Container className="container-sm">
                <Breadcrumb className="breadcrumbs">
                    <Breadcrumb.Item href="/">
                        Главная
                    </Breadcrumb.Item>
                    <Breadcrumb.Item href="/#banquet">
                        Торжества
                    </Breadcrumb.Item>
                    <Breadcrumb.Item active>
                        {item.name}
                    </Breadcrumb.Item>
                </Breadcrumb>
            </Container>

            <section className="sect-us">
                <Container className="container-sm ">
                    <Title_block
                        title={item.title}
                        type={"Услуги"}
                        discription={
                            <>
                                <p dangerouslySetInnerHTML={{__html:item.discription}} className="t16">
                                </p>

                                <div className="menu flex">
                                    {data.map((e, i) => (
                                        <label
                                            key={i}
                                            onClick={() =>
                                                hashChekit(
                                                    e.url
                                                )
                                            }
                                            htmlFor={e.url}
                                            className="menu_item t20"
                                        >
                                            <input
                                                type="radio"
                                                name="restaurant"
                                                id={e.url}
                                                defaultChecked={
                                                    restaran ===
                                                    e.url
                                                }
                                            />
                                            {e.name}
                                        </label>
                                    ))}
                                </div>
                            </>
                        }
                    />

                    <div className="restaurant_info child_info">
                        <div className="child_info-img">
                            <img
                                src={item.imgPrev}
                                alt={
                                    item.name +
                                    " на территори иволги"
                                }
                            />
                        </div>

                        <div className="child_info-content">
                            <div className="child_info-content_text">
                                {item.text.map((e, i) => (
                                    <p
                                        key={i}
                                        className="t16"
                                        dangerouslySetInnerHTML={{
                                            __html: e,
                                        }}
                                    ></p>
                                ))}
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
                    <div className="el-set -column-2">
                        <img
                            src="/img/restaurant/gallary/1.jpg"
                            alt=""
                        />
                    </div>
                    <div className="el-set">
                        <img
                            src="/img/restaurant/gallary/2.jpg"
                            alt=""
                        />
                    </div>
                    <div className="el-set">
                        <img
                            src="/img/restaurant/gallary/3.jpg"
                            alt=""
                        />
                    </div>
                    <div className="el-set">
                        <img
                            src="/img/restaurant/gallary/4.jpg"
                            alt=""
                        />
                    </div>
                    <div className="el-set">
                        <img
                            src="/img/restaurant/gallary/5.jpg"
                            alt=""
                        />
                    </div>
                    <div className="el-set">
                        <img
                            src="/img/restaurant/gallary/6.jpg"
                            alt=""
                        />
                    </div>
                    <div className="el-set">
                        <img
                            src="/img/restaurant/gallary/7.jpg"
                            alt=""
                        />
                    </div>
                    <div className="el-set">
                        <img
                            src="/img/restaurant/gallary/8.jpg"
                            alt=""
                        />
                    </div>
                    <div className="el-set">
                        <img
                            src="/img/restaurant/gallary/9.jpg"
                            alt=""
                        />
                    </div>
                    <div className="el-set -column-2">
                        <img
                            src="/img/restaurant/gallary/10.jpg"
                            alt=""
                        />
                    </div>
                </Container>
            </section>
        </main>
    );
}
