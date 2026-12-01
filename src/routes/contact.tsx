import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Eyebrow, LocalPreviewNotice, SiteFrame } from "@/components/estate-site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | ELORIA" },
      { name: "description", content: "Start a conversation with ELORIA about a home, a neighborhood, or a private viewing." },
      { property: "og:title", content: "Contact | ELORIA" },
      { property: "og:description", content: "Start a conversation with ELORIA about a home, a neighborhood, or a private viewing." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.currentTarget.reset();
    setSubmitted(true);
    toast.success("Your note is ready — it has not been sent or saved.");
  };

  return (
    <SiteFrame>
      <main className="mx-auto max-w-[1280px] px-5 pb-24 pt-28 sm:px-8 sm:pt-32 lg:px-12">
        <div className="max-w-3xl"><Eyebrow>A good place to begin</Eyebrow><h1 className="mt-3 font-display text-6xl leading-[0.95] sm:text-7xl">Tell us what home means to you.</h1><p className="mt-5 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">Whether you have a clear picture or just a feeling, we’d be glad to listen.</p></div>
        <div className="mt-12 grid gap-14 border-t border-border pt-9 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <section>
            <h2 className="font-display text-3xl">Start a conversation</h2>
            {submitted && <p role="status" className="mt-4 border-l-2 border-gold pl-4 text-sm text-muted-foreground">Thank you. This preview does not send or save your message.</p>}
            <form onSubmit={handleSubmit} className="mt-7 grid gap-5 sm:grid-cols-2">
              <div className="form-field"><label htmlFor="contact-name">Your name</label><input id="contact-name" name="name" autoComplete="name" required /></div>
              <div className="form-field"><label htmlFor="contact-email">Email address</label><input id="contact-email" name="email" type="email" autoComplete="email" required /></div>
              <div className="form-field"><label htmlFor="contact-phone">Phone (optional)</label><input id="contact-phone" name="phone" type="tel" autoComplete="tel" /></div>
              <div className="form-field"><label htmlFor="contact-interest">I’m interested in</label><select id="contact-interest" name="interest" defaultValue=""><option value="" disabled>Choose one</option><option>Buying a home</option><option>Selling a home</option><option>Private viewing</option><option>Something else</option></select></div>
              <div className="form-field sm:col-span-2"><label htmlFor="contact-message">A little more about what you’re looking for</label><textarea id="contact-message" name="message" rows={5} required /></div>
              <div className="flex flex-col items-start gap-4 sm:col-span-2"><Button type="submit">Send a note</Button><LocalPreviewNotice /></div>
            </form>
          </section>
          <aside className="border-t border-border pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <h2 className="font-display text-3xl">We’re here to help.</h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">Our team is based in Los Angeles and works by appointment across our communities.</p>
            <div className="mt-8 grid gap-6">
              <ContactDetail icon={MapPin} title="By appointment" body="Beverly Hills · Los Angeles, California" />
              <ContactDetail icon={Phone} title="A direct line" body="+1 (310) 555-0184" />
              <ContactDetail icon={Mail} title="A note by email" body="hello@eloria.example" />
              <ContactDetail icon={Clock} title="When to reach us" body="Monday–Saturday · 9:00 am–6:00 pm" />
            </div>
            <div className="listing-map relative mt-10 h-48 overflow-hidden border border-border" role="img" aria-label="Illustrated map preview of Beverly Hills and Los Angeles">
              <div className="absolute left-[22%] top-[25%] rotate-12 border-b border-border p-8" />
              <div className="absolute right-[20%] top-[35%] -rotate-6 border-t border-border p-10" />
              <span className="map-pin left-[49%] top-[43%]"><MapPin className="size-4 text-gold" /></span>
              <span className="absolute bottom-3 left-3 bg-background/90 px-2 py-1 text-xs">Beverly Hills · Los Angeles</span>
            </div>
          </aside>
        </div>
      </main>
    </SiteFrame>
  );
}

function ContactDetail({ icon: Icon, title, body }: { icon: typeof MapPin; title: string; body: string }) {
  return <div className="flex gap-4"><Icon className="mt-0.5 size-4 shrink-0 text-gold" /><div><h3 className="text-xs font-semibold uppercase tracking-[0.12em]">{title}</h3><p className="mt-1 text-sm leading-6 text-muted-foreground">{body}</p></div></div>;
}