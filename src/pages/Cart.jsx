import React, { useCallback, useEffect, useMemo, useState } from "react";

import {
  getCartApi,
  updateCartApi,
  deleteCartApi,
  checkoutCartApi,
} from "../services/apiServices";

function Cart() {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [checkingOut, setCheckingOut] = useState(false);

  const getCart = useCallback(async () => {
    try {
      const data = await getCartApi();
      setCart(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    getCart();
  }, [getCart]);

  const increaseQuantity = async (item) => {
    try {
      await updateCartApi(item.id, {
        quantity: Number(item.quantity) + 1,
      });

      await getCart();
    } catch (error) {
      console.log(error);
    }
  };

  const decreaseQuantity = async (item) => {
    try {
      if (Number(item.quantity) <= 1) {
        await deleteCartApi(item.id);
      } else {
        await updateCartApi(item.id, {
          quantity: Number(item.quantity) - 1,
        });
      }

      await getCart();
    } catch (error) {
      console.log(error);
    }
  };

  const removeItem = async (id) => {
    try {
      await deleteCartApi(id);
      await getCart();
    } catch (error) {
      console.log(error);
    }
  };

  const grandTotal = useMemo(() => {
    return cart.reduce(
      (total, item) =>
        total + Number(item.price) * Number(item.quantity),
      0
    );
  }, [cart]);

  const checkout = async () => {
    try {
      setCheckingOut(true);

      await checkoutCartApi(cart, grandTotal);

      setCart([]);
      alert("Checkout completed successfully");
    } catch (error) {
      console.log(error);
      alert("Checkout failed");
    } finally {
      setCheckingOut(false);
    }
  };

  if (loading) {
    return (
      <div className="container cart-page">
        <p>Loading cart...</p>
      </div>
    );
  }

  return (
    <div className="container cart-page">
      <h2 className="cart-title">Cart Summary</h2>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <h4>Your cart is empty</h4>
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
                    <td>{item.productId || item.id}</td>

                    <td className="cart-title-cell">
                      {item.title}
                    </td>

                    <td>
                      <img
                        src={item.image || item.thumbnail}
                        alt={item.title}
                        className="cart-product-image"
                      />
                    </td>

                    <td>
                      ${Number(item.price).toFixed(2)}
                    </td>

                    <td>
                      <div className="quantity-control">
                        <button
                          className="quantity-btn"
                          onClick={() => decreaseQuantity(item)}
                        >
                          -
                        </button>

                        <span className="quantity">
                          {item.quantity}
                        </span>

                        <button
                          className="quantity-btn"
                          onClick={() => increaseQuantity(item)}
                        >
                          +
                        </button>
                      </div>
                    </td>

                    <td>
                      $
                      {(
                        Number(item.price) *
                        Number(item.quantity)
                      ).toFixed(2)}
                    </td>

                    <td>
                      <button
                        className="remove-btn"
                        onClick={() => removeItem(item.id)}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="cart-bottom">
            <h3>Total: ${grandTotal.toFixed(2)}</h3>

            <button
              className="checkout-btn"
              onClick={checkout}
              disabled={checkingOut}
            >
              {checkingOut ? "Processing..." : "Checkout"}
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;