import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/ContentPage";
import { pageHead } from "@/content/site";

export const Route = createFileRoute("/company/")({
  head: () => pageHead("/company"),
  component: Page,
});

function Page() {
  return <ContentPage url="/company" />;
}
