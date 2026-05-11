import React from 'react';
import { Row, Col, Card, Progress } from 'antd';
import { motion } from 'framer-motion';
import { 
  CodeOutlined, 
  DatabaseOutlined, 
  CloudServerOutlined, 
  SafetyOutlined,
  BlockOutlined,
  GlobalOutlined
} from '@ant-design/icons';

const Expertise = () => {
  const expertiseData = [
    {
      title: 'Frontend Development',
      icon: <CodeOutlined className="text-3xl text-blue-400" />,
      skills: [
        { name: 'React.js', percent: 95 },
        { name: 'Next.js', percent: 90 },
        { name: 'TypeScript', percent: 85 },
        { name: 'Tailwind CSS', percent: 95 },
      ],
      description: 'Building responsive, high-performance user interfaces with modern frameworks.'
    },
    {
      title: 'Backend & APIs',
      icon: <DatabaseOutlined className="text-3xl text-emerald-400" />,
      skills: [
        { name: 'Node.js', percent: 90 },
        { name: 'NestJS', percent: 85 },
        { name: 'Express.js', percent: 90 },
        { name: 'RESTful APIs', percent: 95 },
      ],
      description: 'Architecting scalable server-side logic and robust API integrations.'
    },
    {
      title: 'Cloud & DevOps',
      icon: <CloudServerOutlined className="text-3xl text-purple-400" />,
      skills: [
        { name: 'Docker', percent: 80 },
        { name: 'CI/CD', percent: 75 },
        { name: 'Git/GitHub', percent: 95 },
        { name: 'Linux', percent: 85 },
      ],
      description: 'Streamlining deployment pipelines and containerizing applications.'
    },
    {
      title: 'Security & Auth',
      icon: <SafetyOutlined className="text-3xl text-red-400" />,
      skills: [
        { name: 'OAuth 2.0', percent: 85 },
        { name: 'JWT', percent: 90 },
        { name: 'RBAC', percent: 80 },
        { name: 'OWASP', percent: 75 },
      ],
      description: 'Implementing secure authentication and authorization protocols.'
    }
  ];

  return (
    <section id="expertise" className="py-24 px-6 lg:px-20 bg-[#020617]/50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-blue-400 font-semibold tracking-widest uppercase mb-4">What I Do Best</h2>
          <h1 className="text-4xl lg:text-5xl font-bold text-white">Technical <span className="gradient-text">Expertise</span></h1>
        </motion.div>

        <Row gutter={[32, 32]}>
          {expertiseData.map((item, index) => (
            <Col xs={24} md={12} key={index}>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="bg-[#1e293b] border-white/5 rounded-3xl overflow-hidden h-full group hover:border-blue-500/50 transition-all duration-500">
                  <div className="flex items-start space-x-6">
                    <div className="w-16 h-16 bg-[#0f172a] rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                      {item.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
                      <p className="text-gray-400 mb-6">{item.description}</p>
                      
                      <div className="space-y-4">
                        {item.skills.map((skill, sIndex) => (
                          <div key={sIndex}>
                            <div className="flex justify-between mb-1">
                              <span className="text-gray-300 font-medium">{skill.name}</span>
                              <span className="text-blue-400">{skill.percent}%</span>
                            </div>
                            <Progress 
                              percent={skill.percent} 
                              showInfo={false} 
                              strokeColor={{
                                '0%': '#10b981',
                                '100%': '#3b82f6',
                              }}
                              trailColor="rgba(255,255,255,0.05)"
                            />
                          </div>
                        ))}
                      </div>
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

export default Expertise;
