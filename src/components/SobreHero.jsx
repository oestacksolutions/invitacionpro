'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ChevronDown } from 'lucide-react';
export default function SobreHero({ onAbrir }) {
  const [abierto, setAbierto] = useState(false);
  const alternarCarta = () => { const next = !abierto; setAbierto(next); if (next && onAbrir) onAbrir(); };
  const handleKeyDown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); alternarCarta(); } };
  return (
    <section className='relative min-h-screen flex flex-col items-center justify-center px-4 py-12 bg-gradient-to-b from-[#F5EFE6] via-[#FAF7F2] to-[#FAF7F2] overflow-hidden'>
      <div className='fixed top-3 right-3 z-40 bg-[#2A111B]/95 text-[#E8C882] text-[11px] font-medium px-3 py-1 rounded-full shadow-md border border-[#D4AF6A]/40'>Demo Plan a Medida · Oestack</div>
      <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className='text-center mb-8'>
        <p className='uppercase tracking-[0.28em] text-xs text-stone-500 mb-2'>Mis Quince Años</p>
        <h1 className='font-script-title text-6xl sm:text-7xl text-[#3B1826]'>Camila</h1>
      </motion.div>
      <div role='button' tabIndex={0} aria-expanded={abierto} aria-label={abierto ? 'Cerrar invitación' : 'Abrir invitación'} onClick={alternarCarta} onKeyDown={handleKeyDown} className='relative w-full max-w-[350px] h-[235px] select-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D4AF6A] rounded-2xl' style={{ perspective: 1000 }}>
        <div className='relative w-full h-full bg-[#3B1826] rounded-2xl shadow-2xl border border-[#D4AF6A]/40 overflow-hidden'>
          <motion.div initial={false} animate={abierto ? { y: -38, opacity: 1 } : { y: 12, opacity: 0 }} transition={{ duration: 0.65, delay: abierto ? 0.2 : 0 }} className='absolute inset-x-4 top-5 bottom-4 bg-[#FFFDF9] rounded-xl p-5 flex flex-col items-center justify-center text-center shadow-inner border border-[#D4AF6A]/50 z-10'>
            <Sparkles className='w-5 h-5 text-[#C59B48] mb-2' />
            <p className='font-serif-title text-sm text-stone-700 leading-relaxed'>Hay momentos en la vida que merecen ser compartidos con quienes más queremos.</p>
            <span className='mt-3 text-[11px] uppercase tracking-widest text-[#B88B38] font-semibold'>¡Estás invitado!</span>
          </motion.div>
          <div className='absolute inset-0 z-20 pointer-events-none bg-[#3B1826]' style={{ clipPath: 'polygon(0 38%, 50% 72%, 100% 38%, 100% 100%, 0 100%)' }} />
          <motion.div initial={false} animate={abierto ? { rotateX: 180, zIndex: 5 } : { rotateX: 0, zIndex: 30 }} transition={{ duration: 0.65 }} style={{ transformOrigin: 'top', clipPath: 'polygon(0 0, 100% 0, 50% 62%)' }} className='absolute inset-x-0 top-0 h-[155px] bg-[#522236] border-b border-[#D4AF6A]/40' />
        </div>
        {!abierto && (<motion.button type='button' tabIndex={-1} onClick={(e) => { e.stopPropagation(); alternarCarta(); }} whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }} className='absolute left-1/2 top-[54%] -translate-x-1/2 -translate-y-1/2 z-40 w-14 h-14 rounded-full bg-gradient-to-br from-[#E5C47B] to-[#B38838] text-[#2A111B] font-serif-title font-bold text-lg shadow-lg border-2 border-[#FFFDF9] flex items-center justify-center cursor-pointer'>C</motion.button>)}
      </div>
      <div className='mt-6 flex flex-col items-center gap-2 min-h-[48px]'>
        <p className='text-xs tracking-widest uppercase text-stone-500'>{abierto ? 'Tocá o presioná Enter para cerrar o deslizá abajo' : 'Tocá el sello o presioná Enter para abrir'}</p>
        {abierto && (<ChevronDown className='w-5 h-5 text-[#B88B38] animate-bounce' />)}
      </div>
    </section>
  );
}
