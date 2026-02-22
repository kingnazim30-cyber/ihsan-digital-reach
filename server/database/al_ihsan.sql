-- Al Ihsan Database Schema and Initial Setup
-- Generated from Prisma migrations
-- Database: al_ihsan
-- Character Set: utf8mb4
-- Collation: utf8mb4_unicode_ci

-- Drop database if exists (for clean import)
DROP DATABASE IF EXISTS `al_ihsan`;

-- Create database
CREATE DATABASE `al_ihsan` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE `al_ihsan`;

-- ============================================
-- Migration: 20260101051754_init
-- ============================================

-- CreateTable: users
CREATE TABLE `users` (
    `id` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `passwordHash` VARCHAR(191) NOT NULL,
    `role` ENUM('ADMIN') NOT NULL DEFAULT 'ADMIN',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `users_email_key`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable: programs
CREATE TABLE `programs` (
    `id` VARCHAR(191) NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `description` TEXT NOT NULL,
    `imageUrl` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable: gallery_items
CREATE TABLE `gallery_items` (
    `id` VARCHAR(191) NOT NULL,
    `imageUrl` VARCHAR(191) NOT NULL,
    `caption` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable: admissions
CREATE TABLE `admissions` (
    `id` VARCHAR(191) NOT NULL,
    `fullName` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `phone` VARCHAR(191) NOT NULL,
    `program` VARCHAR(191) NOT NULL,
    `message` TEXT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable: site_content
CREATE TABLE `site_content` (
    `id` VARCHAR(191) NOT NULL,
    `key` VARCHAR(191) NOT NULL,
    `value` TEXT NOT NULL,
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `site_content_key_key`(`key`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- ============================================
-- Migration: 20260130075058_add_editor_role_and_new_models
-- ============================================

-- AlterTable: admissions (restructure)
ALTER TABLE `admissions` 
    DROP COLUMN `email`,
    DROP COLUMN `fullName`,
    DROP COLUMN `message`,
    DROP COLUMN `phone`,
    DROP COLUMN `program`,
    ADD COLUMN `details` TEXT NOT NULL,
	ADD COLUMN `headline` TEXT NOT NULL,
    ADD COLUMN `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    ADD COLUMN `whatsappMessageTemplate` TEXT NULL,
    ADD COLUMN `whatsappNumber` VARCHAR(191) NULL;

-- AlterTable: programs (add isActive)
ALTER TABLE `programs` ADD COLUMN `isActive` BOOLEAN NOT NULL DEFAULT true;

-- AlterTable: users (add reset token fields and editor role)
ALTER TABLE `users` 
    ADD COLUMN `resetToken` VARCHAR(191) NULL,
    ADD COLUMN `resetTokenExpiry` DATETIME(3) NULL,
    MODIFY `role` ENUM('ADMIN', 'EDITOR') NOT NULL DEFAULT 'ADMIN';

-- CreateTable: staff
CREATE TABLE `staff` (
    `id` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `roleTitle` VARCHAR(191) NOT NULL,
    `shortBio` TEXT NULL,
    `fullBio` TEXT NULL,
    `whatsapp` VARCHAR(191) NULL,
    `photoUrl` VARCHAR(191) NULL,
    `sortOrder` INTEGER NOT NULL DEFAULT 0,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable: feedback
CREATE TABLE `feedback` (
    `id` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `subject` VARCHAR(191) NULL,
    `message` TEXT NOT NULL,
    `isRead` BOOLEAN NOT NULL DEFAULT false,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- ============================================
-- Migration: 20260130080000_change_editor_to_client
-- ============================================

-- Update existing EDITOR users to CLIENT (if any exist)
UPDATE `users` SET `role` = 'CLIENT' WHERE `role` = 'EDITOR';

-- Alter the enum to replace EDITOR with CLIENT
ALTER TABLE `users` MODIFY COLUMN `role` ENUM('ADMIN', 'CLIENT') NOT NULL DEFAULT 'ADMIN';

-- ============================================
-- End of migrations
-- ============================================
