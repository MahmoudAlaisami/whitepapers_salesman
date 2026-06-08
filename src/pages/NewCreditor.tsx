import React, { useState } from "react";
import { message, Form, Input, Button } from "antd";
import { CheckOutlined } from "@ant-design/icons";
import { createCreditor } from "../utils/service";
import { useNavigate } from "react-router-dom";
import AntdConfig from "../components/AntdConfig";
import styles from "../styles/pages.form.module.css";
import pageStyles from "../styles/pages.newCreditor.module.css";
import formStyles from "../styles/form.module.css";

type NewCreditorPayload = {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone?: string;
  businessName?: string;
  address?: string;
};

function buildCreatePayload(values: NewCreditorPayload) {
  const payload: Record<string, string> = {
    email: values.email.trim(),
    password: values.password,
    firstName: values.firstName.trim(),
    lastName: values.lastName.trim(),
  };
  const phone = values.phone?.replace(/\s/g, "").trim();
  if (phone) payload.phone = values.phone!.trim();
  if (values.businessName?.trim()) payload.businessName = values.businessName.trim();
  if (values.address?.trim()) payload.address = values.address.trim();
  return payload;
}

type NewCreditorProps = {
  onSuccess?: () => void;
  footerLeftMargin?: number | string;
};

const NewCreditor = ({ onSuccess, footerLeftMargin = 0 }: NewCreditorProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [messageApi, contextHolder] = message.useMessage();
  const navigate = useNavigate();
  const [form] = Form.useForm<NewCreditorPayload>();

  const handleFormSubmit = async (values: NewCreditorPayload) => {
    setIsLoading(true);
    try {
      const payload = buildCreatePayload(values);
      const response = await createCreditor(payload, navigate);
      if (!response.success) {
        return messageApi.error(response.message || "Failed to create creditor.");
      }
      messageApi.success("Creditor created successfully!");
      form.resetFields();
      onSuccess?.();
    } catch (error) {
      console.error("Error creating creditor:", error);
      messageApi.error("An error occurred while creating the creditor.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`${styles.container} ${pageStyles.pageContainer}`}>
      {contextHolder}
      <div className={`${styles.formContainer} ${pageStyles.formShell}`}>
        <div className={pageStyles.header}>
          <h2 className={pageStyles.title}>Add New Creditor</h2>
          <p className={pageStyles.subtitle}>
            Create a creditor profile with accurate personal and contact details.
          </p>
        </div>
        <AntdConfig>
          <Form<NewCreditorPayload>
            form={form}
            name="newCreditorForm"
            labelCol={{ span: 8 }}
            wrapperCol={{ span: 16 }}
            style={{ maxWidth: 500, margin: "0 auto" }}
            onFinish={handleFormSubmit}
            autoComplete="off"
          >
            <Form.Item
              label={<span className={formStyles.label}>First name</span>}
              name="firstName"
              rules={[
                { required: true, message: "Please enter the first name." },
                { max: 20, message: "First name must be at most 20 characters." },
              ]}
            >
              <Input className={formStyles.formInput} />
            </Form.Item>

            <Form.Item
              label={<span className={formStyles.label}>Last name</span>}
              name="lastName"
              rules={[
                { required: true, message: "Please enter the last name." },
                { max: 20, message: "Last name must be at most 20 characters." },
              ]}
            >
              <Input className={formStyles.formInput} />
            </Form.Item>

            <Form.Item
              label={<span className={formStyles.label}>Email</span>}
              name="email"
              rules={[
                { required: true, message: "Please enter an email address." },
                { type: "email", message: "Please enter a valid email address." },
              ]}
            >
              <Input className={formStyles.formInput} type="email" />
            </Form.Item>

            <Form.Item
              label={<span className={formStyles.label}>Password</span>}
              name="password"
              rules={[
                { required: true, message: "Please enter a password." },
                { min: 8, message: "Password must be at least 8 characters." },
                { max: 128, message: "Password must be at most 128 characters." },
              ]}
            >
              <Input.Password className={formStyles.formInput} />
            </Form.Item>

            <Form.Item
              label={<span className={formStyles.label}>Phone</span>}
              name="phone"
              rules={[
                {
                  pattern: /^[0-9\s]*$/,
                  message: "Use digits and spaces only.",
                },
              ]}
            >
              <Input className={formStyles.formInput} placeholder="Optional" />
            </Form.Item>

            <Form.Item
              label={<span className={formStyles.label}>Business name</span>}
              name="businessName"
              rules={[{ max: 50, message: "Business name must be at most 50 characters." }]}
            >
              <Input className={formStyles.formInput} placeholder="Optional" />
            </Form.Item>

            <Form.Item
              label={<span className={formStyles.label}>Address</span>}
              name="address"
            >
              <Input className={formStyles.formInput} placeholder="Optional" />
            </Form.Item>

            <Form.Item wrapperCol={{ offset: footerLeftMargin, span: 16 }}>
              <Button type="primary" htmlType="submit" loading={isLoading} icon={<CheckOutlined />}>
                Submit
              </Button>
            </Form.Item>
          </Form>
        </AntdConfig>
      </div>
    </div>
  );
};

export default NewCreditor;
