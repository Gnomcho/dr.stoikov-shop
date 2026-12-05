import BurnJar, { image as burnJar } from "@assets/images/jars/burn.png?widths=120;240;360;480&optimized";
import DeflamaxJar, { image as deflamaxJar } from "@assets/images/jars/deflamax.png?widths=120;240;360;480&optimized";
import SkinJar, { image as skinJar } from "@assets/images/jars/skin.png?widths=120;240;360;480&optimized";

export interface Ingredient {
  name: string;
  amount: string;
  /** Extract, standardisation or source. */
  detail?: string;
  /** Botanical name, marked as Latin. */
  latin?: string;
  /** Share of the reference intake (Reg. 1169/2011, Annex XIII) in one daily dose. */
  reference?: string;
  /** Authorised EU health claims (Reg. 1924/2006) for this ingredient, as worded on the product page. */
  claims?: string[];
}

/**
 * DEFLAMAX per capsule, which is the daily dose, in the label's order, as published on the live product page. Both
 * vitamins are well above the 15% of the reference intake their claims need.
 */
export const DEFLAMAX_COMPOSITION: Ingredient[] = [
  { name: "Куркума", amount: "200 mg", detail: "Екстракт от корен", latin: "Curcuma longa" },
  { name: "Ехинацея", amount: "150 mg", detail: "Екстракт от надземни части 10:1", latin: "Echinacea purpurea" },
  {
    name: "Босвелия",
    amount: "120 mg",
    detail: "Екстракт от смола, ~65% босвелиеви киселини",
    latin: "Boswellia serrata",
  },
  { name: "Левзея", amount: "100 mg", detail: "Екстракт от корен 10:1", latin: "Rhaponticum carthamoides" },
  { name: "Кверцетин", amount: "100 mg", detail: "Кверцетин дихидрат, 95%" },
  { name: "Ресвератрол", amount: "50 mg", detail: "98%" },
  {
    name: "Витамин B2",
    amount: "3 mg",
    detail: "Рибофлавин",
    reference: "214%",
    claims: ["Допринася за защитата на клетките от оксидативен стрес."],
  },
  {
    name: "Астаксантин, екстракт",
    amount: "2 mg",
    detail: "Със 2% астаксантин, от микроводорасли",
    latin: "Haematococcus pluvialis",
  },
  {
    name: "Витамин А",
    amount: "800 µg",
    detail: "Ретинол ацетат",
    reference: "100%",
    claims: [
      "Допринася за нормалната функция на имунната система.",
      "Допринася за поддържането на нормалното състояние на кожата.",
    ],
  },
];

export const DEFLAMAX_OTHER_INGREDIENTS =
  "Малтодекстрин, антислепващи агенти (магнезиеви соли на мастните киселини E 470b, силициев диоксид), капсула от хипромелоза.";

/**
 * What the site says about each protocol, from the product labels and pages (intake, capsules per jar, cautions) and
 * the authorised EU health claims for its ingredients. In д-р Стойков's order of the three pillars: Тяло, Кожа,
 * Дълголетие. A pillar is a label, never a promised effect. Only DEFLAMAX publishes its amounts so far; the others point
 * to the label. The jars are cut-outs of the packshots, so all three sit on the same background at the same scale.
 */
export const PROTOCOLS = [
  {
    key: "burn",
    handle: "burn-by-dr-stoykov",
    name: "BURN",
    pillar: "Тяло",
    anchor: "tyalo",
    // Named by its ingredients: with no authorised claim to stand beside it, "metabolism and energy" would be an
    // implied health claim (Reg. 1924/2006, art. 10(3)).
    descriptor: "С берберин, зелен чай и гуарана",
    forWhom: "За активни хора, които вече следват балансиран режим на хранене и движение.",
    ingredients: "Берберин, зелен чай (50% EGCG), гуарана (20% кофеин), глицин, капсаицин",
    dose: "2 капсули дневно",
    howTo: "С вода, по време на хранене. Не на празен стомах.",
    supply: "60 капсули за 30 дни",
    // None of BURN's ingredients has an authorised claim, so it makes none.
    claim: null,
    pillarClaim: null,
    composition: null,
    otherIngredients: null,
    // The green-tea warnings are the mandatory wording of Reg. (EU) 2022/2340. The label must also state the EGCG
    // per portion, which isn't published here.
    cautions: [
      "Да не се консумира в един и същ ден с други продукти, съдържащи зелен чай.",
      "Да не се консумира дневно количество от 800 mg или повече епигалокатехин-3-галат (EGCG).",
      "Да не се консумира от бременни или кърмещи жени и деца под 18-годишна възраст.",
      "Да не се консумира на гладен стомах.",
      "Съдържа кофеин. Съобразете приема с чувствителността си към кофеин и с другите му източници през деня.",
    ],
    accent: "border-t-[#c8692c]",
    Jar: BurnJar,
    jar: burnJar,
  },
  {
    key: "skinProtocol",
    handle: "skin-protocol-dr-stoykov",
    name: "SKIN PROTOCOL",
    pillar: "Кожа",
    anchor: "kozha",
    descriptor: "Грижа за кожата отвътре",
    forWhom: "За хора над 30, които искат да допълнят грижата за кожата си отвътре.",
    ingredients: "Колагенови пептиди, хиалуронова киселина, витамин C, астаксантин, цинк",
    dose: "2 капсули дневно",
    howTo: "С вода, по време на хранене.",
    supply: "60 капсули за 30 дни",
    // Related to the name (art. 1(3)). Its eligibility rests on the vitamin C amount on the label.
    claim: "Витамин С допринася за нормалното образуване на колаген за нормалната функция на кожата.",
    pillarClaim: null,
    composition: null,
    otherIngredients: null,
    cautions: [
      "Не се препоръчва при бременност и кърмене. Ако приемате лекарства, консултирайте се с лекар.",
      // Reg. (EU) 2023/1581, as for DEFLAMAX, which also contains astaxanthin.
      "Не трябва да се консумира, ако в същия ден се консумират други добавки към храни, съдържащи астаксантинови естери, например DEFLAMAX.",
      "Не трябва да се консумира от кърмачета и деца и юноши под 14-годишна възраст.",
    ],
    accent: "border-t-[#c98f80]",
    Jar: SkinJar,
    jar: skinJar,
  },
  {
    key: "deflamax",
    handle: "deflamax-by-dr-stoykov",
    name: "DEFLAMAX",
    pillar: "Дълголетие",
    anchor: "dalgoletie",
    descriptor: "Протокол за ежедневен баланс",
    forWhom: "За възрастни, които търсят една ежедневна формула с девет активни съставки.",
    ingredients: "Куркума, ехинацея, босвелия, левзея, кверцетин, ресвератрол, витамин B2, астаксантин, витамин А",
    dose: "1 капсула дневно",
    howTo: "Сутрин, със закуска, която съдържа мазнини.",
    supply: "30 капсули за 30 дни",
    // Related to the name, as Reg. 1924/2006 art. 1(3) asks for a name that could read as a claim.
    claim: "Витамин А допринася за нормалната функция на имунната система.",
    // Beside the pillar „Дълголетие“, which on its own would be a general benefit (art. 10(3)).
    pillarClaim: "Витамин B2 допринася за защитата на клетките от оксидативен стрес.",
    composition: DEFLAMAX_COMPOSITION,
    otherIngredients: DEFLAMAX_OTHER_INGREDIENTS,
    cautions: [
      // Reg. (EU) 2017/2470 (resveratrol), correct whichever source the resveratrol turns out to have.
      "Лицата, приемащи лекарства, трябва да приемат продукта само под лекарско наблюдение, особено при лекарства за разреждане на кръвта.",
      "Консултирайте се с лекар, ако имате проблеми с жлъчката, сте бременна или кърмите.",
      "Ако ви предстои планова операция, спрете приема 7 дни преди нея.",
      // Reg. (EU) 2023/1581: the astaxanthin is from Haematococcus pluvialis, as on the label.
      "Не трябва да се консумира, ако в същия ден се консумират други добавки към храни, съдържащи астаксантинови естери, например SKIN PROTOCOL.",
      "За възрастни. Не трябва да се консумира от кърмачета и деца и юноши под 14-годишна възраст и не се препоръчва под 18 години.",
    ],
    accent: "border-t-gold",
    Jar: DeflamaxJar,
    jar: deflamaxJar,
  },
] as const;

export type Protocol = (typeof PROTOCOLS)[number];
export type ProtocolKey = Protocol["key"];

export const protocolByHandle = (handle: string) => PROTOCOLS.find((protocol) => protocol.handle === handle);
