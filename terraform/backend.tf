# Starter configuration uses local state so `terraform init` works immediately.
# For team/production use, migrate to an S3 backend with versioning and locking.
# Create the S3 bucket (and encryption/versioning) BEFORE switching this block.
terraform {
  backend "local" {
    path = "terraform.tfstate"
  }
}

# Example remote backend (uncomment only after creating the bucket):
# terraform {
#   backend "s3" {
#     bucket       = "REPLACE-WITH-UNIQUE-TF-STATE-BUCKET"
#     key          = "employee-leave/dev/terraform.tfstate"
#     region       = "ap-southeast-2"
#     encrypt      = true
#     use_lockfile = true
#   }
# }
