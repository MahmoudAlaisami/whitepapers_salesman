import React, { useState, useEffect } from "react";
import { message } from "antd";
import NavBar from "../components/NavBar";
import AntdConfig from "../components/AntdConfig";
import CustomForm, { formatFormValues, emptyUser } from "../components/form";
import { editSalesman, getUserData } from "../utils/service";
import { useNavigate } from "react-router-dom";
import styles from "../styles/pages.form.module.css";
import { ISalesman } from "@/utils/types";

// form reser fields?

const Profile = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [salesman, setSalesman] = useState<ISalesman>(emptyUser);
  const [messageApi, contextHolder] = message.useMessage();
  const navigate = useNavigate();

  const fetchSalesman = async () => {
    const salesman = await getUserData(navigate);
    console.log(".... get user data ... useeffect .. profile", salesman);
    setSalesman(salesman);
  };

  useEffect(() => {
    fetchSalesman();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleFormSubmit = async (values) => {
    setIsLoading(true);
    const hideLoading = messageApi.loading("Updating profile...", 0);

    try {
      const formattedValues = formatFormValues(values)
      console.log("Formatted Values:", formattedValues);

      const response = await editSalesman(formattedValues, salesman?._id, navigate, messageApi);
      if (response.success) {
        messageApi.success("Salesman updated successfully!");
      } else {
        messageApi.error(response.message || "Failed to update salesman.");
      }
    } catch (error) {
      console.error("Error updating salesman:", error);
      messageApi.error("An error occurred while updating the salesman.");
    } finally {
      hideLoading();
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      {contextHolder}
      <NavBar />
      <div className={styles.innerContainer}>
        <div className={styles.body}>
          <div className={styles.formContainer}>
            <AntdConfig>
              <CustomForm
                onSubmit={handleFormSubmit}
                initialValues={salesman}
                fieldsToOmit={["password"]}
                isLoading={isLoading}
                isEditable={true}
                footerLeftMargin={8}
              />
            </AntdConfig>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
