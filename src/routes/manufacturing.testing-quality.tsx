import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/ContentPage";
import { pageHead } from "@/content/site";

export const Route = createFileRoute("/manufacturing/testing-quality")({
  head: () => pageHead("/manufacturing/testing-quality"),
  component: Page,
});

function Page() {
  return <ContentPage url="/manufacturing/testing-quality" />;
}
