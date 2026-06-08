import React, { useState } from "react";
import { Button, Form, Input, message, Spin, Alert } from "antd";
import {
  UserOutlined,
  LockOutlined,
  ArrowLeftOutlined,
  EyeInvisibleOutlined,
  EyeTwoTone,
} from "@ant-design/icons";
import { login } from "../utils/service";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../utils/AuthProvider";
import { adminName } from "@/config/credentials";
import styles from "../styles/pages.login.module.css";

const Login = () => {
  const [messageApi, contextHolder] = message.useMessage();
  const { updateUser } = useAuth() as { updateUser: (user: unknown) => Promise<void> };
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onLogin = async ({ username, password }) => {
    setLoading(true);
    setError("");

    try {
      console.log(".... onLogin", username, password);
      const response = await login({ username, password, messageApi });

      if (!response.success) {
        setError("Invalid username or password. Please try again.");
        return form.resetFields();
      }

      // if valid
      console.log("Successful login. Updating user state...", response.data);
      await updateUser(response.data);
      if (response.data?.username === adminName) {
        navigate("/admin/salesmen");
      } else {
        navigate("/home");
      }
    } catch (err) {
      setError("An unexpected error occurred. Please try again.");
      console.error("Login error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleGoBack = () => {
    navigate("/");
  };

  const handleForgotPassword = () => {
    messageApi.info("Please contact your administrator to reset your password.");
  };

  const handleSignupRedirect = () => {
    navigate("/signup");
  };

  return (
    <div className={styles.container}>
      {contextHolder}

      {/* Background Elements */}
      <div className={styles.backgroundElements}>
        <div className={styles.circle1}></div>
        <div className={styles.circle2}></div>
        <div className={styles.circle3}></div>
      </div>

      {/* Back Button */}
      <Button
        className={styles.backButton}
        onClick={handleGoBack}
        icon={<ArrowLeftOutlined />}
        type="text"
      >
        Back
      </Button>

      {/* Main Content */}
      <div className={styles.formContainer}>
        {/* Left Side - Form */}
        <div className={styles.formInnerContainer}>
          <div className={styles.formHeader}>
            <img src="./logo.jpg" alt="WhitePapers Logo" className={styles.logo} />
            <h1 className={styles.welcome}>Welcome Back!</h1>
            <p className={styles.subtitle}>Sign in to your account to continue</p>
          </div>

          {error && (
            <Alert
              message={error}
              type="error"
              showIcon
              className={styles.errorAlert}
              closable
              onClose={() => setError("")}
            />
          )}

          <Form
            form={form}
            name="login"
            className={styles.form}
            initialValues={{ remember: true }}
            onFinish={onLogin}
            onFinishFailed={() => {}}
            autoComplete="off"
            layout="vertical"
            requiredMark={false}
            size="large"
          >
            <Form.Item
              name="username"
              rules={[
                { required: true, message: "Please input your username!" },
                { min: 3, message: "Username must be at least 3 characters!" },
              ]}
              className={styles.formItem}
            >
              <Input
                prefix={<UserOutlined className={styles.inputIcon} />}
                placeholder="Enter your username"
                className={styles.input}
              />
            </Form.Item>

            <Form.Item
              name="password"
              rules={[
                { required: true, message: "Please input your password!" },
                { min: 6, message: "Password must be at least 6 characters!" },
              ]}
              className={styles.formItem}
            >
              <Input.Password
                prefix={<LockOutlined className={styles.inputIcon} />}
                placeholder="Enter your password"
                className={styles.input}
                iconRender={(visible) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
              />
            </Form.Item>

            <div className={styles.formFooter}>
              <Button type="link" className={styles.forgotPassword} onClick={handleForgotPassword}>
                Forgot Password?
              </Button>
            </div>

            <Form.Item className={styles.submitItem}>
              <Button
                type="primary"
                htmlType="submit"
                className={styles.submitButton}
                loading={loading}
                disabled={loading}
                block
              >
                {loading ? <Spin size="small" /> : "Sign In"}
              </Button>
            </Form.Item>

            <div className={styles.signupRedirect}>
              <p className={styles.signupText}>
                Don't have an account?{" "}
                <Button type="link" className={styles.signupLink} onClick={handleSignupRedirect}>
                  Sign up here
                </Button>
              </p>
            </div>
          </Form>

          <div className={styles.securityInfo}>
            <div className={styles.securityItem}>
              <div className={styles.securityIcon}>🔒</div>
              <span>256-bit SSL encryption</span>
            </div>
            <div className={styles.securityItem}>
              <div className={styles.securityIcon}>🛡️</div>
              <span>Enterprise security</span>
            </div>
          </div>
        </div>

        {/* Right Side - Image */}
        <div className={styles.imageContainer}>
          <img src="./login-3.png" alt="WhitePapers Dashboard" className={styles.loginImage} />
          <div className={styles.imageOverlay}>
            <h3>Manage Your Business</h3>
            <p>Streamline your financial operations with our comprehensive platform</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
