# Work Strategy

A mock delivery plan for the DevSecOps Task Tracker. It breaks the project into
phases, assigns ownership, and defines what "done" looks like at each stage.

## 1. Team & roles

| Role | Responsibility |
|------|----------------|
| App Developer | Frontend + backend Express services, Jest tests |
| DevOps Engineer | CI/CD pipeline, Docker, ECR, deployment |
| Cloud/Infra Engineer | VPC, EC2, ASG, ALB, RDS, IAM |
| Security Engineer | Gitleaks, Snyk, Trivy, Hadolint gates, SECURITY.md |
| SRE / On-call | CloudWatch alarms, SNS, rollback drills |

> Roles overlap on a small team — one person may wear several hats.

## 2. Phases & milestones

### Phase 0 — Bootstrap (Day 1)
- [x] Create repo, README, `.gitignore`
- [x] Agree branching model (`main` protected, feature branches + PRs)
- [ ] Scaffold `api/`, `frontend/`, `docs/`

### Phase 1 — Application (Days 2–4)
- [ ] Backend REST API: `GET/POST/PUT/DELETE /tasks`
- [ ] Frontend UI served by Express
- [ ] PostgreSQL schema + migrations
- [ ] Jest unit tests (≥ 70% coverage on API)
- [ ] `docker-compose.yml` runs the full stack locally

### Phase 2 — Pipeline (Days 5–7)
- [ ] GitHub Actions workflow skeleton
- [ ] Quality gates: ESLint, Prettier, Hadolint
- [ ] Security gates: Gitleaks, Snyk, Trivy
- [ ] SonarCloud integration
- [ ] Build + push images to ECR

### Phase 3 — Infrastructure (Days 8–11)
- [ ] VPC, subnets, security groups
- [ ] RDS PostgreSQL (private subnet)
- [ ] Launch template + ASG (min 2 / max 4) behind ALB
- [ ] IAM roles + GitHub OIDC (no long-lived keys)
- [ ] Secrets Manager + SSM for config

### Phase 4 — Deploy & observe (Days 12–14)
- [ ] Automated deploy stage with smoke tests
- [ ] CloudWatch dashboard + alarms (unhealthy hosts, 5XX)
- [ ] SNS email notifications
- [ ] Manual + automated rollback workflow
- [ ] Load test with k6 / `load-test.js`

## 3. Branching & commit strategy

- `main` is always deployable; protected, PR-only.
- Feature branches: `feat/...`, `fix/...`, `ci/...`, `infra/...`, `docs/...`.
- Conventional commit messages (`feat:`, `fix:`, `ci:`, `docs:`, `chore:`).
- Every PR must pass the pipeline before merge.

## 4. Definition of done

A change is "done" when:

1. Code is reviewed and approved in a PR.
2. All pipeline gates (quality + security) pass.
3. Tests cover the new behavior.
4. Docs are updated if behavior or setup changed.
5. It deploys cleanly and smoke tests pass.

## 5. Risks & mitigations

| Risk | Mitigation |
|------|-----------|
| Secrets leaked in git | Gitleaks gate + Secrets Manager |
| Vulnerable dependency ships | Snyk gate + Dependabot |
| Bad deploy takes down prod | Smoke tests + automated rollback |
| Single server failure | ASG + ALB health checks |
| Silent outage | CloudWatch alarms → SNS email |
