import React, { useState } from "react";
import { Button, Form, Input, message, Spin, Alert, Row, Col, Select } from "antd";
import {
  UserOutlined,
  LockOutlined,
  ArrowLeftOutlined,
  EyeInvisibleOutlined,
  EyeTwoTone,
  MailOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import styles from "../styles/pages.signup.module.css";
import { signup } from "../utils/service";
import { formatFormValues } from "../components/form";

type SignupFormValues = {
  firstName: string;
  lastName: string;
  email?: string;
  phone?: string;
  gender?: "male" | "female";
  password: string;
  confirmPassword: string;
};

const Signup = () => {
  const [messageApi, contextHolder] = message.useMessage();
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onSignup = async (values: SignupFormValues) => {
    setLoading(true);
    setError("");

    try {
      if (values.password !== values.confirmPassword) {
        setError("Passwords do not match. Please try again.");
        return;
      }

      const formatted = formatFormValues({
        firstName: values.firstName.trim(),
        lastName: values.lastName.trim(),
        email: values.email,
        phone: values.phone,
        gender: values.gender,
        password: values.password,
      });

      const generatedUsername = formatted.username.trim();
      if (generatedUsername.length < 3) {
        setError("First and last name must combine to at least 3 characters for your username.");
        return;
      }
      if (generatedUsername.length > 30) {
        setError("First and last name must combine to at most 30 characters for your username.");
        return;
      }

      const phoneDigits = formatted.phone?.replace(/\s/g, "") ?? "";
      const payload = {
        username: generatedUsername.toLowerCase(),
        password: formatted.password,
        firstName: formatted.firstName,
        lastName: formatted.lastName,
        ...(formatted.email?.trim() ? { email: formatted.email.trim().toLowerCase() } : {}),
        ...(phoneDigits ? { phone: phoneDigits } : {}),
        ...(formatted.gender ? { gender: formatted.gender } : {}),
      };

      const data = await signup(payload);

      if (!data?.success) {
        const msg = data?.message || "Could not create account. Please try again.";
        setError(msg);
        messageApi.error(msg);
        return;
      }

      messageApi.success("Account created successfully! Please log in.");
      navigate("/login");
    } catch (err) {
      setError("An unexpected error occurred. Please try again.");
      messageApi.error("An unexpected error occurred. Please try again.");
      console.error("Signup error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleGoBack = () => {
    navigate("/");
  };

  const handleLoginRedirect = () => {
    navigate("/login");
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
      <Button className={styles.backButton} onClick={handleGoBack} icon={<ArrowLeftOutlined />} type="text">
        Back
      </Button>

      {/* Main Content */}
      <div className={styles.formContainer}>
        {/* Left Side - Form */}
        <div className={styles.formInnerContainer}>
          <div className={styles.formHeader}>
            <img src="./logo.jpg" alt="WhitePapers Logo" className={styles.logo} />
            <h1 className={styles.welcome}>Create Your Account</h1>
            <p className={styles.subtitle}>Join thousands of businesses already using Whitepapers</p>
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
            name="signup"
            className={styles.form}
            initialValues={{ gender: "male" }}
            onFinish={onSignup}
            onFinishFailed={() => {}}
            autoComplete="off"
            layout="vertical"
            requiredMark={false}
            size="large"
          >
            <Row gutter={16}>
              <Col xs={24} sm={12}>
                <Form.Item
                  name="firstName"
                  rules={[
                    { required: true, message: "Please enter your first name" },
                    { max: 20, message: "First name cannot exceed 20 characters" },
                  ]}
                  className={styles.formItem}
                >
                  <Input
                    prefix={<UserOutlined className={styles.inputIcon} />}
                    placeholder="First name"
                    className={styles.input}
                    autoComplete="given-name"
                  />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12}>
                <Form.Item
                  name="lastName"
                  rules={[
                    { required: true, message: "Please enter your last name" },
                    { max: 20, message: "Last name cannot exceed 20 characters" },
                  ]}
                  className={styles.formItem}
                >
                  <Input
                    prefix={<UserOutlined className={styles.inputIcon} />}
                    placeholder="Last name"
                    className={styles.input}
                    autoComplete="family-name"
                  />
                </Form.Item>
              </Col>
            </Row>

            <Form.Item
              name="email"
              rules={[
                { type: "email", message: "Please enter a valid email address" },
                {
                  required: true,
                  message: "Please enter your email",
                },
              ]}
              className={styles.formItem}
            >
              <Input
                prefix={<MailOutlined className={styles.inputIcon} />}
                placeholder="Email"
                className={styles.input}
                autoComplete="email"
              />
            </Form.Item>

            <Form.Item
              name="phone"
              rules={[{ pattern: /^[0-9\s]*$/, message: "Use digits only for phone" }]}
              className={styles.formItem}
            >
              <Input
                prefix={<UserOutlined className={styles.inputIcon} />}
                placeholder="Phone (optional, digits only)"
                className={styles.input}
                autoComplete="tel"
              />
            </Form.Item>

            <Form.Item name="gender" className={styles.formItem}>
              <Select placeholder="Gender">
                <Select.Option value="male">Male</Select.Option>
                <Select.Option value="female">Female</Select.Option>
              </Select>
            </Form.Item>

            <Form.Item
              name="password"
              rules={[
                { required: true, message: "Please enter a password" },
                { min: 8, message: "Password must be at least 8 characters" },
                { max: 128, message: "Password cannot exceed 128 characters" },
              ]}
              className={styles.formItem}
            >
              <Input.Password
                prefix={<LockOutlined className={styles.inputIcon} />}
                placeholder="Password"
                className={styles.input}
                iconRender={(visible) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
                autoComplete="new-password"
              />
            </Form.Item>

            <Form.Item
              name="confirmPassword"
              rules={[{ required: true, message: "Please confirm your password" }]}
              className={styles.formItem}
            >
              <Input.Password
                prefix={<LockOutlined className={styles.inputIcon} />}
                placeholder="Confirm password"
                className={styles.input}
                iconRender={(visible) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
                autoComplete="new-password"
              />
            </Form.Item>

            <Form.Item className={styles.submitItem}>
              <Button
                type="primary"
                htmlType="submit"
                className={styles.submitButton}
                loading={loading}
                disabled={loading}
                block
              >
                {loading ? <Spin size="small" /> : "Create Account"}
              </Button>
            </Form.Item>

            <div className={styles.loginRedirect}>
              <p className={styles.loginText}>
                Already have an account?{" "}
                <Button type="link" className={styles.loginLink} onClick={handleLoginRedirect}>
                  Login instead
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
              <div className={styles.securityIcon}>✅</div>
              <span>Free 14-day trial</span>
            </div>
          </div>
        </div>

        {/* Right Side - Image */}
        <div className={styles.imageContainer}>
          <img src="./login-3.png" alt="WhitePapers Dashboard" className={styles.loginImage} />
          <div className={styles.imageOverlay}>
            <h3>Start Your Journey</h3>
            <p>Join our platform and transform your business operations with powerful financial management tools</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
