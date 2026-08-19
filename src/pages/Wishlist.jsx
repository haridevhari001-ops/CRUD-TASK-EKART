import React, { useCallback, useEffect, useState } from "react";
import { FaCartPlus, FaRegTrashAlt } from "react-icons/fa";

import {
  addProductToCartApi,
  deleteWishlistApi,
  getWishlistApi,
} from "../services/apiServices";

function Wishlist() {
  const [wishlist, setWishlist] = useState([]);

  const getWishlist = useCallback(async () => {
    try {
      const data = await getWishlistApi();
      setWishlist(data);
    } catch (error) {
      console.log(error);
    }
  }, []);

  useEffect(() => {
    getWishlist();
  }, [getWishlist]);

  const removeFromWishlist = async (id) => {
    try {
      await deleteWishlistApi(id);
      await getWishlist();
    } catch (error) {
      console.log(error);
      alert("Could not remove product from wishlist");
    }
  };

  const addToCart = async (item) => {
    try {
      await addProductToCartApi(item);
      alert("Product added to cart");
    } catch (error) {
      console.log(error);
      alert("Could not add product to cart");
    }
  };

  return (
    <section className="products-section">
      <div className="container">
        <h2 className="text-center mb-5">Wishlist</h2>

        {wishlist.length > 0 ? (
          <div className="row g-4">
            {wishlist.map((item) => (
              <div
                className="col-lg-3 col-md-4 col-sm-6"
                key={item.id}
              >
                <div className="card h-100">
                  <img
                    src={item.image || item.thumbnail}
                    alt={item.title}
                    className="card-img-top p-3"
                    height="220"
                    style={{ objectFit: "contain" }}
                  />

                  <div className="card-body">
                    <h5 className="card-title">{item.title}</h5>
                    <p className="card-text">
                      ${Number(item.price).toFixed(2)}
                    </p>
                  </div>

                  <div className="card-footer bg-transparent d-flex justify-content-between">
                    <button
                      className="btn btn-success"
                      onClick={() => addToCart(item)}
                      title="Add to Cart"
                    >
                      <FaCartPlus />
                    </button>

                    <button
                      className="btn btn-outline-danger"
                      onClick={() => removeFromWishlist(item.id)}
                      title="Remove from Wishlist"
                    >
                      <FaRegTrashAlt />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <h4 className="text-center mt-5">
            Your wishlist is empty!!
          </h4>
        )}
      </div>
    </section>
  );
}

export default Wishlist;