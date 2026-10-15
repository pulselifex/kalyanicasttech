import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/ContentPage";
import { pageHead } from "@/content/site";

export const Route = createFileRoute("/manufacturing/facilities-locations")({
  head: () => pageHead("/manufacturing/facilities-locations"),
  component: Page,
});

function Page() {
  return <ContentPage url="/manufacturing/facilities-locations" />;
}
