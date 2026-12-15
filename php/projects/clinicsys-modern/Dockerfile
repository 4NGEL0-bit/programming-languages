# ClinicSys: PHP 8.3 with Apache
FROM php:8.3-apache

# Only the mysqli extension is used
RUN docker-php-ext-install mysqli

# Production PHP settings: hide errors from visitors, buffer output, secure session cookies
RUN { \
      echo 'display_errors=Off'; \
      echo 'log_errors=On'; \
      echo 'expose_php=Off'; \
      echo 'output_buffering=4096'; \
      echo 'session.cookie_httponly=1'; \
      echo 'session.cookie_samesite=Lax'; \
      echo 'session.use_strict_mode=1'; \
    } > /usr/local/etc/php/conf.d/clinicsys.ini

WORKDIR /var/www/html
COPY . /var/www/html/

EXPOSE 80
