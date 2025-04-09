import React, { useState, useRef } from "react";
// import NavBar from "../components/NavBar";
import { message } from "antd";
import CustomForm, { formatFormValues } from "../components/form";
import { createCreditor } from "../utils/service";
import { useNavigate } from "react-router-dom";
import AntdConfig from "../components/AntdConfig";
import styles from "../styles/pages.form.module.css";

const NewCreditor = ({onSuccess, footerLeftMargin}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [messageApi, contextHolder] = message.useMessage();
  const navigate = useNavigate();
  const childRef = useRef(null);

  const resetFormFields = () => {
    if(childRef.current) {
      childRef.current.resetFields();
    }
  }

  const handleFormSubmit = async (values) => {
    setIsLoading(true);
    // const hideLoading = messageApi.loading("Creating salesman...", 0);

    try {
      const formattedValues = formatFormValues(values);
      const response = await createCreditor(formattedValues, navigate);
      console.log('.... 222',);
      if (!response.success) {
        console.log('.... 222error',);
        return messageApi.error(response.message || "Failed to create salesman.");
      }
      messageApi.success("Salesman created successfully!");
      resetFormFields();
      onSuccess();
    } catch (error) {
      console.log('.... 222222',);
      console.error("Error creating salesman:", error);
      messageApi.error("An error occurred while creating the salesman.");
    } finally {
      // hideLoading();
      setIsLoading(false);
      console.log('.... 333',);
    }
  };

  return (
    <div className={styles.container}>
      {contextHolder}
      {/* <NavBar />
      <div className={styles.innerContainer}>
        <div className={styles.body}> */}
          <div className={styles.formContainer}>
            <AntdConfig>
              <CustomForm
                onSubmit={handleFormSubmit}
                initialValues={{ gender: "male" }}
                isLoading={isLoading}
                isSubmittable={true}
                footerLeftMargin={footerLeftMargin}
                ref={childRef}
              />
            </AntdConfig>
          </div>
        {/* </div>
      </div> */}
    </div>
  );
};

export default NewCreditor;
