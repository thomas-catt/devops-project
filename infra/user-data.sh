#!/usr/bin/env bash
# EC2 user-data: bootstraps an instance to run the app from ECR.
# Referenced by the ASG launch template.
set -euo pipefail

AWS_REGION="${AWS_REGION:-us-east-1}"
ECR_REGISTRY="${ECR_REGISTRY:?ECR_REGISTRY required}"
IMAGE_TAG="${IMAGE_TAG:-latest}"

# Install docker + compose plugin
dnf install -y docker
systemctl enable --now docker
curl -SL https://github.com/docker/compose/releases/latest/download/docker-compose-linux-x86_64 \
  -o /usr/local/lib/docker/cli-plugins/docker-compose
chmod +x /usr/local/lib/docker/cli-plugins/docker-compose

# Authenticate to ECR
aws ecr get-login-password --region "$AWS_REGION" \
  | docker login --username AWS --password-stdin "$ECR_REGISTRY"

# Pull config/secrets (placeholder: real values come from Secrets Manager)
cd /opt/app
ECR_REGISTRY="$ECR_REGISTRY" IMAGE_TAG="$IMAGE_TAG" \
  docker compose -f docker-compose.prod.yml up -d
