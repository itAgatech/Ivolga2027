import { useEffect, useState } from "react";
import "./css/style.css";

const CookieConsent = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        if (!getCookie("cookie_consent")) {
            setIsVisible(true);
        }
    }, []);

    const handleAccept = () => {
        setCookie("cookie_consent", "accepted", 365);
        setIsVisible(false);
    };

    const setCookie = (name, value, days) => {
        const date = new Date();
        date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
        const expires = "expires=" + date.toUTCString();
        document.cookie = name + "=" + value + ";" + expires + ";path=/";
    };

    const getCookie = (name) => {
        const cookieName = name + "=";
        const decodedCookie = decodeURIComponent(document.cookie);
        const cookieArray = decodedCookie.split(";");

        for (let i = 0; i < cookieArray.length; i++) {
            let cookie = cookieArray[i];
            while (cookie.charAt(0) === " ") {
                cookie = cookie.substring(1);
            }
            if (cookie.indexOf(cookieName) === 0) {
                return cookie.substring(cookieName.length, cookie.length);
            }
        }
        return "";
    };

    return (
        isVisible && (
            <div id="cookie-consent" className="cookie-consent">
                <p>Этот сайт использует cookie для улучшения пользовательского опыта. Продолжая использовать сайт, вы соглашаетесь с этим.</p>
                <button id="accept-cookie" className="button" onClick={handleAccept}>
                    Принять
                </button>
            </div>
        )
    );
};

export default CookieConsent;
