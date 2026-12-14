import { CSSProperties, useState } from 'react';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import {
  CUP_FLAVORS,
  CUP_SIZES,
  SAMPLE_KITS,
  SizeId,
  WALL_SPECS,
} from './data/cups';
import { BagDrawer, BagItem } from './components/BagDrawer';

export function App() {
  const [activeFlavorId, setActiveFlavorId] = useState<string>(CUP_FLAVORS[0].id);
  const [activeSizeId, setActiveSizeId] = useState<SizeId>('6oz');
  const [bagOpen, setBagOpen] = useState(false);
  const [bagItems, setBagItems] = useState<BagItem[]>([]);

  const flavor = CUP_FLAVORS.find((f) => f.id === activeFlavorId) ?? CUP_FLAVORS[0];
  const size = CUP_SIZES.find((s) => s.id === activeSizeId) ?? CUP_SIZES[1];

  const activePackPrice = size.basePackPrice + flavor.priceDelta;
  const totalBagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  const themeVars = {
    '--bg-primary': flavor.theme.primaryBg,
    '--bg-secondary': flavor.theme.secondaryBg,
    '--accent': flavor.theme.accent,
    '--accent-text': flavor.theme.accentText,
    '--ink': flavor.theme.ink,
    '--cream': flavor.theme.cream,
    '--muted-primary': flavor.theme.mutedOnPrimary,
  } as CSSProperties;

  const addPackToBag = (
    key: string,
    title: string,
    subtitle: string,
    unitPrice: number,
    image: string,
  ) => {
    setBagItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...prev, { key, title, subtitle, unitPrice, quantity: 1, image }];
    });
    setBagOpen(true);
  };

  const handleChangeQty = (key: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemove = (key: string) => {
    setBagItems((prev) => prev.filter((item) => item.key !== key));
  };

  return (
    <div className="page-shell" style={themeVars}>
      {/* =======================================================
          FIRST VIEWPORT: EMERALD & WAFER SPLIT COUNTER
         ======================================================= */}
      <section className="hero-stage" aria-label="Eat2Cup Flavor and Size Showcase">
        <div className="hero-split-field" aria-hidden="true" />

        <header className="site-header">
          <a href="#top" className="brand-mark">
            <svg
              className="brand-glyph"
              viewBox="0 0 36 36"
              fill="none"
              aria-hidden="true"
            >
              <rect x="4" y="4" width="28" height="6" fill="currentColor" />
              <path
                d="M7 10H29L25 32H11L7 10Z"
                fill="var(--bg-secondary)"
                stroke="currentColor"
                strokeWidth="2.5"
              />
              <path d="M12 15L22 28M24 15L14 28" stroke="#1D1108" strokeWidth="2" />
            </svg>
            <span>EAT2CUP</span>
          </a>

          <nav className="site-nav" aria-label="Primary">
            <a href="#flavors">Flavors</a>
            <a href="#sizes">Sizes</a>
            <a href="#kits">Sample Kits</a>
          </nav>

          <button
            type="button"
            className="bag-trigger"
            onClick={() => setBagOpen(true)}
            aria-label={`Open bag with ${totalBagCount} packs`}
          >
            <ShoppingBag size={16} strokeWidth={2.5} />
            <span>BAG</span>
            <span className="bag-count tabular">{totalBagCount}</span>
          </button>
        </header>

        <main id="top" className="hero-grid">
          <div className="hero-copy">
            <h1 className="hero-title">
              SIP. BITE.
              <br />
              ZERO WASTE.
            </h1>

            <p className="hero-sub">
              {flavor.name} waffled biscuit cups glazed in cocoa to hold hot tea or gelato
              for {flavor.crunchRating}—then eat the cup.
            </p>

            <div className="size-rail" role="radiogroup" aria-label="Select cup size">
              {CUP_SIZES.map((s) => {
                const isActive = s.id === activeSizeId;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="radio"
                    aria-checked={isActive}
                    className={`size-btn ${isActive ? 'active' : ''}`}
                    onClick={() => setActiveSizeId(s.id)}
                  >
                    <span className="size-oz tabular">{s.ozLabel}</span>
                    <span className="size-role tabular">
                      {s.ml} ml · ${s.basePackPrice + flavor.priceDelta}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="hero-actions">
              <button
                type="button"
                className="cta-primary tabular"
                onClick={() =>
                  addPackToBag(
                    `${flavor.id}-${size.id}`,
                    `${flavor.name} · ${size.ozLabel}`,
                    `12-pack (${size.ml} ml · ${flavor.pairing})`,
                    activePackPrice,
                    flavor.image,
                  )
                }
              >
                <span>ADD 12-PACK — ${activePackPrice}</span>
                <ArrowRight size={18} strokeWidth={2.5} />
              </button>

              <span className="hero-spec-note tabular">
                {flavor.glazeNote} · {size.heightMm}mm tall
              </span>
            </div>
          </div>

          <div className="cup-stage">
            <div
              className="cup-figure"
              style={{ transform: `scale(${size.scaleFactor})` }}
            >
              <div className="cup-img-wrap" key={flavor.id}>
                <img
                  src={flavor.image}
                  alt={`${flavor.name} waffled biscuit edible cup (${size.ozLabel})`}
                  className="hero-cup-img"
                />
              </div>
              <div className="cup-ruler-badge tabular">
                <strong>
                  {size.ozLabel} · {size.ml} ML
                </strong>
                <span>
                  {size.heightMm}mm H × {size.rimMm}mm Rim
                </span>
              </div>
            </div>
          </div>
        </main>

        {/* Bottom-left Cream Counter Flavor Dock */}
        <section
          id="flavors"
          className="flavor-dock"
          aria-label="Choose edible cup flavor"
        >
          {CUP_FLAVORS.map((item) => {
            const isSelected = item.id === activeFlavorId;
            return (
              <button
                key={item.id}
                type="button"
                className={`dock-item ${isSelected ? 'active' : ''}`}
                aria-pressed={isSelected}
                onClick={() => setActiveFlavorId(item.id)}
              >
                <img
                  src={item.image}
                  alt=""
                  className="dock-thumb"
                  aria-hidden="true"
                />
                <div>
                  <div className="dock-name">{item.shortName}</div>
                  <div className="dock-temp tabular">{item.serveTemp}</div>
                </div>
              </button>
            );
          })}
        </section>
      </section>

      {/* =======================================================
          SECTION 2: THREE SIZES MEASURED SIDE BY SIDE
         ======================================================= */}
      <section id="sizes" className="sizes-section">
        <div className="section-head">
          <h2 className="section-title">Three Sizes. Measured.</h2>
          <p className="section-note">
            Showing {flavor.name} across all three baked molds. Switch flavor above to
            preview every vessel in the lineup.
          </p>
        </div>

        <div className="size-columns">
          {CUP_SIZES.map((s) => {
            const packPrice = s.basePackPrice + flavor.priceDelta;
            const isSelected = s.id === activeSizeId;
            return (
              <article
                key={s.id}
                className={`size-column ${isSelected ? 'selected' : ''}`}
              >
                <div>
                  <div className="size-visual">
                    <img
                      src={flavor.image}
                      alt={`${flavor.name} ${s.ozLabel} cup`}
                      style={{ transform: `scale(${s.scaleFactor * 0.88})` }}
                    />
                  </div>

                  <div className="size-col-top">
                    <h3 className="size-col-title tabular">{s.ozLabel}</h3>
                    <span className="size-col-price tabular">${packPrice} / 12ct</span>
                  </div>
                  <p className="size-col-role">{s.drinkRole}</p>

                  <table className="spec-table tabular">
                    <tbody>
                      <tr>
                        <th>Capacity</th>
                        <td>{s.ml} ml</td>
                      </tr>
                      <tr>
                        <th>Height × Rim</th>
                        <td>
                          {s.heightMm}mm × {s.rimMm}mm
                        </td>
                      </tr>
                      <tr>
                        <th>Hot Pour Hold</th>
                        <td>45 min</td>
                      </tr>
                      <tr>
                        <th>Gelato Hold</th>
                        <td>60+ min</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <button
                  type="button"
                  className="col-btn tabular"
                  onClick={() => {
                    setActiveSizeId(s.id);
                    addPackToBag(
                      `${flavor.id}-${s.id}`,
                      `${flavor.name} · ${s.ozLabel}`,
                      `12-pack (${s.ml} ml · ${flavor.pairing})`,
                      packPrice,
                      flavor.image,
                    );
                  }}
                >
                  Add {s.ozLabel} Pack — ${packPrice}
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {/* =======================================================
          SECTION 3: BAKED WALL & GLAZE ARCHITECTURE
         ======================================================= */}
      <section className="craft-band" aria-label="Cup Construction">
        <div className="section-head" style={{ borderBottomColor: 'rgba(252,246,236,0.28)' }}>
          <h2 className="section-title" style={{ color: 'var(--cream)' }}>
            Built Like A Cup. Tastes Like Cookie.
          </h2>
          <p className="section-note" style={{ color: 'var(--muted-primary)' }}>
            Baked in diamond waffle presses and sealed inside with tempered cocoa so hot
            beverages never soak through.
          </p>
        </div>

        <div className="craft-rows">
          {WALL_SPECS.map((spec) => (
            <div className="craft-row" key={spec.title}>
              <h3>{spec.title}</h3>
              <p>{spec.detail}</p>
              <span className="craft-metric tabular">{spec.metric}</span>
            </div>
          ))}
        </div>
      </section>

      {/* =======================================================
          SECTION 4: SAMPLE KITS FOR HOME & CAFE BARS
         ======================================================= */}
      <section id="kits" className="kits-section">
        <div className="section-head">
          <h2 className="section-title">Sample Kits</h2>
          <p className="section-note">
            Tasting boxes for kitchen counters and cafe bar trials. Add any box straight to
            your local bag.
          </p>
        </div>

        <div className="kits-grid">
          {SAMPLE_KITS.map((kit) => (
            <article className="kit-card" key={kit.id}>
              <div>
                <div className="kit-top">
                  <div>
                    <h3 className="kit-title">{kit.title}</h3>
                    <div className="kit-audience">{kit.audience}</div>
                  </div>
                  <img
                    src={kit.highlightImage}
                    alt={kit.title}
                    className="kit-thumb"
                  />
                </div>
                <p className="kit-summary">{kit.summary}</p>
              </div>

              <div className="kit-footer">
                <div>
                  <div className="kit-price tabular">${kit.price}</div>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700 }} className="tabular">
                    {kit.cupCount} edible cups
                  </div>
                </div>
                <button
                  type="button"
                  className="kit-add"
                  onClick={() =>
                    addPackToBag(
                      kit.id,
                      kit.title,
                      `${kit.cupCount} cups · ${kit.audience}`,
                      kit.price,
                      kit.highlightImage,
                    )
                  }
                >
                  Add Box
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="site-footer">
        <div className="brand-mark">EAT2CUP</div>
        <p className="footer-note">
          Frontend design showcase for Eat2Cup edible waffled biscuit cups. Pack prices,
          pack counts, and hold times shown are demonstration catalog figures; cart state
          runs locally in your browser.
        </p>
      </footer>

      <BagDrawer
        open={bagOpen}
        items={bagItems}
        onClose={() => setBagOpen(false)}
        onChangeQty={handleChangeQty}
        onRemove={handleRemove}
        onClear={() => setBagItems([])}
      />
    </div>
  );
}

export default App;
