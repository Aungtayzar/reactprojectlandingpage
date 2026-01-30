import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import phoneicon from "../assets/img//icon/phoneicon.png";
function Quote() {
    return (
        <>
            <section>
                <div class="container">
                    <div class="quotes">
                        <div class="infos">
                            <div class="me-5">
                                <img
                                    src={phoneicon}
                                    class="phoneicons"
                                    alt="phoneicon"
                                />
                            </div>
                            <div class="text-light">
                                <h2 class="fw-bold text-uppercase">
                                    Request A Free Quote
                                </h2>
                                <p class="lead">
                                    Get answers and advice from people you want
                                    it from.
                                </p>
                            </div>
                        </div>

                        <div>
                            <a
                                href="tel:09422042225"
                                className="btn btn-calls "
                            >
                                Call Now
                                <FontAwesomeIcon
                                    icon="fa-solid fa-phone-flip"
                                    className="ms-2"
                                />
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default Quote;
