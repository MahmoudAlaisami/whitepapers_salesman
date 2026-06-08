import React, { useEffect, useRef, useState } from "react";
import styles from "../styles/navbar.module.css";
import { Link, useNavigate, useLocation } from "react-router-dom";
import NavbarMenu from "./NavbarMenu";
import { useAuth } from "@/utils/AuthProvider";
import { adminName } from "@/config/credentials";
import {
  MenuOutlined,
  CloseOutlined,
  UserOutlined,
  LogoutOutlined,
  HomeOutlined,
  TeamOutlined,
  BarChartOutlined,
  ProfileOutlined,
  ShoppingCartOutlined
} from "@ant-design/icons";

const NavBar = () => {
  const { user } = useAuth() as { user: { username: string } | null };
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [navbarHidden, setNavbarHidden] = useState(false);
  const lastScrollY = useRef(0);
  const isLanding = location.pathname === "/";

  useEffect(() => {
    if (!isLanding) {
      setNavbarHidden(false);
      return;
    }

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollingDown = currentScrollY > lastScrollY.current;
      const pastThreshold = currentScrollY > 80;

      if (currentScrollY <= 10) {
        setNavbarHidden(false);
      } else if (scrollingDown && pastThreshold) {
        setNavbarHidden(true);
      } else if (!scrollingDown) {
        setNavbarHidden(false);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isLanding]);

  const isActive = (path: string) => {
    const p = location.pathname.replace(/\/$/, "") || "/";
    const target = path.replace(/\/$/, "") || "/";
    return p === target ? styles.active : "";
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  const handleLogout = () => {
    // @TODO: Add logout logic here
    navigate("/");
    closeMobileMenu();
  };

  return (
    <nav
      className={`${styles.navbar} ${isLanding ? styles.navbarLanding : ""} ${navbarHidden ? styles.navbarHidden : ""}`}
    >
      <div className={styles.logoSection}>
        <Link to="/" className={styles.logoLink}>
          {/* <img src="./WHITE1.jpg" alt="WhitePapers Logo" className={styles.logo} /> */}
          <span className={styles.brandName}>WhitePapers</span>
        </Link>
      </div>

      {user === null && (
        <div className={styles.authSection}>
          <Link to="/login" className={styles.authLink}>
            Sign In
          </Link>
          <Link to="/signup" className={`${styles.authLink} ${styles.authLinkPrimary}`}>
            Sign Up
          </Link>
        </div>
      )}

      {user !== null && location.pathname !== "/" && (
        <div className={styles.desktopNav}>
          {user?.username === adminName ? (
            <ul className={styles.navList}>
              <li className={styles.navItem}>
                <Link to="/admin/salesmen" className={`${styles.navLink} ${isActive("/admin/salesmen")}`}>
                  <TeamOutlined className={styles.navIcon} />
                  <span>Salesmen</span>
                </Link>
              </li>
              <li className={styles.navItem}>
                <Link to="/admin/dashboard" className={`${styles.navLink} ${isActive("/admin/dashboard")}`}>
                  <BarChartOutlined className={styles.navIcon} />
                  <span>Sales</span>
                </Link>
              </li>
            </ul>
          ) : (
            <ul className={styles.navList}>
              <li className={styles.navItem}>
                <Link to="/home" className={`${styles.navLink} ${isActive("/home")}`}>
                  <HomeOutlined className={styles.navIcon} />
                  <span>Dashboard</span>
                </Link>
              </li>
              <li className={styles.navItem}>
                <Link to="/creditors" className={`${styles.navLink} ${isActive("/creditors")}`}>
                  <ShoppingCartOutlined className={styles.navIcon} />
                  <span>Creditors</span>
                </Link>
              </li>
              <li className={styles.navItem}>
                <Link to="/profile" className={`${styles.navLink} ${isActive("/profile")}`}>
                  <ProfileOutlined className={styles.navIcon} />
                  <span>My Profile</span>
                </Link>
              </li>
            </ul>
          )}
        </div>
      )}

      {user !== null && location.pathname !== "/" && (
        <div className={styles.userSection}>
          <div className={styles.userInfo}>
            <div className={styles.userAvatar}>
              <UserOutlined />
            </div>
            <div className={styles.userDetails}>
              <span className={styles.userName}>{user.username}</span>
              <span className={styles.userRole}>
                {user.username === adminName ? 'Administrator' : 'Salesman'}
              </span>
            </div>
          </div>
          <NavbarMenu />
        </div>
      )}

      {user !== null && location.pathname !== "/" && (
        <button
          className={styles.mobileMenuButton}
          onClick={toggleMobileMenu}
          aria-label="Toggle mobile menu"
        >
          {mobileMenuOpen ? <CloseOutlined /> : <MenuOutlined />}
        </button>
      )}

      {mobileMenuOpen && user !== null && location.pathname !== "/" && (
        <div className={styles.mobileNav}>
          <div className={styles.mobileNavContent}>
            <div className={styles.mobileUserInfo}>
              <div className={styles.mobileUserAvatar}>
                <UserOutlined />
              </div>
              <div className={styles.mobileUserDetails}>
                <span className={styles.mobileUserName}>{user.username}</span>
                <span className={styles.mobileUserRole}>
                  {user.username === adminName ? 'Administrator' : 'Salesman'}
                </span>
              </div>
            </div>

            <ul className={styles.mobileNavList}>
              {user?.username === adminName ? (
                <>
                  <li className={styles.mobileNavItem}>
                    <Link
                      to="/admin/salesmen"
                      className={`${styles.mobileNavLink} ${isActive("/admin/salesmen")}`}
                      onClick={closeMobileMenu}
                    >
                      <TeamOutlined className={styles.mobileNavIcon} />
                      <span>Salesmen</span>
                    </Link>
                  </li>
                  <li className={styles.mobileNavItem}>
                    <Link
                      to="/admin/dashboard"
                      className={`${styles.mobileNavLink} ${isActive("/admin/dashboard")}`}
                      onClick={closeMobileMenu}
                    >
                      <BarChartOutlined className={styles.mobileNavIcon} />
                      <span>Sales</span>
                    </Link>
                  </li>
                </>
              ) : (
                <>
                  <li className={styles.mobileNavItem}>
                    <Link
                      to="/home"
                      className={`${styles.mobileNavLink} ${isActive("/home")}`}
                      onClick={closeMobileMenu}
                    >
                      <HomeOutlined className={styles.mobileNavIcon} />
                      <span>Home</span>
                    </Link>
                  </li>
                  <li className={styles.mobileNavItem}>
                    <Link
                      to="/creditors"
                      className={`${styles.mobileNavLink} ${isActive("/creditors")}`}
                      onClick={closeMobileMenu}
                    >
                      <ShoppingCartOutlined className={styles.mobileNavIcon} />
                      <span>Creditors</span>
                    </Link>
                  </li>
                  <li className={styles.mobileNavItem}>
                    <Link
                      to="/profile"
                      className={`${styles.mobileNavLink} ${isActive("/profile")}`}
                      onClick={closeMobileMenu}
                    >
                      <ProfileOutlined className={styles.mobileNavIcon} />
                      <span>My Profile</span>
                    </Link>
                  </li>
                </>
              )}
            </ul>

            <div className={styles.mobileNavFooter}>
              <button
                className={styles.mobileLogoutButton}
                onClick={handleLogout}
              >
                <LogoutOutlined className={styles.mobileLogoutIcon} />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {mobileMenuOpen && (
        <div
          className={styles.mobileOverlay}
          onClick={closeMobileMenu}
        />
      )}
    </nav>
  );
};

export default NavBar;
