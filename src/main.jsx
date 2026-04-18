import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { ConfigProvider } from 'antd';
import AppRouter from '@/router/AppRouter';
import { store } from '@/store/store';
import '@/styles/globals.css';

const antdTheme = {
  token: {
    colorPrimary: '#1f3a5f',
    colorBgContainer: '#ffffff',
    colorBorder: '#d7e1ec',
    borderRadius: 16,
    fontFamily: '"IBM Plex Sans", system-ui, sans-serif',
  },
};

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <ConfigProvider theme={antdTheme}>
        <AppRouter />
      </ConfigProvider>
    </Provider>
  </React.StrictMode>,
);
