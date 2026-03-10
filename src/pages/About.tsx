import React from 'react';
import { motion } from 'motion/react';

const About = () => {
  return (
    <div className="bg-[#0A0A0A] min-h-screen">
      {/* Header */}
      <section className="py-32 px-4 border-b border-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="text-gold text-xs uppercase tracking-[0.5em] mb-6 block">About Us</span>
            <h1 className="text-5xl md:text-7xl font-serif mb-12">私たちの想い</h1>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-32 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-20 items-center mb-32">
            <div className="order-2 md:order-1">
              <img
                src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=1000"
                alt="Bar interior"
                className="w-full aspect-square object-cover rounded-sm grayscale"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="order-1 md:order-2">
              <h2 className="text-3xl font-serif mb-8">科学を、もっと身近に。</h2>
              <p className="text-white/60 leading-loose mb-6">
                「科学は難しいもの」という先入観を取り払い、誰もが楽しめるエンターテインメントとして提供したい。そんな想いから、サイエンスBAR in 東広島は始まりました。
              </p>
              <p className="text-white/60 leading-loose">
                東広島市は、多くの研究機関や大学が集まる「学園都市」です。この街ならではの知的資源を活かし、市民と専門家がフラットに出会える場所を目指しています。
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-3xl font-serif mb-8">サロンとしての役割</h2>
              <p className="text-white/60 leading-loose mb-6">
                18世紀のフランスで流行した「サロン」のように、異なるバックグラウンドを持つ人々が集まり、自由に意見を交わす。そこから新しいアイデアや繋がりが生まれる。
              </p>
              <p className="text-white/60 leading-loose">
                私たちは、科学という共通言語を通じて、コミュニティの活性化と知的な刺激を提供し続けます。
              </p>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1000"
                alt="Discussion"
                className="w-full aspect-square object-cover rounded-sm grayscale"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 border border-gold/20 translate-x-4 translate-y-4 -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Team/Organizers */}
      <section className="py-32 px-4 bg-[#0F0F0F]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-serif text-center mb-20">Organizers</h2>
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { name: "Dr. Hiroshi Tanaka", role: "Scientific Advisor", bio: "物理学博士。科学コミュニケーションの可能性を追求しています。" },
              { name: "Yuki Sato", role: "Event Producer", bio: "東広島の街づくりに携わり、数多くの交流イベントを企画。" },
              { name: "Kenji Ito", role: "Master Mixologist", bio: "科学的なアプローチでカクテルを創造する、バーテンダー。" }
            ].map((member, i) => (
              <div key={i} className="text-center">
                <div className="w-32 h-32 bg-white/5 rounded-full mx-auto mb-8 border border-white/10" />
                <h3 className="text-xl font-serif mb-2">{member.name}</h3>
                <p className="text-gold text-xs uppercase tracking-widest mb-4">{member.role}</p>
                <p className="text-white/40 text-sm">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
