import service1 from "../assets/img/icon/services1.png";
import service2 from "../assets/img/icon/services2.png";
import service3 from "../assets/img/icon/services3.png";
import service4 from "../assets/img/icon/services4.png";
import service5 from "../assets/img/icon/services5.png";
import service6 from "../assets/img/icon/services6.png";

function Furniture() {
    const services = [
        {
            id: 1,
            image: service1,
            title: "Fast service",
            description:
                "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has beenthe industry. ",
        },
        {
            id: 2,
            image: service2,
            title: "Secure payments",
            description:
                "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has beenthe industry. ",
        },
        {
            id: 3,
            image: service3,
            title: "Expert team",
            description:
                "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has beenthe industry. ",
        },
        {
            id: 4,
            image: service4,
            title: "Affordable services",
            description:
                "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has beenthe industry. ",
        },
        {
            id: 5,
            image: service5,
            title: "90 Days warranty",
            description:
                "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has beenthe industry. ",
        },
        {
            id: 6,
            image: service6,
            title: "Award winning",
            description:
                "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has beenthe industry. ",
        },
    ];
    return (
        <>
            <section class="bg-light text-center py-3">
                <div class="container">
                    {/* start title   */}
                    <div class="text-center">
                        <div class="col">
                            <h3 class="titles">Furniture Services</h3>
                            <p class="lead">
                                Lorem Ipsum is simply dummy text of the printing
                                and typesetting industry. Lorem Ipsum has been
                                the industry.
                            </p>
                        </div>
                    </div>
                    {/* end title   */}

                    <div class="row furicons">
                        {services.map((service) => (
                            <div key={service.id} className="col-md-4">
                                <img src={service.image} alt="services1" />
                                <h4>{service.title}</h4>
                                <p>{service.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}

export default Furniture;

// 24FN
