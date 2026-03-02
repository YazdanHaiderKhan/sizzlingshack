import { siteData } from '../data';

export default function About() {
    return (
        <div className="pt-24 min-h-screen pb-32">
            <section className="relative pt-12 pb-32 px-6 lg:px-20 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
                    <div className="lg:col-span-6 space-y-10">
                        <div className="space-y-4">
                            <span className="text-primary font-bold uppercase tracking-[0.4em] text-[10px] block">A Legacy of Excellence</span>
                            <h1 className="text-6xl md:text-8xl font-serif leading-[1.1] font-bold italic">The Sizzling Shack <span className="block not-italic text-white">Story</span></h1>
                        </div>
                        <p className="text-white/60 text-xl leading-relaxed font-light max-w-xl">
                            Born in the heart of New Delhi at the prestigious Park Inn, Sizzling Shack was envisioned as a sanctuary where the clock never stops. We redefined the premium casual landscape by marrying 24/7 accessibility with uncompromising culinary artistry.
                        </p>
                        <div className="flex items-center gap-6 pt-4">
                            <div className="h-px w-20 bg-primary/40"></div>
                            <span className="text-xs uppercase tracking-widest font-bold text-primary">Est. {siteData.restaurantDetails.established} • South Delhi</span>
                        </div>
                    </div>
                    <div className="lg:col-span-6 relative">
                        <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
                        <div
                            className="aspect-[4/5] w-full rounded-2xl overflow-hidden shadow-2xl relative z-10"
                            style={{
                                backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuCEtYrOx9NYCYMRCcPzdAi0Ic6rwZ6HpdTCologEoIq68F3gUhVhwk6zKXIOGFdIjhEaKZ2bGmr3gbMKig4pdjSS_VN1cNBp4E7R2n9hG6k4qW0K6ybTB2-mAXkpWJW2-g4rhjVhvRHLGe2qsz23o3P91Cs9jNKwhuxLJQww29VwhWsFXDWhztWcs3vACoMaIbkHui4gC7CYb4DIPv0SWgUV1s9KsL96Cy7vZ_DYexzt3-feusttB9etyGK4u7QJovjgZ12Uo0ipeIy")`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center'
                            }}
                        >
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/90 via-transparent to-transparent"></div>
                            <div className="absolute bottom-10 left-10 flex items-center gap-5">
                                <div className="p-4 bg-primary/20 backdrop-blur-xl rounded-xl border border-white/10">
                                    <span className="material-symbols-outlined text-primary text-3xl">schedule</span>
                                </div>
                                <div>
                                    <p className="text-white font-bold text-lg">Always Open</p>
                                    <p className="text-white/70 text-xs uppercase tracking-widest">24 Hours • 7 Days a Week</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-[#121212] py-32 px-6 lg:px-20 border-y border-white/5">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                    <div className="relative group">
                        <div className="absolute inset-0 border border-primary/30 translate-x-8 translate-y-8 rounded-2xl transition-transform duration-700"></div>
                        <div
                            className="aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl relative z-10"
                            style={{
                                backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuBIxUTxKKKp1J18J71YgQWF-jV5pP5BmdLHmDYlCyYmvEFmueDY5VAVIcI9T7Ls5WL5lUWP4ZCdKrX7sT-p5agYuEL34J7F5NvqKYVhw2fHZYDr-ghzSQMCupiakh-661GqBaAZ4HfPPyTNU0bTa6vj58v4E6hlDK5GOJ0HJqF-vBk_eqdHXqcjoq5Z6_CWt4YtqcTrfx1HGN7z9wnGpBnQJnqITZFWQec4zXGO5n28C_9ObKuiHiY2LNuPmKRQWWu01TDuRgU1KDPz")`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center'
                            }}
                        >
                            <div className="absolute inset-0 bg-gradient-to-tr from-[#0A0A0A]/60 to-transparent"></div>
                        </div>
                    </div>
                    <div className="space-y-10">
                        <div className="space-y-3">
                            <span className="text-primary font-bold uppercase tracking-[0.3em] text-xs">The Culinary Mastermind</span>
                            <h2 className="text-6xl font-serif font-bold italic text-white leading-tight">Chef {siteData.restaurantDetails.chef}</h2>
                        </div>
                        <div className="relative pl-10 border-l-4 border-primary">
                            <p className="text-2xl font-serif italic leading-relaxed text-white/90">
                                "Gastronomy is the only art form that engages all five senses at once. At Sizzling Shack, we don't just serve meals; we curate memories that linger long after the last bite."
                            </p>
                        </div>
                        <div className="text-white/60 leading-relaxed font-light space-y-6 text-base">
                            <p>With a career spanning two decades in the world's most demanding kitchens, Chef {siteData.restaurantDetails.chef} brings an unparalleled level of precision to New Delhi. His philosophy is rooted in the "Golden Hour" of cooking—the moment where raw ingredients meet fire to create something transcendent.</p>
                            <p>Specializing in modern Indian fusion, Daniels has crafted a menu that honors traditional soul food while embracing global innovation, making Sizzling Shack a landmark for gourmands who seek excellence at any hour of the night.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
