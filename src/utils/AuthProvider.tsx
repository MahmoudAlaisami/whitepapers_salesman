import React, { createContext, useContext, useState, useEffect } from "react";
import { adminName } from "./../config/credentials";

type AuthContextValue = {
  isAuthenticated: () => boolean;
  updateUser: (_user: StoredUser | null) => Promise<void>;
  user: StoredUser | null;
  isLoading: boolean;
  adminState: boolean;
  updateIsLoading: (newstate: boolean) => void;
};

type StoredUser = {
  username?: string;
  [key: string]: unknown;
};

const AuthContext = createContext<AuthContextValue | null>(null);
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState<StoredUser | null>(null);
  const [adminState, setAdminState] = useState<boolean>(false);
  const [isUserLoading, setISUserLoading] = useState<boolean>(true);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    setISUserLoading(true);
    const storedUser = JSON.parse(localStorage.getItem("whitepapersSalesman"));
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

  const updateUser = async(_user) => {
    console.log("Auth_User: updating", _user);
    if(_user) localStorage.setItem("whitepapersSalesman", JSON.stringify(_user));
    setUser(_user);
    console.log("Auth_User: updated", user);
  };
  useEffect(() => {
    if (user?.username === adminName) {
      setAdminState(true);
    } else {
      setAdminState(false);
    }
  }, [user]);

  // @TODO: global is loading is not used in the application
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
