import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/ContentPage";
import { pageHead } from "@/content/site";

export const Route = createFileRoute("/resources/")({
  head: () => pageHead("/resources"),
  component: Page,
});

function Page() {
  return <ContentPage url="/resources" />;
}
