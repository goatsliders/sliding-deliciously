import { Link } from "react-router-dom";
import { MENU, IMAGES } from "@/data/menu";

const SECTION_META = [
  { key: "veg", image: IMAGES.veg },
  { key: "nonVeg", image: IMAGES.chicken },
  { key: "sides", image: IMAGES.fries },
  { key: "dessert", image: IMAGES.dessert },
  { key: "drinks", image: IMAGES.drinks },
];

export default function Menu() {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-16" data-testid="menu-page">
      <span className="badge-sticker inline-block px-5 py-2 text-sm font-semibold uppercase tracking-widest mb-6" style={{ background: "var(--goat-yellow)", color: "var(--goat-green)" }} data-testid="menu-badge">
        Fresh • Made-to-order • Quick
      </span>
      <h1 className="text-5xl md:text-6xl uppercase tracking-tighter" style={{ color: "var(--goat-green)" }} data-testid="menu-heading">
        The Full Menu
      </h1>
      <p className="mt-4 text-lg md:text-xl max-w-xl" style={{ color: "var(--goat-green)" }} data-testid="menu-subtext">
        Every slider is made fresh when you order. Pick your favourites and place your order.
      </p>

      <div className="mt-14 space-y-16">
        {SECTION_META.map(({ key, image }) => {
          const section = MENU[key];
          return (
            <section key={key} data-testid={`menu-section-${key}`}>
              <div className="flex items-center gap-6 mb-8 flex-wrap">
                <div className="sticker-card p-0 overflow-hidden w-28 h-28 shrink-0">
                  <img src={image} alt={section.title} className="w-full h-full object-cover" data-testid={`menu-image-${key}`} />
                </div>
                <h2 className="text-4xl md:text-5xl uppercase" style={{ color: "var(--goat-orange)" }} data-testid={`menu-section-heading-${key}`}>
                  {section.title}
                </h2>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {section.items.map((item) => (
                  <div key={item.name} className="sticker-card p-6 flex items-baseline justify-between gap-3" data-testid={`menu-item-${item.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>
                    <span className="text-base md:text-lg font-medium" style={{ color: "var(--goat-green)" }}>{item.name}</span>
                    <span className="font-display text-xl shrink-0" style={{ color: "var(--goat-orange)" }}>₹{item.price}</span>
                  </div>
                ))}
              </div>
              {section.note && (
                <p className="mt-4 text-base italic" style={{ color: "var(--goat-green)" }} data-testid={`menu-note-${key}`}>
                  {section.note}
                </p>
              )}
            </section>
          );
        })}
      </div>

      <div className="mt-20 text-center">
        <Link
          to="/order"
          className="sticker-btn inline-block px-8 py-4 font-display uppercase text-base"
          style={{ background: "var(--goat-orange)", color: "var(--goat-white)" }}
          data-testid="menu-order-btn"
        >
          Place Your Order
        </Link>
      </div>
    </div>
  );
}
