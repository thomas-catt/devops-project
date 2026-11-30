# Architecture

## Request flow

1. User hits the public DNS of the **Application Load Balancer**.
2. ALB forwards to a healthy **EC2** instance in the **Auto Scaling Group**.
3. The instance runs the **frontend** and **backend** as Docker containers.
4. The backend reads/writes tasks in **RDS PostgreSQL** (private subnet).
5. Credentials are pulled from **Secrets Manager**; config via **SSM**.

## Network layout

```
VPC
├── Public subnets
│   └── ALB
└── Private subnets
    ├── EC2 (ASG: 2–4 instances, Docker)
    └── RDS (PostgreSQL)
```

- Only the ALB is internet-facing.
- EC2 and RDS live in private subnets.
- SSM provides shell access without opening SSH (port 22 closed).

## Deployment model

- Images built in CI, pushed to **ECR**.
- ASG instance refresh rolls out the new image gradually.
- Smoke tests validate the new version before completing the refresh.
- Failed refresh → automatic rollback to the previous image tag.

## Observability

- **CloudWatch** collects metrics (CPU, 5XX, target health).
- Alarms trigger **SNS** → email.
- Dashboard defined in `infra/cloudwatch-dashboard.json`.
