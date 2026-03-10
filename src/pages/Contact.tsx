import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
  return (
    <div className="bg-[#0A0A0A] min-h-screen">
      <section className="py-32 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-24"
          >
            <span className="text-gold text-xs uppercase tracking-[0.5em] mb-6 block">Contact</span>
            <h1 className="text-5xl md:text-7xl font-serif mb-8">お問い合わせ</h1>
            <p className="text-white/40 max-w-2xl mx-auto uppercase tracking-widest text-xs">
              イベントへの参加希望、講演依頼、コラボレーションのご提案など。
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-20 max-w-6xl mx-auto">
            {/* Info */}
            <div className="space-y-12">
              <div>
                <h2 className="text-2xl font-serif mb-8">Get in Touch</h2>
                <div className="space-y-8">
                  <div className="flex items-start space-x-6">
                    <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-white/40 mb-1">Email</p>
                      <p className="text-sm tracking-widest">info@sciencebar-higashihiroshima.com</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-6">
                    <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-white/40 mb-1">Phone</p>
                      <p className="text-sm tracking-widest">082-XXX-XXXX</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-6">
                    <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-white/40 mb-1">Location</p>
                      <p className="text-sm tracking-widest">〒739-XXXX 広島県東広島市...</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-8 border border-white/5 bg-white/5">
                <h3 className="text-lg font-serif mb-4">Newsletter</h3>
                <p className="text-white/40 text-xs leading-relaxed mb-6">
                  最新のイベント情報や科学のトピックをお届けします。
                </p>
                <div className="flex">
                  <input
                    type="email"
                    placeholder="Your email address"
                    className="flex-grow bg-black border border-white/10 px-4 py-3 text-xs focus:outline-none focus:border-gold transition-colors"
                  />
                  <button className="bg-white text-black px-6 py-3 text-xs uppercase tracking-widest hover:bg-gold hover:text-white transition-all">
                    Join
                  </button>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="glass-panel p-10 md:p-12">
              <form className="space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-white/40">Name</label>
                    <input
                      type="text"
                      className="w-full bg-transparent border-b border-white/10 py-2 focus:outline-none focus:border-gold transition-colors text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-white/40">Email</label>
                    <input
                      type="email"
                      className="w-full bg-transparent border-b border-white/10 py-2 focus:outline-none focus:border-gold transition-colors text-sm"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/40">Subject</label>
                  <input
                    type="text"
                    className="w-full bg-transparent border-b border-white/10 py-2 focus:outline-none focus:border-gold transition-colors text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/40">Message</label>
                  <textarea
                    rows={5}
                    className="w-full bg-transparent border border-white/10 p-4 focus:outline-none focus:border-gold transition-colors text-sm resize-none"
                  />
                </div>
                <button className="w-full py-5 bg-white text-black text-xs uppercase tracking-[0.3em] flex items-center justify-center group hover:bg-gold hover:text-white transition-all duration-300">
                  Send Message <Send className="ml-3 w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
