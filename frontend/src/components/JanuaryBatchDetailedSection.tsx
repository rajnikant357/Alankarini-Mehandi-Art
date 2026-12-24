import { 
  Calendar, 
  Users, 
  Award, 
  Sparkles, 
  Phone, 
  CheckCircle2, 
  Package, 
  Palette, 
  MapPin, 
  HeartHandshake, 
  Flame,
  Clock
} from 'lucide-react';
import { ProfileInfo } from '../types';
import { WhatsAppIcon } from './WhatsAppIcon';

interface JanuaryBatchDetailedSectionProps {
  profile: ProfileInfo;
}

export function JanuaryBatchDetailedSection({ profile }: JanuaryBatchDetailedSectionProps) {
  const cleanPhone = profile.phone.replace(/[^0-9+]/g, '');
  const cleanWhatsapp = profile.whatsapp.replace(/[^0-9+]/g, '');

  const whatsappMessage = encodeURIComponent(
    'Hello Sandhya, I saw the January Batch Full Bridal Mehendi Course (45 Days Offline, starting 25 January at 12 PM) on your Classes page. I want to Book My Seat at the offer price of ₹5,000 (Actual Fees ₹9,000). Please confirm seat availability and enrollment steps.'
  );

  const syllabusHighlightsLeft = [
    'Basic Element',
    'Mixology',
    'Flower & Lotus',
    'Basic Border',
    'Advance Border',
    'Basic Check',
    'Advance Checks',
    'Parrot & Swan',
    'Peacock Variations'
  ];

  const syllabusHighlightsRight = [
    'Startup Design',
    'Wedding Symbols',
    'Hand Design – Full',
    'All Face Proportion',
    'Side Face Bride Groom',
    '3/4 Face Bride Groom',
    'Ganesh ji',
    'Baby Shower Figure',
    'Real Hand Demo Bridal'
  ];

  const freeHennaKitItems = [
    'Henna Powder – 100g',
    'Henna Oil – 50ml',
    'Transparent Sheet – 50',
    'Pin – 0.29mm',
    'Piping Bag – 5',
    'Tape – 1',
    'Stocking – 1',
    'Rubber Band'
  ];

  const whyJoinPoints = [
    { title: 'Offline Studio Training', desc: 'Hands-on in-person guidance at Nawabganj, Durgakund, Varanasi' },
    { title: 'Small Batch (20 Seats)', desc: 'Personal attention & direct hand corrections by founder Sandhya' },
    { title: 'Real Hand Bridal Demo', desc: 'Live practical demonstration for real wedding client work' },
    { title: 'FREE Henna Kit Included', desc: 'Complete starter supplies provided at zero extra cost' },
    { title: 'Certificate Provided', desc: 'Official signed Certificate of Appreciation upon completion' },
    { title: '45 Days Full Syllabus', desc: 'From basic elements to bridal portraits, Ganesh ji & baby shower figures' }
  ];

  return (
    <section id="january-batch" className="mb-16 scroll-mt-24 select-none">
      <div className="bg-gradient-to-br from-[#2a0407] via-[#4d0c10] to-[#2a0407] text-[#faf3df] rounded-3xl p-6 sm:p-8 lg:p-12 border-2 border-[#c5a059]/60 shadow-2xl relative overflow-hidden">
        
        {/* Ambient Gold Glows */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#c5a059]/15 rounded-full filter blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-red-600/10 rounded-full filter blur-3xl pointer-events-none"></div>

        {/* Top Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-10 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#c5a059]/25 text-[#faf3df] text-xs font-bold tracking-widest uppercase mb-3 border border-[#c5a059]/40 font-sans">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            <Sparkles size={14} className="text-[#c5a059]" />
            <span>Offline Class • January 2027 Batch Open</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-[#faf3df] leading-tight">
            Full Bridal Mehendi Course
          </h1>
          <p className="text-base sm:text-lg text-[#c5a059] font-serif font-semibold mt-1.5">
            45 Days Offline Program • Starts 25 January 2027 • Time: 12 PM
          </p>

          <p className="mt-3 text-xs sm:text-sm text-[#efe1b4] font-sans leading-relaxed max-w-2xl mx-auto">
            By <strong>Sandhya</strong> (Founder &amp; Trainer – Alankarini Mehendi Art). Master everything from basic elements, mixology, checks &amp; peacocks to full bridal hand designs, bride-groom face proportions, Ganesh ji, baby shower figures, and live real-hand bridal demos.
          </p>
        </div>

        {/* Main Grid: Poster Image (Left) + Details & Offer (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start relative z-10 mb-10">
          
          {/* Left Column: Full Poster 25 jan.png */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative max-w-md w-full rounded-2xl overflow-hidden shadow-2xl border-4 border-[#c5a059]/70 group bg-[#1f0305]">
              {/* Badge Overlays */}
              <div className="absolute top-3 left-3 z-20 flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-600/95 text-white text-[10px] font-bold uppercase tracking-wider shadow-md border border-white/40">
                <Flame size={12} className="text-amber-300" />
                <span>Starts 25 Jan 2027</span>
              </div>

              <div className="absolute top-3 right-3 z-20 flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-700/95 text-white text-[10px] font-bold uppercase tracking-wider shadow-md border border-white/40">
                <Users size={12} className="text-emerald-200" />
                <span>Only 20 Seats</span>
              </div>

              <img
                src="/25 jan.png"
                alt="Full Bridal Mehendi Course - January 25 Batch Announcement Poster by Alankarini Mehandi Art"
                width={1024}
                height={1365}
                loading="eager"
                decoding="async"
                className="w-full h-auto object-cover group-hover:scale-102 transition-transform duration-500"
              />
            </div>

            {/* Poster Caption */}
            <p className="mt-3 text-[11px] text-[#efe1b4] font-sans font-medium text-center">
              📸 Official January Batch Poster • 45 Days Offline Class, FREE Henna Kit &amp; Certificate
            </p>
          </div>

          {/* Right Column: Key Schedule, Fee Offer & Benefits */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            {/* Pricing Offer Banner */}
            <div className="bg-gradient-to-r from-white/10 to-white/5 border-2 border-[#c5a059]/50 rounded-2xl p-5 sm:p-6 shadow-lg backdrop-blur-xs">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#c5a059]">
                    🎁 Limited Batch Offer Price
                  </span>
                  <div className="flex flex-wrap items-baseline gap-3 mt-1">
                    <span className="text-3xl sm:text-4xl font-price font-extrabold text-white tracking-tight">
                      ₹5,000
                    </span>
                    <span className="text-sm sm:text-base text-gray-400 line-through font-price font-medium">
                      ₹9,000
                    </span>
                    <span className="bg-emerald-600 text-white text-xs font-price font-bold uppercase px-2.5 py-0.5 rounded-full border border-emerald-400">
                      Save ₹4,000 (44% OFF)
                    </span>
                  </div>
                  <p className="text-xs text-[#efe1b4] font-sans mt-1.5">
                    Includes 45-Day Offline Classes + FREE Henna Kit + Certificate of Appreciation
                  </p>
                </div>

                <div className="text-left sm:text-right shrink-0">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 bg-amber-950/60 border border-amber-500/40 px-3 py-1.5 rounded-xl">
                    <Users size={14} className="text-amber-400" />
                    <span>Seats Limited to 20 Only</span>
                  </span>
                </div>
              </div>
            </div>

            {/* 3 Schedule Highlight Boxes (Matching Poster) */}
            <div className="grid grid-cols-3 gap-2.5 sm:gap-3 text-center">
              <div className="p-3 sm:p-4 rounded-xl bg-white/10 border border-[#c5a059]/35">
                <Calendar size={18} className="text-[#c5a059] mx-auto mb-1" />
                <span className="text-[10px] text-[#efe1b4] uppercase tracking-wider block">Starting Date</span>
                <span className="block font-serif font-bold text-xs sm:text-base text-[#faf3df]">25 January</span>
              </div>
              <div className="p-3 sm:p-4 rounded-xl bg-white/10 border border-[#c5a059]/35">
                <Clock size={18} className="text-[#c5a059] mx-auto mb-1" />
                <span className="text-[10px] text-[#efe1b4] uppercase tracking-wider block">Time</span>
                <span className="block font-serif font-bold text-xs sm:text-base text-[#faf3df]">12 PM</span>
              </div>
              <div className="p-3 sm:p-4 rounded-xl bg-white/10 border border-[#c5a059]/35">
                <Award size={18} className="text-[#c5a059] mx-auto mb-1" />
                <span className="text-[10px] text-[#efe1b4] uppercase tracking-wider block">Duration</span>
                <span className="block font-serif font-bold text-xs sm:text-base text-[#faf3df]">45 Days</span>
              </div>
            </div>

            {/* Syllabus Highlights Quick Box (Directly Matching Poster) */}
            <div className="bg-white/5 border border-[#c5a059]/30 rounded-2xl p-5 backdrop-blur-xs">
              <div className="flex items-center gap-2.5 mb-3">
                <div className="p-2 bg-[#c5a059]/25 text-[#c5a059] rounded-xl border border-[#c5a059]/40">
                  <Palette size={18} />
                </div>
                <h2 className="font-serif font-bold text-lg text-[#faf3df]">
                  Syllabus Highlights (18 Core Topics)
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs sm:text-sm text-[#efe1b4] font-sans">
                <ul className="space-y-1.5">
                  {syllabusHighlightsLeft.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 size={14} className="text-[#c5a059] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <ul className="space-y-1.5">
                  {syllabusHighlightsRight.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 size={14} className="text-[#c5a059] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* CTA Buttons Row */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <a
                href={`https://wa.me/${cleanWhatsapp}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="animate-badge-blink flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-red-600 via-rose-600 to-amber-500 hover:from-red-500 hover:to-amber-400 text-white font-sans text-xs sm:text-sm font-black uppercase tracking-wider shadow-xl transition-all duration-300 hover:scale-102 active:scale-98 border-2 border-white/80 cursor-pointer"
              >
                <span className="w-2 h-2 rounded-full bg-white animate-ping"></span>
                <WhatsAppIcon size={18} />
                <span>Register Now (<span className="font-price font-extrabold">₹5,000</span> Only)</span>
              </a>

              <a
                href={`tel:${cleanPhone}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-[#faf3df] border border-[#c5a059]/50 font-sans text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors shrink-0 cursor-pointer"
                title="Call Sandhya"
              >
                <Phone size={15} className="text-[#c5a059]" />
                <span>Call Helpline</span>
              </a>
            </div>

          </div>
        </div>

        {/* Bottom 2-Cards Grid: FREE Henna Kit & Why Join / Certificate */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
          
          {/* Card 1: FREE Henna Kit */}
          <div className="bg-white/5 border border-[#c5a059]/30 rounded-2xl p-5 sm:p-6 backdrop-blur-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 bg-[#c5a059]/25 text-[#c5a059] rounded-xl border border-[#c5a059]/40">
                    <Package size={18} />
                  </div>
                  <h3 className="font-serif font-bold text-lg text-[#faf3df]">
                    FREE Henna Kit Included
                  </h3>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-600/90 text-white border border-emerald-400/60">
                  100% Free
                </span>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-[#efe1b4] font-sans">
                {freeHennaKitItems.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 size={15} className="text-emerald-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 pt-3 border-t border-white/10 flex items-center gap-2.5 text-xs text-amber-200 font-semibold">
              <Award size={16} className="text-[#c5a059] shrink-0" />
              <span>Certificate Will Also Be Provided (Signed Certificate of Appreciation)</span>
            </div>
          </div>

          {/* Card 2: Why Join? */}
          <div className="bg-white/5 border border-[#c5a059]/30 rounded-2xl p-5 sm:p-6 backdrop-blur-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <div className="p-2 bg-[#c5a059]/25 text-[#c5a059] rounded-xl border border-[#c5a059]/40">
                  <HeartHandshake size={18} />
                </div>
                <h3 className="font-serif font-bold text-lg text-[#faf3df]">
                  Why Join Alankarini Academy?
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#efe1b4] font-sans">
                {whyJoinPoints.map((item, idx) => (
                  <div key={idx} className="p-2 rounded-lg bg-black/20 border border-white/5">
                    <span className="font-bold text-[#faf3df] block">{item.title}</span>
                    <span className="text-[11px] text-gray-300 leading-snug">{item.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Address and Contact Footer Card */}
        <div className="mt-8 pt-6 border-t border-[#c5a059]/30 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-10 text-xs font-sans">
          <div className="flex items-center gap-2.5 text-center sm:text-left">
            <MapPin size={18} className="text-[#c5a059] shrink-0" />
            <div>
              <span className="font-bold text-[#faf3df] block">Offline Class Location:</span>
              <span className="text-[#efe1b4] text-[11px]">
                Nawabganj, Durgakund, Varanasi, Uttar Pradesh 221005
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="text-gray-300">Register Now:</span>
            <a 
              href={`tel:${cleanPhone}`} 
              className="font-bold text-[#faf3df] hover:text-[#c5a059] underline text-sm"
            >
              +91 9336814631
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
