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
    console.log(".... onLogin", username, password);
    const response = await login({ username, password, messageApi });
    if (!response.success) {
      return form.resetFields();
    }

    // if valid
    console.log("Successful login. Updating user state...", response.data);
    await updateUser(response.data);
  };

  const handleGoBack = () => {
    navigate("/")
  }

  return (
    <div className={styles.container}>
      {contextHolder}
      <Button className={styles.backButton} onClick={handleGoBack}>
        <img className={styles.backIcon} src="backIcon-2.png"/>
      </Button>
      <div className={styles.formContainer}>
        <div className={styles.formInnerContainer}>
          <img src="./logo.jpg" alt="WhitePapers Logo" className={styles.logo}/>
          <div className={styles.welcome}>Welcome Back!</div>
          <div className={styles.line}></div>
          <Form
            form={form}
            name="basic"
            // labelCol={{ span: 8 }}
            wrapperCol={{ span: 100 }}
            className={styles.form}
            initialValues={{ remember: true }}
            onFinish={onLogin}
            onFinishFailed={() => {}}
            autoComplete="off"
            layout="vertical"
            requiredMark={false}
          >
            <div className={styles.label}>Username</div>
            <Form.Item
              // label={<span style={{fontSize:'12px'}}>Username</span>}
              name="username"
              rules={[{ required: true, message: "Please input your username!" }]}
              className={styles.formItem}
              noStyle
            >
              <Input placeholder="Username"/>
            </Form.Item>

            <div className={styles.label}>Password</div>
            <Form.Item
              // label="Password"
              name="password"
              rules={[{ required: true, message: "Please input your password!" }]}
              className={styles.formItem}
            >
              <Input.Password placeholder="Password"/>
            </Form.Item>

            <Form.Item /*wrapperCol={{  span: 16 }}*/ className={styles.formItem}>
              <Button type="primary" htmlType="submit">
                Submit
              </Button>
            </Form.Item>
          </Form>
        </div>
        <img src="./login-3.png" alt="WhitePapers Logo"className={styles.loginImage}/>
        </div>
    </div>
  );
};

export default Login;
