/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  Calendar, 
  MapPin, 
  Users, 
  CheckCircle2, 
  ChevronRight,
  Music,
  Clock,
  Info,
  Trash2
} from 'lucide-react';
import { db } from './firebase';
import { 
  collection, 
  addDoc, 
  onSnapshot, 
  query, 
  orderBy,
  Timestamp,
  deleteDoc,
  doc
} from 'firebase/firestore';

// Image URLs with high-quality fallbacks
const IMAGE_HERO = "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1920&q=80";
const IMAGE_1 = "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=800&q=80";
const IMAGE_2 = "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80";

interface RSVP {
  id: string;
  name: string;
  guestsCount: number;
  createdAt: string;
}

export default function App() {
  const [name, setName] = useState('');
  const [guestsCount, setGuestsCount] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [rsvps, setRsvps] = useState<RSVP[]>([]);
  const [showAdmin, setShowAdmin] = useState(false);

  useEffect(() => {
    const q = query(collection(db, 'rsvps'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as RSVP[];
      setRsvps(data);
    });
    return () => unsubscribe();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'rsvps'), {
        name,
        guestsCount: Number(guestsCount),
        createdAt: new Date().toISOString()
      });
      setIsSubmitted(true);
      setName('');
      setGuestsCount(1);
    } catch (error) {
      console.error("Error adding RSVP:", error);
      alert("Pati një problem gjatë dërgimit. Ju lutem provoni përsëri.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('A jeni të sigurt që dëshironi të fshini këtë konfirmim?')) {
      try {
        await deleteDoc(doc(db, 'rsvps', id));
      } catch (error) {
        console.error("Gabim gjatë fshirjes:", error);
      }
    }
  };

  const totalGuests = rsvps.reduce((sum, rsvp) => sum + rsvp.guestsCount, 0);

  return (
    <div className="min-h-screen bg-[#f5f2ed] text-[#1a1a1a] font-serif selection:bg-[#c9a98a]/30">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 z-0"
        >
          <img 
            src={IMAGE_HERO} 
            alt="Miran & Mahie Proposal" 
            className="w-full h-full object-cover opacity-70 transition-all duration-1000"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-[#f5f2ed]"></div>
        </motion.div>

        <div className="relative z-10 text-center px-4">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <span className="text-white/90 uppercase tracking-[0.3em] text-sm mb-4 block font-sans">Ftesë Dasme</span>
            <h1 className="text-6xl md:text-8xl text-white font-light mb-6 tracking-tighter">
              Miran <span className="font-serif italic">&</span> Mahie
            </h1>
            <div className="w-24 h-[1px] bg-[#c9a98a]/50 mx-auto mb-8"></div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="inline-block px-10 py-4 border border-[#c9a98a]/40 rounded-full backdrop-blur-md bg-black/10"
            >
              <p className="text-white text-2xl md:text-4xl tracking-[0.3em] font-light font-sans">
                01 <span className="text-[#c9a98a] font-bold">.</span> 08 <span className="text-[#c9a98a] font-bold">.</span> 2026
              </p>
            </motion.div>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/40"
        >
          <ChevronRight className="rotate-90 w-8 h-8" />
        </motion.div>
      </section>

      {/* Invitation Text */}
      <section className="py-24 px-6 max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Heart className="w-8 h-8 mx-auto mb-8 text-[#c9a98a] fill-[#c9a98a]/10" />
          <h2 className="text-3xl md:text-4xl mb-8 leading-relaxed font-light text-[#1a1a1a]">
            Me dashuri dhe gëzim, ju ftojmë të festoni me ne fillimin e rrugëtimit tonë të përbashkët.
          </h2>
          <p className="text-lg text-[#666666] leading-loose italic">
            "Dashuria nuk është të shikosh njëri-tjetrin, por të shikosh së bashku në të njëjtin drejtim."
          </p>
        </motion.div>
      </section>

      {/* Details Grid */}
      <section className="py-20 bg-[#fdfcf0] border-y border-black/5">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-12 text-center">
          <motion.div 
            whileHover={{ y: -5 }}
            className="p-8 rounded-2xl bg-white border border-black/5 shadow-sm"
          >
            <Calendar className="w-8 h-8 mx-auto mb-4 text-[#c9a98a]" />
            <h3 className="uppercase tracking-widest text-xs mb-2 font-sans font-semibold text-[#c9a98a]">Data</h3>
            <p className="text-xl text-[#1a1a1a]">E Shtunë</p>
            <p className="text-2xl font-light text-[#1a1a1a]/80">1 Gusht, 2026</p>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5 }}
            className="p-8 rounded-2xl bg-white border border-black/5 shadow-sm"
          >
            <Clock className="w-8 h-8 mx-auto mb-4 text-[#c9a98a]" />
            <h3 className="uppercase tracking-widest text-xs mb-2 font-sans font-semibold text-[#c9a98a]">Ora</h3>
            <p className="text-xl text-[#1a1a1a]">Ceremonia fillon në</p>
            <p className="text-2xl font-light text-[#1a1a1a]/80">19:00</p>
          </motion.div>

          <motion.a 
            href="https://maps.app.goo.gl/B4JWii3hBA1tvcCc6"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -5 }}
            className="p-8 rounded-2xl bg-white border border-black/5 block hover:bg-black/5 transition-all shadow-sm"
          >
            <MapPin className="w-8 h-8 mx-auto mb-4 text-[#c9a98a]" />
            <h3 className="uppercase tracking-widest text-xs mb-2 font-sans font-semibold text-[#c9a98a]">Vendi</h3>
            <p className="text-xl text-[#1a1a1a]">Antika Garden 2</p>
            <p className="text-2xl font-light text-[#1a1a1a]/80 underline decoration-[#c9a98a]/30">Pejë, Kosovë</p>
            <p className="text-[10px] text-[#c9a98a] mt-2 uppercase tracking-[0.2em] font-sans">Kliko për hartën</p>
          </motion.a>
        </div>
      </section>

      {/* Agenda Section */}
      <section className="py-24 px-6 max-w-4xl mx-auto border-t border-black/5">
        <div className="text-center mb-16">
          <span className="text-[#c9a98a] uppercase tracking-[0.3em] text-xs mb-2 block font-sans">Programi</span>
          <h2 className="text-4xl font-light text-[#1a1a1a] mb-4">Agjenda</h2>
          <div className="w-24 h-px bg-[#c9a98a]/30 mx-auto"></div>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-px bg-black/10"></div>

          <div className="space-y-12">
            {[
              { time: "19:00", title: "Pritja e mysafirëve" },
              { time: "20:00", title: "Darka" },
              { time: "21:30", title: "Vallëzimi i parë" },
              { time: "22:00-02:00", title: "Festa" }
            ].map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative flex items-center justify-center"
              >
                {/* Left side: Time */}
                <div className="w-1/2 text-right pr-8 md:pr-12">
                  <span className="text-2xl font-light text-[#1a1a1a]/90 font-sans tracking-wider">{item.time}</span>
                </div>

                {/* Center: Dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-3 h-3 rounded-full bg-white border-2 border-[#c9a98a] z-10"></div>

                {/* Right side: Title */}
                <div className="w-1/2 text-left pl-8 md:pl-12">
                  <h4 className="text-xl font-light text-[#1a1a1a]/80 italic">{item.title}</h4>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* RSVP Form */}
      <section id="rsvp" className="py-24 bg-[#f5f2ed] text-[#1a1a1a]">
        <div className="max-w-xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-light mb-4">Konfirmoni Pjesëmarrjen</h2>
            <p className="text-[#1a1a1a]/40 mb-12 font-sans uppercase tracking-widest text-xs">Ju lutem konfirmoni deri më 15 Korrik</p>

            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit} 
                  className="space-y-6 text-left"
                >
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-[#1a1a1a]/30 mb-2 font-sans">Emri & Mbiemri</label>
                    <input 
                      type="text" 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      placeholder="Shkruani emrin tuaj..."
                      className="w-full bg-black/5 border border-black/10 rounded-xl px-6 py-4 focus:outline-none focus:border-[#c9a98a] transition-colors font-sans text-[#1a1a1a] placeholder:text-[#1a1a1a]/20"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-[#1a1a1a]/30 mb-2 font-sans">Numri i personave</label>
                    <div className="flex items-center gap-4">
                      <Users className="text-[#1a1a1a]/20" />
                      <select 
                        value={guestsCount}
                        onChange={(e) => setGuestsCount(Number(e.target.value))}
                        className="flex-1 bg-black/5 border border-black/10 rounded-xl px-6 py-4 focus:outline-none focus:border-[#c9a98a] transition-colors font-sans appearance-none cursor-pointer text-[#1a1a1a]"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                          <option key={num} value={num} className="bg-white">{num} {num === 1 ? 'Person' : 'Persona'}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#c9a98a] hover:bg-[#b89879] text-white py-5 rounded-xl transition-all font-sans uppercase tracking-[0.2em] text-sm font-semibold disabled:opacity-50 shadow-lg shadow-[#c9a98a]/10"
                  >
                    {isSubmitting ? 'Duke u dërguar...' : 'Dërgo Konfirmimin'}
                  </button>
                </motion.form>
              ) : (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-black/5 border border-black/10 rounded-3xl p-12"
                >
                  <CheckCircle2 className="w-16 h-16 text-[#c9a98a] mx-auto mb-6" />
                  <h3 className="text-2xl mb-4 text-[#1a1a1a]">Faleminderit!</h3>
                  <p className="text-[#1a1a1a]/40 leading-relaxed">
                    Konfirmimi juaj u dërgua me sukses. Mezi presim t'ju shohim në ditën tonë të madhe!
                  </p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="mt-8 text-sm uppercase tracking-widest text-[#c9a98a] hover:underline font-sans"
                  >
                    Dërgo një tjetër
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Admin Toggle / Confirmation List Section */}
      <section className="py-20 px-6 max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h2 className="text-3xl font-light text-[#1a1a1a]">Lista e Konfirmimeve</h2>
            <p className="text-[#666666] font-sans text-sm mt-1">Gjithsej: {totalGuests} persona</p>
          </div>
          <button 
            onClick={() => setShowAdmin(!showAdmin)}
            className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#c9a98a] hover:bg-black/5 px-4 py-2 rounded-full transition-colors font-sans border border-[#c9a98a]/20"
          >
            <Info className="w-4 h-4" />
            {showAdmin ? 'Fshih Listën' : 'Shiko Listën'}
          </button>
        </div>

        <AnimatePresence>
          {showAdmin && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="grid gap-4">
                {rsvps.length === 0 ? (
                  <p className="text-center py-12 text-[#666666] italic border border-dashed border-black/10 rounded-2xl">
                    Ende nuk ka konfirmime...
                  </p>
                ) : (
                  rsvps.map((rsvp) => (
                    <motion.div 
                      key={rsvp.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex justify-between items-center p-6 bg-white border border-black/5 rounded-2xl shadow-sm"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-black/5 flex items-center justify-center text-[#c9a98a] border border-black/10">
                          <Heart className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="font-semibold text-lg text-[#1a1a1a]">{rsvp.name}</p>
                          <p className="text-xs text-[#666666] font-sans uppercase tracking-tighter">
                            {new Date(rsvp.createdAt).toLocaleDateString('sq-AL')}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 bg-black/5 px-4 py-2 rounded-full border border-black/10">
                          <Users className="w-4 h-4 text-[#c9a98a]" />
                          <span className="font-sans font-bold text-[#c9a98a]">{rsvp.guestsCount}</span>
                        </div>
                        <button 
                          onClick={() => handleDelete(rsvp.id)}
                          className="p-2 text-red-400/50 hover:text-red-500 hover:bg-red-50 rounded-full transition-all"
                          title="Fshij"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Footer */}
      <footer className="py-20 text-center border-t border-black/5">
        <h2 className="text-4xl font-light italic mb-4 text-[#1a1a1a]">Miran & Mahie</h2>
        <p className="text-[#666666] font-sans uppercase tracking-[0.4em] text-xs">Duke pritur me padurim</p>
        <p className="mt-4 text-[#c9a98a] font-serif italic text-lg">Me respekt, Imer Ukaj me familje</p>
        <div className="mt-12 flex justify-center gap-6 text-[#c9a98a]">
          <div className="w-1 h-1 rounded-full bg-[#c9a98a]"></div>
          <div className="w-1 h-1 rounded-full bg-[#c9a98a]"></div>
          <div className="w-1 h-1 rounded-full bg-[#c9a98a]"></div>
        </div>
      </footer>
    </div>
  );
}
