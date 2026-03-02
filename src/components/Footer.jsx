import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="bg-dark-shack border-t border-white/5 px-6 lg:px-20 py-24">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16">
                <div className="col-span-1 md:col-span-1">
                    <div className="flex items-center gap-3 text-primary mb-8">
                        <span className="material-symbols-outlined text-3xl font-bold">local_fire_department</span>
                        <h2 className="text-white text-xl font-extrabold tracking-tighter uppercase">Sizzling Shack</h2>
                    </div>
                    <p className="text-white/40 leading-relaxed text-sm mb-10">
                        Redefining the casual dining landscape of New Delhi since 2012. We never sleep, ensuring every midnight craving is met with fire and flavor.
                    </p>
                    <div className="flex gap-4">
                        <a href="#" className="w-12 h-12 border border-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors group">
                            <span className="material-symbols-outlined text-lg group-hover:text-white transition-colors">share</span>
                        </a>
                        <a href="#" className="w-12 h-12 border border-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors group">
                            <span className="material-symbols-outlined text-lg group-hover:text-white transition-colors">alternate_email</span>
                        </a>
                    </div>
                </div>

                <div>
                    <h4 className="text-white font-black uppercase tracking-[0.2em] text-[10px] mb-8">Reservations</h4>
                    <ul className="space-y-4 text-sm text-white/50">
                        <li><Link to="/reservations" className="hover:text-primary transition-colors">Book a Table</Link></li>
                        <li><Link to="/reservations" className="hover:text-primary transition-colors">Private Dining</Link></li>
                        <li><a href="#" className="hover:text-primary transition-colors">Corporate Bookings</a></li>
                        <li><a href="#" className="hover:text-primary transition-colors">Delivery Partners</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-white font-black uppercase tracking-[0.2em] text-[10px] mb-8">Visit Us</h4>
                    <ul className="space-y-4 text-sm text-white/50">
                        <li className="flex items-start gap-3">
                            <span className="material-symbols-outlined text-primary text-sm mt-1">location_on</span>
                            <span>M-Block Market, GK-2,<br />New Delhi, 110048</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <span className="material-symbols-outlined text-primary text-sm">phone_iphone</span>
                            <span>+91 98765 43210</span>
                        </li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-white font-black uppercase tracking-[0.2em] text-[10px] mb-8">Availability</h4>
                    <div className="bg-black/40 p-6 rounded border border-white/5">
                        <div className="flex justify-between items-center mb-4">
                            <span className="text-[10px] uppercase font-bold text-white/40 tracking-widest">Operational Status</span>
                            <span className="flex items-center gap-2">
                                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                                <span className="text-green-500 font-black text-xs uppercase tracking-tighter">Open Now</span>
                            </span>
                        </div>
                        <p className="text-2xl font-black text-white">24 / 7 / 365</p>
                        <p className="text-[9px] text-white/30 uppercase mt-2 tracking-widest leading-relaxed">The kitchen that never sleeps.</p>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto mt-24 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] text-white/30 uppercase tracking-[0.3em] font-bold">
                <span>© {new Date().getFullYear()} Sizzling Shack Delhi. All Rights Reserved.</span>
                <div className="flex gap-10">
                    <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
                    <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
                </div>
            </div>
        </footer>
    );
}
