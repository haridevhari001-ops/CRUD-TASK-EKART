import axios from "axios";

const BASE_URL = "http://localhost:3000";

export const CART_CHANGED_EVENT = "cartChanged";
export const WISHLIST_CHANGED_EVENT = "wishlistChanged";

const notify = (eventName) => {
  window.dispatchEvent(new Event(eventName));
};

// Products
export const getProductsApi = async () => {
  const response = await axios.get(
    "https://fakestoreapi.com/products"
  );

  return response.data;
};

// Cart
export const getCartApi = async () => {
  const response = await axios.get(`${BASE_URL}/cart`);
  return response.data;
};

export const addCartApi = async (data) => {
  const response = await axios.post(`${BASE_URL}/cart`, data);
  notify(CART_CHANGED_EVENT);
  return response.data;
};

export const updateCartApi = async (id, data) => {
  const response = await axios.patch(
    `${BASE_URL}/cart/${id}`,
    data
  );

  notify(CART_CHANGED_EVENT);
  return response.data;
};

export const deleteCartApi = async (id) => {
  const response = await axios.delete(`${BASE_URL}/cart/${id}`);
  notify(CART_CHANGED_EVENT);
  return response.data;
};

// Add item or increase its quantity if already in cart
export const addProductToCartApi = async (product) => {
  const cart = await getCartApi();

  const existingProduct = cart.find(
    (item) => String(item.productId || item.id) === String(product.id)
  );

  if (existingProduct) {
    return updateCartApi(existingProduct.id, {
      quantity: Number(existingProduct.quantity) + 1,
    });
  }

  return addCartApi({
    id: String(product.id),
    productId: String(product.id),
    title: product.title,
    image: product.image || product.thumbnail,
    price: Number(product.price),
    quantity: 1,
  });
};

// Wishlist
export const getWishlistApi = async () => {
  const response = await axios.get(`${BASE_URL}/wishlist`);
  return response.data;
};

export const addWishlistApi = async (data) => {
  const response = await axios.post(`${BASE_URL}/wishlist`, data);
  notify(WISHLIST_CHANGED_EVENT);
  return response.data;
};

export const deleteWishlistApi = async (id) => {
  const response = await axios.delete(`${BASE_URL}/wishlist/${id}`);
  notify(WISHLIST_CHANGED_EVENT);
  return response.data;
};

export const addProductToWishlistApi = async (product) => {
  const wishlist = await getWishlistApi();

  const existingProduct = wishlist.find(
    (item) => String(item.productId || item.id) === String(product.id)
  );

  if (existingProduct) {
    return { alreadyExists: true };
  }

  return addWishlistApi({
    id: String(product.id),
    productId: String(product.id),
    title: product.title,
    image: product.image || product.thumbnail,
    price: Number(product.price),
  });
};

// Checkout
export const checkoutCartApi = async (cart, total) => {
  const order = {
    id: String(Date.now()),
    items: cart,
    total: Number(total.toFixed(2)),
    status: "completed",
    createdAt: new Date().toISOString(),
  };

  await axios.post(`${BASE_URL}/orders`, order);

  await Promise.all(
    cart.map((item) =>
      axios.delete(`${BASE_URL}/cart/${item.id}`)
    )
  );

  notify(CART_CHANGED_EVENT);
};