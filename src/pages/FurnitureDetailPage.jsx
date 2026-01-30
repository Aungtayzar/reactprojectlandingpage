import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import axios from "axios";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import banner4 from "../assets/img/banner/bannerfurnituredetail.jpg";
import {
    faArrowLeft,
    faBoxOpen,
    faShoppingCart,
    faSpinner,
    faStar,
    faTag,
} from "@fortawesome/free-solid-svg-icons";

function FunitureDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [added, setAdded] = useState(false);
    const [selectedImage, setSelectedImage] = useState(null);
    useEffect(() => {
        axios
            .get(`https://dummyjson.com/products/${id}`)
            .then((res) => {
                // console.log(res.data);
                setData(res.data);
                setLoading(false);
                setSelectedImage(res.data.thumbnail || res.data.images?.[0]);

                //check if prouduct already exists in localStorage
                const getcarts = JSON.parse(localStorage.getItem("cart")) || [];
                const exists = getcarts.find(
                    (getcart) => getcart.id == res.data.id,
                );

                if (exists) {
                    setAdded(true);
                }
            })
            .catch((err) => {
                console.err(`Error fetching product : ${err}`);
                setLoading(false);
            });
    }, [id]);

    function addToCardHandler() {
        // console.log("hay");

        const cartdatas = JSON.parse(localStorage.getItem("cart")) || [];
        const exists = cartdatas.find((cartdata) => cartdata.id == data.id);
        if (!exists) {
            //method 1 all datas + qty
            // cartdatas.push({ ...data, qty: 1 });
            // localStorage.setItem("cart", JSON.stringify(cartdatas));
            //method 2 : select only necessary fields to store in cart
            const cartitem = {
                thumbnail: data.thumbnail || data.images?.[0],
                id: data.id,
                title: data.title,
                description: data.description,
                price: data.price,
                qty: 1,
            };

            cartdatas.push(cartitem);
            localStorage.setItem("cart", JSON.stringify(cartdatas));
        }

        setAdded(true);
    }

    // Guard if data still missing
    if (loading)
        return (
            <div className="text-center py-5">
                <FontAwesomeIcon
                    icon={faSpinner}
                    spin
                    className="text-warning"
                />
                <p className="mt-2">Loading product...</p>
            </div>
        );

    if (!data) {
        return <p className="text-center text-danger">Product Not found</p>;
    }
    return (
        <main className="bg-light">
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

                {/* product card  */}
                <div className="row g-4">
                    {/* product image gallery  */}
                    <div className="col-md-6 text-center">
                        {/* product image gallery  */}
                        <div className="card shadow-sm p-3">
                            <img
                                src={selectedImage}
                                alt={data.title}
                                className=""
                                style={{
                                    maxHeight: "400px",
                                    objectFit: "contain",
                                }}
                            />
                        </div>
                        <div className="d-flex justify-content-center flex-wrap gap-2 my-3">
                            {data.images?.map((img, index) => (
                                <img
                                    key={index}
                                    src={img}
                                    alt=""
                                    className={`img-thumbnail ${
                                        selectedImage === img
                                            ? "border border-primary border-2"
                                            : ""
                                    } `}
                                    onClick={() => setSelectedImage(img)}
                                    style={{
                                        width: "80px",
                                        height: "80px",
                                        objectFit: "cover",
                                        cursor: "pointer",
                                    }}
                                />
                            ))}
                        </div>
                    </div>
                    {/* product info */}
                    <div className="col-md-6">
                        <h2>{data.title}</h2>
                        <p>Info</p>

                        <h4 className="text-success">
                            <FontAwesomeIcon icon={faTag} className="me-2" />
                            {data.price}
                        </h4>
                        <p>
                            <FontAwesomeIcon icon={faStar} className="me-2" />
                            <strong>{data.rating}</strong>/5
                        </p>
                        <p>
                            <FontAwesomeIcon
                                icon={faBoxOpen}
                                className="me-2"
                            />
                            Stock:{" "}
                            <span
                                className={
                                    data.stock > 0
                                        ? "text-success fw-bold"
                                        : "text-danger fw-bold"
                                }
                            >
                                {data.stock > 0
                                    ? `${data.stock} avaliable`
                                    : "Out of stock"}
                            </span>
                        </p>
                        <div className="d-flex gap-2 mt-3">
                            <button
                                type="button"
                                className="btn btn-dark"
                                onClick={addToCardHandler}
                                disabled={added}
                            >
                                {added ? "Added to Cart" : "Add to Cart"}
                            </button>
                            {added && (
                                <button
                                    type="button"
                                    className="btn btn-outline-primary"
                                    onClick={() => navigate("/carts")}
                                >
                                    <FontAwesomeIcon
                                        icon={faShoppingCart}
                                        className="me-2"
                                    />{" "}
                                    Go to Cart
                                </button>
                            )}
                        </div>
                    </div>
                </div>

                {/* Relative info  */}
                <div>
                    <h4>Product Details</h4>
                    <ul className="list-group">
                        <li className="list-group-item">
                            <strong>Brand : </strong> {data.brand}
                        </li>
                        <li className="list-group-item">
                            <strong>Category : </strong> {data.category}
                        </li>
                        <li className="list-group-item">
                            <strong>Discount : </strong>{" "}
                            {data.discountPercentage}% off
                        </li>
                    </ul>
                </div>
            </section>
        </main>
    );
}

export default FunitureDetailPage;
// 2GT
