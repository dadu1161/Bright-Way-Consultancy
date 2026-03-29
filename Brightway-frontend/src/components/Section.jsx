import { useRef } from "react";
import { useInView } from "framer-motion";

function Section({ children }) {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    amount: 0.2 // Trigger when 20% is visible
  });

  return (
    <section ref={ref}>
      <div
        style={{
          transform: isInView ? "none" : "translateY(50px) scale(0.98)",
          opacity: isInView ? 1 : 0,
          transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)" // Custom ease-out expo
        }}
      >
        {children}
      </div>
    </section>
  );
}

export default Section;
