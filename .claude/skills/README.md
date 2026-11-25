# Skills for Easyclaims Billing

Place this whole `skills` folder at `.claude/skills/` in the project root. Claude Code loads each `<name>/SKILL.md` automatically and uses a skill when its description matches the task. You can also call one by name, for example `/phase-check`.

| Skill | When Claude Code uses it |
|-------|--------------------------|
| `phase-check` | At the end of every phase in `PLAN.md` |
| `design-review` | After the homepage, before client demos, on request |
| `stock-images` | Whenever images are needed |
| `secure-form-api` | Forms, API routes, D1 tables, security headers |
| `write-content` | Any page copy or data-file text |
| `perf-seo-audit` | Performance, accessibility and SEO checks |
| `add-data-page` | Adding services, specialties or blog posts |

To change a skill, edit its `SKILL.md`. Keep the top `name` and `description` lines (between the `---` marks), because Claude Code uses the description to decide when to apply the skill.
