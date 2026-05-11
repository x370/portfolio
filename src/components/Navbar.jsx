import React, { useState, useEffect } from 'react';
import { Layout, Menu, Button, Drawer } from 'antd';
import { MenuOutlined, CloseOutlined } from '@ant-design/icons';
import { motion } from 'framer-motion';

const { Header } = Layout;

const Navbar = () => {
  const [visible, setVisible] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { key: 'home', label: 'Home' },
    { key: 'about', label: 'About' },
    { key: 'expertise', label: 'Expertise' },
    { key: 'projects', label: 'Projects' },
    { key: 'contact', label: 'Contact' },
  ];

  return (
    <Header
      className={`fixed w-full z-50 transition-all duration-300 px-6 lg:px-20 flex items-center justify-between ${
        scrolled ? 'bg-[#0f172a]/80 backdrop-blur-md h-16 shadow-xl' : 'bg-transparent h-20'
      }`}
      style={{ borderBottom: scrolled ? '1px solid rgba(255,255,255,0.1)' : 'none' }}
    >
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="text-2xl font-bold gradient-text"
      >
        ZOHAIB SAFDAR
      </motion.div>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center space-x-8">
        {menuItems.map((item) => (
          <motion.a
            key={item.key}
            href={`#${item.key}`}
            whileHover={{ scale: 1.05 }}
            className="text-gray-300 hover:text-white transition-colors"
          >
            {item.label}
          </motion.a>
        ))}
        <Button 
          type="primary" 
          shape="round" 
          size="large"
          href="/Zohaib_Safdar_MERN_CV.pdf"
          target="_blank"
        >
          Download CV
        </Button>
      </div>

      {/* Mobile Menu Toggle */}
      <div className="md:hidden">
        <Button
          type="text"
          icon={<MenuOutlined className="text-white text-xl" />}
          onClick={() => setVisible(true)}
        />
      </div>

      <Drawer
        title={<span className="text-white">Navigation</span>}
        placement="right"
        onClose={() => setVisible(false)}
        open={visible}
        closeIcon={<CloseOutlined className="text-white" />}
        headerStyle={{ background: '#0f172a', borderBottom: '1px solid rgba(255,255,255,0.1)' }}
        bodyStyle={{ background: '#0f172a' }}
        width={250}
      >
        <div className="flex flex-col space-y-6">
          {menuItems.map((item) => (
            <a
              key={item.key}
              href={`#${item.key}`}
              onClick={() => setVisible(false)}
              className="text-gray-300 text-lg hover:text-white transition-colors"
            >
              {item.label}
            </a>
          ))}
          <Button 
            type="primary" 
            block 
            size="large"
            href="/Zohaib_Safdar_MERN_CV.pdf"
            target="_blank"
          >
            Download CV
          </Button>
        </div>
      </Drawer>
    </Header>
  );
};

export default Navbar;
