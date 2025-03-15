import React from "react";
import styles from "../styles/navbar.module.css";
import { Link } from "react-router-dom";
import NavbarMenu from "./NavbarMenu";
import { useAuth } from "@/utils/AuthProvider";
import { adminName } from "@/config/credentials";
import { Button } from "antd";
import { useNavigate } from "react-router-dom";

const NavBar = () => {
  const { user } = useAuth();
  const navigate = useNavigate()

  return (
    <div className={styles.navbar}>
      <img src="./logo-2.jpg" alt="WhitePapers Logo" />
      <div>
          { user?.username == adminName &&
            <ul>
              {/* ADMIN ROUTES */}
              <Link to="/admin"><li>Salesmen</li></Link>
              {/* <Link to="/sales"><li>Sales</li></Link> */}
              <Link to="/add_new_salesman"><li>New Salesman</li></Link>
              <Link to="/add_new_creditor"><li>New Cred</li></Link>
            </ul>
          }
          { user !== null && user?.username !== adminName &&
            <ul>
              {/* SALESMAN ROUTES */}
              <Link to="/home"><li>Home</li></Link>
              <Link to="/sales"><li>Sales</li></Link>
              <Link to="/add_new_creditor"><li>Add New</li></Link>
              <Link to="/profile"><li>My Profile</li></Link>
            </ul>
          }
        { user !== null && <NavbarMenu /> }
        { user == null &&
          <ul>
            <Link to="/us"><li>Contact us</li></Link>
            <Link to="/login"><li className={styles.isSpecial} style={{color: 'var(--color-iv)'}}>Login</li></Link>
          </ul>
        }
      </div>
    </div>
  );
};

export default NavBar;
