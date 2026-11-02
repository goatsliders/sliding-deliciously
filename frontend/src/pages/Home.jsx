import { Link } from "react-router-dom";
import { Flame, Clock, BadgeIndianRupee, ArrowRight } from "lucide-react";
import { MENU, IMAGES, CONTACT } from "@/data/menu";

const WHY = [
  { icon: Flame, title: "Big Flavour", text: "Sauces and fillings loaded to the brim — every slider hits hard." },
  { icon: Clock, title: "Made-To-Order, Quick", text: "Fresh off the grill when you order. Never sitting under a heat lamp." },
  { icon: BadgeIndianRupee, title: "Fair Prices", text: "Honest food at honest prices. Sliders from just ₹139." },
];

const MenuList = ({ section, testid }) => (
  <div className="sticker-card p-6" data-testid={testid}>
    <h3 className="text-2xl uppercase mb-4" style={{ color: "var(--goat-green)" }}>{section.title}</h3>
    <ul className="space-y-3">
      {section.items.slice(0, 5).map((item) => (
        <li key={item.name} className="flex items-baseline justify-between gap-3" data-testid={`home-menu-item-${item.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>
          <span className="text-base md:text-lg" style={{ color: "var(--goat-green)" }}>{item.name}</span>
          <span className="flex-1 border-b-2 border-dotted" style={{ borderColor: "var(--goat-orange)" }} />
          <span className="font-display text-lg" style={{ color: "var(--goat-orange)" }}>₹{item.price}</span>
        </li>
      ))}
    </ul>
  </div>
);

export default function Home() {
  return (
    <div data-testid="home-page">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 pt-12 md:pt-20 pb-16 grid md:grid-cols-2 gap-10 items-center" data-testid="hero-section">
        <div>
          <span className="badge-sticker inline-block px-5 py-2 text-sm font-semibold uppercase tracking-widest mb-6" style={{ background: "var(--goat-yellow)", color: "var(--goat-green)" }} data-testid="hero-badge">
            Sliders, not burgers
          </span>
          <h1 className="text-5xl md:text-7xl uppercase leading-none tracking-tighter" style={{ color: "var(--goat-green)" }} data-testid="hero-heading">
            The Greatest Sliders<br />
            <span style={{ color: "var(--goat-orange)" }}>Of All Time</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl max-w-md" style={{ color: "var(--goat-green)" }} data-testid="hero-subtext">
            Fresh, made-to-order and quick. Big flavour, fair prices — delivered straight to your door.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/order"
              className="sticker-btn px-7 py-4 font-display uppercase text-base"
              style={{ background: "var(--goat-orange)", color: "var(--goat-white)" }}
              data-testid="hero-order-btn"
            >
              Place Your Order
            </Link>
            <Link
              to="/menu"
              className="sticker-btn px-7 py-4 font-display uppercase text-base"
              style={{ background: "var(--goat-white)", color: "var(--goat-green)" }}
              data-testid="hero-menu-btn"
            >
              See The Menu
            </Link>
          </div>
        </div>
        <div className="relative">
          <div className="sticker-card overflow-hidden p-0" data-testid="hero-image-card">
            <img src={IMAGES.hero} alt="GOAT slider" className="w-full h-80 md:h-96 object-cover" data-testid="hero-image" />
          </div>
          <span className="badge-sticker absolute -top-4 -right-2 px-4 py-2 font-display uppercase text-sm rotate-6" style={{ background: "var(--goat-orange)", color: "var(--goat-white)" }} data-testid="hero-price-badge">
            From ₹139
          </span>
        </div>
      </section>

      {/* Menu front and center */}
      <section className="py-16" style={{ background: "var(--goat-green)" }} data-testid="home-menu-section">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
            <h2 className="text-4xl md:text-5xl uppercase" style={{ color: "var(--goat-cream)" }} data-testid="home-menu-heading">
              The Menu
            </h2>
            <Link to="/menu" className="flex items-center gap-2 font-semibold uppercase text-sm tracking-wide" style={{ color: "var(--goat-yellow)" }} data-testid="home-full-menu-link">
              Full menu <ArrowRight size={18} />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <MenuList section={MENU.veg} testid="home-menu-veg" />
            <MenuList section={MENU.nonVeg} testid="home-menu-nonveg" />
          </div>
          <div className="mt-6 grid md:grid-cols-3 gap-6">
            <MenuList section={MENU.sides} testid="home-menu-sides" />
            <MenuList section={MENU.dessert} testid="home-menu-dessert" />
            <MenuList section={MENU.drinks} testid="home-menu-drinks" />
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-20" data-testid="story-section">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div className="sticker-card sticker-card-orange overflow-hidden p-0 order-2 md:order-1">
            <img src={IMAGES.veg} alt="Fresh GOAT slider being made" className="w-full h-80 object-cover" data-testid="story-image" />
          </div>
          <div className="order-1 md:order-2">
            <span className="badge-sticker inline-block px-5 py-2 text-sm font-semibold uppercase tracking-widest mb-6" style={{ background: "var(--goat-yellow)", color: "var(--goat-green)" }} data-testid="story-badge">
              Our Story
            </span>
            <h2 className="text-4xl md:text-5xl uppercase" style={{ color: "var(--goat-green)" }} data-testid="story-heading">
              Sliders. Not Burgers.
            </h2>
            <p className="mt-6 text-lg md:text-xl" style={{ color: "var(--goat-green)" }} data-testid="story-text-1">
              GOAT Sliders started with one stubborn idea: the humble slider deserves better. Not a mini burger — a proper slider, built its own way, loaded with fillings that actually taste of something.
            </p>
            <p className="mt-4 text-lg md:text-xl" style={{ color: "var(--goat-green)" }} data-testid="story-text-2">
              Everything is made fresh, to order, and out the door quick. We're online-only for now, which means every order goes straight from our grill to your door — no compromises, no heat lamps.
            </p>
          </div>
        </div>
      </section>

      {/* Why GOAT */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-20" data-testid="why-section">
        <h2 className="text-4xl md:text-5xl uppercase mb-12" style={{ color: "var(--goat-green)" }} data-testid="why-heading">
          Why GOAT?
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {WHY.map((w) => (
            <div key={w.title} className="sticker-card sticker-card-orange p-8" data-testid={`why-card-${w.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>
              <div className="badge-sticker inline-flex p-3 mb-5" style={{ background: "var(--goat-yellow)" }}>
                <w.icon size={26} color="#024423" />
              </div>
              <h3 className="text-2xl uppercase mb-3" style={{ color: "var(--goat-green)" }}>{w.title}</h3>
              <p className="text-base md:text-lg" style={{ color: "var(--goat-green)" }}>{w.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Party Crates */}
      <section className="py-16" style={{ background: "var(--goat-green)" }} data-testid="party-section">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="badge-sticker inline-block px-5 py-2 text-sm font-semibold uppercase tracking-widest mb-6" style={{ background: "var(--goat-yellow)", color: "var(--goat-green)", borderColor: "var(--goat-cream)", boxShadow: "3px 3px 0px var(--goat-cream)" }} data-testid="party-badge">
              Offices • Parties • Events
            </span>
            <h2 className="text-4xl md:text-5xl uppercase" style={{ color: "var(--goat-cream)" }} data-testid="party-heading">
              Party Crates
            </h2>
            <p className="mt-6 text-lg md:text-xl" style={{ color: "var(--goat-cream)" }} data-testid="party-text">
              Feeding a whole office or a full house party? Our slider crates are built for crowds — mix and match veg and non-veg sliders, add fries, nachos and cold brews, and we'll have it all made fresh and delivered quick.
            </p>
            <p className="mt-4 text-lg md:text-xl" style={{ color: "var(--goat-cream)" }} data-testid="party-text-2">
              Tell us your headcount and budget on WhatsApp, and we'll put together a crate that works.
            </p>
            <a
              href={`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent("Hi GOAT Sliders! I'd like to plan a Party Crate. Headcount: ")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="sticker-btn inline-flex items-center gap-2 mt-8 px-7 py-4 font-display uppercase text-base"
              style={{ background: "var(--goat-orange)", color: "var(--goat-white)", borderColor: "var(--goat-white)", boxShadow: "4px 4px 0px var(--goat-white)" }}
              data-testid="party-whatsapp-btn"
              aria-label="Plan a party crate on WhatsApp"
            >
              Plan My Crate <ArrowRight size={18} />
            </a>
          </div>
          <div className="relative">
            <div className="sticker-card overflow-hidden p-0" style={{ borderColor: "var(--goat-white)", boxShadow: "6px 6px 0px var(--goat-orange)" }}>
              <img src={IMAGES.chicken} alt="Party crate of GOAT sliders" className="w-full h-80 md:h-96 object-cover" data-testid="party-image" />
            </div>
            <span className="badge-sticker absolute -bottom-4 -left-2 px-4 py-2 font-display uppercase text-sm -rotate-3" style={{ background: "var(--goat-yellow)", color: "var(--goat-green)" }} data-testid="party-quote-badge">
              Custom quotes for 10+ people
            </span>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 pb-20" data-testid="home-cta-section">
        <div className="sticker-card sticker-card-orange p-10 md:p-14 text-center" style={{ background: "var(--goat-yellow)" }}>
          <h2 className="text-4xl md:text-5xl uppercase" style={{ color: "var(--goat-green)" }} data-testid="home-cta-heading">
            Craving a slider?
          </h2>
          <p className="mt-4 text-lg md:text-xl" style={{ color: "var(--goat-green)" }}>
            Order now — fresh off the grill, quick to your door.
          </p>
          <Link
            to="/order"
            className="sticker-btn inline-block mt-8 px-8 py-4 font-display uppercase text-base"
            style={{ background: "var(--goat-orange)", color: "var(--goat-white)" }}
            data-testid="home-cta-order-btn"
          >
            Place Your Order
          </Link>
        </div>
      </section>
    </div>
  );
}
