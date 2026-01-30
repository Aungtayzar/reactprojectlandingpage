import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router";
function Footer() {
    return (
        <>
            {" "}
            <footer class="bg-dark px-5">
                <div class="container-fluid">
                    <div class="row text-light py-4">
                        <div class="col-md-3 col-sm-6">
                            <h5 class="mb-3">
                                <img
                                    src="./assets/img/fav/favicon.png"
                                    width="70"
                                    alt="footericon"
                                />{" "}
                                About PLANNCO
                            </h5>
                            <p class="small">
                                Lorem Ipsum is simply dummy text of the printing
                                and typesetting industry. Lorem Ipsum has been
                                the industry's standard dummy text ever since
                                the 1500s, when an unknown printer took a galley
                                of type and scrambled it to make a type specimen
                                book.
                            </p>
                        </div>

                        <div class="col-md-3 col-sm-6">
                            <h5 class="mb-3">Visit Us</h5>
                            <ul class="list-unstyled">
                                <li>
                                    <Link to="/" class="footerlinks">
                                        Home
                                    </Link>
                                </li>
                                <li>
                                    <Link to="abouts" class="footerlinks">
                                        About
                                    </Link>
                                </li>
                                <li>
                                    <Link to="properties" class="footerlinks">
                                        Properties
                                    </Link>
                                </li>
                                <li>
                                    <Link to="services" class="footerlinks">
                                        Services
                                    </Link>
                                </li>
                                <li>
                                    <Link to="customers" class="footerlinks">
                                        Customers
                                    </Link>
                                </li>
                                <li>
                                    <Link to="furnitures" class="footerlinks">
                                        Furniture
                                    </Link>
                                </li>
                                <li>
                                    <Link to="contacts" class="footerlinks">
                                        Contact
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        <div class="col-md-3 col-sm-6">
                            <h5 class="mb-3">Need Help ?</h5>
                            <ul class="list-unstyled">
                                <li>
                                    <a
                                        href="javascipt:void(0);"
                                        class="footerlinks"
                                    >
                                        Customer Service
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="javascipt:void(0);"
                                        class="footerlinks"
                                    >
                                        Online Chat
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="javascipt:void(0);"
                                        class="footerlinks"
                                    >
                                        Support
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="javascipt:void(0);"
                                        class="footerlinks"
                                    >
                                        info@plannco.com
                                    </a>
                                </li>
                            </ul>
                        </div>

                        <div class="col-md-3 col-sm-6">
                            <h5 class="mb-3">Contact Us</h5>
                            <ul class="list-unstyled">
                                <li>
                                    <a
                                        href="javascipt:void(0);"
                                        class="nav-link"
                                    >
                                        l-9/19(A),60 Street, Between Theik Pan
                                        Street And, Aung San St, Mandalay.
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="javascipt:void(0);"
                                        class="nav-link"
                                    >
                                        Phone: +95 9 4220 42225 / +95 9 4220
                                        42242
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div class="text-light border-top  d-flex justify-content-between pt-4">
                        <p>
                            &copy; <span id="getyear">2000</span> Copyright.
                            Inc,ALl rights reserved.
                        </p>
                        <ul class="list-unstyled d-flex">
                            <li>
                                <a href="javascript:void(0);" class="nav-link">
                                    <FontAwesomeIcon icon="fa-brands fa-square-x-twitter" />
                                </a>
                            </li>
                            <li class="ms-3">
                                <a href="javascript:void(0);" class="nav-link">
                                    <FontAwesomeIcon icon="fa-brands fa-square-instagram" />
                                </a>
                            </li>
                            <li class="ms-3">
                                <a href="javascript:void(0);" class="nav-link">
                                    <FontAwesomeIcon icon="fa-brands fa-square-facebook" />
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </footer>
        </>
    );
}

export default Footer;
