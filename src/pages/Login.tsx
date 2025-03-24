import React from "react";
import { Button, Form, Input } from "antd";
import { login } from "../utils/service";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../utils/AuthProvider";
// import { adminName } from  "../config/credentials";
import styles from "../styles/pages.login.module.css";

const Login = () => {
  const { updateUser } = useAuth();
  const [form] = Form.useForm();
  const navigate = useNavigate();

  const onLogin = async ({ username, password }) => {
    // console.log(".... onLogin", username, password);
    if (!username || !password) {
      return alert("Please enter both username and password");
    }

    const response = await login({ username, password });
    if (!response.success) {
      form.resetFields();
      return alert(`${response.message}!\nPlease Try Again.`);
    }

    // if valid
    console.log("Successful login. Updating user state...");
    updateUser(response.data);
    // if valid
    // updateUser(response.data);
    // if(response.data.username === adminName) return navigate("/admin")
    // navigate("/home");
  };

  const handleGoBack = () => {
    navigate("/")
  }

  return (
    <div className={styles.container}>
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
            rules={[{ required: false, message: "Please input your username!" }]}
            className={styles.formItem}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: false, message: "Please input your password!" }]}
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
