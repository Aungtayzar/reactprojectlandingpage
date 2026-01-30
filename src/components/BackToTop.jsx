import { faArrowUp } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect, useState } from "react";

function BackToTop() {
    const [visible, setVisible] = useState(false);
    useEffect(() => {
        const togglevisibility = () => {
            setVisible(window.scrollY > 300);
        };

        window.addEventListener("scroll", togglevisibility);
        return () => window.removeEventListener("scroll", togglevisibility);
    }, []);

    const scrolltotop = () => {
        window.scrollTo({
            top: 0,
            behavior: "auto",
        });
    };

    return (
        visible && (
            <div className="fixed-bottom">
                <a onClick={scrolltotop} className="btn-backtotops">
                    <FontAwesomeIcon icon={faArrowUp} />
                </a>
            </div>
        )
    );
}

export default BackToTop;
