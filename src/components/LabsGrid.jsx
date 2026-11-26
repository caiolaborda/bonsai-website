import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ExternalLink, Film } from 'lucide-react';

const SLOT_CLASSES = [
  'lab-bento-hero',
  'lab-bento-top-1',
  'lab-bento-top-2',
  'lab-bento-top-3',
  'lab-bento-btm-1',
  'lab-bento-btm-2',
  'lab-bento-btm-3'
];

function BentoTile({ project, slotClass, index, onSelect }) {
  const [isHovered, setIsHovered] = useState(false);
  const [imgIndex, setImgIndex] = useState(0);
  const videoRef = useRef(null);

  const slides = project.hoverImages?.length ? project.hoverImages : [project.coverImage];

  useEffect(() => {
    if (!videoRef.current) return;
    if (isHovered) {
      videoRef.current.play().catch(() => {});
    } else {
      videoRef.current.pause();
    }
  }, [isHovered]);

  useEffect(() => {
    if (project.previewVideoUrl) return undefined;
    let timeout;
    let interval;
    if (isHovered && slides.length > 1) {
      timeout = setTimeout(() => {
        setImgIndex((prev) => (prev + 1) % slides.length);
        interval = setInterval(() => {
          setImgIndex((prev) => (prev + 1) % slides.length);
        }, 2200);
      }, 150);
    } else {
      setImgIndex(0);
    }
    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, [isHovered, project.previewVideoUrl, slides.length]);

  const primaryLink = project.links?.[0];
  const imgStyle = { objectPosition: project.coverPosition || 'center' };

  return (
    <motion.article
      className={`glass-sleek lab-bento-tile ${slotClass}`}
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.045, 0.22), ease: [0.16, 1, 0.3, 1] }}
      onClick={() => onSelect(project)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Full-bleed Visual Stage */}
      <div className="lab-tile-media">
        {project.previewVideoUrl ? (
          <>
            <img
              src={project.coverImage}
              alt={project.title}
              style={imgStyle}
              className="lab-tile-img"
            />
            <video
              ref={videoRef}
              src={project.previewVideoUrl}
              poster={project.coverImage}
              loop
              muted
              playsInline
              preload="metadata"
              className={`lab-tile-video ${isHovered ? 'visible' : ''}`}
            />
          </>
        ) : (
          <AnimatePresence initial={false}>
            <motion.img
              key={slides[imgIndex]}
              src={slides[imgIndex]}
              alt={project.title}
              style={imgStyle}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="lab-tile-img"
            />
          </AnimatePresence>
        )}
      </div>

      {/* Bottom Scrim & Corner Utility */}
      <div className="lab-tile-scrim" aria-hidden="true" />

      {(project.previewVideoUrl || (!project.featured && primaryLink)) && (
        <div className="lab-tile-top-right">
          {project.previewVideoUrl && (
            <span className="lab-clip-badge">
              <Film size={11} />
              <span>CLIP</span>
            </span>
          )}
          {!project.featured && primaryLink && (
            <a
              href={primaryLink.url}
              target="_blank"
              rel="noopener noreferrer"
              className="lab-tile-ext-btn"
              title={primaryLink.label}
              aria-label={primaryLink.label}
              onClick={(e) => e.stopPropagation()}
            >
              <ArrowUpRight size={15} />
            </a>
          )}
        </div>
      )}

      {/* Floating Frosted Glass Caption (matching ProjectGrid) */}
      <motion.div
        className={`lab-bento-caption ${project.featured ? 'is-featured' : ''}`}
        animate={{ y: isHovered ? -3 : 0 }}
        transition={{ type: 'spring', stiffness: 320, damping: 26 }}
      >
        {project.featured ? (
          <>
            <div className="lab-hero-eyebrow">
              <span>NO GOOD NEWS → ISOBAR · {(project.badge || 'In Development').toUpperCase()}</span>
            </div>
            <h3 className="lab-hero-title">{project.title}</h3>
            <p className="lab-hero-tagline">{project.tagline}</p>
            <div className="lab-hero-actions">
              <button
                type="button"
                className="lab-primary-btn compact"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(project);
                }}
              >
                <span>Read Story</span>
                <ArrowRight size={14} />
              </button>
              {project.links?.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lab-secondary-link compact"
                  onClick={(e) => e.stopPropagation()}
                >
                  <span>{link.label}</span>
                  <ExternalLink size={12} />
                </a>
              ))}
            </div>
          </>
        ) : (
          <>
            <div className="lab-tile-title-row">
              <h3 className="lab-tile-title">{project.title}</h3>
              {project.badge && <span className="lab-tile-badge">{project.badge}</span>}
            </div>
            <p className="lab-tile-desc">{project.tagline}</p>
          </>
        )}
      </motion.div>
    </motion.article>
  );
}

export default function LabsGrid({ items = [], onSelect }) {
  return (
    <div className="labs-bento-stage">
      {items.map((project, idx) => (
        <BentoTile
          key={project.id}
          project={project}
          slotClass={SLOT_CLASSES[idx] || 'lab-bento-btm-3'}
          index={idx}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}
