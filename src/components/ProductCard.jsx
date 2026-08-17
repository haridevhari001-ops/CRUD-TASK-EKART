import React from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";

import { getCartApi, addCartApi, updateCartApi } from "../services/apiServices";


function ProductCard({ product }) {

  const addToCart = async () => {

    try {

      // Get existing cart
      const cart = await getCartApi();

      // Check if product already exists
      const existingProduct = cart.find(
        (item) => item.id === product.id
      );


      if (existingProduct) {

        // Product already exists
        // Increase quantity

        await updateCartApi(
          existingProduct.id,
          {
            quantity: existingProduct.quantity + 1
          }
        );

        alert("Quantity increased");

      } else {

        // Product doesn't exist
        // Add new product

        const cartProduct = {
          id: product.id,
          title: product.title,
          image: product.image,
          price: product.price,
          quantity: 1
        };

        await addCartApi(cartProduct);

        alert("Product added to cart");

      }

    } catch (error) {

      console.log(error);

    }

  };


  return (

    <Card
      style={{
        width: "18rem",
        height: "100%"
      }}
    >

      <Card.Img
        variant="top"
        src={product.image}
        alt={product.title}
        style={{
          height: "220px",
          objectFit: "contain",
          padding: "15px"
        }}
      />


      <Card.Body
        className="d-flex flex-column"
      >

        <Card.Title>
          {product.title}
        </Card.Title>


        <Card.Text>
          ${product.price}
        </Card.Text>


        <Button
          variant="primary"
          className="mt-auto"
          onClick={addToCart}
        >
          Add to Cart
        </Button>

      </Card.Body>

    </Card>

  );
}


export default ProductCard;