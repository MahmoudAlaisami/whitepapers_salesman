import React from "react";
import { Button, Form, Input, message } from "antd";
import { login } from "../utils/service";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../utils/AuthProvider";
import styles from "../styles/pages.login.module.css";

const Login = () => {
  const [messageApi, contextHolder] = message.useMessage();
  const { updateUser } = useAuth();
  const [form] = Form.useForm();
  const navigate = useNavigate();

  const onLogin = async ({ username, password }) => {
    // console.log(".... onLogin", username, password);
    const response = await login({ username, password, messageApi });
    if (!response.success) {
      return form.resetFields();
    }

    // if valid
    console.log("Successful login. Updating user state...");
    updateUser(response.data);
  };

  const handleGoBack = () => {
    navigate("/")
  }

  return (
    <div className={styles.container}>
      {contextHolder}
      <Button className={styles.backButton} onClick={handleGoBack}>
        <img className={styles.backIcon} src="backIcon.png"/>
      </Button>
      <div className={styles.formContainer}>
        <div className={styles.welcome}>Welcome Back!</div>
        <Form
          form={form}
          name="basic"
          labelCol={{ span: 8 }}
          wrapperCol={{ span: 16 }}
          className={styles.form}
          initialValues={{ remember: true }}
          onFinish={onLogin}
          onFinishFailed={() => {}}
          autoComplete="off"
        >
          <Form.Item
            label="Username"
            name="username"
            rules={[{ required: true, message: "Please input your username!" }]}
            className={styles.formItem}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: "Please input your password!" }]}
            className={styles.formItem}
          >
            <Input.Password />
          </Form.Item>

          <Form.Item wrapperCol={{ offset: 8, span: 16 }}>
            <Button type="primary" htmlType="submit">
              Submit
            </Button>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
};

export default Login;
