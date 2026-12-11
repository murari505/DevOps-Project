aws_region = "ap-southeast-2"
project_name = "employee-leave"
environment = "dev"

# Replace with YOUR current public IPv4 address followed by /32.
# Example only: admin_cidr = "203.0.113.10/32"
admin_cidr = "223.187.46.208/32"
jenkins_ami_id = "ami-REPLACE_WITH_APPROVED_AMI_ID"

eks_cluster_version = "1.33"
eks_node_instance_types = ["t3.medium"]
eks_node_desired_size = 2
eks_node_min_size = 1
eks_node_max_size = 3

db_name = "employee_leave"
db_username = "leaveadmin"
db_instance_class = "db.t3.micro"

jenkins_instance_type = "t3.medium"
jenkins_volume_size = 30
