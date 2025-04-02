import React from "react";
import styles from "./styles/App.module.css";
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/utils/AuthProvider";
import {ProtectedRoutes, ProtectedAdminRoutes, Authredirect} from "./utils/ProtectedRoutes";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import AdminHome from "./pages/AdminHome";

function App() {
  return (
    <div className={styles.container}>
      <Router>
        <AuthProvider>
            <Routes>
              <Route element={<Landing />} path="/" />

              <Route element={<Authredirect/>}>
                <Route element={<Login />} path="/login" />
              </Route>

              <Route element={<ProtectedRoutes />}>
                <Route element={<Home />} path="home" />
                <Route element={<Dashboard />} path="sales" />
                <Route element={<Profile />} path="profile" />

                <Route element={<ProtectedAdminRoutes />}>
                  <Route element={<AdminHome />} path="admin" />
                </Route>
              </Route>
            </Routes>
        </AuthProvider>
      </Router>
    </div>
  );
}

export default App;


// @TODO:
// 1- in adding new salesman or creditor specify it
//    either by styling the navbar or by by writing it as a header