import React, { useState, useRef } from "react";
import NavBar from "../components/NavBar";
import { message } from "antd";
import CustomForm, { formatFormValues } from "../components/form";
import { createCreditor } from "../utils/service";
import { useNavigate } from "react-router-dom";
import AntdConfig from "../components/AntdConfig";
import styles from "../styles/pages.form.module.css";

const NewCreditor = () => {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const childRef = useRef(null);

  const resetFormFields = () => {
    if(childRef.current) {
      childRef.current.resetFields();
    }
  }

  const handleFormSubmit = async (values) => {
    setIsLoading(true);
    const hideLoading = message.loading("Creating salesman...", 0);

    try {
      const formattedValues = formatFormValues(values)
      console.log("Formatted Values:", formattedValues);
      const response = await createCreditor(formattedValues, navigate);

      if (response.success) {
        message.success("Salesman created successfully!");
        resetFormFields();
      } else {
        message.error(response.message || "Failed to create salesman.");
      }
    } catch (error) {
      console.error("Error creating salesman:", error);
      message.error("An error occurred while creating the salesman.");
    } finally {
      hideLoading();
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <NavBar />
      <div className={styles.innerContainer}>
        <div className={styles.body}>
          <div className={styles.formContainer}>
            <AntdConfig>
              <CustomForm
                onSubmit={handleFormSubmit}
                initialValues={{ gender: "male" }}
                isLoading={isLoading}
                isSubmittable={true}
                ref={childRef}
              />
            </AntdConfig>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewCreditor;
