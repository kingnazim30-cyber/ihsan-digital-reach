/*
  Warnings:

  - You are about to drop the column `email` on the `admissions` table. All the data in the column will be lost.
  - You are about to drop the column `fullName` on the `admissions` table. All the data in the column will be lost.
  - You are about to drop the column `message` on the `admissions` table. All the data in the column will be lost.
  - You are about to drop the column `phone` on the `admissions` table. All the data in the column will be lost.
  - You are about to drop the column `program` on the `admissions` table. All the data in the column will be lost.
  - You are about to drop the `contact_messages` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `details` to the `admissions` table without a default value. This is not possible if the table is not empty.
  - Added the required column `headline` to the `admissions` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `admissions` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `admissions` DROP COLUMN `email`,
    DROP COLUMN `fullName`,
    DROP COLUMN `message`,
    DROP COLUMN `phone`,
    DROP COLUMN `program`,
    ADD COLUMN `details` TEXT NOT NULL,
    ADD COLUMN `headline` TEXT NOT NULL,
    ADD COLUMN `updatedAt` DATETIME(3) NOT NULL,
    ADD COLUMN `whatsappMessageTemplate` TEXT NULL,
    ADD COLUMN `whatsappNumber` VARCHAR(191) NULL;

-- AlterTable
ALTER TABLE `programs` ADD COLUMN `isActive` BOOLEAN NOT NULL DEFAULT true;

-- AlterTable
ALTER TABLE `users` ADD COLUMN `resetToken` VARCHAR(191) NULL,
    ADD COLUMN `resetTokenExpiry` DATETIME(3) NULL,
    MODIFY `role` ENUM('ADMIN', 'EDITOR') NOT NULL DEFAULT 'ADMIN';

-- DropTable
DROP TABLE `contact_messages`;

-- CreateTable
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

-- CreateTable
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
