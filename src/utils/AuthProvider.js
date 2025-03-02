import React, { createContext, useContext, useState, useEffect } from "react";
import { adminName } from "./../config/credentials";

const AuthContext = createContext();
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [adminState, setAdminState] = useState(false);
  const [isUserLoading, setISUserLoading] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) {
      setUser(storedUser);
      if (storedUser.username === adminName) setAdminState(true);
    }
    setISUserLoading(false);
  }, [user]);

  const isAuthenticated = !!user;

  const updateUser = (_user) => {
    localStorage.setItem("user", JSON.stringify(_user));
    setUser(_user);
  };

  const updateIsLoading = (newstate) => {
    console.log(".... new loading state", newstate);
    setIsLoading(newstate);
  };

  return (
    <AuthContext.Provider
      value={{ isAuthenticated, updateUser, user, isLoading, adminState, updateIsLoading }}
    >
      {!isUserLoading && children}
    </AuthContext.Provider>
  );
};
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
