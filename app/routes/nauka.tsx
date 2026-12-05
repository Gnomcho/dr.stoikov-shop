import { cn } from "cn";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { SCIENCE_PUBLISHED } from "~/lib/launch";
import { CONTAINER } from "~/lib/layout";
import { pageTitle } from "~/lib/meta";
import { SHARED_SOCIAL_META } from "~/lib/organization";
import { paths } from "~/lib/paths";
import type { Route } from "./+types/nauka";

const TITLE = "Правилата на външния вид";
const DESCRIPTION =
  "Слънцезащита, тютюнев дим, сън и силови тренировки: какво показват изследванията за външния вид, при кого и с какви ограничения.";

interface Rule {
  title: string;
  finding: string;
  population: string;
  limits: string;
  sources: { citation: string; doi: string }[];
}

/**
 * Habits, not products: no product, price or cart belongs on this page. Each rule says what was found, in whom and with
 * what limits, from its source's abstract (checked on PubMed). A draft until д-р Стойков reviews it; his studies join
 * it as further rules.
 */
const RULES: Rule[] = [
  {
    title: "Слънцезащита всеки ден",
    finding:
      "В рандомизирано проучване хората, които са нанасяли слънцезащитен крем всеки ден, не са показали измеримо увеличение на стареенето на кожата за 4,5 години. В сравнение с групата, която го е ползвала по свое усмотрение, стареенето е с 24 % по-малко. В същото проучване добавка с бета-каротин не е повлияла стареенето на кожата като цяло.",
    population: "903 възрастни под 55 години в Австралия, на място със силно слънце.",
    limits:
      "Част от данните липсват, а проучването е имало ограничена възможност да открие умерени ефекти. При по-слабо слънце ефектът може да е различен.",
    sources: [
      {
        citation:
          "Hughes MC, Williams GM, Baker P, Green AC. Sunscreen and prevention of skin aging: a randomized trial. Ann Intern Med. 2013;158(11):781–790.",
        doi: "10.7326/0003-4819-158-11-201306040-00002",
      },
    ],
  },
  {
    title: "Без тютюнев дим",
    finding:
      "При еднояйчни близнаци този, който пуши или е пушил поне 5 години повече, има по-изразени торбички под очите, назолабиални гънки, бръчки около устните и увиснали контури на долната челюст. Промените засягат главно средната и долната част на лицето.",
    population:
      "79 двойки еднояйчни близнаци, оценени по стандартизирани снимки от трима оценители, които не знаят кой пуши.",
    limits:
      "Наблюдателно проучване: показва връзка, но не изключва други разлики в начина на живот. Бръчките по челото и около очите не са се различавали.",
    sources: [
      {
        citation:
          "Okada HC, Alleyne B, Varghai K, Kinder K, Guyuron B. Facial changes caused by smoking: a comparison between smoking and nonsmoking identical twins. Plast Reconstr Surg. 2013;132(5):1085–1092.",
        doi: "10.1097/PRS.0b013e3182a4c20a",
      },
    ],
  },
  {
    title: "Достатъчно сън",
    finding:
      "След безсънна нощ хората изглеждат на околните по-уморени, по-малко здрави и по-малко привлекателни: с по-отпуснати клепачи, по-подпухнали очи, по-тъмни кръгове под очите, по-бледа кожа и повече фини линии.",
    population:
      "Две експериментални проучвания в Стокхолм: 23 и 10 млади здрави възрастни, снимани след нормален сън и след 31 часа без сън. Снимките са оценени от 65 и 40 души.",
    limits: "Изследван е краткият ефект на една безсънна нощ при млади хора, а не дългото недоспиване и стареенето.",
    sources: [
      {
        citation:
          "Axelsson J, Sundelin T, Ingre M, Van Someren EJ, Olsson A, Lekander M. Beauty sleep: experimental study on the perceived health and attractiveness of sleep deprived people. BMJ. 2010;341:c6614.",
        doi: "10.1136/bmj.c6614",
      },
      {
        citation:
          "Sundelin T, Lekander M, Kecklund G, Van Someren EJ, Olsson A, Axelsson J. Cues of fatigue: effects of sleep deprivation on facial appearance. Sleep. 2013;36(9):1355–1360.",
        doi: "10.5665/sleep.2964",
      },
    ],
  },
  {
    title: "Силови тренировки и достатъчно белтък",
    finding:
      "Силовите тренировки изграждат мускулна маса и сила. Когато се съчетаят с повече белтък, прирастът е малко по-голям: средно с 0,3 кг повече маса без мазнини. Над около 1,6 г белтък на килограм телесно тегло дневно допълнителна полза не е открита.",
    population: "Обобщение на 49 рандомизирани проучвания с 1863 здрави възрастни, тренирали поне 6 седмици.",
    limits: "Ефектът на белтъка е малък и намалява с възрастта. Основното е самата тренировка.",
    sources: [
      {
        citation:
          "Morton RW, Murphy KT, McKellar SR, et al. A systematic review, meta-analysis and meta-regression of the effect of protein supplementation on resistance training-induced gains in muscle mass and strength in healthy adults. Br J Sports Med. 2018;52(6):376–384.",
        doi: "10.1136/bjsports-2017-097608",
      },
    ],
  },
];

export function loader({ request }: Route.LoaderArgs) {
  return { origin: new URL(request.url).origin };
}

export function meta({ data }: Route.MetaArgs) {
  return [
    { title: pageTitle(TITLE) },
    { name: "description", content: DESCRIPTION },
    { tagName: "link", rel: "canonical", href: `${data?.origin ?? ""}${paths.nauka}` },
    // Unlisted and not indexed while it's a draft.
    ...(SCIENCE_PUBLISHED ? [] : [{ name: "robots", content: "noindex" }]),
    { property: "og:title", content: TITLE },
    { property: "og:description", content: DESCRIPTION },
    ...SHARED_SOCIAL_META,
  ];
}

export default function Nauka() {
  return (
    <div className="bg-background text-foreground">
      <header className={cn(CONTAINER, "pt-12 pb-10 min-[900px]:pt-20 min-[900px]:pb-14")}>
        {!SCIENCE_PUBLISHED && (
          <p className="mb-8 inline-block border border-gold px-3 py-1.5 text-sm">
            Чернова, предстои медицинска проверка от д-р Мартин Стойков.
          </p>
        )}
        <h1 className="max-w-200 text-[clamp(38px,5vw,64px)] leading-[1.02] tracking-[-0.01em] text-balance">
          {TITLE}
        </h1>
        <p className="mt-5 max-w-170 text-[17px]/relaxed text-muted-foreground">
          Част от промените, които личат с годините, зависят от ежедневни навици. Тук са навиците с най-ясни
          доказателства: какво е изследвано, при кого и какви са ограниченията.
        </p>
      </header>

      <div className={CONTAINER}>
        <ol className="max-w-200 border-t">
          {RULES.map(({ title, finding, population, limits, sources }, index) => (
            <li
              key={title}
              className="grid gap-x-8 gap-y-4 border-b py-10 min-[900px]:grid-cols-[5rem_minmax(0,1fr)] min-[900px]:py-14"
            >
              <span aria-hidden className="font-serif text-[40px] leading-none text-muted-foreground tabular-nums">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h2 className="text-[clamp(30px,3.4vw,44px)] leading-[1.05]">{title}</h2>
                <p className="mt-5 text-[17px]/relaxed">{finding}</p>
                <dl className="mt-6 grid gap-4 text-[15px]/relaxed sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-x-6">
                  <dt className="font-medium">При кого</dt>
                  <dd className="-mt-3 text-muted-foreground sm:mt-0">{population}</dd>
                  <dt className="font-medium">Ограничения</dt>
                  <dd className="-mt-3 text-muted-foreground sm:mt-0">{limits}</dd>
                  <dt className="font-medium">{sources.length > 1 ? "Източници" : "Източник"}</dt>
                  <dd className="-mt-3 flex flex-col gap-2 text-muted-foreground sm:mt-0">
                    {sources.map(({ citation, doi }) => (
                      <a
                        key={doi}
                        href={`https://doi.org/${doi}`}
                        target="_blank"
                        rel="noopener"
                        className="underline underline-offset-2 hover:text-foreground"
                      >
                        {citation}
                      </a>
                    ))}
                  </dd>
                </dl>
              </div>
            </li>
          ))}
        </ol>

        <div className="max-w-200 py-12 min-[900px]:py-16">
          <p className="text-[15px]/relaxed text-muted-foreground">
            Правилата ще се допълват с проучванията, които подбира д-р Мартин Стойков. Информацията е с образователна
            цел и не замества съвет от лекар.
          </p>
          <Link
            to={paths.editorial}
            className="mt-5 inline-flex min-h-11 items-center gap-2 text-[15px] font-medium underline-offset-4 hover:underline"
          >
            Как подбираме източниците
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
