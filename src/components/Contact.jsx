import React from 'react';
import { Form, Input, Button, Row, Col, message } from 'antd';
import { motion } from 'framer-motion';
import { MailOutlined, PhoneOutlined, EnvironmentOutlined } from '@ant-design/icons';

const { TextArea } = Input;

const Contact = () => {
  const [form] = Form.useForm();

  const onFinish = (values) => {
    console.log('Success:', values);
    message.success('Message sent successfully!');
    form.resetFields();
  };

  const contactInfo = [
    { icon: <MailOutlined />, label: 'Email', value: 'za789688@gmail.com' },
    { icon: <PhoneOutlined />, label: 'Phone', value: '+92 302-2375072' },
    { icon: <EnvironmentOutlined />, label: 'Location', value: 'Lahore, Pakistan' },
  ];

  return (
    <section id="contact" className="py-24 px-6 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-blue-400 font-semibold tracking-widest uppercase mb-4">Contact</h2>
          <h1 className="text-4xl lg:text-5xl font-bold text-white">Get In <span className="gradient-text">Touch</span></h1>
        </motion.div>

        <Row gutter={[48, 48]}>
          <Col xs={24} lg={10}>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-12"
            >
              <div>
                <h3 className="text-2xl font-bold text-white mb-6">Let's talk about your project</h3>
                <p className="text-gray-400 text-lg">
                  I'm currently available for freelance work and new opportunities. If you have a project in mind or just want to say hi, feel free to reach out!
                </p>
              </div>

              <div className="space-y-8">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-center space-x-6">
                    <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-400 text-2xl">
                      {info.icon}
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">{info.label}</p>
                      <p className="text-white font-medium text-lg">{info.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </Col>

          <Col xs={24} lg={14}>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="glass-morphism p-8 lg:p-12 rounded-3xl"
            >
              <Form
                form={form}
                layout="vertical"
                onFinish={onFinish}
                className="space-y-4"
              >
                <Row gutter={16}>
                  <Col xs={24} md={12}>
                    <Form.Item
                      name="name"
                      rules={[{ required: true, message: 'Please enter your name' }]}
                    >
                      <Input
                        placeholder="Name"
                        className="bg-white/5 border-white/10 text-white h-12 hover:border-blue-400 focus:border-blue-400 focus:bg-white/10"
                      />
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={12}>
                    <Form.Item
                      name="email"
                      rules={[{ required: true, type: 'email', message: 'Please enter a valid email' }]}
                    >
                      <Input
                        placeholder="Email"
                        className="bg-white/5 border-white/10 text-white h-12 hover:border-blue-400 focus:border-blue-400 focus:bg-white/10"
                      />
                    </Form.Item>
                  </Col>
                </Row>
                <Form.Item
                  name="subject"
                  rules={[{ required: true, message: 'Please enter a subject' }]}
                >
                  <Input
                    placeholder="Subject"
                    className="bg-white/5 border-white/10 text-white h-12 hover:border-blue-400 focus:border-blue-400 focus:bg-white/10"
                  />
                </Form.Item>
                <Form.Item
                  name="message"
                  rules={[{ required: true, message: 'Please enter your message' }]}
                >
                  <TextArea
                    placeholder="Your Message"
                    rows={6}
                    className="bg-white/5 border-white/10 text-white hover:border-blue-400 focus:border-blue-400 focus:bg-white/10"
                  />
                </Form.Item>
                <Form.Item>
                  <Button type="primary" htmlType="submit" size="large" block className="h-14 text-lg">
                    Send Message
                  </Button>
                </Form.Item>
              </Form>
            </motion.div>
          </Col>
        </Row>
      </div>
    </section>
  );
};

export default Contact;
