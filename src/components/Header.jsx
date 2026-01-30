import { Link } from "react-router";
import NavBar from "./NavBar";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
function Header() {
    return (
        <>
            <header>
                {/* <NavBar /> */}
                <div class="text-light text-center text-md-end banners">
                    <h1 class="display-4 bannerheaders">
                        Welcome to
                        <span class="display-3 text-uppercase">
                            Plannco
                        </span>{" "}
                        Home Decoration Co.,Ltd
                    </h1>
                    <p class="lead bannerparagraphs">
                        Lorem Ipsum is simply dummy text of the printing and
                        typesetting industry.
                    </p>
                </div>
                {/* End Banner */}
            </header>
        </>
    );
}

export default Header;
