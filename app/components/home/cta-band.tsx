import CtaBackground from "@assets/images/home/cta-band.jpg?widths=800;1280;1920;2560&optimized";
import { cn } from "cn";
import { Link } from "react-router";
import { buttonVariants } from "~/components/ui/button";
import { CONTAINER } from "~/lib/layout";
import { FREE_SHIPPING_FROM, paths } from "~/lib/paths";

/** The closing call to action over a dark gold-lit photo. */
export function CtaBand() {
  return (
    <section aria-labelledby="cta-heading" className="relative overflow-hidden bg-black text-white">
      <CtaBackground
        alt=""
        sizes="100vw"
        className="absolute inset-0 size-full object-cover object-[0%_30%] sm:object-[50%_40%]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(to_bottom,black,transparent_15%,transparent_85%,black),radial-gradient(ellipse_at_center,rgb(0_0_0/0.7),transparent_60%)]"
      />
      <div className={cn(CONTAINER, "relative py-20 text-center min-[900px]:py-32")}>
        <h2 id="cta-heading" className="mx-auto max-w-[18ch] text-[clamp(36px,5vw,64px)] leading-[1.05] text-balance">
          Изберете своя протокол.
        </h2>
        <p className="mx-auto mt-5 max-w-120 text-[17px]/relaxed text-bone">
          Доставка за 1–3 работни дни, безплатна над {FREE_SHIPPING_FROM}. 14 дни право на отказ.
        </p>
        <Link to={paths.catalog} className={buttonVariants({ variant: "cta", size: "cta", className: "mt-9" })}>
          Поръчайте сега
        </Link>
      </div>
    </section>
  );
}
