import React from 'react';
import { Outlet } from 'react-router-dom';
import NavBar from '../components/NavBar';
import styles from '../styles/layouts.homeLayout.module.css';

const HomeLayout = () => {
  return (
    <div className={styles.layoutContainer}>
      <NavBar />
      <main className={styles.mainContent}>
        <Outlet />
      </main>
    </div>
  );
};

export default HomeLayout;
