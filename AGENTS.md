<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Page copy lives in src/content/pages.json (extracted from the client's content master); route files are thin wrappers rendering ContentPage by URL — edit copy in JSON, not in components.
- Never invent product specs, statuses, contacts or photos; missing items render as labelled "awaiting confirmation" / "approved photograph required" slots, because the client brief forbids unverified claims.
- Shared presentation stays in the site components and semantic global tokens so all content routes retain one consistent industrial layout.
- Enquiry-capable pages place the form before supporting content and use local form anchors; this avoids self-navigation and makes the enquiry journey direct.
