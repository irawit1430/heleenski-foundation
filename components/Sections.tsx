
import React from 'react';
import { PrimaryButton, SecondaryButton, CauseCard, FeatureCard, BlogCard, RevealOnScroll, SmartSubmitButton, ParallaxItem, HorizontalScrollWrapper } from './UI';

const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
};

export const HeroSection: React.FC = () => (
    <div id="home" className="sticky top-0 z-0 h-screen bg-[#592714] text-white overflow-hidden flex items-center min-h-[600px]">
        {/* Deep Flat Background Elements: Gradient Blobs */}
        <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
            <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-primary rounded-full mix-blend-screen filter blur-[80px] opacity-30 animate-blob"></div>
            <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-accent-dark rounded-full mix-blend-screen filter blur-[80px] opacity-30 animate-blob animation-delay-2000"></div>
            <div className="absolute top-[40%] left-[40%] transform -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-accent-light rounded-full mix-blend-overlay filter blur-[80px] opacity-20 animate-blob animation-delay-4000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 pt-16">
            <div className="grid lg:grid-cols-12 gap-8 items-center">
                {/* Balanced Kinetic Typography Section */}
                <div className="lg:col-span-8 flex flex-col justify-center perspective-1000">
                    <RevealOnScroll direction="down" delay={0}>
                        <div className="inline-block px-3 py-1.5 bg-white/10 backdrop-blur-md rounded-full border border-white/20 mb-6">
                            <span className="text-xs font-bold tracking-widest uppercase text-accent-light">Launching 2026</span>
                        </div>
                    </RevealOnScroll>
                    <h1 className="font-display font-black tracking-tighter leading-[0.9] mb-6" style={{ fontSize: 'clamp(3rem, 7vw, 5.5rem)' }}>
                        <RevealOnScroll direction="up" delay={100} className="inline-block origin-bottom">NAVIGATING</RevealOnScroll> <br />
                        <RevealOnScroll direction="up" delay={300} className="inline-block origin-bottom">
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-light to-primary drop-shadow-2xl">THE FUTURE</span>
                        </RevealOnScroll>
                    </h1>

                    <RevealOnScroll delay={500}>
                        <p className="text-lg text-white/90 max-w-lg font-light leading-relaxed mb-8 pl-4 border-l-2 border-accent-light">
                            We bridge the gap between talent and opportunity. Providing depth of knowledge and vocational mastery to the underserved youth of India.
                        </p>
                    </RevealOnScroll>

                    <RevealOnScroll delay={700}>
                        <div className="flex flex-wrap gap-4 pl-4">
                            <PrimaryButton onClick={() => scrollToSection('initiatives')} className="rounded-full shadow-lg hover:-translate-y-1 transition-all ease-out-spring py-3 px-6 text-base">
                                Our Programs
                            </PrimaryButton>
                            <button
                                onClick={() => scrollToSection('vision')}
                                className="group flex items-center gap-3 bg-white/5 hover:bg-white/10 text-white font-semibold py-3 px-6 rounded-full backdrop-blur-md border border-white/10 transition-all hover:border-white/30 text-base"
                            >
                                <span className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center group-hover:scale-110 transition-transform">
                                    <span className="material-icons text-sm">visibility</span>
                                </span>
                                The Heleenski Vision
                            </button>
                        </div>
                    </RevealOnScroll>
                </div>

                {/* 3D-style Floating Elements (Deep Flat) - Scaled down */}
                <div className="lg:col-span-4 relative hidden lg:block h-full min-h-[400px]">
                    <RevealOnScroll direction="left" delay={800} className="absolute top-10 right-4 z-10">
                        <div className="w-56 h-72 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-2xl border border-white/20 shadow-2xl transform rotate-6 flex flex-col p-5 justify-between transition-transform hover:rotate-3 duration-500">
                            <div className="h-32 rounded-xl bg-white/10 mb-4 overflow-hidden relative group">
                                <img src="/assets/manta-ray-philosophy.png" className="object-contain w-full h-full opacity-90 group-hover:scale-110 transition-transform duration-700 invert mix-blend-screen" alt="Manta Ray" loading="lazy" />
                            </div>
                            <div>
                                <div className="flex items-center gap-2 mb-2">
                                    <span className="material-icons text-accent-light text-sm">explore</span>
                                    <span className="text-[10px] font-bold tracking-widest uppercase text-white/60">Guided Path</span>
                                </div>
                                <h3 className="text-xl font-bold leading-tight">Navigating Success</h3>
                            </div>
                        </div>
                    </RevealOnScroll>
                </div>
            </div>
        </div>
    </div>
);

export const PartnersSection: React.FC = () => (
    <section className="py-8 bg-surface-light border-b border-gray-100 dark:bg-surface-dark dark:border-gray-800">
        <div className="max-w-6xl mx-auto px-6 text-center">
            <RevealOnScroll direction="right">
                <p className="text-xs font-bold text-text-muted-light dark:text-text-muted-dark uppercase tracking-widest mb-6">Future Partners & Educational Frameworks</p>
                <div className="flex flex-wrap justify-center items-center gap-6 md:gap-12 opacity-60 hover:opacity-100 transition-opacity duration-300 transform scale-90 md:scale-100">
                    <span className="text-lg font-black text-gray-400 font-display">EDUTECH<span className="text-primary">.</span>INDIA</span>
                    <span className="text-lg font-bold text-gray-400 font-sans tracking-tight">Skill<span className="font-light">India</span></span>
                    <span className="text-lg font-black text-gray-400 font-serif">Global<span className="italic">Giving</span></span>
                    <span className="text-lg font-bold text-gray-400">UN<span className="text-blue-400">ICEF</span> <span className="text-[10px] align-top">Alignment</span></span>
                    <span className="text-lg font-black text-gray-400 font-display">BIHAR<span className="text-primary">.</span>GOV</span>
                </div>
            </RevealOnScroll>
        </div>
    </section>
);

export const AboutSection: React.FC = () => (
    <section id="about" className="py-16 md:py-20 bg-surface-light dark:bg-surface-dark relative overflow-hidden rounded-t-[3rem]">
        {/* Subtle background decoration */}
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
            <div className="absolute top-20 left-20 w-64 h-64 bg-primary rounded-full filter blur-3xl"></div>
        </div>

        <div className="max-w-6xl mx-auto px-6 relative z-10">
            <div className="flex flex-col md:flex-row gap-12 items-center">
                <div className="md:w-1/2">
                    <RevealOnScroll direction="right">
                        <div className="relative max-w-lg mx-auto group">
                            {/* Sketch Effect Image */}
                            {/* We use mix-blend-multiply to make the white background of the sketch transparent on light mode */}
                            {/* We use invert + mix-blend-screen to make the black lines white and transparent bg on dark mode */}
                            <img
                                alt="A majestic Manta Ray Sketch"
                                className="w-full h-auto object-contain mix-blend-multiply dark:mix-blend-screen dark:invert grayscale contrast-125 opacity-90 group-hover:opacity-100 transition-opacity duration-500 transform group-hover:scale-105"
                                src="/assets/manta-ray-philosophy.png"
                                loading="lazy"
                            />

                            <div className="absolute -bottom-6 -right-4 bg-white/80 dark:bg-surface-dark/80 backdrop-blur-sm p-4 rounded-xl shadow-lg z-20 max-w-[200px] border border-gray-100 dark:border-gray-700">
                                <p className="font-display text-lg font-bold text-primary mb-1">The Manta Ray</p>
                                <p className="text-[10px] text-text-muted-light dark:text-text-muted-dark font-medium leading-tight">Master of navigation, gliding with grace and purpose.</p>
                            </div>
                        </div>
                    </RevealOnScroll>
                </div>
                <div className="md:w-1/2">
                    <RevealOnScroll direction="left">
                        <div className="inline-block px-3 py-1 bg-primary/10 text-primary font-bold rounded-full text-[10px] tracking-widest mb-3">OUR PHILOSOPHY</div>
                        <h2 className="font-display text-3xl md:text-5xl font-bold text-text-light dark:text-text-dark leading-none mb-6">
                            Depth. Grace. <span className="text-primary">Direction.</span>
                        </h2>
                    </RevealOnScroll>
                    <RevealOnScroll delay={200} direction="left">
                        <p className="text-lg text-text-muted-light dark:text-text-muted-dark mb-4 leading-relaxed">
                            You might ask, why a Manta Ray? In nature, the Ray is a master of navigation. It glides through the deepest, most complex waters with grace and purpose.
                        </p>
                    </RevealOnScroll>
                    <RevealOnScroll delay={300} direction="left">
                        <p className="text-base md:text-lg text-text-light dark:text-text-dark font-medium border-l-4 border-primary pl-4">
                            At the Heleenski Foundation, we believe education is that navigation tool. We teach students to navigate the currents of the modern economy.
                        </p>
                    </RevealOnScroll>
                </div>
            </div>
        </div>
    </section>
);

import { useNavigate } from 'react-router-dom';

export const CausesSection: React.FC = () => {
    const navigate = useNavigate();
    return (
        <section id="initiatives" className="py-16 md:py-20 bg-background-light dark:bg-background-dark">
            <div className="max-w-6xl mx-auto px-6">
                <RevealOnScroll>
                    <div className="flex flex-col md:flex-row justify-between items-end mb-10">
                        <div>
                            <h2 className="font-display text-3xl md:text-4xl font-bold mb-2">Our Initiatives</h2>
                            <p className="text-text-muted-light dark:text-text-muted-dark text-base max-w-md">World-class educational infrastructure and vocational training.</p>
                        </div>
                        <button onClick={() => navigate('/initiatives')} className="hidden md:block text-primary font-bold hover:text-accent-dark transition-colors flex items-center gap-2 group bg-white dark:bg-surface-dark px-5 py-2.5 rounded-full shadow-sm hover:shadow-md border border-gray-100 dark:border-gray-800 text-sm">
                            View Details <span className="material-icons transform group-hover:translate-x-1 transition-transform text-sm">arrow_forward</span>
                        </button>
                    </div>
                </RevealOnScroll>

                <div className="grid md:grid-cols-3 gap-6">
                    {[
                        { img: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=800&auto=format&fit=crop", title: "Academic Excellence", label: "K-12 & Higher Ed", desc: "Establishing and managing primary schools and colleges that prioritize critical thinking over rote learning." },
                        { img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800&auto=format&fit=crop", title: "Vocational Mastery", label: "Job-Ready Skills", desc: "State-of-the-art skill development centers focusing on technology, trade, and employability." },
                        { img: "https://images.unsplash.com/photo-1544027993-37dbfe43562a?q=80&w=800&auto=format&fit=crop", title: "Civic Leadership", label: "Community Impact", desc: "Seminars and literacy workshops designed to empower women and youth in economically weaker sections." }
                    ].map((item, index) => (
                        <RevealOnScroll key={index} delay={index * 150}>
                            <div className="group rounded-2xl overflow-hidden bg-surface-light dark:bg-surface-dark shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 h-full flex flex-col border border-gray-100 dark:border-gray-800">
                                <div className="h-48 md:h-60 overflow-hidden relative">
                                    <img src={item.img} className="w-full h-full object-cover transition-transform duration-700 ease-organic group-hover:scale-110" alt={item.label} loading="lazy" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                                    <div className="absolute bottom-3 left-4">
                                        <span className="bg-white/20 backdrop-blur-md text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide border border-white/30">{item.label}</span>
                                    </div>
                                </div>
                                <div className="p-6 flex flex-col flex-grow">
                                    <h3 className="font-display text-xl font-bold mb-2">{item.title}</h3>
                                    <p className="text-sm text-text-muted-light dark:text-text-muted-dark mb-4 flex-grow leading-relaxed">{item.desc}</p>
                                    <button onClick={() => navigate('/initiatives')} className="text-primary text-sm font-bold hover:underline flex items-center gap-1 group/btn mt-auto">
                                        Learn more <span className="material-icons text-xs transition-transform group-hover/btn:translate-x-1">arrow_forward</span>
                                    </button>
                                </div>
                            </div>
                        </RevealOnScroll>
                    ))}
                </div>
            </div>
        </section>
    );
};

export const VolunteerSection: React.FC = () => (
    <section id="volunteer" className="py-16 md:py-20 bg-surface-light dark:bg-surface-dark">
        <div className="max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-10 items-center">
                <div>
                    <RevealOnScroll>
                        <h2 className="font-display text-3xl md:text-5xl font-black leading-tight mb-4">
                            Be the <span className="text-primary">Current</span> That Pushes Them Forward.
                        </h2>
                    </RevealOnScroll>
                    <RevealOnScroll delay={200}>
                        <p className="mt-2 text-lg text-text-muted-light dark:text-text-muted-dark leading-relaxed">
                            Whether through partnership, volunteering, or donation, your support builds the infrastructure of hope.
                        </p>
                    </RevealOnScroll>
                    <RevealOnScroll delay={400}>
                        <div className="mt-6 flex flex-wrap gap-3">
                            <PrimaryButton className="rounded-full py-3 px-6 text-base">Join the Faculty</PrimaryButton>
                            <SecondaryButton className="rounded-full py-3 px-6 text-base">Invest in a Student</SecondaryButton>
                        </div>
                    </RevealOnScroll>
                </div>
                <div className="relative">
                    <RevealOnScroll direction="left" delay={300}>
                        <div className="absolute inset-0 bg-accent-light rounded-full opacity-20 transform translate-x-4 translate-y-4 filter blur-2xl animate-pulse"></div>
                        <img alt="Volunteers teaching" className="relative rounded-2xl shadow-xl w-full max-h-[400px] object-cover transform transition-transform hover:scale-[1.01]" src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=800&auto=format&fit=crop" loading="lazy" />
                    </RevealOnScroll>
                </div>
            </div>
        </div>
    </section>
);

export const WhyUsSection: React.FC = () => (
    <section id="vision" className="py-16 md:py-20 bg-background-light dark:bg-background-dark">
        <div className="max-w-6xl mx-auto px-6">
            {/* Bento Grid Layout - Compacted */}
            <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-4 auto-rows-[minmax(200px,auto)]">

                {/* 1. Main Vision Block (Wide) */}
                <div className="md:col-span-2">
                    <RevealOnScroll className="h-full">
                        <div className="bg-white dark:bg-surface-dark p-8 md:p-10 rounded-2xl shadow-sm border border-border-light dark:border-border-dark flex flex-col justify-center h-full">
                            <div className="inline-block px-2 py-0.5 bg-accent-light/20 text-accent-dark font-bold rounded-full text-[10px] tracking-widest mb-3 w-fit">VISION</div>
                            <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold mb-2 leading-tight">
                                "To create a society where the depth of one's potential—not the depth of their pockets—determines their future."
                            </h2>
                        </div>
                    </RevealOnScroll>
                </div>

                {/* 2. Visual / Image Block (Vertical) */}
                <div className="md:row-span-2">
                    <RevealOnScroll delay={200} className="h-full">
                        <div className="relative rounded-2xl overflow-hidden shadow-md group h-full min-h-[250px] border border-gray-100 dark:border-gray-800">
                            <img
                                alt="Indian students studying"
                                src="https://images.unsplash.com/photo-1491841550275-ad7854e35ca6?q=80&w=800&auto=format&fit=crop"
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                loading="lazy"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                            <div className="absolute bottom-0 left-0 p-6">
                                <span className="material-icons text-white text-3xl mb-1">auto_stories</span>
                                <h3 className="text-white text-xl font-bold">Empowering<br />Self-Reliance.</h3>
                            </div>
                        </div>
                    </RevealOnScroll>
                </div>

                {/* 3. Mission Block (Colored) */}
                <div className="md:col-span-1">
                    <RevealOnScroll delay={400} className="h-full">
                        <div className="bg-primary text-white p-6 rounded-2xl shadow-md flex flex-col justify-between group hover:scale-[1.01] transition-transform cursor-default h-full">
                            <div className="bg-white/20 w-10 h-10 rounded-full flex items-center justify-center mb-2">
                                <span className="material-icons text-xl">flag</span>
                            </div>
                            <div>
                                <p className="text-[10px] font-bold tracking-widest opacity-80 mb-1">MISSION</p>
                                <p className="text-base font-medium leading-snug">
                                    To establish world-class educational infrastructure and vocational training ecosystems.
                                </p>
                            </div>
                        </div>
                    </RevealOnScroll>
                </div>

                {/* 4. Stat/Info Block (Clean) */}
                <div className="md:col-span-1">
                    <RevealOnScroll delay={600} className="h-full">
                        <div className="bg-surface-light dark:bg-surface-dark border border-gray-200 dark:border-gray-700 p-6 rounded-2xl shadow-sm flex flex-col justify-between group hover:border-primary/50 transition-colors h-full">
                            <div className="bg-accent-light/30 text-accent-dark w-10 h-10 rounded-full flex items-center justify-center mb-2">
                                <span className="material-icons text-xl">event</span>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold mb-0.5">2026</h3>
                                <p className="text-sm text-text-muted-light dark:text-text-muted-dark font-medium">Official Launch & Campus Inauguration</p>
                            </div>
                        </div>
                    </RevealOnScroll>
                </div>

            </div>
        </div>
    </section>
);

export const ImpactSection: React.FC = () => (
    <section id="impact" className="py-16 md:py-20 bg-surface-light dark:bg-surface-dark">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
                <RevealOnScroll>
                    <div className="inline-block px-3 py-1 bg-primary/10 text-primary font-bold rounded-full text-[10px] tracking-widest mb-4">OUR ROADMAP</div>
                    <h2 className="font-display text-3xl md:text-5xl font-black leading-none mb-4">Our Goals <br />for 2026</h2>
                </RevealOnScroll>
                <RevealOnScroll delay={200}>
                    <p className="text-base text-text-muted-light dark:text-text-muted-dark mb-6">
                        We are laying the foundation for systemic change. Here are our targets for the first operational year.
                    </p>
                    <div className="grid grid-cols-2 gap-6 mt-4 border-b border-gray-100 pb-6 mb-6">
                        <div>
                            <span className="material-icons text-primary mb-2">map</span>
                            <p className="text-lg font-bold text-text-light dark:text-text-dark">Strategic Hubs</p>
                            <p className="text-xs text-text-muted-light dark:text-text-muted-dark">Targeting underserved regions</p>
                        </div>
                        <div>
                            <span className="material-icons text-primary mb-2">groups</span>
                            <p className="text-lg font-bold text-text-light dark:text-text-dark">Scalable Impact</p>
                            <p className="text-xs text-text-muted-light dark:text-text-muted-dark">Building capacity for thousands</p>
                        </div>
                        <div>
                            <span className="material-icons text-primary mb-2">work</span>
                            <p className="text-lg font-bold text-text-light dark:text-text-dark">Career Focused</p>
                            <p className="text-xs text-text-muted-light dark:text-text-muted-dark">Skill-to-work pipeline</p>
                        </div>
                        <div>
                            <span className="material-icons text-primary mb-2">public</span>
                            <p className="text-lg font-bold text-text-light dark:text-text-dark">Holistic Growth</p>
                            <p className="text-xs text-text-muted-light dark:text-text-muted-dark">Community-led development</p>
                        </div>
                    </div>
                </RevealOnScroll>
            </div>
            <div className="relative order-1 md:order-2 group">
                <RevealOnScroll direction="left" delay={300}>
                    <img alt="Teaching and learning" className="rounded-2xl w-full shadow-xl transition-transform duration-500 group-hover:scale-[1.01] border border-gray-100 max-h-[400px] object-contain bg-white dark:bg-surface-dark" src="/assets/roadmap-teaching.png" loading="lazy" />
                </RevealOnScroll>

                {/* Floating Stats Card */}
                <div className="absolute -bottom-6 -left-6 md:-left-8 z-10">
                    <RevealOnScroll direction="up" delay={600}>
                        <div className="bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-[0_15px_30px_rgba(0,0,0,0.1)] flex items-center space-x-3 border border-white/50 backdrop-blur-sm max-w-xs transition-transform hover:-translate-y-1">
                            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                                <span className="material-icons text-green-600 text-2xl">rocket_launch</span>
                            </div>
                            <div>
                                <p className="font-bold text-base text-text-light dark:text-text-dark leading-tight">Future Ready</p>
                                <p className="text-[10px] font-bold text-primary">Launching 2026</p>
                            </div>
                        </div>
                    </RevealOnScroll>
                </div>
            </div>
        </div>
    </section>
);

export const StoriesSection: React.FC = () => (
    <section id="stories" className="bg-background-light dark:bg-background-dark">
        <HorizontalScrollWrapper>
            {/* 1. Intro Card */}
            <div className="min-w-[80vw] md:min-w-[40vw] h-[60vh] md:h-[70vh] flex flex-col justify-center p-8 md:p-16 bg-surface-light dark:bg-surface-dark rounded-[3rem] shadow-xl border border-gray-100 dark:border-gray-800">
                <div className="inline-block px-3 py-1 bg-primary/10 text-primary font-bold rounded-full text-[10px] tracking-widest mb-6 w-fit">INSIGHTS & VISION</div>
                <h2 className="font-display text-4xl md:text-6xl font-black leading-none mb-6">
                    Stories of <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent-dark">Change.</span>
                </h2>
                <p className="text-lg text-text-muted-light dark:text-text-muted-dark max-w-md leading-relaxed">
                    Swipe to explore the philosophy, the people, and the impact behind the Heleenski Foundation.
                </p>
                <div className="mt-8 flex items-center gap-2 text-sm font-bold text-text-light dark:text-text-dark animate-pulse">
                    <span>Scroll Down</span>
                    <span className="material-icons">arrow_downward</span>
                </div>
            </div>

            {/* 2. Blog Cards */}
            {[
                { title: "How education transforms communities from within", date: "Coming Soon", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBqYPnyGVUUJrzWUU4EQYB5PLr2IErVsXRW_Bpq-BiqRVpKwjFm-2jb2TAuDrjA7RPgkQSog9nGNun-ptGTiREqLAbPUhH9oU_j5qOpQVPFNoI1GZzlbitFXGrb_BBNDZIqlsSU-wyovuszkLSfOdg5-UJ1sFTSYylQVKhZP_ohrAxc6GW7TH5qBBPGy9ABkXtS3CovmlQJch8VD_0vDtYSgmLTbdW4R_Z0gs4fWtaNLFbliQoEZkrg5Z0yyb_L5Zg6WhZeTa12ek8" },
                { title: "The philosophy behind the Heleenski Vision", date: "Coming Soon", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCjQy3rxH9Q9y9wZNFrCLoJwI0NVH6IJ2J2Zuy9BL6czllHHnpPQsbO9PIIollTnbrYfU8CoBo6Z7owURxBrnj8vPZwFoXJ15Bz6Gm0TpWuvPJz0jbyNYWHtd7MqRqjpqFkv6rCgqkno-1z4DBursiJkp-jnv2mElzRGu8BXAZ4WUUma5yVjZYz0Np59SzRNHp_hfHuv_vSixQlH8FeZnMMVYZdeBcnY8VyuUJwNi9UjT7EmVi5eXN8CYC3JvIXqCueoNlKbqQ_vtI" },
                { title: "Unlocking potential through vocational mastery", date: "Coming Soon", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDxK3myPMeQfcVPNH6T26kUVkFBcBGnyV5fFDn0EayoPRgJGWTP--W-n5-g-DAC3GgNuoUnr3DXxw7URhQs-zouHYkIUJETtXIVdTYy1W2PVsFbIf-UEApqMp73LNLKl1joNGjHkdTRRJFfO5g3EVKFLuAfFwr2nEjqgPKNLo4qD_fz2h8giaer90N3Opj2KGzy1B6NZ_zf9ku6omjxGdnpiJcXXCJgEretXeZXR6YNEfYTiIkcSDrG6RHPZQhjnk6gvm1rnkjZtPM" }
            ].map((post, idx) => (
                <div key={idx} className="min-w-[85vw] md:min-w-[40vw] h-[60vh] md:h-[70vh]">
                    <div className="h-full bg-surface-light dark:bg-surface-dark rounded-[3rem] overflow-hidden shadow-xl border border-gray-100 dark:border-gray-800 flex flex-col group hover:scale-[1.02] transition-transform duration-500">
                        <div className="h-3/5 overflow-hidden relative">
                            <img
                                alt={post.title}
                                className="w-full h-full object-cover transition-transform duration-700 ease-organic group-hover:scale-110"
                                src={post.img}
                                loading="lazy"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60"></div>
                        </div>
                        <div className="h-2/5 p-8 md:p-10 flex flex-col justify-between relative">
                            <div>
                                <p className="text-xs font-bold tracking-widest text-primary mb-3 uppercase">{post.date}</p>
                                <h3 className="font-display text-2xl md:text-3xl font-bold leading-tight group-hover:text-primary transition-colors">{post.title}</h3>
                            </div>
                            <button className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider hover:gap-4 transition-all">
                                Read Article <span className="material-icons text-base">arrow_forward</span>
                            </button>
                        </div>
                    </div>
                </div>
            ))}

            {/* 3. CTA Card */}
            <div className="min-w-[80vw] md:min-w-[30vw] h-[60vh] md:h-[70vh] flex items-center justify-center">
                <div className="text-center">
                    <h3 className="font-display text-3xl font-bold mb-4">Have a story<br />to tell?</h3>
                    <PrimaryButton className="rounded-full py-4 px-8 text-lg shadow-xl hover:shadow-2xl hover:-translate-y-1">
                        Share with Us
                    </PrimaryButton>
                </div>
            </div>
        </HorizontalScrollWrapper>
    </section>
);

export const DonationFormSection: React.FC = () => {
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
    };
    return (
        <section id="donate" className="py-16 md:py-20 bg-background-light dark:bg-background-dark">
            <div className="max-w-6xl mx-auto px-6">
                <RevealOnScroll>
                    <div className="grid md:grid-cols-2 gap-0 bg-surface-light dark:bg-surface-dark rounded-[2rem] overflow-hidden shadow-xl border border-gray-100 dark:border-gray-800">
                        <img alt="Volunteers working" className="h-56 md:h-full w-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCDxfP4D0beHFRD1rey8U4eSIGjJZ9du6HI_-F5n74d8CTwN4vabNcUMOUDlnANFRHUB5bQUzfrm4z0booE-YmsTTtdjrT4SXbubs-L8Qy0ATk9Hc5HK2rvCqyN1xPxMbRig58eBcLeW5rDqReWcb024xyNVaggB1K5TznIdYi-s4rpW4mntKjNZGx8M8o_YnhDa7-MkPRGa7DEs_GIi69vkOoM0XlIP_m45__lli2lEzJddQFu2hkCXmgFcsTtTZJKS6fe03HKk6Q" loading="lazy" />
                        <div className="p-8 md:p-12">
                            <h2 className="font-display text-3xl md:text-4xl font-black mb-2">Invest in a Future</h2>
                            <p className="text-primary font-bold uppercase tracking-widest text-xs mb-6">Donate Today</p>
                            <form className="space-y-4" onSubmit={handleSubmit}>
                                <div className="space-y-3">
                                    <div>
                                        <label className="block text-[10px] font-bold uppercase text-text-muted-light dark:text-text-muted-dark tracking-wider mb-1" htmlFor="name">Full Name</label>
                                        <input required className="w-full rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-transparent p-3 focus:border-primary focus:ring-0 transition-colors font-medium text-sm" id="name" type="text" placeholder="John Doe" />
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-bold uppercase text-text-muted-light dark:text-text-muted-dark tracking-wider mb-1" htmlFor="email">Email Address</label>
                                        <input required className="w-full rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-transparent p-3 focus:border-primary focus:ring-0 transition-colors font-medium text-sm" id="email" type="email" placeholder="john@example.com" />
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-bold uppercase text-text-muted-light dark:text-text-muted-dark tracking-wider mb-1" htmlFor="amount">Donation amount</label>
                                        <div className="relative">
                                            <span className="absolute left-4 top-3 text-gray-400 font-bold">$</span>
                                            <input required className="w-full rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-transparent p-3 pl-8 focus:border-primary focus:ring-0 transition-colors font-medium text-sm" id="amount" placeholder="50" type="number" />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-bold uppercase text-text-muted-light dark:text-text-muted-dark tracking-wider mb-1" htmlFor="message">Message (Optional)</label>
                                        <textarea className="w-full rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-transparent p-3 focus:border-primary focus:ring-0 transition-colors font-medium text-sm" id="message" rows={2}></textarea>
                                    </div>
                                </div>
                                <SmartSubmitButton onClick={() => { }} className="h-14" />

                                {/* Trust Signals */}
                                <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-4 border-t border-gray-100">
                                    <div className="flex items-center gap-1.5 text-[10px] text-gray-500 font-medium">
                                        <span className="material-icons text-green-600 text-xs">lock</span>
                                        256-bit SSL
                                    </div>
                                    <div className="flex items-center gap-1.5 text-[10px] text-gray-500 font-medium">
                                        <span className="material-icons text-blue-600 text-xs">verified_user</span>
                                        Transparent
                                    </div>
                                    <div className="flex items-center gap-1.5 text-[10px] text-gray-500 font-medium">
                                        <span className="material-icons text-gray-400 text-xs">receipt_long</span>
                                        Tax Deductible
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </RevealOnScroll>
            </div>
        </section>
    );
};

export const TestimonialSection: React.FC = () => (
    <section className="py-16 md:py-20 bg-surface-light dark:bg-surface-dark relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent-light opacity-10 rounded-full filter blur-3xl transform translate-x-1/2 -translate-y-1/2 animate-pulse"></div>
        <div className="max-w-6xl mx-auto px-6 text-center relative z-10">
            <RevealOnScroll>
                <button className="w-16 h-16 rounded-full bg-white dark:bg-surface-dark shadow-lg flex items-center justify-center mx-auto mb-8 group hover:scale-110 transition-transform duration-300 ease-out-spring border border-gray-100">
                    <span className="material-icons text-4xl text-primary pl-1 group-hover:text-accent-dark transition-colors">format_quote</span>
                </button>
            </RevealOnScroll>
            <RevealOnScroll delay={200}>
                <blockquote className="max-w-3xl mx-auto">
                    <p className="text-xl md:text-3xl font-display font-medium leading-tight text-text-light dark:text-text-dark">"We are building more than schools; we are building launchpads for dreams. 2026 marks the beginning of a new era for education in India."</p>
                    <footer className="mt-6 flex items-center justify-center gap-3">
                        <div className="w-8 h-0.5 bg-primary"></div>
                        <span className="font-bold text-base text-text-light dark:text-text-dark">Founder</span>
                        <span className="text-sm text-text-muted-light dark:text-text-muted-dark">• Heleenski Foundation</span>
                    </footer>
                </blockquote>
            </RevealOnScroll>
        </div>
    </section>
);

export const GallerySection: React.FC = () => (
    <section className="py-16 md:py-20 bg-background-light dark:bg-background-dark">
        <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 h-72">
                <RevealOnScroll delay={0} className="h-full">
                    <div className="h-full rounded-2xl overflow-hidden relative group border border-gray-200 dark:border-gray-800">
                        <img alt="Volunteer helping" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBq2ATQPEj6DwSgaeh-_tmkCuXmdunMQ4EZsC8ozyv6WVqQYIEKfP1BOz0sOf7PT99RtsVZyzK9HqGx2dZ6whp6NBuNN2IXcTvleKFRZmXnmnlezJe_SU0l6H1uYBPeTsYozbsYwL7-jtTOgowYU8M6Xzd0OKI3SJvRFd6JxlLR-RXGgftTgjWUN4IJAFtdg_iY-fYqFIW16vcLMaywf_UZAMJ-dFPZzSGl50o4uyvVwCi1-EMYg5-5j2MdTjtC8PikQGJPgoheUME" loading="lazy" />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                    </div>
                </RevealOnScroll>
                <RevealOnScroll delay={200} className="h-full md:col-span-2">
                    <div className="h-full rounded-2xl overflow-hidden relative group border border-gray-200 dark:border-gray-800">
                        <img alt="Students smiling" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA8KeFpsHsejz2kfhdvX5iXUNoHpTlqFHJr8CgjU3O02jocClMQpxJCDPRGX7oPJgwlUyafurl82BXIxwDUQkugyCd4_YuAHzk6Wbo9hn8Kj4u2Zbp6RO3Pz2G5a0K3OI6ZO-T-d1y-LDF85NGw0vsai_1jgp1k3lVSTIIDZY-cv_c_SeeIAr76Fn3-ud_ucgqKDWoTwFVK4YP7L1eP_pI7-9xTH1qUDr07b0GFmL7xSFRInhJVRsBU0cp7SKt_DZZrTG0OZCzYWv4" loading="lazy" />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                    </div>
                </RevealOnScroll>
                <RevealOnScroll delay={400} className="h-full">
                    <div className="h-full rounded-2xl overflow-hidden relative group border border-gray-200 dark:border-gray-800">
                        <img alt="Boy reading" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCaHPpd-laLSUsFC5QYFv10a-4kqBSrC7E_UreNvXnZP89WiJ9va0pcKVk8eJBIITEimMYjqeDOLTgAzRK6X-IE_a9JdI0UPiS-pGliuQ0VIvoW-IIfxUaZJdsJR8TyjUOHagYbwDwDCZumKsPgj-sUXh0RNaJs02PsmWPEC-x0DOis6RnfhOHBATAUfyc7eHVYrgqEBzzj6nPykdOCZZ-HMRhQSmyq-A2MCRJF_W4MfL0tAWY4MAOoRdjO6bn-ubkJi44c8vixeGI" loading="lazy" />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                    </div>
                </RevealOnScroll>
            </div>
        </div>
    </section>
);

export const NewsletterSection: React.FC = () => {
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert("Thank you for subscribing!");
    };
    return (
        <section id="newsletter" className="py-16 md:py-20">
            <div className="max-w-6xl mx-auto px-6">
                <RevealOnScroll direction="up">
                    <div className="bg-yellow-400 dark:bg-amber-600 p-8 md:p-12 rounded-[2rem] text-center text-gray-800 dark:text-white shadow-xl relative overflow-hidden transform hover:-translate-y-1 transition-transform duration-500 border border-yellow-500">
                        <div className="absolute top-0 left-0 w-full h-full bg-white/10 pattern-dots"></div>
                        <div className="relative z-10">
                            <h2 className="font-display text-3xl md:text-4xl font-black mb-3">Stay Updated</h2>
                            <p className="mb-6 max-w-lg mx-auto text-base md:text-lg font-medium opacity-90">Subscribe to our newsletter to get the latest updates on our projects.</p>
                            <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-3" onSubmit={handleSubmit}>
                                <input required className="flex-grow rounded-xl text-gray-800 border-0 shadow-md focus:ring-2 focus:ring-white p-3.5 transition-all focus:scale-105" placeholder="Enter your email" type="email" />
                                <button className="bg-gray-900 hover:bg-black text-white font-bold py-3.5 px-6 rounded-xl transition-transform hover:-translate-y-1 shadow-md active:scale-95" type="submit">Subscribe</button>
                            </form>
                        </div>
                    </div>
                </RevealOnScroll>
            </div>
        </section>
    );
};
