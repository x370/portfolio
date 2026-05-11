import React from 'react';
import { Card, Tag, Row, Col } from 'antd';
import { motion } from 'framer-motion';
import { ArrowRightOutlined, GithubOutlined } from '@ant-design/icons';

const projects = [
  {
    title: 'Calendarsk',
    description: 'A full-stack appointment scheduling platform using NestJS and Next.js with Google and Microsoft OAuth 2.0 integration.',
    image: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&q=80&w=800',
    tags: ['NestJS', 'Next.js', 'OAuth 2.0', 'TypeScript'],
    github: 'https://github.com/zohaibsafdar',
    link: '#',
  },
  {
    title: 'Done Table',
    description: 'Real-time restaurant reservation system with live table availability tracking and RESTful API integration.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800',
    tags: ['React.js', 'Node.js', 'Docker', 'Material UI'],
    github: 'https://github.com/zohaibsafdar',
    link: '#',
  },
  {
    title: 'Fuelbook',
    description: 'Fuel management application integrating RESTful APIs for real-time data flow and automated PDF report generation.',
    image: 'https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?auto=format&fit=crop&q=80&w=800',
    tags: ['React.js', 'Redis', 'SASS', 'PDF Generation'],
    github: 'https://github.com/zohaibsafdar',
    link: '#',
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 px-6 lg:px-20 bg-[#020617]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-blue-400 font-semibold tracking-widest uppercase mb-4">Portfolio</h2>
          <h1 className="text-4xl lg:text-5xl font-bold text-white">Recent <span className="gradient-text">Work</span></h1>
        </motion.div>

        <Row gutter={[32, 32]}>
          {projects.map((project, index) => (
            <Col xs={24} md={12} lg={8} key={index}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card
                  hoverable
                  className="bg-[#1e293b] border-white/5 overflow-hidden group h-full"
                  cover={
                    <div className="relative overflow-hidden h-60">
                      <img
                        alt={project.title}
                        src={project.image}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-4">
                        <motion.a
                          whileHover={{ scale: 1.1 }}
                          href={project.github}
                          className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-blue-900 text-xl shadow-xl"
                        >
                          <GithubOutlined />
                        </motion.a>
                        <motion.a
                          whileHover={{ scale: 1.1 }}
                          href={project.link}
                          className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-blue-900 text-xl shadow-xl"
                        >
                          <ArrowRightOutlined />
                        </motion.a>
                      </div>
                    </div>
                  }
                  bodyStyle={{ background: 'transparent' }}
                >
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-gray-400 line-clamp-2">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <Tag key={tag} color="blue" className="bg-blue-500/10 border-blue-500/20 text-blue-400">
                          {tag}
                        </Tag>
                      ))}
                    </div>
                  </div>
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>
      </div>
    </section>
  );
};

export default Projects;
