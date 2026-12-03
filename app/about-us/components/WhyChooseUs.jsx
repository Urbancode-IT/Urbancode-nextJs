'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FaCheckCircle, FaTimesCircle } from 'react-icons/fa';
import './WhyChooseUs.css';

const WhyChooseUs = () => {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [isPaused, setIsPaused] = React.useState(false);

  const comparisonPoints = [
    {
      us: "Career-focused courses with structured placement assistance",
      others: "Generic certificates with limited career guidance"
    },
    {
      us: "Mentor guidance from working industry professionals",
      others: "Recorded lectures with minimal personal feedback"
    },
    {
      us: "Hands-on exercises and guided practical projects",
      others: "Theoretical slides with limited lab practice"
    },
    {
      us: "Interview preparation & hiring partner referral support",
      others: "Unstructured job alerts without technical prep"
    },
    {
      us: "Clear fee communication and instalment guidance",
      others: "Unclear charges or rigid payment workflows"
    },
    {
      us: "Resume review & technical mock interview sessions",
      others: "Standard templates without mentor feedback"
    },
    {
      us: "Post-course career guidance & portfolio review",
      others: "No follow-up support once classes conclude"
    },
    {
      us: "Classroom (Velachery, Pallikaranai, Tirunelveli) & Live Online",
      others: "Single mode with limited batch schedules"
    }
  ];

  React.useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % comparisonPoints.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [isPaused, comparisonPoints.length]);

  return (
    <section className="why-choose-us-section py-5">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="section-main-title">
            Why Choose <span className="text-shine">Us</span>
          </h2>
          <p className="comparison-subtitle">
            A transparent side-by-side look at what makes Urbancode different from typical training providers.
          </p>
        </div>

        <div className="comparison-container" 
             onMouseEnter={() => setIsPaused(true)}
             onMouseLeave={() => setIsPaused(false)}>
          <div className="comparison-row header-row d-none d-md-flex">
            <div className="comparison-col us-header">What We Give</div>
            <div className="comparison-col others-header">Others</div>
          </div>

          <div className="comparison-body">
            {comparisonPoints.map((point, index) => {
              const isActive = index === activeIndex;
              return (
                <motion.div 
                  key={index} 
                  className={`comparison-row ${isActive ? 'active-highlight' : ''}`}
                  initial={{ opacity: 0, y: 30, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: "-20px" }}
                  animate={isActive ? { 
                    backgroundColor: "rgba(25, 135, 84, 0.04)",
                    scale: 1.01,
                    x: 10
                  } : { 
                    backgroundColor: "rgba(25, 135, 84, 0)",
                    scale: 1,
                    x: 0
                  }}
                  transition={{ 
                    duration: 0.8, 
                    ease: "easeInOut",
                    // Initial animation still uses delay
                    delay: isActive ? 0 : (index * 0.1) 
                  }}
                >
                  <div className="comparison-col us-col">
                    <div className="mobile-label d-md-none">What We Give</div>
                    <motion.div 
                      className="point-content"
                      animate={isActive ? { x: 5 } : { x: 0 }}
                    >
                      <motion.div
                        animate={isActive ? { scale: [1, 1.2, 1] } : { scale: 1 }}
                        transition={{ repeat: isActive ? Infinity : 0, duration: 2 }}
                      >
                        <FaCheckCircle className="icon-check" />
                      </motion.div>
                      <span style={{ color: isActive ? 'var(--color-brand)' : 'inherit' }}>
                        {point.us}
                      </span>
                    </motion.div>
                  </div>
                  <div className="comparison-col others-col">
                    <div className="mobile-label d-md-none">Others</div>
                    <div className="point-content">
                      <FaTimesCircle className="icon-cross" />
                      <span>{point.others}</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
