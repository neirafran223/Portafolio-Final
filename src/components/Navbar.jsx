import "./Navbar.css";

const links = [
    { label: "Soble mi", href: "#about" },
    { label: "Habilidades", href: "#skills" },
    { label: "Proyectos", href: "#projects" },
    { label: "Contacto", href: "#contact" },
];

export default function Navbar({ scrolled }) {
    return (
        <nav className={'navbar ${scrolled ? "scrolled" : ""}'}>
            <a href="#hero" className="navv_logo">FN<span>.</span></a>
            <ul className="nav-links">
                {links.map((link) => (
                    <li key={link.href}>
                        <a href={link.href}>{link.label}</a>
                    </li>
                ))}
            </ul>
            <a href="#contact" className="nav-cta">Hablemos</a>
        </nav>
    );
}