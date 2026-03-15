const productLinks = ["Módulos", "Humand AI", "Integraciones", "Seguridad", "Precios"];
const companyLinks = ["Sobre nosotros", "Blog", "Carreras", "Partners", "Contacto"];
const resourceLinks = ["Centro de ayuda", "Documentación", "Comunidad", "Webinars"];

const Footer = () => (
  <footer className="bg-card pt-24 pb-12 px-4 sm:px-6 ring-subtle">
    <div className="max-w-7xl mx-auto">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
        <div className="sm:col-span-2 lg:col-span-1">
          <div className="text-2xl font-bold text-foreground tracking-tighter mb-4">Humand</div>
          <p className="text-sm text-foreground/40 leading-relaxed max-w-xs">
            Elevando la experiencia humana en las organizaciones más innovadoras de Latinoamérica y el mundo.
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-foreground text-sm mb-5">Producto</h4>
          <ul className="space-y-3">
            {productLinks.map((link) => (
              <li key={link}>
                <a href="#" className="text-sm text-foreground/40 hover:text-brand-blue transition-colors duration-300">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-foreground text-sm mb-5">Compañía</h4>
          <ul className="space-y-3">
            {companyLinks.map((link) => (
              <li key={link}>
                <a href="#" className="text-sm text-foreground/40 hover:text-brand-blue transition-colors duration-300">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-foreground text-sm mb-5">Recursos</h4>
          <ul className="space-y-3">
            {resourceLinks.map((link) => (
              <li key={link}>
                <a href="#" className="text-sm text-foreground/40 hover:text-brand-blue transition-colors duration-300">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="pt-8 border-t border-foreground/5 flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="text-xs text-foreground/30 font-medium tracking-wider uppercase">
          © 2025 Humand. Todos los derechos reservados.
        </p>
        <div className="flex gap-8 text-xs text-foreground/30 font-medium tracking-wider uppercase">
          <a href="#" className="hover:text-foreground/60 transition-colors">Privacidad</a>
          <a href="#" className="hover:text-foreground/60 transition-colors">Términos</a>
          <a href="#" className="hover:text-foreground/60 transition-colors">Cookies</a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
