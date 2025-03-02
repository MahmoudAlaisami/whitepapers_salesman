import React, { useState, useEffect } from "react";
import NavBar from "../components/NavBar";
import { getCreditors } from "../utils/service";
import ListItems from "../components/ListItems";
import CredProfileView from "../components/CredProfileView";
import { useNavigate } from "react-router-dom";
import { salesmanConstants } from "../config/constants";
import styles from "../styles/pages.home.module.css";

const Home = () => {
  const [creditors, setCreditors] = useState([]);
  const [selectedCreditor, setSelectedCreditor] = useState({});
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate();

  const fetchCreditors = async () => {
    setLoading(true)
    try {
      console.log('.... isloading home',loading);
      const creditors = await getCreditors(navigate);
      console.log(".... creditors", creditors, loading);
      setCreditors(creditors.data);
    } catch (error) {
      console.error("Failed to fetch creditors:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCreditors();
    console.log(".... useEffect applied..home");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCredSelect = (data) => {
    console.log(".... handleCredSelect", data);
    if (data === selectedCreditor) return setSelectedCreditor({});
    setSelectedCreditor(data);
  };

  return (
    <div className={styles.container}>
      <NavBar />
      <div className={styles.app}>
        <div className={styles.list}>
          <ListItems
            creditors={creditors}
            selectCreditor={handleCredSelect}
            selectedCreditor={selectedCreditor}
            loading={loading}
            constants={salesmanConstants}
          />
        </div>
        <div className={styles.view}>
          <CredProfileView creditor={selectedCreditor} constants={salesmanConstants}/>
        </div>
      </div>
    </div>
  );
};

export default Home;

// Salesman Data
// 1-creditors associated with the salesman
// 2-create new creditor
// 3-see active creditors
// 4-dashboard
// 5-salesman profile
