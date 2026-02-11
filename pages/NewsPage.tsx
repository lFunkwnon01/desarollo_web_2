
import React from 'react';
import { MOCK_NEWS } from '../mockData';

const NewsPage: React.FC = () => {
  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <h1 className="text-6xl font-serif font-bold text-primary mb-4 italic">Noticias & Eventos</h1>
            <p className="text-gray-500 text-lg">Manténgase informado sobre la actividad comercial más relevante.</p>
          </div>
          <div className="flex gap-4">
             <button className="pb-2 border-b-2 border-primary text-primary font-bold text-xs uppercase tracking-widest">Noticias BPCC</button>
             <button className="pb-2 border-b-2 border-transparent text-gray-400 hover:text-gray-600 font-bold text-xs uppercase tracking-widest">Prensa Externa</button>
             <button className="pb-2 border-b-2 border-transparent text-gray-400 hover:text-gray-600 font-bold text-xs uppercase tracking-widest">Archivo</button>
          </div>
        </div>

        {/* Featured News Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-24">
           <div className="lg:col-span-8 group cursor-pointer">
              <div className="aspect-[16/9] rounded-2xl overflow-hidden mb-8 shadow-2xl">
                 <img src="https://picsum.photos/seed/editorial/1200/800" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" alt="Editorial" />
              </div>
              <span className="text-accent font-bold text-xs uppercase tracking-widest">Featured Story • 24 May 2024</span>
              <h2 className="text-4xl md:text-6xl font-serif font-bold mt-4 mb-6 group-hover:text-primary transition-colors">The Future of BPCC: Innovations in Community Engagement</h2>
              <p className="text-xl text-gray-600 leading-relaxed max-w-3xl">
                 Bridging the gap between traditional values and digital-first strategies, the Council announces a comprehensive roadmap for 2025.
              </p>
              <button className="mt-8 bg-primary text-white px-10 py-4 rounded font-bold text-sm tracking-widest uppercase flex items-center gap-4 hover:brightness-110 transition-all">LEER HISTORIA COMPLETA <span>→</span></button>
           </div>
           
           <aside className="lg:col-span-4 space-y-12 bg-gray-50 p-8 rounded-2xl border border-gray-200">
              <h3 className="text-2xl font-serif font-bold border-b border-gray-200 pb-4">Lo más leído</h3>
              <div className="space-y-8">
                 {MOCK_NEWS.slice(1).map(item => (
                   <div key={item.id} className="group cursor-pointer">
                      <span className="text-[10px] font-bold text-primary uppercase tracking-widest">{item.category}</span>
                      <h4 className="font-bold leading-tight mt-1 group-hover:text-primary transition-colors">{item.title}</h4>
                      <p className="text-xs text-gray-400 mt-2">{item.date}</p>
                   </div>
                 ))}
              </div>
              <div className="bg-primary p-6 rounded-xl text-white">
                 <h4 className="font-bold text-sm uppercase mb-2">Podcast BPCC</h4>
                 <p className="text-xs text-white/70 mb-4 italic">"Escuche los insights de nuestros líderes sobre el TLC post-Brexit."</p>
                 <button className="text-[10px] font-bold tracking-widest underline uppercase">ESCUCHAR AHORA</button>
              </div>
           </aside>
        </div>

        {/* Regular News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
           {MOCK_NEWS.map(item => (
             <article key={item.id} className="flex flex-col gap-4 group cursor-pointer">
                <div className="aspect-video rounded-xl overflow-hidden shadow-lg border border-gray-100">
                   <img src={item.imageUrl} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" alt={item.title} />
                </div>
                <div className="space-y-2">
                   <span className="text-primary font-bold text-[10px] uppercase tracking-widest">{item.category}</span>
                   <h3 className="text-xl font-serif font-bold group-hover:text-primary transition-colors leading-tight">{item.title}</h3>
                   <p className="text-sm text-gray-500 line-clamp-3">{item.excerpt}</p>
                   <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter">{item.date}</p>
                </div>
             </article>
           ))}
        </div>

        <div className="mt-20 flex justify-center">
           <button className="px-12 py-4 border border-gray-200 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-primary hover:text-white hover:border-primary transition-all">Cargar más noticias</button>
        </div>
      </div>
    </div>
  );
};

export default NewsPage;
