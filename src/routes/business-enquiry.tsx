import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/ContentPage";
import { pageHead } from "@/content/site";

export const Route = createFileRoute("/business-enquiry")({
  head: () => pageHead("/business-enquiry"),
  component: Page,
});

function Page() {
  return <ContentPage url="/business-enquiry" />;
}
