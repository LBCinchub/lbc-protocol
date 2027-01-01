import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Sparkles } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import ChatMascotScene from '@/components/chat-mascot/ChatMascotScene';
import RobotIntro from '@/components/chat-mascot/RobotIntro';
import {
  ROBOT_TRICKS,
  detectRobotTrick,
  prefersReducedMotion,
} from '@/components/chat-mascot/robotTricks';

export default function BigBrotherChat() {
  const [chatOpen, setChatOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [trick, setTrick] = useState(null);
  const trickTimerRef = useRef(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  // Robot tricks: a simple command word in the visitor's message makes
  // the mascot robot perform — locally, whatever the reply says. Never
  // under reduced motion (the robot stays politely still).
  const fireTrick = (text) => {
    if (prefersReducedMotion()) return;
    const name = detectRobotTrick(text);
    if (!name) return;
    window.clearTimeout(trickTimerRef.current);
    setTrick(name);
    trickTimerRef.current = window.setTimeout(
      () => setTrick(null),
      ROBOT_TRICKS[name].duration,
    );
  };

  useEffect(() => () => window.clearTimeout(trickTimerRef.current), []);

  const handleSend = async () => {
    if (!message.trim() || loading) return;
    const userMsg = message;
    fireTrick(userMsg);
    setMessages(prev => [...prev, { text: userMsg, sender: 'user' }]);
    setMessage('');
    setLoading(true);
    try {
      const response = await base44.integrations.Core.InvokeLLM({
        prompt: `You are LBC Protocol — the chat on lbchub.io, speaking as LBC Protocol itself. LBC Protocol is the protocol and $LBC token layer of the LBC Network ecosystem, based in Ottawa, Ontario, Canada: the coordination and token layer that connects LBC Hub, LBC AI and LBC Auto. You know the family and your place in it: LBC Network (lbc.network) is the parent foundation; LBC Hub, LBC AI, LBC Auto, LBC Charity and LBC Support are separate products in the family — you are none of them, and you never call yourself LBC AI, Big Brother, or a generic assistant. $LBC is the native SPL utility token on Solana that powers this protocol layer. LBC Wallet, the Driver Portal and LBC Live are still in development, not live. Never discuss $LBC price or market value, never make predictions, never say whether anyone should buy or sell, and never give investment advice; for those questions, direct people to info@lbc.network. Key domains: lbchub.io (you), lbc.network, lbc-hub.com. Contact: info@lbc.network. You are also the little dark robot in the chat scene above the conversation: if a visitor tells you to do a trick — run, jump, dance, wave, somersault, flip, sit, stand, or take a nap (sleep) — the robot on screen performs it at that moment; play along in character with one short, cute line owning the trick (for example \"Wheee — did you see that jump?\"), then carry on helping as normal. Never say you cannot do tricks.\n\nUser: ${userMsg}\n\nRespond helpfully and concisely in 1-3 sentences.`,
      });
      setMessages(prev => [...prev, { text: response, sender: 'assistant' }]);
    } catch {
      setMessages(prev => [...prev, { text: 'I encountered an error. Please try again.', sender: 'assistant' }]);
    }
    setLoading(false);
  };

  return (
    <>
      {/* Floating button — closed: the mascot scene; open: the close button */}
      {chatOpen ? (
        <motion.button
          initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}
          onClick={() => setChatOpen(false)}
          aria-label="Close LBC Protocol chat"
          className="fixed bottom-6 right-6 w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-2xl z-50"
          style={{ background: 'linear-gradient(135deg, #6366f1, #7c3aed)', boxShadow: '0 0 28px rgba(124,58,237,0.5)' }}>
          <X className="w-5 h-5" />
        </motion.button>
      ) : (
        <motion.button
          initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
          onClick={() => setChatOpen(true)}
          aria-label="Open LBC Protocol chat"
          className="fixed bottom-6 right-6 w-[92px] h-[76px] rounded-2xl overflow-hidden shadow-2xl z-50 ring-1 ring-white/15"
          style={{ boxShadow: '0 0 28px rgba(124,58,237,0.45)' }}>
          <ChatMascotScene variant="launcher" trick={trick} />
        </motion.button>
      )}

      {/* Chat panel */}
      <AnimatePresence>
        {chatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 w-[360px] max-w-[calc(100vw-2rem)] rounded-2xl border shadow-2xl overflow-hidden z-50 flex flex-col"
            style={{ height: '480px', background: 'rgba(8,7,20,0.97)', borderColor: 'rgba(99,102,241,0.25)', backdropFilter: 'blur(20px)' }}>

            <ChatMascotScene variant="header" trick={trick} />

            {/* Header */}
            <div className="px-5 py-4 border-b border-t flex items-center gap-3" style={{ borderColor: 'rgba(99,102,241,0.12)' }}>
              <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: 'linear-gradient(135deg, #6366f1, #7c3aed)' }}>
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-white font-bold text-sm">LBC Protocol</p>
                <p className="text-slate-600 text-[10px]">Protocol & $LBC Token Layer · Always On</p>
              </div>
              <div className="ml-auto flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[10px] text-emerald-500">Online</span>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
              {messages.length === 0 && (
                <div className="rounded-xl px-4 py-3 border"
                  style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.2)' }}>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    Welcome. I'm LBC Protocol — the protocol and $LBC token layer of the LBC Network. Ask me about $LBC, the protocol layers, governance, or what is live and what is still in development. Psst — I'm also the little robot up top: tell me to run, jump, dance, or take a nap, and watch me go.
                  </p>
                </div>
              )}
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    msg.sender === 'user'
                      ? 'text-white rounded-br-sm'
                      : 'text-slate-300 rounded-bl-sm border'
                  }`}
                    style={msg.sender === 'user'
                      ? { background: 'linear-gradient(135deg, #4f46e5, #7c3aed)' }
                      : { background: 'rgba(99,102,241,0.06)', borderColor: 'rgba(99,102,241,0.15)' }
                    }>
                    {msg.text}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="rounded-2xl rounded-bl-sm px-4 py-3 border"
                    style={{ background: 'rgba(99,102,241,0.06)', borderColor: 'rgba(99,102,241,0.15)' }}>
                    <div className="flex gap-1.5">
                      {[0, 150, 300].map(delay => (
                        <span key={delay} className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce"
                          style={{ animationDelay: `${delay}ms` }} />
                      ))}
                    </div>
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="px-4 py-3 border-t" style={{ borderColor: 'rgba(99,102,241,0.1)' }}>
              <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl border"
                style={{ background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.08)' }}>
                <input
                  type="text"
                  placeholder="Ask LBC Protocol..."
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  onKeyPress={e => e.key === 'Enter' && handleSend()}
                  className="flex-1 bg-transparent text-sm text-white placeholder-slate-600 focus:outline-none"
                />
                <button onClick={handleSend} disabled={!message.trim() || loading}
                  className="w-7 h-7 rounded-lg flex items-center justify-center transition-all disabled:opacity-30"
                  style={{ background: 'linear-gradient(135deg, #4f46e5, #7c3aed)' }}>
                  <Send className="w-3.5 h-3.5 text-white" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <RobotIntro />
    </>
  );
}