import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles, Microscope, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/60 z-10" />
          <img
            src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=2000"
            alt="Bar atmosphere"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="relative z-20 text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold uppercase tracking-[0.5em] text-xs mb-6 block">Intellectual Salon</span>
            <h1 className="text-6xl md:text-8xl font-serif mb-8 tracking-tight">
              Science <span className="italic">BAR</span>
            </h1>
            <p className="max-w-2xl mx-auto text-white/60 text-lg md:text-xl font-light leading-relaxed mb-12">
              東広島の夜に、科学の灯を。
              <br />
              お酒を片手に、宇宙からミクロの世界まで語り合う、
              <br />
              洗練された大人のための社交場。
            </p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              <Link to="/events" className="px-10 py-4 bg-white text-black text-xs uppercase tracking-[0.2em] hover:bg-gold hover:text-white transition-all duration-300">
                Next Event
              </Link>
              <Link to="/about" className="px-10 py-4 border border-white/20 text-white text-xs uppercase tracking-[0.2em] hover:border-white transition-all duration-300">
                Our Story
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-[1px] h-12 bg-gradient-to-b from-white/40 to-transparent" />
        </div>
      </section>

      {/* Concept Section */}
      <section className="py-32 px-4 bg-[#0A0A0A]">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-gold text-xs uppercase tracking-[0.3em] mb-4 block">Concept</span>
              <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">
                知的好奇心を<br />満たす、贅沢な時間。
              </h2>
              <p className="text-white/50 leading-loose mb-8">
                サイエンスBARは、単なる飲食店ではありません。
                専門家によるミニレクチャーと、参加者同士の自由な対話。
                難しい数式ではなく、驚きと発見を共有する場所です。
              </p>
              <Link to="/about" className="group flex items-center text-xs uppercase tracking-widest text-white hover:text-gold transition-colors">
                Read More <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-2 transition-transform" />
              </Link>
            </motion.div>
            <div className="relative">
              <div className="aspect-[4/5] overflow-hidden rounded-sm">
                <img
                  src="https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=1000"
                  alt="Science experiment"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 w-48 h-48 border border-gold/20 -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-32 px-4 bg-[#0F0F0F]">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                icon: <Microscope className="w-8 h-8 text-gold" />,
                title: "Expert Talks",
                desc: "現役の研究者や専門家を招き、最先端の科学を分かりやすく解説します。"
              },
              {
                icon: <Sparkles className="w-8 h-8 text-gold" />,
                title: "Unique Cocktails",
                desc: "科学をテーマにしたオリジナルカクテルや、厳選されたお酒を提供。"
              },
              {
                icon: <BookOpen className="w-8 h-8 text-gold" />,
                title: "Open Dialogue",
                desc: "質問や議論は大歓迎。誰もが主役になれる、開かれた対話の場。"
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 }}
                viewport={{ once: true }}
                className="p-12 glass-panel hover:bg-white/10 transition-all duration-500 group"
              >
                <div className="mb-6 group-hover:scale-110 transition-transform duration-500">{feature.icon}</div>
                <h3 className="text-2xl font-serif mb-4">{feature.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
