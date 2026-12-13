import React from 'react'
import ReactDOM from 'react-dom/client'
import { ConfigProvider } from 'antd'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#38BDF8',
          borderRadius: 12,
          fontFamily: "'Inter', sans-serif",
          colorBgBase: '#ffffff',
          colorTextBase: '#0F172A',
        },
        components: {
          Button: {
            borderRadius: 8,
            controlHeight: 40,
            boxShadow: '0 2px 0 rgba(56, 189, 248, 0.1)',
          },
          Table: {
            borderRadius: 12,
            headerBg: '#F8FAFC',
            headerColor: '#64748B',
          },
          Menu: {
            itemBg: 'transparent',
            itemColor: '#94A3B8',
            itemHoverColor: '#38BDF8',
            itemSelectedColor: '#38BDF8',
          }
        }
      }}
    >
      <App />
    </ConfigProvider>
  </React.StrictMode>,
)
