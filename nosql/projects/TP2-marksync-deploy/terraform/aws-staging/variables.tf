variable "aws_region" {
  type        = string
  default     = "eu-west-1"
  description = "AWS region"
}

variable "instance_type" {
  type        = string
  default     = "t3.micro"
  description = "EC2 instance type (t3.micro if the free tier is not available)"
}

variable "docker_image" {
  type        = string
  description = "Full Docker image URL"
}

variable "docker_tag" {
  type    = string
  default = "latest"
}

variable "registry_url" {
  type        = string
  description = "GitLab registry URL"
}

variable "registry_user" {
  type        = string
  description = "User for docker login"
  sensitive   = true
}

variable "registry_password" {
  type        = string
  description = "Password for docker login"
  sensitive   = true
}