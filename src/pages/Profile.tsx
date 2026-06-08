import React, { useState, useEffect } from "react";
import { message, Avatar, Skeleton } from "antd";
import { UserOutlined } from "@ant-design/icons";
import AntdConfig from "../components/AntdConfig";
import CustomForm, { formatFormValues, emptyUser } from "../components/form";
import { editSalesman, getSalesmanProfile } from "../utils/service";
import { useNavigate } from "react-router-dom";
import styles from "../styles/pages.form.module.css";
import pageStyles from "../styles/pages.profile.module.css";
import { ISalesman } from "@/utils/types";

const Profile = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [salesman, setSalesman] = useState<ISalesman>(emptyUser);
  const [messageApi, contextHolder] = message.useMessage();
  const navigate = useNavigate();

  const fetchSalesman = async () => {
    const salesman = await getSalesmanProfile(navigate, messageApi);
    console.log(".... get user data ... useeffect .. profile", salesman);
    setSalesman(salesman.data);
  };

  useEffect(() => {
    fetchSalesman();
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
        setSalesman(response.data);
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

  const displayName =
    [salesman.firstName, salesman.lastName].filter(Boolean).join(" ").trim() ||
    salesman.username ||
    "Your profile";
  const initial =
    (salesman.firstName?.[0] || salesman.username?.[0] || "U").toUpperCase();
  const loaded = Boolean(salesman?._id);

  return (
    <div className={`${styles.container} ${pageStyles.pageContainer}`}>
      {contextHolder}
      <div className={`${styles.formContainer} ${pageStyles.formShell}`}>
        <div className={pageStyles.hero}>
          {loaded ? (
            <Avatar size={72} className={pageStyles.avatar} icon={<UserOutlined />}>
              {salesman.firstName || salesman.username ? initial : null}
            </Avatar>
          ) : (
            <Skeleton.Avatar active size={72} shape="circle" />
          )}
          <div className={pageStyles.heroText}>
            {loaded ? (
              <>
                <h1 className={pageStyles.title}>{displayName}</h1>
                <p className={pageStyles.subtitle}>
                  Update your contact details and personal information. Changes apply to your account
                  immediately after you save.
                </p>
                {salesman.username ? (
                  <p className={pageStyles.username}>@{salesman.username}</p>
                ) : null}
              </>
            ) : (
              <>
                <Skeleton active title={{ width: "60%" }} paragraph={{ rows: 2, width: ["100%", "90%"] }} />
              </>
            )}
          </div>
        </div>
        <div className={pageStyles.formWrap}>
          <AntdConfig>
            <CustomForm
              onSubmit={handleFormSubmit}
              initialValues={salesman as unknown as Record<string, string | number>}
              fieldsToOmit={["password"]}
              isLoading={isLoading}
              isEditable={true}
              footerLeftMargin={8}
            />
          </AntdConfig>
        </div>
      </div>
    </div>
  );
};

export default Profile;
