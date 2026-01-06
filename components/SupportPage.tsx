
import React from 'react';

interface SupportPageProps {
  onBack: () => void;
}

const SupportPage: React.FC<SupportPageProps> = ({ onBack }) => {
  const faqItems = [
    {
      q: "ডায়মন্ড কতক্ষণে পাব?",
      a: "আপনার রিকোয়েস্টটি যাচাই করার পর সাধারণত ১২ থেকে ২৪ ঘণ্টার মধ্যে আপনার গেম আইডিতে ডায়মন্ড পাঠিয়ে দেওয়া হয়।"
    },
    {
      q: "আমি কি একাধিকবার টপআপ করতে পারব?",
      a: "হ্যাঁ, পর্যাপ্ত কয়েন বা টাস্ক পয়েন্ট জমা হলে আপনি বারবার টপআপ রিকোয়েস্ট দিতে পারবেন।"
    },
    {
      q: "ভুল UID দিলে কি হবে?",
      a: "ভুল UID দিলে ডায়মন্ড অন্য আইডিতে চলে যেতে পারে। তাই সাবমিট করার আগে ভালো করে চেক করে নিন।"
    }
  ];

  const contactLinks = [
    {
      icon: "fa-envelope",
      label: "Email Support",
      detail: "rahulsarkar19773@gmail.com",
      url: "mailto:rahulsarkar19773@gmail.com",
      color: "bg-red-500/10 text-red-400",
      description: "যেকোনো অভিযোগের জন্য আমাদের মেইল করুন"
    },
    {
      icon: "fa-telegram",
      label: "Telegram Channel",
      detail: "Join Our Telegram",
      url: "https://telegram.org/dl",
      color: "bg-blue-500/10 text-blue-400",
      description: "নতুন আপডেট এবং পেমেন্ট প্রুফ দেখতে জয়েন করুন",
      fab: true
    },
    {
      icon: "fa-facebook",
      label: "Facebook Page",
      detail: "Visit Our Facebook",
      url: "https://www.facebook.com/profile.php?id=61578232448886",
      color: "bg-indigo-500/10 text-indigo-400",
      description: "সরাসরি মেসেজ দিতে আমাদের পেজে ফলো দিন",
      fab: true
    }
  ];

  return (
    <div className="p-4 space-y-6 flex flex-col min-h-full animate-in fade-in slide-in-from-right-4 duration-300">
      {/* HEADER */}
      <div className="flex items-center space-x-4">
        <button onClick={onBack} className="w-10 h-10 bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-center text-slate-400 hover:text-white transition-colors">
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <div>
           <h2 className="text-xl font-gaming font-bold text-white uppercase tracking-tighter">Help & Support</h2>
           <p className="text-[10px] text-blue-400 font-bold uppercase tracking-widest leading-none">সহায়তা কেন্দ্র</p>
        </div>
      </div>

      <p className="text-xs text-slate-400 leading-relaxed px-1">
        আপনার যদি অ্যাপটি ব্যবহার করতে কোনো সমস্যা হয় বা ডায়মন্ড টপআপ নিয়ে কোনো প্রশ্ন থাকে, তবে নিচের তথ্যগুলো দেখুন অথবা সরাসরি আমাদের সাথে যোগাযোগ করুন।
      </p>

      {/* FAQ SECTION */}
      <div className="space-y-4">
        <div className="flex items-center space-x-2 px-1">
          <i className="fa-solid fa-circle-question text-amber-500"></i>
          <h3 className="text-[11px] font-gaming font-bold text-white uppercase tracking-[0.2em]">সাধারণ জিজ্ঞাসা (FAQ)</h3>
        </div>

        <div className="space-y-3">
          {faqItems.map((item, idx) => (
            <div key={idx} className="bg-slate-900/50 border border-slate-800 rounded-2xl p-4 space-y-2 group">
              <h4 className="text-sm font-bold text-white flex items-start space-x-2">
                <span className="text-amber-500 font-black">?</span>
                <span>{item.q}</span>
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed pl-4">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* CONTACT SECTION */}
      <div className="space-y-4">
        <div className="flex items-center space-x-2 px-1">
          <i className="fa-solid fa-headset text-blue-500"></i>
          <h3 className="text-[11px] font-gaming font-bold text-white uppercase tracking-[0.2em]">আমাদের সাথে যোগাযোগ করুন</h3>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {contactLinks.map((link, idx) => (
            <a 
              key={idx} 
              href={link.url} 
              target={link.url.startsWith('mailto') ? '_self' : '_blank'} 
              rel="noopener noreferrer"
              className="bg-slate-900/80 hover:bg-slate-900 border border-slate-800 p-4 rounded-2xl flex items-center space-x-4 transition-all active:scale-[0.98] group"
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 ${link.color}`}>
                <i className={`${link.fab ? 'fa-brands' : 'fa-solid'} ${link.icon} text-2xl`}></i>
              </div>
              <div className="flex-1 text-left">
                <span className="text-white font-black uppercase text-xs block tracking-tight">{link.label}</span>
                <span className="text-[9px] text-slate-500 font-bold block mb-0.5">{link.detail}</span>
                <span className="text-[9px] text-blue-400/80 font-medium leading-none">{link.description}</span>
              </div>
              <i className="fa-solid fa-chevron-right text-slate-800 text-xs"></i>
            </a>
          ))}
        </div>
      </div>

      {/* WARNING SECTION */}
      <div className="bg-red-500/5 border border-red-500/20 rounded-3xl p-5 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-5">
           <i className="fa-solid fa-shield-halved text-6xl text-red-500"></i>
        </div>
        <div className="flex items-center space-x-2 text-red-500 mb-2 relative z-10">
          <i className="fa-solid fa-triangle-exclamation"></i>
          <h4 className="font-gaming font-bold text-[10px] uppercase tracking-[0.2em]">সতর্কবার্তা</h4>
        </div>
        <p className="text-[11px] text-slate-300 leading-relaxed relative z-10">
          আমরা কখনোই আপনার ফ্রি ফায়ার আইডির <span className="text-white font-bold">Password</span> বা <span className="text-white font-bold">Facebook Login</span> ডিটেইলস চাই না। কেউ চাইলে দেবেন না। আমরা শুধুমাত্র আপনার UID ব্যবহার করে টপআপ পাঠিয়ে থাকি।
        </p>
      </div>

      <div className="text-center pb-8">
        <div className="h-[1px] w-12 bg-slate-800 mx-auto mb-4"></div>
        <p className="text-[9px] text-slate-600 font-black uppercase tracking-[0.4em]">Diamondly Support v1.0.42</p>
      </div>
    </div>
  );
};

export default SupportPage;
