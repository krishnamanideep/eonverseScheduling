import { useEffect, useRef, useState } from 'react';

/**
 * AnimateIn — A reusable wrapper component that triggers CSS animations
 * when the element enters the viewport (or on mount).
 *
 * Props:
 *   type: 'fadeIn' | 'fadeInUp' | 'fadeInDown' | 'fadeInLeft' | 'fadeInRight' | 'fadeInScale' | 'scaleIn' | 'stripSlide' | 'calPop' | 'countUp'
 *   delay: number (ms)
 *   duration: number (ms)
 *   threshold: number (0-1, IntersectionObserver threshold)
 *   className: additional CSS classes
 *   as: HTML tag to render (default: 'div')
 *   style: inline styles
 *   stagger: stagger index for child animations
 */
const ANIMATION_MAP = {
    fadeIn: 'animate-fade-in',
    fadeInUp: 'animate-fade-in-up',
    fadeInDown: 'animate-fade-in-down',
    fadeInLeft: 'animate-fade-in-left',
    fadeInRight: 'animate-fade-in-right',
    fadeInScale: 'animate-fade-in-scale',
    scaleIn: 'animate-scale-in',
    stripSlide: 'animate-strip-slide',
    calPop: 'animate-cal-pop',
    countUp: 'animate-count-up',
};

export default function AnimateIn({
    children,
    type = 'fadeInUp',
    delay = 0,
    duration,
    threshold = 0.1,
    className = '',
    as: Tag = 'div',
    style = {},
    stagger,
    onClick,
    ...rest
}) {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.unobserve(el);
                }
            },
            { threshold, rootMargin: '20px' }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, [threshold]);

    const animClass = visible ? ANIMATION_MAP[type] || ANIMATION_MAP.fadeInUp : '';
    const staggerClass = visible && stagger ? `stagger-${Math.min(stagger, 12)}` : '';

    const animStyle = {
        ...style,
        opacity: visible ? undefined : 0,
        ...(delay && visible ? { animationDelay: `${delay}ms` } : {}),
        ...(duration && visible ? { animationDuration: `${duration}ms` } : {}),
    };

    return (
        <Tag
            ref={ref}
            className={`${animClass} ${staggerClass} ${className}`.trim()}
            style={animStyle}
            onClick={onClick}
            {...rest}
        >
            {children}
        </Tag>
    );
}
