import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Welcome = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!user) {
        navigate('/signup');
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, [user, navigate]);

  const features = [
    { title: 'Smart Budgeting', description: 'Set and track budgets with AI-powered insights' },
    { title: 'Expense Tracking', description: 'Automatically categorize and monitor your spending' },
    { title: 'Investment Portfolio', description: 'Track your investments and analyze performance' },
    { title: 'Financial Goals', description: 'Set goals and track your progress over time' },
  ];

  return (
    <div className="min-h-screen bg-gradient animate-gradient">
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <div className="relative">
        <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-white text-2xl font-bold animate-pulse">
            FinanceTracker
          </div>
        </nav>

        <main className="container mx-auto px-6 py-16">
          <div className="text-center text-white mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fadeIn">
              Welcome to FinanceTracker
              <div className="h-1 w-24 bg-blue-500 mx-auto mt-4 rounded-full"></div>
            </h1>
            <div className="flex justify-center mt-8 animate-slideUp">
              <Link
                to="/dashboard"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
              >
                Go to Dashboard
              </Link>
            </div>
          </div>

          <section id="features" className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16 animate-fadeIn">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="backdrop-blur-md bg-white/10 rounded-xl p-6 text-white border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-1"
              >
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-blue-100">{feature.description}</p>
              </div>
            ))}
          </section>
        </main>

        <footer className="container mx-auto px-6 py-8 text-white/80">
          <div className="border-t border-white/20 pt-8 grid md:grid-cols-2 gap-4">
            <div>© 2023 FinanceTracker. All rights reserved.</div>
            <div className="flex gap-4 md:justify-end">
              <Link 
                to="/privacy-policy" 
                className="hover:text-white transition-colors"
              >
                Privacy Policy
              </Link>
              <Link 
                to="/terms" 
                className="hover:text-white transition-colors"
              >
                Terms of Service
              </Link>
              <Link 
                to="/contact" 
                className="hover:text-white transition-colors"
              >
                Contact
              </Link>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Welcome;
