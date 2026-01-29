import React, { useState } from 'react';
import { Mail, Phone, Instagram, Send, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    service: 'تطبيق موبايل (Flutter)',
    details: ''
  });

  const services = [
    'تطبيق موبايل (Flutter)',
    'موقع ويب',
    'خدمة مخصصة'
  ];

  const handleSendToWhatsApp = () => {
    const { name, service, details } = formData;
    
    // Construct the message
    const message = `*طلب مشروع جديد via Flex DEV* 🚀

👤 *الاسم:* ${name || 'غير محدد'}
🛠 *الخدمة:* ${service}
📝 *التفاصيل:*
${details || 'لا توجد تفاصيل إضافية'}

---------------------------
يمكنك تعديل هذه الرسالة قبل الإرسال.`;

    const encodedMessage = encodeURIComponent(message);
    const phoneNumber = "201128326818"; 
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="contact" className="py-32 relative overflow-hidden bg-darker">
      
      {/* Mesh Gradient Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/20 via-darker to-darker opacity-50"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <RevealOnScroll>
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-black mb-6">جاهز للانطلاق؟</h2>
            <p className="text-gray-400 text-xl max-w-2xl mx-auto">
              دعنا نبني شيئاً استثنائياً معاً. تواصل معنا لمناقشة تفاصيل مشروعك.
            </p>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 max-w-7xl mx-auto">
          
          {/* Contact Info Cards (2 cols) */}
          <div className="lg:col-span-2 space-y-6">
            <RevealOnScroll delay={100}>
              <a href="mailto:seiftarek276@gmail.com" className="group flex items-center gap-6 p-6 rounded-2xl glass hover:bg-white/10 transition-all border border-white/5 hover:border-white/20">
                <div className="w-14 h-14 rounded-full bg-red-500/10 text-red-500 flex items-center justify-center group-hover:scale-110 transition-transform border border-red-500/20">
                  <Mail className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-1">البريد الإلكتروني</h3>
                  <p className="text-lg font-bold text-white break-all">seiftarek276@gmail.com</p>
                </div>
                <ArrowUpRight className="w-5 h-5 text-gray-500 group-hover:text-white group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
              </a>
            </RevealOnScroll>

            <RevealOnScroll delay={200}>
              <a href="https://wa.me/201128326818" target="_blank" rel="noreferrer" className="group flex items-center gap-6 p-6 rounded-2xl glass hover:bg-white/10 transition-all border border-white/5 hover:border-white/20">
                <div className="w-14 h-14 rounded-full bg-green-500/10 text-green-500 flex items-center justify-center group-hover:scale-110 transition-transform border border-green-500/20">
                  <Phone className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-1">واتساب</h3>
                  <p className="text-lg font-bold text-white dir-ltr text-right" style={{ direction: 'ltr' }}>+20 112 832 6818</p>
                </div>
                <ArrowUpRight className="w-5 h-5 text-gray-500 group-hover:text-white group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
              </a>
            </RevealOnScroll>

            <RevealOnScroll delay={300}>
              <a href="https://instagram.com/g6_.1d" target="_blank" rel="noreferrer" className="group flex items-center gap-6 p-6 rounded-2xl glass hover:bg-white/10 transition-all border border-white/5 hover:border-white/20">
                <div className="w-14 h-14 rounded-full bg-pink-500/10 text-pink-500 flex items-center justify-center group-hover:scale-110 transition-transform border border-pink-500/20">
                  <Instagram className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-1">انستاجرام</h3>
                  <p className="text-lg font-bold text-white">@g6_.1d</p>
                </div>
                <ArrowUpRight className="w-5 h-5 text-gray-500 group-hover:text-white group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
              </a>
            </RevealOnScroll>
          </div>

          {/* Form (3 cols) */}
          <RevealOnScroll delay={400} className="lg:col-span-3">
            <div className="glass-card p-8 md:p-10 rounded-3xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-[60px] -translate-y-1/2 translate-x-1/2"></div>
              
              <h3 className="text-3xl font-bold mb-8 relative z-10">راسلنا مباشرة عبر واتساب</h3>
              
              <form className="space-y-6 relative z-10" onSubmit={(e) => { e.preventDefault(); handleSendToWhatsApp(); }}>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400">الاسم</label>
                  <input 
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-darker/50 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all" 
                    placeholder="الاسم الكريم"
                    required 
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400">الخدمة المطلوبة</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {services.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setFormData({...formData, service: s})}
                        className={`p-4 rounded-xl border text-sm font-bold transition-all flex items-center justify-center gap-2 relative overflow-hidden
                          ${formData.service === s 
                            ? 'bg-primary text-white border-primary shadow-lg shadow-primary/25 ring-1 ring-primary' 
                            : 'bg-darker/50 border-white/10 text-gray-400 hover:bg-white/5 hover:border-white/30 hover:text-white'}
                        `}
                      >
                        {formData.service === s && <CheckCircle2 className="w-4 h-4 absolute right-3" />}
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400">تفاصيل المشروع</label>
                  <textarea 
                    rows={4}
                    value={formData.details}
                    onChange={(e) => setFormData({...formData, details: e.target.value})}
                    className="w-full bg-darker/50 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all resize-none" 
                    placeholder="حدثنا أكثر عن فكرتك..."
                    required
                  ></textarea>
                </div>

                <button type="submit" className="w-full bg-gradient-to-r from-[#25D366] to-[#128C7E] hover:opacity-90 text-white font-bold py-4 rounded-xl shadow-lg transition-all transform hover:translate-y-[-2px] flex items-center justify-center gap-2 group">
                  <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  إرسال عبر واتساب
                </button>
              </form>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
};

export default Contact;