import { Button, Image } from 'antd'
import React, { useEffect } from 'react'
// import { useNavigate } from 'react-router-dom'
import NavBar from '../components/NavBar'
import styles from "../styles/landing.module.css"

const Landing = () => {
  // const navigate = useNavigate();
  // useEffect(() => {
  //   let isScrolling = false;

  //   const handleScroll = (e) => {
  //     e.preventDefault();
  //     if (isScrolling) return;

  //     isScrolling = true;
  //     const direction = e.deltaY > 0 ? 1 : -1;
  //     const currentScroll = window.pageYOffset;
  //     const targetScroll = currentScroll + (direction * window.innerHeight);

  //     const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  //     const clampedTarget = Math.max(0, Math.min(targetScroll, maxScroll));

  //     window.scrollTo({
  //       top: clampedTarget,
  //       behavior: 'smooth'
  //     });

  //     setTimeout(() => {
  //       isScrolling = false;
  //     }, 800);
  //   };

  //   // window.addEventListener('wheel', handleScroll, { passive: false });
  //   // return () => window.removeEventListener('wheel', handleScroll);
  // }, []);
  return (
    <div className={styles.container}>
      <div><NavBar /></div>
      <img src='./landing2.jpeg' className={styles.backgroundImage}/>
      <div className={styles.innerContainer}>
        <div className={styles.section}>
          <div className={styles.header}>Welcome to my app</div>
          <div className={styles.description}>this is a description</div>
          <div className={styles.description}>this is a description</div>
        </div>
        <div className={styles.section}>
          <div className={styles.header}>Welcome to my app</div>
          <div className={styles.description}>this is a description</div>
          <div className={styles.description}>this is a description</div>
        </div>
        <div className={styles.section}>
          <div className={styles.header}>Welcome to my app</div>
          <div className={styles.description}>this is a description</div>
          <div className={styles.description}>this is a description</div>
        </div>
      </div>

      {/* <Image src='landing1.jpg' preview={false}
      style={{width: '100vw', maxHeight: '93.5vh', opacity: '0.5'}}/> */}
    </div>
  )
}

export default Landing