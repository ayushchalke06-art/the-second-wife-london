import { Clock, Instagram, MapPin, Phone } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Visit", href: "#visit" },
];

const MENU_SECTIONS = [
  {
    title: "Signature Brunch",
    items: [
      { name: "Full House English Breakfast", price: "£14.90" },
      { name: "Shakshuka with Sucuk", price: "£14.90" },
      { name: "American Dream", price: "£14.90" },
      { name: "Rose Avocado Toast", price: "£9.00" },
      { name: "Classic Eggs Benedict", price: "£8.00" },
    ],
  },
  {
    title: "Sweet & French Toast",
    items: [
      { name: "Pistachio Kunafa French Toast", price: "£13.50" },
      { name: "Nutella & Strawberry French Toast", price: "£12.90" },
      { name: "Biscoff & Banana Pancakes", price: "£11.50" },
    ],
  },
  {
    title: "Drinks & Chai",
    items: [
      { name: "Traditional Karak Chai", price: "£3.40" },
      { name: "Pistachio Frappe", price: "£5.90" },
      { name: "Spanish Iced Latte", price: "£4.50" },
      { name: "Fresh Orange Juice", price: "£4.20" },
    ],
  },
];

function App() {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-800">
      <header className="sticky top-0 z-50 border-b border-stone-200 bg-stone-50/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#home" className="font-serif text-xl font-semibold tracking-wide text-stone-900">
            The Second Wife
          </a>
          <nav className="flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm uppercase tracking-widest text-stone-600 transition-colors hover:text-rose-700"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main>
        <section id="home" className="border-b border-stone-200 bg-white">
          <div className="mx-auto max-w-6xl px-6 py-24 text-center">
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-rose-700">Whitechapel · East London</p>
            <h1 className="mx-auto max-w-3xl font-serif text-5xl font-semibold leading-tight text-stone-900 md:text-6xl">
              The Second Wife
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-stone-600">
              Aesthetic Halal Breakfast, Brunch &amp; Evening Desserts in the Heart of Whitechapel
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="#menu"
                className="rounded-full bg-rose-700 px-8 py-3 text-sm font-medium uppercase tracking-widest text-white transition-colors hover:bg-rose-800"
              >
                View the Menu
              </a>
              <a
                href="#visit"
                className="rounded-full border border-stone-300 px-8 py-3 text-sm font-medium uppercase tracking-widest text-stone-700 transition-colors hover:border-rose-700 hover:text-rose-700"
              >
                Visit Us
              </a>
            </div>
          </div>
        </section>

        <section id="about" className="border-b border-stone-200">
          <div className="mx-auto max-w-3xl px-6 py-20 text-center">
            <h2 className="font-serif text-3xl font-semibold text-stone-900">Our Story</h2>
            <p className="mt-6 text-lg leading-relaxed text-stone-600">
              Two-floor floral-mural dining room and downstairs garden space near Commercial Road &amp;
              Aldgate East, serving generous halal all-day brunch classics, artisan French toast, specialty
              coffee, and Karak Chai.
            </p>
          </div>
        </section>

        <section id="menu" className="border-b border-stone-200 bg-white">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <h2 className="text-center font-serif text-3xl font-semibold text-stone-900">The Menu</h2>
            <p className="mt-3 text-center text-sm uppercase tracking-widest text-stone-500">
              Halal · All-Day Brunch · Evening Desserts
            </p>
            <div className="mt-12 grid gap-10 md:grid-cols-3">
              {MENU_SECTIONS.map((section) => (
                <div key={section.title} className="rounded-2xl border border-stone-200 bg-stone-50 p-8">
                  <h3 className="font-serif text-xl font-semibold text-rose-700">{section.title}</h3>
                  <ul className="mt-6 space-y-5">
                    {section.items.map((item) => (
                      <li key={item.name} className="flex items-baseline justify-between gap-4">
                        <span className="text-stone-800">{item.name}</span>
                        <span className="shrink-0 font-medium text-stone-900">{item.price}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="visit">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <h2 className="text-center font-serif text-3xl font-semibold text-stone-900">Visit Us</h2>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              <div className="rounded-2xl border border-stone-200 bg-white p-8 text-center">
                <MapPin className="mx-auto h-6 w-6 text-rose-700" />
                <h3 className="mt-4 text-sm font-semibold uppercase tracking-widest text-stone-900">Find Us</h3>
                <p className="mt-3 leading-relaxed text-stone-600">
                  18 Hessel St, Whitechapel
                  <br />
                  London E1 2LP
                </p>
              </div>
              <div className="rounded-2xl border border-stone-200 bg-white p-8 text-center">
                <Clock className="mx-auto h-6 w-6 text-rose-700" />
                <h3 className="mt-4 text-sm font-semibold uppercase tracking-widest text-stone-900">Hours</h3>
                <p className="mt-3 leading-relaxed text-stone-600">
                  Mon–Sun: 8:00 AM – 4:00 PM (Brunch)
                  <br />
                  5:00 PM – 11:00 PM (Desserts &amp; Drinks)
                </p>
              </div>
              <div className="rounded-2xl border border-stone-200 bg-white p-8 text-center">
                <Phone className="mx-auto h-6 w-6 text-rose-700" />
                <h3 className="mt-4 text-sm font-semibold uppercase tracking-widest text-stone-900">
                  Contact
                </h3>
                <p className="mt-3 leading-relaxed text-stone-600">
                  <a href="tel:+447932333123" className="transition-colors hover:text-rose-700">
                    +44 7932 333123
                  </a>
                  <br />
                  <a
                    href="https://www.instagram.com/thesecond_wife"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-rose-700"
                  >
                    <Instagram className="h-4 w-4" /> @thesecond_wife
                  </a>
                </p>
              </div>
            </div>
            <div className="mt-10 text-center">
              <a
                href="https://wa.me/447932333123"
                target="_blank"
                rel="noreferrer"
                className="inline-block rounded-full bg-rose-700 px-8 py-3 text-sm font-medium uppercase tracking-widest text-white transition-colors hover:bg-rose-800"
              >
                Message Us on WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-stone-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-8 text-center text-sm text-stone-500">
          © 2026 The Second Wife · Halal Breakfast, Brunch &amp; Evening Desserts · Whitechapel, London
        </div>
      </footer>
    </div>
  );
}

export default App;
