import { Link } from "react-router";
import {
  ArrowRight,
  ChevronRight,
  Compass,
  Layers3,
  Link2,
  ScanSearch,
} from "lucide-react";
import { Accordion, CalButton, ProjectBrief } from "../components/marketing";
import { FlowDemo, HoursCalculator } from "../components/home-flow";
import { trackEvent } from "../components/tracking";
import {
  copy,
  servicePath,
  services,
  type Locale,
} from "../content/site";
import { useCases } from "../content/use-cases";
import { DemosByIndustry } from "../components/demos-strip";
import { ToolsStrip } from "../components/tools-strip";

function linkPhrase(text: string, phrase: string, to: string) {
  const index = text.indexOf(phrase);
  if (index === -1) return text;
  return (
    <>
      {text.slice(0, index)}
      <Link to={to}>{phrase}</Link>
      {text.slice(index + phrase.length)}
    </>
  );
}

const slowdownIcons = [ScanSearch, Link2, Layers3];

export default function HomeBelow({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const localizedServices = services[locale];
  const slowdownServices = [localizedServices[0], localizedServices[2], localizedServices[1]];
  const latamServices = [localizedServices[1], localizedServices[0], localizedServices[2]];

  return (
    <>
        <section className="mm-proof" aria-label={locale === "en" ? "Puna Tech delivery principles" : "Principios de entrega de Puna Tech"}>
          <div className="shell mm-proof-grid" data-mm-rise>
            {t.proof.map((item, index) => (
              <div className="mm-rise-item" key={item}>
                <div className="mm-card mm-proof-card mm-tilt-inner">
                  <span>0{index + 1}</span>
                  <p>{item}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <FlowDemo locale={locale} />

        <section id="services" className="mm-section" aria-labelledby="services-heading">
          <div className="shell">
            <header className="mm-heading">
              <p className="eyebrow">{t.slowdownEyebrow}</p>
              <h2 id="services-heading" className="mm-h2"><span>{t.slowdownTitle}</span></h2>
              <p className="mm-dek">{t.servicesBody}</p>
            </header>
            <div className="mm-card-grid" data-mm-rise>
              {t.slowdowns.map(([problem, capability, description], index) => {
                const Icon = slowdownIcons[index];
                const service = slowdownServices[index];
                return (
                  <div className="mm-rise-item" key={problem}>
                    <Link className="mm-card mm-tilt-inner mm-service" to={servicePath(locale, service.slug)}>
                      <span className="mm-service-top">
                        <span className="mm-accent-dot" aria-hidden="true" />
                        <Icon aria-hidden="true" size={22} />
                      </span>
                      <small>{capability}</small>
                      <strong>{problem}</strong>
                      <span>{description}</span>
                      <ChevronRight className="mm-card-link" aria-hidden="true" size={18} />
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {locale === "es" && (
          <section className="mm-section mm-section-deep" aria-labelledby="home-use-cases-heading">
            <div className="shell">
              <header className="mm-heading">
                <h2 id="home-use-cases-heading" className="mm-h2"><span>Problemas del día a día que automatizamos</span></h2>
                <p className="mm-dek">El índice está en <Link to="/es/automatizaciones">automatizaciones</Link> y en cómo <Link to="/es/integraciones">integrar Mercado Libre, Tienda Nube y Mercado Pago con tu sistema</Link>.</p>
              </header>
              <ol className="mm-usecases mm-card-grid" data-mm-rise>
                {useCases.map((item, index) => (
                  <li className="mm-rise-item" key={item.path}>
                    <Link className="mm-card mm-tilt-inner mm-service" to={item.path}>
                      <span className="mm-kicker" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                      <strong>{item.cardTitle}</strong>
                      <span>{item.cardBlurb}</span>
                      <ArrowRight className="mm-card-link" aria-hidden="true" size={18} />
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        <HoursCalculator locale={locale} />

        <section className="mm-section mm-section-deep" aria-labelledby="compare-heading">
          <div className="shell">
            <header className="mm-heading">
              <h2 id="compare-heading" className="mm-h2"><span>{t.compareTitle}</span></h2>
            </header>
            <div className="mm-table-wrap">
              <table className="mm-table compare-table" aria-labelledby="compare-heading">
                <thead>
                  <tr>
                    <th scope="col" />
                    {t.compareColumns.map((column) => <th scope="col" key={column}>{column}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {t.compareRows.map(([label, standard, custom]) => (
                    <tr key={label}>
                      <th scope="row">{label}</th>
                      <td data-label={t.compareColumns[0]}>{standard}</td>
                      <td data-label={t.compareColumns[1]}>{custom}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="mm-section" aria-labelledby="versus-heading">
          <div className="shell">
            <header className="mm-heading">
              <h2 id="versus-heading" className="mm-h2"><span>{t.versusTitle}</span></h2>
            </header>
            <ol className="mm-versus" data-mm-rise>
              {t.versus.map(([title, body]) => (
                <li className="mm-rise-item" key={title}>
                  <article className="mm-card mm-tilt-inner">
                    <h3>{title}</h3>
                    <p>{body}</p>
                  </article>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {locale === "es" && (
          <section className="mm-section mm-section-deep" aria-labelledby="latam-ar-heading">
            <div className="shell">
              <header className="mm-heading">
                <p className="eyebrow">{t.latamEyebrow}</p>
                <h2 id="latam-ar-heading" className="mm-h2"><span>{t.latamTitle}</span></h2>
                <p className="mm-dek">{locale === "es" ? linkPhrase(t.latamBody, "software a medida", "/es/servicios/software-a-medida") : t.latamBody}</p>
                {locale === "es" ? <p className="mm-dek">Si el CRM, el ERP y la planilla no se hablan, lo resolvemos con <Link to="/es/servicios/integraciones-de-datos">integración de sistemas</Link>.</p> : null}
                {locale === "es" ? <p className="mm-dek">Si hace falta un sistema con roles, pantallas y reglas que no entran en Tango ni en una planilla, lo armamos como <Link to="/es/servicios/software-a-medida">sistemas a medida</Link>.</p> : null}
                {locale === "es" ? <p className="mm-dek">Si el trabajo de todos los días es perseguir cobranzas, cargar facturas o pasar pedidos de WhatsApp al CRM, lo vemos como <Link to="/es/servicios/automatizacion-ia">automatización de procesos</Link>.</p> : null}
                <div className="cta-group" style={{ marginTop: "1.5rem" }}>
                  <CalButton locale={locale} placement="es_latam_block" label={t.book} className="button-primary-terracotta mm-btn mm-btn-accent" />
                  <a
                    href="#brief"
                    className="button-ghost-burgundy mm-btn mm-btn-ghost"
                    onClick={() => trackEvent("cta_click", { locale, placement: "es_latam_block", destination: "brief" })}
                  >
                    <span>{t.sendBrief}</span>
                    <ArrowRight aria-hidden="true" size={16} />
                  </a>
                </div>
              </header>
              <ul className="mm-latam" data-mm-rise>
                {t.latamPoints.map(([title, body], index) => (
                  <li className="mm-rise-item" key={title}>
                    <article className="mm-card mm-tilt-inner">
                      <h3>{latamServices[index] ? <Link to={servicePath(locale, latamServices[index].slug)}>{title}</Link> : title}</h3>
                      <p>{body}</p>
                    </article>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section className="mm-section" aria-labelledby="software-factory-title">
          <div className="shell">
            <header className="mm-heading">
              <p className="eyebrow">Software factory</p>
              <h2 id="software-factory-title" className="mm-h2"><span>{locale === "en" ? "From operational problem to production software." : "Del problema operativo al software en producción."}</span></h2>
              <p className="mm-dek">{locale === "en" ? "We combine product design, engineering, automation, integrations, and deployment so the complete system remains coherent." : "Combinamos diseño de producto, ingeniería, automatización, integraciones y despliegue para que el sistema completo sea coherente."}</p>
            </header>
            <div data-mm-rise>
              <div className="mm-rise-item">
                <Link className="mm-card mm-tilt-inner mm-service" to={servicePath(locale, localizedServices[1].slug)}>
                  <span className="mm-kicker">01</span>
                  <small>{locale === "en" ? "End-to-end delivery" : "Entrega end-to-end"}</small>
                  <strong>{locale === "en" ? "One team across product, software, data, and launch." : "Un equipo para producto, software, datos y lanzamiento."}</strong>
                  <span>{locale === "en" ? "Start with a focused scope and expand on a maintainable technical foundation." : "Empezá con un alcance enfocado y crecé sobre una base técnica mantenible."}</span>
                  <ArrowRight className="mm-card-link" aria-hidden="true" size={18} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <DemosByIndustry locale={locale} placement="home_demos_rubro" />
        {locale === "es" ? <ToolsStrip placement="home_tools" /> : null}

        <section id="process" className="mm-section" aria-labelledby="audit-heading">
          <div className="shell">
            <header className="mm-heading">
              <p className="eyebrow">{t.auditEyebrow}</p>
              <h2 id="audit-heading" className="mm-h2"><span>{t.auditTitle}</span></h2>
              <CalButton locale={locale} placement="audit_section" label={t.book} className="button-primary-terracotta mm-btn mm-btn-accent" />
            </header>
            <ol className="mm-audit" data-mm-rise>
              {t.auditSteps.map(([title, description], index) => (
                <li className="mm-rise-item" key={title}>
                  <article className="mm-card mm-tilt-inner">
                    <span className="mm-kicker">0{index + 1}</span>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </article>
                </li>
              ))}
            </ol>
            <div className="mm-heading" style={{ marginTop: "3.5rem" }}>
              <h2 className="mm-h2"><span>{t.processTitle}</span></h2>
            </div>
            <ol className="mm-process" data-mm-rise aria-label={t.processTitle}>
              {t.process.map(([title, description], index) => (
                <li className="mm-rise-item" key={title}>
                  <article className="mm-card mm-tilt-inner">
                    <span className="mm-kicker">{String(index + 1).padStart(2, "0")}</span>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </article>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mm-section mm-section-deep mm-faq" id="faq" aria-labelledby="faq-heading">
          <div className="shell">
            <header className="mm-heading">
              <p className="eyebrow">FAQ</p>
              <h2 id="faq-heading" className="mm-h2"><span>{t.faqTitle}</span></h2>
              <Compass aria-hidden="true" />
            </header>
            <div className="mm-card">
              <Accordion items={t.faqs as Array<[string, string]>} />
            </div>
          </div>
        </section>

        <section className="mm-section" id="brief">
          <div className="shell mm-final">
            <div>
              <p className="eyebrow">{locale === "en" ? "Start with the bottleneck" : "Empezá por el cuello de botella"}</p>
              <h2 className="mm-h2"><span>{t.finalTitle}</span></h2>
              <p className="mm-dek">{t.finalBody}</p>
              <div className="cta-group" style={{ marginTop: "1.5rem" }}>
                <CalButton locale={locale} placement="final_audit" label={t.book} className="button-primary-terracotta mm-btn mm-btn-accent" />
                <a
                  href="#brief-form"
                  className="button-ghost-burgundy mm-btn mm-btn-ghost"
                  onClick={() => trackEvent("cta_click", { locale, placement: "final_cta", destination: "brief" })}
                >
                  <span>{t.sendBrief}</span>
                  <ArrowRight aria-hidden="true" size={16} />
                </a>
              </div>
            </div>
            <div className="mm-brief" id="brief-form">
              <p className="eyebrow">{locale === "en" ? "Written route" : "Por escrito"}</p>
              <h3>{t.briefTitle}</h3>
              <p>{t.briefBody}</p>
              <ProjectBrief locale={locale} />
            </div>
          </div>
        </section>
    </>
  );
}
