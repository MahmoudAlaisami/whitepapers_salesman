import React, { useState, useEffect, useCallback } from "react";
import {
  message,
  Row,
  Col,
  Card,
  Statistic,
  Button,
  Table,
  Typography,
  Tag,
  Empty,
} from "antd";
import {
  ReloadOutlined,
  TeamOutlined,
  CheckCircleOutlined,
  StopOutlined,
  FileTextOutlined,
  UserAddOutlined,
  ArrowRightOutlined,
} from "@ant-design/icons";
import { Link, useNavigate } from "react-router-dom";
import { format as formatDate, parseISO, isValid } from "date-fns";
import { getSalesmanDashboard } from "../utils/service";
import { useAuth } from "../utils/AuthProvider";
import styles from "../styles/pages.home.module.css";

const { Text } = Typography;

type RecentCreditorRow = {
  _id?: string;
  firstName?: string;
  lastName?: string;
  businessName?: string;
  email?: string;
  phone?: string;
  status?: string;
  createdAt?: string;
};

type DashboardData = {
  creditors: { total: number; active: number; suspended: number };
  papers: { active: number };
  debtors: { linked: number };
  recentCreditors: RecentCreditorRow[];
};

const emptyData: DashboardData = {
  creditors: { total: 0, active: 0, suspended: 0 },
  papers: { active: 0 },
  debtors: { linked: 0 },
  recentCreditors: [],
};

const dash = (value: string | undefined | null) =>
  value != null && String(value).trim() !== "" ? value : "—";

const formatCreated = (createdAt: string | undefined) => {
  if (!createdAt) return "—";
  try {
    const d = parseISO(createdAt);
    return isValid(d) ? formatDate(d, "MMM d, yyyy") : "—";
  } catch {
    return "—";
  }
};

const Dashboard = () => {
  const [data, setData] = useState<DashboardData>(emptyData);
  const [loading, setLoading] = useState(true);
  const [messageApi, contextHolder] = message.useMessage();
  const navigate = useNavigate();
  const { user } = useAuth();

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getSalesmanDashboard(navigate, messageApi);
      if (res.success && res.data) {
        setData({
          creditors: res.data.creditors ?? emptyData.creditors,
          papers: res.data.papers ?? emptyData.papers,
          debtors: res.data.debtors ?? emptyData.debtors,
          recentCreditors: Array.isArray(res.data.recentCreditors)
            ? res.data.recentCreditors
            : [],
        });
      } else {
        setData(emptyData);
      }
    } catch (e) {
      console.error(e);
      setData(emptyData);
    } finally {
      setLoading(false);
    }
  }, [navigate, messageApi]);

  useEffect(() => {
    load();
  }, [load]);

  const greeting =
    [user?.firstName, user?.lastName].filter(Boolean).join(" ").trim() ||
    (typeof user?.username === "string" ? user.username : null) ||
    "there";

  const recentColumns = [
    {
      title: "Account",
      key: "account",
      render: (_: unknown, row: RecentCreditorRow) => {
        const primary =
          dash(row.businessName) !== "—"
            ? row.businessName
            : dash(row.email) !== "—"
              ? row.email
              : `${dash(row.firstName)} ${dash(row.lastName)}`.trim() || "—";
        return <Text strong>{primary}</Text>;
      },
    },
    {
      title: "Status",
      key: "status",
      width: 110,
      render: (_: unknown, row: RecentCreditorRow) => {
        const s = row.status || "active";
        return (
          <Tag color={s === "suspended" ? "orange" : "green"}>
            {s === "suspended" ? "Suspended" : "Active"}
          </Tag>
        );
      },
    },
    {
      title: "Added",
      key: "createdAt",
      width: 130,
      render: (_: unknown, row: RecentCreditorRow) => formatCreated(row.createdAt),
    },
  ];

  return (
    <div className={styles.container}>
      {contextHolder}

      <div className={styles.dashboardHeader}>
        <div className={styles.headerContent}>
          <div className={styles.headerText}>
            <h1 className={styles.dashboardTitle}>Dashboard</h1>
            <p className={styles.dashboardSubtitle}>
              Hello, {greeting} — here is a snapshot of your portfolio and recent activity.
            </p>
          </div>
          <Button
            type="primary"
            icon={<ReloadOutlined />}
            onClick={load}
            loading={loading}
            className={styles.refreshButton}
          >
            Refresh
          </Button>
        </div>
      </div>

      <div className={styles.statsSection}>
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12} lg={8}>
            <Card className={styles.statCard}>
              <Statistic
                title="Total creditors"
                value={data.creditors.total}
                prefix={<TeamOutlined />}
                valueStyle={{ color: "#1890ff" }}
                loading={loading}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={8}>
            <Card className={styles.statCard}>
              <Statistic
                title="Active creditors"
                value={data.creditors.active}
                prefix={<CheckCircleOutlined />}
                valueStyle={{ color: "#52c41a" }}
                loading={loading}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={8}>
            <Card className={styles.statCard}>
              <Statistic
                title="Suspended"
                value={data.creditors.suspended}
                prefix={<StopOutlined />}
                valueStyle={{ color: "#faad14" }}
                loading={loading}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={12}>
            <Card className={styles.statCard}>
              <Statistic
                title="Active paper links"
                value={data.papers.active}
                prefix={<FileTextOutlined />}
                valueStyle={{ color: "#722ed1" }}
                loading={loading}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={12}>
            <Card className={styles.statCard}>
              <Statistic
                title="Linked debtors"
                value={data.debtors.linked}
                prefix={<UserAddOutlined />}
                valueStyle={{ color: "#13c2c2" }}
                loading={loading}
              />
            </Card>
          </Col>
        </Row>
      </div>

      <div className={styles.tableSection}>
        <Card
          className={styles.tableCard}
          title="Recently added creditors"
          extra={
            <Link to="/creditors">
              <Button type="link" icon={<ArrowRightOutlined />} iconPosition="end">
                View all
              </Button>
            </Link>
          }
        >
          {!loading && data.recentCreditors.length === 0 ? (
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description="No creditors yet. Add one from the Creditors page."
            >
              <Link to="/creditors">
                <Button type="primary">Go to creditors</Button>
              </Link>
            </Empty>
          ) : (
            <Table<RecentCreditorRow>
              rowKey={(r) => r._id ?? `${r.email}-${r.createdAt}`}
              columns={recentColumns}
              dataSource={data.recentCreditors}
              loading={loading}
              pagination={false}
              size="middle"
              className={styles.dataTable}
            />
          )}
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
