import React from 'react';
import { SHOPS } from './skills.data';
import { Landmarks } from './Landmarks';
import { Shop } from './Shop';
import { RoofCat } from './RoofCat';
import { TukTuk } from './TukTuk';
import styles from './Skills.module.css';

const LAMP_POSITIONS = [0.25, 0.5, 0.75];

export const Street = ({
  streetRef,
  tukRef,
  shopRefs,
  setShopRef,
  openShops,
  dimShops,
  activeShopId,
  tukState,
  onSelectShop,
  onHoverShop,
  onLeaveShop,
  onHonk,
}) => {
  return (
    <div className={styles.street} ref={streetRef}>
      <div className={styles.lane}>
        <Landmarks />

        <div className={styles.shops}>
          {SHOPS.map((shop, idx) => (
            <Shop
              key={shop.id}
              ref={(el) => setShopRef(shop.id, el)}
              shop={shop}
              shopIndex={idx}
              isOpen={Boolean(openShops[shop.id])}
              isDim={Boolean(dimShops[shop.id])}
              isActive={activeShopId === shop.id}
              onSelectShop={onSelectShop}
              onHoverShop={onHoverShop}
              onLeaveShop={onLeaveShop}
            />
          ))}
          <RoofCat shopRefs={shopRefs} />
        </div>

        <div className={styles.sidewalk}>
          {LAMP_POSITIONS.map((frac) => (
            <span
              key={frac}
              className={styles.lamp}
              style={{ left: `calc(${frac * 100}% - 4px)` }}
              aria-hidden="true"
            />
          ))}
        </div>

        <div className={styles.curb} aria-hidden="true" />

        <div className={styles.road}>
          <TukTuk
            ref={tukRef}
            x={tukState.x}
            dur={tukState.dur}
            isMoving={tukState.isMoving}
            isLeft={tukState.isLeft}
            isTalking={tukState.isTalking}
            isHonking={tukState.isHonking}
            bubbleSide={activeShopId === 'cs' || activeShopId === 'workflow' ? 'left' : 'right'}
            bubbleText={tukState.bubbleText}
            onHonk={onHonk}
          />
        </div>
      </div>
    </div>
  );
};
