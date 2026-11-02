import { useState } from "react";
import { Link } from "react-router-dom";
import { Flame, Clock, BadgeIndianRupee, ArrowRight, Phone, MessageCircle } from "lucide-react";
import { MENU, IMAGES, CONTACT } from "@/data/menu";

const WHY = [
  { icon: Flame, title: "Slidin' Deliciously", text: "Sauces and fillings loaded to the brim — every slider hits hard." },
  { icon: Clock, title: "Made-To-Order, Quick", text: "Fresh off the grill when you order. Never sitting under a heat lamp." },
  { icon: BadgeIndianRupee, title: "Fair Prices", text: "Honest food at honest prices. Sliders from just ₹139." },
];

const TABS = [
  { key: "veg", label: "Veg Sliders" },
  { key: "nonVeg", label: "Non-Veg Sliders" },
  { key: "sides", label: "Sides" },
  { key: "dessert", label: "Dessert" },
  { key: "drinks", label: "Drinks" },
];

export default function Home() {
  const [tab, setTab] = useState("veg");
  const active = MENU[tab];

  return (
    <div data-testid="home-page">
      {/* Hero — full width photo with dark overlay */}
      <section className="relative" data-testid="hero-section">
        <div className="relative h-[70vh] md:h-[85vh] overflow-hidden">
          <img src={IMAGES.hero} alt="GOAT slider" className="absolute inset-0 w-full h-full object-cover" data-testid="hero-image" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(2,68,35,0.85), rgba(2,68,35,0.25) 55%, rgba(0,0,0,0.15))" }} />
          <div className="relative max-w-7xl mx-auto px-4 md:px-8 h-full flex flex-col justify-end pb-14 md:pb-20">
            <span className="badge-sticker inline-block w-fit px-5 py-2 text-sm font-semibold uppercase tracking-widest mb-5" style={{ background: "var(--goat-yellow)", color: "var(--goat-green)" }} data-testid="hero-badge">
              The GOAT of Sliders
            </span>
            <h1 className="text-5xl md:text-7xl uppercase leading-none tracking-tighter" style={{ color: "var(--goat-cream)" }} data-testid="hero-heading">
              The Greatest Sliders<br />
              <span style={{ color: "var(--goat-orange)" }}>Of All Time</span>
            </h1>
            <p className="mt-4 text-lg md:text-xl max-w-md" style={{ color: "var(--goat-cream)" }} data-testid="hero-subtext">
              Slidin' Deliciously — fresh, made-to-order and quick, delivered straight to your door.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <Link
                to="/order"
                className="sticker-btn px-7 py-4 font-display uppercase text-base"
                style={{ background: "var(--goat-orange)", color: "var(--goat-white)", borderColor: "var(--goat-white)", boxShadow: "4px 4px 0px var(--goat-white)" }}
                data-testid="hero-order-btn"
              >
                Order Now
              </Link>
              <Link
                to="/menu"
                className="sticker-btn px-7 py-4 font-display uppercase text-base"
                style={{ background: "var(--goat-cream)", color: "var(--goat-green)" }}
                data-testid="hero-menu-btn"
              >
                See The Menu
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Ticker */}
      <div className="overflow-hidden py-3" style={{ background: "var(--goat-orange)", borderTop: "3px solid var(--goat-green)", borderBottom: "3px solid var(--goat-green)" }} data-testid="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {["Fresh • Made-To-Order • Quick", "Sliders From Just ₹139", "Slidin' Deliciously", "Party Crates For Your Crew"].map((msg) => (
                <span key={msg} className="flex items-center font-display uppercase text-base md:text-lg tracking-wide whitespace-nowrap" style={{ color: "var(--goat-white)" }}>
                  <span className="px-6">{msg}</span>
                  <span style={{ color: "var(--goat-yellow)" }}>★</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Our Story */}
      <section id="story" className="scroll-mt-24 max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24" data-testid="story-section">
        <span className="badge-sticker inline-block px-5 py-2 text-sm font-semibold uppercase tracking-widest mb-6" style={{ background: "var(--goat-yellow)", color: "var(--goat-green)" }} data-testid="story-badge">
          Our Story
        </span>
        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="text-4xl md:text-5xl uppercase" style={{ color: "var(--goat-green)" }} data-testid="story-heading">
              G.O.A.T Sliders
            </h2>
            <p className="mt-6 text-lg md:text-xl" style={{ color: "var(--goat-green)" }} data-testid="story-text-1">
              Every food brand has a beginning. G.O.A.T Sliders started with a long-standing dream of creating something of our own in the world of food. The idea was never just to open another food outlet or add one more name to the list of burger and sandwich brands. The goal was to build something different, with a menu that reflected a genuine love for experimenting with flavours.
            </p>
            <p className="mt-4 text-lg md:text-xl" style={{ color: "var(--goat-green)" }} data-testid="story-text-2">
              That thought led to one question: why stick to the usual when food offers so many possibilities?
            </p>
            <p className="mt-4 text-lg md:text-xl" style={{ color: "var(--goat-green)" }} data-testid="story-text-3">
              The answer came in the form of sliders. Small, versatile and full of potential, sliders offered the perfect canvas to bring together familiar ingredients, unexpected combinations and flavours inspired by different cuisines. What began as an idea gradually took shape into a menu built around one simple philosophy: small bites should never mean small flavours.
            </p>
          </div>
          <div className="sticker-card sticker-card-orange overflow-hidden p-0 min-h-72 md:sticky md:top-28">
            <img src={IMAGES.veg} alt="Fresh GOAT sliders" className="w-full h-80 md:h-full object-cover" data-testid="story-image" />
          </div>
        </div>

        <div className="mt-10 max-w-3xl space-y-4">
          <p className="text-lg md:text-xl" style={{ color: "var(--goat-green)" }} data-testid="story-text-4">
            At G.O.A.T Sliders, every recipe is created with attention to the little things that make food enjoyable. Soft, toasted pav, flavourful fillings, homemade sauces and generous amounts of cheese form the heart of our sliders. From the first bite to that satisfying cheese pull, every element has a role to play.
          </p>
          <p className="text-lg md:text-xl" style={{ color: "var(--goat-green)" }} data-testid="story-text-5">
            The menu brings together Indian comfort food and global inspirations. There is the familiar goodness of Cheesy Pav Bhaji and Paneer Tikka Sliders, the Italian-inspired flavours of Pizza Sliders and the bold taste of Korean Kimchi Sliders. For those who enjoy meatier flavours, options such as Butter Chicken, Chicken Keema and Mutton Keema Sliders add another dimension to the experience.
          </p>
          <p className="text-lg md:text-xl" style={{ color: "var(--goat-green)" }} data-testid="story-text-6">
            The experience doesn't end with sliders. Crispy fries, baked cheesy nachos and indulgent brownies make it easy to turn a quick snack into a complete food feast.
          </p>
        </div>

        <div className="mt-10 sticker-card p-8 md:p-10" style={{ background: "var(--goat-yellow)" }} data-testid="story-goat-card">
          <p className="text-lg md:text-xl" style={{ color: "var(--goat-green)" }} data-testid="story-text-7">
            The name G.O.A.T stands for <span className="font-display">Greatest of All Times</span>. It's a playful expression of the ambition behind the brand: to create food that people remember, recommend and crave again.
          </p>
          <p className="mt-4 font-display text-xl md:text-2xl uppercase" style={{ color: "var(--goat-orange)" }} data-testid="story-text-8">
            Born from a simple desire to do something different, G.O.A.T Sliders is all about creative combinations, homemade flavours and plenty of cheese.
          </p>
        </div>
      </section>

      {/* Video feature */}
      <section className="py-16" data-testid="video-section">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-10 items-center">
          <div className="order-2 md:order-1">
            <span className="badge-sticker inline-block px-5 py-2 text-sm font-semibold uppercase tracking-widest mb-6" style={{ background: "var(--goat-yellow)", color: "var(--goat-green)" }} data-testid="video-badge">
              Straight From The Grill
            </span>
            <h2 className="text-4xl md:text-5xl uppercase" style={{ color: "var(--goat-green)" }} data-testid="video-heading">
              Watch The Cheese Pull
            </h2>
            <p className="mt-6 text-lg md:text-xl" style={{ color: "var(--goat-green)" }} data-testid="video-text">
              Soft toasted pav, homemade sauces and a generous layer of molten cheese — this is what every GOAT slider looks like fresh off the grill.
            </p>
            <Link
              to="/order"
              className="sticker-btn inline-block mt-8 px-7 py-4 font-display uppercase text-base"
              style={{ background: "var(--goat-orange)", color: "var(--goat-white)" }}
              data-testid="video-order-btn"
            >
              Taste It Yourself
            </Link>
          </div>
          <div className="order-1 md:order-2 sticker-card sticker-card-orange overflow-hidden p-0 mx-auto w-full max-w-sm">
            <video
              src="/assets/goat-video.mp4"
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-auto block"
              data-testid="brand-video"
            />
          </div>
        </div>
      </section>

      {/* Tabbed menu — like Good Flippin' */}
      <section id="menu" className="scroll-mt-24 py-16" style={{ background: "var(--goat-green)" }} data-testid="home-menu-section">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-10">
            <h2 className="text-4xl md:text-5xl uppercase" style={{ color: "var(--goat-cream)" }} data-testid="home-menu-heading">
              Sliders &amp; More
            </h2>
          </div>
          <div className="flex justify-center flex-wrap gap-2 md:gap-3 mb-10" data-testid="menu-tabs">
            {TABS.map((t) => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className="px-5 py-2.5 rounded-full font-semibold uppercase text-sm tracking-wide transition-colors"
                style={{
                  background: tab === t.key ? "var(--goat-orange)" : "transparent",
                  color: tab === t.key ? "var(--goat-white)" : "var(--goat-cream)",
                  border: "2.5px solid var(--goat-orange)",
                }}
                data-testid={`menu-tab-${t.key}`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {active.items.map((item) => (
              <div key={item.name} className="sticker-card p-6 flex items-baseline justify-between gap-3" data-testid={`home-menu-item-${item.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>
                <span className="text-base md:text-lg font-medium" style={{ color: "var(--goat-green)" }}>{item.name}</span>
                <span className="font-display text-xl shrink-0" style={{ color: "var(--goat-orange)" }}>₹{item.price}</span>
              </div>
            ))}
          </div>
          {active.note && (
            <p className="mt-6 text-center text-base italic" style={{ color: "var(--goat-yellow)" }} data-testid={`menu-note-${tab}`}>
              {active.note}
            </p>
          )}
          <div className="mt-12 flex justify-center gap-4 flex-wrap">
            <Link
              to="/menu"
              className="sticker-btn px-7 py-4 font-display uppercase text-base"
              style={{ background: "var(--goat-cream)", color: "var(--goat-green)" }}
              data-testid="home-full-menu-btn"
            >
              Full Menu
            </Link>
            <Link
              to="/order"
              className="sticker-btn px-7 py-4 font-display uppercase text-base"
              style={{ background: "var(--goat-orange)", color: "var(--goat-white)", borderColor: "var(--goat-white)", boxShadow: "4px 4px 0px var(--goat-white)" }}
              data-testid="home-menu-order-btn"
            >
              Order Online
            </Link>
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
              <img src={IMAGES.party} alt="Party crate of GOAT sliders" className="w-full h-80 object-cover" data-testid="party-image" />
            </div>
            <span className="badge-sticker absolute -bottom-4 left-6 px-4 py-2 font-display uppercase text-sm -rotate-3" style={{ background: "var(--goat-yellow)", color: "var(--goat-green)" }} data-testid="party-quote-badge">
              Custom quotes for 10+ people
            </span>
          </div>
        </div>
      </section>

      {/* Contact Us */}
      <section id="contact" className="scroll-mt-24 max-w-7xl mx-auto px-4 md:px-8 py-20" data-testid="contact-section">
        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          <div className="sticker-card p-8 md:p-10 flex flex-col justify-center" style={{ background: "var(--goat-green)" }}>
            <h2 className="text-4xl md:text-5xl uppercase" style={{ color: "var(--goat-cream)" }} data-testid="contact-heading">
              Contact Us
            </h2>
            <p className="mt-4 text-lg md:text-xl" style={{ color: "var(--goat-cream)" }} data-testid="contact-text">
              Craving a slider, planning a party crate, or just want to say hi? We're online-only for now — every order goes straight from our grill to your door.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <a
                href={`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent("Hi GOAT Sliders! I'd like to order.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="sticker-btn px-6 py-4 flex items-center justify-center gap-3 font-semibold uppercase text-sm"
                style={{ background: "var(--goat-orange)", color: "var(--goat-white)", borderColor: "var(--goat-white)", boxShadow: "4px 4px 0px var(--goat-white)" }}
                data-testid="contact-whatsapp-btn"
                aria-label="Chat on WhatsApp"
              >
                <MessageCircle size={20} /> {CONTACT.whatsappDisplay}
              </a>
              <a
                href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}
                className="sticker-btn px-6 py-4 flex items-center justify-center gap-3 font-semibold uppercase text-sm"
                style={{ background: "var(--goat-yellow)", color: "var(--goat-green)", borderColor: "var(--goat-white)", boxShadow: "4px 4px 0px var(--goat-white)" }}
                data-testid="contact-call-btn"
                aria-label="Call us"
              >
                <Phone size={20} /> {CONTACT.phone}
              </a>
            </div>
          </div>
          <div className="sticker-card sticker-card-orange p-8 md:p-10 text-center flex flex-col justify-center" style={{ background: "var(--goat-yellow)" }} data-testid="home-cta-card">
            <h3 className="text-3xl md:text-4xl uppercase" style={{ color: "var(--goat-green)" }} data-testid="home-cta-heading">
              Craving a slider?
            </h3>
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
        </div>
      </section>
    </div>
  );
}
