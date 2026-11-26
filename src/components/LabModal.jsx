import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, ChevronLeft, ChevronRight, ExternalLink, Info } from 'lucide-react';

export default function LabModal({ isOpen, onClose, project, onNavigate }) {
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    setSlideIndex(0);
  }, [project?.id, isOpen]);

  useEffect(() => {
    if (!isOpen || !project) return undefined;
    const total = project.media?.length || 0;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight' && total > 1) {
        setSlideIndex((prev) => (prev + 1) % total);
      } else if (e.key === 'ArrowLeft' && total > 1) {
        setSlideIndex((prev) => (prev - 1 + total) % total);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, project, onClose]);

  const handleBuildSimilar = () => {
    onClose();
    if (onNavigate) onNavigate('booking');
  };

  if (!project) return null;

  const slides = project.media || [];
  const activeSlide = slides[slideIndex] || slides[0];
  const canCycle = slides.length > 1;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="lightbox-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="lightbox-content glass-sleek lab-modal-content"
            initial={{ y: 40, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0, scale: 0.96 }}
            transition={{ type: 'spring', damping: 26, stiffness: 310 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="lightbox-close lab-modal-close"
              onClick={onClose}
              aria-label="Close project details"
            >
              <X size={22} color="#111" />
            </button>

            {/* Interactive Media Stage */}
            {activeSlide && (
              <div className="lab-modal-stage-wrap">
                <div className="lab-modal-stage">
                  <AnimatePresence mode="wait">
                    {activeSlide.type === 'video' ? (
                      <motion.video
                        key={activeSlide.src}
                        src={activeSlide.src}
                        poster={activeSlide.poster}
                        autoPlay
                        loop
                        muted
                        playsInline
                        controls
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="lab-modal-media"
                      />
                    ) : (
                      <motion.img
                        key={activeSlide.src}
                        src={activeSlide.src}
                        alt={`${project.title} — ${activeSlide.label}`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="lab-modal-media"
                      />
                    )}
                  </AnimatePresence>

                  {canCycle && (
                    <>
                      <button
                        type="button"
                        className="lab-stage-arrow left"
                        onClick={() => setSlideIndex((prev) => (prev - 1 + slides.length) % slides.length)}
                        aria-label="Previous slide"
                      >
                        <ChevronLeft size={18} />
                      </button>
                      <button
                        type="button"
                        className="lab-stage-arrow right"
                        onClick={() => setSlideIndex((prev) => (prev + 1) % slides.length)}
                        aria-label="Next slide"
                      >
                        <ChevronRight size={18} />
                      </button>
                    </>
                  )}
                </div>

                {/* Slide Switcher Pills + Caption */}
                {slides.length > 0 && (
                  <div className="lab-stage-meta">
                    {canCycle && (
                      <div className="lab-slide-pills" role="tablist" aria-label="Project screenshots and clips">
                        {slides.map((slide, idx) => (
                          <button
                            key={slide.label + idx}
                            type="button"
                            role="tab"
                            aria-selected={idx === slideIndex}
                            className={`lab-slide-pill ${idx === slideIndex ? 'active' : ''}`}
                            onClick={() => setSlideIndex(idx)}
                          >
                            {slide.label}
                          </button>
                        ))}
                      </div>
                    )}
                    {activeSlide.caption && <p className="lab-slide-caption">{activeSlide.caption}</p>}
                  </div>
                )}
              </div>
            )}

            {/* Editorial Narrative & Links */}
            <div className="lab-modal-body">
              <div className="lab-modal-header-row">
                {project.status && (
                  <span className={`lab-status-pill tone-${project.status.tone || 'emerald'}`}>
                    <span>{project.status.label}</span>
                  </span>
                )}
                <span className="lab-modal-subtitle" style={{ color: project.accent }}>
                  {project.subtitle}
                </span>
              </div>

              <h2 className="lab-modal-title">{project.title}</h2>
              <p className="lab-modal-summary">{project.summary}</p>

              {/* Concept -> Exploration -> Status Breakdown */}
              {project.storyArc?.length > 0 && (
                <div className="lab-story-arc">
                  {project.storyArc.map((chapter) => (
                    <div key={chapter.step + chapter.label} className="lab-story-card">
                      <span className="lab-story-step" style={{ color: project.accent }}>
                        {chapter.step} · {chapter.label}
                      </span>
                      <p className="lab-story-text">{chapter.text}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Highlights */}
              {project.highlights?.length > 0 && (
                <div className="lab-chip-row modal-chips">
                  {project.highlights.map((tag) => (
                    <span key={tag} className="lab-highlight-chip">
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {/* WIP Deploy Notice */}
              {project.deployNote && (
                <div className={`lab-deploy-note tone-${project.status?.tone || 'amber'}`}>
                  <Info size={16} />
                  <span>{project.deployNote}</span>
                </div>
              )}

              {/* Footer CTAs */}
              <div className="lab-modal-footer">
                {project.links?.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={link.primary ? 'btn-primary-sleek lab-modal-btn' : 'btn-secondary-sleek lab-modal-btn'}
                  >
                    <span>{link.label}</span>
                    <ExternalLink size={16} />
                  </a>
                ))}

                <button
                  type="button"
                  className={
                    project.links?.length ? 'btn-secondary-sleek lab-modal-btn' : 'btn-primary-sleek lab-modal-btn'
                  }
                  onClick={handleBuildSimilar}
                >
                  <span>Build Something Like This</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
