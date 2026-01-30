import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import banner4 from "../assets/img/banner/bannercheckout.jpg";
import { loadStripe } from "@stripe/stripe-js";
import {
    Elements,
    CardElement,
    useStripe,
    useElements,
} from "@stripe/react-stripe-js";
import axios from "axios";
import {
    faArrowLeft,
    faCreditCard,
    faMoneyBill,
    faShoppingCart,
    faStar,
    faTag,
    faTimes,
    faTrash,
    faTruck,
} from "@fortawesome/free-solid-svg-icons";
import { ToastContainer, toast } from "react-toastify";
const stripePromise = loadStripe(
    "pk_test_51SGLwgRulJ82grwGHklZS56ClwDQJkE4VFYOf5fXiNNzSvFx5zf7b18l40w3Ezab8SwblxNqop8EMr6kKLEotyQN00pWjq1iU7",
);
function CheckoutPage() {
    const navigate = useNavigate();
    const [carts, setCarts] = useState([]);
    const [form, setForm] = useState({
        fullname: "",
        email: "",
        phone: "",
        address: "",
        city: "",
        zip: "",
        country: "",
    });
    const [payment, setPayment] = useState("card");
    const [bankSlip, setBankSlip] = useState(null);
    const [slipPreview, setSlipPreview] = useState(null);

    // Cleanup object URL to avoid memory leaks
    useEffect(() => {
        return () => {
            if (slipPreview) URL.revokeObjectURL(slipPreview);
        };
    }, [slipPreview]);

    useEffect(() => {
        const getcarts = JSON.parse(localStorage.getItem("cart")) || [];
        setCarts(getcarts);
    }, []);

    const subtotal = carts.reduce(
        (sum, cart) => sum + cart.price * cart.qty,
        0,
    );
    const shpping = +subtotal < 300 ? 10 : 0;
    const tax = +(subtotal * 0.1).toFixed(2);
    const grandtotal = subtotal + shpping + tax;

    const changeHandler = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const placeholderHandler = async () => {
        if (carts.length == 0) {
            toast.error("Your cart is empty");
            return;
        }

        if (!form.fullname || !form.email || !form.phone || !form.address) {
            toast.error("Please fill in all required info");
            return;
        }

        const orderData = {
            orderId: "ORD-" + Date.now(),
            items: carts,
            subtotal,
            shpping,
            tax,
            grandtotal,
            paymentmethod: payment,
        };

        if (payment === "card") {
            //redirect to paynment gateway
            toast.info("Process with card payment below.");
        } else if (payment === "bank") {
            if (!bankSlip) {
                toast.error("Process upload your bank transfer slip.");
                return;
            }

            const formData = new FormData();
            formData.append("fullname", form.fullname);
            formData.append("email", form.email);
            formData.append("phone", form.phone);
            formData.append("address", form.address);
            formData.append("city", form.city);
            formData.append("zip", form.zip);
            formData.append("country", form.country);
            formData.append("grandtotal", grandtotal);
            formData.append("bankslip", bankSlip); // **** this name "bankslip" should match server side.

            try {
                const res = await axios.post(
                    `http://localhost:5000/api/payments/bank`,
                    formData,
                    { headers: { "Content-Type": "multipart/form-data" } },
                );
                toast.success(`Bank slip uploaded successfully!`);
                localStorage.removeItem("cart");
                setCarts([]);
                //Navigate to order success page with orderData
                navigate("/order-success", { state: { orderData } });
            } catch (error) {
                toast.error(`Upload failed. Please try again.!`);
                console.error(error);
            }
        } else if (payment === "cod") {
            //redirect to payment gateway
            toast.success(`Order pleased with Cash on Delivery!`);
            localStorage.removeItem("cart");
            setCarts([]);
            //Navigate to order success page with orderData
            navigate("/order-success", { state: { orderData } });
        } else {
            toast.info("Select a pyment method.");
            return;
        }

        // localStorage.removeItem("cart");
        // toast.success(
        //     `Order placed successfully! Total $ ${grandtotal.toFixed(
        //         2
        //     )} , Payment ${payment}`
        // );
        // setTimeout(() => {
        //     navigate("/");
        // }, 3000); //redirect to index after 3s
    };

    const removeHandler = (productid) => {
        const updatecart = carts.filter((cart) => cart.id !== productid);
        setCarts(updatecart);
        localStorage.setItem("cart", JSON.stringify(updatecart));
    };

    // Stripe Card Form Component
    const StripePaymentForm = ({ gdtotal, onSuccess }) => {
        const elements = useElements();
        const stripe = useStripe();
        const [loading, setLoading] = useState(false);
        if (!stripe || !elements) return;
        const submitHandler = async (e) => {
            e.preventDefault();
            setLoading(true); // start loading
            try {
                const { data } = await axios.post(
                    `http://localhost:5000/create-payment-intent`,
                    {
                        amount: gdtotal,
                    },
                );
                const result = await stripe.confirmCardPayment(
                    data.clientScrect,
                    {
                        payment_method: {
                            card: elements.getElement(CardElement),
                        },
                    },
                );
                console.log(result);
                if (result.error) {
                    toast.error(result.error.message);
                } else if (result.paymentIntent.status === "succeeded") {
                    toast.success("Payment Successful!");
                    onSuccess();
                }
            } catch (err) {
                toast.error(`Payment failed. Please try again!`);
                console.log(err);
            } finally {
                setLoading(false); //stop loading
            }
        };

        return (
            <form onSubmit={submitHandler} className="mt-3">
                <CardElement className="form-control p-3 mb-3 border" />
                <button
                    type="submit"
                    className="w-100 btn btn-success d-flex justify-content-center align-items-center"
                    disabled={loading}
                >
                    {loading ? (
                        <>
                            <div className="spinner-border spinner-border-sm me-2"></div>{" "}
                            Processing...
                        </>
                    ) : (
                        <>Pay ${grandtotal.toFixed(2)}</>
                    )}
                </button>
            </form>
        );
    };

    const qtychangeHandler = (productid, delta) => {
        const updatecart = carts.map((cart) =>
            cart.id === productid
                ? { ...cart, qty: Math.max(1, (cart.qty || 1) + delta) }
                : cart,
        );
        setCarts(updatecart);
        localStorage.setItem("cart", JSON.stringify(updatecart));
    };

    const bankslipHandler = (e) => {
        const file = e.target.files[0];
        if (file) {
            setBankSlip(file);
            setSlipPreview(URL.createObjectURL(file));
        }
    };

    return (
        <main className="bg-light">
            {" "}
            <ToastContainer />
            {/* Banner  */}
            <section
                className="d-flex text-white justify-content-center align-items-center"
                style={{
                    minHeight: "70vh",
                    backgroundImage: `url(${banner4})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat",
                }}
            >
                <div className="container bg-dark opacity-75 rounded text-center ">
                    <h1 className="display-6">Furniture Collection</h1>
                    <p className="lead">
                        Discover modern, stylish and comfortable furniture for
                        your home.
                    </p>
                </div>
            </section>
            <section className="container py-5">
                <button
                    type="button"
                    className="btn btn-outline-secondary mb-4"
                    onClick={() => navigate(-1)}
                >
                    <FontAwesomeIcon icon={faArrowLeft} />
                    Back
                </button>

                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h4>
                        <FontAwesomeIcon
                            icon={faShoppingCart}
                            className="me-2"
                        />{" "}
                        Checkout
                    </h4>
                </div>

                <div className="row">
                    <div className="col-md-7">
                        {/* shipping Form  */}
                        <div className="card shadow-sm mb-3">
                            <div className="card-body">
                                <h5 className="mb-3">
                                    <FontAwesomeIcon icon={faTruck} /> Shipping
                                    Information
                                </h5>
                                <form action="" method="">
                                    <div className="row g-3">
                                        <div className="col-md-6">
                                            <label
                                                htmlFor="fullname"
                                                className="form-label"
                                            >
                                                Full Name
                                            </label>
                                            <input
                                                type="text"
                                                name="fullname"
                                                id="fullname"
                                                className="form-control"
                                                value={form.fullname}
                                                onChange={changeHandler}
                                                required
                                            />
                                        </div>

                                        <div className="col-md-6">
                                            <label
                                                htmlFor="email"
                                                className="form-label"
                                            >
                                                Email *
                                            </label>
                                            <input
                                                type="email"
                                                name="email"
                                                id="email"
                                                className="form-control"
                                                value={form.email}
                                                onChange={changeHandler}
                                                required
                                            />
                                        </div>

                                        <div className="col-md-6">
                                            <label
                                                htmlFor="phone"
                                                className="form-label"
                                            >
                                                Phone *
                                            </label>
                                            <input
                                                type="text"
                                                name="phone"
                                                id="phone"
                                                className="form-control"
                                                value={form.phone}
                                                onChange={changeHandler}
                                                required
                                            />
                                        </div>

                                        <div className="col-md-12">
                                            <label
                                                htmlFor="address"
                                                className="form-label"
                                            >
                                                Address
                                            </label>
                                            <input
                                                type="text"
                                                name="address"
                                                id="address"
                                                className="form-control"
                                                value={form.address}
                                                onChange={changeHandler}
                                            />
                                        </div>

                                        <div className="col-md-4">
                                            <label
                                                htmlFor="city"
                                                className="form-label"
                                            >
                                                City
                                            </label>
                                            <input
                                                type="text"
                                                name="city"
                                                id="city"
                                                className="form-control"
                                                value={form.city}
                                                onChange={changeHandler}
                                            />
                                        </div>

                                        <div className="col-md-4">
                                            <label
                                                htmlFor="zip"
                                                className="form-label"
                                            >
                                                Zip Code
                                            </label>
                                            <input
                                                type="text"
                                                name="zip"
                                                id="zip"
                                                className="form-control"
                                                value={form.zip}
                                                onChange={changeHandler}
                                            />
                                        </div>

                                        <div className="col-md-4">
                                            <label
                                                htmlFor="country"
                                                className="form-label"
                                            >
                                                Country
                                            </label>
                                            <input
                                                type="text"
                                                name="country"
                                                id="country"
                                                className="form-control"
                                                value={form.country}
                                                onChange={changeHandler}
                                            />
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>

                        {/* payment method  */}

                        <div className="card shadow-sm mb-4">
                            <div className="card-body">
                                <h5>
                                    <FontAwesomeIcon
                                        icon={faCreditCard}
                                        className="me-2"
                                    />
                                    Payment Method
                                </h5>
                                {/* {Radio buttons} */}
                                {["card", "bank", "cod"].map((method) => (
                                    <div className="form-check" key={method}>
                                        <input
                                            type="radio"
                                            name="payment"
                                            id={`payment-${method}`}
                                            className="form-check-input"
                                            value={method}
                                            onChange={(e) =>
                                                setPayment(e.target.value)
                                            }
                                        />{" "}
                                        <label
                                            htmlFor={`payment-${method}`}
                                            className="form-check-label"
                                        >
                                            {method === "card"
                                                ? "Credit / Debit Card"
                                                : method === "bank"
                                                  ? "Bank Transfer"
                                                  : "Cash on Delivery"}
                                        </label>
                                    </div>
                                ))}

                                {/* show / hide card form  */}
                                {payment === "card" && (
                                    <Elements stripe={stripePromise}>
                                        <StripePaymentForm
                                            gdtotal={grandtotal}
                                            onSuccess={() => {
                                                const orderData = {
                                                    orderId:
                                                        "ORD-" + Date.now(),
                                                    items: carts,
                                                    subtotal,
                                                    shpping,
                                                    tax,
                                                    grandtotal,
                                                    paymentmethod: payment,
                                                };
                                                localStorage.removeItem("cart");
                                                setCarts([]);
                                                //Navigate to order success page with orderData
                                                navigate("/order-success", {
                                                    state: { orderData },
                                                });
                                            }}
                                        />
                                    </Elements>
                                )}

                                {/* show / hide bank transfer form  */}
                                {payment === "bank" && (
                                    <div className="border p-3 rounded bg-light p-3">
                                        <h6>Bank Transfer Instructions</h6>
                                        <p className="txt-muted mb-2">
                                            Please transfer the total amount to
                                            our bank accout:
                                        </p>
                                        <ul>
                                            <li>
                                                <strong>Bank:</strong> KBZ Pay
                                            </li>
                                            <li>
                                                <strong>Kpay Name:</strong>{" "}
                                                DataLand Co.,Ltd.
                                            </li>
                                            <li>
                                                <strong>Kpay No:</strong>{" "}
                                                09888776655
                                            </li>
                                        </ul>
                                        <hr />
                                        <label
                                            htmlFor=""
                                            className="form-label fw-bold"
                                        >
                                            Upload Payment Slip *{" "}
                                        </label>
                                        <input
                                            type="file"
                                            className="form-control mb-3"
                                            onChange={bankslipHandler}
                                            accept="image/*,application/pdf"
                                        />
                                        {slipPreview && (
                                            <div className="mb-1">
                                                <p className="mb-1">Preview:</p>
                                                {bankSlip?.type?.startsWith(
                                                    "image/",
                                                ) ? (
                                                    <img
                                                        src={slipPreview}
                                                        className="img-fluid rounded border"
                                                        style={{
                                                            maxHeight: "250px",
                                                            objectFit:
                                                                "contain",
                                                        }}
                                                        alt="bank slip preview"
                                                    />
                                                ) : (
                                                    <a
                                                        href={slipPreview}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="btn btn-outline-primary btn-sm"
                                                    >
                                                        Open uploaded file
                                                    </a>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="col-md-5">
                        <div className="card shadow-sm mb-4">
                            <div className="card-body">
                                <h5 className="mb-3">Order Summary</h5>
                                <ul className="list-group mb-3">
                                    {carts.map((cart, index) => (
                                        <li
                                            className="list-group-item d-flex justify-content-between"
                                            key={cart.id}
                                        >
                                            <div>
                                                <h6 className="my-0">
                                                    <span className="me-2">
                                                        {index + 1}.
                                                    </span>
                                                    {cart.title}
                                                </h6>

                                                {/* Qty control  */}
                                                <div className="d-flex align-items-center mt-2">
                                                    <button
                                                        type="button"
                                                        className="btn btn-sm btn-outline-dark rounded-circle d-flex justify-content-center align-items-center"
                                                        style={{
                                                            width: "20px",
                                                            height: "20px",
                                                        }}
                                                        onClick={() =>
                                                            qtychangeHandler(
                                                                cart.id,
                                                                -1,
                                                            )
                                                        }
                                                    >
                                                        {" "}
                                                        -{" "}
                                                    </button>
                                                    <small className="font-bold mx-2">
                                                        Qty : {cart.qty}
                                                    </small>
                                                    <button
                                                        type="button"
                                                        className="btn btn-sm btn-outline-dark rounded-circle d-flex justify-content-center align-items-center"
                                                        style={{
                                                            width: "20px",
                                                            height: "20px",
                                                        }}
                                                        onClick={() =>
                                                            qtychangeHandler(
                                                                cart.id,
                                                                +1,
                                                            )
                                                        }
                                                    >
                                                        {" "}
                                                        +{" "}
                                                    </button>
                                                </div>
                                            </div>
                                            <div>
                                                <span>
                                                    ${" "}
                                                    {(
                                                        cart.price * cart.qty
                                                    ).toFixed(2)}
                                                </span>
                                                <button
                                                    type="button"
                                                    className="btn btn-link text-sm ms-2"
                                                    onClick={() =>
                                                        removeHandler(cart.id)
                                                    }
                                                >
                                                    <FontAwesomeIcon
                                                        icon={faTimes}
                                                    />
                                                </button>
                                            </div>
                                        </li>
                                    ))}

                                    <li className="list-group-item d-flex justify-content-between">
                                        <strong>Subtotal</strong>
                                        <span>$ {subtotal}</span>
                                    </li>

                                    <li className="list-group-item d-flex justify-content-between">
                                        <strong>Shipping</strong>
                                        <span>
                                            {shpping === 0
                                                ? "Free"
                                                : `${shpping}`}
                                        </span>
                                    </li>

                                    <li className="list-group-item d-flex justify-content-between">
                                        <strong>Tax (10%)</strong>
                                        <span>$ {tax.toFixed(2)}</span>
                                    </li>

                                    <li className="list-group-item d-flex justify-content-between">
                                        <strong>Grand total</strong>
                                        <span>$ {grandtotal.toFixed(2)}</span>
                                    </li>
                                </ul>
                                {/* button hide when "card" selected  */}
                                {payment !== "card" && (
                                    <button
                                        type="button"
                                        className="btn btn-dark w-100"
                                        onClick={placeholderHandler}
                                    >
                                        <FontAwesomeIcon
                                            icon={faMoneyBill}
                                            className="me-2"
                                        />
                                        {payment === "bank"
                                            ? "Pay with Bank"
                                            : payment === "cod"
                                              ? "Place Order"
                                              : "Select Payment Method"}
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}

export default CheckoutPage;
// 9PG
