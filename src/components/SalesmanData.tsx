import React, { useState, useEffect } from "react";
import { Modal, Table, Button } from "antd";
import { getSalesmanData } from "../utils/service";
import { useNavigate } from "react-router-dom";
import { render } from "@testing-library/react";

const SalesmanData = ({ salesman, isModalVisible, closeModal }) => {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchSalesmanData = async () => {
      console.log('.... salesman.id',salesman);
      const response = await getSalesmanData(salesman._id, navigate);
      console.log('.... response',response);
      setData(response.data);
    };
    fetchSalesmanData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  console.log(".... data", data);

  return (
    <Modal open={isModalVisible} footer={null} height={"80vh"} width={"80vw"}>
      {/* <Space style={{height: "100vh", width: "100vw", backgroundColor: "red", zIndex: 5}}> */}
      <div style={{ display: "inline-flex", justifyContent: "center", alignItems: "center", width: "100%" }}>
        title={salesman.username}
      </div>
      <Table
        columns={getColumns()}
        dataSource={data}
        footer={() => <div style={{ textAlign: "center" }}></div>}
        pagination={false}
      />
      <Button onClick={closeModal}>close</Button>
    </Modal>
  );
};

export default SalesmanData;

const getColumns = () => [
  { title: "Username", dataIndex: "username", render: (text)=> <span style={{fontWeight: "bold"}}>{text}</span> },
  { title: "Email", dataIndex: "email" },
  { title: "Phone", dataIndex: "phone" },
  { title: "First Name", dataIndex: "firstName" },
  { title: "Last Name", dataIndex: "lastName" },
  { title: "Age", dataIndex: "age" },
  { title: "Gender", dataIndex: "gender" },
  { title: "Address", dataIndex: "address" },
];
