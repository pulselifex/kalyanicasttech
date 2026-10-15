import { ArrowRight, Newspaper } from "lucide-react";
import { getPage, pages, investorGroup, type Section } from "@/content/site";
import { Button } from "@/components/ui/button";
import { SiteLink } from "./SiteLink";
import { ImageSlot } from "./ImageSlot";
import { ShivlakhaStatus } from "./ShivlakhaStatus";
import { SectionBody } from "./ContentPage";

const childrenOf = (prefix: string) => pages.filter((p) => p.url.startsWith(prefix + "/"));

export function HomePage() {
  const home = getPage("/");
  const [containers, manufacturing, shivlakha, start] = home.sections as [Section, Section, Section, Section];
  const mfg = getPage("/manufacturing");

  return (
    <>
      {/* Hero */}
      <section className="blueprint text-primary-foreground">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:px-8 lg:py-28">
          <div>
            <p className="eyebrow text-signal">Kalyani Cast Tech Limited</p>
            <h1 className="mt-6 text-5xl font-bold leading-[0.98] sm:text-6xl lg:text-7xl">{home.h1}</h1>
            <p className="mt-6 max-w-xl text-lg text-primary-foreground/80">{home.hero}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button asChild size="lg" className="rounded-none bg-signal text-signal-foreground hover:bg-signal/90">
                <SiteLink to="/containers-solutions">Explore Containers & Solutions <ArrowRight /></SiteLink>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-none border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
                <SiteLink to="/shivlakha-rail-logistics">About the Shivlakha project</SiteLink>
              </Button>
            </div>
          </div>
          <ImageSlot dark brief={home.visual} className="min-h-80" />
        </div>
      </section>

      {/* Business overview */}
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="eyebrow text-primary">01 · Containers</p>
            <h2 className="mt-4 text-3xl font-semibold text-foreground sm:text-4xl">{containers.heading}</h2>
          </div>
          <SectionBody section={containers} />
        </div>
        <div className="mt-14 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-5">
          {childrenOf("/containers-solutions").map((p) => (
            <SiteLink key={p.url} to={p.url} className="group flex min-h-56 flex-col justify-between gap-6 bg-background p-6 transition-colors hover:bg-accent">
              <span className="font-display text-lg font-semibold leading-snug text-foreground">{p.name}</span>
              <span className="text-sm text-muted-foreground">{p.hero}</span>
              <span className="flex items-center gap-2 text-sm font-semibold text-primary">View <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
            </SiteLink>
          ))}
        </div>
        <p className="mt-4 text-xs text-muted-foreground">Every configuration carries a status — current, historical, developmental or awaiting confirmation. Confirm availability with our team.</p>
      </section>

      {/* Manufacturing */}
      <section className="border-y border-border bg-muted">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">
          <ImageSlot brief={mfg.visual} className="min-h-96 bg-card" />
          <div>
            <p className="eyebrow text-primary">02 · Manufacturing · Rewari, Haryana</p>
            <h2 className="mt-4 text-3xl font-semibold text-foreground sm:text-4xl">{manufacturing.heading}</h2>
            <div className="mt-6"><SectionBody section={manufacturing} /></div>
            <ul className="mt-8 divide-y divide-border border-y border-border">
              {childrenOf("/manufacturing").map((p) => (
                <li key={p.url}>
                  <SiteLink to={p.url} className="flex items-center justify-between py-4 font-medium text-foreground hover:text-primary">{p.name}<ArrowRight className="h-4 w-4" /></SiteLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Shivlakha */}
      <section className="blueprint text-primary-foreground">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <p className="eyebrow text-signal">03 · Shivlakha Rail & Logistics</p>
              <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">{shivlakha.heading}</h2>
            </div>
            <div className="space-y-4 text-primary-foreground/80">
              {shivlakha.body.map((b, i) => <p key={i}>{b.p}</p>)}
            </div>
          </div>
          <div className="mt-14"><ShivlakhaStatus dark /></div>
          <Button asChild variant="outline" className="mt-10 rounded-none border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
            <SiteLink to="/shivlakha-rail-logistics">Explore the platform <ArrowRight /></SiteLink>
          </Button>
        </div>
      </section>

      {/* Investor relations + news */}
      <section className="mx-auto grid max-w-7xl gap-px bg-border px-0 lg:grid-cols-2">
        <div className="bg-background p-8 lg:p-14">
          <p className="eyebrow text-primary">Investor Relations</p>
          <h2 className="mt-4 text-3xl font-semibold text-foreground">Official investor information</h2>
          <p className="mt-4 text-muted-foreground">{getPage("/investors").hero}</p>
          <ul className="mt-8 grid gap-2 sm:grid-cols-2">
            {investorGroup.children.slice(1).map((c) => (
              <li key={c.to}><SiteLink to={c.to} className="text-sm font-medium text-foreground hover:text-primary">→ {c.label}</SiteLink></li>
            ))}
          </ul>
        </div>
        <div className="bg-background p-8 lg:p-14">
          <p className="eyebrow text-primary">News & Media</p>
          <h2 className="mt-4 text-3xl font-semibold text-foreground">Updates</h2>
          <div className="mt-8 flex items-start gap-4 border border-dashed border-border p-6">
            <Newspaper className="h-6 w-6 shrink-0 text-primary" aria-hidden />
            <div>
              <p className="font-semibold text-foreground">No news items published yet</p>
              <p className="mt-1 text-sm text-muted-foreground">Approved announcements will appear here.</p>
              <SiteLink to="/resources/news-media" className="mt-3 inline-block text-sm font-semibold text-primary hover:underline">News & Media →</SiteLink>
            </div>
          </div>
        </div>
      </section>

      {/* Enquiry CTA */}
      <section className="border-t border-border bg-accent">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-20 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:px-8">
          <div>
            <h2 className="text-3xl font-semibold text-accent-foreground sm:text-4xl">{start.heading}</h2>
            <p className="mt-4 max-w-2xl text-muted-foreground">{start.body[0]?.p}</p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Button asChild size="lg" className="rounded-none"><SiteLink to="/business-enquiry">{home.primaryCta} <ArrowRight /></SiteLink></Button>
            <Button asChild size="lg" variant="outline" className="rounded-none"><SiteLink to="/contact">Contact</SiteLink></Button>
          </div>
        </div>
      </section>
    </>
  );
}
