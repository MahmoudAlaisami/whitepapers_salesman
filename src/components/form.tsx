import React, { useState, forwardRef, useImperativeHandle } from "react";
import { Form, Input, Select, Button, message, DatePicker } from "antd";
import { CheckOutlined } from "@ant-design/icons";
import { ISalesman } from "@/utils/types";
import styles from "../styles/form.module.css";
import moment from 'moment';
import dayjs from "dayjs";

const { Option } = Select;
interface CustomFormProps {
  onSubmit: (values: ISalesman) => void;
  initialValues?: Record<string, string | number>;
  fieldsToOmit?: string[];
  isLoading?: boolean;
  isEditable?: boolean;
  isSubmittable?: boolean;
  footerLeftMargin?: number | string;
}

const CustomForm = forwardRef<unknown, CustomFormProps>(({
  onSubmit,
  initialValues = {},
  fieldsToOmit = [],
  isLoading = false,
  isEditable = false,
  isSubmittable = false,
  footerLeftMargin = 0
}, ref) => {
  const [editable, setEditable] = useState(isEditable ? false : true);
  const [messageApi, contextHolder] = message.useMessage();
  const [form] = Form.useForm();

  useImperativeHandle(ref, () => ({
    resetFields() {
      console.log('.... field reset .. ..',);
    }
  }));

  form.setFieldsValue({
    firstName: initialValues.firstName,
    lastName: initialValues.lastName,
    email: initialValues.email,
    phone: initialValues.phone,
    birthDate: dayjs(initialValues.birthDate),
    gender: initialValues.gender,
    address: initialValues.address,
  });

  const handleFormSubmit = (values) => {
    if(!editable) return messageApi.warning("edit the form first");
    console.log('.... form values',values);
    onSubmit(values);
    setEditable(false);
  }

  const handleFormSubmitFailed = (errorInfo) => {
    console.error("Form submission failed:", errorInfo);
    messageApi.error("There are validation errors. Please review the form and try again.");
  };

  const handleEditClick = () => {
    if (isEditable) {
      setEditable((prev) => !prev);
    }
  };

  return (
    <>
      {contextHolder}
      <Form
        form={form}
        name="salesmanForm"
        labelCol={{ span: 8 }}
        wrapperCol={{ span: 16 }}
        style={{ maxWidth: 500, margin: "0 auto" }}
        initialValues={initialValues}
        onFinish={handleFormSubmit}
        onFinishFailed={handleFormSubmitFailed}
        autoComplete="off"
      >
        {!fieldsToOmit.includes("firstName") && (
          <Form.Item
            label={<span className={styles.label}>First Name</span>}
            name="firstName"
            rules={[{ required: true, message: "Please input your first name!" }]}
          >
            {editable ?
            <Input className={styles.formInput} /> :
            <div className={styles.formSpan}>{initialValues.firstName}</div>}
          </Form.Item>
        )}

        {!fieldsToOmit.includes("lastName") && (
          <Form.Item
            label={<span className={styles.label}>Last Name</span>}
            name="lastName"
            rules={[{ required: true, message: "Please input your last name!" }]}
          >
            {editable ?
            <Input className={styles.formInput} /> :
            <span className={styles.formSpan}>{initialValues.lastName}</span>}
          </Form.Item>
        )}

        {!fieldsToOmit.includes("password") && (
          <Form.Item
            label={<span className={styles.label}>Password</span>}
            name="password"
            rules={[{ required: true, message: "Please input a password!" }]}
          >
            {editable ?
            <Input.Password className={styles.formInput} /> :
            <span className={styles.formSpan}>{initialValues.password}</span>}
          </Form.Item>
        )}

        {!fieldsToOmit.includes("email") && (
          <Form.Item
            label={<span className={styles.label}>Email</span>}
            name="email"
            rules={[{ type: "email", message: "The input is not valid E-mail!" }]}
          >
            {editable ?
            <Input className={styles.formInput} /> :
            <span className={styles.formSpan}>{initialValues.email}</span>}
          </Form.Item>
        )}

        {!fieldsToOmit.includes("phone") && (
          <Form.Item
            label={<span className={styles.label}>Phone</span>}
            name="phone"
            rules={[
              {
                pattern: /^[0-9]*$/,
                message: "Please enter numbers only, without spaces (e.g., 03123456)",
              },
              {
                min: 8,
                message: "Phone number should be 8 digits.",
              },
            ]}
          >
            {editable ?
            <Input className={styles.formInput} /> :
            <span className={styles.formSpan}>{initialValues.phone}</span>}
          </Form.Item>
        )}

        {!fieldsToOmit.includes("birthDate") && (
          <Form.Item
            label={<span className={styles.label}>Age</span>}
            name="birthDate"
            rules={[
              {
                validator: (_, value) => {
                  if (value && isNaN(value)) return Promise.reject('Age must be a valid number');
                  if (value && value < 0) return Promise.reject('Age cannot be negative');
                  return Promise.resolve();
                }
              }
            ]}
          >
            {editable ?
            <DatePicker format='DD/MM/YYYY' /> :
            <span className={styles.formSpan}>{initialValues.birthDate ? moment(initialValues.birthDate).format('DD/MM/YYYY') : ''}</span>}
          </Form.Item>
        )}

        {!fieldsToOmit.includes("gender") && (
          <Form.Item name="gender" label={<span className={styles.label}>Gender</span>}>
            {editable ?
            <Select placeholder="Select gender" className={`${styles.formInput} ${styles.select}`}>
              <Option value="male">Male</Option>
              <Option value="female">Female</Option>
            </Select> :
            <span className={styles.formSpan}>{initialValues.gender}</span>}
          </Form.Item>
        )}

        {!fieldsToOmit.includes("address") && (
          <Form.Item name="address" label={<span className={styles.label}>Address</span>}>
            {editable ?
            <Input className={styles.formInput} /> :
            <span className={styles.formSpan}>{initialValues.firstName}</span>}
          </Form.Item>
        )}

        <Form.Item
          wrapperCol={{ offset: footerLeftMargin, span: 16 }} style={{}}>
          {isEditable && !editable && (
            <Button style={{ marginRight: 8 }} type="primary" onClick={handleEditClick}>
              Edit
            </Button>
          )}
          {editable && !isSubmittable && (
            <div style={{display: "flex"}}>
              <Button style={{ marginRight: 8 }} onClick={()=>setEditable(false)}>
                Cancel
              </Button>
              <Button type="primary" htmlType="submit" loading={isLoading} icon={<CheckOutlined />}>
                Submit
              </Button>
            </div>
          )}
          {isSubmittable && (
            <Button type="primary" htmlType="submit" loading={isLoading} icon={<CheckOutlined />}>
              Submit
            </Button>
          )}
        </Form.Item>
      </Form>
    </>
  );
});

export default CustomForm;

export const formatFormValues = (values) => {
  if (!values.birthDate ) delete values.birthDate;
  console.log('.... values',values);
  return {
    ...values,
    username: `${values.firstName}${values.lastName}`,
  };
};

export const emptyUser: ISalesman = {
  username: "",
  firstName: "",
  lastName: "",
  password: "",
  email: "",
  phone: "",
  birthDate: new Date(),
  gender: "",
  address: "",
};
