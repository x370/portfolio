import React from 'react';
import { Divider } from 'antd';
import { GithubOutlined, LinkedinOutlined, TwitterOutlined, HeartFilled } from '@ant-design/icons';

const Footer = () => {
  return (
    <footer className="py-12 px-6 lg:px-20 bg-[#020617] text-center">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center space-y-6">
          <div className="text-2xl font-bold gradient-text">ZOHAIB SAFDAR</div>
          
          <div className="flex space-x-8">
            <a href="https://github.com/zohaibsafdar" className="text-gray-400 hover:text-white transition-colors text-xl"><GithubOutlined /></a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-xl"><LinkedinOutlined /></a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-xl"><TwitterOutlined /></a>
          </div>

          <Divider className="border-white/5" />

          <div className="text-gray-500 flex items-center justify-center space-x-1">
            <span>© {new Date().getFullYear()} All rights reserved. Made with</span>
            <HeartFilled className="text-red-500 mx-1" />
            <span>by Zohaib Safdar</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
