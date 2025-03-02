import React, { useState, useEffect } from "react";
import NavBar from "../components/NavBar";
import { getSalesmen, editSalesman } from "../utils/service";
import ListItems from "../components/ListItems";
import CredProfileView from "../components/CredProfileView";
import { message } from "antd";
import { useNavigate } from "react-router-dom";
import { adminConstants } from "../config/constants";
import styles from "../styles/pages.home.module.css";

const AdminHome = () => {
  const [salesmen, setSalesmen] = useState([]);
  const [selectedSalesman, setSelectedSalesman] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const fetchSalesmen = async () => {
    setLoading(true);
    try {
      const salesmen = await getSalesmen(navigate);
      console.log(".... salesmen", salesmen, loading);
      setSalesmen(salesmen.data);
    } catch (error) {
      console.error("Failed to fetch salesmen:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSalesmen();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSalesmanSelect = (data) => {
    console.log(".... User Selected", data);
    if (data === selectedSalesman) return setSelectedSalesman({});
    setSelectedSalesman(data);
  };

  const handleSalesEdit = async (data, id, state) => {
    console.log('.... handle edit', data, id, state);
    const hideLoading = message.loading(`${state}ing Salesman...`, 0)
    const newUser = await editSalesman(data, id, navigate);
    console.log('.... handle edit done',newUser);
    fetchSalesmen();
    if(state == "Edit") setSelectedSalesman(newUser.data);
    hideLoading();
    message.success(`Salesman ${state}ed Successfully`)
  }

  return (
    <div className={styles.container}>
      <NavBar />
      <div className={styles.app}>
        <div className={styles.list}>
          <ListItems
            creditors={salesmen}
            selectCreditor={handleSalesmanSelect}
            selectedCreditor={selectedSalesman}
            loading={loading}
            constants={adminConstants}
          />
        </div>
        <div className={styles.view}>
          <CredProfileView
            creditor={selectedSalesman}
            constants={adminConstants}
            onEdit={handleSalesEdit}
          />
        </div>
      </div>
    </div>
  );
};

export default AdminHome;
