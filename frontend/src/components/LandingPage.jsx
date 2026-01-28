import React from 'react';
import { 
  FileText, Brain, BarChart3, Shield, Zap, Users, 
  CheckCircle2, ArrowRight, Star, Sparkles, Activity,
  Upload, MessageSquare, Database, Globe, Lock, Clock
} from 'lucide-react';

export default function LandingPage({ onLogin, onRegister }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-slate-900/80 backdrop-blur-xl border-b border-slate-700/50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              LabInsight AI
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-slate-300 hover:text-white transition-colors">Features</a>
            <a href="#how-it-works" className="text-slate-300 hover:text-white transition-colors">How It Works</a>
            <a href="#pricing" className="text-slate-300 hover:text-white transition-colors">Pricing</a>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={onLogin}
              className="px-5 py-2.5 text-slate-300 hover:text-white transition-colors font-medium"
            >
              Sign In
            </button>
            <button 
              onClick={onRegister}
              className="px-5 py-2.5 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-purple-500/30 transition-all"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/30 rounded-full text-blue-400 text-sm mb-6">
                <Sparkles className="w-4 h-4" />
                AI-Powered Lab Report Analysis
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                Transform Lab Reports Into{' '}
                <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Actionable Insights
                </span>
              </h1>
              
              <p className="text-xl text-slate-400 mb-8 max-w-2xl mx-auto lg:mx-0">
                Upload lab report images, extract data instantly with OCR, and query patient results using natural language. 
                Built for healthcare professionals who demand accuracy and speed.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button 
                  onClick={onRegister}
                  className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-semibold text-lg hover:shadow-xl hover:shadow-purple-500/30 transition-all flex items-center justify-center gap-2 group"
                >
                  Start Free Trial
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="px-8 py-4 bg-white/5 border border-slate-600 text-white rounded-xl font-semibold text-lg hover:bg-white/10 transition-all">
                  Watch Demo
                </button>
              </div>
              
              <div className="mt-10 flex items-center gap-8 justify-center lg:justify-start">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  <span className="text-slate-400">No credit card required</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  <span className="text-slate-400">HIPAA Compliant</span>
                </div>
              </div>
            </div>
            
            {/* Hero Visual */}
            <div className="flex-1 relative">
              <div className="relative z-10">
                <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl border border-slate-700 p-6 shadow-2xl">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                  </div>
                  <div className="bg-slate-900/50 rounded-xl p-4 mb-4">
                    <div className="flex items-center gap-2 text-slate-400 text-sm mb-2">
                      <MessageSquare className="w-4 h-4" />
                      Natural Language Query
                    </div>
                    <p className="text-white">"Show me all patients with high cholesterol levels"</p>
                  </div>
                  <div className="space-y-3">
                    <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-3 flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                      <span className="text-emerald-300">Found 12 patients matching criteria</span>
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { label: 'Total LDL', value: '185 mg/dL', status: 'high' },
                        { label: 'HDL', value: '42 mg/dL', status: 'low' },
                        { label: 'Triglycerides', value: '220 mg/dL', status: 'high' }
                      ].map((item, i) => (
                        <div key={i} className="bg-slate-800 rounded-lg p-3">
                          <div className="text-slate-400 text-xs mb-1">{item.label}</div>
                          <div className={`font-bold ${item.status === 'high' ? 'text-red-400' : item.status === 'low' ? 'text-yellow-400' : 'text-white'}`}>
                            {item.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Background effects */}
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-3xl blur-3xl -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6 border-y border-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '99.5%', label: 'OCR Accuracy' },
              { value: '< 3s', label: 'Processing Time' },
              { value: '500+', label: 'Lab Tests Supported' },
              { value: '10K+', label: 'Reports Processed' }
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <div className="text-slate-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Powerful Features for{' '}
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Healthcare Professionals
              </span>
            </h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto">
              Everything you need to manage, analyze, and query lab reports efficiently
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: FileText,
                title: 'Smart OCR Extraction',
                description: 'Upload lab report images and extract all data automatically using advanced OCR powered by PaddleOCR technology.',
                color: 'blue'
              },
              {
                icon: Brain,
                title: 'AI-Powered Parsing',
                description: 'Our AI understands lab reports contextually, correctly identifying test names, values, units, and reference ranges.',
                color: 'purple'
              },
              {
                icon: MessageSquare,
                title: 'Natural Language Queries',
                description: 'Ask questions in plain English like "Show patients with low hemoglobin" and get instant results.',
                color: 'pink'
              },
              {
                icon: BarChart3,
                title: 'Visual Analytics',
                description: 'Beautiful charts and visualizations help you understand trends and patterns across patient data.',
                color: 'emerald'
              },
              {
                icon: Database,
                title: 'Secure Data Storage',
                description: 'All patient data is securely stored with encryption and access controls. HIPAA compliant infrastructure.',
                color: 'amber'
              },
              {
                icon: Zap,
                title: 'Lightning Fast',
                description: 'Process reports in seconds, not minutes. Optimized for speed without compromising accuracy.',
                color: 'cyan'
              }
            ].map((feature, i) => (
              <div 
                key={i} 
                className="group bg-slate-800/30 hover:bg-slate-800/50 border border-slate-700/50 hover:border-slate-600 rounded-2xl p-6 transition-all hover:shadow-xl hover:shadow-slate-900/50"
              >
                <div className={`w-14 h-14 bg-${feature.color}-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <feature.icon className={`w-7 h-7 text-${feature.color}-400`} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-slate-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24 px-6 bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              How It Works
            </h2>
            <p className="text-xl text-slate-400">
              From image to insights in three simple steps
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                icon: Upload,
                title: 'Upload Report',
                description: 'Drag and drop or click to upload your lab report image. We support PNG, JPEG, PDF and more.'
              },
              {
                step: '02',
                icon: Brain,
                title: 'AI Processing',
                description: 'Our AI extracts and validates all data - patient info, test results, reference ranges, and abnormal flags.'
              },
              {
                step: '03',
                icon: MessageSquare,
                title: 'Query & Analyze',
                description: 'Ask questions, view trends, compare results, and generate insights using natural language.'
              }
            ].map((item, i) => (
              <div key={i} className="relative">
                <div className="text-8xl font-bold text-slate-800 absolute -top-8 -left-4 select-none">{item.step}</div>
                <div className="relative bg-slate-800/50 backdrop-blur rounded-2xl border border-slate-700 p-8 pt-12">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6">
                    <item.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">{item.title}</h3>
                  <p className="text-slate-400">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Trusted by Healthcare Professionals
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                quote: "LabInsight AI has reduced our data entry time by 80%. The OCR accuracy is remarkable.",
                author: "Dr. Sarah Chen",
                role: "Chief Pathologist, Metro Hospital"
              },
              {
                quote: "The natural language queries are a game-changer. I can find patient trends in seconds.",
                author: "Dr. Michael Roberts",
                role: "Family Medicine, HealthFirst Clinic"
              },
              {
                quote: "Finally, a solution that understands the complexity of lab reports. Highly recommended.",
                author: "Dr. Emily Taylor",
                role: "Laboratory Director, Central Labs"
              }
            ].map((testimonial, i) => (
              <div key={i} className="bg-slate-800/30 border border-slate-700/50 rounded-2xl p-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-slate-300 mb-6">"{testimonial.quote}"</p>
                <div>
                  <div className="font-semibold text-white">{testimonial.author}</div>
                  <div className="text-slate-400 text-sm">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 px-6 bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-xl text-slate-400">
              Start free, upgrade as you grow
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                name: 'Free',
                price: '$0',
                period: 'forever',
                description: 'Perfect for trying out LabInsight AI',
                features: ['50 reports/month', 'Basic OCR extraction', 'Natural language queries', 'Email support'],
                cta: 'Get Started',
                popular: false
              },
              {
                name: 'Professional',
                price: '$49',
                period: '/month',
                description: 'For individual practitioners',
                features: ['500 reports/month', 'Advanced AI parsing', 'Priority processing', 'Analytics dashboard', 'Phone support', 'API access'],
                cta: 'Start Free Trial',
                popular: true
              },
              {
                name: 'Enterprise',
                price: 'Custom',
                period: '',
                description: 'For hospitals and large clinics',
                features: ['Unlimited reports', 'Custom integrations', 'Dedicated support', 'On-premise option', 'SLA guarantee', 'Training included'],
                cta: 'Contact Sales',
                popular: false
              }
            ].map((plan, i) => (
              <div 
                key={i} 
                className={`relative rounded-2xl p-8 ${
                  plan.popular 
                    ? 'bg-gradient-to-b from-blue-600/20 to-purple-600/20 border-2 border-blue-500/50' 
                    : 'bg-slate-800/30 border border-slate-700/50'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full text-sm font-semibold text-white">
                    Most Popular
                  </div>
                )}
                <div className="text-lg font-semibold text-white mb-2">{plan.name}</div>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  <span className="text-slate-400">{plan.period}</span>
                </div>
                <p className="text-slate-400 mb-6">{plan.description}</p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-2 text-slate-300">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <button 
                  onClick={plan.name === 'Enterprise' ? undefined : onRegister}
                  className={`w-full py-3 rounded-xl font-semibold transition-all ${
                    plan.popular
                      ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:shadow-lg hover:shadow-purple-500/30'
                      : 'bg-white/5 border border-slate-600 text-white hover:bg-white/10'
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Transform Your Lab Workflow?
          </h2>
          <p className="text-xl text-slate-400 mb-8">
            Join thousands of healthcare professionals using LabInsight AI to save time and improve patient care.
          </p>
          <button 
            onClick={onRegister}
            className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-semibold text-lg hover:shadow-xl hover:shadow-purple-500/30 transition-all"
          >
            Start Your Free Trial Today
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <Activity className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white">LabInsight AI</span>
            </div>
            <div className="flex items-center gap-8 text-slate-400">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>
            <div className="text-slate-500">
              © 2026 LabInsight AI. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
