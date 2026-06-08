import React from "react";
import styles from "./styles/App.module.css";
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/utils/AuthProvider";
import {ProtectedRoutes, ProtectedAdminRoutes, Authredirect} from "./utils/ProtectedRoutes";
import HomeLayout from "./layouts/HomeLayout";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Creditors from "./pages/Creditors";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import AdminHome from "./pages/admin/AdminHome";
import AdminDashboard from "./pages/admin/AdminDashboard";

function App() {
  return (
    <div className={styles.container}>
      <Router>
        <AuthProvider>
            <Routes>
              <Route element={<Landing />} path="/" />

              <Route element={<Authredirect/>}>
                <Route element={<Login />} path="/login" />
                <Route element={<Signup />} path="/signup" />
              </Route>

              <Route element={<ProtectedRoutes />}>
                <Route element={<HomeLayout />}>
                  <Route element={<Dashboard />} path="home" />
                  <Route element={<Creditors />} path="creditors" />
                  <Route element={<Profile />} path="profile" />

                  <Route path="admin" element={<ProtectedAdminRoutes />}>
                    <Route element={<AdminHome />} path="salesmen" />
                    <Route element={<AdminDashboard />} path="dashboard" />
                  </Route>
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