FROM php:8.2-apache

# 1. Install system dependencies for Composer
RUN apt-get update && apt-get install -y \
    git \
    zip \
    unzip

# 2. Install PDO MySQL extension
RUN docker-php-ext-install pdo pdo_mysql

# 3. Enable Apache Rewrite Module
RUN a2enmod rewrite

# 4. Install Composer globally
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

# 5. Set working directory
WORKDIR /var/www/html