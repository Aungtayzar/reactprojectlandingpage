import banner4 from "../assets/img/banner/bannercontact.jpg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useDispatch, useSelector } from "react-redux";
import { fetchClientsays } from "../store/clientsaySlice";
import { submitContactForm, resetFormState } from "../store/contactFormSlice";
import { useEffect, useState } from "react";
function ContactPage() {
    const {
        loading: clientsayLoading = false,
        error: clientsayError = null,
        datas = [],
    } = useSelector((state) => state.customersays || {});
    const {
        loading: formLoading = false,
        error: formError = null,
        successMessage = null,
    } = useSelector((state) => state.contactforms || {});

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });
    const dispatch = useDispatch();
    const changeHandler = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };
    const submitHandler = (e) => {
        e.preventDefault();
        dispatch(submitContactForm(formData));
    };

    useEffect(
        function () {
            dispatch(fetchClientsays());

            if (successMessage) {
                setFormData({ name: "", email: "", message: "" });
                setTimeout(() => dispatch(resetFormState()), 5000);
            }
        },
        [dispatch, successMessage],
    );

    return (
        <main className="bg-dark text-light">
            {/* Banner  */}
            <section
                className="d-flex justify-content-center align-items-center"
                style={{
                    minHeight: "70vh",
                    backgroundImage: `url(${banner4})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat",
                }}
            >
                <div className="container bg-dark opacity-75 rounded text-center ">
                    <h1 className="display-6">Let's Connect</h1>
                    <p className="lead">
                        Have questions ? Our team is here to help!
                    </p>
                </div>
            </section>

            <section className="bg-black text-light py-5">
                <div className="cocntainer">
                    <div className="text-center mb-5">
                        <h3 className="mb-4 fw-bold">What Our Clients Say?</h3>
                        <p className="lead">
                            Trusted by thousands of customers worldwide
                        </p>
                    </div>

                    {clientsayLoading && (
                        <p className="text-light text-center">Loading...</p>
                    )}
                    {clientsayError && (
                        <p className="text-danger text-center">
                            Error : {clientsayError}
                        </p>
                    )}

                    <div className="row g-4">
                        {datas.map((data, idx) => (
                            <div className="col-lg-4 " key={idx}>
                                <div className="card h-100 bg-dark border-light border-1 rounded-3">
                                    <div className="card-body p-4">
                                        <div className="d-flex align-items-center mb-4">
                                            <img
                                                src={`https://randomuser.me/api/portraits/${
                                                    data.gender === "male"
                                                        ? "men"
                                                        : "women"
                                                }/${data.avaterId}.jpg `}
                                                className="rounded-circle me-3"
                                                width="60"
                                                height="60"
                                                alt={data.name}
                                                onError={(e) => {
                                                    e.currentTarget.onerror =
                                                        null;
                                                    e.currentTarget.src =
                                                        "https://via.placeholder.com/60?text=User";
                                                }}
                                            />
                                            <div>
                                                <h5 className="text-light mb-0">
                                                    {data.name}
                                                </h5>
                                                <p className="text-light mb-0">
                                                    {data.role}
                                                </p>
                                            </div>
                                        </div>
                                        <p className="card-text text-light">
                                            {data.feedback}
                                        </p>
                                        <div className="text-warning ">
                                            {Array.from(
                                                {
                                                    length: Math.floor(
                                                        data.rating,
                                                    ),
                                                },
                                                (_, index) => (
                                                    <FontAwesomeIcon
                                                        icon={["fas", "star"]}
                                                        key={index}
                                                    />
                                                ),
                                            )}

                                            {data.rating % 1 !== 0 && (
                                                <FontAwesomeIcon
                                                    icon={[
                                                        "fas",
                                                        "star-half-alt",
                                                    ]}
                                                />
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-light text-dark py-5">
                <div className="container">
                    <h3 className="text-center mb-5">Send Us a Message</h3>
                    <div className="row justify-content-center">
                        <div className="col-md-8 ">
                            <form onSubmit={submitHandler} action="">
                                <div className="row">
                                    <div className="col-md-6 mb-3 ">
                                        <label
                                            htmlFor="name"
                                            className="form-label"
                                        >
                                            Your Name
                                        </label>
                                        <input
                                            type="text"
                                            name="name"
                                            id="name"
                                            className="form-control form-control-sm"
                                            value={formData.name}
                                            onChange={changeHandler}
                                            placeholder="Enter your name"
                                            autoFocus
                                        />
                                    </div>

                                    <div className="col-md-6 mb-3 ">
                                        <label
                                            htmlFor="email"
                                            className="form-label"
                                        >
                                            Your Email
                                        </label>
                                        <input
                                            type="text"
                                            name="email"
                                            id="email"
                                            className="form-control form-control-sm"
                                            value={formData.email}
                                            onChange={changeHandler}
                                            placeholder="Enter your email"
                                        />
                                    </div>

                                    <div className=" mb-3 ">
                                        <label
                                            htmlFor="message"
                                            className="form-label"
                                        >
                                            Your Messge
                                        </label>
                                        <textarea
                                            name="message"
                                            id="message"
                                            className="form-control form-control-sm"
                                            onChange={changeHandler}
                                            rows="5"
                                            value={formData.message}
                                            placeholder="Write your message here... "
                                        ></textarea>
                                    </div>
                                    {formLoading && (
                                        <p className="text-primary">
                                            Loading....
                                        </p>
                                    )}
                                    {formError && (
                                        <p className="text-primary">
                                            Error: {formError}
                                        </p>
                                    )}

                                    {successMessage && (
                                        <p className="text-success">
                                            {successMessage}
                                        </p>
                                    )}
                                    <div className="text-end">
                                        <button
                                            type="submit"
                                            className="btn btn-primary px-4"
                                        >
                                            Send Message
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            <section>
                <div className="container-fluid p-0">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3819.480345178309!2d96.12888607577048!3d16.802510119389638!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTbCsDQ4JzA5LjAiTiA5NsKwMDcnNTMuMyJF!5e0!3m2!1sen!2smm!4v1755188267826!5m2!1sen!2smm"
                        width="100%"
                        height="300"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                </div>
            </section>
        </main>
    );
}

export default ContactPage;
