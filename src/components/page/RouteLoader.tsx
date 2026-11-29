import { motion, useReducedMotion } from "motion/react";

import { motionConfig } from "@/motion/config";

export function RouteLoader() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="loader"
      role="status"
      aria-live="polite"
      aria-label="Chargement"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{
        duration: reduceMotion ? 0 : motionConfig.duration.fast,
        ease: motionConfig.easing.soft,
      }}
    >
      <svg className="loader__mark" viewBox="0 0 512 512" aria-hidden="true" focusable="false">
        <path className="loader__part loader__part--bottom" d="M330.449,240.021c-31.826-.139-60.905,17.219-75.887,45.299-7.452,13.965-21.914,22.641-37.743,22.641H46.659v42.811h86.387v36.257H47.687v42.293h207.635v-42.293h-92.027v-36.257h53.524c31.67,0,60.605-17.358,75.514-45.3,7.488-14.035,22.022-22.71,37.929-22.64l168.399.735.187-42.811L330.449,240.021Z" />
        <path className="loader__part loader__part--top" d="M378.954,161.228v-36.257h85.359v-42.293h-207.635v42.293h92.027v36.257h-53.524c-31.67,0-60.605,17.358-75.514,45.3-7.488,14.035-22.022,22.71-37.929,22.64l-168.399-.735-.187,42.811,168.399.735c31.826.139,60.905-17.219,75.887-45.299,7.452-13.965,21.914-22.641,37.743-22.641h170.16v-42.811H378.954Z" />
      </svg>
    </motion.div>
  );
}
