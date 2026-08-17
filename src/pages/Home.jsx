import React, { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard.jsx";
import { getProductsApi } from "../services/apiServices.js";

function Home() {

    const [products, setProducts] = useState([]);
    const getProducts = async () => {

        try {

            const data = await getProductsApi();

            setProducts(data);

        } catch (error) {

            console.log(error);

        }
    };

    useEffect(() => {
        getProducts();
    }, []);

    return (
        <>
            <section className="hero-section">

                <div className="container text-center">

                    <h1>SHOP IN STYLE</h1>

                    <p>
                        Discover amazing products at great prices
                    </p>

                </div>

            </section>


            <section className="products-section">

                <div className="container">

                    <h2 className="text-center mb-5">
                        Our Products
                    </h2>

                    <div className="row g-4">

                        {products.map((product) => (

                            <div
                                className="col-lg-3 col-md-4 col-sm-6"
                                key={product.id}
                            >

                                <ProductCard product={product} />

                            </div>

                        ))}

                    </div>

                </div>

            </section>
        </>
    );
}

export default Home;