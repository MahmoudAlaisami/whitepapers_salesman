import React, { useState, useEffect } from "react";
import NavBar from "../components/NavBar";
import { getSalesmen, editSalesman } from "../utils/service";
import { message, Table, FloatButton, Modal, Button, Popconfirm, Result } from "antd";
import { useNavigate } from "react-router-dom";
// import { adminConstants } from "../config/constants";
import styles from "../styles/pages.home.module.css";
import { PlusOutlined, EditOutlined, DeleteOutlined, LoadingOutlined } from "@ant-design/icons";
import NewSalesman from "./NewSalesman";
import CustomForm, { formatFormValues } from "../components/form";

const AdminHome = () => {
  const [salesmen, setSalesmen] = useState([]);
  const [selectedSalesman, setSelectedSalesman] = useState({});
  const [isEditable, setIsEditable] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const navigate = useNavigate();

  const fetchSalesmen = async () => {
    setLoading(true);
    try {
      const salesmen = await getSalesmen(navigate);
      setSalesmen(salesmen.data);
      console.log('.... 1st',salesmen[0]);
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

  const handleEdit = async (data, id, state) => {
    // const formattedData = formatFormValues(data);
    setIsEditable(false);
    const hideLoading = message.loading(`${state}ing Salesman...`, 0);
    const newUser = await editSalesman(formatFormValues(data), id, navigate);
    hideLoading();
    if(!newUser.success) return message.error(`${newUser.message}`);
    setSelectedSalesman({});
    fetchSalesmen();
    message.success(`Salesman ${state}ed Successfully`);
  };
  console.log('.... 1st',salesmen[0]);

  const showModal = () => {
    setIsModalVisible(true);
  };

  const handleModalCancel = () => {
    setIsModalVisible(false);
    setIsEditable(false);
  };

  const onEdit = (data) => {
    setIsEditable(true);
    console.log('.... admin data',data);
    setSelectedSalesman(data);
  };

  const onDelete = (data) => {
    console.log(".... ", data);
  };


  return (
    <div className={styles.container}>
      <NavBar />
      <Table
        columns={columns(onEdit, onDelete)}
        dataSource={salesmen}
        pagination={salesmen.length > 8 ? { pageSize: 8 } : false}
        loading={loading}
      />
      <FloatButton icon={<PlusOutlined />} type="primary" onClick={showModal} />
      <Modal
        // title="Create New Salesman"
        visible={isModalVisible}
        onCancel={handleModalCancel}
        footer={null}
        width={800}
      >
        <div className={styles.editSalesmanText}>Create New Salesman</div>
        <NewSalesman
          onSuccess={() => {
            fetchSalesmen();
            setIsModalVisible(false);
          }}
          footerLeftMargin={8}
        />
      </Modal>
      <Modal
        // title="Edit Salesman"
        visible={isEditable}
        onCancel={handleModalCancel}
        footer={null}
        width={600}
        centered
        className={styles.editSalesmanModal}
      >
        <div className={styles.editSalesmanText}>Edit Salesman</div>
        <CustomForm
          onSubmit={(values) => handleEdit(values, selectedSalesman._id, "Edit")}
          initialValues={selectedSalesman}
          fieldsToOmit={["password"]}
          isSubmittable={true}
          footerLeftMargin={10}
        />
      </Modal>
    </div>
  );
};

export default AdminHome;

const columns = (onEdit, onDelete) => [
  {
    title: "First Name",
    dataIndex: "firstName",
    key: "firstName",
  },
  {
    title: "Last Name",
    dataIndex: "lastName",
    key: "lastName",
  },
  {
    title: "Username",
    dataIndex: "username",
    key: "username",
    // render: (value) => <a onClick={()=> console.log(value)} style={{fontSize: "16px", }}>{text}</a>,
    render: (value) => <a>{value}</a>,
  },
  {
    title: "Email",
    dataIndex: "email",
    key: "email",
  },
  {
    title: "Phone Number",
    dataIndex: "phone",
    key: "phone",
  },
  {
    title: "Age",
    dataIndex: "age",
    key: "age",
  },
  {
    title: "Gender",
    dataIndex: "gender",
    key: "gender",
  },
  {
    title: "Address",
    dataIndex: "address",
    key: "address",
  },
  {
    title: "Actions",
    dataIndex: "actions",
    key: "actions",
    render: (_, record) => (
      <div style={{ display: "flex", gap: 5 }}>
        <Button onClick={() => onEdit(record)} style={{padding: 0, paddingRight: 5, paddingLeft: 5, height: 20, marginTop: "auto", marginBottom: "auto"}}>
          <EditOutlined style={{fontSize: 12}}/>
        </Button>
        <Popconfirm
          title="Are you sure you want to delete this record?"
          onConfirm={() => onDelete(record)}
          okType="danger"
        >
          <Button danger style={{padding: 0, paddingRight: 5, paddingLeft: 5, height: 20, marginTop: "auto", marginBottom: "auto"}}>
            <DeleteOutlined style={{fontSize: 12}}/>
          </Button>
        </Popconfirm>
      </div>
    ),
  },
];
