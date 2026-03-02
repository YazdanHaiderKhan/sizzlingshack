import { useState } from 'react';
import { siteData } from '../data';

export default function Reservations() {
    const [formStatus, setFormStatus] = useState(null); // 'idle', 'submitting', 'success', 'error'

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFormStatus('submitting');

        // Web3Forms API implementation
        const formData = new FormData(e.target);

        // Add the access key specified in data/index.json
        formData.append("access_key", siteData.forms.web3FormsKey);
        // Subject for the email
        formData.append("subject", "New Table Reservation at Sizzling Shack");
        formData.append("from_name", "Sizzling Shack Bot");

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });

            const result = await response.json();

            if (result.success) {
                setFormStatus('success');
                e.target.reset(); // Reset the form after successful submission
            } else {
                setFormStatus('error');
            }
        } catch (error) {
            setFormStatus('error');
        }
    };

    return (
        <div className="pt-24 min-h-screen">
            <main className="max-w-[1200px] mx-auto px-4 py-12">
                <div className="flex justify-center mb-12">
                    <div className="inline-flex items-center gap-3 bg-primary/10 border border-primary/20 px-6 py-3 rounded-full shadow-lg shadow-primary/5">
                        <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
                        </span>
                        <span className="text-primary font-extrabold text-sm uppercase tracking-[0.2em]">24-Hour Availability</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                    <div className="lg:col-span-7">
                        <div className="bg-[#140f0a] p-10 rounded-2xl border border-white/5 shadow-2xl h-full">
                            <div className="mb-10">
                                <h2 className="text-4xl font-black mb-2 tracking-tight">Table Reservation</h2>
                                <p className="text-slate-400">Fill in your details for an instant booking confirmation.</p>
                            </div>

                            {formStatus === 'success' && (
                                <div className="mb-6 p-4 rounded-xl bg-green-500/20 text-green-400 border border-green-500/30 flex items-center gap-3">
                                    <span className="material-symbols-outlined">check_circle</span>
                                    <div>
                                        <strong className="block font-bold">Reservation Received!</strong>
                                        <span className="text-sm">We've sent a confirmation to your contact details.</span>
                                    </div>
                                </div>
                            )}

                            {formStatus === 'error' && (
                                <div className="mb-6 p-4 rounded-xl bg-red-500/20 text-red-400 border border-red-500/30 flex items-center gap-3">
                                    <span className="material-symbols-outlined">error</span>
                                    <div>
                                        <strong className="block font-bold">Submission Failed</strong>
                                        <span className="text-sm">There was a problem sending your reservation. Please verify your Web3Forms API key or try again later.</span>
                                    </div>
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} />

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Full Name</label>
                                        <input
                                            name="name"
                                            required
                                            className="w-full h-14 px-4 rounded-xl border-white/10 bg-white/5 focus:ring-primary focus:border-primary text-slate-100 placeholder:text-slate-600 transition-all outline-none"
                                            placeholder="John Doe"
                                            type="text"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Phone Number</label>
                                        <input
                                            name="phone"
                                            required
                                            className="w-full h-14 px-4 rounded-xl border-white/10 bg-white/5 focus:ring-primary focus:border-primary text-slate-100 placeholder:text-slate-600 transition-all outline-none"
                                            placeholder="+91 98XXX XXXXX"
                                            type="tel"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Date</label>
                                        <input
                                            name="date"
                                            required
                                            className="w-full h-14 px-4 rounded-xl border-white/10 bg-white/5 focus:ring-primary focus:border-primary text-slate-100 [color-scheme:dark] transition-all outline-none"
                                            type="date"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Time</label>
                                        <input
                                            name="time"
                                            required
                                            className="w-full h-14 px-4 rounded-xl border-white/10 bg-white/5 focus:ring-primary focus:border-primary text-slate-100 [color-scheme:dark] transition-all outline-none"
                                            type="time"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Party Size</label>
                                        <select
                                            name="partySize"
                                            className="w-full h-14 px-4 rounded-xl border-white/10 bg-white/5 focus:ring-primary focus:border-primary text-slate-100 transition-all outline-none"
                                            defaultValue="2 People"
                                        >
                                            <option value="1 Person">1 Person</option>
                                            <option value="2 People">2 People</option>
                                            <option value="4 People">4 People</option>
                                            <option value="6 People">6 People</option>
                                            <option value="Large Group (8+)">Large Group (8+)</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Special Requests (Optional)</label>
                                    <textarea
                                        name="message"
                                        className="w-full h-24 p-4 rounded-xl border-white/10 bg-white/5 focus:ring-primary focus:border-primary text-slate-100 placeholder:text-slate-600 transition-all outline-none resize-none"
                                        placeholder="Any dietary requirements or special occasions?"
                                    ></textarea>
                                </div>

                                <button
                                    disabled={formStatus === 'submitting'}
                                    className="w-full bg-[#E84E1B] hover:bg-[#d14418] disabled:opacity-50 text-white h-16 rounded-xl font-black text-lg transition-all transform active:scale-[0.98] shadow-lg shadow-primary/20 flex items-center justify-center gap-3"
                                    type="submit"
                                >
                                    {formStatus === 'submitting' ? 'Processing...' : 'Confirm Booking'}
                                    {formStatus !== 'submitting' && <span className="material-symbols-outlined">chevron_right</span>}
                                </button>
                            </form>
                        </div>
                    </div>

                    <div className="lg:col-span-5 flex flex-col gap-8">
                        <a href={`https://wa.me/${siteData.restaurantDetails.phone.replace(/[^0-9]/g, '')}?text=I'd like to book a table at Sizzling Shack.`} target="_blank" rel="noopener noreferrer" className="group relative flex flex-col items-center justify-center text-center p-12 rounded-2xl bg-[#25D366] hover:bg-[#20bd5c] transition-all shadow-xl shadow-[#25D366]/20 overflow-hidden min-h-[300px]">
                            <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            <div className="relative z-10 flex flex-col items-center">
                                <svg className="size-24 fill-white mb-6" viewBox="0 0 24 24">
                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"></path>
                                </svg>
                                <h4 className="text-3xl font-black text-white leading-tight">Book via WhatsApp</h4>
                                <p className="mt-2 text-white/90 font-bold tracking-wide">Quick Confirmation • 24/7 Service</p>
                            </div>
                            <div className="absolute right-full mr-4 bg-white text-slate-900 px-4 py-2 rounded-xl text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl">
                                Need help? WhatsApp us!
                            </div>
                        </a>

                        <div className="bg-[#140f0a] rounded-2xl overflow-hidden border border-white/5 shadow-2xl flex-1">
                            <div className="h-full min-h-[250px] w-full bg-slate-800 relative group overflow-hidden">
                                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBuejE8sJ0VouxeR6EpoiE5ukgwi16KlxzVbvdbKDelazDrHrqxb_sJc7WUZ4puHEO7hDeNO6-w0D4hRh1oYHMhWw7go2ijDD00L4GdYPF7apI_9s9vvpAxqX0BYJ38ykXKiAhHngBXPCO4S1moLplF5xd0K98fUMxLx-pATl-2jRa1jV_BFRDZ_zRH_QRn9lqmrQGo2iVtZ0YQvfVtXCq2a3tV8Ptt6wJvc-gIJ9mZ8sjI6jxD6F0zz7jE3_Ql6fqsLIWX44xZMYW5')", filter: 'grayscale(1) invert(0.9) contrast(1.2)' }}></div>
                                <div className="absolute inset-0 bg-[#0a0705]/30"></div>
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                                    <div className="relative flex items-center justify-center">
                                        <span className="animate-ping absolute inline-flex h-12 w-12 rounded-full bg-primary opacity-40"></span>
                                        <div className="bg-primary text-white p-3 rounded-full shadow-2xl ring-4 ring-[#0a0705]">
                                            <span className="material-symbols-outlined text-3xl">location_on</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="p-6 rounded-xl bg-[#140f0a] border border-white/5 flex items-center gap-4">
                        <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                            <span className="material-symbols-outlined">call</span>
                        </div>
                        <div>
                            <h4 className="text-sm font-bold text-slate-500 uppercase tracking-widest">Direct Line</h4>
                            <p className="text-lg font-black">{siteData.restaurantDetails.phone}</p>
                        </div>
                    </div>
                    <div className="p-6 rounded-xl bg-[#140f0a] border border-white/5 flex items-center gap-4">
                        <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                            <span className="material-symbols-outlined">mail</span>
                        </div>
                        <div>
                            <h4 className="text-sm font-bold text-slate-500 uppercase tracking-widest">Email Support</h4>
                            <p className="text-lg font-black">{siteData.restaurantDetails.email}</p>
                        </div>
                    </div>
                    <div className="p-6 rounded-xl bg-[#140f0a] border border-white/5 flex items-center gap-4">
                        <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                            <span className="material-symbols-outlined">verified</span>
                        </div>
                        <div>
                            <h4 className="text-sm font-bold text-slate-500 uppercase tracking-widest">Guarantee</h4>
                            <p className="text-lg font-black">Instant Confirmation</p>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
