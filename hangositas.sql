-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Host: localhost:8889
-- Generation Time: Nov 18, 2026 at 07:39 AM
-- Server version: 8.0.44
-- PHP Version: 8.3.30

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

-- --------------------------------------------------------

--
-- Table structure for table `Eszkoz`
--

CREATE TABLE `Eszkoz` (
  `Eszkoz_id` int NOT NULL,
  `Ekat_id` int NOT NULL,
  `Nev` varchar(255) COLLATE utf8mb3_hungarian_ci NOT NULL,
  `Sorozatszam` int NOT NULL,
  `Leiras` varchar(1024) COLLATE utf8mb3_hungarian_ci NOT NULL,
  `Berletidij` int NOT NULL,
  `Kep_url` varchar(1024) COLLATE utf8mb3_hungarian_ci NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_hungarian_ci;

-- --------------------------------------------------------

--
-- Table structure for table `Eszkoz_kategoria`
--

CREATE TABLE `Eszkoz_kategoria` (
  `Ekat_id` int NOT NULL,
  `Kategorianev` varchar(255) COLLATE utf8mb3_hungarian_ci NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_hungarian_ci;

-- --------------------------------------------------------

--
-- Table structure for table `Rendeles`
--

CREATE TABLE `Rendeles` (
  `Rendeles_id` int NOT NULL,
  `Ugyfel_id` int NOT NULL,
  `Kezd_datum` date NOT NULL,
  `Zaro_datum` date NOT NULL,
  `Allapot` varchar(255) COLLATE utf8mb3_hungarian_ci NOT NULL,
  `Szakember` tinyint(1) NOT NULL,
  `Helyszin` varchar(255) COLLATE utf8mb3_hungarian_ci NOT NULL,
  `Megjegyzes` varchar(1024) COLLATE utf8mb3_hungarian_ci NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_hungarian_ci;

-- --------------------------------------------------------

--
-- Table structure for table `Rendeles_Eszkoz`
--

CREATE TABLE `Rendeles_Eszkoz` (
  `Rendeles_id` int NOT NULL,
  `Eszkoz_id` int NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_hungarian_ci;

-- --------------------------------------------------------

--
-- Table structure for table `Szamla`
--

CREATE TABLE `Szamla` (
  `Szamla_id` int NOT NULL,
  `Rendeles_id` int NOT NULL,
  `Szamlaszam` int NOT NULL,
  `Kiallitas_datum` date NOT NULL,
  `Fizetesi_hatarido` date NOT NULL,
  `Fizetesi_mod` varchar(255) COLLATE utf8mb3_hungarian_ci NOT NULL,
  `Afakulcs` int NOT NULL,
  `Kibocsato_neve` varchar(255) COLLATE utf8mb3_hungarian_ci NOT NULL,
  `Kibocsato_szekhelye` varchar(255) COLLATE utf8mb3_hungarian_ci NOT NULL,
  `Kibocsato_adoszam` varchar(255) COLLATE utf8mb3_hungarian_ci NOT NULL,
  `Vevo_neve` varchar(255) COLLATE utf8mb3_hungarian_ci NOT NULL,
  `Vevo_cime` varchar(255) COLLATE utf8mb3_hungarian_ci NOT NULL,
  `Vevo_adoszam` varchar(255) COLLATE utf8mb3_hungarian_ci NOT NULL,
  `Osszeg` int NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_hungarian_ci;

-- --------------------------------------------------------

--
-- Table structure for table `Ugyfel`
--

CREATE TABLE `Ugyfel` (
  `Ugyfel_id` int NOT NULL,
  `Email` varchar(255) COLLATE utf8mb3_hungarian_ci NOT NULL,
  `Telefonszam` varchar(255) COLLATE utf8mb3_hungarian_ci NOT NULL,
  `Vezeteknev` varchar(255) COLLATE utf8mb3_hungarian_ci NOT NULL,
  `Keresztnev` varchar(255) COLLATE utf8mb3_hungarian_ci NOT NULL,
  `Jelszo` varchar(255) COLLATE utf8mb3_hungarian_ci NOT NULL,
  `Status` tinyint(1) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_hungarian_ci;

--
-- Indexes for dumped tables
--

--
-- Indexes for table `Eszkoz`
--
ALTER TABLE `Eszkoz`
  ADD PRIMARY KEY (`Eszkoz_id`),
  ADD KEY `fk_Ekat_id` (`Ekat_id`);

--
-- Indexes for table `Eszkoz_kategoria`
--
ALTER TABLE `Eszkoz_kategoria`
  ADD PRIMARY KEY (`Ekat_id`);

--
-- Indexes for table `Rendeles`
--
ALTER TABLE `Rendeles`
  ADD PRIMARY KEY (`Rendeles_id`),
  ADD KEY `fk_ugyfel_id` (`Ugyfel_id`);

--
-- Indexes for table `Rendeles_Eszkoz`
--
ALTER TABLE `Rendeles_Eszkoz`
  ADD KEY `fk_rendeles_id_kt` (`Rendeles_id`),
  ADD KEY `fk_eszkoz_id_kt` (`Eszkoz_id`);

--
-- Indexes for table `Szamla`
--
ALTER TABLE `Szamla`
  ADD PRIMARY KEY (`Szamla_id`),
  ADD KEY `Szamla_id` (`Szamla_id`),
  ADD KEY `fk_rendeles_id` (`Rendeles_id`);

--
-- Indexes for table `Ugyfel`
--
ALTER TABLE `Ugyfel`
  ADD PRIMARY KEY (`Ugyfel_id`),
  ADD UNIQUE KEY `uq_email` (`Email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `Eszkoz`
--
ALTER TABLE `Eszkoz`
  MODIFY `Eszkoz_id` int NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `Eszkoz_kategoria`
--
ALTER TABLE `Eszkoz_kategoria`
  MODIFY `Ekat_id` int NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `Rendeles`
--
ALTER TABLE `Rendeles`
  MODIFY `Rendeles_id` int NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `Szamla`
--
ALTER TABLE `Szamla`
  MODIFY `Szamla_id` int NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `Ugyfel`
--
ALTER TABLE `Ugyfel`
  MODIFY `Ugyfel_id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `Eszkoz`
--
ALTER TABLE `Eszkoz`
  ADD CONSTRAINT `fk_Ekat_id` FOREIGN KEY (`Ekat_id`) REFERENCES `Eszkoz_kategoria` (`Ekat_id`) ON DELETE RESTRICT ON UPDATE RESTRICT;

--
-- Constraints for table `Rendeles`
--
ALTER TABLE `Rendeles`
  ADD CONSTRAINT `fk_ugyfel_id` FOREIGN KEY (`Ugyfel_id`) REFERENCES `Ugyfel` (`Ugyfel_id`) ON DELETE RESTRICT ON UPDATE RESTRICT;

--
-- Constraints for table `Rendeles_Eszkoz`
--
ALTER TABLE `Rendeles_Eszkoz`
  ADD CONSTRAINT `fk_eszkoz_id_kt` FOREIGN KEY (`Eszkoz_id`) REFERENCES `Eszkoz` (`Eszkoz_id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  ADD CONSTRAINT `fk_rendeles_id_kt` FOREIGN KEY (`Rendeles_id`) REFERENCES `Rendeles` (`Rendeles_id`) ON DELETE RESTRICT ON UPDATE RESTRICT;

--
-- Constraints for table `Szamla`
--
ALTER TABLE `Szamla`
  ADD CONSTRAINT `fk_rendeles_id` FOREIGN KEY (`Rendeles_id`) REFERENCES `Rendeles` (`Rendeles_id`) ON DELETE RESTRICT ON UPDATE RESTRICT;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
