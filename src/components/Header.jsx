import React, { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaHeart, FaShoppingCart } from "react-icons/fa";

import {
  CART_CHANGED_EVENT,
  WISHLIST_CHANGED_EVENT,
  getCartApi,
  getWishlistApi,
} from "../services/apiServices";

function Header() {
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);

  const getCounts = useCallback(async () => {
    try {
      const [cart, wishlist] = await Promise.all([
        getCartApi(),
        getWishlistApi(),
      ]);

      const totalQuantity = cart.reduce(
        (total, item) => total + Number(item.quantity || 0),
        0
      );

      setCartCount(totalQuantity);
      setWishlistCount(wishlist.length);
    } catch (error) {
      console.log(error);
    }
  }, []);

  useEffect(() => {
    getCounts();

    window.addEventListener(CART_CHANGED_EVENT, getCounts);
    window.addEventListener(WISHLIST_CHANGED_EVENT, getCounts);

    return () => {
      window.removeEventListener(CART_CHANGED_EVENT, getCounts);
      window.removeEventListener(WISHLIST_CHANGED_EVENT, getCounts);
    };
  }, [getCounts]);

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

        <div className="collapse navbar-collapse" id="ekartNavbar">
          <div className="mx-auto my-2 my-lg-0">
            <input
              type="text"
              className="form-control search-input"
              placeholder="Enter Keyword to search"
            />
          </div>

          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link to="/" className="nav-link">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link
                to="/wishlist"
                className="nav-link cart-nav-link"
              >
                <FaHeart />
                <span className="ms-1">Wishlist</span>
                <span className="cart-count">{wishlistCount}</span>
              </Link>
            </li>

            <li className="nav-item">
              <Link
                to="/cart"
                className="nav-link cart-nav-link"
              >
                <FaShoppingCart />
                <span className="ms-1">Cart</span>
                <span className="cart-count">{cartCount}</span>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Header;