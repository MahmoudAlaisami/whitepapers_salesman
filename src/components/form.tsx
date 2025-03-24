import React, { useState, forwardRef, useImperativeHandle } from "react";
import { Form, Input, Select, Button, message, DatePicker } from "antd";
import { CheckOutlined } from "@ant-design/icons";
import styles from "../styles/form.module.css";

const { Option } = Select;

const CustomForm = forwardRef(({
  onSubmit,
  initialValues = {},
  fieldsToOmit = [],
  isLoading = false,
  isEditable = false,
  isSubmittable = false,
  footerLeftMargin = 0
}, ref) => {
  const [editable, setEditable] = useState(isEditable ? false : true);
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
    age: initialValues.age,
    gender: initialValues.gender,
    address: initialValues.address,
  });

  const handleFormSubmit = (values) => {
    if(!editable) return message.warning("edit the form first");
    console.log('.... form values',values);
    onSubmit(values);
  }

  const handleFormSubmitFailed = (errorInfo) => {
    console.error("Form submission failed:", errorInfo);
    message.error("Please correct the errors in the form.");
  };

  const handleEditClick = () => {
    if (isEditable) {
      setEditable((prev) => !prev);
    }
  };

  return (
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

      {!fieldsToOmit.includes("age") && (
        <Form.Item
          label={<span className={styles.label}>Age</span>}
          name="age"
          rules={[
            {
              validator: (_, value) => {
                if (!value) return Promise.reject('Age is required'); // Adjust if optional
                if (isNaN(value)) return Promise.reject('Age must be a valid number');
                if (value < 0) return Promise.reject('Age cannot be negative');
                return Promise.resolve();
              }
            }
          ]}
        >
          {editable ?
          // <Input className={styles.formInput} /> :
          // @TODO: fix initial values for datepicker
          <DatePicker /> :
          <span className={styles.formSpan}>{initialValues.age}</span>}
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
          <>
            <Button style={{ marginRight: 8 }} onClick={()=>setEditable(false)}>
              Cancel
            </Button>
            <Button type="primary" htmlType="submit" loading={isLoading} icon={<CheckOutlined />}>
              Submit
            </Button>
          </>
        )}
        {isSubmittable && (
          <Button type="primary" htmlType="submit" loading={isLoading} icon={<CheckOutlined />}>
            Submit
          </Button>
        )}
      </Form.Item>
    </Form>
  );
});

export default CustomForm;

export const formatFormValues = (values) => {
  return {
    ...values,
    username: `${values.firstName}${values.lastName}`,
  };
};

export const emptyUser = {
  username: "",
  firstName: "",
  lastName: "",
  password: "",
  email: "",
  phone: "",
  age: 0,
  gender: "",
  address: "",
};
