import React from 'react';
import { ConfigProvider, theme, Layout } from 'antd';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';

const { Content } = Layout;

function App() {
  return (
    <ConfigProvider
      theme={{
        algorithm: theme.darkAlgorithm,
        token: {
          colorPrimary: '#1890ff',
          borderRadius: 12,
          colorBgBase: '#0f172a',
          colorBgContainer: '#1e293b',
        },
      }}
    >
      <Router>
        <Layout className="bg-[#0f172a] min-h-screen">
          <Navbar />
          <Content>
            <Routes>
              <Route path="/" element={<Home />} />
              {/* Add more sub-pages here */}
            </Routes>
          </Content>
          <Footer />
        </Layout>
      </Router>
    </ConfigProvider>
  );
}

export default App;
