-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 26, 2026 at 05:39 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `hangositas`
--
CREATE DATABASE IF NOT EXISTS `hangositas` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_hungarian_ci;
USE `hangositas`;

-- --------------------------------------------------------

--
-- Table structure for table `eszkoz`
--

DROP TABLE IF EXISTS `eszkoz`;
CREATE TABLE `eszkoz` (
  `Eszkoz_id` int(11) NOT NULL,
  `Ekat_id` int(11) NOT NULL,
  `Nev` varchar(255) NOT NULL,
  `Sorozatszam` int(11) NOT NULL,
  `Leiras` varchar(1024) NOT NULL,
  `Berletidij` int(11) NOT NULL,
  `Kep_url` varchar(1024) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_hungarian_ci;

-- --------------------------------------------------------

--
-- Table structure for table `eszkoz_kategoria`
--

DROP TABLE IF EXISTS `eszkoz_kategoria`;
CREATE TABLE `eszkoz_kategoria` (
  `Ekat_id` int(11) NOT NULL,
  `Kategorianev` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_hungarian_ci;

-- --------------------------------------------------------

--
-- Table structure for table `rendeles`
--

DROP TABLE IF EXISTS `rendeles`;
CREATE TABLE `rendeles` (
  `Rendeles_id` int(11) NOT NULL,
  `Ugyfel_id` int(11) NOT NULL,
  `Kezd_datum` date NOT NULL,
  `Zaro_datum` date NOT NULL,
  `Allapot` varchar(255) NOT NULL,
  `Szakember` tinyint(1) NOT NULL,
  `Helyszin` varchar(255) NOT NULL,
  `Megjegyzes` varchar(1024) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_hungarian_ci;

-- --------------------------------------------------------

--
-- Table structure for table `rendeles_eszkoz`
--

DROP TABLE IF EXISTS `rendeles_eszkoz`;
CREATE TABLE `rendeles_eszkoz` (
  `Rendeles_id` int(11) NOT NULL,
  `Eszkoz_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_hungarian_ci;

-- --------------------------------------------------------

--
-- Table structure for table `szamla`
--

DROP TABLE IF EXISTS `szamla`;
CREATE TABLE `szamla` (
  `Szamla_id` int(11) NOT NULL,
  `Rendeles_id` int(11) NOT NULL,
  `Szamlaszam` int(11) NOT NULL,
  `Kiallitas_datum` date NOT NULL,
  `Fizetesi_hatarido` date NOT NULL,
  `Fizetesi_mod` varchar(255) NOT NULL,
  `Afakulcs` int(11) NOT NULL,
  `Kibocsato_neve` varchar(255) NOT NULL,
  `Kibocsato_szekhelye` varchar(255) NOT NULL,
  `Kibocsato_adoszam` varchar(255) NOT NULL,
  `Vevo_neve` varchar(255) NOT NULL,
  `Vevo_cime` varchar(255) NOT NULL,
  `Vevo_adoszam` varchar(255) NOT NULL,
  `Osszeg` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_hungarian_ci;

-- --------------------------------------------------------

--
-- Table structure for table `ugyfel`
--

DROP TABLE IF EXISTS `ugyfel`;
CREATE TABLE `ugyfel` (
  `Ugyfel_id` int(11) NOT NULL,
  `Email` varchar(255) NOT NULL,
  `Telefonszam` varchar(255) NOT NULL,
  `Vezeteknev` varchar(255) NOT NULL,
  `Keresztnev` varchar(255) NOT NULL,
  `Jelszo` varchar(255) NOT NULL,
  `Status` tinyint(1) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_hungarian_ci;

--
-- Dumping data for table `ugyfel`
--

INSERT INTO `ugyfel` (`Ugyfel_id`, `Email`, `Telefonszam`, `Vezeteknev`, `Keresztnev`, `Jelszo`, `Status`) VALUES
(1, 'szintenzeneszek@gmail.com', '0620111111', 'admin', 'admin', 'Dndu1975', 1);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `eszkoz`
--
ALTER TABLE `eszkoz`
  ADD PRIMARY KEY (`Eszkoz_id`),
  ADD KEY `fk_Ekat_id` (`Ekat_id`);

--
-- Indexes for table `eszkoz_kategoria`
--
ALTER TABLE `eszkoz_kategoria`
  ADD PRIMARY KEY (`Ekat_id`);

--
-- Indexes for table `rendeles`
--
ALTER TABLE `rendeles`
  ADD PRIMARY KEY (`Rendeles_id`),
  ADD KEY `fk_ugyfel_id` (`Ugyfel_id`);

--
-- Indexes for table `rendeles_eszkoz`
--
ALTER TABLE `rendeles_eszkoz`
  ADD KEY `fk_rendeles_id_kt` (`Rendeles_id`),
  ADD KEY `fk_eszkoz_id_kt` (`Eszkoz_id`);

--
-- Indexes for table `szamla`
--
ALTER TABLE `szamla`
  ADD PRIMARY KEY (`Szamla_id`),
  ADD KEY `Szamla_id` (`Szamla_id`),
  ADD KEY `fk_rendeles_id` (`Rendeles_id`);

--
-- Indexes for table `ugyfel`
--
ALTER TABLE `ugyfel`
  ADD PRIMARY KEY (`Ugyfel_id`),
  ADD UNIQUE KEY `uq_email` (`Email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `eszkoz`
--
ALTER TABLE `eszkoz`
  MODIFY `Eszkoz_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `eszkoz_kategoria`
--
ALTER TABLE `eszkoz_kategoria`
  MODIFY `Ekat_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `rendeles`
--
ALTER TABLE `rendeles`
  MODIFY `Rendeles_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `szamla`
--
ALTER TABLE `szamla`
  MODIFY `Szamla_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `ugyfel`
--
ALTER TABLE `ugyfel`
  MODIFY `Ugyfel_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `eszkoz`
--
ALTER TABLE `eszkoz`
  ADD CONSTRAINT `fk_Ekat_id` FOREIGN KEY (`Ekat_id`) REFERENCES `eszkoz_kategoria` (`Ekat_id`);

--
-- Constraints for table `rendeles`
--
ALTER TABLE `rendeles`
  ADD CONSTRAINT `fk_ugyfel_id` FOREIGN KEY (`Ugyfel_id`) REFERENCES `ugyfel` (`Ugyfel_id`);

--
-- Constraints for table `rendeles_eszkoz`
--
ALTER TABLE `rendeles_eszkoz`
  ADD CONSTRAINT `fk_eszkoz_id_kt` FOREIGN KEY (`Eszkoz_id`) REFERENCES `eszkoz` (`Eszkoz_id`),
  ADD CONSTRAINT `fk_rendeles_id_kt` FOREIGN KEY (`Rendeles_id`) REFERENCES `rendeles` (`Rendeles_id`);

--
-- Constraints for table `szamla`
--
ALTER TABLE `szamla`
  ADD CONSTRAINT `fk_rendeles_id` FOREIGN KEY (`Rendeles_id`) REFERENCES `rendeles` (`Rendeles_id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
