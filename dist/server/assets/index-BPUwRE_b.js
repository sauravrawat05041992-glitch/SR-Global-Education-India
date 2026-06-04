import { jsx, Fragment, jsxs } from "react/jsx-runtime";
import { useState, useEffect, useRef } from "react";
import { X, Menu, ArrowRight, Play, Users, Globe, Building2, Award, CheckCircle, Target, Lightbulb, TrendingUp, DollarSign, Clock, BookOpen, Calendar, Star, MapPin, Home, Stethoscope, Heart, Eye, Pill, Activity, Microscope, Quote, ChevronLeft, ChevronRight, MessageCircle, FileText, CheckSquare, CreditCard, Plane, GraduationCap, Zap, Shield, HeadphonesIcon, PlaneLanding, ChevronDown, Phone, Mail, Send, Facebook, Instagram, Youtube, Twitter } from "lucide-react";
const navLinks = [
  { label: "About", href: "#about" },
  { label: "Countries", href: "#countries" },
  { label: "Universities", href: "#universities" },
  { label: "Courses", href: "#courses" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" }
];
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const handleNav = (href) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };
  return /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsxs(
    "nav",
    {
      className: `fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "bg-[#0B1F3A] shadow-[0_4px_40px_rgba(0,0,0,0.3)]" : "bg-transparent"}`,
      children: [
        /* @__PURE__ */ jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between h-18 py-3", children: [
          /* @__PURE__ */ jsx(
            "a",
            {
              href: "#",
              className: "flex items-center gap-3 group",
              onClick: (e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              },
              children: /* @__PURE__ */ jsx("img", { src: "/logo.png", alt: "SR Global Education", className: "h-10 w-auto rounded-md shadow-md" })
            }
          ),
          /* @__PURE__ */ jsx("div", { className: "hidden lg:flex items-center gap-7", children: navLinks.map((link) => /* @__PURE__ */ jsx(
            "button",
            {
              onClick: () => handleNav(link.href),
              className: "nav-link text-white/80 hover:text-white text-sm font-medium transition-colors duration-200",
              children: link.label
            },
            link.href
          )) }),
          /* @__PURE__ */ jsxs("div", { className: "hidden lg:flex items-center gap-3", children: [
            /* @__PURE__ */ jsx(
              "button",
              {
                onClick: () => handleNav("#contact"),
                className: "text-[#D4AF37] border border-[#D4AF37]/40 hover:border-[#D4AF37] text-sm font-semibold px-5 py-2.5 rounded-lg transition-all duration-300 hover:bg-[#D4AF37]/10",
                children: "Free Counseling"
              }
            ),
            /* @__PURE__ */ jsx(
              "button",
              {
                onClick: () => handleNav("#contact"),
                className: "btn-gold text-[#0B1F3A] text-sm font-bold px-6 py-2.5 rounded-lg shadow-lg",
                children: "Apply Now"
              }
            )
          ] }),
          /* @__PURE__ */ jsx(
            "button",
            {
              onClick: () => setMobileOpen(!mobileOpen),
              className: "lg:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors",
              "aria-label": "Toggle menu",
              children: mobileOpen ? /* @__PURE__ */ jsx(X, { className: "w-6 h-6" }) : /* @__PURE__ */ jsx(Menu, { className: "w-6 h-6" })
            }
          )
        ] }) }),
        /* @__PURE__ */ jsx(
          "div",
          {
            className: `lg:hidden transition-all duration-400 overflow-hidden ${mobileOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"}`,
            children: /* @__PURE__ */ jsxs("div", { className: "bg-[#0B1F3A] border-t border-white/10 px-4 py-6 space-y-1", children: [
              navLinks.map((link) => /* @__PURE__ */ jsx(
                "button",
                {
                  onClick: () => handleNav(link.href),
                  className: "block w-full text-left text-white/80 hover:text-white hover:bg-white/5 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200",
                  children: link.label
                },
                link.href
              )),
              /* @__PURE__ */ jsxs("div", { className: "pt-4 space-y-3", children: [
                /* @__PURE__ */ jsx(
                  "button",
                  {
                    onClick: () => handleNav("#contact"),
                    className: "w-full text-[#D4AF37] border border-[#D4AF37]/40 text-sm font-semibold px-5 py-3 rounded-lg hover:bg-[#D4AF37]/10 transition-all",
                    children: "Free Counseling"
                  }
                ),
                /* @__PURE__ */ jsx(
                  "button",
                  {
                    onClick: () => handleNav("#contact"),
                    className: "w-full btn-gold text-[#0B1F3A] text-sm font-bold px-5 py-3 rounded-lg",
                    children: "Apply Now"
                  }
                )
              ] })
            ] })
          }
        )
      ]
    }
  ) });
}
const stats$1 = [
  { icon: Users, value: "5,000+", label: "Students Placed" },
  { icon: Globe, value: "20+", label: "Countries" },
  { icon: Building2, value: "100+", label: "Partner Universities" },
  { icon: Award, value: "98%", label: "Visa Success" }
];
function Hero() {
  const handleNav = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };
  return /* @__PURE__ */ jsxs("section", { className: "relative min-h-screen flex items-center overflow-hidden hero-bg noise-overlay", children: [
    /* @__PURE__ */ jsxs("div", { className: "absolute inset-0 overflow-hidden", children: [
      /* @__PURE__ */ jsx("div", { className: "absolute top-1/4 right-1/4 w-[600px] h-[600px] rounded-full border border-[#D4AF37]/8 animate-[spin_60s_linear_infinite]" }),
      /* @__PURE__ */ jsx("div", { className: "absolute top-1/3 right-1/3 w-[400px] h-[400px] rounded-full border border-[#D4AF37]/12 animate-[spin_40s_linear_infinite_reverse]" }),
      /* @__PURE__ */ jsx("div", { className: "absolute -top-20 -right-20 w-96 h-96 rounded-full bg-[#D4AF37]/5 blur-3xl" }),
      /* @__PURE__ */ jsx("div", { className: "absolute bottom-0 left-0 w-80 h-80 rounded-full bg-[#132D5E]/60 blur-3xl" }),
      [...Array(8)].map((_, i) => /* @__PURE__ */ jsx(
        "div",
        {
          className: "absolute w-1.5 h-1.5 rounded-full bg-[#D4AF37]/40",
          style: {
            left: `${15 + i * 11}%`,
            top: `${20 + i % 3 * 25}%`,
            animation: `wave ${3 + i * 0.5}s ease-in-out infinite`,
            animationDelay: `${i * 0.4}s`
          }
        },
        i
      )),
      /* @__PURE__ */ jsx("div", { className: "absolute right-0 top-0 w-full h-full opacity-5", children: /* @__PURE__ */ jsxs("svg", { viewBox: "0 0 1000 500", className: "w-full h-full", fill: "none", children: [
        /* @__PURE__ */ jsx("text", { x: "50", y: "250", fontSize: "8", fill: "#D4AF37", opacity: "0.5" }),
        [...Array(20)].map(
          (_, row) => [...Array(40)].map((_2, col) => /* @__PURE__ */ jsx(
            "circle",
            {
              cx: col * 25 + 12,
              cy: row * 25 + 12,
              r: "1",
              fill: "#D4AF37",
              opacity: Math.random() > 0.7 ? "0.6" : "0.15"
            },
            `${row}-${col}`
          ))
        )
      ] }) })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 pb-16", children: /* @__PURE__ */ jsxs("div", { className: "grid lg:grid-cols-2 gap-12 items-center", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 mb-6 animate-float-up", children: [
          /* @__PURE__ */ jsx("div", { className: "gold-line" }),
          /* @__PURE__ */ jsx("span", { className: "section-label", children: "Trusted Since 2010" })
        ] }),
        /* @__PURE__ */ jsxs(
          "h1",
          {
            className: "text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-6 animate-float-up delay-100",
            style: { fontFamily: "Playfair Display, serif" },
            children: [
              "Your Gateway to",
              " ",
              /* @__PURE__ */ jsx("span", { className: "italic text-[#D4AF37]", children: "Global Medical" }),
              " ",
              "Education"
            ]
          }
        ),
        /* @__PURE__ */ jsx("p", { className: "text-lg text-white/70 leading-relaxed mb-8 max-w-xl animate-float-up delay-200", style: { fontFamily: "Plus Jakarta Sans, sans-serif" }, children: "Study MBBS & Healthcare Courses Abroad with Trusted International Admission Experts. Helping Indian students build world-class medical careers since 2010." }),
        /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap gap-4 mb-14 animate-float-up delay-300", children: [
          /* @__PURE__ */ jsxs(
            "button",
            {
              onClick: () => handleNav("#contact"),
              className: "btn-gold text-[#0B1F3A] font-bold px-8 py-4 rounded-xl text-base flex items-center gap-2 shadow-2xl",
              children: [
                "Apply Now",
                /* @__PURE__ */ jsx(ArrowRight, { className: "w-5 h-5" })
              ]
            }
          ),
          /* @__PURE__ */ jsxs(
            "button",
            {
              onClick: () => handleNav("#contact"),
              className: "flex items-center gap-3 text-white border border-white/20 hover:border-white/50 backdrop-blur-sm px-8 py-4 rounded-xl text-base font-semibold transition-all duration-300 hover:bg-white/5",
              children: [
                /* @__PURE__ */ jsx("div", { className: "w-9 h-9 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center", children: /* @__PURE__ */ jsx(Play, { className: "w-3.5 h-3.5 text-[#D4AF37] ml-0.5", fill: "currentColor" }) }),
                "Free Counseling"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3 animate-float-up delay-400", children: stats$1.map(({ icon: Icon, value, label }) => /* @__PURE__ */ jsxs(
          "div",
          {
            className: "glass-card rounded-2xl p-4 text-center group hover:bg-white/12 transition-all duration-300",
            children: [
              /* @__PURE__ */ jsx(Icon, { className: "w-5 h-5 text-[#D4AF37] mx-auto mb-2" }),
              /* @__PURE__ */ jsx(
                "div",
                {
                  className: "text-2xl font-bold text-white",
                  style: { fontFamily: "Playfair Display, serif" },
                  children: value
                }
              ),
              /* @__PURE__ */ jsx("div", { className: "text-white/60 text-xs font-medium mt-0.5", children: label })
            ]
          },
          label
        )) })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "hidden lg:flex justify-center items-center relative animate-float-up delay-300", children: /* @__PURE__ */ jsxs("div", { className: "relative w-full max-w-md", children: [
        /* @__PURE__ */ jsxs("div", { className: "relative rounded-3xl overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.5)]", children: [
          /* @__PURE__ */ jsx(
            "img",
            {
              src: "https://images.unsplash.com/photo-1576091160550-2173e7f8ceee?w=700&q=80",
              alt: "Medical students abroad",
              className: "w-full h-[460px] object-cover"
            }
          ),
          /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/60 via-transparent to-transparent" }),
          /* @__PURE__ */ jsx("div", { className: "absolute bottom-6 left-6 right-6 glass-card rounded-2xl p-4", children: /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsx("div", { className: "w-10 h-10 rounded-full bg-[#D4AF37] flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsx(Award, { className: "w-5 h-5 text-[#0B1F3A]" }) }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("div", { className: "text-white font-bold text-sm", children: "WHO & NMC Recognized" }),
              /* @__PURE__ */ jsx("div", { className: "text-white/60 text-xs", children: "All partner universities are globally accredited" })
            ] })
          ] }) })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "absolute -top-6 -right-6 glass-card rounded-2xl p-4 shadow-xl", children: /* @__PURE__ */ jsxs("div", { className: "text-center", children: [
          /* @__PURE__ */ jsx("div", { className: "text-[#D4AF37] font-bold text-2xl", style: { fontFamily: "Playfair Display, serif" }, children: "15+" }),
          /* @__PURE__ */ jsxs("div", { className: "text-white text-xs font-medium", children: [
            "Years of",
            /* @__PURE__ */ jsx("br", {}),
            "Excellence"
          ] })
        ] }) }),
        /* @__PURE__ */ jsxs("div", { className: "absolute -left-8 top-1/3 glass-card rounded-xl p-3 shadow-xl", children: [
          /* @__PURE__ */ jsx("div", { className: "flex gap-1.5", children: ["ph", "kz", "uz", "id", "ru"].map((code) => /* @__PURE__ */ jsx(
            "img",
            {
              src: `https://flagcdn.com/32x24/${code}.png`,
              alt: code,
              className: "w-7 h-5 rounded flag-img"
            },
            code
          )) }),
          /* @__PURE__ */ jsx("div", { className: "text-white/70 text-xs mt-2 text-center", children: "& 15+ more" })
        ] })
      ] }) })
    ] }) }),
    /* @__PURE__ */ jsx("div", { className: "absolute bottom-0 left-0 right-0 z-10", children: /* @__PURE__ */ jsx("svg", { viewBox: "0 0 1440 80", className: "w-full", preserveAspectRatio: "none", children: /* @__PURE__ */ jsx("path", { d: "M0,0 C360,80 1080,0 1440,60 L1440,80 L0,80 Z", fill: "#F9F7F2" }) }) })
  ] });
}
const milestones = [
  { year: "2010", event: "SR Global Education founded in New Delhi" },
  { year: "2013", event: "First 100 students successfully placed in Philippines" },
  { year: "2016", event: "Expanded to Central Asia — Kazakhstan & Uzbekistan" },
  { year: "2019", event: "Reached 2,000+ successful student placements" },
  { year: "2022", event: "Launched dedicated visa assistance & pre-departure support" },
  { year: "2024", event: "5,000+ students placed across 20+ countries" }
];
const values = [
  {
    icon: Target,
    title: "Our Mission",
    text: "To empower every Indian student with access to world-class medical education through transparent guidance, end-to-end support, and trusted university partnerships."
  },
  {
    icon: Lightbulb,
    title: "Our Vision",
    text: "A world where geography is no barrier to medical excellence — where every aspiring doctor finds their path to a fulfilling global healthcare career."
  },
  {
    icon: TrendingUp,
    title: "Our Promise",
    text: "Complete admission transparency, zero hidden fees, and unwavering support from your first consultation to your first day in the lecture hall."
  }
];
function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return { ref, visible };
}
function About() {
  const { ref, visible } = useReveal();
  return /* @__PURE__ */ jsxs("section", { id: "about", className: "py-24 bg-[#F9F7F2] relative overflow-hidden", children: [
    /* @__PURE__ */ jsx("div", { className: "absolute top-0 right-0 w-96 h-96 rounded-full bg-[#D4AF37]/5 blur-3xl pointer-events-none" }),
    /* @__PURE__ */ jsx("div", { className: "absolute bottom-0 left-0 w-64 h-64 rounded-full bg-[#0B1F3A]/5 blur-3xl pointer-events-none" }),
    /* @__PURE__ */ jsxs("div", { ref, className: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 section-reveal ${visible ? "revealed" : ""}`, children: [
      /* @__PURE__ */ jsxs("div", { className: "text-center mb-16", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-center gap-3 mb-4", children: [
          /* @__PURE__ */ jsx("div", { className: "gold-line" }),
          /* @__PURE__ */ jsx("span", { className: "section-label", children: "About Us" }),
          /* @__PURE__ */ jsx("div", { className: "gold-line" })
        ] }),
        /* @__PURE__ */ jsxs(
          "h2",
          {
            className: "text-4xl lg:text-5xl font-bold text-[#0B1F3A] mb-6",
            style: { fontFamily: "Playfair Display, serif" },
            children: [
              "Shaping Global Medical",
              " ",
              /* @__PURE__ */ jsx("span", { className: "italic text-[#D4AF37]", children: "Careers" })
            ]
          }
        ),
        /* @__PURE__ */ jsx("p", { className: "text-lg text-[#64748B] max-w-3xl mx-auto leading-relaxed", children: "SR Global Education is India's premier medical admission consultancy, dedicated to guiding aspiring doctors toward internationally recognized medical degrees at affordable costs — with zero compromise on quality." })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "grid lg:grid-cols-2 gap-16 items-center mb-24", children: [
        /* @__PURE__ */ jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxs("div", { className: "relative rounded-3xl overflow-hidden shadow-2xl", children: [
            /* @__PURE__ */ jsx(
              "img",
              {
                src: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=700&q=80",
                alt: "Students in consultation",
                className: "w-full h-[460px] object-cover"
              }
            ),
            /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/50 to-transparent" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "absolute -bottom-8 -right-4 bg-white rounded-2xl p-6 shadow-2xl max-w-[240px] border border-[#EDE9E0]", children: [
            /* @__PURE__ */ jsx("div", { className: "w-12 h-12 rounded-full bg-[#D4AF37]/15 flex items-center justify-center mb-3", children: /* @__PURE__ */ jsx(CheckCircle, { className: "w-6 h-6 text-[#D4AF37]" }) }),
            /* @__PURE__ */ jsx("p", { className: "text-[#0B1F3A] font-bold text-sm", children: "Saurav Rawat, Founder" }),
            /* @__PURE__ */ jsx("p", { className: "text-[#64748B] text-xs mt-1 leading-snug", children: '"Every student deserves a fair shot at their medical dream — regardless of their NEET rank."' })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "absolute -left-4 top-12 w-2 h-40 bg-gradient-to-b from-[#D4AF37] to-[#D4AF37]/20 rounded-full" })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "space-y-6", children: values.map(({ icon: Icon, title, text }) => /* @__PURE__ */ jsx(
          "div",
          {
            className: "bg-white rounded-2xl p-6 shadow-sm border border-[#EDE9E0] hover:shadow-lg hover:border-[#D4AF37]/30 transition-all duration-300 group",
            children: /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-4", children: [
              /* @__PURE__ */ jsx("div", { className: "w-12 h-12 rounded-xl bg-[#0B1F3A] flex items-center justify-center flex-shrink-0 group-hover:bg-[#D4AF37] transition-colors duration-300", children: /* @__PURE__ */ jsx(Icon, { className: "w-5 h-5 text-[#D4AF37] group-hover:text-[#0B1F3A] transition-colors duration-300" }) }),
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("h3", { className: "font-bold text-[#0B1F3A] mb-2", style: { fontFamily: "Playfair Display, serif" }, children: title }),
                /* @__PURE__ */ jsx("p", { className: "text-[#64748B] text-sm leading-relaxed", children: text })
              ] })
            ] })
          },
          title
        )) })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx(
          "h3",
          {
            className: "text-3xl font-bold text-[#0B1F3A] text-center mb-12",
            style: { fontFamily: "Playfair Display, serif" },
            children: "Our Journey"
          }
        ),
        /* @__PURE__ */ jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsx("div", { className: "hidden md:block absolute top-6 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent" }),
          /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-4", children: milestones.map((m, i) => /* @__PURE__ */ jsxs("div", { className: "text-center relative", children: [
            /* @__PURE__ */ jsx("div", { className: "flex justify-center mb-4", children: /* @__PURE__ */ jsx(
              "div",
              {
                className: "timeline-dot w-12 h-12 rounded-full flex items-center justify-center text-xs font-bold z-10 relative",
                style: {
                  background: i % 2 === 0 ? "linear-gradient(135deg, #D4AF37, #b8962e)" : "#0B1F3A",
                  color: i % 2 === 0 ? "#0B1F3A" : "#D4AF37"
                },
                children: m.year.slice(2)
              }
            ) }),
            /* @__PURE__ */ jsx("div", { className: "text-[#D4AF37] font-bold text-sm mb-1", children: m.year }),
            /* @__PURE__ */ jsx("p", { className: "text-[#64748B] text-xs leading-snug", children: m.event })
          ] }, m.year)) })
        ] })
      ] })
    ] })
  ] });
}
const countries$1 = [
  {
    name: "Philippines",
    code: "ph",
    flagCode: "ph",
    highlight: "Most Popular",
    tuition: "$3,000–$5,000/yr",
    duration: "5.5 Years",
    medium: "English",
    intake: "June & October",
    universities: 40,
    color: "from-blue-800 to-blue-600",
    image: "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?w=600&q=80"
  },
  {
    name: "Kazakhstan",
    code: "kz",
    flagCode: "kz",
    tuition: "$3,500–$5,500/yr",
    duration: "6 Years",
    medium: "English",
    intake: "September",
    universities: 18,
    color: "from-sky-800 to-sky-600",
    image: "https://images.unsplash.com/photo-1485217988980-11786ced9454?w=600&q=80"
  },
  {
    name: "Uzbekistan",
    code: "uz",
    flagCode: "uz",
    highlight: "Affordable",
    tuition: "$2,800–$4,500/yr",
    duration: "6 Years",
    medium: "English",
    intake: "September",
    universities: 12,
    color: "from-emerald-800 to-emerald-600",
    image: "https://images.unsplash.com/photo-1464983953574-0892a716854b?w=600&q=80"
  },
  {
    name: "Indonesia",
    code: "id",
    flagCode: "id",
    tuition: "$4,000–$6,000/yr",
    duration: "5.5 Years",
    medium: "English",
    intake: "August & February",
    universities: 15,
    color: "from-red-800 to-red-600",
    image: "https://images.unsplash.com/photo-1539635278303-d4002c07eae3?w=600&q=80"
  },
  {
    name: "Russia",
    code: "ru",
    flagCode: "ru",
    tuition: "$4,500–$7,000/yr",
    duration: "6 Years",
    medium: "English/Russian",
    intake: "September",
    universities: 35,
    color: "from-rose-900 to-rose-700",
    image: "https://images.unsplash.com/photo-1513326738677-b964603b136d?w=600&q=80"
  },
  {
    name: "Georgia",
    code: "ge",
    flagCode: "ge",
    highlight: "NMC Recognized",
    tuition: "$4,000–$6,500/yr",
    duration: "6 Years",
    medium: "English",
    intake: "September",
    universities: 10,
    color: "from-orange-800 to-orange-600",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=600&q=80"
  },
  {
    name: "Kyrgyzstan",
    code: "kg",
    flagCode: "kg",
    tuition: "$3,500–$4,000/yr",
    duration: "6 Years",
    medium: "English",
    intake: "September",
    universities: 8,
    color: "from-red-900 to-red-700",
    image: "https://images.unsplash.com/photo-1558642891-54be180ea339?w=600&q=80"
  },
  {
    name: "Nepal",
    code: "np",
    flagCode: "np",
    tuition: "$3,000–$5,000/yr",
    duration: "5.5 Years",
    medium: "English",
    intake: "January & July",
    universities: 14,
    color: "from-purple-900 to-purple-700",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=600&q=80"
  }
];
function Countries() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.05 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return /* @__PURE__ */ jsxs("section", { id: "countries", className: "py-24 bg-[#0B1F3A] relative overflow-hidden", children: [
    /* @__PURE__ */ jsxs("div", { className: "absolute inset-0 opacity-10", children: [
      /* @__PURE__ */ jsx("div", { className: "absolute top-1/4 left-1/4 w-96 h-96 rounded-full border border-[#D4AF37]/30" }),
      /* @__PURE__ */ jsx("div", { className: "absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full border border-[#D4AF37]/20" })
    ] }),
    /* @__PURE__ */ jsxs("div", { ref, className: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 section-reveal ${visible ? "revealed" : ""}`, children: [
      /* @__PURE__ */ jsxs("div", { className: "text-center mb-16", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-center gap-3 mb-4", children: [
          /* @__PURE__ */ jsx("div", { className: "gold-line" }),
          /* @__PURE__ */ jsx("span", { className: "section-label", children: "Global Destinations" }),
          /* @__PURE__ */ jsx("div", { className: "gold-line" })
        ] }),
        /* @__PURE__ */ jsxs(
          "h2",
          {
            className: "text-4xl lg:text-5xl font-bold text-white mb-6",
            style: { fontFamily: "Playfair Display, serif" },
            children: [
              "Countries We",
              " ",
              /* @__PURE__ */ jsx("span", { className: "italic text-[#D4AF37]", children: "Serve" })
            ]
          }
        ),
        /* @__PURE__ */ jsx("p", { className: "text-lg text-white/60 max-w-2xl mx-auto", children: "Explore our carefully curated partner destinations offering NMC/WHO-recognized medical degrees at world-class institutions." })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "grid md:grid-cols-2 lg:grid-cols-4 gap-6", children: countries$1.map((country, i) => /* @__PURE__ */ jsxs(
        "div",
        {
          className: "group relative rounded-3xl overflow-hidden cursor-pointer premium-card",
          style: { animationDelay: `${i * 0.08}s` },
          children: [
            /* @__PURE__ */ jsxs("div", { className: "relative h-52 overflow-hidden", children: [
              /* @__PURE__ */ jsx(
                "img",
                {
                  src: country.image,
                  alt: country.name,
                  className: "w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                }
              ),
              /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-[#0B1F3A] via-[#0B1F3A]/50 to-transparent" }),
              /* @__PURE__ */ jsxs("div", { className: "absolute top-4 left-4 flex items-center gap-2", children: [
                /* @__PURE__ */ jsx(
                  "img",
                  {
                    src: `https://flagcdn.com/32x24/${country.flagCode}.png`,
                    alt: `${country.name} flag`,
                    className: "flag-img w-8 h-6"
                  }
                ),
                /* @__PURE__ */ jsx("span", { className: "text-white font-bold text-sm", children: country.name })
              ] }),
              country.highlight && /* @__PURE__ */ jsx("div", { className: "absolute top-4 right-4", children: /* @__PURE__ */ jsx("span", { className: "chip bg-[#D4AF37] text-[#0B1F3A]", children: country.highlight }) }),
              /* @__PURE__ */ jsx("div", { className: "absolute bottom-4 left-4", children: /* @__PURE__ */ jsxs("span", { className: "text-white/80 text-xs font-medium", children: [
                country.universities,
                " Universities"
              ] }) })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "bg-white p-5", children: [
              /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-2 gap-3 mb-4", children: [
                /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-2", children: [
                  /* @__PURE__ */ jsx(DollarSign, { className: "w-4 h-4 text-[#D4AF37] flex-shrink-0 mt-0.5" }),
                  /* @__PURE__ */ jsxs("div", { children: [
                    /* @__PURE__ */ jsx("div", { className: "text-[#64748B] text-xs", children: "Tuition Fees" }),
                    /* @__PURE__ */ jsx("div", { className: "text-[#0B1F3A] text-xs font-semibold", children: country.tuition })
                  ] })
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-2", children: [
                  /* @__PURE__ */ jsx(Clock, { className: "w-4 h-4 text-[#D4AF37] flex-shrink-0 mt-0.5" }),
                  /* @__PURE__ */ jsxs("div", { children: [
                    /* @__PURE__ */ jsx("div", { className: "text-[#64748B] text-xs", children: "Duration" }),
                    /* @__PURE__ */ jsx("div", { className: "text-[#0B1F3A] text-xs font-semibold", children: country.duration })
                  ] })
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-2", children: [
                  /* @__PURE__ */ jsx(BookOpen, { className: "w-4 h-4 text-[#D4AF37] flex-shrink-0 mt-0.5" }),
                  /* @__PURE__ */ jsxs("div", { children: [
                    /* @__PURE__ */ jsx("div", { className: "text-[#64748B] text-xs", children: "Medium" }),
                    /* @__PURE__ */ jsx("div", { className: "text-[#0B1F3A] text-xs font-semibold", children: country.medium })
                  ] })
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-2", children: [
                  /* @__PURE__ */ jsx(Calendar, { className: "w-4 h-4 text-[#D4AF37] flex-shrink-0 mt-0.5" }),
                  /* @__PURE__ */ jsxs("div", { children: [
                    /* @__PURE__ */ jsx("div", { className: "text-[#64748B] text-xs", children: "Intake" }),
                    /* @__PURE__ */ jsx("div", { className: "text-[#0B1F3A] text-xs font-semibold", children: country.intake })
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxs(
                "button",
                {
                  onClick: () => {
                    const el = document.querySelector("#contact");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  },
                  className: "w-full flex items-center justify-center gap-2 bg-[#0B1F3A] hover:bg-[#132D5E] text-white text-sm font-semibold py-2.5 rounded-xl transition-all duration-300 group-hover:bg-[#D4AF37] group-hover:text-[#0B1F3A]",
                  children: [
                    "Explore Universities",
                    /* @__PURE__ */ jsx(ArrowRight, { className: "w-4 h-4" })
                  ]
                }
              )
            ] })
          ]
        },
        country.name
      )) })
    ] })
  ] });
}
const universities = [
  {
    name: "University of Santo Tomas",
    country: "Philippines",
    countryCode: "ph",
    ranking: "Top 5 in Asia",
    fees: "$4,200/yr",
    hostel: "Available",
    recognition: ["WHO", "NMC", "FAIMER"],
    rating: 4.8,
    specialty: "MBBS, MD",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?w=600&q=80"
  },
  {
    name: "Kazakh National Medical University",
    country: "Kazakhstan",
    countryCode: "kz",
    ranking: "Ranked #1 in Kazakhstan",
    fees: "$4,800/yr",
    hostel: "Available",
    recognition: ["WHO", "NMC", "WFME"],
    rating: 4.7,
    specialty: "MBBS, MD",
    image: "https://unsplash.com/photos/a-group-of-flags-that-are-on-a-stick-3zST0WnKRlA"
  },
  {
    name: "Tashkent Medical Academy",
    country: "Uzbekistan",
    countryCode: "uz",
    ranking: "Top Medical School",
    fees: "$3,200/yr",
    hostel: "Available",
    recognition: ["WHO", "NMC"],
    rating: 4.6,
    specialty: "MBBS, Dentistry",
    image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&q=80"
  },
  {
    name: "Universitas Indonesia (FKUI)",
    country: "Indonesia",
    countryCode: "id",
    ranking: "QS Ranked University",
    fees: "$5,500/yr",
    hostel: "Available",
    recognition: ["WHO", "NMC", "ASEAN"],
    rating: 4.7,
    specialty: "MBBS, Nursing",
    image: "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=600&q=80"
  },
  {
    name: "I.M. Sechenov First Moscow State Medical University",
    country: "Russia",
    countryCode: "ru",
    ranking: "Top 10 Medical — Russia",
    fees: "$5,800/yr",
    hostel: "Available",
    recognition: ["WHO", "NMC", "ECFMG"],
    rating: 4.9,
    specialty: "MBBS, MD",
    image: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=600&q=80"
  },
  {
    name: "Tbilisi State Medical University",
    country: "Georgia",
    countryCode: "ge",
    ranking: "Top Medical School in Caucasus",
    fees: "$5,000/yr",
    hostel: "Available",
    recognition: ["WHO", "NMC", "ECFMG"],
    rating: 4.8,
    specialty: "MBBS, BDS",
    image: "https://images.unsplash.com/photo-1568992687947-868a62a9f521?w=600&q=80"
  }
];
function Universities() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.05 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return /* @__PURE__ */ jsxs("section", { id: "universities", className: "py-24 bg-[#F9F7F2] relative overflow-hidden", children: [
    /* @__PURE__ */ jsx("div", { className: "absolute top-0 right-0 w-72 h-72 rounded-full bg-[#D4AF37]/6 blur-3xl pointer-events-none" }),
    /* @__PURE__ */ jsxs("div", { ref, className: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 section-reveal ${visible ? "revealed" : ""}`, children: [
      /* @__PURE__ */ jsxs("div", { className: "text-center mb-16", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-center gap-3 mb-4", children: [
          /* @__PURE__ */ jsx("div", { className: "gold-line" }),
          /* @__PURE__ */ jsx("span", { className: "section-label", children: "Partner Universities" }),
          /* @__PURE__ */ jsx("div", { className: "gold-line" })
        ] }),
        /* @__PURE__ */ jsxs(
          "h2",
          {
            className: "text-4xl lg:text-5xl font-bold text-[#0B1F3A] mb-6",
            style: { fontFamily: "Playfair Display, serif" },
            children: [
              "Top Medical",
              " ",
              /* @__PURE__ */ jsx("span", { className: "italic text-[#D4AF37]", children: "Universities" })
            ]
          }
        ),
        /* @__PURE__ */ jsx("p", { className: "text-lg text-[#64748B] max-w-2xl mx-auto", children: "Every institution in our network is carefully vetted for academic excellence, NMC recognition, and student welfare." })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "grid md:grid-cols-2 lg:grid-cols-3 gap-8", children: universities.map((uni) => /* @__PURE__ */ jsxs(
        "div",
        {
          className: "bg-white rounded-3xl overflow-hidden shadow-sm border border-[#EDE9E0] premium-card group",
          children: [
            /* @__PURE__ */ jsxs("div", { className: "relative h-48 overflow-hidden", children: [
              /* @__PURE__ */ jsx(
                "img",
                {
                  src: uni.image,
                  alt: uni.name,
                  className: "w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                }
              ),
              /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/70 to-transparent" }),
              /* @__PURE__ */ jsxs("div", { className: "absolute bottom-4 left-4 flex items-center gap-2", children: [
                /* @__PURE__ */ jsx(
                  "img",
                  {
                    src: `https://flagcdn.com/24x18/${uni.countryCode}.png`,
                    alt: uni.country,
                    className: "flag-img"
                  }
                ),
                /* @__PURE__ */ jsx("span", { className: "text-white text-sm font-medium", children: uni.country })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "absolute top-4 right-4 bg-white/95 rounded-lg px-2.5 py-1.5 flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsx(Star, { className: "w-3.5 h-3.5 text-[#D4AF37]", fill: "#D4AF37" }),
                /* @__PURE__ */ jsx("span", { className: "text-[#0B1F3A] text-xs font-bold", children: uni.rating })
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "p-6", children: [
              /* @__PURE__ */ jsx(
                "h3",
                {
                  className: "font-bold text-[#0B1F3A] mb-1 text-lg leading-tight",
                  style: { fontFamily: "Playfair Display, serif" },
                  children: uni.name
                }
              ),
              /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1.5 mb-4", children: [
                /* @__PURE__ */ jsx(MapPin, { className: "w-3.5 h-3.5 text-[#D4AF37]" }),
                /* @__PURE__ */ jsx("span", { className: "text-[#64748B] text-sm", children: uni.ranking })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap gap-2 mb-4", children: [
                /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1.5 bg-[#F9F7F2] rounded-lg px-3 py-1.5", children: [
                  /* @__PURE__ */ jsx(DollarSign, { className: "w-3.5 h-3.5 text-[#D4AF37]" }),
                  /* @__PURE__ */ jsx("span", { className: "text-[#0B1F3A] text-xs font-semibold", children: uni.fees })
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1.5 bg-[#F9F7F2] rounded-lg px-3 py-1.5", children: [
                  /* @__PURE__ */ jsx(Home, { className: "w-3.5 h-3.5 text-[#D4AF37]" }),
                  /* @__PURE__ */ jsxs("span", { className: "text-[#0B1F3A] text-xs font-semibold", children: [
                    "Hostel ",
                    uni.hostel
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsx("div", { className: "flex flex-wrap gap-1.5 mb-5", children: uni.recognition.map((badge) => /* @__PURE__ */ jsxs(
                "span",
                {
                  className: "chip bg-[#0B1F3A]/8 text-[#0B1F3A] border border-[#0B1F3A]/10",
                  children: [
                    /* @__PURE__ */ jsx(Award, { className: "w-2.5 h-2.5 mr-1" }),
                    badge
                  ]
                },
                badge
              )) }),
              /* @__PURE__ */ jsx(
                "button",
                {
                  onClick: () => {
                    const el = document.querySelector("#contact");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  },
                  className: "w-full py-2.5 rounded-xl text-sm font-bold transition-all duration-300 border-2 border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0B1F3A]",
                  children: "Apply Now"
                }
              )
            ] })
          ]
        },
        uni.name
      )) }),
      /* @__PURE__ */ jsxs("div", { className: "text-center mt-12", children: [
        /* @__PURE__ */ jsx("p", { className: "text-[#64748B] mb-4", children: "Explore all 100+ partner universities" }),
        /* @__PURE__ */ jsx(
          "button",
          {
            onClick: () => {
              const el = document.querySelector("#contact");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            },
            className: "btn-gold text-[#0B1F3A] font-bold px-8 py-3 rounded-xl shadow-lg",
            children: "Get Full University List"
          }
        )
      ] })
    ] })
  ] });
}
const courses$1 = [
  {
    icon: Stethoscope,
    name: "MBBS",
    fullName: "Bachelor of Medicine & Surgery",
    duration: "5.5 – 6 Years",
    eligibility: "50% in PCB + NEET qualified",
    scope: "Doctor, Specialist, Researcher",
    color: "bg-blue-50 text-blue-700 border-blue-100",
    iconBg: "bg-blue-600",
    popular: true
  },
  {
    icon: Heart,
    name: "Nursing",
    fullName: "Bachelor of Science in Nursing",
    duration: "4 Years",
    eligibility: "45% in PCB",
    scope: "RN, Nurse Manager, Specialist",
    color: "bg-rose-50 text-rose-700 border-rose-100",
    iconBg: "bg-rose-500"
  },
  {
    icon: Eye,
    name: "BDS",
    fullName: "Bachelor of Dental Surgery",
    duration: "5 Years",
    eligibility: "50% in PCB + NEET qualified",
    scope: "Dentist, Orthodontist, Surgeon",
    color: "bg-violet-50 text-violet-700 border-violet-100",
    iconBg: "bg-violet-600"
  },
  {
    icon: Pill,
    name: "Pharmacy",
    fullName: "Bachelor of Pharmacy (B.Pharm)",
    duration: "4 Years",
    eligibility: "50% in PCB/PCM",
    scope: "Pharmacist, Clinical Researcher",
    color: "bg-emerald-50 text-emerald-700 border-emerald-100",
    iconBg: "bg-emerald-600"
  },
  {
    icon: Activity,
    name: "Physiotherapy",
    fullName: "Bachelor of Physiotherapy (BPT)",
    duration: "4.5 Years",
    eligibility: "45% in PCB",
    scope: "Physiotherapist, Sports Rehab",
    color: "bg-amber-50 text-amber-700 border-amber-100",
    iconBg: "bg-amber-500"
  },
  {
    icon: Microscope,
    name: "Public Health",
    fullName: "MPH / Public Health Sciences",
    duration: "2 Years (PG)",
    eligibility: "MBBS or equivalent",
    scope: "Health Policy, Epidemiology",
    color: "bg-teal-50 text-teal-700 border-teal-100",
    iconBg: "bg-teal-600"
  },
  {
    icon: Stethoscope,
    name: "MD / MS Programs",
    fullName: "Doctor of Medicine / Surgery",
    duration: "3 Years (PG)",
    eligibility: "MBBS or equivalent degree",
    scope: "Specialist Doctor, Academic",
    color: "bg-indigo-50 text-indigo-700 border-indigo-100",
    iconBg: "bg-indigo-700",
    popular: true
  },
  {
    icon: Heart,
    name: "Allied Health Sciences",
    fullName: "Medical Lab, Radiology & More",
    duration: "3 – 4 Years",
    eligibility: "45% in PCB",
    scope: "Medical Technician, Radiographer",
    color: "bg-orange-50 text-orange-700 border-orange-100",
    iconBg: "bg-orange-500"
  }
];
function Courses() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.05 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return /* @__PURE__ */ jsxs("section", { id: "courses", className: "py-24 bg-[#0B1F3A] relative overflow-hidden", children: [
    /* @__PURE__ */ jsx("div", { className: "absolute inset-0", children: /* @__PURE__ */ jsx("div", { className: "absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-transparent via-[#D4AF37]/10 to-transparent" }) }),
    /* @__PURE__ */ jsxs("div", { ref, className: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 section-reveal ${visible ? "revealed" : ""}`, children: [
      /* @__PURE__ */ jsxs("div", { className: "text-center mb-16", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-center gap-3 mb-4", children: [
          /* @__PURE__ */ jsx("div", { className: "gold-line" }),
          /* @__PURE__ */ jsx("span", { className: "section-label", children: "Programs Offered" }),
          /* @__PURE__ */ jsx("div", { className: "gold-line" })
        ] }),
        /* @__PURE__ */ jsxs(
          "h2",
          {
            className: "text-4xl lg:text-5xl font-bold text-white mb-6",
            style: { fontFamily: "Playfair Display, serif" },
            children: [
              "Medical & Healthcare",
              " ",
              /* @__PURE__ */ jsx("span", { className: "italic text-[#D4AF37]", children: "Courses" })
            ]
          }
        ),
        /* @__PURE__ */ jsx("p", { className: "text-lg text-white/60 max-w-2xl mx-auto", children: "From undergraduate MBBS to postgraduate MD programs — we guide you through the full spectrum of international healthcare education." })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-5", children: courses$1.map(({ icon: Icon, name, fullName, duration, eligibility, scope, iconBg, popular }) => /* @__PURE__ */ jsxs(
        "div",
        {
          className: "group relative bg-white/5 hover:bg-white/10 border border-white/8 hover:border-[#D4AF37]/40 rounded-2xl p-6 transition-all duration-400 cursor-pointer premium-card",
          children: [
            popular && /* @__PURE__ */ jsx("div", { className: "absolute -top-3 left-4", children: /* @__PURE__ */ jsx("span", { className: "chip bg-[#D4AF37] text-[#0B1F3A] shadow-lg", children: "Popular" }) }),
            /* @__PURE__ */ jsx("div", { className: `w-12 h-12 rounded-xl ${iconBg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-lg`, children: /* @__PURE__ */ jsx(Icon, { className: "w-6 h-6 text-white", strokeWidth: 1.5 }) }),
            /* @__PURE__ */ jsx(
              "h3",
              {
                className: "font-bold text-white text-xl mb-1",
                style: { fontFamily: "Playfair Display, serif" },
                children: name
              }
            ),
            /* @__PURE__ */ jsx("p", { className: "text-white/50 text-xs mb-4", children: fullName }),
            /* @__PURE__ */ jsxs("div", { className: "space-y-2.5", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsx(Clock, { className: "w-3.5 h-3.5 text-[#D4AF37]" }),
                /* @__PURE__ */ jsx("span", { className: "text-white/70 text-xs", children: duration })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsx(Users, { className: "w-3.5 h-3.5 text-[#D4AF37]" }),
                /* @__PURE__ */ jsx("span", { className: "text-white/70 text-xs", children: eligibility })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-2", children: [
                /* @__PURE__ */ jsx(ArrowRight, { className: "w-3.5 h-3.5 text-[#D4AF37] mt-0.5 flex-shrink-0" }),
                /* @__PURE__ */ jsx("span", { className: "text-white/70 text-xs", children: scope })
              ] })
            ] }),
            /* @__PURE__ */ jsx("div", { className: "mt-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300", children: /* @__PURE__ */ jsxs(
              "button",
              {
                onClick: () => {
                  const el = document.querySelector("#contact");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                },
                className: "w-full py-2 rounded-lg text-xs font-bold bg-[#D4AF37] text-[#0B1F3A] transition-all duration-200",
                children: [
                  "Apply for ",
                  name
                ]
              }
            ) })
          ]
        },
        name
      )) })
    ] })
  ] });
}
const testimonials = [
  {
    name: "Priya Mehta",
    location: "Mumbai, Maharashtra",
    university: "University of Santo Tomas, Philippines",
    course: "MBBS — 3rd Year",
    rating: 5,
    text: "SR Global Education transformed my career trajectory. After missing the NEET cutoff by a narrow margin, I was devastated. Within 3 months of consulting SR Global, I had a seat confirmed at UST Philippines. The entire process — visa, accommodation, pre-departure — was handled with complete professionalism. Two years on, I'm thriving and so grateful.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80"
  },
  {
    name: "Arjun Sharma",
    location: "Jaipur, Rajasthan",
    university: "Tashkent Medical Academy, Uzbekistan",
    course: "MBBS — 2nd Year",
    rating: 5,
    text: "The counselors at SR Global are genuinely invested in your future. They helped me compare over 12 universities across 4 countries and gave me a completely honest assessment — no sales pitch. The fees transparency was remarkable. I'm now in my second year in Tashkent and the education quality is outstanding. Highly recommend.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80"
  },
  {
    name: "Sneha Krishnan",
    location: "Chennai, Tamil Nadu",
    university: "Kazakh National Medical University",
    course: "MBBS — 4th Year",
    rating: 5,
    text: "I was skeptical about studying in Kazakhstan initially — the cultural shift seemed daunting. SR Global arranged a virtual campus tour, connected me with current students, and walked my parents through every safety concern. Four years later, I'm in my clinical rotation and absolutely love it here. Kazakhstan is underrated!",
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&q=80"
  },
  {
    name: "Ravi Patel",
    location: "Ahmedabad, Gujarat",
    university: "Tbilisi State Medical University, Georgia",
    course: "MBBS — 1st Year",
    rating: 5,
    text: "From inquiry to landing in Tbilisi took exactly 67 days. SR Global's efficiency is unmatched. My visa was approved on the first attempt, my admission letter arrived within 2 weeks, and there was a team member literally waiting at the airport to receive me. This is the kind of premium service I didn't expect at these price points.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80"
  },
  {
    name: "Ananya Singh",
    location: "Lucknow, Uttar Pradesh",
    university: "I.M. Sechenov University, Russia",
    course: "MBBS — 5th Year (Graduating)",
    rating: 5,
    text: "I'm completing my final year at Sechenov — one of Russia's most prestigious medical schools. SR Global's guidance on NMC compliance and FMGE preparation was invaluable from day one. My batch of 8 students placed through them has a 100% FMGE pass rate so far. The after-enrollment support is just as strong as the admission process.",
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&q=80"
  }
];
function Testimonials() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.05 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  useEffect(() => {
    const timer = setInterval(next, 6e3);
    return () => clearInterval(timer);
  }, []);
  const t = testimonials[current];
  return /* @__PURE__ */ jsxs("section", { id: "testimonials", className: "py-24 bg-[#F9F7F2] relative overflow-hidden", children: [
    /* @__PURE__ */ jsxs("div", { className: "absolute inset-0 pointer-events-none", children: [
      /* @__PURE__ */ jsx("div", { className: "absolute top-20 left-10 w-64 h-64 rounded-full bg-[#D4AF37]/6 blur-3xl" }),
      /* @__PURE__ */ jsx("div", { className: "absolute bottom-20 right-10 w-80 h-80 rounded-full bg-[#0B1F3A]/5 blur-3xl" })
    ] }),
    /* @__PURE__ */ jsxs("div", { ref, className: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 section-reveal ${visible ? "revealed" : ""}`, children: [
      /* @__PURE__ */ jsxs("div", { className: "text-center mb-16", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-center gap-3 mb-4", children: [
          /* @__PURE__ */ jsx("div", { className: "gold-line" }),
          /* @__PURE__ */ jsx("span", { className: "section-label", children: "Student Stories" }),
          /* @__PURE__ */ jsx("div", { className: "gold-line" })
        ] }),
        /* @__PURE__ */ jsxs(
          "h2",
          {
            className: "text-4xl lg:text-5xl font-bold text-[#0B1F3A] mb-6",
            style: { fontFamily: "Playfair Display, serif" },
            children: [
              "Lives We've",
              " ",
              /* @__PURE__ */ jsx("span", { className: "italic text-[#D4AF37]", children: "Transformed" })
            ]
          }
        ),
        /* @__PURE__ */ jsx("p", { className: "text-lg text-[#64748B] max-w-2xl mx-auto", children: "Real students. Real journeys. Hear directly from the doctors we helped shape." })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "grid lg:grid-cols-5 gap-8 items-center mb-10", children: [
        /* @__PURE__ */ jsxs("div", { className: "lg:col-span-2 flex flex-col items-center", children: [
          /* @__PURE__ */ jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsx("div", { className: "w-56 h-56 rounded-full overflow-hidden border-4 border-[#D4AF37]/30 shadow-2xl", children: /* @__PURE__ */ jsx(
              "img",
              {
                src: t.image,
                alt: t.name,
                className: "w-full h-full object-cover transition-all duration-500"
              }
            ) }),
            /* @__PURE__ */ jsx("div", { className: "absolute -bottom-4 -right-4 bg-[#D4AF37] rounded-xl px-4 py-2 shadow-lg", children: /* @__PURE__ */ jsx("div", { className: "flex items-center gap-1", children: [...Array(t.rating)].map((_, i) => /* @__PURE__ */ jsx(Star, { className: "w-3.5 h-3.5 text-[#0B1F3A]", fill: "currentColor" }, i)) }) })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "text-center mt-8", children: [
            /* @__PURE__ */ jsx(
              "h4",
              {
                className: "font-bold text-[#0B1F3A] text-xl",
                style: { fontFamily: "Playfair Display, serif" },
                children: t.name
              }
            ),
            /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-center gap-1.5 mt-1 mb-2", children: [
              /* @__PURE__ */ jsx(MapPin, { className: "w-3.5 h-3.5 text-[#D4AF37]" }),
              /* @__PURE__ */ jsx("span", { className: "text-[#64748B] text-sm", children: t.location })
            ] }),
            /* @__PURE__ */ jsx("span", { className: "chip bg-[#0B1F3A] text-white", children: t.course }),
            /* @__PURE__ */ jsx("div", { className: "text-[#64748B] text-xs mt-2", children: t.university })
          ] })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "lg:col-span-3", children: /* @__PURE__ */ jsxs("div", { className: "bg-white rounded-3xl p-8 lg:p-10 shadow-lg border border-[#EDE9E0] relative", children: [
          /* @__PURE__ */ jsx(Quote, { className: "w-12 h-12 text-[#D4AF37]/30 mb-6", fill: "currentColor" }),
          /* @__PURE__ */ jsxs(
            "p",
            {
              className: "text-[#0B1F3A]/80 text-lg leading-relaxed italic",
              style: { fontFamily: "Playfair Display, serif" },
              children: [
                '"',
                t.text,
                '"'
              ]
            }
          ),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mt-8 pt-6 border-t border-[#EDE9E0]", children: [
            /* @__PURE__ */ jsx("div", { className: "flex gap-2", children: testimonials.map((_, i) => /* @__PURE__ */ jsx(
              "button",
              {
                onClick: () => setCurrent(i),
                className: `transition-all duration-300 rounded-full ${i === current ? "w-8 h-2.5 bg-[#D4AF37]" : "w-2.5 h-2.5 bg-[#D4AF37]/30 hover:bg-[#D4AF37]/60"}`,
                "aria-label": `Go to testimonial ${i + 1}`
              },
              i
            )) }),
            /* @__PURE__ */ jsxs("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ jsx(
                "button",
                {
                  onClick: prev,
                  className: "w-10 h-10 rounded-full border border-[#EDE9E0] hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 flex items-center justify-center transition-all duration-200",
                  children: /* @__PURE__ */ jsx(ChevronLeft, { className: "w-5 h-5 text-[#0B1F3A]" })
                }
              ),
              /* @__PURE__ */ jsx(
                "button",
                {
                  onClick: next,
                  className: "w-10 h-10 rounded-full bg-[#D4AF37] hover:bg-[#b8962e] flex items-center justify-center transition-all duration-200 shadow-md",
                  children: /* @__PURE__ */ jsx(ChevronRight, { className: "w-5 h-5 text-[#0B1F3A]" })
                }
              )
            ] })
          ] })
        ] }) })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "grid grid-cols-5 gap-3", children: testimonials.map((t2, i) => /* @__PURE__ */ jsxs(
        "button",
        {
          onClick: () => setCurrent(i),
          className: `flex flex-col items-center p-3 rounded-2xl transition-all duration-300 ${i === current ? "bg-[#0B1F3A] shadow-lg" : "bg-white border border-[#EDE9E0] hover:border-[#D4AF37]/40"}`,
          children: [
            /* @__PURE__ */ jsx(
              "img",
              {
                src: t2.image,
                alt: t2.name,
                className: "w-10 h-10 rounded-full object-cover mb-2"
              }
            ),
            /* @__PURE__ */ jsx(
              "span",
              {
                className: `text-xs font-semibold text-center leading-tight ${i === current ? "text-white" : "text-[#0B1F3A]"}`,
                children: t2.name.split(" ")[0]
              }
            )
          ]
        },
        i
      )) })
    ] })
  ] });
}
const steps = [
  {
    icon: MessageCircle,
    step: "01",
    title: "Free Counseling",
    description: "Schedule a free 1-on-1 session with our senior advisors. We assess your profile, budget, and career goals to identify the best-fit countries and universities.",
    duration: "Day 1–3"
  },
  {
    icon: BookOpen,
    step: "02",
    title: "University Selection",
    description: "Based on your profile, we shortlist 3–5 universities across your preferred countries with detailed comparisons of fees, ranking, facilities, and NMC status.",
    duration: "Day 4–7"
  },
  {
    icon: FileText,
    step: "03",
    title: "Documentation",
    description: "We provide a complete document checklist and guide you through preparing every document — certificates, photos, medical reports, and SOP — with zero errors.",
    duration: "Day 8–15"
  },
  {
    icon: CheckSquare,
    step: "04",
    title: "Admission Letter",
    description: "We submit your application directly to the university administration. Most students receive their official admission offer letter within 7–14 business days.",
    duration: "Day 16–30"
  },
  {
    icon: CreditCard,
    step: "05",
    title: "Visa Processing",
    description: "Our dedicated visa team prepares your application with precision. We have a 98% first-attempt visa approval rate across all partner countries.",
    duration: "Day 31–55"
  },
  {
    icon: Plane,
    step: "06",
    title: "Travel Assistance",
    description: "We assist with flight booking, forex guidance, and connect you with our local team in your destination country who meets you at the airport.",
    duration: "Day 56–65"
  },
  {
    icon: GraduationCap,
    step: "07",
    title: "University Enrollment",
    description: "Our on-ground partners guide you through university registration, hostel setup, orientation, and local SIM card & banking — so you hit the ground running.",
    duration: "Day 66–75"
  }
];
function AdmissionProcess() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.05 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return /* @__PURE__ */ jsxs("section", { id: "process", className: "py-24 bg-[#0B1F3A] relative overflow-hidden", children: [
    /* @__PURE__ */ jsxs("div", { className: "absolute inset-0 pointer-events-none", children: [
      /* @__PURE__ */ jsx("div", { className: "absolute top-1/3 right-0 w-96 h-96 rounded-full bg-[#D4AF37]/5 blur-3xl" }),
      /* @__PURE__ */ jsx("div", { className: "absolute bottom-0 left-1/4 w-72 h-72 rounded-full bg-[#132D5E]/50 blur-3xl" })
    ] }),
    /* @__PURE__ */ jsxs("div", { ref, className: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 section-reveal ${visible ? "revealed" : ""}`, children: [
      /* @__PURE__ */ jsxs("div", { className: "text-center mb-16", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-center gap-3 mb-4", children: [
          /* @__PURE__ */ jsx("div", { className: "gold-line" }),
          /* @__PURE__ */ jsx("span", { className: "section-label", children: "How It Works" }),
          /* @__PURE__ */ jsx("div", { className: "gold-line" })
        ] }),
        /* @__PURE__ */ jsxs(
          "h2",
          {
            className: "text-4xl lg:text-5xl font-bold text-white mb-6",
            style: { fontFamily: "Playfair Display, serif" },
            children: [
              "Your Admission",
              " ",
              /* @__PURE__ */ jsx("span", { className: "italic text-[#D4AF37]", children: "Journey" })
            ]
          }
        ),
        /* @__PURE__ */ jsx("p", { className: "text-lg text-white/60 max-w-2xl mx-auto", children: "A fully guided, 7-step process from your first consultation to your first day of classes — typically completed in 60–75 days." })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "grid lg:grid-cols-2 gap-12 items-start", children: [
        /* @__PURE__ */ jsx("div", { className: "space-y-3", children: steps.map((s, i) => {
          const Icon = s.icon;
          const isActive = i === activeStep;
          return /* @__PURE__ */ jsxs(
            "button",
            {
              onClick: () => setActiveStep(i),
              className: `w-full text-left flex items-center gap-4 p-5 rounded-2xl transition-all duration-300 ${isActive ? "bg-white/10 border border-[#D4AF37]/40" : "border border-white/5 hover:bg-white/5 hover:border-white/15"}`,
              children: [
                /* @__PURE__ */ jsx(
                  "div",
                  {
                    className: `w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 ${isActive ? "bg-[#D4AF37]" : "bg-white/5"}`,
                    children: /* @__PURE__ */ jsx(Icon, { className: `w-5 h-5 ${isActive ? "text-[#0B1F3A]" : "text-white/40"}` })
                  }
                ),
                /* @__PURE__ */ jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 mb-0.5", children: [
                    /* @__PURE__ */ jsxs("span", { className: `text-xs font-bold tracking-widest ${isActive ? "text-[#D4AF37]" : "text-white/30"}`, children: [
                      "STEP ",
                      s.step
                    ] }),
                    /* @__PURE__ */ jsx("span", { className: `text-xs ${isActive ? "text-[#D4AF37]/70" : "text-white/20"}`, children: s.duration })
                  ] }),
                  /* @__PURE__ */ jsx("div", { className: `font-bold ${isActive ? "text-white" : "text-white/60"}`, style: { fontFamily: "Playfair Display, serif" }, children: s.title })
                ] })
              ]
            },
            s.step
          );
        }) }),
        /* @__PURE__ */ jsxs("div", { className: "lg:sticky lg:top-24", children: [
          /* @__PURE__ */ jsx("div", { className: "bg-white/6 border border-white/10 rounded-3xl p-8 lg:p-10", children: (() => {
            const s = steps[activeStep];
            const Icon = s.icon;
            return /* @__PURE__ */ jsxs(Fragment, { children: [
              /* @__PURE__ */ jsx("div", { className: "w-16 h-16 rounded-2xl bg-[#D4AF37] flex items-center justify-center mb-6 shadow-lg", children: /* @__PURE__ */ jsx(Icon, { className: "w-8 h-8 text-[#0B1F3A]" }) }),
              /* @__PURE__ */ jsxs("div", { className: "text-[#D4AF37]/60 text-sm font-bold tracking-widest mb-2", children: [
                "STEP ",
                s.step
              ] }),
              /* @__PURE__ */ jsx(
                "h3",
                {
                  className: "text-3xl font-bold text-white mb-4",
                  style: { fontFamily: "Playfair Display, serif" },
                  children: s.title
                }
              ),
              /* @__PURE__ */ jsx("p", { className: "text-white/70 text-lg leading-relaxed mb-8", children: s.description }),
              /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 p-4 bg-[#D4AF37]/10 rounded-xl border border-[#D4AF37]/20", children: [
                /* @__PURE__ */ jsx("div", { className: "w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" }),
                /* @__PURE__ */ jsx("span", { className: "text-[#D4AF37] text-sm font-semibold", children: s.duration }),
                /* @__PURE__ */ jsx("span", { className: "text-white/40 text-sm", children: "— typical timeline" })
              ] }),
              /* @__PURE__ */ jsx("div", { className: "flex gap-2 mt-6", children: steps.map((_, i) => /* @__PURE__ */ jsx(
                "button",
                {
                  onClick: () => setActiveStep(i),
                  className: `transition-all duration-300 rounded-full h-1.5 ${i === activeStep ? "w-8 bg-[#D4AF37]" : i < activeStep ? "w-4 bg-[#D4AF37]/40" : "w-4 bg-white/15"}`,
                  "aria-label": `Step ${i + 1}`
                },
                i
              )) })
            ] });
          })() }),
          /* @__PURE__ */ jsx("div", { className: "mt-6 text-center", children: /* @__PURE__ */ jsx(
            "button",
            {
              onClick: () => {
                const el = document.querySelector("#contact");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              },
              className: "btn-gold text-[#0B1F3A] font-bold px-8 py-4 rounded-xl shadow-xl w-full",
              children: "Start Your Journey Today"
            }
          ) })
        ] })
      ] })
    ] })
  ] });
}
const features = [
  {
    icon: Users,
    title: "Expert Counselors",
    desc: "Former international medical students and certified education consultants with 10+ years of placement experience.",
    color: "from-blue-500 to-blue-700"
  },
  {
    icon: Zap,
    title: "Fast Admission Process",
    desc: "From first consultation to admission letter in as few as 14 days. Speed without cutting corners.",
    color: "from-amber-500 to-amber-700"
  },
  {
    icon: Shield,
    title: "Visa Assistance",
    desc: "98% first-attempt visa success rate. Our dedicated visa team has never missed a student's intake deadline.",
    color: "from-emerald-500 to-emerald-700"
  },
  {
    icon: Star,
    title: "Scholarship Guidance",
    desc: "We identify merit scholarships, government schemes, and fee waivers that can save students up to 30% on tuition.",
    color: "from-purple-500 to-purple-700"
  },
  {
    icon: DollarSign,
    title: "Affordable Fees",
    desc: "Transparent pricing with zero hidden charges. What we quote is exactly what you pay — always.",
    color: "from-rose-500 to-rose-700"
  },
  {
    icon: HeadphonesIcon,
    title: "24/7 Student Support",
    desc: "Our support team is available round-the-clock via WhatsApp, call, and email — before, during, and after enrollment.",
    color: "from-teal-500 to-teal-700"
  },
  {
    icon: PlaneLanding,
    title: "Airport Pickup",
    desc: "Local ground teams in every partner country greet students at the airport and assist with initial settlement.",
    color: "from-indigo-500 to-indigo-700"
  },
  {
    icon: Home,
    title: "Hostel Assistance",
    desc: "We help secure safe, clean, pre-inspected accommodation near campus so students can focus on academics.",
    color: "from-orange-500 to-orange-700"
  }
];
function WhyChooseUs() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.05 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return /* @__PURE__ */ jsxs("section", { id: "why-us", className: "py-24 bg-[#F9F7F2] relative overflow-hidden", children: [
    /* @__PURE__ */ jsx("div", { className: "absolute top-0 left-0 w-80 h-80 rounded-full bg-[#D4AF37]/8 blur-3xl pointer-events-none" }),
    /* @__PURE__ */ jsx("div", { className: "absolute bottom-0 right-0 w-64 h-64 rounded-full bg-[#0B1F3A]/5 blur-3xl pointer-events-none" }),
    /* @__PURE__ */ jsxs("div", { ref, className: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 section-reveal ${visible ? "revealed" : ""}`, children: [
      /* @__PURE__ */ jsxs("div", { className: "grid lg:grid-cols-2 gap-12 items-end mb-16", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
            /* @__PURE__ */ jsx("div", { className: "gold-line" }),
            /* @__PURE__ */ jsx("span", { className: "section-label", children: "Our Advantage" })
          ] }),
          /* @__PURE__ */ jsxs(
            "h2",
            {
              className: "text-4xl lg:text-5xl font-bold text-[#0B1F3A]",
              style: { fontFamily: "Playfair Display, serif" },
              children: [
                "Why Students",
                " ",
                /* @__PURE__ */ jsx("span", { className: "italic text-[#D4AF37]", children: "Choose Us" }),
                " ",
                "— Every Time"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx("p", { className: "text-lg text-[#64748B] leading-relaxed", children: "In a market full of consultancies making promises, SR Global Education delivers results. Here's what makes us the first choice for 5,000+ students and their families." }) })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5", children: features.map(({ icon: Icon, title, desc, color }, i) => /* @__PURE__ */ jsxs(
        "div",
        {
          className: `group bg-white rounded-2xl p-6 shadow-sm border border-[#EDE9E0] premium-card ${i === 0 || i === 7 ? "sm:col-span-2 lg:col-span-2" : ""}`,
          children: [
            /* @__PURE__ */ jsx("div", { className: `w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-md`, children: /* @__PURE__ */ jsx(Icon, { className: "w-5 h-5 text-white" }) }),
            /* @__PURE__ */ jsx(
              "h3",
              {
                className: "font-bold text-[#0B1F3A] text-lg mb-3",
                style: { fontFamily: "Playfair Display, serif" },
                children: title
              }
            ),
            /* @__PURE__ */ jsx("p", { className: "text-[#64748B] text-sm leading-relaxed", children: desc }),
            /* @__PURE__ */ jsx("div", { className: "mt-4 h-0.5 w-0 group-hover:w-16 bg-gradient-to-r from-[#D4AF37] to-[#D4AF37]/0 transition-all duration-500 rounded-full" })
          ]
        },
        title
      )) }),
      /* @__PURE__ */ jsxs("div", { className: "mt-16 bg-[#0B1F3A] rounded-3xl p-8 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-8", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx(
            "h3",
            {
              className: "text-2xl lg:text-3xl font-bold text-white mb-3",
              style: { fontFamily: "Playfair Display, serif" },
              children: "Ready to Start Your Medical Journey?"
            }
          ),
          /* @__PURE__ */ jsx("p", { className: "text-white/60 max-w-xl", children: "Join thousands of Indian students who trusted SR Global Education to guide them toward their international medical career." })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row gap-4 flex-shrink-0", children: [
          /* @__PURE__ */ jsx(
            "button",
            {
              onClick: () => {
                const el = document.querySelector("#contact");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              },
              className: "btn-gold text-[#0B1F3A] font-bold px-8 py-4 rounded-xl shadow-2xl whitespace-nowrap",
              children: "Book Free Counseling"
            }
          ),
          /* @__PURE__ */ jsxs(
            "a",
            {
              href: "https://wa.me/919251237138?text=Hello%20SR%20Global%20Education%2C%20I%20would%20like%20to%20connect%20with%20you%20via%20WhatsApp.",
              target: "_blank",
              rel: "noopener noreferrer",
              className: "flex items-center justify-center gap-2 border-2 border-white/20 hover:border-white/50 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 hover:bg-white/5 whitespace-nowrap",
              children: [
                /* @__PURE__ */ jsx("svg", { viewBox: "0 0 24 24", className: "w-5 h-5 fill-[#25D366]", children: /* @__PURE__ */ jsx("path", { d: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" }) }),
                "WhatsApp Us"
              ]
            }
          )
        ] })
      ] })
    ] })
  ] });
}
const stats = [
  { value: 5e3, suffix: "+", label: "Students Placed", sublabel: "Across 20+ countries" },
  { value: 100, suffix: "+", label: "Partner Universities", sublabel: "NMC/WHO recognized" },
  { value: 20, suffix: "+", label: "Countries", sublabel: "Global destinations" },
  { value: 98, suffix: "%", label: "Visa Success Rate", sublabel: "First-attempt approvals" },
  { value: 15, suffix: "+", label: "Years of Experience", sublabel: "Trusted since 2010" },
  { value: 100, suffix: "%", label: "Transparency", sublabel: "Zero hidden charges" }
];
function AnimatedCounter({ end, suffix, running }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!running) return;
    const duration = 2200;
    const start = performance.now();
    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * end));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [running, end]);
  return /* @__PURE__ */ jsxs("span", { children: [
    count.toLocaleString(),
    suffix
  ] });
}
function Stats() {
  const ref = useRef(null);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setRunning(true);
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return /* @__PURE__ */ jsxs("section", { className: "py-20 relative overflow-hidden", children: [
    /* @__PURE__ */ jsx(
      "div",
      {
        className: "absolute inset-0",
        style: {
          background: "linear-gradient(135deg, #D4AF37 0%, #c9a22e 30%, #b8962e 60%, #D4AF37 100%)",
          backgroundSize: "200% 200%",
          animation: "gradient-shift 8s ease infinite"
        }
      }
    ),
    /* @__PURE__ */ jsx("div", { className: "absolute inset-0 opacity-10", children: /* @__PURE__ */ jsx("div", { className: "absolute inset-0", style: {
      backgroundImage: "repeating-linear-gradient(45deg, transparent, transparent 30px, rgba(0,0,0,0.05) 30px, rgba(0,0,0,0.05) 60px)"
    } }) }),
    /* @__PURE__ */ jsxs("div", { ref, className: "relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsxs("div", { className: "text-center mb-12", children: [
        /* @__PURE__ */ jsx(
          "h2",
          {
            className: "text-4xl font-bold text-[#0B1F3A] mb-3",
            style: { fontFamily: "Playfair Display, serif" },
            children: "Proven Results, Measured in Lives Changed"
          }
        ),
        /* @__PURE__ */ jsx("p", { className: "text-[#0B1F3A]/60 text-lg", children: "Numbers that speak for themselves" })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6", children: stats.map(({ value, suffix, label, sublabel }) => /* @__PURE__ */ jsxs(
        "div",
        {
          className: "text-center bg-white/20 backdrop-blur-sm rounded-2xl p-6 border border-white/30 hover:bg-white/30 transition-all duration-300",
          children: [
            /* @__PURE__ */ jsx(
              "div",
              {
                className: "text-4xl lg:text-5xl font-bold text-[#0B1F3A] mb-2",
                style: { fontFamily: "Playfair Display, serif" },
                children: /* @__PURE__ */ jsx(AnimatedCounter, { end: value, suffix, running })
              }
            ),
            /* @__PURE__ */ jsx("div", { className: "font-bold text-[#0B1F3A] text-sm mb-1", children: label }),
            /* @__PURE__ */ jsx("div", { className: "text-[#0B1F3A]/50 text-xs", children: sublabel })
          ]
        },
        label
      )) })
    ] })
  ] });
}
const faqs = [
  {
    q: "Is an MBBS from Philippines/Kazakhstan/Uzbekistan valid in India?",
    a: "Yes — provided the university is listed in the NMC (National Medical Commission) approved list and you qualify the FMGE (Foreign Medical Graduates Examination) / NEXT exam after returning to India. SR Global only partners with NMC-listed universities, ensuring your degree is fully valid for practice in India."
  },
  {
    q: "What is the minimum NEET score required for MBBS abroad?",
    a: "The minimum NEET percentile required is the qualifying percentile set by NMC — typically 50th percentile for general category and 40th for SC/ST. However, the actual NEET score matters only for Indian college admissions. For abroad admissions, universities have their own academic eligibility criteria (typically 50%+ in PCB in Class 12). SR Global can help students with varying NEET scores find the right university."
  },
  {
    q: "What are the total costs including living expenses?",
    a: "Total costs vary by country: Philippines ($5,000–$8,000/yr all-inclusive), Kazakhstan ($6,000–$9,000/yr), Uzbekistan ($5,500–$7,500/yr), Russia ($7,000–$10,000/yr). These estimates cover tuition, hostel, food, and basic living expenses. SR Global provides a detailed, transparent cost breakdown for your specific choice — no surprises."
  },
  {
    q: "How safe are these countries for Indian students?",
    a: "Our partner destinations — Philippines, Kazakhstan, Uzbekistan, Georgia, Nepal — all have large, established Indian student communities and are generally very safe for Indian students. We have local ground teams and student welfare officers in each country. We conduct regular safety briefings and maintain 24/7 emergency support lines."
  },
  {
    q: "What scholarships are available for medical students abroad?",
    a: "Several universities offer merit scholarships ranging from 10–30% fee reduction. Kazakhstan and Uzbekistan also offer partial government scholarships for international students. Additionally, some Indian state governments provide financial assistance for students studying MBBS abroad. SR Global's scholarship counselors identify all available schemes for your profile."
  },
  {
    q: "What is the hostel and accommodation situation?",
    a: "All our partner universities offer on-campus or affiliated hostel facilities. We personally inspect and approve all hostel facilities before recommending them. Hostels typically include furnished rooms, Wi-Fi, mess (with Indian food options in most locations), 24-hour security, and laundry facilities. Monthly hostel costs range from $80–$200 depending on the country."
  },
  {
    q: "What documents are required for MBBS abroad application?",
    a: "Typical documents include: Class 10 & 12 mark sheets and certificates, NEET scorecard, passport (minimum 2 years validity), birth certificate, 8–10 passport size photos, medical fitness certificate, gap year affidavit (if applicable), and bank statement or income proof for visa. SR Global provides a complete, personalized document checklist."
  },
  {
    q: "How long does the entire admission process take?",
    a: "The typical timeline from your first consultation to boarding your flight is 60–90 days. This includes university selection (1–2 weeks), document preparation (2 weeks), admission letter receipt (1–2 weeks), and visa processing (3–6 weeks). SR Global has a dedicated timeline tracking system to ensure deadlines are never missed."
  }
];
function FAQ() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [openIndex, setOpenIndex] = useState(0);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.05 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return /* @__PURE__ */ jsx("section", { id: "faq", className: "py-24 bg-[#F9F7F2] relative overflow-hidden", children: /* @__PURE__ */ jsxs("div", { ref, className: `max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 section-reveal ${visible ? "revealed" : ""}`, children: [
    /* @__PURE__ */ jsxs("div", { className: "text-center mb-16", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-center gap-3 mb-4", children: [
        /* @__PURE__ */ jsx("div", { className: "gold-line" }),
        /* @__PURE__ */ jsx("span", { className: "section-label", children: "Common Questions" }),
        /* @__PURE__ */ jsx("div", { className: "gold-line" })
      ] }),
      /* @__PURE__ */ jsxs(
        "h2",
        {
          className: "text-4xl lg:text-5xl font-bold text-[#0B1F3A] mb-6",
          style: { fontFamily: "Playfair Display, serif" },
          children: [
            "Frequently Asked",
            " ",
            /* @__PURE__ */ jsx("span", { className: "italic text-[#D4AF37]", children: "Questions" })
          ]
        }
      ),
      /* @__PURE__ */ jsx("p", { className: "text-lg text-[#64748B]", children: "Everything you and your family need to know before making this important decision." })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "space-y-3", children: faqs.map((faq, i) => {
      const isOpen = openIndex === i;
      return /* @__PURE__ */ jsxs(
        "div",
        {
          className: `rounded-2xl border transition-all duration-300 overflow-hidden ${isOpen ? "bg-[#0B1F3A] border-[#D4AF37]/30 shadow-lg" : "bg-white border-[#EDE9E0] hover:border-[#D4AF37]/30 shadow-sm"}`,
          children: [
            /* @__PURE__ */ jsxs(
              "button",
              {
                onClick: () => setOpenIndex(isOpen ? null : i),
                className: "w-full flex items-center justify-between gap-4 p-6 text-left",
                "aria-expanded": isOpen,
                children: [
                  /* @__PURE__ */ jsx(
                    "span",
                    {
                      className: `font-semibold text-base ${isOpen ? "text-white" : "text-[#0B1F3A]"}`,
                      style: { fontFamily: "Plus Jakarta Sans, sans-serif" },
                      children: faq.q
                    }
                  ),
                  /* @__PURE__ */ jsx(
                    "div",
                    {
                      className: `w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center transition-all duration-300 ${isOpen ? "bg-[#D4AF37] rotate-180" : "bg-[#F9F7F2] border border-[#EDE9E0]"}`,
                      children: /* @__PURE__ */ jsx(ChevronDown, { className: `w-4 h-4 ${isOpen ? "text-[#0B1F3A]" : "text-[#64748B]"}` })
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsx(
              "div",
              {
                className: "accordion-content",
                style: { maxHeight: isOpen ? "400px" : "0px", opacity: isOpen ? 1 : 0 },
                children: /* @__PURE__ */ jsxs("div", { className: "px-6 pb-6", children: [
                  /* @__PURE__ */ jsx("div", { className: "h-px bg-[#D4AF37]/20 mb-4" }),
                  /* @__PURE__ */ jsx("p", { className: "text-white/70 text-sm leading-relaxed", children: faq.a })
                ] })
              }
            )
          ]
        },
        i
      );
    }) }),
    /* @__PURE__ */ jsxs("div", { className: "mt-10 text-center", children: [
      /* @__PURE__ */ jsx("p", { className: "text-[#64748B] mb-4", children: "Can't find the answer you're looking for?" }),
      /* @__PURE__ */ jsx(
        "button",
        {
          onClick: () => {
            const el = document.querySelector("#contact");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          },
          className: "btn-gold text-[#0B1F3A] font-bold px-8 py-3 rounded-xl shadow-lg",
          children: "Ask Our Counselors"
        }
      )
    ] })
  ] }) });
}
const courses = [
  "MBBS",
  "BDS",
  "Nursing",
  "Pharmacy",
  "Physiotherapy",
  "Public Health",
  "MD/MS",
  "Allied Health Sciences"
];
const countries = [
  "Philippines",
  "Kazakhstan",
  "Uzbekistan",
  "Indonesia",
  "Russia",
  "Georgia",
  "Kyrgyzstan",
  "Nepal",
  "Other"
];
const contactInfo = [
  {
    icon: Phone,
    label: "Call Us",
    value: "+91 9251237138",
    sub: "Mon–Sat, 9am–7pm IST",
    href: "tel:+919251237138"
  },
  {
    icon: Mail,
    label: "Email Us",
    value: "srglobaleducationofficial@gmail.com",
    sub: "Replies within 4 hours",
    href: "mailto:srglobaleducationofficial@gmail.com"
  },
  {
    icon: MapPin,
    label: "Visit Us",
    value: "Rishikesh, India",
    sub: "Rishikesh, India",
    href: "#"
  },
  {
    icon: Clock,
    label: "Office Hours",
    value: "Mon–Sat: 9am–7pm",
    sub: "Emergency: 24/7 WhatsApp",
    href: "#"
  }
];
function Contact() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    course: "",
    country: "",
    message: ""
  });
  const [errors, setErrors] = useState({});
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.05 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.phone.trim() || !/^\+?[\d\s-]{8,}$/.test(form.phone)) e.phone = "Valid phone number required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = "Valid email required";
    if (!form.course) e.course = "Please select a course";
    if (!form.country) e.country = "Please select a country";
    return e;
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
  };
  const handleChange = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: "" }));
  };
  return /* @__PURE__ */ jsxs("section", { id: "contact", className: "py-24 bg-[#0B1F3A] relative overflow-hidden", children: [
    /* @__PURE__ */ jsxs("div", { className: "absolute inset-0 pointer-events-none", children: [
      /* @__PURE__ */ jsx("div", { className: "absolute top-1/4 right-0 w-96 h-96 rounded-full bg-[#D4AF37]/5 blur-3xl" }),
      /* @__PURE__ */ jsx("div", { className: "absolute bottom-0 left-1/4 w-72 h-72 rounded-full bg-[#132D5E]/60 blur-3xl" })
    ] }),
    /* @__PURE__ */ jsxs("div", { ref, className: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 section-reveal ${visible ? "revealed" : ""}`, children: [
      /* @__PURE__ */ jsxs("div", { className: "text-center mb-16", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-center gap-3 mb-4", children: [
          /* @__PURE__ */ jsx("div", { className: "gold-line" }),
          /* @__PURE__ */ jsx("span", { className: "section-label", children: "Get In Touch" }),
          /* @__PURE__ */ jsx("div", { className: "gold-line" })
        ] }),
        /* @__PURE__ */ jsxs(
          "h2",
          {
            className: "text-4xl lg:text-5xl font-bold text-white mb-6",
            style: { fontFamily: "Playfair Display, serif" },
            children: [
              "Begin Your",
              " ",
              /* @__PURE__ */ jsx("span", { className: "italic text-[#D4AF37]", children: "Journey" }),
              " ",
              "Today"
            ]
          }
        ),
        /* @__PURE__ */ jsx("p", { className: "text-lg text-white/60 max-w-2xl mx-auto", children: "Fill out the form and one of our senior counselors will call you back within 2 hours — no obligation, completely free." })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "grid lg:grid-cols-5 gap-10", children: [
        /* @__PURE__ */ jsxs("div", { className: "lg:col-span-2 space-y-4", children: [
          contactInfo.map(({ icon: Icon, label, value, sub, href }) => /* @__PURE__ */ jsxs(
            "a",
            {
              href,
              className: "flex items-start gap-4 p-5 rounded-2xl border border-white/8 hover:border-[#D4AF37]/30 hover:bg-white/5 transition-all duration-300 group",
              children: [
                /* @__PURE__ */ jsx("div", { className: "w-11 h-11 rounded-xl bg-[#D4AF37]/15 group-hover:bg-[#D4AF37] flex items-center justify-center flex-shrink-0 transition-all duration-300", children: /* @__PURE__ */ jsx(Icon, { className: "w-5 h-5 text-[#D4AF37] group-hover:text-[#0B1F3A] transition-colors duration-300" }) }),
                /* @__PURE__ */ jsxs("div", { children: [
                  /* @__PURE__ */ jsx("div", { className: "text-white/50 text-xs font-semibold uppercase tracking-wide mb-1", children: label }),
                  /* @__PURE__ */ jsx("div", { className: "text-white font-semibold", children: value }),
                  /* @__PURE__ */ jsx("div", { className: "text-white/40 text-xs mt-0.5", children: sub })
                ] })
              ]
            },
            label
          )),
          /* @__PURE__ */ jsxs("div", { className: "p-5 rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/20", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 mb-3", children: [
              /* @__PURE__ */ jsx(CheckCircle, { className: "w-5 h-5 text-[#D4AF37]" }),
              /* @__PURE__ */ jsx("span", { className: "text-white font-bold text-sm", children: "Free Counseling Session" })
            ] }),
            /* @__PURE__ */ jsx("p", { className: "text-white/60 text-xs leading-relaxed", children: "No fees. No commitment. Our counselors provide honest, personalized guidance — even if you choose not to work with us." })
          ] })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "lg:col-span-3", children: submitted ? /* @__PURE__ */ jsxs("div", { className: "h-full flex flex-col items-center justify-center text-center p-12 rounded-3xl border border-[#D4AF37]/20 bg-white/5", children: [
          /* @__PURE__ */ jsx("div", { className: "w-20 h-20 rounded-full bg-[#D4AF37]/15 border-2 border-[#D4AF37] flex items-center justify-center mb-6", children: /* @__PURE__ */ jsx(CheckCircle, { className: "w-10 h-10 text-[#D4AF37]" }) }),
          /* @__PURE__ */ jsx(
            "h3",
            {
              className: "text-2xl font-bold text-white mb-3",
              style: { fontFamily: "Playfair Display, serif" },
              children: "Application Received!"
            }
          ),
          /* @__PURE__ */ jsxs("p", { className: "text-white/60 mb-6 max-w-sm", children: [
            "Thank you, ",
            form.name,
            ". Our senior counselor will contact you at ",
            form.phone,
            " within 2 hours."
          ] }),
          /* @__PURE__ */ jsx(
            "button",
            {
              onClick: () => {
                setSubmitted(false);
                setForm({ name: "", phone: "", email: "", course: "", country: "", message: "" });
              },
              className: "text-[#D4AF37] border border-[#D4AF37]/40 px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#D4AF37]/10 transition-all",
              children: "Submit Another Inquiry"
            }
          )
        ] }) : /* @__PURE__ */ jsxs(
          "form",
          {
            onSubmit: handleSubmit,
            className: "bg-white/5 rounded-3xl p-8 border border-white/8 space-y-5",
            noValidate: true,
            children: [
              /* @__PURE__ */ jsxs("div", { className: "grid sm:grid-cols-2 gap-5", children: [
                /* @__PURE__ */ jsxs("div", { children: [
                  /* @__PURE__ */ jsx("label", { className: "block text-white/60 text-xs font-semibold uppercase tracking-wide mb-2", children: "Full Name *" }),
                  /* @__PURE__ */ jsx(
                    "input",
                    {
                      type: "text",
                      value: form.name,
                      onChange: (e) => handleChange("name", e.target.value),
                      placeholder: "Your full name",
                      className: `input-gold w-full bg-white/8 border rounded-xl px-4 py-3 text-white placeholder-white/30 text-sm transition-all ${errors.name ? "border-red-400" : "border-white/15"}`
                    }
                  ),
                  errors.name && /* @__PURE__ */ jsx("p", { className: "text-red-400 text-xs mt-1", children: errors.name })
                ] }),
                /* @__PURE__ */ jsxs("div", { children: [
                  /* @__PURE__ */ jsx("label", { className: "block text-white/60 text-xs font-semibold uppercase tracking-wide mb-2", children: "Phone Number *" }),
                  /* @__PURE__ */ jsx(
                    "input",
                    {
                      type: "tel",
                      value: form.phone,
                      onChange: (e) => handleChange("phone", e.target.value),
                      placeholder: "+91 9251237138",
                      className: `input-gold w-full bg-white/8 border rounded-xl px-4 py-3 text-white placeholder-white/30 text-sm transition-all ${errors.phone ? "border-red-400" : "border-white/15"}`
                    }
                  ),
                  errors.phone && /* @__PURE__ */ jsx("p", { className: "text-red-400 text-xs mt-1", children: errors.phone })
                ] })
              ] }),
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("label", { className: "block text-white/60 text-xs font-semibold uppercase tracking-wide mb-2", children: "Email Address *" }),
                /* @__PURE__ */ jsx(
                  "input",
                  {
                    type: "email",
                    value: form.email,
                    onChange: (e) => handleChange("email", e.target.value),
                    placeholder: "your.email@example.com",
                    className: `input-gold w-full bg-white/8 border rounded-xl px-4 py-3 text-white placeholder-white/30 text-sm transition-all ${errors.email ? "border-red-400" : "border-white/15"}`
                  }
                ),
                errors.email && /* @__PURE__ */ jsx("p", { className: "text-red-400 text-xs mt-1", children: errors.email })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "grid sm:grid-cols-2 gap-5", children: [
                /* @__PURE__ */ jsxs("div", { children: [
                  /* @__PURE__ */ jsx("label", { className: "block text-white/60 text-xs font-semibold uppercase tracking-wide mb-2", children: "Course Interest *" }),
                  /* @__PURE__ */ jsxs(
                    "select",
                    {
                      value: form.course,
                      onChange: (e) => handleChange("course", e.target.value),
                      className: `input-gold w-full bg-[#0B1F3A] border rounded-xl px-4 py-3 text-white text-sm transition-all appearance-none ${errors.course ? "border-red-400" : "border-white/15"} ${!form.course ? "text-white/30" : ""}`,
                      children: [
                        /* @__PURE__ */ jsx("option", { value: "", disabled: true, children: "Select Course" }),
                        courses.map((c) => /* @__PURE__ */ jsx("option", { value: c, children: c }, c))
                      ]
                    }
                  ),
                  errors.course && /* @__PURE__ */ jsx("p", { className: "text-red-400 text-xs mt-1", children: errors.course })
                ] }),
                /* @__PURE__ */ jsxs("div", { children: [
                  /* @__PURE__ */ jsx("label", { className: "block text-white/60 text-xs font-semibold uppercase tracking-wide mb-2", children: "Preferred Country *" }),
                  /* @__PURE__ */ jsxs(
                    "select",
                    {
                      value: form.country,
                      onChange: (e) => handleChange("country", e.target.value),
                      className: `input-gold w-full bg-[#0B1F3A] border rounded-xl px-4 py-3 text-white text-sm transition-all appearance-none ${errors.country ? "border-red-400" : "border-white/15"} ${!form.country ? "text-white/30" : ""}`,
                      children: [
                        /* @__PURE__ */ jsx("option", { value: "", disabled: true, children: "Select Country" }),
                        countries.map((c) => /* @__PURE__ */ jsx("option", { value: c, children: c }, c))
                      ]
                    }
                  ),
                  errors.country && /* @__PURE__ */ jsx("p", { className: "text-red-400 text-xs mt-1", children: errors.country })
                ] })
              ] }),
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("label", { className: "block text-white/60 text-xs font-semibold uppercase tracking-wide mb-2", children: "Message (Optional)" }),
                /* @__PURE__ */ jsx(
                  "textarea",
                  {
                    value: form.message,
                    onChange: (e) => handleChange("message", e.target.value),
                    placeholder: "Tell us about your background, NEET score, budget, or any specific questions...",
                    rows: 4,
                    className: "input-gold w-full bg-white/8 border border-white/15 rounded-xl px-4 py-3 text-white placeholder-white/30 text-sm resize-none transition-all"
                  }
                )
              ] }),
              /* @__PURE__ */ jsx(
                "button",
                {
                  type: "submit",
                  disabled: loading,
                  className: "w-full btn-gold text-[#0B1F3A] font-bold py-4 rounded-xl text-base flex items-center justify-center gap-3 shadow-2xl disabled:opacity-70 disabled:cursor-not-allowed",
                  children: loading ? /* @__PURE__ */ jsxs(Fragment, { children: [
                    /* @__PURE__ */ jsx("div", { className: "w-5 h-5 border-2 border-[#0B1F3A]/30 border-t-[#0B1F3A] rounded-full animate-spin" }),
                    "Submitting..."
                  ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
                    /* @__PURE__ */ jsx(Send, { className: "w-5 h-5" }),
                    "Request Free Counseling"
                  ] })
                }
              ),
              /* @__PURE__ */ jsx("p", { className: "text-white/30 text-xs text-center", children: "By submitting, you agree to be contacted by SR Global Education. Your data is never shared with third parties." })
            ]
          }
        ) })
      ] })
    ] })
  ] });
}
const footerLinks = {
  "Quick Links": [
    { label: "About SR Global", href: "#about" },
    { label: "Countries We Serve", href: "#countries" },
    { label: "Top Universities", href: "#universities" },
    { label: "Courses", href: "#courses" },
    { label: "Admission Process", href: "#process" },
    { label: "Why Choose Us", href: "#why-us" }
  ],
  "Popular Destinations": [
    { label: "MBBS in Philippines", href: "#countries" },
    { label: "MBBS in Kazakhstan", href: "#countries" },
    { label: "MBBS in Uzbekistan", href: "#countries" },
    { label: "MBBS in Russia", href: "#countries" },
    { label: "MBBS in Georgia", href: "#countries" },
    { label: "MBBS in Indonesia", href: "#countries" }
  ],
  "Our Services": [
    { label: "Free Counseling", href: "#contact" },
    { label: "Visa Assistance", href: "#why-us" },
    { label: "Scholarship Guidance", href: "#why-us" },
    { label: "Document Support", href: "#process" },
    { label: "Airport Pickup", href: "#why-us" },
    { label: "24/7 Student Support", href: "#why-us" }
  ]
};
const social = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Youtube, href: "#", label: "YouTube" },
  { icon: Twitter, href: "#", label: "Twitter" }
];
function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const handleNav = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };
  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email && /\S+@\S+\.\S+/.test(email)) {
      setSubscribed(true);
      setEmail("");
    }
  };
  return /* @__PURE__ */ jsxs("footer", { className: "bg-[#060f1d] border-t border-white/5", children: [
    /* @__PURE__ */ jsx("div", { className: "border-b border-white/5", children: /* @__PURE__ */ jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10", children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col md:flex-row items-center justify-between gap-6", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx(
          "h3",
          {
            className: "text-xl font-bold text-white mb-1",
            style: { fontFamily: "Playfair Display, serif" },
            children: "Stay Updated with Latest Admissions"
          }
        ),
        /* @__PURE__ */ jsx("p", { className: "text-white/50 text-sm", children: "Get intake alerts, scholarship news, and student success stories." })
      ] }),
      subscribed ? /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 text-[#D4AF37] font-semibold", children: [
        /* @__PURE__ */ jsx("div", { className: "w-5 h-5 rounded-full bg-[#D4AF37]/20 flex items-center justify-center", children: /* @__PURE__ */ jsx("div", { className: "w-2 h-2 rounded-full bg-[#D4AF37]" }) }),
        "You're subscribed! Thank you."
      ] }) : /* @__PURE__ */ jsxs("form", { onSubmit: handleSubscribe, className: "flex gap-3 w-full md:w-auto", children: [
        /* @__PURE__ */ jsx(
          "input",
          {
            type: "email",
            value: email,
            onChange: (e) => setEmail(e.target.value),
            placeholder: "Enter your email",
            className: "input-gold flex-1 md:w-64 bg-white/6 border border-white/15 rounded-xl px-4 py-3 text-white placeholder-white/30 text-sm"
          }
        ),
        /* @__PURE__ */ jsxs(
          "button",
          {
            type: "submit",
            className: "btn-gold text-[#0B1F3A] font-bold px-6 py-3 rounded-xl flex items-center gap-2 whitespace-nowrap",
            children: [
              "Subscribe",
              /* @__PURE__ */ jsx(ArrowRight, { className: "w-4 h-4" })
            ]
          }
        )
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16", children: /* @__PURE__ */ jsxs("div", { className: "grid lg:grid-cols-5 gap-10", children: [
      /* @__PURE__ */ jsxs("div", { className: "lg:col-span-2", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 mb-5", children: [
          /* @__PURE__ */ jsx("img", { src: "/logo.png", alt: "SR Global Education", className: "h-10 w-auto rounded-md shadow-md" }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("div", { className: "text-white font-bold text-lg", style: { fontFamily: "Playfair Display, serif" }, children: "SR Global Education" }),
            /* @__PURE__ */ jsx("div", { className: "text-[#D4AF37] text-[10px] font-semibold tracking-[0.2em] uppercase", children: "Your Gateway to Global Medicine" })
          ] })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "text-white/50 text-sm leading-relaxed mb-6 max-w-xs", children: "India's most trusted medical admission consultancy. Helping aspiring doctors reach world-class universities since 2010." }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-3 mb-6", children: [
          /* @__PURE__ */ jsxs("a", { href: "tel:+919251237138", className: "flex items-center gap-2.5 text-white/50 hover:text-[#D4AF37] transition-colors text-sm group", children: [
            /* @__PURE__ */ jsx(Phone, { className: "w-4 h-4 text-[#D4AF37] group-hover:scale-110 transition-transform" }),
            "+91 9251237138"
          ] }),
          /* @__PURE__ */ jsxs("a", { href: "mailto:srglobaleducationofficial@gmail.com", className: "flex items-center gap-2.5 text-white/50 hover:text-[#D4AF37] transition-colors text-sm group", children: [
            /* @__PURE__ */ jsx(Mail, { className: "w-4 h-4 text-[#D4AF37] group-hover:scale-110 transition-transform" }),
            "srglobaleducationofficial@gmail.com"
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-2.5 text-white/50 text-sm", children: [
            /* @__PURE__ */ jsx(MapPin, { className: "w-4 h-4 text-[#D4AF37] flex-shrink-0 mt-0.5" }),
            "Rishikesh, India"
          ] })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "flex gap-3", children: social.map(({ icon: Icon, href, label }) => /* @__PURE__ */ jsx(
          "a",
          {
            href,
            "aria-label": label,
            className: "w-9 h-9 rounded-xl border border-white/10 flex items-center justify-center text-white/40 hover:text-[#D4AF37] hover:border-[#D4AF37]/40 transition-all duration-200",
            children: /* @__PURE__ */ jsx(Icon, { className: "w-4 h-4" })
          },
          label
        )) })
      ] }),
      Object.entries(footerLinks).map(([title, links]) => /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h4", { className: "text-white font-bold text-sm mb-5 uppercase tracking-wider", children: title }),
        /* @__PURE__ */ jsx("ul", { className: "space-y-3", children: links.map((link) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
          "button",
          {
            onClick: () => handleNav(link.href),
            className: "text-white/40 hover:text-[#D4AF37] text-sm transition-colors duration-200 text-left",
            children: link.label
          }
        ) }, link.label)) })
      ] }, title))
    ] }) }),
    /* @__PURE__ */ jsx("div", { className: "border-t border-white/5", children: /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxs("p", { className: "text-white/30 text-sm", children: [
        "© ",
        (/* @__PURE__ */ new Date()).getFullYear(),
        " SR Global Education. All rights reserved."
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex gap-6", children: [
        /* @__PURE__ */ jsx("button", { className: "text-white/30 hover:text-white/60 text-sm transition-colors", children: "Privacy Policy" }),
        /* @__PURE__ */ jsx("button", { className: "text-white/30 hover:text-white/60 text-sm transition-colors", children: "Terms of Service" }),
        /* @__PURE__ */ jsx("button", { className: "text-white/30 hover:text-white/60 text-sm transition-colors", children: "Disclaimer" })
      ] })
    ] }) })
  ] });
}
function WhatsAppFloat() {
  return /* @__PURE__ */ jsx("a", { href: "https://wa.me/919251237138?text=Hello%20SR%20Global%20Education%2C%20I%20would%20like%20to%20connect%20with%20you%20via%20WhatsApp.", target: "_blank", rel: "noopener noreferrer", "aria-label": "Chat on WhatsApp", className: "whatsapp-float", children: /* @__PURE__ */ jsx("div", { className: "w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-300", children: /* @__PURE__ */ jsx("svg", { viewBox: "0 0 24 24", className: "w-7 h-7 fill-white", children: /* @__PURE__ */ jsx("path", { d: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" }) }) }) });
}
function SRGlobalHome() {
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen", children: [
    /* @__PURE__ */ jsx(Navbar, {}),
    /* @__PURE__ */ jsx(Hero, {}),
    /* @__PURE__ */ jsx(About, {}),
    /* @__PURE__ */ jsx(Countries, {}),
    /* @__PURE__ */ jsx(Universities, {}),
    /* @__PURE__ */ jsx(Courses, {}),
    /* @__PURE__ */ jsx(Stats, {}),
    /* @__PURE__ */ jsx(Testimonials, {}),
    /* @__PURE__ */ jsx(AdmissionProcess, {}),
    /* @__PURE__ */ jsx(WhyChooseUs, {}),
    /* @__PURE__ */ jsx(FAQ, {}),
    /* @__PURE__ */ jsx(Contact, {}),
    /* @__PURE__ */ jsx(Footer, {}),
    /* @__PURE__ */ jsx(WhatsAppFloat, {})
  ] });
}
export {
  SRGlobalHome as component
};
