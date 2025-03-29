import React, { useState } from "react";
import { message } from "antd";
import CustomForm, { formatFormValues } from "../components/form";
import { createSalesman } from "../utils/service";
import AntdConfig from "../components/AntdConfig";
import { useNavigate } from "react-router-dom";
import styles from "../styles/pages.form.module.css";

const NewSalesman = ({ onSuccess, footerLeftMargin }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [messageApi, contextHolder] = message.useMessage();
  const navigate = useNavigate();

  const handleFormSubmit = async (values) => {
    setIsLoading(true);
    const hideLoading = messageApi.loading("Creating salesman...", 0);

    try {
      const formattedValues = formatFormValues(values);
      const response = await createSalesman(formattedValues, navigate);
      if (!response.success) {
        return messageApi.error(response.message || "Failed to create salesman.");
      }
      messageApi.success("Salesman created successfully!");
      onSuccess();
    } catch (error) {
      console.error("Error creating salesman:", error);
      messageApi.error("An error occurred while creating the salesman.");
    } finally {
      hideLoading();
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      {contextHolder}
      <div className={styles.formContainer}>
        <AntdConfig>
          <CustomForm
            onSubmit={handleFormSubmit}
            initialValues={{ gender: "male" }}
            isLoading={isLoading}
            isSubmittable={true}
            footerLeftMargin={footerLeftMargin}
          />
        </AntdConfig>
      </div>
    </div>
  );
};

export default NewSalesman;