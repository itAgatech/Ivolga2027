import { Carousel, Container } from "react-bootstrap";
import "./css/style.css";
import Title_block from "../title_block";

export default function Aboutus(params) {
    return (
        <section id="aboutus" className="aboutus sect-basa">
            <Container className="container-sm">
                    <Title_block
                        title={
                            <>
                                <span>
                                    База отдыха “Иволга”
                                </span>{" "}
                                - это <br />
                                сочетание неповторимой{" "}
                                <br />
                                красоты Волги <br />
                            </>
                        }
                        discription={
                            <p className="t16 flex">
                                <span>
                                    Территория базы
                                    находится в окружении
                                    соснового бора:
                                    чистейший воздух,
                                    тишина, прекрасные
                                    лесные пейзажи и 10
                                    метров до берега реки. А
                                    какой у нас вид на
                                    Волгу!
                                </span>
                                <span>
                                    Этой красотой можно
                                    любоваться бесконечно! И
                                    в любое время года!
                                    Поэтому, Иволга,
                                    является излюбленным
                                    местом отдыха горожан и
                                    гостей нашего города!
                                </span>
                            </p>
                        }
                        type={'О нас'}
                    />
                  


                <div className="aboutus_content">
                    <div className="aboutus_content_item i-1">
                        <h3 className="h3">РАСПОЛОЖЕНИЕ</h3>
                        <p className="t16">
                            Расположен в черте города в
                            Заволжском районе г.Ульяновска
                        </p>
                    </div>
                    <div className="aboutus_content_item i-2">
                        <h3 className="h3">досуг</h3>
                        <p className="t16">
                            Свой собственный пляж на берегу
                            р. Волги
                        </p>
                    </div>
                    <div className="aboutus_content_item i-3">
                        <h3 className="h3">досуг</h3>
                        <p className="t16">
                            Свой собственный пляж на берегу
                            р. Волги
                        </p>
                    </div>
                    <div className="aboutus_content_item i-4">
                        <h3 className="h3">досуг</h3>
                        <p className="t16">
                            Свой собственный пляж на берегу
                            р. Волги
                        </p>
                    </div>
                </div>
            </Container>
        </section>
    );
}
