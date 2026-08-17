import axios from "axios";

const BASE_URL = "http://localhost:3000";


// Get products
export const getProductsApi = async () => {

    const response = await axios.get(
        "https://fakestoreapi.com/products"
    );

    return response.data;
};


// Get cart
export const getCartApi = async () => {

    const response = await axios.get(
        `${BASE_URL}/cart`
    );

    return response.data;
};


// Add cart
export const addCartApi = async (data) => {

    const response = await axios.post(
        `${BASE_URL}/cart`,
        data
    );

    return response.data;
};


// Update cart
export const updateCartApi = async (id, data) => {

    const response = await axios.patch(
        `${BASE_URL}/cart/${id}`,
        data
    );

    return response.data;
};


// Delete cart
export const deleteCartApi = async (id) => {

    const response = await axios.delete(
        `${BASE_URL}/cart/${id}`
    );

    return response.data;
};