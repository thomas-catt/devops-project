# Setup Guide

> Mock setup guide. Commands are illustrative placeholders for the planned
> AWS deployment — adapt names, regions, and IDs to your account.

## Local development

```bash
git clone https://github.com/thomas-catt/devops-project.git
cd devops-project
cp .env.example .env     # fill in local values
docker compose up --build
```

- Frontend: <http://localhost:3000>
- API: <http://localhost:4000>
- PostgreSQL: `localhost:5432`

## AWS deployment (high level)

1. **Networking** — create a VPC with public (ALB) and private (EC2, RDS) subnets.
2. **Database** — provision RDS PostgreSQL in a private subnet.
3. **Secrets** — store DB credentials in AWS Secrets Manager.
4. **Registry** — create ECR repositories: `task-tracker-api`, `task-tracker-frontend`.
5. **IAM / OIDC** — configure GitHub OIDC role so Actions can push to ECR and deploy (no static keys).
6. **Compute** — launch template + Auto Scaling Group (min 2, desired 2, max 4) behind an Application Load Balancer.
7. **Bootstrap** — `infra/user-data.sh` pulls images from ECR and starts containers on each instance.
8. **Monitoring** — import `infra/cloudwatch-dashboard.json`, create alarms, wire SNS email subscription.

## Deploy via CI/CD

Push to `main` (or merge a PR). GitHub Actions runs the 12-stage pipeline and,
on success, triggers an ASG instance refresh with smoke tests and automatic
rollback on failure.

## Manual rollback

Run the **Rollback** workflow (`.github/workflows/rollback.yml`) with the target
image tag to redeploy a previous known-good version.
