import type { Meta, StoryObj } from "@storybook/react-vite";
import { createRoutesStub, Outlet } from "react-router";
import { expect, within } from "storybook/test";
import { CartDrawer } from "~/components/cart/cart-drawer";
import { toProtocolCards } from "~/components/home/protocols-section";
import { SiteFooter } from "~/components/layout/site-footer";
import { SiteHeader } from "~/components/layout/site-header";
import { StoreProviders } from "~/test/decorators";
import catalog from "~/test/fixtures/catalog.json";
import homeProtocols from "~/test/fixtures/home-protocols.json";
import productBurn from "~/test/fixtures/product-burn.json";
import productDeflamax from "~/test/fixtures/product-deflamax.json";
import BlogArticle, { loader as blogArticleLoader } from "./blog-article";
import BlogEditorial, { loader as blogEditorialLoader } from "./blog-editorial";
import BlogIndex, { loader as blogIndexLoader } from "./blog-index";
import CartPage from "./cart";
import Collection from "./collection";
import Home from "./home";
import Page from "./page";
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

const notFound = () => {
  throw new Response("Not Found", { status: 404 });
};

/** Real route components with loaders stubbed by fixtures captured from the Storefront API. */
const Routes = createRoutesStub([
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
          { path: "/cart", Component: CartPage },
          { path: "*", Component: () => null, loader: notFound },
        ],
      },
    ],
  },
]);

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
    await expect(await canvas.findByRole("heading", { level: 1 })).toHaveTextContent("Прецизност отвътре.");
    await expect(canvas.getByRole("link", { name: "Разгледайте протоколите" })).toHaveAttribute("href", "#protocols");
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
    await expect(canvas.getAllByRole("heading", { level: 2, name: /Dr. Stoykov/ })).toHaveLength(3);
    await expect(canvas.getAllByText("Разпродажба")).toHaveLength(2);
  },
};

export const ProductPage: Story = {
  args: { initialEntries: ["/products/burn-by-dr-stoykov"] },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findByRole("heading", { level: 1, name: /^BURN/ })).toBeVisible();
    // The merchant's description makes weight claims, so the site's own composition tab shows instead.
    await expect(canvas.getByRole("tab", { name: "Състав и прием", selected: true })).toBeVisible();
    await expect(canvas.queryByRole("tab", { name: "Подробности" })).not.toBeInTheDocument();
    await expect(canvas.getByText(/Съдържа кофеин/)).toBeVisible();
    await expect(canvas.getByText("29,99 €")).toBeVisible();
    await expect(canvas.getByRole("button", { name: "Добави в количката" })).toBeEnabled();

    // A POST to our own route, never a Shop Pay permalink.
    const buyNow = canvas.getByRole("button", { name: "Купи сега" }).closest("form");
    await expect(buyNow).toHaveAttribute("action", "/buy-now");
    await expect(buyNow).toHaveAttribute("method", "post");
  },
};

/** Deflamax has an empty description in Shopify: its tab doesn't render, and the site's composition tab opens first. */
export const ProductWithoutDescription: Story = {
  args: { initialEntries: ["/products/deflamax-by-dr-stoykov"] },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findByRole("tab", { name: "Състав и прием", selected: true })).toBeVisible();
    await expect(canvas.queryByRole("tab", { name: "Подробности" })).not.toBeInTheDocument();
    await expect(canvas.getByText(/^1 капсула дневно\./)).toBeVisible();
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
