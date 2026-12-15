import React, { useState } from 'react';
import { Check, Copy, Send } from 'lucide-react';
import { submitContact } from '../services/api';
import { Footer } from '../components/layout/Footer';

export const ContactSection: React.FC = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
    const [copied, setCopied] = useState(false);

    const contactEmail = 'sudhir.verma@example.com';

    const handleCopyEmail = () => {
        navigator.clipboard.writeText(contactEmail);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('sending');
        try {
            await submitContact({ name, email, message });
            setStatus('sent');
            setName('');
            setEmail('');
            setMessage('');
        } catch {
            setStatus('error');
        }
    };

    return (
        <section id="contact" className="snap-slide flex flex-col justify-between bg-zinc-950">
            <div className="flex-1 grid grid-cols-1 md:grid-cols-2">
                {/* Left 50%: White Surface */}
                <div className="bg-white text-zinc-950 flex flex-col justify-center p-8 md:p-16 pt-24">
                    <p className="font-mono text-xs uppercase tracking-widest text-zinc-500 mb-3">
                        GET IN TOUCH
                    </p>
                    <h2 className="text-4xl md:text-6xl font-black tracking-tight uppercase leading-none mb-6">
                        LET&apos;S BUILD TOGETHER
                    </h2>
                    <p className="text-sm md:text-base text-zinc-700 max-w-md mb-6">
                        Open to software engineering internships, product roles, and collaborative technical builds.
                    </p>

                    <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex items-center gap-3 w-fit font-mono text-xs border border-zinc-950 px-4 py-2.5 hover:bg-zinc-950 hover:text-white transition-colors cursor-pointer"
                    >
                        <span>{contactEmail}</span>
                        {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                    </button>
                </div>

                {/* Right 50%: Black Surface — Backend-Ready Contact Form */}
                <div className="bg-zinc-950 text-white flex flex-col justify-center p-8 md:p-16 pt-24">
                    <form onSubmit={handleSubmit} className="w-full max-w-md space-y-4">
                        <div>
                            <label className="block font-mono text-xs uppercase text-zinc-400 mb-1.5">
                                Name
                            </label>
                            <input
                                type="text"
                                required
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Your name"
                                className="w-full bg-zinc-900 border border-zinc-800 px-4 py-3 text-sm text-white focus:outline-none focus:border-white"
                            />
                        </div>

                        <div>
                            <label className="block font-mono text-xs uppercase text-zinc-400 mb-1.5">
                                Email
                            </label>
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="you@domain.com"
                                className="w-full bg-zinc-900 border border-zinc-800 px-4 py-3 text-sm text-white focus:outline-none focus:border-white"
                            />
                        </div>

                        <div>
                            <label className="block font-mono text-xs uppercase text-zinc-400 mb-1.5">
                                Message
                            </label>
                            <textarea
                                rows={3}
                                required
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                placeholder="Tell me about your project or role..."
                                className="w-full bg-zinc-900 border border-zinc-800 px-4 py-3 text-sm text-white focus:outline-none focus:border-white resize-none"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={status === 'sending'}
                            className="inline-flex items-center justify-center gap-2 w-full bg-white text-black font-mono text-xs font-bold uppercase tracking-widest py-3.5 hover:bg-zinc-200 transition-colors disabled:opacity-50 cursor-pointer"
                        >
                            <span>{status === 'sending' ? 'SENDING...' : 'SEND MESSAGE'}</span>
                            <Send className="w-3.5 h-3.5" />
                        </button>

                        {status === 'sent' && (
                            <p className="font-mono text-xs text-emerald-400">
                                Message received. I will get back to you shortly.
                            </p>
                        )}
                        {status === 'error' && (
                            <p className="font-mono text-xs text-red-400">
                                Could not send message. Please try again or copy the email address.
                            </p>
                        )}
                    </form>
                </div>
            </div>

            <Footer />
        </section>
    );
};
