import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import banner3 from "../assets/img/banner/banner3.jpg";
import { useEffect, useState } from "react";
function AboutPage() {
    const [whyChooseUs, setWhyChooseUs] = useState([]);
    const [coreValues, setCoreValues] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchAboutUs = async () => {
            try {
                const response = await fetch(
                    "http://localhost:5000/api/aboutus"
                );
                console.log(response);
                if (!response.ok) {
                    throw new Error("Network response was not ok");
                }
                const data = await response.json();
                console.log(data);
                setWhyChooseUs(data.whyChooseUs);
                setCoreValues(data.coreValues);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };
        fetchAboutUs();
    }, []);
    if (loading) {
        return <p className="text-center text-light py-5">Loading...</p>;
    }

    if (error) {
        return <p className="text-center text-light py-5">Error : {error}</p>;
    }
    return (
        <main className="bg-dark text-light">
            {/* Banner  */}
            <section
                className="d-flex justify-content-center align-items-center"
                style={{
                    minHeight: "70vh",
                    backgroundImage: `url(${banner3})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat",
                }}
            >
                <div className="container bg-dark opacity-75 rounded text-center ">
                    <h1 className="display-6">About Our Company</h1>
                    <p className="lead">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        Molestiae, suscipit. Maxime
                    </p>
                </div>
            </section>

            <section className="py-5">
                <div className="cocntainer text-center">
                    <h3 className="mb-4">Why Choose Us?</h3>
                    <div className="row">
                        {whyChooseUs.map((item, idx) => (
                            <div className="col-md-4 mb-4" key={idx}>
                                <div className="display-4 mb-3">
                                    <FontAwesomeIcon
                                        icon={item.icon}
                                        className="text-warning"
                                    />
                                </div>
                                <h5>{item.title}</h5>
                                <p>{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-secondary py-5">
                <div className="container text-center">
                    <h3>Our Core Values</h3>
                    <div className="row">
                        {coreValues.map((item, idx) => (
                            <div className="col-md-3 mb-4" key={idx}>
                                <div className="bg-dark rounded shadow h-100 p-3">
                                    <h5>{item.title}</h5>
                                    <p>{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}

export default AboutPage;

//7AP
