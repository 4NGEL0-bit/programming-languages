output "staging_public_ip" {
  value       = aws_instance.staging.public_ip
  description = "Public IP of the instance (test: http://IP/health)"
}