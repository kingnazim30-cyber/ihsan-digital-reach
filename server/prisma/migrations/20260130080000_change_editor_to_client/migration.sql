-- First, update any existing EDITOR users to CLIENT
UPDATE `users` SET `role` = 'CLIENT' WHERE `role` = 'EDITOR';

-- Alter the enum to replace EDITOR with CLIENT
ALTER TABLE `users` MODIFY COLUMN `role` ENUM('ADMIN', 'CLIENT') NOT NULL DEFAULT 'ADMIN';
