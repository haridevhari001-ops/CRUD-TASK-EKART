import React, { useEffect, useState } from "react";
import { getCartApi, updateCartApi, deleteCartApi } from "../services/apiServices";

function Cart() {

  const [cart, setCart] = useState([]);

  // Get cart from JSON Server
  const getCart = async () => {

    try {
      const data = await getCartApi();
      setCart(data);
    } catch (error) {
      console.log(error);
    }

  };


  useEffect(() => {
    getCart();
  }, []);


  // Increase quantity
  const increaseQuantity = async (item) => {

    try {

      await updateCartApi(
        item.id,
        {
          quantity: item.quantity + 1
        }
      );

      getCart();

    } catch (error) {

      console.log(error);

    }

  };


  // Decrease quantity
  const decreaseQuantity = async (item) => {

    try {

      if (item.quantity === 1) {

        // Remove automatically
        await deleteCartApi(item.id);

      } else {

        await updateCartApi(
          item.id,
          {
            quantity: item.quantity - 1
          }
        );

      }

      getCart();

    } catch (error) {

      console.log(error);

    }

  };


  // Remove item
  const removeItem = async (id) => {

    try {

      await deleteCartApi(id);

      getCart();

    } catch (error) {

      console.log(error);

    }

  };


  // Calculate grand total
  const grandTotal = cart.reduce(
    (total, item) => {
      return total + item.price * item.quantity;
    },
    0
  );


  return (

    <div className="container cart-page">

      <h2 className="cart-title">
        Cart Summary
      </h2>


      {cart.length === 0 ? (

        <div className="empty-cart">

          <h4>
            Your cart is empty
          </h4>

        </div>

      ) : (

        <>

          <div className="table-responsive">

            <table className="table table-bordered align-middle">

              <thead className="table-dark">

                <tr>

                  <th>ID</th>

                  <th>Title</th>

                  <th>Image</th>

                  <th>Price</th>

                  <th>Quantity</th>

                  <th>Total Price</th>

                  <th>Action</th>

                </tr>

              </thead>


              <tbody>

                {cart.map((item) => (

                  <tr key={item.id}>

                    {/* ID */}

                    <td>
                      {item.id}
                    </td>


                    {/* TITLE */}

                    <td className="cart-title-cell">

                      {item.title}

                    </td>


                    {/* IMAGE */}

                    <td>

                      <img
                        src={item.image}
                        alt={item.title}
                        className="cart-product-image"
                      />

                    </td>


                    {/* PRICE */}

                    <td>
                      ${item.price.toFixed(2)}
                    </td>


                    {/* QUANTITY */}

                    <td>

                      <div className="quantity-control">

                        <button
                          className="quantity-btn"
                          onClick={() =>
                            decreaseQuantity(item)
                          }
                        >
                          -
                        </button>


                        <span className="quantity">
                          {item.quantity}
                        </span>


                        <button
                          className="quantity-btn"
                          onClick={() =>
                            increaseQuantity(item)
                          }
                        >
                          +
                        </button>

                      </div>

                    </td>


                    {/* TOTAL */}

                    <td>

                      $
                      {(
                        item.price *
                        item.quantity
                      ).toFixed(2)}

                    </td>


                    {/* REMOVE */}

                    <td>

                      <button
                        className="remove-btn"
                        onClick={() =>
                          removeItem(item.id)
                        }
                      >
                        Remove
                      </button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>


          {/* Cart Summary */}

          <div className="cart-bottom">

            <h3>
              Total: ${grandTotal.toFixed(2)}
            </h3>


            <button
              className="checkout-btn"
              onClick={() =>
                alert("Checkout clicked!")
              }
            >
              Checkout
            </button>

          </div>

        </>

      )}

    </div>

  );
}

export default Cart;


