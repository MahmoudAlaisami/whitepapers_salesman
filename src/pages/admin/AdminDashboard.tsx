import React, { useState, useEffect } from "react";
import {
  Card,
  Row,
  Col,
  Statistic,
  Button,
  Table,
  Progress,
  Badge,
  Avatar,
  List,
  Tag,
  Space,
  Alert,
  Timeline,
  Typography,
  Modal,
  Input,
  message,
} from "antd";
import {
  UserOutlined,
  TeamOutlined,
  DollarOutlined,
  ShoppingCartOutlined,
  RiseOutlined,
  PlusOutlined,
  SettingOutlined,
  BellOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  ClockCircleOutlined,
  BarChartOutlined,
  PieChartOutlined,
  LineChartOutlined,
  KeyOutlined,
} from "@ant-design/icons";
import styles from "../../styles/pages.adminDashboard.module.css";
import { useNavigate } from "react-router-dom";
import { getSalesmen, resetSalesmanPassword } from "../../utils/service";
import { ISalesman } from "@/utils/types";

const { Title, Text } = Typography;

const AdminDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [salesmen, setSalesmen] = useState<ISalesman[]>([]);
  const [resetModalOpen, setResetModalOpen] = useState(false);
  const [selectedSalesman, setSelectedSalesman] = useState<ISalesman | null>(null);
  const [newPassword, setNewPassword] = useState("");
  const [resetLoading, setResetLoading] = useState(false);
  const [messageApi, contextHolder] = message.useMessage();
  const navigate = useNavigate();
  const [dashboardData, setDashboardData] = useState({
    totalUsers: 0,
    activeUsers: 0,
    totalSales: 0,
    monthlyRevenue: 0,
    systemHealth: 100,
    recentActivities: [],
    topPerformers: [] as ISalesman[],
    systemAlerts: [],
  });

  // Mock data - replace with actual API calls
  useEffect(() => {
    const fetchDashboardData = async () => {
      setLoading(true);
      const salesmenResponse = await getSalesmen(navigate, messageApi);
      const fetchedSalesmen = salesmenResponse?.data || [];
      setSalesmen(fetchedSalesmen);

      setDashboardData({
        totalUsers: fetchedSalesmen.length,
        activeUsers: fetchedSalesmen.filter((s: ISalesman) => !s.is_deleted).length,
        totalSales: 3456,
        monthlyRevenue: 125000,
        systemHealth: 98,
        recentActivities: [
          {
            id: 1,
            type: "user",
            action: "New user registered",
            user: "John Doe",
            time: "2 minutes ago",
            status: "success",
          },
          {
            id: 2,
            type: "sale",
            action: "Sale completed",
            user: "Jane Smith",
            amount: "$2,500",
            time: "5 minutes ago",
            status: "success",
          },
          {
            id: 3,
            type: "system",
            action: "System backup completed",
            time: "1 hour ago",
            status: "info",
          },
          {
            id: 4,
            type: "alert",
            action: "High server load detected",
            time: "2 hours ago",
            status: "warning",
          },
        ],
        topPerformers: fetchedSalesmen,
        systemAlerts: [
          { id: 1, type: "success", message: "All systems operational", time: "5 minutes ago" },
          { id: 2, type: "warning", message: "Database backup in progress", time: "1 hour ago" },
          { id: 3, type: "info", message: "Scheduled maintenance tonight", time: "2 hours ago" },
        ],
      });
      setLoading(false);
    };

    fetchDashboardData();
  }, [navigate, messageApi]);

  const openResetPasswordModal = (record: ISalesman) => {
    setSelectedSalesman(record);
    setNewPassword("");
    setResetModalOpen(true);
  };

  const handleResetPassword = async () => {
    if (!selectedSalesman?._id) return;
    if (newPassword.length < 8) {
      messageApi.error("Password must be at least 8 characters.");
      return;
    }

    setResetLoading(true);
    try {
      const response = await resetSalesmanPassword(selectedSalesman._id, newPassword, navigate, messageApi);

      if (!response?.success) {
        return messageApi.error(response?.message || "Failed to reset password.");
      }

      messageApi.success("Password reset successfully.");
      setResetModalOpen(false);
      setSelectedSalesman(null);
      setNewPassword("");
    } finally {
      setResetLoading(false);
    }
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "user":
        return <UserOutlined />;
      case "sale":
        return <ShoppingCartOutlined />;
      case "system":
        return <SettingOutlined />;
      case "alert":
        return <ExclamationCircleOutlined />;
      default:
        return <ClockCircleOutlined />;
    }
  };

  const getActivityColor = (status: string) => {
    switch (status) {
      case "success":
        return "green";
      case "warning":
        return "orange";
      case "error":
        return "red";
      case "info":
        return "blue";
      default:
        return "gray";
    }
  };

  const columns = [
    {
      title: "Name",
      dataIndex: "username",
      key: "name",
      render: (text: string) => (
        <div className={styles.performerCell}>
          <Avatar icon={<UserOutlined />} size={40} />
          <span className={styles.performerName}>{text}</span>
        </div>
      ),
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
      render: (value: string) => <Text>{value || "-"}</Text>,
    },
    {
      title: "Status",
      dataIndex: "is_deleted",
      key: "status",
      render: (isDeleted: boolean) => (
        <Tag color={isDeleted ? "red" : "green"}>{isDeleted ? "Inactive" : "Active"}</Tag>
      ),
    },
    {
      title: "Action",
      key: "action",
      render: (_: unknown, record: ISalesman) => (
        <Button icon={<KeyOutlined />} onClick={() => openResetPasswordModal(record)} disabled={record.is_deleted}>
          Reset Password
        </Button>
      ),
    },
  ];

  return (
    <div className={styles.dashboardContainer}>
      {contextHolder}
      <div className={styles.dashboardContent}>
        {/* Dashboard Header */}
        <div className={styles.dashboardHeader}>
          <div className={styles.headerContent}>
            <div className={styles.headerText}>
              <Title level={2} className={styles.dashboardTitle}>
                Super Admin Dashboard
              </Title>
              <Text className={styles.dashboardSubtitle}>
                Welcome back! Here's what's happening with your system today.
              </Text>
            </div>
            <div className={styles.headerActions}>
              <Button type="primary" icon={<PlusOutlined />} size="large">
                Quick Action
              </Button>
              <Button icon={<SettingOutlined />} size="large">
                Settings
              </Button>
            </div>
          </div>
        </div>

        {/* System Status Alert */}
        <div className={styles.systemStatus}>
          <Alert
            message="System Status"
            description={`All systems are running smoothly. Health: ${dashboardData.systemHealth}%`}
            type="success"
            showIcon
            icon={<CheckCircleOutlined />}
            action={
              <Button size="small" type="text">
                View Details
              </Button>
            }
          />
        </div>

        {/* Overview Statistics */}
        <div className={styles.statsSection}>
          <Row gutter={[24, 24]}>
            <Col xs={24} sm={12} lg={6}>
              <Card className={styles.statCard} loading={loading}>
                <Statistic
                  title="Total Users"
                  value={dashboardData.totalUsers}
                  prefix={<UserOutlined />}
                  valueStyle={{ color: "var(--color-info)" }}
                  suffix="users"
                />
                <div className={styles.statTrend}>
                  <RiseOutlined style={{ color: "var(--color-success)" }} />
                  <Text type="success">+12% this month</Text>
                </div>
              </Card>
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <Card className={styles.statCard} loading={loading}>
                <Statistic
                  title="Active Users"
                  value={dashboardData.activeUsers}
                  prefix={<TeamOutlined />}
                  valueStyle={{ color: "var(--color-success)" }}
                  suffix="online"
                />
                <div className={styles.statTrend}>
                  <RiseOutlined style={{ color: "var(--color-success)" }} />
                  <Text type="success">+8% this week</Text>
                </div>
              </Card>
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <Card className={styles.statCard} loading={loading}>
                <Statistic
                  title="Total Sales"
                  value={dashboardData.totalSales}
                  prefix={<ShoppingCartOutlined />}
                  valueStyle={{ color: "var(--color-primary)" }}
                  suffix="orders"
                />
                <div className={styles.statTrend}>
                  <RiseOutlined style={{ color: "var(--color-success)" }} />
                  <Text type="success">+15% this month</Text>
                </div>
              </Card>
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <Card className={styles.statCard} loading={loading}>
                <Statistic
                  title="Monthly Revenue"
                  value={dashboardData.monthlyRevenue}
                  prefix={<DollarOutlined />}
                  valueStyle={{ color: "var(--color-error)" }}
                  precision={2}
                />
                <div className={styles.statTrend}>
                  <RiseOutlined style={{ color: "var(--color-success)" }} />
                  <Text type="success">+22% this month</Text>
                </div>
              </Card>
            </Col>
          </Row>
        </div>

        {/* Main Content Grid */}
        <Row gutter={[24, 24]}>
          {/* Recent Activity */}
          <Col xs={24} lg={12}>
            <Card
              title={
                <Space>
                  <BellOutlined />
                  Recent Activity
                </Space>
              }
              className={styles.activityCard}
              loading={loading}
            >
              <Timeline>
                {dashboardData.recentActivities.map((activity) => (
                  <Timeline.Item
                    key={activity.id}
                    dot={getActivityIcon(activity.type)}
                    color={getActivityColor(activity.status)}
                  >
                    <div className={styles.activityItem}>
                      <Text strong>{activity.action}</Text>
                      {activity.user && <Text type="secondary"> by {activity.user}</Text>}
                      {activity.amount && <Text type="success"> - {activity.amount}</Text>}
                      <div className={styles.activityTime}>{activity.time}</div>
                    </div>
                  </Timeline.Item>
                ))}
              </Timeline>
            </Card>
          </Col>

          {/* Top Performers */}
          <Col xs={24} lg={12}>
            <Card
              title={
                <Space>
                  <BarChartOutlined />
                  Salesmen
                </Space>
              }
              className={styles.performersCard}
              loading={loading}
            >
              <Table columns={columns} dataSource={salesmen} pagination={false} size="small" rowKey="_id" />
            </Card>
          </Col>

          {/* System Health */}
          <Col xs={24} lg={8}>
            <Card title="System Health" className={styles.healthCard} loading={loading}>
              <div className={styles.healthContent}>
                <Progress
                  type="circle"
                  percent={dashboardData.systemHealth}
                  strokeColor={{
                    "0%": "var(--color-info)",
                    "100%": "var(--color-success)",
                  }}
                  size={120}
                />
                <div className={styles.healthDetails}>
                  <Text strong>Overall Health</Text>
                  <Text type="secondary">All systems operational</Text>
                </div>
              </div>
            </Card>
          </Col>

          {/* Quick Actions */}
          <Col xs={24} lg={8}>
            <Card title="Quick Actions" className={styles.actionsCard} loading={loading}>
              <Space direction="vertical" size="middle" style={{ width: "100%" }}>
                <Button type="primary" icon={<UserOutlined />} block>
                  Add New User
                </Button>
                <Button icon={<TeamOutlined />} block>
                  Manage Teams
                </Button>
                <Button icon={<BarChartOutlined />} block>
                  Generate Report
                </Button>
                <Button icon={<SettingOutlined />} block>
                  System Settings
                </Button>
              </Space>
            </Card>
          </Col>

          {/* System Alerts */}
          <Col xs={24} lg={8}>
            <Card title="System Alerts" className={styles.alertsCard} loading={loading}>
              <List
                dataSource={dashboardData.systemAlerts}
                renderItem={(alert) => (
                  <List.Item>
                    <List.Item.Meta
                      avatar={<Badge color={getActivityColor(alert.type)} dot />}
                      title={alert.message}
                      description={alert.time}
                    />
                  </List.Item>
                )}
              />
            </Card>
          </Col>
        </Row>

        {/* Charts Section */}
        <Row gutter={[24, 24]} style={{ marginTop: 24 }}>
          <Col xs={24} lg={12}>
            <Card
              title={
                <Space>
                  <LineChartOutlined />
                  Sales Trend
                </Space>
              }
              className={styles.chartCard}
              loading={loading}
            >
              <div className={styles.chartPlaceholder}>
                <PieChartOutlined style={{ fontSize: 48, color: "var(--color-gray-300)" }} />
                <Text type="secondary">Chart visualization will be implemented here</Text>
              </div>
            </Card>
          </Col>
          <Col xs={24} lg={12}>
            <Card
              title={
                <Space>
                  <PieChartOutlined />
                  User Distribution
                </Space>
              }
              className={styles.chartCard}
              loading={loading}
            >
              <div className={styles.chartPlaceholder}>
                <BarChartOutlined style={{ fontSize: 48, color: "var(--color-gray-300)" }} />
                <Text type="secondary">Chart visualization will be implemented here</Text>
              </div>
            </Card>
          </Col>
        </Row>
      </div>
      <Modal
        title={`Reset Password${selectedSalesman?.username ? `: ${selectedSalesman.username}` : ""}`}
        open={resetModalOpen}
        onCancel={() => setResetModalOpen(false)}
        onOk={handleResetPassword}
        confirmLoading={resetLoading}
        okText="Reset"
      >
        <Input.Password
          placeholder="Enter new password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />
      </Modal>
    </div>
  );
};

export default AdminDashboard;
