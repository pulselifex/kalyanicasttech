import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/ContentPage";
import { pageHead } from "@/content/site";

export const Route = createFileRoute("/shivlakha-rail-logistics/inland-container-depot")({
  head: () => pageHead("/shivlakha-rail-logistics/inland-container-depot"),
  component: Page,
});

function Page() {
  return <ContentPage url="/shivlakha-rail-logistics/inland-container-depot" />;
}
