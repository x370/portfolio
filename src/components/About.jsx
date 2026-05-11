import React from 'react';
import { Row, Col, Timeline, Tag } from 'antd';
import { motion } from 'framer-motion';
import { RocketOutlined, CodeOutlined, DatabaseOutlined, SafetyCertificateOutlined } from '@ant-design/icons';

const About = () => {
  const experiences = [
    {
      company: 'Octek Pvt. Ltd.',
      role: 'Full-Stack Developer',
      date: 'April 2025 – Present',
      desc: 'Developing Next.js and TypeScript frontend for government systems, integrating NestJS APIs with OAuth 2.0.',
    },
    {
      company: 'Maima Soft',
      role: 'React Frontend Developer',
      date: 'March 2024 – April 2025',
      desc: 'Engineered Fuelbook fuel management app using React and Redis caching, automating PDF reports.',
    },
    {
      company: 'Systems Limited',
      role: 'Front-End Developer Intern',
      date: 'Dec 2023 – Feb 2024',
      desc: 'Delivered interactive UI components and completed a full React.js e-commerce application.',
    },
  ];

  const skillGroups = [
    { title: 'Frontend', icon: <CodeOutlined />, skills: ['React.js', 'Next.js', 'TypeScript', 'Tailwind', 'SASS'] },
    { title: 'Backend', icon: <RocketOutlined />, skills: ['Node.js', 'NestJS', 'Express.js', 'Microservices'] },
    { title: 'Databases', icon: <DatabaseOutlined />, skills: ['MongoDB', 'MySQL', 'Redis', 'PostgreSQL'] },
    { title: 'Other', icon: <SafetyCertificateOutlined />, skills: ['Docker', 'CI/CD', 'Git', 'AWS'] },
  ];

  return (
    <section id="about" className="py-24 px-6 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-blue-400 font-semibold tracking-widest uppercase mb-4">Background</h2>
          <h1 className="text-4xl lg:text-5xl font-bold text-white">Experience & <span className="gradient-text">Skills</span></h1>
        </motion.div>

        <Row gutter={[64, 64]}>
          <Col xs={24} lg={24}>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold text-white mb-8 text-center">Professional Journey</h3>
              <div className="max-w-3xl mx-auto">
                <Timeline
                  mode="left"
                  className="custom-timeline"
                  items={experiences.map((exp) => ({
                    children: (
                      <div className="pb-8">
                        <h4 className="text-blue-400 text-lg font-bold">{exp.role}</h4>
                        <p className="text-white font-medium">{exp.company} | <span className="text-gray-500 font-normal">{exp.date}</span></p>
                        <p className="text-gray-400 mt-2">{exp.desc}</p>
                      </div>
                    ),
                  }))}
                />
              </div>
            </motion.div>
          </Col>
        </Row>
      </div>
    </section>
  );
};

export default About;
