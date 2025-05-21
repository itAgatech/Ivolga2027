import { Breadcrumb, Container } from "react-bootstrap";
import "./css/style.css";
import Title_block from "../../component/title_block";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useAppContext } from "../../route/Context";

export default function DataCollection() {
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
                "Настоящим в соответствии с Федеральным законом № 152-ФЗ «О персональных данных» от 27.07.2006 года Вы подтверждаете свое согласие на обработку персональных данных";
        if (metaOGTitle) metaOGTitle.content = 'Согласие на обработку персональных данных | Турбаза в Ульяновске "Иволга"';
        if (metaOGDescription)
            metaOGDescription.content =
                "Настоящим в соответствии с Федеральным законом № 152-ФЗ «О персональных данных» от 27.07.2006 года Вы подтверждаете свое согласие на обработку персональных данных";
        if (metaOGUrl) metaOGUrl.content = url;
        if (metaOGIMG) metaOGIMG.content = `https://xn--73-6kchf2awx.xn--p1ai/img/rent/houseComplex/prev.jpg`;

        // Обновляем заголовок страницы
        document.title = 'Согласие на обработку персональных данных | Турбаза в Ульяновске "Иволга"';
    }, []);
    return (
        <main className="dataCollection">
            <Container className="container-sm">
                <Breadcrumb className="breadcrumbs">
                    <Breadcrumb.Item href="/">Главная</Breadcrumb.Item>
                    <Breadcrumb.Item active>Согласие на обработку персональных данных</Breadcrumb.Item>
                </Breadcrumb>
            </Container>

            <section className="sect-us">
                <Container className="container-sm ">
                    <Title_block title={"Согласие на обработку персональных данных"} />
                    <div class="data_collection_content">
                        <p>
                            настоящим в соответствии с Федеральным законом № 152-ФЗ «О персональных данных» от 27.07.2006 года Вы подтверждаете свое
                            согласие на обработку обществом с ограниченной ответственностью «Иволга» персональных данных: сбор,
                            систематизацию, накопление, хранение, уточнение (обновление, изменение), использование исключительно в целях продажи
                            комбикормовой продукции, сбора статистических данных о количестве заявок посредством формы обратной связи на
                            сайте,информирования субъекта персональных данных об акциях, коммерческих предложениях посредством е-мейл рассылки.&nbsp;
                        </p>
                        
                        <p>
                            ООО «Иволга» гарантирует конфиденциальность получаемой информации. Обработка персональных данных
                            осуществляется в целях продажи комбикормовой продукции, сбора статистических данных о количестве заявок посредством формы
                            обратной связи на сайте,информирования субъекта персональных данных об акциях, коммерческих предложениях посредством
                            е-мейл рассылки.&nbsp;
                            
                            
                            Настоящее согласие распространяется на следующие Ваши персональные данные: фамилия, имя и отчество, адрес электронной
                            почты и контактный телефон.&nbsp;
                        </p>
                        
                        <p>
                            Срок действия согласия является неограниченным. Вы можете в любой момент отозвать настоящее согласие, направив письменное
                            уведомления на адрес: 432057, г. Ульяновск, ул. Оренбургская, 42а, с пометкой «Отзыв согласия на обработку персональных
                            данных».&nbsp;
                        </p>
                        
                        <p>
                            Обращаем ваше внимание, что отзыв согласия на обработку персональных данных влечёт за собой уничтожение записей,
                            содержащих ваши персональные данные, в системах обработки персональных данных ООО «Иволга», а также из базы
                            данных для е-мейл рассылки ООО «Иволга», что может сделать невозможным информирование субъекта персональных
                            данных об акциях, коммерческих предложениях ООО «Иволга»
                        </p>
                        
                        <p>
                            Настоящее согласие действует в течение всего периода хранения персональных данных, если иное не предусмотрено
                            законодательством Российской Федерации.
                        </p>
                    </div>
                </Container>
            </section>
        </main>
    );
}
