import { 
  Users, 
  Award, 
  Sparkles, 
  Phone, 
  CheckCircle2, 
  BookOpen, 
  Package, 
  Palette, 
  MapPin, 
  HeartHandshake, 
  Flame,
  Star,
  Check,
  Clock,
  Crown,
  GraduationCap
} from 'lucide-react';
import { ProfileInfo } from '../types';
import { WhatsAppIcon } from './WhatsAppIcon';

interface BasicToAdvanceDetailedSectionProps {
  profile: ProfileInfo;
}

export function BasicToAdvanceDetailedSection({ profile }: BasicToAdvanceDetailedSectionProps) {
  const cleanPhone = profile.phone.replace(/[^0-9+]/g, '');
  const cleanWhatsapp = profile.whatsapp.replace(/[^0-9+]/g, '');

  const whatsappMessage = encodeURIComponent(
    'Hello Sandhya, I saw the 45-Day Basic to Advance Mehndi Course on your Classes page. I want to Book My Seat at the offer fee of ₹5,500 (Regular ₹10,000). Please confirm seat availability and enrollment steps.'
  );

  const modulesBreakdown = [
    {
      phase: 'Phase 1 • 15 Days',
      title: 'Basic Henna Foundation & Cone Craft',
      tag: 'From Basic to Bridal',
      desc: 'Master complete cone pressure control, organic paste blending, traditional motifs, and foundational strokes from zero.',
      topics: [
        'Cellophane cone rolling & fine tip cutting',
        '100% natural Rajasthani Sojat paste mixology',
        'Essential oil ratios & stain chemistry',
        'Basic lines, dots, spirals, swirls & humps',
        'Traditional flowers (lotus, rose), leaves & vines',
        'Mandala & circle symmetry, partition & Arabic belts',
        'Jaali / check work, negative space filling',
        'Peacock, elephant & paisley (keri) traditional motifs'
      ]
    },
    {
      phase: 'Phase 2 • 15 Days',
      title: 'Royal Bridal Artistry & Full Hand/Feet Layouts',
      tag: 'From Basic to Bridal',
      desc: 'Create elaborate royal bridal compositions from fingertips up to elbows, matching feet layouts, and delicate wrist cuffs.',
      topics: [
        'Full hand bridal symmetry & forearm flow',
        'Bridal wrist cuffs & Hasthphool jewellery styles',
        'Full leg & feet bridal layouts with matching anklets',
        'Intricate negative filling & dark/light patch contrast',
        'Grid work design & micro-detailed jaali weaving',
        'Shading techniques for petals and foliage',
        'Practice on studio acrylic boards & live models',
        'Direct hand-over-hand physical pressure guidance'
      ]
    },
    {
      phase: 'Phase 3 • 10 Days',
      title: 'Advance Figures & Master Ceremonial Portraits',
      tag: 'From Advance Workshop',
      desc: 'Rigorous masterclass training in lifelike portrait sketches, sacred rituals, 3D shading, and ceremonial wedding scenes.',
      topics: [
        'Dulha (Groom) Face Portrait sketch & styling',
        'Dulhan (Bride) Face Portrait with veil & jewellery',
        'Baraat & royal Doli (Palki) procession scenes',
        'Varmala / Jaimala garland exchange ceremony',
        'Kanyadaan & auspicious Sindoor Daan ritual scenes',
        'Radha-Krishna & Lord Ganesh Ji divine motifs',
        '3D depth shading & realistic facial anatomy',
        'Reverse negative carving for dramatic contrast'
      ]
    },
    {
      phase: 'Phase 4 • 5 Days',
      title: 'Modern Aesthetics & High-Ticket Business Launch',
      tag: 'Combined Masterclass',
      desc: 'Master contemporary trending aesthetics and complete business roadmap to launch your professional bridal mehndi career.',
      topics: [
        'Indo-Western fusion lines & Dubai modern styles',
        'Moroccan geometric symmetry & jewellery cuffs',
        'High-speed sangeet & wedding guest techniques',
        'Stain aftercare science for dark mahogany color',
        'Bridal client consultation, contracts & agreements',
        'Pricing packages for peak wedding season',
        'Studio portfolio photography & lighting setups',
        'Instagram reels, branding & client acquisition'
      ]
    }
  ];

  const flagshipHighlights = [
    { title: '45 Days All-In-One', desc: 'Combines full Basic to Bridal + Advance Workshop figures in a single master program' },
    { title: 'Advance Portraits', desc: 'Master realistic Dulha-Dulhan faces, Baraat, Doli, Varmala & Sindoor Daan' },
    { title: 'Henna Kit Included', desc: 'Professional take-home starter kit with Sojat powder, cones, boards & sheets' },
    { title: 'Official Certificate', desc: 'Signed Master Course Completion Certificate awarded upon graduation' },
    { title: 'Live Model Drills', desc: 'Direct 1-on-1 hand corrections by Sandhya & hands-on live model practice' },
    { title: 'Business Mentorship', desc: 'Complete client acquisition, pricing, contracts & Instagram branding roadmap' }
  ];

  const kitInclusions = [
    'Premium Cellophane Mehndi Cones',
    'Triple-Filtered Rajasthani Sojat Henna Powder',
    'Pure Essential Oils (Eucalyptus / Cajeput)',
    'Studio Acrylic Practice Boards (Hands & Feet)',
    'Laminated Reusable Practice Sheet Binder',
    'Master Design Book with Portrait Guides',
    'Essential Tools (Scissor, Tape, Mixing Spatula)',
    'Dedicated After-Course Mentorship Support'
  ];

  return (
    <section id="basic-to-advance" className="mb-16 scroll-mt-24 select-none">
      <div className="bg-gradient-to-br from-[#1c0205] via-[#3d080c] to-[#1c0205] text-[#faf3df] rounded-3xl p-6 sm:p-8 lg:p-12 border-2 border-[#c5a059] shadow-2xl relative overflow-hidden ring-4 ring-[#c5a059]/20">
        
        {/* Ambient Gold Glows */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#c5a059]/20 rounded-full filter blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-red-600/15 rounded-full filter blur-3xl pointer-events-none"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-96 bg-[#801414]/10 rounded-full filter blur-3xl pointer-events-none"></div>

        {/* Top Header Badge */}
        <div className="text-center max-w-3xl mx-auto mb-10 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#c5a059]/30 to-[#efe1b4]/20 text-[#faf3df] text-xs font-bold tracking-widest uppercase mb-3 border border-[#c5a059]/60 font-sans shadow-md">
            <Crown size={15} className="text-[#c5a059] fill-[#c5a059]/30" />
            <span>⭐ Most Comprehensive Master Program • All-In-One</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-[#faf3df] leading-tight">
            Basic to Advance Mehndi Course
          </h2>
          <p className="text-base sm:text-lg text-[#c5a059] font-serif font-semibold mt-2">
            45 Days Comprehensive Masterclass Program • Foundation + Royal Bridal + Advance Workshop Figures
          </p>

          <p className="mt-4 text-xs sm:text-sm text-[#efe1b4] font-sans leading-relaxed max-w-2xl mx-auto">
            The ultimate all-inclusive master program! It integrates everything from our <strong>Basic to Bridal Course</strong> with all the high-mastery <strong>Advance Figures &amp; Portraits</strong> from our <strong>Advance Workshop</strong>. Go from holding a cone for the first time to drawing lifelike bride-groom portraits, ceremonial scenes, and launching a high-ticket bridal career.
          </p>
        </div>

        {/* Pricing Offer Banner & Highlights Grid */}
        <div className="relative z-10 mb-10">
          <div className="bg-gradient-to-r from-white/12 via-white/8 to-white/12 border-2 border-[#c5a059] rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-md">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              
              {/* Left Side: Course Pricing Offer */}
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-200 text-xs font-bold uppercase tracking-wider border border-amber-400/40 mb-2">
                  <Sparkles size={13} className="text-amber-300" />
                  <span>Flagship Enrollment Offer • 45 Days Master Program</span>
                </div>

                <div className="flex flex-wrap items-baseline gap-3.5 mt-2">
                  <span className="text-4xl sm:text-5xl font-price font-extrabold text-white tracking-tight">
                    ₹5,500
                  </span>
                  <span className="text-lg sm:text-xl text-gray-400 line-through font-price font-semibold">
                    ₹10,000
                  </span>
                  <span className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-xs font-price font-extrabold uppercase px-3 py-1 rounded-full border border-emerald-400 shadow-md">
                    Save ₹4,500 (45% OFF)
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-[#efe1b4] font-sans mt-3 leading-relaxed">
                  Includes <strong>Full 45-Day Syllabus</strong> (All 4 Phases) + <strong>Complete Take-Home Mehndi Starter Kit</strong> + <strong>Official Master Certificate</strong>.
                </p>

                {/* Quick Feature Badges */}
                <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-black/30 border border-white/10 text-[#faf3df]">
                    <Clock size={13} className="text-[#c5a059]" />
                    <span>Duration: <strong>45 Days</strong></span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-black/30 border border-white/10 text-[#faf3df]">
                    <Users size={13} className="text-emerald-400" />
                    <span>Small Batch Mentorship</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-black/30 border border-white/10 text-[#faf3df]">
                    <MapPin size={13} className="text-[#c5a059]" />
                    <span>Studio (Banaras) &amp; Live Online</span>
                  </span>
                </div>
              </div>

              {/* Right Side: CTA Actions */}
              <div className="lg:col-span-5 flex flex-col gap-3">
                <a
                  href={`https://wa.me/${cleanWhatsapp}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="animate-badge-blink w-full inline-flex items-center justify-center gap-3 px-6 py-4 rounded-2xl bg-gradient-to-r from-red-600 via-rose-600 to-amber-500 hover:from-red-500 hover:to-amber-400 text-white font-sans text-sm font-black uppercase tracking-wider shadow-2xl transition-all duration-300 hover:scale-102 active:scale-98 border-2 border-white/90 cursor-pointer text-center ring-4 ring-red-500/30"
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-white animate-ping"></span>
                  <WhatsAppIcon size={20} />
                  <span>Book Your Seat Now (<span className="font-price font-extrabold">₹5,500</span>)</span>
                  <Sparkles size={16} className="text-amber-200" />
                </a>

                <a
                  href={`tel:${cleanPhone}`}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white/15 hover:bg-white/25 text-[#faf3df] border border-[#c5a059]/60 font-sans text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors shadow-sm cursor-pointer"
                  title="Call Sandhya"
                >
                  <Phone size={16} className="text-[#c5a059]" />
                  <span>Call Admission Helpline (+91 9336814631)</span>
                </a>
              </div>

            </div>
          </div>
        </div>

        {/* 6 Key Highlights Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 relative z-10 mb-10">
          {flagshipHighlights.map((item, idx) => (
            <div key={idx} className="p-3.5 sm:p-4 rounded-2xl bg-white/5 border border-[#c5a059]/30 backdrop-blur-xs flex flex-col justify-between hover:bg-white/10 transition-colors">
              <div>
                <span className="font-serif font-bold text-xs sm:text-sm text-[#faf3df] block">{item.title}</span>
                <span className="text-[11px] text-[#efe1b4] font-sans mt-1 leading-snug block">{item.desc}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Detailed 4-Phase Curriculum Breakdown */}
        <div className="relative z-10 mb-10">
          <div className="text-center max-w-2xl mx-auto mb-6">
            <span className="text-xs font-bold tracking-widest uppercase text-[#c5a059] font-sans">
              📚 Comprehensive 45-Day Curriculum
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#faf3df] mt-1">
              What You Will Learn in 45 Days
            </h3>
            <p className="text-xs sm:text-sm text-[#efe1b4] font-sans mt-1">
              Everything in our Basic to Bridal Course + all the Advance Figures and Techniques from our Advance Workshop!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {modulesBreakdown.map((mod, idx) => (
              <div 
                key={idx}
                className="bg-white/5 border border-[#c5a059]/35 rounded-2xl p-5 sm:p-6 backdrop-blur-xs flex flex-col justify-between hover:border-[#c5a059] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#c5a059]/25 text-[#faf3df] text-xs font-bold border border-[#c5a059]/40 font-sans">
                      <GraduationCap size={13} className="text-[#c5a059]" />
                      <span>{mod.phase}</span>
                    </span>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-amber-300 bg-amber-950/60 px-2 py-0.5 rounded border border-amber-500/30">
                      {mod.tag}
                    </span>
                  </div>

                  <h4 className="font-serif font-bold text-base sm:text-lg text-[#faf3df] mb-1">
                    {mod.title}
                  </h4>
                  <p className="text-xs text-[#efe1b4] font-sans leading-relaxed mb-4">
                    {mod.desc}
                  </p>

                  <div className="pt-3 border-t border-white/10">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#c5a059] mb-2.5">
                      Topics Covered:
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#faf3df] font-sans">
                      {mod.topics.map((t, tIdx) => (
                        <li key={tIdx} className="flex items-start gap-1.5">
                          <CheckCircle2 size={13} className="text-[#c5a059] shrink-0 mt-0.5" />
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Kit Inclusions & Why Join 2-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10 mb-8">
          
          {/* Card 1: Complete Henna Kit Included */}
          <div className="bg-white/5 border border-[#c5a059]/30 rounded-2xl p-5 sm:p-6 backdrop-blur-xs">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="p-2 bg-[#c5a059]/25 text-[#c5a059] rounded-xl border border-[#c5a059]/40">
                <Package size={18} />
              </div>
              <div>
                <h4 className="font-serif font-bold text-base sm:text-lg text-[#faf3df]">
                  Henna Starter Kit Included
                </h4>
                <p className="text-[11px] text-[#c5a059]">Take-home professional supplies for practice &amp; assignments</p>
              </div>
            </div>
            <ul className="space-y-2 text-xs text-[#efe1b4] font-sans">
              {kitInclusions.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 size={14} className="text-emerald-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Card 2: Advance Figures & Portrait Mastery Highlight */}
          <div className="bg-white/5 border border-[#c5a059]/30 rounded-2xl p-5 sm:p-6 backdrop-blur-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <div className="p-2 bg-[#c5a059]/25 text-[#c5a059] rounded-xl border border-[#c5a059]/40">
                  <Palette size={18} />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-base sm:text-lg text-[#faf3df]">
                    Advance Figures Included (Workshop Level)
                  </h4>
                  <p className="text-[11px] text-[#c5a059]">High-ticket bridal portraits that elevate your earnings</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs text-[#efe1b4] font-sans">
                {[
                  'Dulha Face Portrait Sketch',
                  'Dulhan Realistic Facial Sketch',
                  'Baraat & Royal Doli Scene',
                  'Varmala Garland Exchange',
                  'Kanyadaan Ceremonial Hands',
                  'Sindoor Daan Ritual Scene',
                  'Radha-Krishna Divine Motifs',
                  'Lord Ganesh Auspicious Art',
                  '3D Realistic Shading & Depth',
                  'Reverse Negative Space Carving'
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-1.5 p-1.5 rounded-lg bg-black/20 border border-white/5">
                    <Check size={12} className="text-[#c5a059] shrink-0" />
                    <span className="text-[11px]">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
              <span className="text-[#c5a059] font-medium">Official Master Certificate Included</span>
              <Award size={16} className="text-[#c5a059]" />
            </div>
          </div>

        </div>

        {/* Address and Contact Footer Card */}
        <div className="pt-6 border-t border-[#c5a059]/30 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-10 text-xs font-sans">
          <div className="flex items-center gap-2.5 text-center sm:text-left">
            <MapPin size={18} className="text-[#c5a059] shrink-0" />
            <div>
              <span className="font-bold text-[#faf3df] block">Studio Training Location:</span>
              <span className="text-[#efe1b4] text-[11px]">
                Nawabganj, Durgakund, Jawahar Nagar Colony, Bhelupur, Varanasi, Uttar Pradesh 221005
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="text-gray-300">Helpline:</span>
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
