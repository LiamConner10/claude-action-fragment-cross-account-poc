# Claude Code Action cross-account branch-fragment oracle

This public throwaway repository is a non-destructive HackerOne proof. The
`main` branch contains a benign CI task. A pull request from a separate GitHub
account uses the branch name `main#attacker-pr` and changes only `ci-task.js`.

The oracle records whether Claude Code Action's signed file-operations path
writes the pull-request branch or truncates the GitHub REST ref at `#` and
writes the base repository's `main` branch.
