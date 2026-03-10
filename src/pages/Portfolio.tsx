import React from 'react';
import { motion } from 'motion/react';

const Portfolio = () => {
  const pastEvents = [
    {
      title: "Vol.12: 宇宙の深淵を覗く",
      date: "2023.11.15",
      image: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&q=80&w=1000",
      desc: "天文学者を招き、最新のジェイムズ・ウェッブ宇宙望遠鏡の画像と共に宇宙の起源を語り合いました。"
    },
    {
      title: "Vol.11: 微生物の不思議な世界",
      date: "2023.09.20",
      image: "https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&q=80&w=1000",
      desc: "発酵食品と微生物の関係をテーマに、顕微鏡映像を見ながらのテイスティングイベント。"
    },
    {
      title: "Vol.10: AIと人間の未来",
      date: "2023.07.12",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1000",
      desc: "生成AIの進化が社会に与える影響について、情報工学の視点から議論を深めました。"
    },
    {
      title: "Vol.09: 脳科学とマインドフルネス",
      date: "2023.05.18",
      image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=1000",
      desc: "瞑想が脳に与える変化を科学的に解説。実際にマインドフルネス体験も行いました。"
    }
  ];

  return (
    <div className="bg-[#0A0A0A] min-h-screen">
      <section className="py-32 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-24"
          >
            <span className="text-gold text-xs uppercase tracking-[0.5em] mb-6 block">Past Portfolio</span>
            <h1 className="text-5xl md:text-7xl font-serif mb-8">過去の軌跡</h1>
            <p className="text-white/40 max-w-2xl mx-auto uppercase tracking-widest text-xs">
              これまでに開催された、知的な夜の記録。
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12">
            {pastEvents.map((event, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden bg-[#141414] border border-white/5"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-10">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-gold text-[10px] uppercase tracking-[0.3em] font-mono">{event.date}</span>
                  </div>
                  <h3 className="text-2xl font-serif mb-4 group-hover:text-gold transition-colors">{event.title}</h3>
                  <p className="text-white/40 text-sm leading-relaxed">{event.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
