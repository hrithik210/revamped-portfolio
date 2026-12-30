import type { Metadata } from "next";
import Link from "next/link";
import { moneyAndLove as post } from "@/lib/blogs";
import { AttentionGraph, LoveGraph } from "@/components/blogs/MoneyLoveGraphs";

export const metadata: Metadata = {
  title: `${post.title} | Hrithik`,
  description: post.description,
  openGraph: {
    title: post.title,
    description: post.description,
    type: "article",
    url: "https://revamped-portfolio-pink.vercel.app/blogs/money-and-love",
    publishedTime: post.date,
  },
};

function Fraction({ top, bottom }: { top: string; bottom: string }) {
  return (
    <span className="inline-flex flex-col items-stretch text-center align-middle leading-none">
      <span className="border-b border-current px-1.5 pb-1">{top}</span>
      <span className="px-1.5 pt-1">{bottom}</span>
    </span>
  );
}

export default function MoneyAndLovePage() {
  return (
    <main className="mx-auto min-h-screen max-w-2xl px-6 py-12 sm:py-20">
      <Link href="/blogs" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
        ← All blogs
      </Link>

      <article className="mt-10">
        <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-muted-foreground">
          <time dateTime={post.date}>{post.displayDate}</time>
          <span>·</span>
          <span>{post.readingTime}</span>
          <span>·</span>
          <span>Satire</span>
        </div>
        <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
          {post.title}
        </h1>

        <div className="mt-7 space-y-5 text-[17px] leading-8 text-foreground/90">
          <p>
            Being broke might be the secret to finding love. At least, according to a theorem I just made up.
          </p>
          <p>
            Let <i>M</i> be wealth, <i>L</i> be genuine love, and <i>k</i> be the emotional
            constant of the universe. Assume <i>M</i>, <i>L</i> and <i>k</i> are positive.
          </p>

          <h2 className="pt-3 text-xl font-semibold text-foreground">The inverse law of money and love</h2>
          <p>Suppose the rate at which love changes with wealth follows</p>

          <div role="math" aria-label="d L by d M equals negative L divided by M" className="flex items-center justify-center gap-2 py-4 font-serif text-2xl text-foreground">
            <Fraction top="dL" bottom="dM" />
            <span>= −</span>
            <Fraction top="L" bottom="M" />
          </div>

          <p>Separating the variables and integrating,</p>

          <div className="space-y-5 py-4 font-serif text-2xl text-foreground">
            <div role="math" aria-label="Integral of d L over L equals negative integral of d M over M" className="flex items-center justify-center gap-2">
              <span className="text-4xl">∫</span>
              <Fraction top="dL" bottom="L" />
              <span>= −</span>
              <span className="text-4xl">∫</span>
              <Fraction top="dM" bottom="M" />
            </div>
            <div role="math" aria-label="Natural logarithm of L equals negative natural logarithm of M plus C" className="text-center">
              ln <i>L</i> = −ln <i>M</i> + <i>C</i>
            </div>
          </div>

          <p>Exponentiate both sides and let <i>k</i> = e<sup>C</sup>. Therefore,</p>

          <div role="math" aria-label="L equals k divided by M, so M times L equals k" className="mx-auto flex w-fit items-center gap-2 rounded-md border border-foreground/25 px-5 py-4 font-serif text-2xl text-foreground sm:gap-3 sm:px-8 sm:text-3xl">
            <span><i>L</i> =</span>
            <Fraction top="k" bottom="M" />
            <span>⟹ <i>ML</i> = <i>k</i></span>
          </div>

          <LoveGraph />

          <p>
            Double the money, halve the love. At M = 0, the equation is undefined.
            Apparently even mathematics has a minimum balance requirement.
          </p>

          <h2 className="pt-3 text-xl font-semibold text-foreground">The romantic inflation hypothesis</h2>
          <p>
            But having money might attract more attention. Suppose the wealth-induced part grows as
            βM, with β &gt; 0. Then total attention is:
          </p>

          <div role="math" aria-label="A of M equals k divided by M plus beta times M" className="flex items-center justify-center gap-2 py-4 font-serif text-2xl text-foreground">
            <span><i>A(M)</i> =</span>
            <Fraction top="k" bottom="M" />
            <span>+ <i>βM</i></span>
          </div>

          <AttentionGraph />

          <p>The fraction of attention that is genuine affection in the model is</p>
          <div role="math" aria-label="P of M equals k divided by k plus beta M squared" className="flex items-center justify-center gap-2 py-4 font-serif text-2xl text-foreground">
            <span><i>P(M)</i> =</span>
            <Fraction top="k" bottom="k + βM²" />
          </div>

          <p>As M → ∞, P(M) → 0. More attention, but a smaller proportion of genuine love. Call it romantic inflation. ∎</p>

          <p className="border-t border-border pt-5 text-sm leading-6 text-muted-foreground">
            The calculus is real. The assumption is entirely made up. This is satire, not evidence.
          </p>
        </div>
      </article>
    </main>
  );
}
