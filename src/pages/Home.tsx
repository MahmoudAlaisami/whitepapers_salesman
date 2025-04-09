import React, { useState, useEffect } from "react";
import NavBar from "../components/NavBar";
import { getCreditors, editCreditor } from "../utils/service";
import { message, Table, FloatButton, Modal, Button, Popconfirm } from "antd";
import { useNavigate } from "react-router-dom";
// import { salesmanConstants } from "../config/constants";
import { PlusOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import NewCreditor from "./NewCreditor";
import CustomForm, { formatFormValues } from "../components/form";
import { ICreditor } from "@/utils/types";
import styles from "../styles/pages.home.module.css";
import { differenceInYears } from 'date-fns';

const AdminHome = () => {
  const [creditors, setCreditors] = useState([]);
  const [selectedCreditor, setSelectedCreditor] = useState<ICreditor | object>({});
  const [isEditable, setIsEditable] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [isModalVisible, setIsModalVisible] = useState<boolean>(false);
  const [messageApi, contextHolder] = message.useMessage();
  const navigate = useNavigate();

  const fetchCreditors = async () => {
    setLoading(true);
    try {
      const creditors = await getCreditors(navigate, messageApi);
      setCreditors(creditors.data);
    } catch (error) {
      console.error("Failed to fetch creditors:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCreditors();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleEdit = async (data, id: string) => {
    const hideLoading = messageApi.loading(`Editing Creditor...`, 0);
    const newUser = await editCreditor(formatFormValues(data), id, navigate, messageApi);
    setIsEditable(false);
    setSelectedCreditor({});
    hideLoading();

    if(!newUser.success) return messageApi.error(`111 ${newUser.message}`);
    fetchCreditors();
    messageApi.success(`Creditor Edited Successfully`);
  };

  const handleModalCancel = () => {
    setIsModalVisible(false);
    setIsEditable(false);
  };

  const onEdit = (data) => {
    setIsEditable(true);
    // console.log('.... admin data',data);
    setSelectedCreditor(data);
  };

  const onDelete = async(data: ICreditor) => {
    const id = data._id
    setLoading(true);
    data.is_deleted = true;
    delete data._id
    delete data.createdAt
    delete data.updatedAt
    // console.log('.... onDelete',data);

    await editCreditor(formatFormValues(data), id, navigate, messageApi);
    fetchCreditors();
    setLoading(false);
  };


  return (
    <div className={styles.container}>
      {contextHolder}
      <NavBar />
      <Table
        columns={columns(onEdit, onDelete)}
        dataSource={creditors}
        pagination={creditors.length > 8 ? { pageSize: 8 } : false}
        loading={loading}
        rowKey="_id"
        // style={{paddingLeft: "9%", paddingRight: "8%"}}
        // bordered
      />
      <FloatButton icon={<PlusOutlined />} type="primary" onClick={()=>setIsModalVisible(true)} />

      <Modal
        // title="Create New Creditor"
        open={isModalVisible}
        onCancel={handleModalCancel}
        footer={null}
        width={800}
      >
        <div className={styles.editSalesmanText}>Create New Creditor</div>
        <NewCreditor
          onSuccess={() => {
            console.log('.... 444',);
            fetchCreditors();
            setIsModalVisible(false);
            console.log('.... 555',);
          }}
          footerLeftMargin={8}
        />
      </Modal>

      <Modal
        // title="Edit Creditor"
        open={isEditable}
        onCancel={handleModalCancel}
        footer={null}
        width={600}
        centered
        className={styles.editSalesmanModal}
      >
        <div className={styles.editSalesmanText}>Edit Creditor</div>
        <CustomForm
          onSubmit={(values) => handleEdit(values, (selectedCreditor as ICreditor)?._id)}
          initialValues={selectedCreditor as Record<string, string | number>}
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
    title: "Age",
    dataIndex: "birthDate",
    key: "birthDate",
    render: (birthDate: Date) => {
      if (!birthDate) return "";
      return `${differenceInYears(new Date(), new Date(birthDate))} years`;
    },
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
