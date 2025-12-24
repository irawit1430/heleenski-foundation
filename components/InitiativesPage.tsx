import React from 'react';
import { Header, Footer } from './Layout';
import { RevealOnScroll } from './UI';

export const InitiativesPage: React.FC = () => {
    const initiatives = [
        {
            id: "academic-excellence",
            title: "Academic Excellence",
            subtitle: "K-12 & Higher Education",
            img: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=800&auto=format&fit=crop",
            description: "We are establishing and managing primary schools and colleges that prioritize critical thinking over rote learning. Our curriculum is designed to foster creativity, problem-solving, and a lifelong love for learning.",
            details: [
                "Modern infrastructure with smart classrooms.",
                "Teacher training programs to ensure high-quality instruction.",
                "Focus on holistic development including sports and arts.",
                "Scholarship programs for meritorious students from economically weaker sections."
            ]
        },
        {
            id: "vocational-mastery",
            title: "Vocational Mastery",
            subtitle: "Job-Ready Skills",
            img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800&auto=format&fit=crop",
            description: "Our state-of-the-art skill development centers focus on technology, trade, and employability. We aim to bridge the gap between education and employment by providing practical, industry-relevant training.",
            details: [
                "Partnerships with industry leaders for curriculum design and internships.",
                "Courses in IT, healthcare, manufacturing, and renewable energy.",
                "Soft skills training to enhance employability.",
                "Placement assistance and entrepreneurship support."
            ]
        },
        {
            id: "civic-leadership",
            title: "Civic Leadership",
            subtitle: "Community Impact",
            img: "https://images.unsplash.com/photo-1544027993-37dbfe43562a?q=80&w=800&auto=format&fit=crop",
            description: "We conduct seminars and literacy workshops designed to empower women and youth in economically weaker sections. We believe that informed and engaged citizens are the backbone of a strong democracy.",
            details: [
                "Workshops on constitutional rights and civic responsibilities.",
                "Leadership training for youth and women.",
                "Community development projects led by local volunteers.",
                "Digital literacy programs to bridge the digital divide."
            ]
        }
    ];

    return (
        <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark">
            <Header />
            <main className="flex-grow pt-20">
                {/* Hero Section */}
                <section className="relative py-20 bg-surface-light dark:bg-surface-dark overflow-hidden">
                    <div className="absolute inset-0 opacity-10 pointer-events-none">
                        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-primary rounded-full filter blur-[80px]"></div>
                        <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-accent-dark rounded-full filter blur-[80px]"></div>
                    </div>
                    <div className="max-w-6xl mx-auto px-6 relative z-10 text-center">
                        <RevealOnScroll>
                            <h1 className="font-display text-4xl md:text-6xl font-black mb-6">Our <span className="text-primary">Initiatives</span></h1>
                            <p className="text-lg md:text-xl text-text-muted-light dark:text-text-muted-dark max-w-3xl mx-auto leading-relaxed">
                                We are committed to building a brighter future through comprehensive educational and vocational programs. Explore our key initiatives designed to empower individuals and communities.
                            </p>
                        </RevealOnScroll>
                    </div>
                </section>

                {/* Initiatives Details */}
                <div className="max-w-6xl mx-auto px-6 py-16 space-y-24">
                    {initiatives.map((item, index) => (
                        <section key={index} id={item.id} className={`flex flex-col md:flex-row gap-12 items-center ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                            <div className="md:w-1/2">
                                <RevealOnScroll direction={index % 2 !== 0 ? 'left' : 'right'}>
                                    <div className="relative rounded-2xl overflow-hidden shadow-xl group">
                                        <img
                                            src={item.img}
                                            alt={item.title}
                                            className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                                        <div className="absolute bottom-4 left-4">
                                            <span className="bg-white/20 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide border border-white/30">
                                                {item.subtitle}
                                            </span>
                                        </div>
                                    </div>
                                </RevealOnScroll>
                            </div>
                            <div className="md:w-1/2">
                                <RevealOnScroll direction={index % 2 !== 0 ? 'right' : 'left'}>
                                    <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">{item.title}</h2>
                                    <p className="text-lg text-text-muted-light dark:text-text-muted-dark mb-6 leading-relaxed">
                                        {item.description}
                                    </p>
                                    <ul className="space-y-3">
                                        {item.details.map((detail, idx) => (
                                            <li key={idx} className="flex items-start gap-3">
                                                <span className="material-icons text-primary text-sm mt-1">check_circle</span>
                                                <span className="text-text-light dark:text-text-dark">{detail}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </RevealOnScroll>
                            </div>
                        </section>
                    ))}
                </div>
            </main>
            <Footer />
        </div>
    );
};
