import React from "react";
import { ConfigProvider } from "antd";

const AntdConfig = ({ children }) => {
  return (
    <ConfigProvider
      theme={{
        components: {
          Form: {
            /* here is your component tokens */
            // labelRequiredMarkColor: '#cc171d'
            labelRequiredMarkColor: 'red'
            // labelRequiredMarkColor: '#000'
          },
        },
        token: {
          /* here is your global tokens */
          colorPrimary: "#162336",
          colorError: "#cc171d"
        },
      }}
    >
      {children}
    </ConfigProvider>
  );
};

export default AntdConfig;
