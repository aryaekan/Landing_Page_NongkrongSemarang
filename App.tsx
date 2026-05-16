/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Coffee, Heart, MapPin, Camera, Music, Zap, ChevronRight, Instagram, Facebook, Twitter } from "lucide-react";

export default function App() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-blue-500/30 overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 h-24 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-900/40">
              <span className="text-white text-sm font-black italic">S</span>
            </div>
            <span className="text-2xl font-bold tracking-tighter text-white">Nongkrong<span className="text-blue-500">Semarang</span></span>
          </div>
          <div className="hidden md:flex items-center gap-10 text-sm font-medium text-slate-400">
            <a href="#" className="hover:text-white transition-colors">Beranda</a>
            <a href="#feature" className="hover:text-white transition-colors">Keunggulan</a>
            <a href="#explore" className="hover:text-white transition-colors">Destinasi</a>
            <a href="#" className="text-white border-b-2 border-blue-500 pb-1">Panduan</a>
          </div>
          <button className="hidden sm:block bg-blue-600 hover:bg-blue-500 text-white px-7 py-3 rounded-xl text-sm font-bold transition-all shadow-lg shadow-blue-900/40 hover:-translate-y-0.5 active:translate-y-0 text-white">
            Gabung Sekarang
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 lg:pt-52 lg:pb-40">
        {/* Atmospheric Background Elements */}
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] -z-10" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-[100px] -z-10" />

        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="w-full lg:w-1/2 space-y-8 text-left"
            >
              <div className="inline-block px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-widest">
                Eksplorasi Kota Atlas
              </div>
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-extrabold leading-[1] lg:leading-[1.1] tracking-tight text-white capitalize">
                Ayo Nongkrong <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-600">Di Semarang</span>
              </h1>
              <p className="max-w-md text-xl text-slate-400 leading-relaxed">
                Buat momen indah bersama teman atau pasangan di titik-titik kumpul paling ikonik dan tersembunyi.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
                <button className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl shadow-lg shadow-blue-900/40 transition-all flex items-center justify-center gap-3">
                  Lihat Sekarang
                  <ChevronRight className="w-5 h-5" />
                </button>
                <button className="w-full sm:w-auto px-8 py-4 bg-slate-900/40 border border-white/10 hover:bg-slate-900 transition-all text-white font-bold rounded-xl">
                  Cek Peta Spot
                </button>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="w-full lg:w-1/2 flex items-center justify-center relative"
            >
              <div className="w-full max-w-[450px] aspect-[4/5] bg-slate-900 rounded-[40px] border border-slate-800 shadow-2xl relative overflow-hidden group">
                 <img 
                   src="https://images.unsplash.com/photo-1502301103665-0b95cc738def?auto=format&fit=crop&q=80&w=800" 
                   alt="Semarang Night View"
                   className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-1000 bg-slate-800"
                   referrerPolicy="no-referrer"
                 />
                 <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 to-slate-950/90 group-hover:from-blue-900/10 transition-all duration-500"></div>
                 <div className="p-8 h-full flex flex-col justify-end relative z-10">
                    <div className="space-y-4">
                       <div className="h-1 w-12 bg-blue-500 rounded-full"></div>
                       <h3 className="text-3xl font-serif italic text-white leading-tight">Suasana Malam <br/>Kota Lama</h3>
                       <div className="grid grid-cols-2 gap-4 pt-4">
                          <div className="h-16 bg-blue-900/30 backdrop-blur-md rounded-2xl border border-blue-500/20 flex items-center justify-center">
                            <Camera className="w-5 h-5 text-blue-400" />
                          </div>
                          <div className="h-16 bg-slate-800/50 backdrop-blur-md rounded-2xl flex items-center justify-center">
                            <Music className="w-5 h-5 text-slate-400" />
                          </div>
                       </div>
                    </div>
                 </div>
              </div>
              {/* Floating Badge */}
              <div className="absolute -top-6 -right-6 px-5 py-4 bg-slate-900/80 backdrop-blur-md border border-white/10 rounded-2xl shadow-xl z-20">
                <span className="text-blue-400 font-bold text-xl">50+</span> <br />
                <span className="text-slate-300 text-xs font-bold uppercase tracking-widest">Lokasi Viral</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Value Propositions */}
      <section id="feature" className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Zap className="w-6 h-6 text-blue-400" />,
                iconBg: "bg-blue-500/20",
                title: "Tempat Asik",
                desc: "Pilihan lokasi mulai dari hidden gems di gang sempit hingga rooftop mewah dengan atmosfer modern.",
              },
              {
                icon: <Heart className="w-6 h-6 text-indigo-400" />,
                iconBg: "bg-indigo-500/20",
                title: "Nyaman",
                desc: "Dirancang untuk produktivitas atau sekadar bersantai dengan WiFi kencang dan kursi ergonomis yang nyaman.",
              },
              {
                icon: <Camera className="w-6 h-6 text-cyan-400" />,
                iconBg: "bg-cyan-500/20",
                title: "Indah",
                desc: "Manjakan mata dengan pemandangan City Light Semarang yang memukau dari ketinggian perbukitan candi.",
              }
            ].map((prop, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -8, backgroundColor: "rgba(15, 23, 42, 0.6)" }}
                className="group p-8 bg-slate-900/40 border border-white/5 rounded-3xl transition-all"
              >
                <div className={`${prop.iconBg} w-12 h-12 rounded-2xl flex items-center justify-center mb-6`}>
                  {prop.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">{prop.title}</h3>
                <p className="text-slate-400 leading-relaxed text-sm">
                  {prop.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Explore Grid */}
      <section id="explore" className="py-24 bg-slate-900/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 uppercase tracking-tight">Katalog <span className="text-blue-500">Spot Pilihan</span></h2>
              <p className="text-slate-400 text-lg">Jelajahi kurasi tempat terbaik yang dipilih berdasarkan kenyamanan dan estetika.</p>
            </div>
            <a href="#" className="flex items-center gap-2 text-blue-500 font-bold uppercase tracking-widest text-xs hover:gap-4 transition-all">
              Semua Spot <ChevronRight className="w-5 h-5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Spiegel Bar & Bistro",
                loc: "Kota Lama, Semarang",
                tag: "Classic & Elegant",
                color: "from-blue-600/40 to-slate-900",
                img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=800"
              },
              {
                name: "Simpang Lima",
                loc: "Semarang Tengah",
                tag: "Public Space",
                color: "from-indigo-600/40 to-slate-900",
                img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800"
              },
              {
                name: "Mr. K Cafe Gombel",
                loc: "Semarang Atas",
                tag: "View City Light",
                color: "from-cyan-600/40 to-slate-900",
                img: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&q=80&w=800"
              }
            ].map((spot, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                className="group relative h-[450px] rounded-[32px] overflow-hidden bg-slate-900 border border-white/5 cursor-pointer shadow-xl"
              >
                <img 
                   src={spot.img} 
                   alt={spot.name}
                   className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 bg-slate-800"
                   referrerPolicy="no-referrer"
                 />
                <div className={`absolute inset-0 bg-gradient-to-br ${spot.color} opacity-60 group-hover:opacity-40 transition-opacity duration-500`} />
                <div className="absolute inset-0 bg-slate-950/20" />
                
                <div className="absolute bottom-0 left-0 w-full p-8 z-10">
                  <span className="text-blue-400 text-[10px] font-black uppercase tracking-[0.2em] mb-3 block">
                    {spot.tag}
                  </span>
                  <h4 className="text-2xl font-extrabold text-white mb-2 uppercase tracking-tight italic">{spot.name}</h4>
                  <div className="flex items-center gap-2 text-slate-200 text-sm mb-6">
                    <MapPin className="w-4 h-4 text-blue-500" />
                    {spot.loc}
                  </div>
                  <button className="flex items-center gap-2 bg-white/10 backdrop-blur-md text-white px-6 py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest border border-white/10 hover:bg-white hover:text-slate-900 transition-all shadow-lg">
                    Detail Lokasi <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="pt-20 bg-slate-950 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row justify-between items-start mb-16 gap-12">
            <div className="max-w-sm">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-7 h-7 bg-blue-600 rounded flex items-center justify-center">
                  <span className="text-white text-[10px] font-black italic">S</span>
                </div>
                <span className="text-xl font-bold tracking-tighter text-white uppercase italic">Nongkrong<span className="text-blue-500">SMR</span></span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed mb-8">
                Platform kurasi tempat nongkrong terpercaya di Semarang. Temukan kenyamanan dan keindahan di setiap sudut kota Atlas.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-xl border border-white/5 flex items-center justify-center text-slate-500 hover:text-white hover:border-white/20 hover:bg-white/5 transition-all"><Instagram className="w-5 h-5" /></a>
                <a href="#" className="w-10 h-10 rounded-xl border border-white/5 flex items-center justify-center text-slate-500 hover:text-white hover:border-white/20 hover:bg-white/5 transition-all"><Facebook className="w-5 h-5" /></a>
                <a href="#" className="w-10 h-10 rounded-xl border border-white/5 flex items-center justify-center text-slate-500 hover:text-white hover:border-white/20 hover:bg-white/5 transition-all"><Twitter className="w-5 h-5" /></a>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-16 lg:gap-24">
              <div className="flex flex-col gap-4">
                <span className="text-white font-bold text-[10px] uppercase tracking-[0.2em] mb-4 opacity-50">Jelajahi</span>
                <a href="#" className="text-slate-400 hover:text-white transition-colors text-xs font-semibold uppercase tracking-widest">Destinasi</a>
                <a href="#" className="text-slate-400 hover:text-white transition-colors text-xs font-semibold uppercase tracking-widest">Kategori</a>
                <a href="#" className="text-slate-400 hover:text-white transition-colors text-xs font-semibold uppercase tracking-widest">Peta</a>
              </div>
              <div className="flex flex-col gap-4">
                <span className="text-white font-bold text-[10px] uppercase tracking-[0.2em] mb-4 opacity-50">Informasi</span>
                <a href="#" className="text-slate-400 hover:text-white transition-colors text-xs font-semibold uppercase tracking-widest">Tentang</a>
                <a href="#" className="text-slate-400 hover:text-white transition-colors text-xs font-semibold uppercase tracking-widest">Kontak</a>
                <a href="#" className="text-slate-400 hover:text-white transition-colors text-xs font-semibold uppercase tracking-widest">Privasi</a>
              </div>
            </div>
          </div>
          
          <div className="py-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em]">
            <span>&copy; 2024 NONGKRONG SEMARANG PROJECT.</span>
            <div className="flex gap-8">
              <span className="hover:text-white transition-colors cursor-pointer">Instagram</span>
              <span className="hover:text-white transition-colors cursor-pointer">Tiktok</span>
              <span className="hover:text-white transition-colors cursor-pointer">Twitter</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
