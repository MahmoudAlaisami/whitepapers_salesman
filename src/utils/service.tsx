import errorHandler from "./errorHandler";
import { VITE_SERVER_URL } from "@/config/credentials";

const URL = VITE_SERVER_URL//import.meta.env.VITE_SERVER_URL

export const getUserData = (navigate) => {
  const user = JSON.parse(localStorage.getItem("user"));
  if (!user) return navigate("/login");
  return user;
};

export const login = async ({ username, password, messageApi }) => {
  const response = await fetch(URL + "/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "access-control-allow-origin": "*",
    },
    body: JSON.stringify({ username, password }),
  });

  const data = await response.json();
  errorHandler(data, "", messageApi)
  console.log(".... login data", data);
  return data;
};

export const getCreditors = async (navigate) => {
  const { token } = getUserData(navigate);
  const response = await fetch(URL + "/api/creditor", {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      "access-control-allow-origin": "*",
      authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();
  errorHandler(data, navigate);
  return data;
};

export const createCreditor = async (newCred, navigate) => {
  console.log(".... newCred", newCred);
  const { token } = getUserData(navigate);
  const response = await fetch(URL + "/api/creditor", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "access-control-allow-origin": "*",
      authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(newCred),
  });

  const data = await response.json();
  // errorHandler(data, navigate);
  return data;
};

export const getSalesmen = async (navigate) => {
  const { token } = getUserData(navigate);
  const response = await fetch(URL + "/api/salesman", {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      "access-control-allow-origin": "*",
      authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();
  errorHandler(data, navigate);
  // console.log('.... salesmen get service',data);
  return data;
};

export const editSalesmanProfile = async (newSalesman, navigate) => {
  console.log(".... newSalesman service", JSON.stringify(newSalesman));
  const { token } = getUserData(navigate);
  const response = await fetch(URL + "/api/profile", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      "access-control-allow-origin": "*",
      authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(newSalesman),
  });
  const data = await response.json();
  return data;
};

export const createSalesman = async (newSalesman, navigate) => {
  const { token } = getUserData(navigate);
  const response = await fetch(URL + "/api/salesman/", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "access-control-allow-origin": "*",
      authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(newSalesman),
  });
  const data = await response.json();
  return data;
};

export const editSalesman = async (newSalesman, id, navigate) => {
  console.log(".... newSalesman service", JSON.stringify(newSalesman));
  const { token } = getUserData(navigate);
  const response = await fetch(URL + "/api/salesman/" + id, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      "access-control-allow-origin": "*",
      authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(newSalesman),
  });
  const data = await response.json();
  return data;
};

export const getSalesmanData = async ( id, navigate) => {
  const { token } = getUserData(navigate);
  const response = await fetch(URL + "/api/salesman/" + id, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      "access-control-allow-origin": "*",
      authorization: `Bearer ${token}`,
    },
  });
  const data = await response.json();
  errorHandler(data, navigate);
  return data;
};

export const logout = async (id) => {
  const response = await fetch(URL + "/logout", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "access-controll-allow-origin": "*",
    },
    body: JSON.stringify({ id }),
  });

  const data = await response.json();
  return data;
};


export const editCreditor = () => {}