import API from "./api";

/* ================================
   User Registration
================================ */

export const registerUser = async (userData) => {

    const response = await API.post(
        "/auth/register",
        userData
    );

    return response.data;

};

/* ================================
   User Login
================================ */

export const loginUser = async (credentials) => {

    const response = await API.post(
        "/auth/login",
        credentials
    );

    return response.data;

};

/* ================================
   Admin Login
================================ */

export const loginAdmin = async (credentials) => {

    const response = await API.post(
        "/auth/admin/login",
        credentials
    );

    return response.data;

};