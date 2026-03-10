import React from 'react';
import { motion } from 'motion/react';
import { Calendar, MapPin, Clock, Users } from 'lucide-react';

const Events = () => {
  const upcomingEvent = {
    title: "Vol.13: 量子コンピュータが変える世界",
    date: "2024.04.15 (Mon)",
    time: "19:00 - 21:00",
    location: "Higashi-Hiroshima Innovation Center",
    capacity: "20名 (要予約)",
    fee: "¥3,000 (1ドリンク付)",
    desc: "「量子」という不思議な世界が、私たちの未来をどう変えるのか。難解な概念を視覚的に分かりやすく解説します。初心者の方も大歓迎です。"
  };

  return (
    <div className="bg-[#0A0A0A] min-h-screen">
      <section className="py-32 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-24"
          >
            <span className="text-gold text-xs uppercase tracking-[0.5em] mb-6 block">Event Announcement</span>
            <h1 className="text-5xl md:text-7xl font-serif mb-8">イベント告知</h1>
          </motion.div>

          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-panel p-12 md:p-20 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-8">
                <span className="px-4 py-2 border border-gold text-gold text-[10px] uppercase tracking-widest">Upcoming</span>
              </div>

              <div className="grid md:grid-cols-2 gap-16">
                <div>
                  <h2 className="text-4xl font-serif mb-8 leading-tight">{upcomingEvent.title}</h2>
                  <p className="text-white/60 leading-loose mb-12">
                    {upcomingEvent.desc}
                  </p>
                  
                  <div className="space-y-6">
                    <div className="flex items-center space-x-4 text-white/80">
                      <Calendar className="w-5 h-5 text-gold" />
                      <span className="text-sm tracking-widest">{upcomingEvent.date}</span>
                    </div>
                    <div className="flex items-center space-x-4 text-white/80">
                      <Clock className="w-5 h-5 text-gold" />
                      <span className="text-sm tracking-widest">{upcomingEvent.time}</span>
                    </div>
                    <div className="flex items-center space-x-4 text-white/80">
                      <MapPin className="w-5 h-5 text-gold" />
                      <span className="text-sm tracking-widest">{upcomingEvent.location}</span>
                    </div>
                    <div className="flex items-center space-x-4 text-white/80">
                      <Users className="w-5 h-5 text-gold" />
                      <span className="text-sm tracking-widest">{upcomingEvent.capacity}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-between">
                  <div className="aspect-square bg-white/5 border border-white/10 rounded-sm overflow-hidden mb-8">
                    <img
                      src="https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=1000"
                      alt="Quantum computing"
                      className="w-full h-full object-cover grayscale"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  
                  <div className="text-center">
                    <p className="text-2xl font-serif mb-6">{upcomingEvent.fee}</p>
                    <button className="w-full py-5 bg-white text-black text-xs uppercase tracking-[0.3em] hover:bg-gold hover:text-white transition-all duration-300">
                      Reserve Now
                    </button>
                    <p className="mt-4 text-[10px] text-white/30 uppercase tracking-widest">※ 定員に達し次第、受付を終了いたします。</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Events;
