import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import { getCartApi } from "../services/apiServices";

function Header() {

    const [cartCount, setCartCount] = useState(0);

    const getCartCount = async () => {

        try {

            const data = await getCartApi();

            const totalQuantity = data.reduce(
                (total, item) => total + item.quantity,
                0
            );

            setCartCount(totalQuantity);

        } catch (error) {

            console.log(error);

        }

    };


    useEffect(() => {
        getCartCount();
    }, []);


    return (

        <nav className="navbar navbar-expand-lg bg-light border-bottom">

            <div className="container">

                <Link
                    to="/"
                    className="navbar-brand d-flex align-items-center gap-2"
                >
                    <FaShoppingCart />
                    <span>EKART</span>
                </Link>


                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#ekartNavbar"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>


                <div
                    className="collapse navbar-collapse"
                    id="ekartNavbar"
                >

                    <div className="mx-auto my-2 my-lg-0">

                        <input
                            type="text"
                            className="form-control search-input"
                            placeholder="Enter Keyword to search"
                        />

                    </div>


                    <ul className="navbar-nav ms-auto">

                        <li className="nav-item">

                            <Link
                                to="/"
                                className="nav-link"
                            >
                                Home
                            </Link>

                        </li>


                        <li className="nav-item">

                            <Link
                                to="/cart"
                                className="nav-link cart-nav-link"
                            >

                                <FaShoppingCart />

                                <span className="ms-1">
                                    Cart
                                </span>

                                <span className="cart-count">
                                    {cartCount}
                                </span>

                            </Link>

                        </li>

                    </ul>

                </div>

            </div>

        </nav>
    );
}

export default Header;