import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { moneyAndLove as post } from "@/lib/blogs";

export const metadata: Metadata = {
  title: `${post.title} | Hrithik`,
  description: post.description,
  openGraph: {
    title: post.title,
    description: post.description,
    type: "article",
    url: "https://hrithik.tech/blogs/money-and-love",
    publishedTime: post.date,
    images: [
      {
        url: "https://hrithik.tech/blogs/attention-identification.png",
        width: 1080,
        height: 1350,
        alt: "Same attention. Different balance sheets. Illustrative satirical model.",
      },
    ],
  },
};

export default function MoneyAndLovePage() {
  return (
    <main className="mx-auto min-h-screen max-w-3xl px-6 py-14 sm:py-24">
      <Link href="/blogs" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
        ← All blogs
      </Link>

      <article className="mt-10">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-mono text-muted-foreground">
          <span className="rounded-full border border-accent/40 px-3 py-1 text-accent">Satire</span>
          <time dateTime={post.date}>{post.displayDate}</time>
          <span>{post.readingTime}</span>
        </div>
        <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
          {post.title}
        </h1>

        <div className="mt-9 space-y-5 text-base leading-relaxed text-foreground/90 sm:text-lg">
          <p>
            I had a stupid thought: what if money and love are inversely proportional?
            Naturally, I turned it into an equation.
          </p>
          <p>
            Let M be your wealth (M &gt; 0), L be genuine love, and k be a positive emotional
            constant I just made up.
          </p>
          <div className="rounded-xl border border-border bg-card px-4 py-6 text-center font-mono text-xl text-foreground sm:text-2xl">
            L = k / M &nbsp; ⇒ &nbsp; ML = k
          </div>
          <p>
            Double the money, halve the love. At M = 0, the equation is undefined.
            Apparently even mathematics has a minimum balance requirement.
          </p>
          <p>
            But having money might attract more attention. Suppose the wealth-induced part
            grows as βM, with β &gt; 0. Then total attention is:
          </p>
          <div className="rounded-xl border border-border bg-card px-4 py-6 text-center font-mono text-xl text-foreground sm:text-2xl">
            A(M) = k / M + βM
          </div>
          <p>
            Measure wealth relative to √(k/β), and attention in units of √(kβ).
            The normalized equation becomes a(x) = 1/x + x.
            Half and double the reference wealth both give 2.5 units of attention.
            But the modeled share of genuine affection flips from 80% to 20%.
          </p>
          <figure className="mx-auto max-w-lg pt-2">
            <Image
              src="/blogs/attention-identification.png"
              alt="Two stacked bars with the same total of 2.5 units. At half reference wealth, 80% is modeled affection; at double reference wealth, 20% is modeled affection. No empirical data."
              width={1080}
              height={1350}
              sizes="(max-width: 640px) 100vw, 512px"
              className="h-auto w-full rounded-lg border border-border"
            />
          </figure>
          <p className="font-semibold text-foreground">
            The ledger balances, but the auditor cannot tell who likes you.
          </p>
          <p className="text-sm text-muted-foreground">
            Completely made-up assumptions, real algebra, zero data. Please don&apos;t go broke on my account.
          </p>
        </div>
      </article>
    </main>
  );
}
