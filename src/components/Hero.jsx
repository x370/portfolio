import React from 'react';
import { Button, Space } from 'antd';
import { motion } from 'framer-motion';
import { GithubOutlined, LinkedinOutlined, TwitterOutlined } from '@ant-design/icons';

const Hero = () => {
  return (
    <section id="home" className="min-height-screen flex flex-col justify-center items-center px-6 lg:px-20 pt-20">
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <div className="space-y-4">
            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-blue-400 font-semibold tracking-widest uppercase"
            >
              Full-Stack Developer (MERN)
            </motion.h2>
            <h1 className="text-5xl lg:text-7xl font-bold text-white leading-tight">
              M. <span className="gradient-text">Zohaib</span> <br />
              Safdar
            </h1>
            <p className="text-gray-400 text-lg lg:text-xl max-w-lg leading-relaxed">
              Results-driven Full-Stack Developer with 2+ years of experience building scalable web applications and government-grade systems. Proficient in React.js, Next.js, Node.js, and cloud technologies.
            </p>
          </div>

          <Space size="large">
            <Button type="primary" size="large" className="h-14 px-10 text-lg">
              Explore Projects
            </Button>
            <Button ghost size="large" className="h-14 px-10 text-lg border-gray-600 text-gray-300 hover:text-white hover:border-white">
              Contact Me
            </Button>
          </Space>

          <div className="flex space-x-6 pt-4">
            {[GithubOutlined, LinkedinOutlined, TwitterOutlined].map((Icon, index) => (
              <motion.a
                key={index}
                href="#"
                whileHover={{ y: -5, color: '#60a5fa' }}
                className="text-2xl text-gray-400 transition-colors"
              >
                <Icon />
              </motion.a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative flex justify-center lg:justify-end"
        >
          <div className="relative w-72 h-72 lg:w-[450px] lg:h-[450px]">
            {/* Animated Background Rings */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 border-2 border-dashed border-blue-500/30 rounded-full"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-4 border-2 border-dashed border-emerald-500/20 rounded-full"
            />
            
            {/* Image Container */}
            <div className="absolute inset-4 overflow-hidden rounded-full border-4 border-white/10 shadow-2xl glass-morphism">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800"
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
