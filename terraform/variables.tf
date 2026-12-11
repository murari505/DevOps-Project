variable "aws_region" {
  description = "AWS region for this project."
  type        = string
  default     = "ap-southeast-2"
}

variable "project_name" {
  type    = string
  default = "employee-leave"
}

variable "environment" {
  type    = string
  default = "dev"
}

variable "vpc_cidr" {
  type    = string
  default = "10.20.0.0/16"
}

variable "availability_zones" {
  description = "Use two or more AZs in ap-southeast-2."
  type        = list(string)
  default     = ["ap-southeast-2a", "ap-southeast-2b"]
}

variable "public_subnets" {
  type    = list(string)
  default = ["10.20.1.0/24", "10.20.2.0/24"]
}

variable "private_subnets" {
  type    = list(string)
  default = ["10.20.11.0/24", "10.20.12.0/24"]
}

variable "admin_cidr" {
  description = "Your public IPv4 address in CIDR form, e.g. 203.0.113.10/32. Restricts Jenkins UI and EKS API access."
  type        = string
}

variable "jenkins_ami_id" {
  description = "Approved Amazon Linux 2023 x86_64 AMI ID for ap-southeast-2. Required because this account SCP denies ec2:DescribeImages."
  type        = string
}

variable "eks_cluster_version" {
  description = "Choose an EKS Kubernetes version currently supported in your AWS region."
  type        = string
  default     = "1.33"
}

variable "eks_node_instance_types" {
  type    = list(string)
  default = ["t3.medium"]
}

variable "eks_node_desired_size" {
  type    = number
  default = 2
}

variable "eks_node_min_size" {
  type    = number
  default = 1
}

variable "eks_node_max_size" {
  type    = number
  default = 3
}

variable "db_name" {
  type    = string
  default = "employee_leave"
}

variable "db_username" {
  type    = string
  default = "leaveadmin"
}

variable "db_instance_class" {
  description = "db.t3.micro is suitable only for a small lab; check regional availability and RDS costs."
  type        = string
  default     = "db.t3.micro"
}

variable "db_allocated_storage" {
  type    = number
  default = 20
}

variable "jenkins_instance_type" {
  type    = string
  default = "t3.medium"
}

variable "jenkins_volume_size" {
  type    = number
  default = 30
}

variable "domain_name" {
  description = "Optional DNS name. Leave empty if you do not have a domain."
  type        = string
  default     = ""
}
