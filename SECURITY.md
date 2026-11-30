# Security Policy

## Supported

This is an academic / demonstration project. The `main` branch receives security fixes.

## Reporting a vulnerability

Please open a private security advisory or contact the maintainers directly
rather than filing a public issue for anything exploitable.

## Automated security gates

Every change runs through the DevSecOps pipeline before it can reach production:

| Control | Tool | Scope |
|---------|------|-------|
| Secret scanning | Gitleaks | Source & git history |
| Dependency scanning | Snyk + Dependabot | npm dependencies |
| Container scanning | Trivy | Built Docker images |
| Dockerfile linting | Hadolint | Dockerfile best practices |
| Static analysis | SonarCloud | Bugs & security hotspots |

## Secrets handling

- No secrets in source control (enforced by Gitleaks).
- Runtime secrets stored in **AWS Secrets Manager**.
- CI authenticates to AWS via **GitHub OIDC** — no long-lived access keys.
