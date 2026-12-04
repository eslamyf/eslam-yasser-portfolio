import React, { useState } from 'react';
import { deviconUrl } from './skills.data';
import styles from './Skills.module.css';

const CustomSvgIcon = ({ kind }) => {
  return (
    <span className={styles.ico} aria-hidden="true">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="#2a1638"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {kind === 'responsive' && (
          <>
            <rect x="2" y="4" width="14" height="11" rx="2" />
            <path d="M6 19h6M9 15v4" />
            <rect x="17" y="9" width="5" height="10" rx="1.5" />
          </>
        )}
        {kind === 'api' && (
          <>
            <path d="M4 11a9 9 0 0 1 9 9" />
            <path d="M4 4a16 16 0 0 1 16 16" />
            <circle cx="5" cy="19" r="1.5" />
          </>
        )}
        {kind === 'lock' && (
          <>
            <rect x="4" y="11" width="16" height="10" rx="2" />
            <path d="M8 11V7a4 4 0 0 1 8 0v4" />
          </>
        )}
        {kind === 'shield' && (
          <>
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            <path d="m9 12 2 2 4-4" />
          </>
        )}
        {kind === 'tree' && (
          <>
            <circle cx="12" cy="5" r="2.5" />
            <circle cx="5" cy="19" r="2.5" />
            <circle cx="19" cy="19" r="2.5" />
            <path d="M12 7.5v4M12 11.5 6 17M12 11.5l6 5.5" />
          </>
        )}
        {kind === 'hex' && <path d="M12 2 21 7v10l-9 5-9-5V7z" />}
        {kind === 'cloud' && (
          <path d="M17.5 19H7a5 5 0 1 1 .9-9.9A6 6 0 0 1 19 11a4 4 0 0 1-1.5 8z" />
        )}
      </svg>
    </span>
  );
};

const SkillBadgeIcon = ({ icon, name }) => {
  const [failed, setFailed] = useState(false);

  if (icon.startsWith('i:')) {
    return <CustomSvgIcon kind={icon.slice(2)} />;
  }

  if (failed) {
    return (
      <span className={styles.fb} aria-hidden="true">
        {name.slice(0, 2)}
      </span>
    );
  }

  return (
    <img
      src={deviconUrl(icon.slice(4))}
      alt=""
      width="20"
      height="20"
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
};

export const Shop = React.forwardRef(
  ({ shop, shopIndex, isOpen, isDim, isActive, onSelectShop, onHoverShop, onLeaveShop }, ref) => {
    const win1On = (shopIndex * 2) % 3 !== 1;
    const win2On = (shopIndex * 2 + 1) % 3 !== 1;

    return (
      <article
        ref={ref}
        className={`${styles.shop} ${isOpen ? styles.open : ''} ${isDim ? styles.dim : ''} ${isActive ? styles.activeShop : ''}`}
        data-group={shop.group}
        data-id={shop.id}
        onClick={() => onSelectShop && onSelectShop(shop.id)}
        onMouseEnter={() => onHoverShop && onHoverShop(shop.id)}
        onMouseLeave={() => onLeaveShop && onLeaveShop(shop.id)}
        style={{
          '--wall': shop.wall,
          '--wall-d': shop.wallD,
          '--sign': shop.sign,
          '--aw1': shop.aw,
          '--uh': `${shop.uh}px`,
        }}
      >
        {/* Upper Floor */}
        <div className={styles.upper}>
          <span className={styles.roof} aria-hidden="true" />
          <svg className={styles.dish} viewBox="0 0 40 34" aria-hidden="true">
            <path d="M20 34V20" stroke="#2a1638" strokeWidth="3" />
            <ellipse
              cx="20"
              cy="12"
              rx="16"
              ry="9"
              transform="rotate(-25 20 12)"
              fill="#eef3f5"
              stroke="#2a1638"
              strokeWidth="3"
            />
          </svg>
          {shop.uh > 100 && <span className={styles.tank} aria-hidden="true" />}
          <span className={`${styles.win} ${win1On ? styles.on : ''}`} aria-hidden="true" />
          <span className={`${styles.win} ${win2On ? styles.on : ''}`} aria-hidden="true" />
          {shop.uh > 130 && <span className={styles.ac} aria-hidden="true" />}
          {shop.uh > 110 && (
            <svg
              className={styles.laundry}
              viewBox="0 0 120 22"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path d="M0 2 Q60 10 120 2" stroke="#2a1638" strokeWidth="1.5" fill="none" />
              <rect x="12" y="5" width="14" height="15" fill="#fff" stroke="#2a1638" strokeWidth="1.5" />
              <rect x="40" y="7" width="14" height="13" fill="#ffd45e" stroke="#2a1638" strokeWidth="1.5" />
              <rect x="68" y="7" width="14" height="13" fill="#5bc0eb" stroke="#2a1638" strokeWidth="1.5" />
              <rect x="94" y="5" width="14" height="15" fill="#ff6f91" stroke="#2a1638" strokeWidth="1.5" />
            </svg>
          )}
        </div>

        {/* Clickable Sign Button (accessible trigger to send tuk-tuk to this shop) */}
        <button
          type="button"
          className={styles.sign}
          title={`Drive tuk-tuk to ${shop.en}`}
          aria-pressed={isActive}
          onClick={(e) => {
            e.stopPropagation();
            if (onSelectShop) onSelectShop(shop.id);
          }}
        >
          <span className={styles.ar} lang="ar">
            {shop.ar}
          </span>
          <span className={styles.en}>{shop.en}</span>
          <span className={styles.hang}>{shop.items.length} in stock</span>
        </button>

        {/* Awning */}
        <div className={styles.awning} aria-hidden="true" />

        {/* Storefront Window */}
        <div className={styles.front}>
          <div className={styles.window}>
            <div className={styles.shelves}>
              {shop.items.map((item, idx) => (
                <div
                  key={item.name}
                  className={`${styles.item} ${item.core ? styles.core : ''}`}
                  style={{ '--i': idx }}
                  title={item.core ? 'Core skill' : item.name}
                >
                  <SkillBadgeIcon icon={item.icon} name={item.name} />
                  <span>{item.name}</span>
                </div>
              ))}
            </div>
            <div className={styles.shutter} aria-hidden="true">
              <div className={styles.graf} lang="ar">
                {shop.graf}
                <small>— {shop.en} —</small>
              </div>
            </div>
          </div>
        </div>
      </article>
    );
  }
);

Shop.displayName = 'Shop';
