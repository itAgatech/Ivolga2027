import { NavLink, useParams } from "react-router-dom";
import { Breadcrumb, Container } from "react-bootstrap";
import { useEffect, useState } from "react";
import axios from "axios";
import Title_block from "../../component/title_block";

export default function RentCertain() {
    const params = useParams();
    console.log(params);

    const [data, setData] = useState(null);
    const [cat, setCat] = useState(null);
    const [typ, setTyp] = useState(null);
    const [elem, setElem] = useState(null);
    const [types, setTypes] = useState("all");

    useEffect(() => {
        axios
            .get("/data/dataBase.json")
            .then((response) => {
                setCat(response.data.rent[params.categor]);

                setTyp(
                    response.data.rent[
                        params.categor
                    ].type.find(
                        (item) =>
                            item.typeTitle === params.type
                    )
                );

                setElem(
                    response.data.rent[params.categor].type
                        .find(
                            (item) =>
                                item.typeTitle ===
                                params.type
                        )
                        .list.find(
                            (item) =>
                                item.title === params.id
                        )
                );
            })
            .catch((error) => {
                console.error(
                    "Error fetching the JSON data:",
                    error
                );
            });
    }, [params.categor]);

    if (!elem) {
        return (
            <Container className="container-sm">
                Loading...
            </Container>
        );
    }

    return (
        <main className="rentCertain">
            <Container className="container-sm">
                <Breadcrumb className="breadcrumbs">
                    <Breadcrumb.Item href="/">
                        Главная
                    </Breadcrumb.Item>
                    <Breadcrumb.Item href="/#habitation">
                        Аренда
                    </Breadcrumb.Item>
                    <Breadcrumb.Item
                        href={`/rent/${params.categor}`}
                    >
                        {cat.nameKat}
                    </Breadcrumb.Item>
                    <Breadcrumb.Item active>
                        {typ.typeName}
                    </Breadcrumb.Item>
                </Breadcrumb>
            </Container>

            <section className="rentCertain sect-us">
                <Container className="container-sm ">
                    <Title_block
                        title={typ.typeName}
                        type={"Услуги"}
                        // discription={
                        //     data.type.length > 1 && (
                        //         <div className="menu flex">
                        //             <label
                        //                 htmlFor="type-all"
                        //                 className="menu_item t20"
                        //                 onClick={() =>
                        //                     setTypes("all")
                        //                 }
                        //             >
                        //                 <input
                        //                     type="radio"
                        //                     name="type"
                        //                     id="type-all"
                        //                     value={"all"}
                        //                     defaultChecked
                        //                 />
                        //                 Все
                        //             </label>
                        //             {data.type.map(
                        //                 (e, i) => (
                        //                     <label
                        //                         key={i}
                        //                         htmlFor={`type-${i}`}
                        //                         className="menu_item t20"
                        //                         onClick={() =>
                        //                             setTypes(
                        //                                 i
                        //                             )
                        //                         }
                        //                     >
                        //                         <input
                        //                             type="radio"
                        //                             name="type"
                        //                             id={`type-${i}`}
                        //                             value={
                        //                                 i
                        //                             }
                        //                         />
                        //                         {e.typeName}
                        //                     </label>
                        //                 )
                        //             )}
                        //         </div>
                        //     )
                        // }
                    />

                    <div className="child_info">
                        <div className="child_info-img">
                            <img
                                src={elem.previevImg}
                                alt={`${typ.typeName}-${elem.name}`}
                            />
                        </div>

                        <div className="child_info-content">
                            <p className="t16">
                                {typ.description}
                            </p>

                            <div>
                                
                            </div>
                        </div>
                    </div>
                </Container>

                <div className="sect-us">
                    <Container className="container-sm grid -g3">
                        <img src="" alt="" />
                    </Container>
                </div>
            </section>
        </main>
    );
}
