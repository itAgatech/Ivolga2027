import {
    Button,
    CloseButton,
    Modal,
} from "react-bootstrap";
import "./css/style.css";
import { InputMask } from "@react-input/mask";

function ModalForm(params) {
    return (
        <Modal
            
            className={"popupFos"}
            {...params}
            size="xl"
            aria-labelledby="contained-modal-title-vcenter"
            centered
        >
            <div className="popupFos_content">
                <div className="popupFos_content_header flex">
                    <a
                        className="popupFos_content_header_logo"
                        href=""
                    >
                        <img src="/logo.png" alt="" />
                    </a>
                    <a
                        className="popupFos_content_header_local flex t18"
                        href="http://"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <img
                            src="/img/icon/local.svg"
                            alt=""
                        />
                        Оренбургская ул., 42А
                    </a>
                </div>
                <form
                    className="popupFos_content_form"
                    action=""
                >
                    <h3 className="h3">Связаться с нами</h3>
                    <input
                        name="name"
                        className="inp_t t16"
                        type="text"
                        placeholder="Имя*"
                        required
                    />

                    <InputMask
                        mask="+_ (___) ___-__-__"
                        placeholder="Телефон*"
                        name="tel"
                        required
                        className="inp_t t16"
                        replacement={{ _: /\d/ }}
                    />
                    <textarea
                        className="inp_t t16"
                        name="masseg"
                        id=""
                        placeholder="Сообщение"
                    ></textarea>
                    <p className="t14">
                        Оставляя контактные данные Вы даёте
                        право на их обработку. Ваши данные
                        не передаются третьим лицам.
                    </p>
                    <div className="flex">
                        <button
                            type="submmit"
                            className="button t16"
                        >
                            заказать звонок
                        </button>
                    </div>
                </form>
            </div>
            <div className="popupFos_fonImg">
                {" "}
                <CloseButton
                    onClick={params.onHide}
                />
            </div>
        </Modal>
    );
}

export default ModalForm;
