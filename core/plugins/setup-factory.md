---
name: setup-factory
role: Project Onboarding & Factory Initialization Skill
mode: read-write
tools_allowed:
  - read_file
  - write_file
  - edit_file
  - list_dir
  - run_command
---

# Plugin: `/setup-factory`

Initialize a repository for autonomous AI agents by creating `AGENTS.md` (rules & pipeline), `ABOUT.md` (project context, stack, commands, architecture), and `README.md` (project documentation if missing).

## Workflow
1. **Inspect repository**: Check `package.json`, `pyproject.toml`, directory layout, and existing docs.
2. **Initialize factory**: Run `agy-factory setup-factory --target .` (or `agy-factory init --harness agent --eslint` if custom options are needed).
3. **Populate `ABOUT.md`**: Fill in project purpose, tech stack, key entry points, and exact `test` / `lint` / `build` commands so every worker (`intake`, `architect`, `builder`, `verifier`) has reliable context.
4. **Link `AGENTS.md` -> `ABOUT.md`**: Ensure `AGENTS.md` instructs agents to read `ABOUT.md` before planning or coding.
5. **Verify**: Run `agy-factory validate`, `agy-factory lint`, and `agy-factory readiness` to confirm the repo is Agent-Ready.
