import React, { useState, useRef } from 'react';
import { Mail, Phone, Globe, MapPin, Linkedin, Twitter, Instagram, Copy, Download, Palette, Layout, User, Crown, X, Check, Briefcase } from 'lucide-react';

export default function SignCraftApp() {
  // State: Kullanıcı Bilgileri
  const [info, setInfo] = useState({
    fullName: 'Dr. Ayşe Yılmaz',
    jobTitle: 'Kıdemli Diş Hekimi',
    company: 'İnci Diş Kliniği',
    email: 'ayse@incidis.com',
    phone: '+90 555 123 45 67',
    website: 'www.incidis.com',
    address: 'Nişantaşı, İstanbul',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ayse',
    linkedin: 'linkedin.com/in/ayse',
    twitter: '',
    instagram: ''
  });

  // State: Stil Ayarları
  const [style, setStyle] = useState({
    color: '#2563eb', // Ana Renk
    template: 'sidebar', // 'minimal', 'sidebar', 'horizontal'
    font: 'sans-serif',
    showBrand: true // "SignCraft ile oluşturuldu"
  });

  const [showProModal, setShowProModal] = useState(false);
  const [copied, setCopied] = useState(false);

  // Kopyalama Fonksiyonu (Simülasyon)
  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    // Gerçekte burada HTML ref içeriği clipboard'a kopyalanır.
  };

  // Resim Yükleme
  const handleAvatarUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => setInfo({ ...info, avatar: e.target.result });
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 flex flex-col lg:flex-row overflow-hidden">
      
      {/* SOL PANEL: EDİTÖR */}
      <div className="w-full lg:w-[450px] bg-white border-r border-slate-200 h-screen overflow-y-auto z-10 shadow-xl flex flex-col">
        
        {/* Header */}
        <div className="p-5 border-b border-slate-100 bg-white sticky top-0 z-20 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-lg text-white shadow-md shadow-indigo-200">
              <Mail size={20} />
            </div>
            <h1 className="font-bold text-lg tracking-tight text-slate-900">SignCraft</h1>
          </div>
          <button 
            onClick={() => setShowProModal(true)}
            className="text-xs font-bold bg-amber-100 text-amber-600 px-3 py-1.5 rounded-full flex items-center gap-1 hover:bg-amber-200 transition-colors"
          >
            <Crown size={12} /> PRO
          </button>
        </div>

        <div className="p-6 space-y-8 flex-1">
          
          {/* 1. Kişisel Bilgiler */}
          <section className="space-y-4">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <User size={14} /> Kişisel Bilgiler
            </label>
            
            <div className="flex gap-4 items-center mb-2">
              <div className="w-16 h-16 rounded-full bg-slate-100 border border-slate-200 overflow-hidden relative group cursor-pointer">
                <img src={info.avatar} alt="Avatar" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                   <span className="text-white text-[10px]">Değiştir</span>
                </div>
                <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" onChange={handleAvatarUpload} accept="image/*" />
              </div>
              <div className="flex-1 space-y-2">
                <input 
                  type="text" 
                  placeholder="Ad Soyad"
                  value={info.fullName}
                  onChange={(e) => setInfo({...info, fullName: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500"
                />
                 <input 
                  type="text" 
                  placeholder="Unvan"
                  value={info.jobTitle}
                  onChange={(e) => setInfo({...info, jobTitle: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <input 
              type="text" 
              placeholder="Şirket Adı"
              value={info.company}
              onChange={(e) => setInfo({...info, company: e.target.value})}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500"
            />
          </section>

          {/* 2. İletişim */}
          <section className="space-y-4">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <Briefcase size={14} /> İletişim
            </label>
            <div className="grid grid-cols-2 gap-3">
              <input type="text" placeholder="Telefon" value={info.phone} onChange={(e) => setInfo({...info, phone: e.target.value})} className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500" />
              <input type="text" placeholder="E-posta" value={info.email} onChange={(e) => setInfo({...info, email: e.target.value})} className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500" />
              <input type="text" placeholder="Website" value={info.website} onChange={(e) => setInfo({...info, website: e.target.value})} className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500" />
              <input type="text" placeholder="Adres" value={info.address} onChange={(e) => setInfo({...info, address: e.target.value})} className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500" />
            </div>
          </section>

           {/* 3. Tasarım */}
           <section className="space-y-4">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <Palette size={14} /> Tasarım & Renk
            </label>
            
            <div className="flex gap-2">
              {['#2563eb', '#dc2626', '#16a34a', '#d97706', '#9333ea', '#0f172a'].map(color => (
                <button 
                  key={color}
                  onClick={() => setStyle({...style, color})}
                  className={`w-8 h-8 rounded-full border-2 transition-transform ${style.color === color ? 'border-slate-800 scale-110' : 'border-transparent hover:scale-105'}`}
                  style={{ backgroundColor: color }}
                />
              ))}
              <input type="color" value={style.color} onChange={(e) => setStyle({...style, color: e.target.value})} className="w-8 h-8 rounded-full border-2 border-slate-200 p-0 overflow-hidden cursor-pointer" />
            </div>

            <div className="grid grid-cols-3 gap-2">
              <button onClick={() => setStyle({...style, template: 'sidebar'})} className={`p-2 border rounded-lg text-xs font-medium ${style.template === 'sidebar' ? 'bg-indigo-50 border-indigo-500 text-indigo-700' : 'bg-white border-slate-200'}`}>Kenar Çubuğu</button>
              <button onClick={() => setStyle({...style, template: 'minimal'})} className={`p-2 border rounded-lg text-xs font-medium ${style.template === 'minimal' ? 'bg-indigo-50 border-indigo-500 text-indigo-700' : 'bg-white border-slate-200'}`}>Minimal</button>
              <button onClick={() => setShowProModal(true)} className="p-2 border border-slate-200 rounded-lg text-xs font-medium bg-slate-50 text-slate-400 relative overflow-hidden">
                Kurumsal
                <div className="absolute top-0 right-0 p-0.5 bg-amber-400 rounded-bl"><Crown size={8} className="text-white"/></div>
              </button>
            </div>
          </section>

        </div>
      </div>

      {/* SAĞ PANEL: ÖNİZLEME */}
      <div className="flex-1 bg-slate-100 flex flex-col items-center justify-center p-8 relative">
        
        {/* E-Posta İstemci Simülasyonu */}
        <div className="w-full max-w-2xl bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col h-[500px]">
          
          {/* Email Header */}
          <div className="bg-slate-50 border-b border-slate-200 p-4 flex items-center gap-3">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
            </div>
            <div className="flex-1 text-center text-xs font-medium text-slate-500">Yeni İleti</div>
          </div>
          <div className="p-4 border-b border-slate-100 text-sm text-slate-500">
            <span className="text-slate-400 mr-2">Kime:</span> musteri@sirket.com
          </div>
          <div className="p-4 border-b border-slate-100 text-sm text-slate-500">
             <span className="text-slate-400 mr-2">Konu:</span> Proje Teklifi Hakkında
          </div>

          {/* Email Body */}
          <div className="flex-1 p-8 bg-white overflow-y-auto font-sans text-slate-700 text-sm leading-relaxed">
            <p className="mb-4">Merhaba Ahmet Bey,</p>
            <p className="mb-4">Görüşmemize istinaden hazırladığımız teklif dosyasını ekte bulabilirsiniz. Detayları inceledikten sonra sorularınız olursa yanıtlamaktan memnuniyet duyarım.</p>
            <p className="mb-8">İyi çalışmalar dilerim.</p>

            {/* --- İMZA BAŞLANGICI --- */}
            <div className="mt-8 pt-6 border-t border-slate-100 select-none">
              
              {/* SIDEBAR TEMPLATE */}
              {style.template === 'sidebar' && (
                <div style={{ fontFamily: 'Arial, sans-serif', fontSize: '14px', lineHeight: '1.4', display: 'flex', gap: '20px' }}>
                  <div style={{ borderRight: `3px solid ${style.color}`, paddingRight: '20px' }}>
                    <img src={info.avatar} alt="Profile" style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover' }} />
                  </div>
                  <div>
                    <h3 style={{ margin: 0, color: '#1f2937', fontSize: '18px', fontWeight: 'bold' }}>{info.fullName}</h3>
                    <p style={{ margin: '0 0 8px 0', color: style.color, fontWeight: '500' }}>{info.jobTitle} | {info.company}</p>
                    
                    <div style={{ fontSize: '13px', color: '#4b5563', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                       {info.phone && <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Phone size={12} fill={style.color} color={style.color} /> {info.phone}</div>}
                       {info.email && <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Mail size={12} fill={style.color} color={style.color} /> {info.email}</div>}
                       {info.website && <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Globe size={12} color={style.color} /> {info.website}</div>}
                       {info.address && <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><MapPin size={12} color={style.color} /> {info.address}</div>}
                    </div>

                    <div style={{ marginTop: '12px', display: 'flex', gap: '8px' }}>
                       {info.linkedin && <a href={`https://${info.linkedin}`} style={{ color: style.color }}><Linkedin size={16} /></a>}
                       {/* Sosyal ikonlar buraya eklenir */}
                    </div>
                  </div>
                </div>
              )}

              {/* MINIMAL TEMPLATE */}
              {style.template === 'minimal' && (
                 <div style={{ fontFamily: 'Arial, sans-serif', fontSize: '14px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                       <img src={info.avatar} alt="Profile" style={{ width: '50px', height: '50px', borderRadius: '50%', objectFit: 'cover' }} />
                       <div>
                          <strong style={{ color: '#111827', fontSize: '16px' }}>{info.fullName}</strong>
                          <div style={{ color: '#6b7280', fontSize: '13px' }}>{info.jobTitle} @ {info.company}</div>
                       </div>
                    </div>
                    <div style={{ borderTop: '1px solid #e5e7eb', paddingTop: '10px', fontSize: '12px', color: '#4b5563', display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
                       <span>📞 {info.phone}</span>
                       <span>📧 {info.email}</span>
                       <span style={{ color: style.color, fontWeight: 'bold' }}>🌐 {info.website}</span>
                    </div>
                 </div>
              )}

              {/* Branding Link */}
              {style.showBrand && (
                <div style={{ marginTop: '20px', fontSize: '10px', color: '#9ca3af' }}>
                  <a href="#" style={{ color: '#9ca3af', textDecoration: 'none' }}>SignCraft ile oluşturuldu</a>
                </div>
              )}

            </div>
             {/* --- İMZA BİTİŞİ --- */}

          </div>

          {/* Aksiyon Barı */}
          <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-between items-center">
             <div className="text-xs text-slate-500">Gmail, Outlook ve Apple Mail ile uyumludur.</div>
             <button 
              onClick={handleCopy}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-lg font-bold text-sm transition-all shadow-lg ${copied ? 'bg-green-500 text-white' : 'bg-indigo-600 hover:bg-indigo-700 text-white'}`}
            >
               {copied ? <Check size={16} /> : <Copy size={16} />}
               {copied ? 'Kopyalandı!' : 'İmzayı Kopyala'}
             </button>
          </div>
        </div>
      </div>

       {/* PRO MODAL */}
       {showProModal && (
        <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in zoom-in duration-200">
          <div className="bg-white rounded-2xl max-w-sm w-full shadow-2xl relative overflow-hidden">
            
            <button 
              onClick={() => setShowProModal(false)}
              className="absolute top-4 right-4 bg-slate-100 text-slate-500 hover:text-slate-800 p-1 rounded-full z-10 transition-colors"
            >
              <X size={20} />
            </button>

            {/* Hero */}
            <div className="h-32 bg-gradient-to-r from-indigo-600 to-blue-500 relative flex items-center justify-center">
               <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(white 1px, transparent 1px)', backgroundSize: '16px 16px' }}></div>
               <div className="text-center text-white relative z-10">
                 <Crown size={40} className="mx-auto mb-2 text-amber-300 drop-shadow-md" />
                 <h2 className="text-2xl font-black">SignCraft PRO</h2>
               </div>
            </div>

            <div className="p-8">
              <p className="text-sm text-slate-500 text-center mb-6">
                Markanıza profesyonel bir dokunuş yapın.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <div className="bg-green-100 p-1.5 rounded-full text-green-600"><Check size={14} /></div>
                  <span className="text-sm font-medium text-slate-700">"SignCraft ile oluşturuldu" yazısını kaldır</span>
                </div>
                <div className="flex items-center gap-3">
                   <div className="bg-green-100 p-1.5 rounded-full text-green-600"><Check size={14} /></div>
                  <span className="text-sm font-medium text-slate-700">Banner / Kampanya Görseli Ekle</span>
                </div>
                <div className="flex items-center gap-3">
                   <div className="bg-green-100 p-1.5 rounded-full text-green-600"><Check size={14} /></div>
                  <span className="text-sm font-medium text-slate-700">Premium Şablonlar (Yatay, Kurumsal)</span>
                </div>
              </div>

              <button className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 rounded-xl transition-all shadow-xl flex items-center justify-center gap-2 transform active:scale-[0.98]">
                <span>Yıllık Plan (₺149/yıl)</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}