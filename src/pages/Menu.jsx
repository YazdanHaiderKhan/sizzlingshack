import { useState } from 'react';
import { siteData } from '../data';
import { Link } from 'react-router-dom';

export default function Menu() {
    const [vegOnly, setVegOnly] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [activeCategory, setActiveCategory] = useState('All');

    const categories = ['All', ...new Set(siteData.menu.map(item => item.category))];

    const filteredMenu = siteData.menu.filter(item => {
        const matchesVeg = vegOnly ? item.isVeg : true;
        const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = activeCategory === 'All' || item.category === activeCategory;

        return matchesVeg && matchesSearch && matchesCategory;
    });

    return (
        <div className="pt-24 min-h-screen max-w-[1440px] mx-auto w-full px-6 lg:px-12 py-10">
            <div className="mb-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 w-full">
                <div className="flex flex-col gap-2">
                    <h2 className="text-3xl font-extrabold font-display">Visual Menu Catalog</h2>
                    <p className="text-white/50 text-sm tracking-wide">Premium casual dining, serving excellence 24/7 in New Delhi.</p>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-6 bg-[#1A1A1A]/50 p-4 rounded-2xl border border-white/5 w-full lg:w-auto">
                    <div className="flex items-center justify-between sm:justify-start gap-4 pb-4 sm:pb-0 sm:pr-6 border-b sm:border-b-0 sm:border-r border-white/10">
                        <span className="text-xs font-bold uppercase tracking-[0.1em] text-white/70">Veg Only</span>
                        <div className="relative inline-block w-12 align-middle select-none transition duration-200 ease-in">
                            <input
                                type="checkbox"
                                name="toggle"
                                id="toggle"
                                checked={vegOnly}
                                onChange={(e) => setVegOnly(e.target.checked)}
                                className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-2 border-transparent appearance-none cursor-pointer outline-none transition-all duration-200"
                                style={{ right: vegOnly ? 0 : 'auto', borderColor: vegOnly ? '#E84E1B' : 'transparent' }}
                            />
                            <label
                                htmlFor="toggle"
                                className="toggle-label block overflow-hidden h-6 rounded-full bg-white/10 cursor-pointer"
                                style={{ backgroundColor: vegOnly ? '#E84E1B' : 'rgba(255,255,255,0.1)' }}
                            ></label>
                        </div>
                    </div>
                    <div className="relative w-full sm:w-auto">
                        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-white/30">search</span>
                        <input
                            type="text"
                            placeholder="Search for a dish..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="h-11 w-full sm:w-72 rounded-xl border-none bg-black/40 pl-10 pr-4 text-sm focus:ring-1 focus:ring-primary/50 text-white placeholder-white/30 outline-none"
                        />
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-3 overflow-x-auto pb-8 scrollbar-hide border-b border-white/5 mb-10">
                {categories.map((category) => (
                    <button
                        key={category}
                        onClick={() => setActiveCategory(category)}
                        className={`px-8 py-3 rounded-full font-bold text-sm whitespace-nowrap transition-all ${activeCategory === category
                            ? 'bg-primary text-white shadow-lg shadow-primary/20'
                            : 'bg-[#1A1A1A] hover:bg-white/5 border border-white/10 text-white/70'
                            }`}
                    >
                        {category}
                    </button>
                ))}
            </div>

            {filteredMenu.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {filteredMenu.map((item) => (
                        <div key={item.id} className="group flex flex-col bg-[#1A1A1A] rounded-3xl overflow-hidden border border-white/5 hover:border-primary/20 transition-all duration-300 shadow-2xl">
                            <div className="relative h-60 overflow-hidden">
                                <img alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src={item.image} />
                                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-md p-1.5 leading-none shadow-xl flex items-center justify-center">
                                    <span className="text-[14px]">{item.isVeg ? '🟢' : '🔴'}</span>
                                </div>
                                {item.isSignature && (
                                    <div className="absolute bottom-4 right-4 bg-primary px-3 py-1 rounded text-[10px] font-black text-white uppercase tracking-tighter shadow-lg">Signature</div>
                                )}
                            </div>
                            <div className="p-6 flex flex-col flex-1">
                                <div className="flex justify-between items-start gap-4 mb-3">
                                    <h3 className="text-xl font-bold text-white font-display leading-tight">{item.name}</h3>
                                    <span className="text-xl font-bold text-gold-highlight shrink-0">{item.price}</span>
                                </div>
                                <p className="text-sm text-white/50 leading-relaxed mb-6">{item.description}</p>
                                <div className="mt-auto flex items-center justify-between pt-4 border-t border-white/5">
                                    <span className="text-[10px] uppercase tracking-widest text-white/30 font-bold">{item.category}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-20">
                    <p className="text-white/50 text-lg">No dishes found matching your criteria.</p>
                    <button
                        onClick={() => { setSearchQuery(''); setVegOnly(false); setActiveCategory('All'); }}
                        className="mt-4 text-primary hover:underline"
                    >
                        Clear Filters
                    </button>
                </div>
            )}

            <div className="mt-20 bg-[#1A1A1A] border border-white/5 rounded-[40px] p-12 text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/5 pointer-events-none"></div>
                <h3 className="text-3xl font-extrabold font-display mb-4">Plan Your Visit</h3>
                <p className="text-white/60 mb-8 max-w-xl mx-auto">Found your favorites? Book your table now and experience the authentic flavors of Delhi. We are open 24/7.</p>
                <Link to="/reservations" className="inline-block bg-primary hover:bg-opacity-90 transition-all text-white px-12 py-4 rounded-full font-bold uppercase tracking-widest shadow-xl shadow-primary/20">
                    Book a Table
                </Link>
            </div>
        </div>
    );
}
