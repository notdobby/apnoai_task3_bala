'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Clock3,
  Coffee,
  Info,
  Instagram,
  Leaf,
  MapPin,
  Menu,
  Moon,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';

const FORM_ENDPOINT = 'https://formspree.io/f/xljbkokr';

type MenuItem = {
  name: string;
  category: string;
  description: string;
  detail: string;
  tastingNotes: string;
  price: string;
  tag: string;
  tone: string;
};

const menuItems: MenuItem[] = [
  {
    name: 'Maple Sea Salt',
    category: 'Cold brew',
    description: 'Silky cold brew, maple cream, sea salt foam.',
    detail: 'Our signature cold brew is steeped for 24 hours, then finished with maple cream and a delicate sea salt foam.',
    tastingNotes: 'Maple · cacao · sea salt',
    price: '500₹',
    tag: 'House favorite',
    tone: 'gold',
  },
  {
    name: 'The Green Room',
    category: 'Signature latte',
    description: 'Ceremonial matcha, vanilla, oat milk, ice.',
    detail: 'A velvety ceremonial matcha layered with vanilla bean and creamy oat milk for an easy, bright ritual.',
    tastingNotes: 'Grassy · vanilla · toasted oat',
    price: '600₹',
    tag: 'New ritual',
    tone: 'green',
  },
  {
    name: 'Cocoa Cloud',
    category: 'Cold brew',
    description: 'Dark cocoa, brown sugar, cold brew, cream.',
    detail: 'Deep, smooth and softly sweet. Dark cocoa and brown sugar meet our house cold brew under a cloud of cream.',
    tastingNotes: 'Dark chocolate · brown sugar · cream',
    price: '650₹',
    tag: 'Best seller',
    tone: 'cocoa',
  },
  {
    name: 'Citrus Tonic',
    category: 'Refreshers',
    description: 'Espresso, grapefruit tonic, rosemary, bright finish.',
    detail: 'A sparkling espresso tonic with grapefruit and rosemary. Crisp, aromatic and made for sunny afternoons.',
    tastingNotes: 'Grapefruit · espresso · rosemary',
    price: '400₹',
    tag: 'Light + bright',
    tone: 'orange',
  },
  {
    name: 'Vanilla Oat',
    category: 'Signature latte',
    description: 'Double shot, vanilla bean, toasted oat milk.',
    detail: 'A comforting double shot with real vanilla bean and toasted oat milk. Familiar, but never ordinary.',
    tastingNotes: 'Vanilla · caramel · toasted grain',
    price: '500₹',
    tag: 'Comfort cup',
    tone: 'cream',
  },
  {
    name: 'Black Sesame',
    category: 'Cold brew',
    description: 'Roasty cold brew, black sesame cream, raw sugar.',
    detail: 'A roasty cold brew topped with nutty black sesame cream and just enough raw sugar to round it out.',
    tastingNotes: 'Black sesame · roast · raw sugar',
    price: '700₹',
    tag: 'For the curious',
    tone: 'dark',
  },
];

const categories = ['All drinks', 'Cold brew', 'Signature latte', 'Refreshers'];

export default function Home() {
  const [isDark, setIsDark] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All drinks');
  const [addedItem, setAddedItem] = useState<string | null>(null);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'success' | 'error'>('idle');

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('april-coffee-theme');
    setIsDark(savedTheme === 'dark');

    const loadingTimer = window.setTimeout(() => setIsLoading(false), 1250);
    return () => window.clearTimeout(loadingTimer);
  }, []);

  useEffect(() => {
    window.localStorage.setItem('april-coffee-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  useEffect(() => {
    const revealElements = document.querySelectorAll<HTMLElement>('[data-reveal]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    revealElements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!selectedItem) return undefined;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedItem(null);
    };

    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [selectedItem]);

  const filteredItems = activeCategory === 'All drinks'
    ? menuItems
    : menuItems.filter((item) => item.category === activeCategory);

  const handleAddItem = (name: string) => {
    setAddedItem(name);
    window.setTimeout(() => setAddedItem(null), 1800);
  };

  const handleContactSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setSubmitting(true);
    setFormStatus('idle');

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData,
      });

      if (!response.ok) {
        setFormStatus('error');
        return;
      }

      form.reset();
      setFormStatus('success');
    } catch {
      setFormStatus('error');
    } finally {
      setSubmitting(false);
    }
  };

  const scrollToVisit = () => {
    document.querySelector('#visit')?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <div className={`site-shell ${isDark ? 'dark-mode' : ''}`}>
      {isLoading && (
        <div className="loading-screen" aria-live="polite">
          <div className="loading-cup">
            <span className="loading-steam loading-steam-one" />
            <span className="loading-steam loading-steam-two" />
            <Coffee size={28} strokeWidth={1.5} />
          </div>
          <p>Pouring something good<span className="loading-dots">...</span></p>
          <div className="loading-line"><span /></div>
        </div>
      )}

      <div className="announcement-bar">
        <span><Sparkles size={14} /> Seasonal drop: maple sea salt cold brew is here</span>
        <a href="#menu">See what&apos;s new <ArrowUpRight size={13} /></a>
      </div>

      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="April Coffee home">
          <span className="wordmark-mark">A</span>
          <span>April<span className="wordmark-dot">.</span></span>
        </a>

        <nav className={`main-nav ${menuOpen ? 'open' : ''}`} aria-label="Main navigation">
          <a href="#menu" onClick={() => setMenuOpen(false)}>Menu</a>
          <a href="#story" onClick={() => setMenuOpen(false)}>Our story</a>
          <a href="#visit" onClick={() => setMenuOpen(false)}>Visit</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>

        <div className="header-actions">
          <button className="icon-button theme-button" type="button" onClick={() => setIsDark((value) => !value)} aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`} aria-pressed={isDark}>
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button className="bag-button" type="button" onClick={scrollToVisit}>
            <ShoppingBag size={17} />
            <span>Order ahead</span>
          </button>
          <button className="menu-toggle" type="button" onClick={() => setMenuOpen((value) => !value)} aria-label="Toggle navigation" aria-expanded={menuOpen}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero section-pad" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow peek-in peek-one"><span className="eyebrow-line" /> Coffee, but make it a ritual</p>
            <h1 id="hero-title" className="peek-in peek-two">Cold brew<br /><em>with a little</em><br />more character.</h1>
            <p className="hero-description peek-in peek-three">Small-batch coffee for slow mornings, long conversations, and everything in between.</p>
            <div className="hero-actions peek-in peek-four">
              <a className="button button-dark" href="#menu">Explore the menu <ArrowDownRight size={17} /></a>
              <a className="text-link" href="#story">Why April <ArrowUpRight size={15} /></a>
            </div>
            <div className="hero-meta peek-in peek-five">
              <div className="meta-item"><span className="meta-number">04</span><span>origin stories<br />in every cup</span></div>
              <div className="meta-divider" />
              <div className="meta-item"><span className="meta-number">24h</span><span>steeped<br />to perfection</span></div>
            </div>
          </div>

          <div className="hero-visual peek-in peek-two">
            <div className="hero-circle peek-in peek-three" />
            <div className="hero-label hero-label-top peek-in peek-four">Slow brewed<br />boldly served</div>
            <div className="hero-label hero-label-bottom peek-in peek-five">No shortcuts<br />just good coffee</div>
            <div className="hero-image-wrap peek-in peek-three">
              <Image src="/images/Swirling_Caramel_Iced_Latte.png" alt="Iced coffee with creamy swirls and ice" fill priority sizes="(max-width: 900px) 84vw, 46vw" className="hero-image" />
            </div>
            <div className="hero-stamp peek-in peek-five"><span>100%</span><small>real<br />ingredients</small></div>
            <span className="hero-spark spark-one peek-in peek-four">✦</span>
            <span className="hero-spark spark-two peek-in peek-five">✦</span>
          </div>
        </section>

        <section className="ticker" aria-label="April Coffee values">
          <div className="ticker-track">
            <span>Ethically sourced</span><b>✦</b><span>Thoughtfully roasted</span><b>✦</b><span>Always served cold</span><b>✦</b><span>Made for your everyday</span><b>✦</b><span>Ethically sourced</span><b>✦</b><span>Thoughtfully roasted</span>
          </div>
        </section>

        <section className="menu-section section-pad" id="menu" aria-labelledby="menu-title">
          <div className="section-heading" data-reveal="up">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" /> The good stuff</p>
              <h2 id="menu-title">Find your<br /><em>new favorite.</em></h2>
            </div>
            <p className="section-intro">Whether you like it deep and chocolatey or bright and unexpected, there&apos;s a cup here with your name on it.</p>
          </div>

          <div className="category-tabs" data-reveal="up" data-reveal-delay="1" role="tablist" aria-label="Drink categories">
            {categories.map((category) => (
              <button key={category} type="button" className={activeCategory === category ? 'active' : ''} onClick={() => setActiveCategory(category)} role="tab" aria-selected={activeCategory === category}>
                {category}
              </button>
            ))}
          </div>

          <div className="menu-grid">
            {filteredItems.map((item, index) => (
              <article className={`drink-card tone-${item.tone}`} key={item.name} data-reveal="up" data-reveal-delay={`${(index % 3) + 1}`}>
                <button className="drink-art" type="button" onClick={() => setSelectedItem(item)} aria-label={`View details for ${item.name}`}>
                  <span className="drink-index">0{index + 1}</span>
                  <span className="drink-tag">{item.tag}</span>
                  <div className="drink-orb" />
                  <Image src="/images/Swirling_Caramel_Iced_Latte.png" alt="" fill sizes="(max-width: 700px) 86vw, 28vw" className="drink-image" />
                  <span className="drink-hover-label"><Info size={14} /> View details</span>
                </button>
                <div className="drink-info">
                  <div>
                    <p className="drink-category">{item.category}</p>
                    <h3>{item.name}</h3>
                  </div>
                  <span className="drink-price">{item.price}</span>
                </div>
                <p className="drink-description">{item.description}</p>
                <div className="drink-actions">
                  <button className="add-button" type="button" onClick={() => handleAddItem(item.name)}>
                    {addedItem === item.name ? <><Check size={16} /> Added</> : <><Plus size={16} /> Add to order</>}
                  </button>
                  <button className="view-button" type="button" onClick={() => setSelectedItem(item)}>Details <ArrowUpRight size={13} /></button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="story-section section-pad" id="story" aria-labelledby="story-title">
          <div className="story-photo" data-reveal="left">
            <div className="story-photo-grid" />
            <Image src="/images/Swirling_Caramel_Iced_Latte.png" alt="Close-up of April Coffee's signature iced drink" fill sizes="(max-width: 900px) 100vw, 50vw" className="story-image" />
            <div className="story-photo-caption"><Leaf size={15} /> Brewed with intention</div>
          </div>
          <div className="story-copy" data-reveal="right">
            <p className="eyebrow"><span className="eyebrow-line" /> A little about us</p>
            <h2 id="story-title">Good coffee<br /><em>should feel</em><br />like something.</h2>
            <p>April started with a simple idea: make the coffee we actually want to drink. The kind with clarity, balance, and enough personality to turn a regular Tuesday into a very good one.</p>
            <p>We source thoughtfully, steep patiently, and never rush the details. Because the best part of a coffee ritual is the part you get to keep.</p>
            <a className="text-link" href="#visit">Come say hello <ArrowUpRight size={15} /></a>
          </div>
        </section>

        <section className="visit-section section-pad" id="visit" aria-labelledby="visit-title">
          <div className="visit-heading" data-reveal="left">
            <p className="eyebrow"><span className="eyebrow-line" /> Find us in the real world</p>
            <h2 id="visit-title">Your corner<br /><em>of the day.</em></h2>
          </div>
          <div className="visit-details" data-reveal="right">
            <div className="visit-detail"><span className="detail-icon"><MapPin size={17} /></span><div><strong>14 Hill Road, Bandra West</strong><span>Mumbai 400050, Maharashtra, India</span></div></div>
            <div className="visit-detail"><span className="detail-icon"><Clock3 size={17} /></span><div><strong>Mon–Fri 7–9 · Sat–Sun 8–10</strong><span>Walk-ins welcome, good moods encouraged</span></div></div>
            <button className="button button-light" type="button" onClick={scrollToVisit}>Get directions <ArrowUpRight size={16} /></button>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact" aria-labelledby="contact-title">
          <div className="contact-copy" data-reveal="left">
            <p className="eyebrow"><span className="eyebrow-line" /> Say hello</p>
            <h2 id="contact-title">Let&apos;s make<br /><em>something good.</em></h2>
            <p>Questions, wholesale thoughts, or just want to tell us about your perfect coffee order? We&apos;re all ears.</p>
            <div className="contact-social"><Instagram size={18} /><span>@aprilcoffeeclub</span></div>
          </div>
          <form className="contact-form" action={FORM_ENDPOINT} method="POST" onSubmit={handleContactSubmit} data-reveal="right">
            <input type="hidden" name="_subject" value="New message for April Coffee Mumbai" />
            <label htmlFor="name">Your name<input id="name" name="name" type="text" placeholder="Bala Sudalaimuthu" autoComplete="name" required /></label>
            <label htmlFor="email">Email address<input id="email" name="email" type="email" placeholder="bala@example.com" autoComplete="email" required /></label>
            <label htmlFor="message">Your message<textarea id="message" name="message" rows={4} placeholder="Tell us what&apos;s on your mind..." required /></label>
            <button className="button button-dark form-submit" type="submit" disabled={submitting}>{submitting ? 'Sending…' : 'Send message'} <ArrowUpRight size={16} /></button>
            {formStatus === 'success' && <p className="form-message success"><Check size={16} /> Thanks — your note is on its way.</p>}
            {formStatus === 'error' && <p className="form-message error">Something went wrong. Please check your connection and try again.</p>}
          </form>
        </section>
      </main>

      <footer className="site-footer section-pad">
        <a className="wordmark footer-wordmark" href="#top"><span className="wordmark-mark">A</span><span>April<span className="wordmark-dot">.</span></span></a>
        <p>Good coffee for everyday people.</p>
        <div className="footer-links"><a href="#menu">Menu</a><a href="#story">Story</a><a href="#visit">Visit</a><a href="#contact">Contact</a></div>
        <span className="footer-note">Bala Sudalaimuthu · Mumbai</span>
      </footer>

      {selectedItem && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedItem(null); }}>
          <div className={`product-modal tone-${selectedItem.tone}`} role="dialog" aria-modal="true" aria-labelledby="product-title">
            <button className="modal-close" type="button" onClick={() => setSelectedItem(null)} aria-label="Close product details"><X size={20} /></button>
            <div className="modal-art">
              <div className="modal-orb" />
              <Image src="/images/Swirling_Caramel_Iced_Latte.png" alt="" fill sizes="(max-width: 700px) 86vw, 35vw" className="modal-image" />
            </div>
            <div className="modal-copy">
              <p className="drink-category">{selectedItem.category} · {selectedItem.tag}</p>
              <h2 id="product-title">{selectedItem.name}</h2>
              <p>{selectedItem.detail}</p>
              <div className="modal-notes"><span>Tasting notes</span><strong>{selectedItem.tastingNotes}</strong></div>
              <div className="modal-footer"><span className="drink-price">{selectedItem.price}</span><button className="button button-dark" type="button" onClick={() => { handleAddItem(selectedItem.name); setSelectedItem(null); }}><Plus size={16} /> Add to order</button></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
