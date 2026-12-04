import React, { useState, useEffect, useRef } from 'react';
import { initialStackLayers } from '../../data/initialData';

export const ExplodedStack = () => {
  const xsRef = useRef(null);
  const xsSceneRef = useRef(null);
  const [activeLayer, setActiveLayer] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const xs = xsRef.current;
      const scene = xsSceneRef.current;
      if (!xs || !scene) return;

      const total = Math.max(xs.offsetHeight - window.innerHeight, 1);
      const p = Math.min(1, Math.max(0, -xs.getBoundingClientRect().top / total));

      let open = Math.min(1, Math.max(0, p / 0.3));
      open = 1 - Math.pow(1 - open, 3);

      const isMobile = window.innerWidth <= 860;
      const maxGap = isMobile ? 48 : 100;
      const currentGap = 10 + open * (maxGap - 10);
      scene.style.setProperty('--gap', currentGap.toFixed(1));
      scene.style.setProperty('--xr', p.toFixed(3));

      const idx = Math.min(
        initialStackLayers.length - 1,
        Math.max(
          0,
          Math.floor(Math.min(0.999, Math.max(0, (p - 0.05) / 0.9)) * initialStackLayers.length)
        )
      );
      setActiveLayer(idx);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <div className="section exploded-stack">
      <div className="wrap">
        <div className="section__head">
          <p className="kicker reveal is-in">
            <span>04</span> Toolbox
          </p>
          <h2 className="title reveal is-in" id="skills-title">
            The stack I think in.
          </h2>
        </div>
      </div>

      <div className="xs" id="xs" ref={xsRef} style={{ '--layers': initialStackLayers.length }}>
        <div className="xs__pin">
          <div className="wrap xs__grid">
            <div className="xs__stage" aria-hidden="true">
              <div className="xs__scene" id="xsScene" ref={xsSceneRef}>
                {initialStackLayers.map((layer, i) => (
                  <div
                    key={layer.name}
                    className={`slab ${activeLayer === i ? 'is-on' : ''}`}
                    style={{ '--i': i, '--a': layer.accent }}
                    onClick={() => setActiveLayer(i)}
                  >
                    <span className="slab__tag">{layer.tag}</span>
                    <span className="slab__label">{layer.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="xs__mobile-pills" role="tablist" aria-label="Skill layers">
              {initialStackLayers.map((layer, i) => (
                <button
                  key={layer.name}
                  id={`xsTab-${i}`}
                  type="button"
                  role="tab"
                  aria-selected={activeLayer === i}
                  aria-controls={`xsLayer-${i}`}
                  className={`xs__mobile-pill ${activeLayer === i ? 'is-active' : ''}`}
                  style={{ '--a': layer.accent }}
                  onClick={() => setActiveLayer(i)}
                >
                  {layer.name}
                </button>
              ))}
            </div>

            <div className="xs__list" id="xsList">
              {initialStackLayers.map((layer, i) => (
                <div
                  key={layer.name}
                  id={`xsLayer-${i}`}
                  role="tabpanel"
                  aria-labelledby={`xsTab-${i}`}
                  className={`xs__item ${activeLayer === i ? 'is-on' : ''}`}
                  style={{ '--a': layer.accent }}
                  onClick={() => setActiveLayer(i)}
                >
                  <h3>
                    {layer.name}
                    <small>{layer.tag}</small>
                  </h3>
                  <div className="xs__body">
                    <div>
                      <p>{layer.desc}</p>
                      <ul className="tags">
                        {layer.tags.map((tag, tIdx) => (
                          <li key={tIdx}>{tag}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
