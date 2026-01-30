import { useEffect, useState } from "react";
import "lightbox2/dist/css/lightbox.min.css";
import "lightbox2/dist/js/lightbox.min.js";
import Image1 from "../assets/img/gallery/image1.jpg";
import Image2 from "../assets/img/gallery/image2.jpg";
import Image3 from "../assets/img/gallery/image3.jpg";
import Image4 from "../assets/img/gallery/image4.jpg";
import Image5 from "../assets/img/gallery/image5.jpg";
import Image6 from "../assets/img/gallery/image6.jpg";
import Image7 from "../assets/img/gallery/image7.jpg";
import Image8 from "../assets/img/gallery/image8.jpg";
import Image9 from "../assets/img/gallery/image9.jpg";
// import $ from "jquery";

function Properties() {
    const properties = [
        { id: 1, image: Image1, category: "house", title: "Modern House" },
        { id: 2, image: Image2, category: "house", title: "Country House" },
        { id: 3, image: Image3, category: "house", title: "Modern House" },
        { id: 4, image: Image4, category: "decoration", title: "Living Room" },
        { id: 5, image: Image5, category: "decoration", title: "Bedroom" },
        { id: 6, image: Image6, category: "decoration", title: "Kitchen" },
        { id: 7, image: Image7, category: "furniture", title: "Sofa Set" },
        { id: 8, image: Image8, category: "furniture", title: "Dining Table" },
        { id: 9, image: Image9, category: "furniture", title: "Bed Frame" },
        { id: 10, image: Image1, category: "office", title: "Workspace" },
        { id: 11, image: Image2, category: "office", title: "Conference Room" },
        {
            id: 12,
            image: Image4,
            category: "office",
            title: "Executive Office",
        },
        {
            id: 13,
            image: Image6,
            category: "decoration",
            title: "Bedroom",
        },
        {
            id: 14,
            image: Image7,
            category: "decoration",
            title: "Living Room",
        },
        { id: 15, image: Image8, category: "house", title: "Country House" },
        { id: 16, image: Image9, category: "furniture", title: "Bed Frame" },
    ];

    const listfilters = ["all", "house", "decoration", "furniture", "office"];

    const [activeFilter, setActiveFilter] = useState("all");

    //Filter properties based on active or filter category
    const filterproperties =
        activeFilter === "all"
            ? properties
            : properties.filter(
                  (property) => property.category === activeFilter
              );

    useEffect(() => {
        // $(".titles").css("color", "red");
    }, []);

    return (
        <>
            {/* Start Property Section */}
            <section className="py-5">
                <div className="container-fluid">
                    {/* start title   */}
                    <div className="text-center">
                        <div className="col">
                            <h3 className="titles">Properties</h3>
                        </div>
                    </div>
                    {/* end title   */}

                    <ul className="list-inline text-center text-uppercase fw-bold">
                        {listfilters.map((listfilter, idx) => (
                            <li
                                key={idx}
                                className={`list-inline-item propertylists ${
                                    activeFilter === listfilter
                                        ? "activeitems"
                                        : ""
                                }`}
                                onClick={() => setActiveFilter(listfilter)}
                            >
                                {listfilter}
                                {listfilter !== "office" && (
                                    <span className="mx-3 mx-md-5 text-muted">
                                        /
                                    </span>
                                )}
                            </li>
                        ))}
                    </ul>

                    <div className="container-fluid">
                        <div className="d-flex flex-wrap justify-content-center">
                            {filterproperties.map((property) => (
                                <div
                                    key={property.id}
                                    className={`filters ${property.category}`}
                                >
                                    <a
                                        href={property.image}
                                        data-lightbox="property"
                                        data-title={property.title}
                                    >
                                        <img
                                            src={property.image}
                                            width="200"
                                            alt={property.title}
                                        />
                                    </a>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
            {/* End Property Section   */}
        </>
    );
}

export default Properties;

// 10HW
