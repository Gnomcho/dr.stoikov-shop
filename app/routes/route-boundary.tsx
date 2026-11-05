import { isRouteErrorResponse, Link, Outlet } from "react-router";
import { PageHeading } from "~/components/layout/page-heading";
import { Button, buttonVariants } from "~/components/ui/button";
import { pageTitle } from "~/lib/meta";
import { paths } from "~/lib/paths";
import type { Route } from "./+types/route-boundary";

export default function RouteBoundary() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  if (isRouteErrorResponse(error) && error.status === 404) {
    return (
      <div className="px-5 py-15 text-center">
        <title>{pageTitle("Страницата не е намерена")}</title>
        <PageHeading title="Страницата не е намерена" />
        <Link to={paths.home} className={buttonVariants({ variant: "cta", size: "cta-sm" })}>
          Към началото
        </Link>
      </div>
    );
  }

  console.error(error);
  return (
    <div className="px-5 py-15 text-center">
      <title>{pageTitle("Възникна грешка")}</title>
      <PageHeading title="Възникна грешка" />
      <Button variant="cta" size="cta-sm" onClick={() => window.location.reload()}>
        Опитайте отново
      </Button>
    </div>
  );
}
