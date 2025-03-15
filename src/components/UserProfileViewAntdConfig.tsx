import React from 'react'
import { ConfigProvider } from 'antd'

const UserProfileViewAntdConfig = ({children}) => {
  return (
    <ConfigProvider
      theme={{
        components: {
          Button: {
            defaultHoverBg: "var(--color-i)",
            defaultHoverColor: "var(--color-iii)",
            defaultHoverBorderColor: "var(--color-iv)",
            defaultActiveBg: "var(--color-iii)",
            defaultActiveColor: "var(--color-iv)",
            defaultActiveBorderColor: "var(--color-iii)",
          }
        },
      }}
    >
      {children}
    </ConfigProvider>
  )
}

export default UserProfileViewAntdConfig