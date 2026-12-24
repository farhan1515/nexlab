'use client';
import { useState, useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const faqs = [
    {
        q: "How much does it cost to work with NexLab?",
        a: "Websites start at $499 CAD, WhatsApp and message automation at $350 CAD, an AI receptionist at $750 CAD, custom AI automation at $500 CAD per workflow and mobile apps at $2,500 CAD. The first 15-minute chat is free, and you get a fixed written quote before any paid work begins."
    },
    {
        q: "Do you work with businesses outside Windsor?",
        a: "Yes. We are based in Windsor, Ontario and work remotely with businesses in Toronto, across Ontario, the rest of Canada and the United States."
    },
    {
        q: "I am not technical. Can you still help me?",
        a: "Yes. You do not need a technical plan. Tell us what is not working in your own words, and we explain the options and costs in plain English."
    },
    {
        q: "I built an app with an AI tool and got stuck. Can you fix it?",
        a: "Usually yes. We review apps built with tools like Lovable, Bolt, Replit, Base44 and Cursor for free, tell you honestly whether to fix or rebuild, and quote a fixed price. Single clear fixes start at $150 CAD."
    },
    {
        q: "How can AI actually get me more leads and revenue?",
        a: "AI does not create demand by itself. It replies to every enquiry within seconds on WhatsApp, text or website chat, answers common questions and books people into your calendar while you are busy, so fewer enquiries go cold."
    },
    {
        q: "Will an AI receptionist sound like a robotic machine?",
        a: "Modern voice agents sound natural and handle everyday questions about your services, hours and prices. When the agent is unsure, it takes a message or hands the call to you."
    },
    {
        q: "What is Google & AI Search SEO?",
        a: "Customers now ask ChatGPT, Gemini and Siri for recommendations as well as searching Google. We make your business easier for all of them to find, understand and trust. Nobody can honestly guarantee a top spot, so we check regularly what they say about you."
    },
    {
        q: "Can you add AI features to my existing website?",
        a: "Yes. We can connect voice agents, WhatsApp automation and booking tools to the website you already have instead of rebuilding it."
    }
];

export default function FAQSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);
    const sectionRef = useRef<HTMLDivElement>(null);
    const answerRefs = useRef<(HTMLDivElement | null)[]>([]);

    const toggle = (i: number) => {
        setOpenIndex(openIndex === i ? null : i);
    };

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo('.faq-heading',
                { y: 40, opacity: 0 },
                {
                    y: 0, opacity: 1, duration: 0.7, ease: 'expo.out',
                    scrollTrigger: { trigger: '.faq-heading', start: 'top 85%', toggleActions: 'play none none reverse' },
                }
            );

            gsap.fromTo('.faq-item',
                { y: 30, opacity: 0 },
                {
                    y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: 'expo.out',
                    scrollTrigger: { trigger: '.faq-grid', start: 'top 85%', toggleActions: 'play none none reverse' },
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    // Split into 2 columns
    const leftIndices = faqs.map((_, i) => i).filter(i => i % 2 === 0);
    const rightIndices = faqs.map((_, i) => i).filter(i => i % 2 !== 0);

    const FAQItem = ({ index }: { index: number }) => {
        const faq = faqs[index];
        const isOpen = openIndex === index;
        const num = String(index + 1).padStart(2, '0');

        return (
            <div
                className="faq-item cursor-pointer"
                onClick={() => toggle(index)}
                role="button"
                tabIndex={0}
                aria-expanded={isOpen}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(index); } }}
                style={{
                    background: isOpen
                        ? 'linear-gradient(135deg, rgba(255,255,255,0.97) 0%, rgba(245,250,248,0.97) 100%)'
                        : 'rgba(255,255,255,0.95)',
                    borderRadius: '14px',
                    overflow: 'hidden',
                    transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
                    boxShadow: isOpen
                        ? '0 4px 24px rgba(0, 212, 170, 0.12), 0 1px 4px rgba(0,0,0,0.06)'
                        : '0 1px 4px rgba(0,0,0,0.04)',
                    border: isOpen
                        ? '1px solid rgba(0, 212, 170, 0.2)'
                        : '1px solid transparent',
                }}
            >
                {/* Question Row */}
                <div
                    className="flex items-center justify-between gap-3"
                    style={{ padding: '18px 22px' }}
                >
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                        <span
                            className="font-display"
                            style={{
                                fontWeight: 800,
                                fontSize: '0.95rem',
                                color: '#00D4AA',
                                flexShrink: 0,
                                letterSpacing: '-0.01em',
                            }}
                        >
                            {num}
                        </span>
                        <span
                            className="font-body"
                            style={{
                                fontWeight: 600,
                                fontSize: '0.9rem',
                                color: '#0f172a',
                                lineHeight: 1.45,
                            }}
                        >
                            {faq.q}
                        </span>
                    </div>
                    <span
                        style={{
                            flexShrink: 0,
                            width: '28px',
                            height: '28px',
                            borderRadius: '8px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            background: isOpen ? 'rgba(0, 212, 170, 0.1)' : 'rgba(0,0,0,0.04)',
                            color: isOpen ? '#00D4AA' : '#64748b',
                            transition: 'all 0.25s ease',
                            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        }}
                    >
                        <ChevronDown className="w-4 h-4" />
                    </span>
                </div>

                {/* Answer - animated expand */}
                <div
                    ref={(el) => { answerRefs.current[index] = el; }}
                    style={{
                        maxHeight: isOpen ? '300px' : '0px',
                        opacity: isOpen ? 1 : 0,
                        overflow: 'hidden',
                        transition: 'max-height 0.35s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.25s ease',
                    }}
                >
                    <div
                        style={{
                            padding: '0 22px 18px 22px',
                            marginLeft: '36px',
                        }}
                    >
                        <div
                            style={{
                                borderTop: '1px solid #e2e8f0',
                                paddingTop: '14px',
                            }}
                        >
                            <p
                                style={{
                                    fontFamily: "'DM Sans', sans-serif",
                                    fontSize: '0.925rem',
                                    fontWeight: 400,
                                    color: '#334155',
                                    lineHeight: 1.75,
                                    letterSpacing: '0.01em',
                                    margin: 0,
                                }}
                            >
                                {faq.a}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <section
            id="faq"
            ref={sectionRef}
            className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
            style={{ background: '#0a1628' }}
        >
            {/* Subtle Background Glow */}
            <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-primary/8 rounded-full blur-[140px] pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] bg-accent-amber/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-5xl mx-auto relative z-10">
                {/* Section Header */}
                <div className="faq-heading text-center mb-14">
                    <h2
                        className="font-display"
                        style={{
                            fontSize: 'clamp(1.85rem, 4.5vw, 3rem)',
                            fontWeight: 800,
                            color: '#ffffff',
                            marginBottom: '14px',
                            lineHeight: 1.15,
                            letterSpacing: '-0.02em',
                        }}
                    >
                        Frequently Asked{' '}
                        <span className="gradient-text">Questions</span>
                    </h2>
                    <p
                        className="font-body"
                        style={{
                            fontSize: '1.05rem',
                            color: '#8899aa',
                            maxWidth: '480px',
                            margin: '0 auto',
                            lineHeight: 1.6,
                        }}
                    >
                        Learn how our digital and AI automation solutions drive real revenue.
                    </p>
                </div>

                {/* FAQ Grid — Single dark container */}
                <div
                    className="faq-grid"
                    style={{
                        background: 'linear-gradient(160deg, #141c2e 0%, #111827 40%, #151d2f 100%)',
                        borderRadius: '24px',
                        padding: 'clamp(16px, 3.5vw, 32px)',
                        border: '1px solid rgba(255, 255, 255, 0.05)',
                        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.35)',
                    }}
                >
                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
                            gap: '12px',
                        }}
                    >
                        {/* Left Column */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {leftIndices.map((idx) => (
                                <FAQItem key={idx} index={idx} />
                            ))}
                        </div>

                        {/* Right Column */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {rightIndices.map((idx) => (
                                <FAQItem key={idx} index={idx} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
