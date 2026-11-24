import React, { useState, useRef, useEffect } from 'react';
import { CLINIC_INFO, SERVICES, DOCTORS } from '../data/dentalData';
import { addBooking } from '../lib/supabaseClient';
import {
  MessageSquare, Phone, X, Send, Sparkles, Bot, User, 
  Calendar, CheckCircle2, Clock, MapPin, ExternalLink, Volume2, ShieldCheck
} from 'lucide-react';

export default function AiReceptionistWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('chat'); // 'chat' or 'voice'
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'ai',
      text: `Namaste! 🙏 Welcome to AuraDent Studio (Inderlok, Delhi).\n\nMain clinic ka 24/7 AI Receptionist hoon. Clinic ke timings (9 PM - 6 AM), treatments, fees, ya appointment booking ke baare me kuch bhi poochhein!`,
      time: 'Just now'
    }
  ]);

  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  // AI Logic to respond intelligently in Hindi & English
  const generateAiReply = async (userText) => {
    const text = userText.toLowerCase().trim();

    // 0. Greetings (Hi, Hello, Hey, Namaste)
    if (text === 'hi' || text === 'hello' || text === 'hey' || text.startsWith('hi ') || text.startsWith('hello ') || text.includes('namaste') || text.includes('kaise')) {
      return `Namaste! 🙏 Welcome to AuraDent Studio (Inderlok, Delhi).\n\nMain clinic ka 24/7 AI Dental Receptionist hoon. Main aapki kya madad kar sakta hoon?\n\n1. ⏰ Night Clinic Timings (9 PM - 6 AM)\n2. 💎 Prices & 30% Grand Opening Discount\n3. 📍 Inderlok Metro Directions\n4. 📅 Instant VIP Appointment Booking\n\nAap apna sawal poochh sakte hain ya direct appointment book kar sakte hain!`;
    }

    // 1. Timing inquiry
    if (text.includes('time') || text.includes('timing') || text.includes('kab') || text.includes('open') || text.includes('khula') || text.includes('hours')) {
      return `AuraDent Studio exclusive night dental clinic hai 🌙.\n\n⏰ *Timing:* Monday to Saturday: 9:00 PM se subah 6:00 AM tak.\n🚑 *Emergency:* Severe toothache ya trauma ke liye 24/7 night doctors available rehte hain.`;
    }

    // 2. Location / Address inquiry
    if (text.includes('address') || text.includes('location') || text.includes('kahan') || text.includes('metro') || text.includes('map') || text.includes('rasta')) {
      return `📍 *Clinic Address:*\nMetro Pillar 148, Main Rohtak Road, Inderlok, Delhi - 110035.\n\n🚇 Inderlok Metro Station (Red & Green Line Interchange) se sirf 2 minute ki walking distance par hai. Free valet parking available hai!`;
    }

    // 3. Price / Charges inquiry
    if (text.includes('price') || text.includes('cost') || text.includes('fees') || text.includes('kitna') || text.includes('charge') || text.includes('discount') || text.includes('offer')) {
      return `💎 *Popular Dental Services & Fees:*\n• Teeth Whitening: ₹4,999\n• Invisible Aligners: ₹34,999\n• Dental Implants: ₹18,999\n• Single Sitting RCT: ₹3,499\n• Night Emergency Relief: ₹999\n\n🎉 *Grand Opening Offer:* Coupon code *NEWIND30* lagane par flat 30% OFF + ₹1,500 ka 3D Oral Scan bilkul FREE milega!`;
    }

    // 4. Root Canal / RCT
    if (text.includes('rct') || text.includes('root canal') || text.includes('dard') || text.includes('toothache') || text.includes('pain')) {
      return `Dentists use advanced painless computerized anesthesia (The Wand®) with rotary microscopic endodontics. Ek hi sitting me bina kisi dard ke root canal complete ho jata hai.\n\nKya aapko abhi severe pain ho raha hai? Hum emergency night slot book kar sakte hain!`;
    }

    // 5. Aligners / Braces
    if (text.includes('aligner') || text.includes('invisalign') || text.includes('braces') || text.includes('terhe') || text.includes('crooked')) {
      return `Hum AI-powered invisible clear aligners provide karte hain jo bilkul transparent hote hain aur metal brackets ki tarah dikhte nahi hain. Time duration: 6 se 9 mahine.\n\nAapko free 3D smile simulation scan provide kiya jayega!`;
    }

    // 6. Direct Booking intent
    if (text.includes('book') || text.includes('appointment') || text.includes('slot') || text.includes('milna')) {
      // Check if user provided phone number in message
      const phoneMatch = userText.match(/\b\d{10}\b/);
      if (phoneMatch) {
        const dummyBooking = {
          id: `AUR-${Math.floor(10000 + Math.random() * 90000)}`,
          patientName: 'WhatsApp/Web Patient',
          phone: `+91 ${phoneMatch[0]}`,
          email: 'patient@auradent.com',
          service: 'Laser Teeth Whitening / Consultation',
          doctor: 'Dr. Sameer Mehra',
          date: new Date().toISOString().split('T')[0],
          time: '10:00 PM',
          address: 'Delhi NCR',
          symptoms: `Chat Consultation — ${userText}`,
          status: 'Confirmed',
          promoApplied: 'NEWIND30 (30% OFF Applied)',
          createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16)
        };

        // Live insert to Supabase!
        await addBooking(dummyBooking);

        return `✅ *Congratulations! Aapka VIP Appointment Confirmed ho gaya hai!*\n\n• Token ID: *${dummyBooking.id}*\n• Phone: ${dummyBooking.phone}\n• Time: Tonight at 10:00 PM\n• Address: Inderlok Near Metro Station, Delhi\n\nData seedhe clinic ke reception aur doctor ke database me sync ho chuka hai!`;
      }

      return `Sure! Appointment book karne ke liye apna *Naam, Phone Number* aur *Preferred Time (9 PM - 6 AM)* yahan likh kar bhej dijiye.\n\nMain turant aapka slot live database me lock kar dunga!`;
    }

    // Default polite dental assistant reply
    return `Main aapki baat samajh gaya. AuraDent Studio me sabhi dental treatments (Implants, Aligners, Laser Whitening, RCT aur Night Emergency) world-class German technology se kiye jaate hain.\n\nAap apna phone number share kar sakte hain ya direct WhatsApp button click karke hamare senior doctor se baat kar sakte hain!`;
  };

  const handleSendMessage = async (e) => {
    e?.preventDefault();
    const query = inputMessage.trim();
    if (!query) return;

    // Add user message
    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: query,
      time: 'Just now'
    };
    setMessages((prev) => [...prev, userMsg]);
    setInputMessage('');
    setIsTyping(true);

    // AI typing delay
    setTimeout(async () => {
      const replyText = await generateAiReply(query);
      const aiMsg = {
        id: Date.now() + 1,
        sender: 'ai',
        text: replyText,
        time: 'Just now'
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 800);
  };

  const handleSendPrompt = (promptText) => {
    setInputMessage(promptText);
    setTimeout(() => {
      handleSendMessage();
    }, 100);
  };

  const handleOpenWhatsAppChat = () => {
    const lastMsg = messages[messages.length - 1]?.text || 'Hello AuraDent Studio';
    const cleanText = `Hello AuraDent Studio, I was chatting with your AI Receptionist on the website:\n\n"${lastMsg.slice(0, 150)}..."\n\nPlease confirm my dental appointment inquiry.`;
    const url = `https://wa.me/${CLINIC_INFO.whatsapp}?text=${encodeURIComponent(cleanText)}`;
    window.open(url, '_blank');
  };

  return (
    <>
      {/* Floating Action Trigger Bar (Bottom Right) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 font-sans">
        
        {/* Interactive AI Chat & WhatsApp Panel */}
        {isOpen && (
          <div className="w-[92vw] sm:w-96 bg-white rounded-3xl shadow-2xl border border-sky-100 overflow-hidden mb-2 animate-fade-in text-slate-800 flex flex-col h-[520px]">
            
            {/* Header with Luxury Sky-Blue Gradient */}
            <div className="bg-gradient-to-r from-sky-600 via-sky-500 to-sky-700 text-white p-4 shrink-0 shadow-md">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="relative">
                    <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white font-bold border border-white/20">
                      <Bot className="w-6 h-6 text-white" />
                    </div>
                    <span className="w-3 h-3 rounded-full bg-emerald-400 ring-2 ring-sky-700 absolute -bottom-0.5 -right-0.5 animate-pulse" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h4 className="font-extrabold text-sm text-white">Dental AI Receptionist</h4>
                      <span className="text-[9px] bg-white/20 text-sky-100 font-bold px-1.5 py-0.5 rounded-full uppercase">
                        24/7 Live
                      </span>
                    </div>
                    <p className="text-[11px] text-sky-100">AuraDent Studio • WhatsApp Automation Active</p>
                  </div>
                </div>
                
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Mode Switcher Tabs */}
              <div className="grid grid-cols-2 gap-1.5 bg-black/20 p-1 rounded-xl text-xs font-semibold">
                <button
                  onClick={() => setActiveTab('chat')}
                  className={`py-1.5 rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                    activeTab === 'chat'
                      ? 'bg-white text-sky-700 shadow-sm'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp & AI Chat</span>
                </button>
                <button
                  onClick={() => setActiveTab('voice')}
                  className={`py-1.5 rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                    activeTab === 'voice'
                      ? 'bg-white text-sky-700 shadow-sm'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>AI Voice Call Agent</span>
                </button>
              </div>
            </div>

            {/* TAB 1: Chat & WhatsApp Assistant */}
            {activeTab === 'chat' && (
              <>
                {/* Messages Body */}
                <div className="flex-1 p-4 overflow-y-auto space-y-3.5 bg-slate-50 text-xs">
                  {messages.map((m) => (
                    <div
                      key={m.id}
                      className={`flex gap-2 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      {m.sender === 'ai' && (
                        <div className="w-7 h-7 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center shrink-0 mt-0.5">
                          <Bot className="w-4 h-4" />
                        </div>
                      )}
                      <div
                        className={`max-w-[82%] p-3 rounded-2xl whitespace-pre-line leading-relaxed shadow-sm ${
                          m.sender === 'user'
                            ? 'bg-sky-600 text-white rounded-br-none'
                            : 'bg-white text-slate-800 rounded-bl-none border border-slate-200'
                        }`}
                      >
                        {m.text}
                      </div>
                    </div>
                  ))}

                  {isTyping && (
                    <div className="flex items-center gap-2 text-slate-500 text-xs">
                      <div className="w-7 h-7 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center shrink-0">
                        <Bot className="w-4 h-4" />
                      </div>
                      <div className="bg-white p-3 rounded-2xl rounded-bl-none border border-slate-200 flex items-center gap-1.5 shadow-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-bounce" />
                        <span className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-bounce delay-100" />
                        <span className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-bounce delay-200" />
                      </div>
                    </div>
                  )}

                  <div ref={messagesEndRef} />
                </div>

                {/* Quick Prompts Carousel */}
                <div className="px-3 py-2 bg-white border-t border-slate-100 flex gap-1.5 overflow-x-auto no-scrollbar">
                  {[
                    '⏰ Clinic Timings?',
                    '📍 Address & Metro Map',
                    '💰 Teeth Whitening Cost',
                    '🦷 Painless RCT Info',
                    '📅 Book Appointment'
                  ].map((p, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSendPrompt(p)}
                      className="whitespace-nowrap text-[10px] bg-slate-100 hover:bg-sky-50 text-slate-700 hover:text-sky-700 font-medium px-2.5 py-1 rounded-lg border border-slate-200 transition-colors"
                    >
                      {p}
                    </button>
                  ))}
                </div>

                {/* WhatsApp Direct Action Bar */}
                <div className="px-3 py-1.5 bg-emerald-50 border-t border-emerald-100 flex items-center justify-between text-[11px]">
                  <span className="text-emerald-800 font-semibold flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    WhatsApp Number: +91 7275478585
                  </span>
                  <button
                    onClick={handleOpenWhatsAppChat}
                    className="text-emerald-700 hover:text-emerald-900 font-bold underline flex items-center gap-0.5"
                  >
                    <span>Open in WhatsApp</span>
                    <ExternalLink className="w-3 h-3" />
                  </button>
                </div>

                {/* Input Field */}
                <form onSubmit={handleSendMessage} className="p-3 bg-white border-t border-slate-100 flex gap-2">
                  <input
                    type="text"
                    placeholder="Type in Hindi or English (e.g. Appointment book karna hai)..."
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    className="flex-1 px-3 py-2 text-xs bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500 text-slate-800"
                  />
                  <button
                    type="submit"
                    className="w-9 h-9 rounded-xl bg-sky-600 hover:bg-sky-500 text-white flex items-center justify-center transition-colors shadow-md shrink-0"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </>
            )}

            {/* TAB 2: AI Voice Call Automation */}
            {activeTab === 'voice' && (
              <div className="flex-1 p-5 overflow-y-auto bg-slate-50 flex flex-col justify-between text-xs space-y-4">
                <div className="space-y-4">
                  
                  {/* Hero Badge */}
                  <div className="bg-gradient-to-br from-slate-900 to-sky-950 text-white p-4 rounded-2xl border border-sky-800/50 shadow-md">
                    <div className="flex items-center gap-2 text-sky-400 font-bold mb-1">
                      <Volume2 className="w-4 h-4" />
                      <span>24/7 AI Voice Receptionist Active</span>
                    </div>
                    <p className="text-[11px] text-slate-300 leading-relaxed">
                      Jab patient normal phone call lagayega, AI assistant seedhe call attend karega aur Hindi ya English me baat karke consultation book karega.
                    </p>
                  </div>

                  {/* Call Details Card */}
                  <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3">
                    <div className="flex items-center justify-between text-xs pb-2 border-b border-slate-100">
                      <span className="text-slate-500 font-semibold">Clinic Hotline Number:</span>
                      <span className="font-mono font-bold text-sky-700 text-sm">{CLINIC_INFO.phoneDisplay}</span>
                    </div>

                    <div className="space-y-2 text-[11px] text-slate-600">
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 mt-0.5 shrink-0" />
                        <span><strong>Hindi & English Voice AI:</strong> Patient ke sawalo ka accurate jawab deta hai.</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 mt-0.5 shrink-0" />
                        <span><strong>Night Emergency Routing:</strong> 9 PM - 6 AM emergency cases ko priority par leta hai.</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 mt-0.5 shrink-0" />
                        <span><strong>Auto Database Sync:</strong> Call pe book hote hi Supabase table me save hota hai.</span>
                      </div>
                    </div>
                  </div>

                </div>

                {/* Direct Call Button */}
                <div className="pt-2">
                  <a
                    href={`tel:${CLINIC_INFO.phone}`}
                    className="w-full py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-600/30 flex items-center justify-center gap-2 transition-all active:scale-[0.99]"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Dial Hotline (+91 72754 78585)</span>
                  </a>
                  <p className="text-center text-[10px] text-slate-500 mt-1.5">
                    Toll-free routing • Connects instantly with AuraDent Desk
                  </p>
                </div>
              </div>
            )}

          </div>
        )}

        {/* Action Trigger Buttons */}
        <div className="flex items-center gap-3">
          
          {/* Emergency Night Call Pill */}
          <a
            href={`tel:${CLINIC_INFO.phone}`}
            className="flex items-center gap-2 bg-slate-900 text-white text-xs font-bold px-4 py-3 rounded-full border border-sky-400/30 shadow-xl hover:bg-slate-800 transition-all group"
            title="Emergency Night Call"
          >
            <div className="w-6 h-6 rounded-full bg-rose-500 text-white flex items-center justify-center animate-pulse">
              <Phone className="w-3.5 h-3.5" />
            </div>
            <span className="hidden sm:inline font-semibold">Call +91 7275478585</span>
          </a>

          {/* AI WhatsApp & Chat Floating Trigger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="w-14 h-14 rounded-full bg-gradient-to-tr from-emerald-600 via-emerald-500 to-sky-500 hover:from-emerald-500 hover:to-sky-400 text-white flex items-center justify-center shadow-2xl shadow-emerald-500/40 hover:scale-110 active:scale-95 transition-all relative"
            title="Chat with Dental AI Receptionist"
          >
            <Bot className="w-7 h-7 text-white" />
            <span className="w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-white absolute top-0 right-0 animate-ping" />
          </button>

        </div>

      </div>
    </>
  );
}
