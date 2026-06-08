import React, { useState, useEffect } from "react";
import { getSalesmen, editSalesman, resetSalesmanPassword } from "../../utils/service";
import {
  message,
  Table,
  FloatButton,
  Modal,
  Button,
  Popconfirm,
  Card,
  Row,
  Col,
  Statistic,
  Input,
  Select,
  Space,
  Tooltip,
  Badge,
  Skeleton,
  Empty,
  Tag,
} from "antd";
import { useNavigate } from "react-router-dom";
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  SearchOutlined,
  FilterOutlined,
  UserOutlined,
  TeamOutlined,
  EyeOutlined,
  KeyOutlined,
} from "@ant-design/icons";
import NewSalesman from "../NewSalesman";
import CustomForm, { formatFormValues } from "../../components/form";
import { ISalesman } from "@/utils/types";
import styles from "../../styles/pages.home.module.css";
import { differenceInYears } from "date-fns";

const AdminHome = () => {
  const [salesmen, setSalesmen] = useState([]);
  const [filteredSalesmen, setFilteredSalesmen] = useState([]);
  const [selectedSalesman, setSelectedSalesman] = useState<ISalesman | object>({});
  const [isEditable, setIsEditable] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [isModalVisible, setIsModalVisible] = useState<boolean>(false);
  const [searchText, setSearchText] = useState<string>("");
  const [genderFilter, setGenderFilter] = useState<string>("all");
  const [messageApi, contextHolder] = message.useMessage();
  const [resetModalVisible, setResetModalVisible] = useState<boolean>(false);
  const [resetLoading, setResetLoading] = useState<boolean>(false);
  const [passwordToReset, setPasswordToReset] = useState<string>("");
  const [salesmanToReset, setSalesmanToReset] = useState<ISalesman | null>(null);
  const navigate = useNavigate();

  const fetchSalesmen = async () => {
    setLoading(true);
    try {
      const salesmen = await getSalesmen(navigate, messageApi);
      setSalesmen(salesmen.data);
      setFilteredSalesmen(salesmen.data);
    } catch (error) {
      console.error("Failed to fetch salesmen:", error);
    } finally {
      setLoading(false);
    }
  };

  // Filter and search functionality
  useEffect(() => {
    let filtered = salesmen;

    // Search filter
    if (searchText) {
      filtered = filtered.filter(
        (salesman: ISalesman) =>
          salesman.username?.toLowerCase().includes(searchText.toLowerCase()) ||
          salesman.firstName?.toLowerCase().includes(searchText.toLowerCase()) ||
          salesman.lastName?.toLowerCase().includes(searchText.toLowerCase()) ||
          salesman.email?.toLowerCase().includes(searchText.toLowerCase())
      );
    }

    // Gender filter
    if (genderFilter !== "all") {
      filtered = filtered.filter((salesman: ISalesman) => salesman.gender === genderFilter);
    }

    setFilteredSalesmen(filtered);
  }, [salesmen, searchText, genderFilter]);

  useEffect(() => {
    fetchSalesmen();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleEdit = async (data, id: string) => {
    const hideLoading = messageApi.loading(`Editing Salesman...`, 0);
    const newUser = await editSalesman(formatFormValues(data), id, navigate, messageApi);
    setIsEditable(false);
    setSelectedSalesman({});
    hideLoading();

    if (!newUser.success) return messageApi.error(`${newUser.message}`);
    fetchSalesmen();
    messageApi.success(`Salesman Edited Successfully`);
  };

  const handleModalCancel = () => {
    setIsModalVisible(false);
    setIsEditable(false);
  };

  const onEdit = (data) => {
    setIsEditable(true);
    // console.log('.... admin data',data);
    setSelectedSalesman(data);
  };

  const onDelete = async (data: ISalesman) => {
    const id = data._id;
    setLoading(true);
    data.is_deleted = true;
    delete data._id;
    delete data.createdAt;
    delete data.updatedAt;
    // console.log('.... onDelete',data);

    await editSalesman(formatFormValues(data), id, navigate, messageApi);
    fetchSalesmen();
    setLoading(false);
  };

  const onResetPassword = (data: ISalesman) => {
    setSalesmanToReset(data);
    setPasswordToReset("");
    setResetModalVisible(true);
  };

  const handleResetPassword = async () => {
    if (!salesmanToReset?._id) return;
    if (passwordToReset.length < 8) {
      return messageApi.error("Password must be at least 8 characters.");
    }

    setResetLoading(true);
    const hideLoading = messageApi.loading("Resetting password...", 0);
    try {
      const response = await resetSalesmanPassword(
        salesmanToReset._id,
        passwordToReset,
        navigate,
        messageApi
      );
      if (!response?.success) {
        return messageApi.error(response?.message || "Failed to reset password.");
      }
      messageApi.success("Password reset successfully.");
      setResetModalVisible(false);
      setSalesmanToReset(null);
      setPasswordToReset("");
    } finally {
      hideLoading();
      setResetLoading(false);
    }
  };

  // Calculate statistics
  const totalSalesmen = salesmen.length;
  const activeSalesmen = salesmen.filter((s: ISalesman) => !s.is_deleted).length;
  const maleSalesmen = salesmen.filter((s: ISalesman) => s.gender === "male").length;
  const femaleSalesmen = salesmen.filter((s: ISalesman) => s.gender === "female").length;

  return (
    <div className={styles.container}>
      {contextHolder}

      {/* Dashboard Header */}
      <div className={styles.dashboardHeader}>
        <div className={styles.headerContent}>
          {/* <div className={styles.headerText}>
            <h1 className={styles.dashboardTitle}>Sales Team Management</h1>
            <p className={styles.dashboardSubtitle}>
              Manage your sales team members and track performance
            </p>
          </div>
          <Button
            type="primary"
            icon={<ReloadOutlined />}
            onClick={fetchSalesmen}
            loading={loading}
            className={styles.refreshButton}
          >
            Refresh
          </Button> */}
        </div>
      </div>

      {/* Statistics Cards */}
      <div className={styles.statsSection}>
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12} md={6}>
            <Card className={styles.statCard}>
              <Statistic
                title="Total Salesmen"
                value={totalSalesmen}
                prefix={<TeamOutlined />}
                valueStyle={{ color: "var(--color-info)" }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card className={styles.statCard}>
              <Statistic
                title="Active Members"
                value={activeSalesmen}
                prefix={<UserOutlined />}
                valueStyle={{ color: "var(--color-success)" }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card className={styles.statCard}>
              <Statistic title="Male" value={maleSalesmen} valueStyle={{ color: "var(--color-primary)" }} />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card className={styles.statCard}>
              <Statistic title="Female" value={femaleSalesmen} valueStyle={{ color: "var(--color-secondary)" }} />
            </Card>
          </Col>
        </Row>
      </div>

      {/* Search and Filter Section */}
      <div className={styles.filterSection}>
        <Card className={styles.filterCard}>
          <Row gutter={[16, 16]} align="middle">
            <Col xs={24} sm={12} md={8}>
              <Input
                placeholder="Search salesmen..."
                prefix={<SearchOutlined />}
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                className={styles.searchInput}
                allowClear
              />
            </Col>
            <Col xs={24} sm={12} md={6}>
              <Select
                placeholder="Filter by gender"
                value={genderFilter}
                onChange={setGenderFilter}
                className={styles.filterSelect}
                suffixIcon={<FilterOutlined />}
              >
                <Select.Option value="all">All Genders</Select.Option>
                <Select.Option value="male">Male</Select.Option>
                <Select.Option value="female">Female</Select.Option>
              </Select>
            </Col>
            <Col xs={24} sm={24} md={10}>
              <Space>
                <Badge count={filteredSalesmen.length} showZero>
                  <Tag color="blue">
                    Showing {filteredSalesmen.length} of {totalSalesmen}
                  </Tag>
                </Badge>
              </Space>
            </Col>
          </Row>
        </Card>
      </div>

      {/* Table Section */}
      <div className={styles.tableSection}>
        <Card className={styles.tableCard}>
          {loading ? (
            <Skeleton active paragraph={{ rows: 8 }} />
          ) : filteredSalesmen.length === 0 ? (
            <Empty description="No salesmen found" image={Empty.PRESENTED_IMAGE_SIMPLE}>
              <Button type="primary" onClick={() => setIsModalVisible(true)}>
                Add First Salesman
              </Button>
            </Empty>
          ) : (
            <Table
              columns={columns(onEdit, onDelete, onResetPassword)}
              dataSource={filteredSalesmen}
              pagination={{
                pageSize: 10,
                showSizeChanger: true,
                showQuickJumper: true,
                showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} items`,
              }}
              loading={loading}
              rowKey="_id"
              className={styles.dataTable}
              scroll={{ x: 1200 }}
            />
          )}
        </Card>
      </div>

      <FloatButton
        icon={<PlusOutlined />}
        type="primary"
        onClick={() => setIsModalVisible(true)}
        className={styles.addButton}
        tooltip="Add New Salesman"
      />

      <Modal
        // title="Create New Salesman"
        open={isModalVisible}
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
        open={isEditable}
        onCancel={handleModalCancel}
        footer={null}
        width={600}
        centered
        className={styles.editSalesmanModal}
      >
        <div className={styles.editSalesmanText}>Edit Salesman</div>
        <CustomForm
          onSubmit={(values) => handleEdit(values, (selectedSalesman as ISalesman)?._id)}
          initialValues={selectedSalesman as Record<string, string | number>}
          fieldsToOmit={["password"]}
          isSubmittable={true}
          footerLeftMargin={10}
        />
      </Modal>

      <Modal
        title={`Reset Password${salesmanToReset?.username ? `: ${salesmanToReset.username}` : ""}`}
        open={resetModalVisible}
        onCancel={() => setResetModalVisible(false)}
        onOk={handleResetPassword}
        confirmLoading={resetLoading}
        okText="Reset"
      >
        <Input.Password
          placeholder="Enter new password"
          value={passwordToReset}
          onChange={(e) => setPasswordToReset(e.target.value)}
        />
      </Modal>
    </div>
  );
};

export default AdminHome;

const columns = (onEdit, onDelete, onResetPassword) => [
  {
    title: "User",
    dataIndex: "username",
    key: "username",
    width: 200,
    render: (value, record: ISalesman) => (
      <div className={styles.userCell}>
        <div className={styles.userAvatar}>
          <UserOutlined />
        </div>
        <div className={styles.userInfo}>
          <div className={styles.userName}>{value}</div>
          <div className={styles.userEmail}>{record.email}</div>
        </div>
      </div>
    ),
  },
  {
    title: "Full Name",
    key: "fullName",
    width: 180,
    render: (_, record: ISalesman) => (
      <div className={styles.nameCell}>
        <div className={styles.fullName}>
          {record.firstName} {record.lastName}
        </div>
      </div>
    ),
  },
  {
    title: "Contact",
    key: "contact",
    width: 150,
    render: (_, record: ISalesman) => (
      <div className={styles.contactCell}>
        <div className={styles.phone}>{record.phone}</div>
      </div>
    ),
  },
  {
    title: "Age",
    dataIndex: "birthDate",
    key: "birthDate",
    width: 100,
    render: (birthDate: Date) => {
      if (!birthDate) return <Tag color="default">N/A</Tag>;
      const age = differenceInYears(new Date(), new Date(birthDate));
      return <Tag color="blue">{age} years</Tag>;
    },
  },
  {
    title: "Gender",
    dataIndex: "gender",
    key: "gender",
    width: 100,
    render: (gender: string) => {
      const color = gender === "male" ? "blue" : gender === "female" ? "pink" : "default";
      return <Tag color={color}>{gender?.charAt(0).toUpperCase() + gender?.slice(1)}</Tag>;
    },
  },
  {
    title: "Status",
    dataIndex: "is_deleted",
    key: "status",
    width: 100,
    render: (isDeleted: boolean) => (
      <Tag color={isDeleted ? "red" : "green"}>{isDeleted ? "Inactive" : "Active"}</Tag>
    ),
  },
  {
    title: "Actions",
    key: "actions",
    width: 120,
    fixed: "right" as const,
    render: (_, record: ISalesman) => (
      <Space size="small">
        <Tooltip title="Edit">
          <Button
            type="text"
            icon={<EditOutlined />}
            onClick={() => onEdit(record)}
            className={styles.actionButton}
          />
        </Tooltip>
        <Tooltip title="View Details">
          <Button type="text" icon={<EyeOutlined />} className={styles.actionButton} />
        </Tooltip>
        <Tooltip title="Reset Password">
          <Button
            type="text"
            icon={<KeyOutlined />}
            onClick={() => onResetPassword(record)}
            className={styles.actionButton}
            disabled={record.is_deleted}
          />
        </Tooltip>
        <Popconfirm
          title="Delete Salesman"
          description="Are you sure you want to delete this salesman? This action cannot be undone."
          onConfirm={() => onDelete(record)}
          okText="Yes, Delete"
          cancelText="Cancel"
          okType="danger"
        >
          <Tooltip title="Delete">
            <Button type="text" danger icon={<DeleteOutlined />} className={styles.actionButton} />
          </Tooltip>
        </Popconfirm>
      </Space>
    ),
  },
];
