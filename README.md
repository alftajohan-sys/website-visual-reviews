# Website Visual Reviews

Public visual-review screenshot archive and comparison galleries for website design iterations across projects.

- **Public Gallery (GitHub Pages):** https://alftajohan-sys.github.io/website-visual-reviews/
- **Folkets Hus Edsbyn — Stage 4.5 Gallery:** https://alftajohan-sys.github.io/website-visual-reviews/projects/folkets-hus/stage-4-5/
- **Permanent Publishing Instructions:** See [PUBLISHING_WORKFLOW.md](./PUBLISHING_WORKFLOW.md)

## Repository Structure

```text
website-visual-reviews/
  index.html                  # Main multi-project gallery hub
  README.md                   # Repository overview
  PUBLISHING_WORKFLOW.md      # Reusable SOP for publishing future design stages
  assets/                     # Shared gallery CSS & lightbox/filter JS
  projects/
    folkets-hus/
      index.html              # Project stage index
      stage-3c/               # Reserved historical baseline folder
      stage-4-5/              # Published Stage 4.5 screenshots + gallery + README
    ip-gymmet/                # Reserved for future visual stages
    halsinge-digital/         # Reserved for future visual stages
    cherry-kitchen/           # Reserved for future visual stages
```

## Rules & Boundaries

- **Screenshots & galleries only:** Never commit client website source code, private documentation, customer information, credentials, API keys, or environment files.
- **Append-only stage history:** Never overwrite or delete earlier design stages when adding a new stage.
- **Original image fidelity:** Keep original PNG dimensions and quality untouched.
