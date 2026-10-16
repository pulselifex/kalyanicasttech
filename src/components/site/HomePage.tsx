import { ArrowRight } from "lucide-react";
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
      <section className="border-b border-border bg-background">
        <div className="mx-auto max-w-7xl px-5 pb-10 pt-10 sm:pt-14 lg:px-8 lg:pb-12 lg:pt-16">
          <h1 className="max-w-4xl font-display text-3xl font-bold leading-tight text-primary sm:text-4xl lg:text-5xl">Kalyani Cast Tech Limited</h1>
          <p className="mt-5 max-w-4xl font-display text-4xl font-semibold leading-tight text-foreground sm:text-5xl lg:text-6xl">{home.h1}</p>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">{home.hero}</p>
          <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <Button asChild size="lg" className="h-auto min-h-12 max-w-full whitespace-normal rounded-none px-5 py-3"><SiteLink to="/containers-solutions">{home.secondaryCta}<ArrowRight /></SiteLink></Button>
            <SiteLink to="/business-enquiry" className="inline-flex items-center gap-3 py-2 text-sm font-semibold text-primary">{home.primaryCta}<ArrowRight className="h-4 w-4" /></SiteLink>
          </div>
        </div>
        <div className="border-t border-border">
          <div className="mx-auto grid max-w-7xl md:grid-cols-3">
            {home.links.slice(0, 3).map((l, i) => <SiteLink key={l.to} to={l.to} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 border-b border-border px-5 py-5 text-sm font-semibold text-foreground hover:bg-muted md:border-b-0 md:border-r lg:px-8"><span className="font-mono text-xs text-muted-foreground">0{i + 1}</span><span className="min-w-0">{l.label}</span><ArrowRight className="h-4 w-4 shrink-0 text-primary" /></SiteLink>)}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 lg:px-8 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
          <div><p className="eyebrow text-primary">01 · Containers</p><h2 className="mt-4 text-3xl font-semibold leading-tight text-foreground sm:text-4xl">{containers.heading}</h2></div>
          <SectionBody section={containers} />
        </div>
        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
          <ImageSlot brief={home.visual} className="min-h-64 lg:min-h-80" />
          <div className="divide-y divide-border border-y border-border">
            {childrenOf("/containers-solutions").map((p, i) => <SiteLink key={p.url} to={p.url} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-4 py-5 text-foreground hover:text-primary"><span className="pt-1 font-mono text-xs text-muted-foreground">0{i + 1}</span><div className="min-w-0"><span className="font-display text-lg font-semibold">{p.name}</span><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.hero}</p></div><ArrowRight className="mt-1 h-4 w-4 shrink-0" /></SiteLink>)}
          </div>
        </div>
        <p className="mt-5 text-xs leading-relaxed text-muted-foreground">Every configuration carries a status — current, historical, developmental or awaiting confirmation. Confirm availability with our team.</p>
      </section>

      <section className="border-y border-border bg-muted">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-20">
          <div><p className="eyebrow text-primary">02 · Manufacturing · Rewari, Haryana</p><h2 className="mt-4 text-3xl font-semibold leading-tight text-foreground sm:text-4xl">{manufacturing.heading}</h2><div className="mt-6"><SectionBody section={manufacturing} /></div><ul className="mt-8 divide-y divide-border border-y border-border">{childrenOf("/manufacturing").map((p) => <li key={p.url}><SiteLink to={p.url} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-4 text-sm font-semibold text-foreground hover:text-primary">{p.name}<ArrowRight className="h-4 w-4 shrink-0" /></SiteLink></li>)}</ul></div>
          <ImageSlot brief={mfg.visual} className="min-h-64 bg-card lg:min-h-96" />
        </div>
      </section>

      <section className="blueprint text-primary-foreground">
        <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8 lg:py-20">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.25fr] lg:gap-16"><div><p className="eyebrow text-signal">03 · Shivlakha Rail & Logistics</p><h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">{shivlakha.heading}</h2></div><div className="space-y-4 leading-relaxed text-primary-foreground/80">{shivlakha.body.map((b, i) => <p key={i}>{b.p}</p>)}</div></div>
          <div className="mt-10"><ShivlakhaStatus dark /></div>
          <Button asChild variant="outline" className="mt-8 rounded-none border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"><SiteLink to="/shivlakha-rail-logistics">Explore the platform <ArrowRight /></SiteLink></Button>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl lg:grid-cols-[1.25fr_1fr]">
        <div className="border-b border-border px-5 py-14 lg:border-b-0 lg:border-r lg:px-8"><p className="eyebrow text-primary">Investor Relations</p><h2 className="mt-4 text-3xl font-semibold text-foreground">Official investor information</h2><p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">{getPage("/investors").hero}</p><ul className="mt-8 grid gap-x-6 sm:grid-cols-2">{investorGroup.children.slice(1).map((c) => <li key={c.to}><SiteLink to={c.to} className="flex items-start justify-between gap-3 border-t border-border py-3 text-sm font-medium text-foreground hover:text-primary">{c.label}<ArrowRight className="mt-1 h-3 w-3 shrink-0 text-primary" /></SiteLink></li>)}</ul></div>
        <div className="px-5 py-14 lg:px-10"><p className="eyebrow text-primary">News & Media</p><h2 className="mt-4 text-3xl font-semibold text-foreground">Updates</h2><div className="mt-8 border-t border-border pt-6"><p className="font-semibold text-foreground">No news items published yet</p><p className="mt-2 text-sm text-muted-foreground">Approved announcements will appear here.</p><SiteLink to="/resources/news-media" className="mt-5 inline-flex items-center gap-3 text-sm font-semibold text-primary">News & Media <ArrowRight className="h-4 w-4" /></SiteLink></div></div>
      </section>

      <section className="border-t border-border bg-accent"><div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:px-8"><div><h2 className="text-3xl font-semibold text-accent-foreground sm:text-4xl">{start.heading}</h2><p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">{start.body[0]?.p}</p></div><div className="flex flex-col items-start gap-3 sm:flex-row lg:justify-end"><Button asChild size="lg" className="h-auto min-h-12 whitespace-normal rounded-none px-5 py-3"><SiteLink to="/business-enquiry">{home.primaryCta}<ArrowRight /></SiteLink></Button><Button asChild size="lg" variant="outline" className="min-h-12 rounded-none"><SiteLink to="/contact">Contact</SiteLink></Button></div></div></section>
    </>
  );
}
