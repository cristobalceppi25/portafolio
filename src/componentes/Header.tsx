import { useEffect, useState } from "react";

export function Header() {

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);


  useEffect(() => {
    if (!menuOpen) return;

    const menu = document.getElementById("mobile-menu");
    const hamburger = document.querySelector<HTMLButtonElement>(".hamburger");

    // Comprobar que ambos elementos existen
    if (!menu || !hamburger) return;

    const focusableElements = menu.querySelectorAll<HTMLAnchorElement>("a[href]");

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    // Comprobar que existen enlaces
    if (!firstElement || !lastElement) return;

    // Llevar el foco al primer enlace al abrir el menú
    firstElement.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      // Cerrar con Escape
      if (event.key === "Escape") {
        setMenuOpen(false);
        hamburger.focus();
      }

      // Controlar navegación con Tab y Shift + Tab
      if (event.key === "Tab") {
        if (event.shiftKey && document.activeElement === firstElement) {
          event.preventDefault();
          lastElement.focus();
        } else if (!event.shiftKey && document.activeElement === lastElement) {
          event.preventDefault();
          firstElement.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className={scrolled ? "header headerScrolled" : "header"}>
      <div className="headerSection">
        <a href="/" className="headerLogo">Cristóbal Ceppi</a>

        <nav
          id="mobile-menu"
          className={`headerMenu ${menuOpen ? "menuOpen" : ""}`}
          aria-label="Principal"
        >
          <a href="#aboutMe" onClick={() => setMenuOpen(false)}>
            Sobre mí
          </a>

          <a href="#projects" onClick={() => setMenuOpen(false)}>
            Proyectos
          </a>

          <a href="#experience" onClick={() => setMenuOpen(false)}>
            Experiencia
          </a>

          <a href="#skills" onClick={() => setMenuOpen(false)}>
            Habilidades
          </a>

          <a href="#contact" onClick={() => setMenuOpen(false)}>
            Contacto
          </a>
        </nav>

        <button
          type="button"
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>
    </header>
  )
}
