import React, { useState, useEffect, useMemo } from "react";
import { getCreditors, editCreditor } from "../utils/service";
import {
  message,
  Table,
  FloatButton,
  Modal,
  Button,
  Popconfirm,
  Row,
  Col,
  Card,
  Statistic,
  Input,
  Space,
  Tag,
  Tooltip,
  Empty,
  Badge,
  Typography,
} from "antd";
import { useNavigate } from "react-router-dom";
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  TeamOutlined,
  ReloadOutlined,
  SearchOutlined,
  MailOutlined,
  ShopOutlined,
  CheckCircleOutlined,
  StopOutlined,
} from "@ant-design/icons";
import NewCreditor from "./NewCreditor";
import CustomForm from "../components/form";
import { ICreditor } from "@/utils/types";
import styles from "../styles/pages.home.module.css";
import { format as formatDate } from "date-fns";

const { Text } = Typography;

const Creditors = () => {
  const [creditors, setCreditors] = useState<ICreditor[]>([]);
  const [selectedCreditor, setSelectedCreditor] = useState<ICreditor | object>({});
  const [isEditable, setIsEditable] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [isModalVisible, setIsModalVisible] = useState<boolean>(false);
  const [searchText, setSearchText] = useState("");
  const [messageApi, contextHolder] = message.useMessage();
  const navigate = useNavigate();

  const fetchCreditors = async () => {
    setLoading(true);
    try {
      const res = await getCreditors(navigate, messageApi);
      const list = Array.isArray(res?.data) ? res.data : [];
      setCreditors(list);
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

  const filteredCreditors = useMemo(() => {
    if (!searchText.trim()) return creditors;
    const q = searchText.trim().toLowerCase();
    return creditors.filter((c) => {
      const hay = [
        c.businessName,
        c.email,
        c.firstName,
        c.lastName,
        c.phone,
        c.address,
        c.status,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [creditors, searchText]);

  const stats = useMemo(() => {
    const total = creditors.length;
    const active = creditors.filter((c) => c.status !== "suspended").length;
    const suspended = creditors.filter((c) => c.status === "suspended").length;
    return { total, active, suspended };
  }, [creditors]);

  const creditorPayloadFromForm = (values: Record<string, unknown>) => ({
    email: values.email,
    firstName: values.firstName,
    lastName: values.lastName,
    phone: values.phone,
    businessName: values.businessName,
    address: values.address,
    status: values.status,
  });

  const handleEdit = async (data, id: string) => {
    const hideLoading = messageApi.loading(`Editing Creditor...`, 0);
    const newUser = await editCreditor(creditorPayloadFromForm(data), id, navigate, messageApi);
    setIsEditable(false);
    setSelectedCreditor({});
    hideLoading();

    if (!newUser.success) return messageApi.error(newUser.message || "Update failed");
    fetchCreditors();
    messageApi.success(`Creditor edited successfully`);
  };

  const handleModalCancel = () => {
    setIsModalVisible(false);
    setIsEditable(false);
  };

  const onEdit = (data: ICreditor) => {
    setIsEditable(true);
    setSelectedCreditor(data);
  };

  const onDelete = async (data: ICreditor) => {
    const id = data._id;
    setLoading(true);

    await editCreditor(
      {
        email: data.email,
        firstName: data.firstName,
        lastName: data.lastName,
        phone: data.phone,
        businessName: data.businessName,
        address: data.address,
        status: data.status,
        is_deleted: true,
      },
      id,
      navigate,
      messageApi,
    );
    fetchCreditors();
    setLoading(false);
  };

  const showEmpty = !loading && creditors.length === 0;
  const showNoMatch = !loading && creditors.length > 0 && filteredCreditors.length === 0;

  return (
    <div className={styles.container}>
      {contextHolder}

      <div className={styles.dashboardHeader}>
        <div className={styles.headerContent}>
          <div className={styles.headerText}>
            <h1 className={styles.dashboardTitle}>Creditors</h1>
            <p className={styles.dashboardSubtitle}>
              People and businesses you manage — synced from your account.
            </p>
          </div>
          <Button
            type="primary"
            icon={<ReloadOutlined />}
            onClick={fetchCreditors}
            loading={loading}
            className={styles.refreshButton}
          >
            Refresh
          </Button>
        </div>
      </div>

      <div className={styles.statsSection}>
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={8}>
            <Card className={styles.statCard}>
              <Statistic
                title="Total creditors"
                value={stats.total}
                prefix={<TeamOutlined />}
                valueStyle={{ color: "#1890ff" }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={8}>
            <Card className={styles.statCard}>
              <Statistic
                title="Active"
                value={stats.active}
                prefix={<CheckCircleOutlined />}
                valueStyle={{ color: "#52c41a" }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={8}>
            <Card className={styles.statCard}>
              <Statistic
                title="Suspended"
                value={stats.suspended}
                prefix={<StopOutlined />}
                valueStyle={{ color: "#faad14" }}
              />
            </Card>
          </Col>
        </Row>
      </div>

      <div className={styles.filterSection}>
        <Card className={styles.filterCard}>
          <Row gutter={[16, 16]} align="middle">
            <Col xs={24} md={12} lg={10}>
              <Input
                allowClear
                placeholder="Search by business name, person name, email, or phone..."
                prefix={<SearchOutlined style={{ color: "#bfbfbf" }} />}
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                className={styles.searchInput}
                size="large"
              />
            </Col>
            <Col xs={24} md={12} lg={14}>
              <Space wrap>
                <Badge count={filteredCreditors.length} showZero color="#1890ff">
                  <Tag color="blue">Showing {filteredCreditors.length} of {creditors.length}</Tag>
                </Badge>
              </Space>
            </Col>
          </Row>
        </Card>
      </div>

      <div className={styles.tableSection}>
        <Card className={styles.tableCard}>
          {showEmpty ? (
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description="No creditors yet. Add your first one to get started."
            >
              <Button type="primary" icon={<PlusOutlined />} onClick={() => setIsModalVisible(true)}>
                Add creditor
              </Button>
            </Empty>
          ) : showNoMatch ? (
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description="No creditors match your search."
            >
              <Button type="default" onClick={() => setSearchText("")}>
                Clear search
              </Button>
            </Empty>
          ) : (
            <Table
              columns={columns(onEdit, onDelete)}
              dataSource={filteredCreditors}
              pagination={{
                pageSize: 8,
                showSizeChanger: true,
                showTotal: (total, range) => `${range[0]}–${range[1]} of ${total}`,
              }}
              loading={loading}
              rowKey="_id"
              className={styles.dataTable}
              scroll={{ x: 1100 }}
            />
          )}
        </Card>
      </div>

      <FloatButton
        icon={<PlusOutlined />}
        type="primary"
        onClick={() => setIsModalVisible(true)}
        className={styles.addButton}
        tooltip="Add creditor"
      />

      <Modal
        open={isModalVisible}
        onCancel={handleModalCancel}
        footer={null}
        width={800}
        destroyOnClose
        title={null}
      >
        <div className={styles.editSalesmanText}>Create new creditor</div>
        <NewCreditor
          onSuccess={() => {
            fetchCreditors();
            setIsModalVisible(false);
          }}
          footerLeftMargin={8}
        />
      </Modal>

      <Modal
        open={isEditable}
        onCancel={handleModalCancel}
        footer={null}
        width={600}
        centered
        className={styles.editSalesmanModal}
        destroyOnClose
        title={null}
      >
        <div className={styles.editSalesmanText}>Edit creditor</div>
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

export default Creditors;
const dash = (value: string | undefined | null) =>
  value != null && String(value).trim() !== "" ? value : "—";

const columns = (onEdit: (r: ICreditor) => void, onDelete: (r: ICreditor) => void) => [
  {
    title: "Account",
    key: "account",
    width: 260,
    fixed: "left" as const,
    render: (_: unknown, record: ICreditor) => (
      <div className={styles.userCell}>
        <div className={styles.userAvatar}>
          <ShopOutlined />
        </div>
        <div className={styles.userInfo}>
          <div className={styles.userName}>
            {dash(record.businessName) !== "—"
              ? record.businessName
              : dash(record.email)}
          </div>
          <div className={styles.userEmail}>
            <MailOutlined style={{ marginRight: 6, opacity: 0.65 }} />
            <Text type="secondary" ellipsis>
              {dash(record.email)}
            </Text>
          </div>
        </div>
      </div>
    ),
  },
  {
    title: "Full name",
    key: "fullName",
    width: 160,
    render: (_: unknown, record: ICreditor) => (
      <div className={styles.nameCell}>
        <span className={styles.fullName}>
          {dash(record.firstName)} {dash(record.lastName)}
        </span>
      </div>
    ),
  },
  {
    title: "Phone",
    dataIndex: "phone",
    key: "phone",
    width: 130,
    render: (phone: string) => <span className={styles.phone}>{dash(phone)}</span>,
  },
  {
    title: "Business",
    dataIndex: "businessName",
    key: "businessName",
    width: 160,
    ellipsis: true,
    render: (name: string) => (
      <Text ellipsis={{ tooltip: name }}>{dash(name)}</Text>
    ),
  },
  {
    title: "Status",
    dataIndex: "status",
    key: "status",
    width: 110,
    render: (status: ICreditor["status"]) => {
      const s = status || "active";
      return (
        <Tag color={s === "suspended" ? "orange" : "green"}>
          {s === "suspended" ? "Suspended" : "Active"}
        </Tag>
      );
    },
  },
  {
    title: "Address",
    dataIndex: "address",
    key: "address",
    width: 160,
    ellipsis: true,
    render: (address: string) => (
      <Text type="secondary" ellipsis={{ tooltip: address }}>
        {dash(address)}
      </Text>
    ),
  },
  {
    title: "Added",
    dataIndex: "createdAt",
    key: "createdAt",
    width: 130,
    render: (createdAt: string | Date | undefined) => {
      if (!createdAt) return "—";
      try {
        return formatDate(new Date(createdAt), "MMM d, yyyy");
      } catch {
        return "—";
      }
    },
  },
  {
    title: "Actions",
    key: "actions",
    width: 100,
    fixed: "right" as const,
    render: (_: unknown, record: ICreditor) => (
      <Space size="small">
        <Tooltip title="Edit">
          <Button
            type="text"
            icon={<EditOutlined />}
            onClick={() => onEdit(record)}
            className={styles.actionButton}
          />
        </Tooltip>
        <Popconfirm
          title="Delete creditor?"
          description="This marks the record as deleted. Continue?"
          onConfirm={() => onDelete(record)}
          okText="Delete"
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

