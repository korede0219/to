import { useState } from 'react';
import { Mail, Phone, MapPin, Award, CheckCircle, Heart, Star, Send } from 'lucide-react';
import { motion } from 'framer-motion';

export default function About() {
  // Contact Form States
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [senderMessage, setSenderMessage] = useState('');
  const [isFormSubmitted, setIsFormSubmitted] = useState(false);

  const handleSubmitContact = (e) => {
    e.preventDefault();
    if (senderName.trim() && senderEmail.trim() && senderMessage.trim()) {
      setIsFormSubmitted(true);
      setSenderName('');
      setSenderEmail('');
      setSenderMessage('');
      setTimeout(() => setIsFormSubmitted(false), 5000);
    }
  };

  const services = [
    {
      title: "Luxury Buyer Representation",
      desc: "Tailored searches and exclusive access to off-market premium duplexes and penthouses in Lekki Phase 1 and Old Ikoyi."
    },
    {
      title: "Diaspora Acquisition Liaison",
      desc: "End-to-end purchasing security for clients residing abroad, offering secure video inspections, legal vetting, and escrow options."
    },
    {
      title: "Commercial Real Estate Vetting",
      desc: "Helping companies align head office placement in Victoria Island or industrial warehousing hubs on the Mainland."
    },
    {
      title: "Property Valuation & Listing",
      desc: "Utilizing deep neighborhood intelligence to price, stage, and market properties across active digital networks."
    }
  ];

  const agentReviews = [
    {
      name: "Dr. Okey Bakassi",
      rating: 5,
      date: "May 2026",
      comment: "Damilola coker is simply the best. She listened to our exact needs and negotiated a fantastic deal on our Surulere apartment block. Absolute integrity throughout."
    },
    {
      name: "Yetunde Arogundade",
      rating: 5,
      date: "April 2026",
      comment: "Being in the UK, buying property in Lagos is usually stressful. Damilola took care of everything from title search to key handover. Highly recommend her diaspora packages!"
    },
    {
      name: "Emeka & Linda Ndu",
      rating: 5,
      date: "February 2026",
      comment: "A consummate professional! The team at Eko Haven went above and beyond to verify the title before we committed. We are now happily living in our dream home."
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Agent Profile Card Banner */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 items-center">
          {/* Agent Photo */}
          <div className="lg:col-span-5 relative aspect-square max-w-md mx-auto lg:max-w-none w-full rounded-2xl overflow-hidden shadow-lg border border-slate-100 group">
            <img
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80"
              alt="Damilola Coker"
              className="w-full h-full object-cover"
            />
            {/* Overlay gold border */}
            <div className="absolute inset-0 border-4 border-amber-500/10 rounded-2xl pointer-events-none group-hover:border-amber-500/30 transition-colors" />
          </div>

          {/* Agent Bio info */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-amber-500 font-bold uppercase tracking-wider text-xs flex items-center gap-1.5">
                <Award className="h-4.5 w-4.5" /> Founder & Lead consultant
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-2">Damilola Coker</h1>
              <p className="text-slate-400 text-xs font-semibold mt-1">Lead Real Estate Advisor, Eko Haven Properties</p>
            </div>

            <p className="text-slate-600 text-sm leading-relaxed font-light">
              With over 8 years of transaction experience in Lagos' luxury real estate sector, Damilola has established herself as a trusted advocate for both local families and international investors. She specializes in secure acquisition processes, making sure that every client's investment has clear title documentation.
            </p>

            <p className="text-slate-600 text-sm leading-relaxed font-light">
              Known for her detailed neighborhood intelligence and client-first ethics, she leads a team of agents dedicated to bringing transparency to the Lagos property market.
            </p>

            {/* Core Stats */}
            <div className="grid grid-cols-2 gap-4 py-4 px-6 bg-white border border-slate-100 rounded-2xl shadow-sm text-center max-w-sm">
              <div>
                <p className="text-2xl font-black text-slate-900">120+</p>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">Homes Sold</p>
              </div>
              <div className="border-l border-slate-100">
                <p className="text-2xl font-black text-slate-900">50+</p>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">Happy Clients</p>
              </div>
            </div>

            {/* Social details list */}
            <div className="space-y-3 pt-2 text-xs font-medium text-slate-700">
              <div className="flex items-center space-x-3">
                <Phone className="h-4.5 w-4.5 text-amber-500 shrink-0" />
                <a href="tel:+2348031234567" className="hover:text-amber-500 transition-colors">+234 (0) 803 123 4567</a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4.5 w-4.5 text-amber-500 shrink-0" />
                <a href="mailto:damilola@ekohaven.com" className="hover:text-amber-500 transition-colors">damilola@ekohaven.com</a>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-4.5 w-4.5 text-amber-500 shrink-0" />
                <span>12B Admiralty Way, Lekki Phase 1, Lagos</span>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-12 border-t border-slate-200">
          <h2 className="text-2xl font-extrabold text-slate-950 tracking-tight text-center mb-10">Bespoke Real Estate Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((srv, idx) => (
              <div key={idx} className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm flex items-start space-x-4">
                <div className="bg-amber-500/10 p-2.5 rounded-xl text-amber-500 shrink-0">
                  <CheckCircle className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 mb-1.5">{srv.title}</h3>
                  <p className="text-slate-500 text-xs leading-relaxed font-light">{srv.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Testimonials section */}
        <section className="py-12 border-t border-slate-200">
          <h2 className="text-2xl font-extrabold text-slate-950 tracking-tight text-center mb-10">Client Feedback</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {agentReviews.map((rev, idx) => (
              <div key={idx} className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center space-x-1 text-amber-400 mb-3.5">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current shrink-0" />
                    ))}
                  </div>
                  <p className="text-slate-600 text-xs italic leading-relaxed mb-4">
                    "{rev.comment}"
                  </p>
                </div>
                <div className="flex justify-between items-center pt-3 border-t border-slate-50 text-[10px] text-slate-400 font-semibold uppercase">
                  <span className="text-slate-800">{rev.name}</span>
                  <span>{rev.date}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Form Section */}
        <section className="py-12 border-t border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-4">
            <h2 className="text-2xl font-extrabold text-slate-950 tracking-tight">Get in touch</h2>
            <p className="text-slate-500 text-xs leading-relaxed font-light">
              Have questions about listing ownership, diaspora checks, or scheduling offline viewings? Send a message directly to Damilola Coker.
            </p>
            <div className="bg-slate-950 text-white rounded-2xl p-6 space-y-4 border border-slate-900 shadow-lg">
              <h4 className="text-sm font-bold text-amber-500 flex items-center gap-1.5">
                <Heart className="h-4 w-4" /> Eko Haven Promise
              </h4>
              <p className="text-[11px] text-slate-400 leading-relaxed font-light">
                We respect your confidentiality. All emails and listings consultation details are securely encrypted and never shared.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8 bg-white border border-slate-100 rounded-2xl p-8 shadow-sm">
            <h3 className="text-base font-bold text-slate-950 mb-6">Send Message</h3>
            
            {isFormSubmitted && (
              <div className="bg-emerald-50 border border-emerald-100 text-emerald-700 px-4 py-3 rounded-xl text-xs font-semibold mb-6 flex items-center space-x-2 animate-in fade-in duration-300">
                <CheckCircle className="h-5 w-5 shrink-0" />
                <span>Message Sent Successfully! Damilola Coker will contact you via email shortly.</span>
              </div>
            )}

            <form onSubmit={handleSubmitContact} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="agent-name" className="block text-[10px] uppercase font-bold text-slate-400 mb-1.5">Full Name</label>
                  <input
                    id="agent-name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g. Ebube Nwachukwu"
                    className="w-full bg-slate-50 border border-slate-200 focus:border-amber-500 rounded-xl py-2.5 px-4 text-xs focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="agent-email" className="block text-[10px] uppercase font-bold text-slate-400 mb-1.5">Email Address</label>
                  <input
                    id="agent-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="e.g. visitor@gmail.com"
                    className="w-full bg-slate-50 border border-slate-200 focus:border-amber-500 rounded-xl py-2.5 px-4 text-xs focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="agent-msg" className="block text-[10px] uppercase font-bold text-slate-400 mb-1.5">Message / Inquiry</label>
                <textarea
                  id="agent-msg"
                  rows="5"
                  required
                  value={senderMessage}
                  onChange={(e) => setSenderMessage(e.target.value)}
                  placeholder="Tell us about the property types you are looking for, your budget, or any other questions..."
                  className="w-full bg-slate-50 border border-slate-200 focus:border-amber-500 rounded-xl py-2.5 px-4 text-xs focus:outline-none resize-none transition-colors"
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="bg-slate-950 hover:bg-amber-500 text-white hover:text-slate-950 font-bold px-6 py-3 rounded-xl text-xs transition-colors flex items-center space-x-2 shadow-md active:scale-95"
                >
                  <Send className="h-4.5 w-4.5 shrink-0" />
                  <span>Send Message</span>
                </button>
              </div>
            </form>
          </div>
        </section>

      </div>
    </div>
  );
}
