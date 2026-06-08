import React from "react";
import styles from "../styles/navbar.module.css";
import { MenuOutlined } from "@ant-design/icons";
import { ConfigProvider, Popover, Button } from "antd";
import { logout } from "../utils/service";
import { useAuth } from "@/utils/AuthProvider";
// import { useNavigate } from "react-router-dom";

const NavbarMenu = () => {
  const { user, updateUser } = useAuth();
  // const navigate = useNavigate();

  // const handleThemeSwitch = () => {
  //   console.log(".... theme switched");
  // };

  const handleLogout = async () => {
    await logout(user._id);
    localStorage.removeItem("whitepapersSalesman");
    updateUser(null);
    // navigate("/login")
    console.log(".... logout");
  };

  const menuItems = [
    // { label: "Light Theme", onclick: handleThemeSwitch },
    { label: "Logout", onclick: handleLogout },
  ];

  const menu = (
    <div className={styles.menuContainer}>
      {menuItems.map((menuItem, index) => (
        <Button
          className={styles.menuItem}
          color="default"
          variant="outlined"
          onClick={menuItem.onclick}
          key={index}
        >
          {menuItem.label}
        </Button>
      ))}
    </div>
  );

  return (
    <ConfigProvider
      theme={{
        components: {
          Button: {
            defaultHoverBg: "",
            defaultHoverBorderColor: "var(--color-primary-dark)",
            defaultHoverColor: "var(--color-primary-dark)",
            defaultActiveBg: "",
            defaultActiveBorderColor: "var(--color-secondary-light)",
            defaultActiveColor: "var(--color-secondary-light)",
          },
        },
      }}
    >
      <Popover content={menu} placement="bottomRight" trigger="click">
        <MenuOutlined className={styles.menu} />
      </Popover>
    </ConfigProvider>
  );
};

export default NavbarMenu;
