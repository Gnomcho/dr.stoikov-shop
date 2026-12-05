import type { Meta, StoryObj } from "@storybook/react-vite";
import { createRoutesStub, Outlet, RouterContextProvider } from "react-router";
import { expect, within } from "storybook/test";
import { CartDrawer } from "~/components/cart/cart-drawer";
import { toProtocolCards } from "~/components/home/protocols-section";
import { SiteFooter } from "~/components/layout/site-footer";
import { SiteHeader } from "~/components/layout/site-header";
import { storefrontClientContext } from "~/lib/storefront";
import { StoreProviders } from "~/test/decorators";
import catalog from "~/test/fixtures/catalog.json";
import homeProtocols from "~/test/fixtures/home-protocols.json";
import productBurn from "~/test/fixtures/product-burn.json";
import productDeflamax from "~/test/fixtures/product-deflamax.json";
import shopifyArticle from "~/test/fixtures/shopify-article.json";
import BlogArticle, { loader as blogArticleLoader } from "./blog-article";
import BlogEditorial, { loader as blogEditorialLoader } from "./blog-editorial";
import BlogIndex, { loader as blogIndexLoader } from "./blog-index";
import CartPage from "./cart";
import Collection from "./collection";
import Home from "./home";
import Nauka, { loader as naukaLoader } from "./nauka";
import Page from "./page";
import Pregled, { loader as pregledLoader } from "./pregled";
import Product from "./product";
import RouteBoundary, { ErrorBoundary } from "./route-boundary";

function StoryLayout() {
  return (
    <StoreProviders>
      <SiteHeader />
      <main id="main-content">
        <Outlet />
      </main>
      <SiteFooter />
      <CartDrawer />
    </StoreProviders>
  );
}

/** The Storefront API as the blog's loaders see it: one article published in the Shopify admin. */
const context = new RouterContextProvider();
context.set(storefrontClientContext, {
  graphql: async (_query: unknown, options?: { variables?: { handle?: string } }) => {
    const handle = options?.variables?.handle;
    const blog =
      handle === undefined
        ? { articles: { nodes: [shopifyArticle] } }
        : { articleByHandle: handle === shopifyArticle.handle ? shopifyArticle : null };
    return { data: { blog } };
  },
} as never);

const notFound = () => {
  throw new Response("Not Found", { status: 404 });
};

/** Real route components with loaders stubbed by fixtures captured from the Storefront API. */
const Routes = createRoutesStub(
  [
    {
      Component: StoryLayout,
      children: [
        {
          Component: RouteBoundary,
          ErrorBoundary: ErrorBoundary as never,
          children: [
            {
              path: "/",
              Component: Home as never,
              loader: () => ({
                protocols: toProtocolCards(homeProtocols),
                articles: [],
                origin: "https://drstoykov.net",
              }),
            },
            {
              path: "/collections/all",
              Component: Collection as never,
              loader: () => ({ title: "Продукти", products: catalog }),
            },
            {
              path: "/products/burn-by-dr-stoykov",
              Component: Product as never,
              loader: () => ({ product: productBurn, articles: [] }),
            },
            {
              path: "/products/deflamax-by-dr-stoykov",
              Component: Product as never,
              loader: () => ({ product: productDeflamax, articles: [] }),
            },
            // The blog is written in the repo, so its stories render the real articles through the real loaders.
            { path: "/blog", Component: BlogIndex as never, loader: blogIndexLoader as never },
            { path: "/blog/kak-pishem", Component: BlogEditorial as never, loader: blogEditorialLoader as never },
            { path: "/blog/:slug", Component: BlogArticle as never, loader: blogArticleLoader as never },
            {
              path: "/pages/formula",
              Component: Page as never,
              loader: () => ({ page: { title: "Наука зад формулата", body: "", seo: null } }),
            },
            {
              path: "/pages/terms",
              Component: Page as never,
              loader: () => ({
                page: { title: "Общи условия", body: "<h1>Общи условия</h1><p>Текст</p>", seo: null },
              }),
            },
            { path: "/pregled", Component: Pregled as never, loader: pregledLoader as never },
            { path: "/nauka", Component: Nauka as never, loader: naukaLoader as never },
            { path: "/cart", Component: CartPage },
            { path: "*", Component: () => null, loader: notFound },
          ],
        },
      ],
    },
  ],
  context,
);

const meta = {
  title: "Pages",
  component: Routes,
} satisfies Meta<typeof Routes>;

export default meta;
type Story = StoryObj<typeof meta>;

export const HomePage: Story = {
  args: { initialEntries: ["/"] },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findByRole("heading", { level: 1 })).toHaveTextContent(
      "Външен вид, който не изчезва с времето.",
    );
    await expect(canvas.getByRole("link", { name: "Разгледайте продуктите" })).toHaveAttribute("href", "#protocols");
    // The slogan is a general promise, so an authorised claim stands right under it.
    await expect(
      canvas.getByText("Витамин А в DEFLAMAX допринася за поддържането на нормалното състояние на кожата."),
    ).toBeVisible();
    await expect(canvas.getAllByRole("link", { name: "Запазете час за преглед" })[0]).toHaveAttribute(
      "href",
      "/pregled",
    );
    // The protocol card and the composition section both link to it.
    for (const link of canvas.getAllByRole("link", { name: "Вижте DEFLAMAX" })) {
      await expect(link).toHaveAttribute("href", "/products/deflamax-by-dr-stoykov");
    }
    await expect(canvas.getByRole("heading", { name: "Д-р Мартин Стойков" })).toBeVisible();
    await expect(canvas.getByRole("heading", { name: "Често задавани въпроси" })).toBeVisible();
  },
};

export const CatalogPage: Story = {
  args: { initialEntries: ["/collections/all"] },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findByRole("heading", { level: 1, name: "Продукти" })).toBeVisible();
    // The protocols get the home page's cards, under д-р Стойков's pillars and in his order.
    const main = within(canvas.getByRole("main"));
    await expect(main.getAllByRole("heading", { level: 2 }).map((heading) => heading.textContent)).toEqual([
      "Тяло",
      "Кожа",
      "Дълголетие",
    ]);
    await expect(main.getByRole("link", { name: "Кожа" })).toHaveAttribute("href", "#kozha");
    await expect(canvasElement.querySelector("#kozha")).not.toBeNull();
    await expect(canvas.getByRole("button", { name: "Добавете BURN в количката" })).toBeEnabled();
  },
};

export const ProductPage: Story = {
  args: { initialEntries: ["/products/burn-by-dr-stoykov"] },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // A protocol's own page: its name, not the Shopify title, and no merchant description (it makes weight claims).
    await expect(await canvas.findByRole("heading", { level: 1, name: "BURN" })).toBeVisible();
    await expect(canvas.queryByRole("tab", { name: "Подробности" })).not.toBeInTheDocument();
    await expect(canvas.getByRole("heading", { level: 2, name: "Предупреждения" })).toBeVisible();
    await expect(canvas.getByText(/Съдържа кофеин/)).toBeVisible();
    await expect(canvas.getByText("29,99 €")).toBeVisible();
    await expect(canvas.getByRole("button", { name: "Добавете в количката" })).toBeEnabled();

    // A POST to our own route, never a Shop Pay permalink.
    const buyNow = canvas.getByRole("button", { name: "Купете сега" }).closest("form");
    await expect(buyNow).toHaveAttribute("action", "/buy-now");
    await expect(buyNow).toHaveAttribute("method", "post");
  },
};

/** DEFLAMAX publishes its amounts, so its page carries the dose ledger. */
export const ProductWithComposition: Story = {
  args: { initialEntries: ["/products/deflamax-by-dr-stoykov"] },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      await canvas.findByRole("heading", { level: 2, name: "Отворената формула на DEFLAMAX" }),
    ).toBeVisible();
    await expect(canvas.getByText(/^1 капсула дневно\./)).toBeVisible();
    await expect(canvas.getByText("800")).toBeVisible();
  },
};

export const BlogPage: Story = {
  args: { initialEntries: ["/blog"] },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      await canvas.findByRole("heading", { level: 1, name: "Блог за хранителни добавки и съставки" }),
    ).toBeVisible();
    await expect(canvas.getByRole("heading", { level: 2, name: "Кожа отвътре" })).toBeVisible();
    await expect(canvas.getAllByRole("article").length).toBeGreaterThan(0);
    // Articles published in the Shopify admin come first.
    const shelves = canvas.getAllByRole("heading", { level: 2 }).map((heading) => heading.textContent);
    await expect(shelves[0]).toBe("Най-новото");
    await expect(canvas.getAllByRole("link", { name: shopifyArticle.title })[0]).toHaveAttribute(
      "href",
      "/blog/kak-da-chetete-etiketa",
    );
  },
};

/** An article published in the Shopify admin: cleaned body, a video that loads nothing until it's played. */
export const ShopifyBlogArticle: Story = {
  args: { initialEntries: ["/blog/kak-da-chetete-etiketa"] },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findByRole("heading", { level: 1, name: shopifyArticle.title })).toBeVisible();
    // The body's H1 became an H2, and its inline style and script are gone.
    await expect(canvas.getByRole("heading", { level: 2, name: "Количеството в дневната доза" })).toBeVisible();
    await expect(canvasElement.querySelector(".article-body [style], .article-body script")).toBeNull();
    await expect(canvas.getByRole("button", { name: `Пуснете видеото: ${shopifyArticle.title}` })).toBeVisible();
    await expect(canvasElement.querySelector("iframe")).toBeNull();
    await expect(canvas.getByRole("heading", { level: 2, name: "Прочетете още" })).toBeVisible();
  },
};

export const BlogArticlePage: Story = {
  args: { initialEntries: ["/blog/kolagen-za-kozha"] },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findByRole("heading", { level: 1, name: /^Колаген за кожа/ })).toBeVisible();
    await expect(canvas.getByRole("navigation", { name: "Съдържание" })).toBeVisible();
    await expect(canvas.getByRole("heading", { level: 2, name: "Източници" })).toBeVisible();
    await expect(canvas.getByRole("link", { name: "Вижте SKIN PROTOCOL" })).toHaveAttribute(
      "href",
      "/products/skin-protocol-dr-stoykov",
    );
  },
};

/** BURN has no authorised claim, so the berberine article never sends readers to it. */
export const BlogArticleWithoutProduct: Story = {
  args: { initialEntries: ["/blog/berberin-za-otslabvane"] },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findByRole("heading", { level: 1, name: /^Берберин/ })).toBeVisible();
    await expect(canvas.queryByRole("link", { name: "Вижте BURN" })).not.toBeInTheDocument();
    await expect(canvas.queryByRole("complementary", { name: /BURN/ })).not.toBeInTheDocument();
  },
};

export const BlogEditorialPage: Story = {
  args: { initialEntries: ["/blog/kak-pishem"] },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findByRole("heading", { level: 1, name: "Как пишем статиите" })).toBeVisible();
    await expect(canvas.getByText(/с помощта на инструменти с изкуствен интелект/)).toBeVisible();
  },
};

export const PageWithoutContent: Story = {
  args: { initialEntries: ["/pages/formula"] },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findByRole("heading", { level: 1, name: "Наука зад формулата" })).toBeVisible();
    await expect(canvas.getByText("Съдържанието на тази страница предстои.")).toBeVisible();
  },
};

/** The merchant's HTML brings its own title, so the page must not add a second one. */
export const PageWithOwnHeading: Story = {
  args: { initialEntries: ["/pages/terms"] },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findByText("Текст")).toBeVisible();
    await expect(canvas.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  },
};

export const EmptyCartPage: Story = {
  args: { initialEntries: ["/cart"] },
  play: async ({ canvasElement }) => {
    await expect(await within(canvasElement).findByText("Количката е празна.")).toBeVisible();
  },
};

/** 404s stay inside the header and footer. */
export const NotFound: Story = {
  args: { initialEntries: ["/does-not-exist"] },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findByRole("heading", { name: "Страницата не е намерена" })).toBeVisible();
    await expect(canvas.getByRole("banner")).toBeVisible();
    await expect(canvas.getByRole("contentinfo")).toBeVisible();
  },
};

/** Booking only through the platforms, and nothing that ties an examination to the shop. */
export const PregledPage: Story = {
  args: { initialEntries: ["/pregled"] },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      await canvas.findByRole("heading", { level: 1, name: "Преглед при д-р Мартин Стойков" }),
    ).toBeVisible();
    const superdoc = canvas.getByRole("link", { name: /Запазете час в Superdoc/ });
    await expect(superdoc).toHaveAttribute("href", "https://superdoc.bg/lekar/martin-stoykov");
    await expect(superdoc).toHaveAttribute("target", "_blank");
    await expect(canvas.getByRole("link", { name: /Запазете онлайн консултация/ })).toBeVisible();
    await expect(canvas.getByText("Прегледът не е свързан с покупка на продукти от магазина.")).toBeVisible();
  },
};

/** A draft until д-р Стойков reviews it: marked as one, with each rule's population, limits and source. */
export const NaukaPage: Story = {
  args: { initialEntries: ["/nauka"] },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findByRole("heading", { level: 1, name: "Правилата на външния вид" })).toBeVisible();
    await expect(canvas.getByText(/Чернова, предстои медицинска проверка/)).toBeVisible();
    const main = within(canvas.getByRole("main"));
    await expect(main.getAllByRole("heading", { level: 2 }).map((heading) => heading.textContent)).toEqual([
      "Слънцезащита всеки ден",
      "Без тютюнев дим",
      "Достатъчно сън",
      "Силови тренировки и достатъчно белтък",
    ]);
    await expect(main.getAllByText("Ограничения")).toHaveLength(4);
    await expect(main.queryByRole("button", { name: /в количката/ })).not.toBeInTheDocument();
  },
};
