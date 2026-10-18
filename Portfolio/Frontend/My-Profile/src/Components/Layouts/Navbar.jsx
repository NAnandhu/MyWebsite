import React, { useEffect, useState } from "react";

const Navbar = () => {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        root: null,
        rootMargin: "-40% 0px -55% 0px",
        threshold: 0.1,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
      observer.disconnect();
    };
  }, []);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills & Qualifications" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-800 bg-slate-950/90 backdrop-blur-md">
      <div className="flex h-[90px] w-full items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          className="relative flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-full"
          onClick={() => setActive("home")}
        >
          <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,#ffffff,transparent,#ffffff)] p-[2px] animate-[spin_4s_linear_infinite]">
            <div className="h-full w-full rounded-full bg-slate-950" />
          </div>
          <p className="relative z-10 text-xl font-bold text-white">AN</p>
        </a>

        <nav className="hidden lg:block">
          <ul className="flex items-center gap-6">
            {navItems.map((item) => {
              const isActive = active === item.id;

              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setActive(item.id)}
                    className={`relative text-sm font-medium transition-colors duration-300 ${
                      isActive
                        ? "text-blue-400"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute -bottom-2 left-0 h-[2px] w-full rounded-full bg-blue-400 transition-transform duration-300 ${
                        isActive ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center">
          <button className="rounded-3xl border border-emerald-400 bg-emerald-950 px-4 py-2 text-sm font-semibold text-emerald-300 transition-all duration-300 hover:scale-105 hover:bg-emerald-900">
            Open To Work
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;