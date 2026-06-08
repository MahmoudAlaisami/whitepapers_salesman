import React from "react";
import { ConfigProvider } from "antd";

const AntdConfig = ({ children }) => {
  return (
    <ConfigProvider
      theme={{
        components: {
          Form: {
            labelRequiredMarkColor: "var(--color-error)",
          },
        },
        token: {
          colorPrimary: "var(--color-primary)",
          colorError: "var(--color-error)",
          colorInfo: "var(--color-info)",
          colorSuccess: "var(--color-success)",
          colorWarning: "var(--color-warning)",
        },
      }}
    >
      {children}
    </ConfigProvider>
  );
};

export default AntdConfig;
