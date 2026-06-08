import React from 'react'
import { ConfigProvider } from 'antd'

const UserProfileViewAntdConfig = ({children}) => {
  return (
    <ConfigProvider
      theme={{
        components: {
          Button: {
            defaultHoverBg: "var(--color-gray-100)",
            defaultHoverColor: "var(--color-primary-dark)",
            defaultHoverBorderColor: "var(--color-primary)",
            defaultActiveBg: "var(--color-primary-dark)",
            defaultActiveColor: "var(--color-white)",
            defaultActiveBorderColor: "var(--color-primary-dark)",
          }
        },
      }}
    >
      {children}
    </ConfigProvider>
  )
}

export default UserProfileViewAntdConfig