import React from 'react';
import { Layout, Server, Lock, Smartphone, CloudCog } from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';

const Services: React.FC = () => {
  const services = [
    {
      icon: Smartphone,
      title: 'تطبيقات الموبايل (Flutter)',
      desc: 'تطبيقات أصلية (Native-like) تعمل بكفاءة عالية على نظامي Android و iOS باستخدام إطار عمل Flutter، بتصميم جذاب وأداء فائق.',
      gradient: 'from-blue-500 to-cyan-400'
    },
    {
      icon: Layout,
      title: 'تطوير مواقع الويب',
      desc: 'مواقع وتطبيقات ويب تفاعلية باستخدام React.js و Next.js، سريعة، متجاوبة، وتعمل على جميع الشاشات بمرونة تامة.',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      icon: Server,
      title: 'تطوير الباك إند (Backend)',
      desc: 'بناء بنية تحتية قوية، قواعد بيانات آمنة، وواجهات برمجية (APIs) سريعة لضمان استقرار التطبيق وتوسعته مستقبلاً.',
      gradient: 'from-emerald-500 to-green-400'
    },
    {
      icon: Lock,
      title: 'الأمن والحماية (Security)',
      desc: 'تأمين التطبيقات والمواقع ضد الثغرات والهجمات الإلكترونية، وتشفير البيانات لضمان خصوصية المستخدمين.',
      gradient: 'from-red-500 to-rose-400'
    },
    {
      icon: CloudCog,
      title: 'استضافة ودومين (Hosting & Domain)',
      desc: 'نوفر استضافة سريعة ومحمية، حجز دومين (نطاق) مخصص باسم مشروعك، إعداد البريد الرسمي، وشهادات SSL لضمان الموثوقية.',
      gradient: 'from-indigo-500 to-blue-500'
    }
  ];

  return (
    <section id="services" className="py-32 relative bg-darker overflow-hidden">
      
      {/* Background decoration */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        <RevealOnScroll>
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">
              خدمات <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">احترافية</span>
            </h2>
            <p className="text-gray-400 text-xl max-w-2xl mx-auto font-light">
              نقدم حلولاً برمجية متكاملة تغطي كل جوانب مشروعك الرقمي، من التصميم المبدئي وحتى الإطلاق.
            </p>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <RevealOnScroll key={index} delay={index * 100}>
              <div className="group relative h-full">
                {/* Glow Effect on Hover */}
                <div className={`absolute -inset-0.5 bg-gradient-to-r ${service.gradient} rounded-2xl blur opacity-0 group-hover:opacity-50 transition duration-500`}></div>
                
                <div className="relative h-full glass-card p-8 rounded-2xl hover:translate-y-[-5px] transition-all duration-300">
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${service.gradient} p-0.5 mb-6`}>
                    <div className="w-full h-full bg-darker/90 backdrop-blur-md rounded-[10px] flex items-center justify-center">
                      <service.icon className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400 transition-all">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                    {service.desc}
                  </p>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;