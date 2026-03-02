import { siteData } from '../data';
import { Link } from 'react-router-dom';

export default function Home() {
    return (
        <>
            <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        alt="Sizzling Fire and Steam"
                        className="w-full h-full object-cover brightness-75 contrast-125"
                        src={siteData.images.hero}
                    />
                    <div className="absolute inset-0 hero-vignette"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-shack via-transparent to-transparent"></div>
                </div>
                <div className="relative z-10 text-center px-6 max-w-6xl mx-auto pt-20">
                    <div className="inline-flex items-center gap-3 mb-8 bg-black/40 backdrop-blur-md px-6 py-2 rounded-full border border-white/10">
                        <span className="flex text-gold-highlight">
                            <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                            <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                            <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                            <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                            <span className="material-symbols-outlined text-sm">star_half</span>
                        </span>
                        <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-white/80">4.6 Rated Experience • 662 Reviews</span>
                    </div>
                    <h1 className="font-serif text-6xl md:text-9xl text-white font-black leading-[0.9] mb-8 tracking-tighter text-glow">
                        Delhi’s Finest,<br />
                        <span className="text-primary block mt-2 italic">Open All Night</span>
                    </h1>
                    <p className="text-white/80 text-xl md:text-2xl font-medium max-w-3xl mx-auto mb-12 leading-relaxed">
                        {siteData.restaurantDetails.description}
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <Link
                            to="/reservations"
                            className="w-full sm:w-auto px-12 py-6 bg-primary text-white font-black rounded-sm shadow-2xl hover:bg-[#D43D0D] transition-all uppercase tracking-widest text-sm text-center"
                        >
                            Book A Table
                        </Link>
                        <Link
                            to="/menu"
                            className="w-full sm:w-auto px-12 py-6 bg-transparent border-2 border-white/20 text-white font-black rounded-sm hover:border-primary hover:text-primary transition-all uppercase tracking-widest text-sm backdrop-blur-sm text-center"
                        >
                            Explore Menu
                        </Link>
                    </div>
                </div>
                <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
                    <span className="text-[10px] uppercase tracking-[0.5em] font-black text-primary">Scorching Since {siteData.restaurantDetails.established}</span>
                    <div className="w-px h-20 bg-gradient-to-b from-primary via-primary/50 to-transparent"></div>
                </div>
            </section>

            <section className="py-20 bg-dark-shack border-y border-white/5">
                <div className="max-w-7xl mx-auto px-6 lg:px-20 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <div>
                        <span className="font-brush text-4xl text-primary block mb-4">Our Story</span>
                        <h2 className="font-serif text-4xl md:text-5xl font-bold mb-8 leading-tight">The Heritage of the Sizzle</h2>
                        <p className="text-white/60 text-lg leading-relaxed mb-8">
                            {siteData.restaurantDetails.chefDescription}
                        </p>
                        <div className="flex items-center gap-6">
                            <img alt="Chef Sushmit Signature" className="h-16 opacity-70 grayscale brightness-200" src={siteData.images.signatureChef} />
                            <div className="w-px h-10 bg-white/10"></div>
                            <div>
                                <p className="text-xs uppercase tracking-widest font-bold text-white/40">{siteData.restaurantDetails.chefTitle}</p>
                                <p className="font-brush text-2xl">{siteData.restaurantDetails.chef}</p>
                            </div>
                        </div>
                    </div>
                    <div className="relative group">
                        <div className="absolute -inset-4 bg-primary/10 rounded-2xl blur-3xl opacity-50 group-hover:opacity-100 transition-opacity"></div>
                        <div className="relative aspect-video rounded-xl overflow-hidden border border-white/10 shadow-2xl">
                            <img alt="Chef Daniels at work" className="w-full h-full object-cover" src={siteData.images.chefAtWork} />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-8">
                                <div className="flex items-center gap-4">
                                    <div className="bg-primary p-4 rounded-full">
                                        <span className="material-symbols-outlined text-3xl">play_arrow</span>
                                    </div>
                                    <span className="font-bold tracking-widest uppercase text-sm">Watch the Craft</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-32 bg-dark-shack">
                <div className="max-w-7xl mx-auto px-6 lg:px-20">
                    <div className="text-center mb-20">
                        <span className="text-primary font-black text-xs tracking-[0.4em] uppercase mb-4 block">The Essentials</span>
                        <h2 className="font-serif text-5xl md:text-6xl font-bold">Sizzling Signatures</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {siteData.signatures.map((item) => (
                            <div key={item.id} className="group">
                                <div className="relative aspect-[4/5] overflow-hidden rounded-sm mb-8 border border-white/5">
                                    <img alt={item.name} className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" src={item.image} />
                                    <div className="absolute inset-0 bg-gradient-to-t from-dark-shack/90 via-transparent to-transparent"></div>
                                    <div className={`absolute top-4 right-4 text-[10px] font-black px-4 py-1.5 uppercase tracking-widest shadow-lg ${item.tagColor}`}>
                                        {item.tag}
                                    </div>
                                </div>
                                <div className="flex justify-between items-end">
                                    <div>
                                        <h3 className="text-2xl font-bold mb-1 group-hover:text-primary transition-colors">{item.name}</h3>
                                        <p className="text-white/40 text-sm italic">{item.description}</p>
                                    </div>
                                    <span className="text-gold-highlight font-black text-xl">{item.price}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-20 text-center">
                        <Link to="/menu" className="inline-block px-12 py-5 bg-primary hover:bg-[#D43D0D] text-white font-bold tracking-widest uppercase text-xs transition-all shadow-xl shadow-primary/20">
                            View Full Midnight Menu
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}
