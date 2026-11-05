import { BenefitSection } from "~/components/home/benefit-section";
import { DoctorAuthoritySection } from "~/components/home/doctor-authority-section";
import { DoctorQuoteSection } from "~/components/home/doctor-quote-section";
import { HeroSection } from "~/components/home/hero-section";
import { ReviewsSection } from "~/components/home/reviews-section";
import { ScienceSection } from "~/components/home/science-section";
import { TrustSection } from "~/components/home/trust-section";
import { storeFile } from "~/lib/images";
import { pageTitle } from "~/lib/meta";

export function meta() {
  return [
    { title: pageTitle() },
    {
      name: "description",
      content: "Клинично формулиран протокол за възстановяване на кожата, контрол на възпаленията и дълголетие.",
    },
  ];
}

export default function Home() {
  return (
    <>
      <HeroSection />
      <DoctorAuthoritySection />
      <ScienceSection />
      <BenefitSection
        eyebrow="Имунитет и защита"
        title="Инвестиция в твоето здраве."
        description="Вашият имунитет е най-важната бариера. Deflamax активира естествените защитни сили на тялото, за да бъдете устойчиви на вируси, бактерии и инфекции."
        bullets={[
          "Подсилва имунната система срещу патогени",
          "Защитава от скрити инфекции, паразити и гъбички",
          "Подпомага естественото самовъзстановяване на тялото",
        ]}
        image={storeFile("product_longevity.png", 1200)}
        imageAlt="Deflamax Longevity Effect"
      />
      <TrustSection />
      <BenefitSection
        reverse
        eyebrow="Anti-age ефект"
        title="Свежестта, която заслужаваш."
        description="Истинската красота започва отвътре. Deflamax се бори с оксидативния стрес, за да възвърне младостта на вашата кожа и да забави хода на времето."
        bullets={[
          "Забавя стареенето и неутрализира свободните радикали",
          "Кожата възвръща своята еластичност и блясък",
          "Ускорява регенерацията на тъканите в цялото тяло",
        ]}
        image={storeFile("product_anti_aging.png", 1200)}
        imageAlt="Deflamax Anti-Aging Skin Effect"
      />
      <DoctorQuoteSection />
      <ReviewsSection />
    </>
  );
}
