import { motion, AnimatePresence } from "motion/react";
import { 
  Instagram, 
  Facebook, 
  MapPin, 
  Phone, 
  Smartphone, 
  Video, 
  Camera, 
  Monitor, 
  Clapperboard,
  MessageCircle,
  ArrowRight,
  Info,
  ExternalLink,
  ChevronLeft
} from "lucide-react";
import { useState } from "react";

const COLORS = {
  blue: "#2b5da8",
  yellow: "#f4a21d",
  bg: "#f8fafc"
};

const SOCIAL_LINKS = [
  { 
    id: "instagram", 
    icon: <Instagram size={28} />, 
    color: "bg-gradient-to-tr from-[#f09433] via-[#e6683c] via-[#dc2743] via-[#cc2366] to-[#bc1888]", 
    label: "إنستقرام",
    url: "https://www.instagram.com/advancedmedia.sy?igsh=MTE3bjkwMDk0a203&utm_source=qr" 
  },
  { 
    id: "facebook", 
    icon: <Facebook size={28} />, 
    color: "bg-[#1877F2]", 
    label: "فيسبوك",
    url: "https://www.facebook.com/share/14drTMB86V4/?mibextid=wwXIfr" 
  },
  { 
    id: "whatsapp", 
    icon: <MessageCircle size={28} />, 
    color: "bg-[#25D366]", 
    label: "واتساب",
    url: "https://wa.me/963981995520" 
  },
  { 
    id: "location", 
    icon: <MapPin size={28} />, 
    color: "bg-red-500", 
    label: "الموقع",
    url: "https://maps.google.com/?q=33.494362,36.243057" 
  },
  { 
    id: "phone", 
    icon: <Phone size={28} />, 
    color: "bg-orange-500", 
    label: "ثابت",
    url: "tel:+963116132000" 
  },
  { 
    id: "mobile", 
    icon: <Smartphone size={28} />, 
    color: "bg-blue-600", 
    label: "موبايل",
    url: "tel:+963981995520" 
  },
];

export default function App() {
  const [page, setPage] = useState<"home" | "about">("home");

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f5e12d]/20 via-white to-[#5bc2e7]/20 font-sans selection:bg-orange-100 flex flex-col" dir="rtl">
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-100/30 rounded-full blur-[160px] -mr-96 -mt-96"></div>
        <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-yellow-100/30 rounded-full blur-[160px] -ml-96 -mb-96"></div>
      </div>

      {/* Modern Navigation */}
      <header className="relative z-50 py-8 px-6 max-w-6xl mx-auto w-full">
        <div className="flex justify-between items-center bg-white/80 backdrop-blur-xl px-8 py-4 rounded-[32px] shadow-sm border border-white/50">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white rounded-2xl shadow-sm p-1 border border-slate-50 overflow-hidden">
              <img 
                src="https://tse3.mm.bing.net/th/id/OIP.uhpewr3Q-8Jz53NoNRerWAAAAA?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" 
                alt="Advanced Media Logo" 
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-black text-slate-900 leading-none text-lg">Advanced Media</span>
              <span className="text-[11px] text-blue-600 font-bold uppercase tracking-[0.2em] mt-1">Syria </span>
            </div>
          </div>
          
          <nav className="flex gap-2">
             <button 
                onClick={() => setPage("home")}
                className={`text-sm font-bold transition-all px-6 py-2.5 rounded-2xl ${page === "home" ? "bg-blue-600 text-white shadow-xl shadow-blue-200/50" : "text-slate-500 hover:bg-slate-100"}`}
             >
                الرئيسية
             </button>
             <button 
                onClick={() => setPage("about")}
                className={`text-sm font-bold transition-all px-6 py-2.5 rounded-2xl ${page === "about" ? "bg-blue-600 text-white shadow-xl shadow-blue-200/50" : "text-slate-500 hover:bg-slate-100"}`}
             >
                من نحن
             </button>
          </nav>
        </div>
      </header>

      <main className="flex-grow z-10 relative flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          {page === "home" ? (
            <motion.section 
              key="home"
              initial={{ opacity: 0, scale: 0.98, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: -10 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="w-full max-w-6xl px-6 flex flex-col lg:flex-row gap-16 items-center"
            >
              <div className="flex-1 w-full flex flex-col text-right">
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 border border-blue-100 rounded-2xl text-blue-600 text-xs font-black uppercase tracking-widest mb-8">
                    <Video size={14} />
                    <span>مرحبـاً بكـم فـي رِحـاب الإبـداع</span>
                  </div>
                  <h1 className="text-5xl lg:text-7xl font-black text-slate-900 leading-[1.1] mb-8 font-arabic">
                    حيث تلتقي <span className="text-blue-600">التقنية</span> <span className="text-orange-500">بالإبداع</span>
                  </h1>
                  <p className="text-xl text-slate-500 leading-relaxed mb-12 max-w-2xl font-medium">
                     أدفانس ميديا سوريا، بوابتك العالمية لأرقى معدات التصوير و الفيديو والبث والسينما. نوفر لكم أحدث الحلول التقنية من كبرى الشركات العالمية لدعم رؤيتكم الفنية في سوريا.
                  </p>
                </motion.div>

                {/* Contact Grid */}
                <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-3 gap-4 xl:gap-6">
                   {SOCIAL_LINKS.map((link, i) => (
                     <motion.a 
                        key={link.id}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ y: -5, scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-white p-5 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-2xl hover:border-blue-100 transition-all flex flex-col items-center group relative overflow-hidden"
                     >
                        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-white opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <div className={`${link.color} w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg z-10 transition-transform group-hover:rotate-6`}>
                           {link.icon}
                        </div>
                        <span className="mt-3 font-bold text-slate-600 text-xs z-10 group-hover:text-slate-900">{link.label}</span>
                     </motion.a>
                   ))}
                </div>
              </div>

              <div className="flex-1 w-full relative">
                <motion.div 
                   initial={{ opacity: 0, scale: 0.9 }}
                   animate={{ opacity: 1, scale: 1 }}
                   transition={{ duration: 0.8, ease: "easeOut" }}
                   className="relative"
                >
                  <div className="absolute -inset-4 bg-gradient-to-br from-blue-600/10 to-orange-500/10 rounded-[60px] blur-2xl"></div>
                  <div className="overflow-hidden rounded-[60px] shadow-2xl border-[12px] border-white aspect-[4/5] relative z-10">
                      <img 
                        src="https://images.pexels.com/photos/19320442/pexels-photo-19320442.jpeg?auto=compress&cs=tinysrgb&w=1200" 
                        alt="Advanced Media Professional Cinema Equipment" 
                        className="w-full h-full object-cover"
                     />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                     <div className="absolute bottom-8 right-8 left-8 flex items-end justify-between text-white drop-shadow-lg">
                        <div className="flex flex-col">
                           <span className="text-[10px] font-black uppercase tracking-[0.3em] opacity-80 mb-1">Syria Branch</span>
                           <span className="text-3xl font-black tracking-tighter">Advanced Media</span>
                        </div>
                        <div className="bg-white/20 backdrop-blur-md p-3 rounded-2xl">
                           <Camera size={24} />
                        </div>
                     </div>
                  </div>
                </motion.div>
              </div>
            </motion.section>
          ) : (
            <motion.section 
              key="about"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="w-full max-w-4xl px-6 py-12"
            >
              <div className="bg-white p-12 md:p-20 rounded-[64px] shadow-sm border border-slate-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-bl-[200px] opacity-40"></div>
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-orange-50 rounded-tr-[150px] opacity-40"></div>
                
                <div className="relative z-10 flex flex-col gap-10">
                   <div className="flex items-center gap-6">
                      <div className="w-16 h-1.5 bg-blue-600 rounded-full"></div>
                      <h2 className="text-4xl md:text-5xl font-black text-slate-900 font-arabic">عن أدفانس ميديا</h2>
                   </div>

                   <div className="space-y-8 text-xl text-slate-600 leading-relaxed text-right font-medium">
                      <p>
                         تعد <span className="font-black text-slate-900 border-b-4 border-yellow-200/60">أدفانس ميديا (Advanced Media)</span> رائدة منطقة الشرق الأوسط في توزيع وبيع معدات الفيديو والصور والبث المحترف والإنتاج السينمائي.
                      </p>
                      <p>
                         نحن نؤمن بأن كل مبدع يستحق أفضل الأدوات، لذا قمنا ببناء جسور التعاون مع أكثر من 100 علامة تجارية عالمية مثل <span className="text-blue-600 font-bold">Sony</span> و <span className="text-blue-600 font-bold">DJI</span> و <span className="text-blue-600 font-bold">Zeiss</span> لنضعها في متناول المبدعين في سوريا.
                      </p>
                      <p>
                         في فرع سوريا، نجمع بين التميز العالمي والخبرة المحلية، لنقدم لعملائنا ليس فقط أحدث المعدات، بل وحلولاً تقنية ودعماً فنياً متكاملاً يتناسب مع متطلبات السوق السورية المتطورة.
                      </p>
                   </div>


                   <div className="flex justify-center md:justify-end pt-8">
                      <button 
                        onClick={() => setPage("home")}
                        className="flex items-center gap-3 px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-blue-600 transition-all hover:gap-5"
                      >
                         العودة للرئيسية
                         <ArrowRight size={20} />
                      </button>
                   </div>
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      <footer className="z-10 py-12 bg-white/50 border-t border-slate-100 mt-20">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row-reverse justify-between items-center gap-8">
          <div className="flex gap-8 items-center">
             <span className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-300">Photo • Video • Cinema • Broadcast</span>
          </div>
          <div className="text-center md:text-right">
            <p className="text-slate-400 text-xs font-bold">© {new Date().getFullYear()} Advanced Media Trading LLC. جميع الحقوق محفوظة لفرع سوريا.</p>
            <p className="text-[10px] text-slate-300 font-bold mt-1">صنع عبر M.Yasser Toumeh</p>
          </div>
        </div>
      </footer>
    </div>
  );
}


