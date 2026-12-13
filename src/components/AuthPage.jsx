import React, { useState } from 'react';
import { Form, Input, Button, Card, Typography, Space, Divider, message } from 'antd';
import { UserOutlined, LockOutlined, MailOutlined, GithubOutlined, GoogleOutlined } from '@ant-design/icons';
import { HardDrive } from 'lucide-react';

const { Title, Text, Link } = Typography;

const AuthPage = ({ onLogin, onRegister }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (values) => {
    setLoading(true);
    setTimeout(() => {
      if (isLogin) {
        onLogin(values.email, values.password);
      } else {
        onRegister(values.name, values.email, values.password);
      }
      setLoading(false);
    }, 1200);
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'radial-gradient(circle at 0% 0%, #0F172A 0%, #1E293B 100%)',
      position: 'relative',
      overflow: 'hidden',
      fontFamily: "'Inter', sans-serif"
    }}>
      {/* Decorative Blur Elements */}
      <div style={{
        position: 'absolute',
        top: '10%',
        left: '10%',
        width: '300px',
        height: '300px',
        background: 'rgba(56, 189, 248, 0.15)',
        filter: 'blur(80px)',
        borderRadius: '50%'
      }} />
      <div style={{
        position: 'absolute',
        bottom: '10%',
        right: '10%',
        width: '400px',
        height: '400px',
        background: 'rgba(14, 165, 233, 0.1)',
        filter: 'blur(100px)',
        borderRadius: '50%'
      }} />

      <Card
        style={{
          width: '100%',
          maxWidth: '440px',
          background: 'rgba(255, 255, 255, 0.03)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: '24px',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
        }}
        styles={{ body: { padding: '48px' } }}
      >
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ 
            width: '48px', 
            height: '48px', 
            background: 'linear-gradient(135deg, #38BDF8 0%, #0EA5E9 100%)', 
            borderRadius: '12px',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '16px',
            boxShadow: '0 8px 16px rgba(56, 189, 248, 0.3)'
          }}>
            <HardDrive size={24} color="white" />
          </div>
          <Title level={2} style={{ color: 'white', margin: 0, fontSize: '28px', fontWeight: 800 }}>
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </Title>
          <Text style={{ color: '#94A3B8' }}>
            {isLogin ? 'Login to access your Stratum Drive' : 'Get started with your private cloud storage'}
          </Text>
        </div>

        <Form
          layout="vertical"
          onFinish={handleSubmit}
          requiredMark={false}
          size="large"
        >
          {!isLogin && (
            <Form.Item
              name="name"
              rules={[{ required: true, message: 'Please input your name!' }]}
            >
              <Input 
                prefix={<UserOutlined style={{ color: '#64748B' }} />} 
                placeholder="Full Name" 
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }}
              />
            </Form.Item>
          )}

          <Form.Item
            name="email"
            rules={[
              { required: true, message: 'Please input your email!' },
              { type: 'email', message: 'Please enter a valid email!' }
            ]}
          >
            <Input 
              prefix={<MailOutlined style={{ color: '#64748B' }} />} 
              placeholder="Email Address" 
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }}
            />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: 'Please input your password!' }]}
          >
            <Input.Password
              prefix={<LockOutlined style={{ color: '#64748B' }} />}
              placeholder="Password"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }}
            />
          </Form.Item>

          {isLogin && (
            <div style={{ textAlign: 'right', marginBottom: '24px', marginTop: '-12px' }}>
              <Link href="#" style={{ color: '#38BDF8', fontSize: '13px' }}>Forgot password?</Link>
            </div>
          )}

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              block
              style={{
                height: '48px',
                borderRadius: '12px',
                fontSize: '16px',
                fontWeight: 600,
                background: 'linear-gradient(135deg, #38BDF8 0%, #0EA5E9 100%)',
                border: 'none',
                boxShadow: '0 10px 15px -3px rgba(56, 189, 248, 0.3)'
              }}
            >
              {isLogin ? 'Login' : 'Sign Up'}
            </Button>
          </Form.Item>
        </Form>

        <Divider style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
          <Text style={{ color: '#64748B', fontSize: '12px' }}>OR CONTINUE WITH</Text>
        </Divider>

        <Space direction="horizontal" style={{ width: '100%', justifyContent: 'center' }}>
          <Button icon={<GoogleOutlined />} style={{ background: 'rgba(255,255,255,0.05)', color: 'white', border: '1px solid rgba(255,255,255,0.1)' }} />
          <Button icon={<GithubOutlined />} style={{ background: 'rgba(255,255,255,0.05)', color: 'white', border: '1px solid rgba(255,255,255,0.1)' }} />
        </Space>

        <div style={{ textAlign: 'center', marginTop: '32px' }}>
          <Text style={{ color: '#94A3B8' }}>
            {isLogin ? "Don't have an account?" : "Already have an account?"}
          </Text>{' '}
          <Link 
            style={{ color: '#38BDF8', fontWeight: 600 }} 
            onClick={() => setIsLogin(!isLogin)}
          >
            {isLogin ? 'Sign Up' : 'Login'}
          </Link>
        </div>
      </Card>
      
      <style>{`
        .ant-input::placeholder { color: #64748B !important; }
        .ant-input-password-icon { color: #64748B !important; }
        .ant-input:focus, .ant-input-focused { border-color: #38BDF8 !important; background: rgba(255,255,255,0.08) !important; }
        .ant-input-affix-wrapper:focus, .ant-input-affix-wrapper-focused { border-color: #38BDF8 !important; background: rgba(255,255,255,0.08) !important; }
      `}</style>
    </div>
  );
};

export default AuthPage;
