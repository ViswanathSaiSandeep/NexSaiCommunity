import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EASE_OUT } from './nexsaiMotionConfig';

const MOTION_TAGS = {
  div: motion.div,
  ul: motion.ul,
  li: motion.li,
  article: motion.article,
  section: motion.section,
  details: motion.details
};

const RevealContext = createContext({
  shown: true,
  instant: false,
  shouldReduceMotion: false
});

function useSafeReveal(ref, initialOffsetY = 0) {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [revealState, setRevealState] = useState({ visible: false, instant: false });

  useEffect(() => {
    if (shouldReduceMotion || revealState.visible) return undefined;
    const node = ref.current;
    if (!node) return undefined;

    let rafCheckId = null;
    let rafNestedId = null;
    let scrollRafId = null;
    let disposed = false;

    const evaluate = () => {
      if (disposed) return false;
      const el = ref.current;
      if (!el) return false;

      const rect = el.getBoundingClientRect();
      const viewportHeight = window.innerHeight || document.documentElement.clientHeight || 900;
      const naturalTop = rect.top - initialOffsetY;

      // Already scrolled above the viewport (e.g. direct #hash landing below this section)
      if (rect.bottom <= 0) {
        setRevealState({ visible: true, instant: true });
        return true;
      }

      // Currently entering or inside viewport (compensating for initial translateY offset)
      if (naturalTop <= Math.max(0, viewportHeight - 12) && rect.bottom >= 0) {
        setRevealState({ visible: true, instant: false });
        return true;
      }

      return false;
    };

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              if (entries.some((entry) => entry.isIntersecting)) {
                evaluate();
              }
            },
            { rootMargin: '0px 0px -8px 0px', threshold: 0.01 }
          )
        : null;

    observer?.observe(node);

    const scheduleEval = () => {
      if (scrollRafId !== null) return;
      scrollRafId = window.requestAnimationFrame(() => {
        scrollRafId = null;
        evaluate();
      });
    };

    // Double-rAF runs after NexsaiOnePage's rAF scrollToHashTarget on mount
    rafCheckId = window.requestAnimationFrame(() => {
      rafNestedId = window.requestAnimationFrame(() => {
        evaluate();
      });
    });

    window.addEventListener('scroll', scheduleEval, { passive: true });
    window.addEventListener('resize', scheduleEval, { passive: true });
    window.addEventListener('hashchange', scheduleEval);

    return () => {
      disposed = true;
      observer?.disconnect();
      window.removeEventListener('scroll', scheduleEval);
      window.removeEventListener('resize', scheduleEval);
      window.removeEventListener('hashchange', scheduleEval);
      if (rafCheckId !== null) window.cancelAnimationFrame(rafCheckId);
      if (rafNestedId !== null) window.cancelAnimationFrame(rafNestedId);
      if (scrollRafId !== null) window.cancelAnimationFrame(scrollRafId);
    };
  }, [initialOffsetY, ref, revealState.visible, shouldReduceMotion]);

  return {
    shown: shouldReduceMotion || revealState.visible,
    instant: shouldReduceMotion || revealState.instant,
    shouldReduceMotion
  };
}

export function RevealBlock({
  as = 'div',
  children,
  className,
  delay = 0,
  y = 18,
  duration = 0.46,
  ...rest
}) {
  const ref = useRef(null);
  const { shown, instant, shouldReduceMotion } = useSafeReveal(ref, y);
  const MotionTag = MOTION_TAGS[as] || motion.div;

  return (
    <MotionTag
      ref={ref}
      className={className}
      initial={shouldReduceMotion ? false : { opacity: 0, y }}
      animate={shown ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={
        instant || shouldReduceMotion
          ? { duration: 0 }
          : { duration, delay, ease: EASE_OUT }
      }
      {...rest}
    >
      {children}
    </MotionTag>
  );
}

export function RevealStagger({
  as = 'div',
  children,
  className,
  stagger = 0.06,
  delay = 0,
  ...rest
}) {
  const ref = useRef(null);
  const { shown, instant, shouldReduceMotion } = useSafeReveal(ref);
  const MotionTag = MOTION_TAGS[as] || motion.div;

  return (
    <RevealContext.Provider value={{ shown, instant, shouldReduceMotion }}>
      <MotionTag
        ref={ref}
        className={className}
        initial={shouldReduceMotion ? false : 'hidden'}
        animate={shown ? 'visible' : 'hidden'}
        variants={{
          hidden: {},
          visible: {
            transition:
              instant || shouldReduceMotion
                ? { duration: 0, staggerChildren: 0 }
                : { staggerChildren: stagger, delayChildren: delay }
          }
        }}
        {...rest}
      >
        {children}
      </MotionTag>
    </RevealContext.Provider>
  );
}

export function RevealStaggerItem({
  as = 'div',
  children,
  className,
  y = 16,
  duration = 0.44,
  ...rest
}) {
  const { instant, shouldReduceMotion } = useContext(RevealContext);
  const MotionTag = MOTION_TAGS[as] || motion.div;

  return (
    <MotionTag
      className={className}
      variants={{
        hidden: shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y },
        visible: {
          opacity: 1,
          y: 0,
          transition:
            instant || shouldReduceMotion
              ? { duration: 0 }
              : { duration, ease: EASE_OUT }
        }
      }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}
