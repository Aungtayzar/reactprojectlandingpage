import { useEffect, useState } from "react";

function Clients() {
    const [clientImages, setClientImages] = useState({});
    useEffect(() => {
        const importclientimages = async () => {
            try {
                const imageModules = await Promise.all([
                    import("../assets/img/clients/client1.png"),
                    import("../assets/img/clients/client2.png"),
                    import("../assets/img/clients/client3.png"),
                    import("../assets/img/clients/client4.png"),
                    import("../assets/img/clients/client5.png"),
                ]);
                // console.log(imageModules); //(6)[Module, Module, Module, Module, Module, Module]
                // console.log(imageModules[0].default); ///src/assets/img/gallery/image1.jpg
                // console.log(Object.entries(clientImages));

                setClientImages({
                    client1: imageModules[0].default,
                    client2: imageModules[1].default,
                    client3: imageModules[2].default,
                    client4: imageModules[3].default,
                    client5: imageModules[4].default,
                });
            } catch (err) {
                console.error("Error loading client images : ", err);
            }
        };

        importclientimages();

        // console.log(import("../assets/img/gallery/image6.jpg"));
    }, []);

    if (Object.keys(clientImages).length === 0) {
        return (
            <div className="text-center py-5">Loading client images....</div>
        );
    }

    return (
        <>
            <section className="p-3">
                <div className="container-fluid">
                    {/* start title   */}
                    <div className="text-center">
                        <div className="col">
                            <h3 className="titles">Satisfied Clients</h3>
                            <p className="lead">
                                Lorem Ipsum is simply dummy text of the printing
                                and typesetting industry. Lorem Ipsum has been
                                the industry.
                            </p>
                        </div>
                    </div>
                    {/* end title   */}

                    <div className="row">
                        <div className="col-md-12">
                            <ul className="clientlists">
                                {/* {Object.keys(clientImages).map((key, idx) => (
                                    <li key={idx}>
                                        <img
                                            src={clientImages[key]}
                                            alt={key}
                                        />
                                    </li>
                                ))} */}

                                {Object.entries(clientImages).map(
                                    ([key, src]) => (
                                        <li key={key}>
                                            <img src={src} alt={key} />
                                        </li>
                                    )
                                )}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default Clients;

// 17CL
