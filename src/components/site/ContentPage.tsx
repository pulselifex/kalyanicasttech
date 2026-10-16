import { ArrowRight, FileText, Newspaper } from "lucide-react";
import { getPage, ctaTarget, isPlaceholder, navGroups, investorGroup, type Section } from "@/content/site";
import { Button } from "@/components/ui/button";
import { SiteLink } from "./SiteLink";
import { ImageSlot } from "./ImageSlot";
import { EnquiryForm } from "./EnquiryForm";
import { ShivlakhaStatus } from "./ShivlakhaStatus";

export function SectionBody({ section }: { section: Section }) {
  const items = section.body.filter((b) => b.li);
  return (
    <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
      {section.body.filter((b) => b.p).map((b, i) =>
        isPlaceholder(b.p ?? "") ? (
          <p key={i} className="border-l-2 border-signal bg-muted p-4 text-sm">
            <span className="eyebrow mb-1 block text-foreground">Awaiting confirmation</span>
            {b.p?.replace(/^\[Placeholder:\s*/, "").replace(/\]$/, "")}
          </p>
        ) : (
          <p key={i}>{b.p}</p>
        ),
      )}
      {items.length > 0 && (
        <ul className="divide-y divide-border border-y border-border">
          {items.map((b, i) => <li key={i} className="py-3 text-foreground">{b.li}</li>)}
        </ul>
      )}
    </div>
  );
}

function EmptyState({ icon: Icon, title, text }: { icon: typeof FileText; title: string; text: string }) {
  return (
    <div className="flex flex-col items-start gap-3 border-t border-border py-6">
      <Icon className="h-6 w-6 text-primary" aria-hidden />
      <p className="font-display text-lg font-semibold text-foreground">{title}</p>
      <p className="max-w-lg text-sm text-muted-foreground">{text}</p>
    </div>
  );
}

const isDocPage = (url: string) =>
  /data-sheets|brochures|quality-certifications|financial-information|stock-exchange|corporate-governance|shareholder|ipo|meetings/.test(url);

export function ContentPage({ url }: { url: string }) {
  const page = getPage(url);
  const isInvestor = url.startsWith("/investors");
  const isShivlakha = url.startsWith("/shivlakha");
  const group = [...navGroups, investorGroup].find((g) => g.children.some((c) => c.to === url));
  const withForm = url === "/business-enquiry" || url === "/contact" || url === "/shivlakha-rail-logistics/cargo-opportunities";
  const isManufacturing = url.startsWith("/manufacturing");
  const isProduct = url.startsWith("/containers-solutions");
  const heroTheme = isShivlakha ? "blueprint text-primary-foreground" : isManufacturing ? "border-b border-border bg-muted text-foreground" : "border-b border-border bg-background text-foreground";

  return (
    <article>
      <header className={heroTheme}>
        <div className="mx-auto max-w-7xl px-5 py-10 sm:py-14 lg:px-8 lg:py-16">
          <nav aria-label="Breadcrumb" className={`eyebrow flex flex-wrap gap-2 ${isShivlakha ? "text-primary-foreground/60" : "text-muted-foreground"}`}>
            <SiteLink to="/" className="hover:underline">Home</SiteLink>
            {group && group.to !== url && (<><span>/</span><SiteLink to={group.to} className="hover:underline">{group.label}</SiteLink></>)}
            <span>/</span><span className={isShivlakha ? "text-signal" : "text-primary"}>{page.name}</span>
          </nav>
          <h1 className={`mt-6 max-w-4xl text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl ${isProduct ? "text-primary" : ""}`}>{page.h1}</h1>
          {page.hero && <p className={`mt-5 max-w-2xl text-base leading-relaxed sm:text-lg ${isShivlakha ? "text-primary-foreground/80" : "text-muted-foreground"}`}>{page.hero}</p>}
          {withForm && <Button asChild className="mt-6 rounded-none"><a href="#enquiry">{page.primaryCta}<ArrowRight /></a></Button>}
          {isShivlakha && <div className="mt-12"><ShivlakhaStatus dark /></div>}
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8 lg:py-16">
        {withForm && (
          <section id="enquiry" className="mb-14 max-w-4xl scroll-mt-36">
            <h2 className="mb-6 text-2xl font-semibold text-foreground">Send an enquiry</h2>
            <EnquiryForm initialKind={url === "/contact" ? "general" : url === "/shivlakha-rail-logistics/cargo-opportunities" ? "B" : "A"} />
          </section>
        )}
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16">
          <div className="space-y-14">
            {page.sections.map((s, i) => (
              <section key={i} className="grid gap-4 border-t border-border pt-8 md:grid-cols-[3rem_1fr]">
                <span className="eyebrow text-primary">{String(i + 1).padStart(2, "0")}</span>
                <div className="min-w-0">
                  {s.heading && <h2 className="mb-4 text-2xl font-semibold text-foreground">{s.heading}</h2>}
                  <SectionBody section={s} />
                </div>
              </section>
            ))}
            {url === "/resources/news-media" && (
              <EmptyState icon={Newspaper} title="No news items published yet" text="Approved announcements and media releases will appear here once confirmed for publication." />
            )}
            {isDocPage(url) && (
              <EmptyState icon={FileText} title="No documents published yet" text="Approved documents will be listed here with title, date and file size once released." />
            )}
          </div>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            {!isInvestor && !withForm && <ImageSlot brief={page.visual} className="min-h-64" />}
            <div className="space-y-3 border-t border-border pt-6">
              <p className="eyebrow text-muted-foreground">Next step</p>
              {page.primaryCta && (
                <Button asChild className="h-auto w-full justify-between whitespace-normal rounded-none py-3 text-left">
                  {withForm ? <a href="#enquiry">{page.primaryCta}<ArrowRight className="h-4 w-4 shrink-0" /></a> : <SiteLink to={ctaTarget(page.primaryCta, page)}>{page.primaryCta}<ArrowRight className="h-4 w-4 shrink-0" /></SiteLink>}
                </Button>
              )}
              {page.secondaryCta && (
                <Button asChild variant="outline" className="h-auto w-full justify-between whitespace-normal rounded-none py-3 text-left">
                  {url === "/business-enquiry" ? <a href="#enquiry">{page.secondaryCta}<ArrowRight className="h-4 w-4 shrink-0" /></a> : <SiteLink to={ctaTarget(page.secondaryCta, page)}>{page.secondaryCta}<ArrowRight className="h-4 w-4 shrink-0" /></SiteLink>}
                </Button>
              )}
            </div>
          </aside>
        </div>

        {page.links.length > 0 && (
          <section className="mt-20">
            <h2 className="eyebrow text-muted-foreground">Related pages</h2>
            <div className="mt-4 grid border-t border-border sm:grid-cols-2">
              {page.links.map((l) => (
                <SiteLink key={l.to} to={l.to} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-b border-border py-5 pr-6 text-sm font-semibold text-foreground hover:text-primary">
                  {l.label}
                  <ArrowRight className="h-4 w-4 shrink-0 text-primary" />
                </SiteLink>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
