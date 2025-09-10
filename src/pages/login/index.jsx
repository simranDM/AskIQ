import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import BrandHeader from './components/BrandHeader';
import LoginForm from './components/LoginForm';
import SecurityIndicators from './components/SecurityIndicators';
import SecurityBadges from './components/SecurityBadges';

const LoginPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is already authenticated
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    if (isAuthenticated === 'true') {
      navigate('/dashboard');
    }

    // Pre-fill username if remember me was checked
    const rememberMe = localStorage.getItem('rememberMe');
    if (rememberMe === 'true') {
      const savedUsername = localStorage.getItem('username');
      if (savedUsername) {
        // This would be handled by the LoginForm component
      }
    }
  }, [navigate]);

  return (
    <div className="min-h-screen bg-background">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5"></div>
      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex">
        {/* Left Side - Branding & Security (Hidden on mobile) */}
        <div className="hidden lg:flex lg:w-1/2 bg-primary text-primary-foreground p-12 flex-col justify-between">
          <div>
            {/* Logo */}
            <div className="flex items-center space-x-3 mb-12">
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                <span className="text-xl font-bold">⚡</span>
              </div>
              <div>
                <h1 className="text-xl font-bold">AskIQ Platform</h1>
                <p className="text-primary-foreground/80 text-sm">Financial Intelligence</p>
              </div>
            </div>

            {/* Value Propositions */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold mb-4">
                  Transform Data into Insights
                </h2>
                <p className="text-primary-foreground/90 text-lg leading-relaxed">
                  Empower your financial analysis with AI-powered natural language queries. 
                  No SQL knowledge required.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <span className="text-primary-foreground/90">
                    Real-time database connectivity
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <span className="text-primary-foreground/90">
                    AI-powered query generation
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <span className="text-primary-foreground/90">
                    Interactive data visualizations
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <span className="text-primary-foreground/90">
                    Enterprise-grade security
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Security Message */}
          <div className="border-t border-primary-foreground/20 pt-8">
            <p className="text-primary-foreground/80 text-sm">
              "AskIQ has revolutionized how we analyze financial data. The natural language 
              interface makes complex queries accessible to our entire team."
            </p>
            <div className="mt-4 flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary-foreground/20 rounded-full"></div>
              <div>
                <p className="font-medium">Sarah Chen</p>
                <p className="text-primary-foreground/70 text-sm">VP of Analytics, Global Bank</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12">
          <div className="w-full max-w-md space-y-8">
            {/* Brand Header - Visible on mobile */}
            <div className="lg:hidden">
              <BrandHeader />
            </div>

            {/* Login Form Card */}
            <div className="bg-surface border border-border rounded-xl shadow-elevation-3 p-8">
              <div className="hidden lg:block mb-8">
                <h2 className="text-2xl font-bold text-text-primary mb-2">Sign In</h2>
                <p className="text-text-secondary">
                  Access your financial intelligence dashboard
                </p>
              </div>

              <LoginForm />
            </div>

            {/* Security Indicators */}
            <SecurityIndicators />

            {/* Security Badges */}
            <SecurityBadges />

            {/* Footer */}
            <div className="text-center pt-8">
              <p className="text-xs text-text-secondary">
                © {new Date()?.getFullYear()} AskIQ Platform. All rights reserved.
              </p>
              <div className="flex items-center justify-center space-x-4 mt-2">
                <a href="#" className="text-xs text-accent hover:text-accent/80">
                  Privacy Policy
                </a>
                <span className="text-xs text-text-secondary">•</span>
                <a href="#" className="text-xs text-accent hover:text-accent/80">
                  Terms of Service
                </a>
                <span className="text-xs text-text-secondary">•</span>
                <a href="#" className="text-xs text-accent hover:text-accent/80">
                  Support
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;