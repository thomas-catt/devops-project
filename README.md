# DevSecOps Task Tracker

A cloud-hosted **Task Management** application wrapped in an automated **DevSecOps CI/CD pipeline** and **AWS** infrastructure.

> **TL;DR** — We don't just build a website. We build the infrastructure and automation required to run it reliably, securely, and at scale in the cloud.

---

## Table of Contents

1. [What is this project?](#1-what-is-this-project)
2. [Architecture at a glance](#2-architecture-at-a-glance)
3. [The three building blocks](#3-the-three-building-blocks)
4. [The CI/CD pipeline](#4-the-cicd-pipeline)
5. [High availability & auto scaling](#5-high-availability--auto-scaling)
6. [Monitoring & recovery](#6-monitoring--recovery)
7. [Technology stack](#7-technology-stack)
8. [Project structure](#8-project-structure)
9. [Getting started](#9-getting-started)
10. [Documentation](#10-documentation)

---

## 1. What is this project?

Building a website locally is easy. Running it for **thousands of users** — without downtime, without manual deploys, and without shipping bugs or secrets to production — is the hard part.

This project solves that. We built a **Task Tracker** app and the automated system around it that handles **testing, security scanning, deployment, scaling, monitoring, and recovery**.

---

## 2. Architecture at a glance

```
          Developer push / PR
                 │
                 ▼
        ┌─────────────────────┐
        │   GitHub Actions     │   12-stage DevSecOps pipeline
        │  (lint→test→scan→   │
        │   build→push→deploy) │
        └──────────┬──────────┘
                   │ Docker images
                   ▼
              ┌─────────┐
              │   ECR   │  image registry
              └────┬────┘
                   ▼
   Internet ─▶ ┌───────┐ ─▶ ┌──────────────┐ ─▶ ┌──────┐
               │  ALB  │     │  ASG (2–4 EC2)│     │ RDS  │
               └───────┘     │  Docker apps  │     │ (PG) │
                             └──────┬────────┘     └──────┘
                                    ▼
                        CloudWatch ─▶ SNS (email alerts)
```

---

## 3. The three building blocks

### A. The Application

| Layer | Tech | Role |
|-------|------|------|
| Frontend | Node.js / Express | Serves the Task Tracker UI |
| Backend | Node.js / Express REST API | Application logic & task management |
| Database | PostgreSQL | Persists tasks and app data |

When a user creates a task, the frontend calls the backend API, which stores it in PostgreSQL.

### B. The Infrastructure (AWS)

| Service | Purpose |
|---------|---------|
| **EC2** | Virtual machines that run the app |
| **RDS** | Managed PostgreSQL database |
| **ECR** | Stores Docker application images |
| **ALB** | Distributes traffic across healthy servers |
| **ASG** | Replaces failed servers and scales capacity |
| **VPC** | Isolated virtual network |
| **IAM** | Access control & permissions |
| **Secrets Manager** | Secure storage of credentials |
| **SSM** | Remote server management without SSH |
| **CloudWatch** | Infrastructure & application monitoring |
| **SNS** | Email notifications on alarms |

### C. The DevSecOps Pipeline

The automation that connects **source code → cloud**. Every push / merge to `main` runs automated checks and deployment. See [section 4](#4-the-cicd-pipeline).

---

## 4. The CI/CD pipeline

Think of it as an **automated inspection-and-delivery factory**. Code enters, passes quality + security gates, gets packaged into Docker images, and is deployed to AWS. Problematic code is caught **before** production.

| # | Stage | Tool | What happens |
|---|-------|------|--------------|
| 1 | Commit Check | GitHub Actions | Validates commit & branch |
| 2 | Secret Detection | Gitleaks | Flags exposed credentials / API keys |
| 3 | Code Linting | ESLint | JavaScript quality issues |
| 4 | Formatting | Prettier | Consistent formatting |
| 5 | Dockerfile Analysis | Hadolint | Dockerfile best practices |
| 6 | Automated Testing | Jest | Runs app tests |
| 7 | Code Quality | SonarCloud | Bugs, code smells, maintainability |
| 8 | Dependency Security | Snyk | Known vulnerabilities in deps |
| 9 | Container Build | Docker | Builds frontend & backend images |
| 10 | Image Security | Trivy | Scans images for vulnerabilities |
| 11 | Image Publishing | Amazon ECR | Uploads approved images |
| 12 | Deployment | Amazon ASG | Deploys, smoke-tests, auto-rollback |

If a required check fails, the pipeline **stops** instead of shipping a broken release.

---

## 5. High availability & auto scaling

Multiple EC2 instances sit behind an ALB. If one fails, the ALB keeps routing to healthy instances while the ASG launches a replacement.

| Setting | Value |
|---------|-------|
| Minimum instances | 2 |
| Desired instances | 2 |
| Maximum instances | 4 |
| Scaling policy | Target tracking on average CPU |

---

## 6. Monitoring & recovery

CloudWatch monitors infrastructure metrics and app health. Alarms detect:

- Unhealthy application targets
- Elevated server-side errors (HTTP 5XX)

SNS forwards alarms to **email**. A **manual rollback workflow** plus **automated rollback** during deployment restore a known-good version when a release fails.

---

## 7. Technology stack

| Category | Technologies |
|----------|--------------|
| Frontend | Node.js, Express.js |
| Backend | Node.js, Express.js |
| Database | PostgreSQL |
| Testing | Jest, k6 |
| Code Quality | ESLint, Prettier, SonarCloud |
| Security | Gitleaks, Snyk, Trivy, Hadolint |
| Containerization | Docker, Docker Compose |
| CI/CD | GitHub Actions |
| Cloud | AWS |
| Infrastructure | EC2, ECR, RDS, ALB, ASG, VPC |
| Monitoring | CloudWatch, SNS |
| Access | IAM, GitHub OIDC, SSM |

---

## 8. Project structure

```
devops-project/
├── api/                      # Backend REST API
├── frontend/                 # Frontend application
├── scripts/                  # Testing & deployment scripts
│   ├── smoke-test.sh
│   ├── build-and-test.sh
│   └── load-test.js
├── infra/                    # AWS infrastructure config
│   ├── iam/
│   ├── user-data.sh
│   └── cloudwatch-dashboard.json
├── .github/
│   ├── workflows/
│   │   ├── ci-cd.yml
│   │   └── rollback.yml
│   ├── dependabot.yml
│   └── PULL_REQUEST_TEMPLATE.md
├── docs/                     # Documentation
│   ├── SETUP_GUIDE.md
│   ├── WORK_STRATEGY.md
│   └── ARCHITECTURE.md
├── docker-compose.yml
├── docker-compose.prod.yml
├── SECURITY.md
└── README.md
```

---

## 9. Getting started

### Prerequisites

- Node.js
- Docker & Docker Compose
- Git
- AWS account (for cloud deployment)

### Run locally

```bash
git clone https://github.com/thomas-catt/devops-project.git
cd devops-project
docker compose up --build
```

Then open <http://localhost:3000>.

The local Docker Compose config starts the frontend, backend, and PostgreSQL database.

---

## 10. Documentation

| Doc | Contents |
|-----|----------|
| [docs/SETUP_GUIDE.md](docs/SETUP_GUIDE.md) | AWS infrastructure setup & deployment |
| [docs/WORK_STRATEGY.md](docs/WORK_STRATEGY.md) | Team plan, phases, task breakdown |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Deeper architecture notes |
| [SECURITY.md](SECURITY.md) | Security policy & reporting |

---

### Project goal

Demonstrate how a conventional web app can be transformed into a **cloud-hosted, security-conscious, automated** deployment system — from writing code locally to deploying, monitoring, scaling, and recovering in the cloud with minimal manual intervention.
