import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

// --- Animation Components ---

interface RevealProps {
    children: React.ReactNode;
    className?: string;
    delay?: number;
    direction?: 'up' | 'down' | 'left' | 'right';
}

/**
 * Scrollytelling Component:
 * Uses IntersectionObserver to trigger an organic "pull up" animation
 * when elements enter the viewport.
 */
export const RevealOnScroll: React.FC<RevealProps> = ({ children, className = "", delay = 0, direction = 'up' }) => {
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setIsVisible(true);
                observer.disconnect();
            }
        }, { threshold: 0.15, rootMargin: "0px 0px -50px 0px" });

        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    const getTransform = () => {
        if (isVisible) return 'translate(0, 0)';
        switch (direction) {
            case 'up': return 'translate(0, 40px)';
            case 'down': return 'translate(0, -40px)';
            case 'left': return 'translate(40px, 0)';
            case 'right': return 'translate(-40px, 0)';
            default: return 'translate(0, 40px)';
        }
    };

    return (
        <div
            ref={ref}
            className={`transition-all duration-1000 ease-organic transform will-change-transform ${className} ${isVisible ? 'opacity-100 blur-0' : 'opacity-0 blur-sm'}`}
            style={{
                transform: getTransform(),
                transitionDelay: `${delay}ms`
            }}
        >
            {children}
        </div>
    );
};

// --- Parallax Components ---

interface ParallaxProps {
    children: React.ReactNode;
    speed?: number; // -1 to 1 (negative moves opposite to scroll)
    className?: string;
}

export const ParallaxItem: React.FC<ParallaxProps> = ({ children, speed = 0.5, className = "" }) => {
    const [offset, setOffset] = useState(0);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleScroll = () => {
            if (!ref.current) return;
            const rect = ref.current.getBoundingClientRect();
            const scrollY = window.scrollY;
            const windowHeight = window.innerHeight;

            // Only animate if in view (with some buffer)
            if (rect.top < windowHeight && rect.bottom > 0) {
                // Calculate relative position in viewport (0 to 1)
                const relativePos = (rect.top + rect.height / 2) / windowHeight;
                // Offset based on speed. Center of screen = 0 offset.
                setOffset((relativePos - 0.5) * 100 * speed);
            }
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll(); // Initial calc
        return () => window.removeEventListener('scroll', handleScroll);
    }, [speed]);

    return (
        <div
            ref={ref}
            className={`will-change-transform ${className}`}
            style={{ transform: `translateY(${offset}px)` }}
        >
            {children}
        </div>
    );
};

// --- Micro-Interactions ---

interface SmartSubmitButtonProps {
    onClick?: () => void;
    className?: string;
}

export const SmartSubmitButton: React.FC<SmartSubmitButtonProps> = ({ onClick, className = "" }) => {
    const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

    const handleClick = (e: React.MouseEvent) => {
        if (onClick) onClick();
        // Simulate organic process
        setStatus('loading');
        setTimeout(() => {
            setStatus('success');
            // Reset after a delay if needed, or keep as success
            setTimeout(() => setStatus('idle'), 4000);
        }, 2000);
    };

    return (
        <button
            type="submit"
            onClick={handleClick}
            disabled={status !== 'idle'}
            className={`
                relative h-14 rounded-xl font-bold transition-all duration-500 ease-out-spring shadow-lg
                ${status === 'idle' ? 'w-full bg-[#333] hover:bg-black text-white hover:-translate-y-1' : ''}
                ${status === 'loading' ? 'w-14 bg-gray-800 text-transparent rounded-full cursor-wait' : ''}
                ${status === 'success' ? 'w-full bg-green-600 text-white rounded-xl cursor-default' : ''}
                ${className}
            `}
        >
            {/* Idle Text */}
            <span className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${status === 'idle' ? 'opacity-100' : 'opacity-0'}`}>
                Complete Donation
            </span>

            {/* Loading Spinner */}
            <span className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${status === 'loading' ? 'opacity-100' : 'opacity-0'}`}>
                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
            </span>

            {/* Success State */}
            <span className={`absolute inset-0 flex items-center justify-center gap-2 transition-opacity duration-500 ${status === 'success' ? 'opacity-100 delay-100' : 'opacity-0'}`}>
                <span className="material-icons animate-bounce text-lg">check_circle</span>
                <span>Thank You!</span>
            </span>
        </button>
    );
};

const LikeButton: React.FC = () => {
    const [liked, setLiked] = useState(false);
    const [animating, setAnimating] = useState(false);

    const toggleLike = () => {
        if (!liked) {
            setAnimating(true);
            setTimeout(() => setAnimating(false), 1000);
        }
        setLiked(!liked);
    };

    return (
        <button
            onClick={toggleLike}
            className={`
                relative group flex items-center justify-center w-8 h-8 rounded-full 
                transition-all duration-300 active:scale-90
                ${liked ? 'bg-red-50 text-red-500' : 'bg-gray-100 text-gray-400 hover:bg-gray-200'}
            `}
        >
            <span className={`material-icons text-sm transition-transform duration-300 ${liked ? 'scale-110' : 'group-hover:scale-110'}`}>
                {liked ? 'favorite' : 'favorite_border'}
            </span>

            {/* Confetti Burst Particles (CSS only) */}
            {animating && (
                <>
                    <span className="absolute w-1 h-1 bg-red-400 rounded-full animate-[ping_0.8s_ease-out] -top-2"></span>
                    <span className="absolute w-1 h-1 bg-primary rounded-full animate-[ping_0.6s_ease-out_0.1s] -bottom-2 -left-2"></span>
                    <span className="absolute w-1 h-1 bg-accent-dark rounded-full animate-[ping_0.7s_ease-out_0.2s] -right-2"></span>
                </>
            )}
        </button>
    );
};

// --- Buttons ---

interface ButtonProps {
    children: React.ReactNode;
    className?: string;
    onClick?: () => void;
    type?: "button" | "submit" | "reset";
}

export const PrimaryButton: React.FC<ButtonProps> = ({ children, className = "", onClick, type = "button" }) => (
    <button
        type={type}
        onClick={onClick}
        className={`bg-primary hover:bg-opacity-90 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 text-sm ${className}`}
    >
        {children}
    </button>
);

export const SecondaryButton: React.FC<ButtonProps> = ({ children, className = "", onClick, type = "button" }) => (
    <button
        type={type}
        onClick={onClick}
        className={`bg-[#333] hover:bg-black text-white font-semibold py-3 px-6 rounded-lg dark:bg-gray-200 dark:hover:bg-white dark:text-black transition-colors duration-200 text-sm ${className}`}
    >
        {children}
    </button>
);

// --- Cards ---

interface CauseCardProps {
    imgSrc: string;
    title: string;
    description: string;
}

export const CauseCard: React.FC<CauseCardProps> = ({ imgSrc, title, description }) => (
    <div className="bg-surface-light dark:bg-surface-dark p-6 rounded-lg border border-gray-100 dark:border-gray-800 shadow-md hover:shadow-xl transition-shadow duration-300">
        <img alt={title} className="rounded w-full h-40 object-cover mb-4" src={imgSrc} loading="lazy" />
        <h3 className="font-display text-xl font-bold mb-2">{title}</h3>
        <p className="text-text-muted-light dark:text-text-muted-dark mb-4 text-sm">{description}</p>
        <Link to="#" className="font-semibold text-primary hover:underline text-sm">Explore</Link>
    </div>
);

interface FeatureCardProps {
    icon: string;
    title: string;
    description: string;
}

export const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => (
    <div className="bg-surface-light dark:bg-surface-dark p-6 rounded-lg text-center shadow-sm border border-gray-100 dark:border-gray-800">
        <div className="inline-block p-3 mb-4 rounded-full bg-accent-light dark:bg-accent-dark text-text-light dark:text-text-dark">
            <span className="material-icons text-2xl">{icon}</span>
        </div>
        <h3 className="font-display text-lg font-bold mb-2">{title}</h3>
        <p className="text-text-muted-light dark:text-text-muted-dark text-sm">{description}</p>
    </div>
);

interface BlogCardProps {
    imgSrc: string;
    date: string;
    title: string;
    titleClassName?: string;
}

export const BlogCard: React.FC<BlogCardProps> = ({ imgSrc, date, title, titleClassName = "" }) => (
    <div className="bg-surface-light dark:bg-surface-dark rounded-2xl overflow-hidden shadow-lg border border-gray-100 dark:border-gray-800 hover:shadow-2xl transition-all duration-500 group">
        <div className="relative overflow-hidden h-40">
            <img
                alt={title}
                className="w-full h-full object-cover transition-transform duration-700 ease-organic group-hover:scale-110"
                src={imgSrc}
                loading="lazy"
            />
            <div className="absolute top-3 right-3 z-10">
                <LikeButton />
            </div>
        </div>
        <div className="p-5 relative">
            <p className="text-xs text-text-muted-light dark:text-text-muted-dark mb-2 font-medium tracking-wide">{date}</p>
            <h3 className={`font-bold text-lg mb-3 leading-tight group-hover:text-primary transition-colors line-clamp-2 ${titleClassName}`}>{title}</h3>
            <Link to="#" className="font-semibold text-primary hover:underline inline-flex items-center gap-1 group/link text-sm">
                Read more <span className="material-icons text-xs transition-transform group-hover/link:translate-x-1">arrow_forward</span>
            </Link>
        </div>
    </div>
);

// --- Horizontal Scroll Component ---

interface HorizontalScrollProps {
    children: React.ReactNode;
    className?: string;
}

export const HorizontalScrollWrapper: React.FC<HorizontalScrollProps> = ({ children, className = "" }) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const [translateX, setTranslateX] = useState(0);
    const [dynamicHeight, setDynamicHeight] = useState(0);

    // 1. ResizeObserver to accurately measure content width
    useEffect(() => {
        if (!contentRef.current) return;

        const updateHeight = () => {
            if (!contentRef.current) return;
            const contentWidth = contentRef.current.scrollWidth;
            const viewportWidth = window.innerWidth;
            const viewportHeight = window.innerHeight;

            // Exact scroll distance needed
            const scrollableDistance = contentWidth - viewportWidth;

            // Total height = Scroll Distance + 1 Viewport Height (for the sticky stick)
            // We use Math.max to ensure we don't break if content < viewport
            const finalHeight = Math.max(scrollableDistance + viewportHeight, viewportHeight);

            setDynamicHeight(finalHeight);
        };

        // Initial calc
        updateHeight();

        // Observe content resize (e.g. images loading)
        const resizeObserver = new ResizeObserver(() => {
            updateHeight();
        });
        resizeObserver.observe(contentRef.current);

        // Also listen to window resize
        window.addEventListener('resize', updateHeight);

        return () => {
            resizeObserver.disconnect();
            window.removeEventListener('resize', updateHeight);
        };
    }, [children]);

    // 2. Scroll Logic
    useEffect(() => {
        const handleScroll = () => {
            if (!containerRef.current) return;

            const container = containerRef.current;
            const rect = container.getBoundingClientRect();
            const windowHeight = window.innerHeight;

            // 'rect.top' is the distance from the top of the viewport to the top of the container.
            // When we scroll down, rect.top becomes negative.
            const offsetTop = -rect.top;

            // Start scrolling when the container hits the top (offsetTop > 0)
            if (offsetTop >= 0) {
                const maxScroll = container.offsetHeight - windowHeight;
                // Clamp the scroll value
                const clampedScroll = Math.min(offsetTop, maxScroll);
                setTranslateX(clampedScroll);
            } else {
                setTranslateX(0);
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [dynamicHeight]);

    return (
        <div
            ref={containerRef}
            className={`relative w-full ${className}`}
            style={{ height: dynamicHeight ? `${dynamicHeight}px` : '100vh' }}
        >
            <div className="sticky top-0 h-screen overflow-hidden flex items-center w-full z-20">
                <div
                    ref={contentRef}
                    className="flex gap-8 px-6 md:px-20 will-change-transform"
                    style={{ transform: `translate3d(-${translateX}px, 0, 0)` }}
                >
                    {children}
                </div>
            </div>
        </div>
    );
};