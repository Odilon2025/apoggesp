import { Link, useLocation } from "react-router-dom";
import { englishNavItems, navItems } from "./SiteHeader";
import logoVertNeg from "@/assets/brand/logo-apogesp-vert-neg.png.asset.json";

const SiteFooter = () => {
  const { pathname } = useLocation();
  const isEnglish = pathname === "/en" || pathname.startsWith("/en/");
  const items = isEnglish ? englishNavItems : navItems;

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="h-px bg-gold/30" />
      <div className="container py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-4">
            <img src={logoVertNeg.url} alt="APOGESP" className="h-28 w-auto" loading="lazy" />
            <p className="mt-6 text-sm font-light leading-relaxed opacity-70 max-w-sm">
              {isEnglish
                ? "Association of Public Policy and Government Management Analysts of the Municipality of São Paulo. A decade strengthening public management in Latin America's largest city."
                : "Associação dos Analistas de Políticas Públicas e Gestão Governamental do Município de São Paulo. Uma década fortalecendo a gestão pública da maior cidade da América Latina."}
            </p>
            <p className="mt-4 text-xs font-light opacity-40">
              {isEnglish ? "Where technical expertise meets public commitment." : "Onde a técnica encontra o compromisso público."}
            </p>
          </div>

          <div className="md:col-span-5 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {items.filter((item) => item.path !== "/area-associado").map((item) => (
              <div key={item.label}>
                {item.children ? (
                  <>
                    <span className="text-[10px] font-medium tracking-luxury uppercase opacity-40 block mb-4">{item.label}</span>
                    <ul className="space-y-3">
                      {item.children.map((child) => (
                        <li key={child.path + child.label}>
                          <Link to={child.path} className="text-sm font-light opacity-60 hover:opacity-100 transition-opacity duration-300">{child.label}</Link>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <Link to={item.path} className="text-[10px] font-medium tracking-luxury uppercase opacity-40 hover:opacity-100 transition-opacity duration-300">{item.label}</Link>
                )}
              </div>
            ))}
          </div>

          <div className="md:col-span-3">
            <span className="text-[10px] font-medium tracking-luxury uppercase opacity-40 block mb-4">{isEnglish ? "Members" : "Associados"}</span>
            <Link to="/area-associado" className="text-sm font-light opacity-60 hover:opacity-100 transition-opacity duration-300">
              {isEnglish ? "Members' area" : "Área do associado"}
            </Link>
            <span className="text-[10px] font-medium tracking-luxury uppercase opacity-40 block mt-8 mb-4">{isEnglish ? "Contact" : "Contato"}</span>
            <p className="text-sm font-light opacity-60">apogesp@gmail.com</p>
            <p className="text-sm font-light opacity-60 mt-2">{isEnglish ? "São Paulo — SP, Brazil" : "São Paulo — SP, Brasil"}</p>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-primary-foreground/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-[11px] font-light opacity-30">© {new Date().getFullYear()} APOGESP</span>
          <span className="text-[11px] font-light opacity-30">
            {isEnglish ? "Public Policy · Government Management · São Paulo" : "Políticas Públicas · Gestão Governamental · São Paulo"}
          </span>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;
