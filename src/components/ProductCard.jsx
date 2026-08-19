import React, { useState } from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { FaHeart } from "react-icons/fa";

import {
  addProductToCartApi,
  addProductToWishlistApi,
} from "../services/apiServices";

function ProductCard({ product }) {
  const [loading, setLoading] = useState(false);

  const addToCart = async () => {
    try {
      setLoading(true);

      await addProductToCartApi(product);

      alert("Product added to cart");
    } catch (error) {
      console.log(error);
      alert("Could not add product to cart");
    } finally {
      setLoading(false);
    }
  };

  const addToWishlist = async () => {
    try {
      setLoading(true);

      const result = await addProductToWishlistApi(product);

      if (result.alreadyExists) {
        alert("Product is already in wishlist");
      } else {
        alert("Product added to wishlist");
      }
    } catch (error) {
      console.log(error);
      alert("Could not add product to wishlist");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card style={{ width: "18rem", height: "100%" }}>
      <Card.Img
        variant="top"
        src={product.image || product.thumbnail}
        alt={product.title}
        style={{
          height: "220px",
          objectFit: "contain",
          padding: "15px",
        }}
      />

      <Card.Body className="d-flex flex-column">
        <Card.Title>{product.title}</Card.Title>

        <Card.Text>
          ${Number(product.price).toFixed(2)}
        </Card.Text>

        <div className="d-flex gap-2 mt-auto">
          <Button
            variant="primary"
            className="flex-grow-1"
            onClick={addToCart}
          >
            Add to Cart
          </Button>

          <Button
            variant="outline-danger"
            onClick={addToWishlist}
            aria-label="Add to wishlist"
          >
            <FaHeart />
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;