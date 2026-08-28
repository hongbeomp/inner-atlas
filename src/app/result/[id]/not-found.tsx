import Link from "next/link";
import { appUi } from "@/data/app-copy";
import { SiteHeader } from "@/components/site-header";

export default function NotFound() {
  return (
    <div className="min-h-dvh bg-background">
      <SiteHeader />
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="font-display text-3xl">{appUi.notFoundTitle.en}</h1>
        <p className="mt-4 text-foreground/70">{appUi.notFoundBody.en}</p>
        <div className="mt-8 flex justify-center gap-4">
          <Link href="/" className="underline underline-offset-4">
            {appUi.home.en}
          </Link>
          <Link href="/test" className="underline underline-offset-4">
            {appUi.takeOwn.en}
          </Link>
        </div>
      </div>
    </div>
  );
}
