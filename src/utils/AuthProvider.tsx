import React, { createContext, useContext, useState, useEffect } from "react";
import { adminName } from "./../config/credentials";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext();
export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [adminState, setAdminState] = useState(false);
  const [isUserLoading, setISUserLoading] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  console.log('.... adminName',adminName);

  useEffect(() => {
    setISUserLoading(true);
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) {
      console.log("Auth_User: retrieved");
      setUser(storedUser);
      if (storedUser.username === adminName) {
        setAdminState(true);
        console.log("Auth_Admin: true");
      }
    }
    setISUserLoading(false);
  }, []);

  const isAuthenticated = () => {
    return !!user;
  };

  const updateUser = (_user) => {
    console.log("Auth_User: updating", _user);
    localStorage.setItem("user", JSON.stringify(_user));
    setUser(_user);
    console.log("Auth_User: updated", user);
  };
  useEffect(() => {
    console.log("Auth_User: state", user); // Logs the updated value
    if (user) {
      console.log('.... adminState',{username: user.username}, adminName);
      if(user.username === adminName) {
        console.log('.... adminadminadmin',);
        return navigate("/admin");
      };
      navigate("/home");
    }
  }, [user]);

  const updateIsLoading = (newstate) => {
    console.log("Auth_State: new state: ", newstate);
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
