import React, { useEffect, useState } from 'react';
import { useSmartNetworkMode } from '../../services/smartNetworkService';

export type PartyBackgroundTheme =
  | 'moon_express'
  | 'sakura_love'
  | 'golden_ride'
  | 'sunset_lantern'
  | 'pearl_shore'
  | 'rose_bicycle'
  | 'alpine_stag'
  | 'royal_peacock'
  | 'shell_bloom'
  | 'floral_rain'
  | 'meadow_bunny'
  | 'blossom_bunnies'
  | 'azure_wing'
  | 'sweet_tea'
  | 'sunset_roar'
  | 'galaxy_unicorn'
  | 'crimson_muscle'
  | 'cheetah_drift'
  | 'sunset_stallion'
  | 'emerald_jaguar'
  | 'golden_stag'
  | 'crimson_petal'
  | 'royal_taj'
  | 'clockwork_shore'
  | 'wild_cheetah'
  | 'golden_mustang'
  | 'lotus_magic'
  | 'amber_butterflies'
  | 'violet_wave'
  | 'sparkle_beach'
  | 'prism_lion'
  | 'aurora_unicorn'
  | 'lilac_fairy'
  | 'moonlight_teddy'
  | 'bubble_bears'
  | 'mint_kittens'
  | 'daisy_kitten';

export const DEFAULT_PARTY_BACKGROUND_THEME: PartyBackgroundTheme = 'moon_express';

export interface PartyBackgroundConfig {
  id: PartyBackgroundTheme;
  name: string;
  subtitle: string;
  imageUrl: string;
  fallbackGradient: string;
  imageClass: string;
  overlayGradient: string;
  ambientGlowClass: string;
  eqGradientClass: string;
  particleColors: string[];
  accentHex: string;
}

export const PARTY_BACKGROUND_CATALOG: PartyBackgroundConfig[] = [
  {
    id: 'moon_express',
    name: 'Moon Express',
    subtitle: 'Midnight cosmic train under silver moon',
    imageUrl: '/assets/party-backgrounds/moon_express.webp',
    fallbackGradient: 'from-[#111938] via-[#12102C] to-[#060613]',
    imageClass: 'brightness-[0.90] contrast-[1.05] scale-[1.02]',
    overlayGradient: 'from-black/15 via-transparent to-[#050411]/80',
    ambientGlowClass: 'from-indigo-500/20 via-purple-500/12 to-transparent',
    eqGradientClass: 'from-indigo-400 via-purple-400 to-sky-300',
    particleColors: ['bg-indigo-300', 'bg-purple-300', 'bg-sky-200', 'bg-amber-200'],
    accentHex: '#818CF8',
  },
  {
    id: 'sakura_love',
    name: 'Sakura Love',
    subtitle: 'Glowing rose couple & cherry blossoms',
    imageUrl: '/assets/party-backgrounds/sakura_love.webp',
    fallbackGradient: 'from-[#2B1023] via-[#180A19] to-[#09030A]',
    imageClass: 'brightness-[0.90] contrast-[1.05] scale-[1.02]',
    overlayGradient: 'from-black/15 via-transparent to-[#08030A]/80',
    ambientGlowClass: 'from-rose-500/20 via-pink-400/12 to-transparent',
    eqGradientClass: 'from-rose-500 via-pink-400 to-amber-200',
    particleColors: ['bg-pink-300', 'bg-rose-200', 'bg-amber-200', 'bg-white'],
    accentHex: '#F472B6',
  },
  {
    id: 'golden_ride',
    name: 'Golden Ride',
    subtitle: 'Warm golden hearts & twilight stroll',
    imageUrl: '/assets/party-backgrounds/golden_ride.webp',
    fallbackGradient: 'from-[#281B0E] via-[#17100A] to-[#080504]',
    imageClass: 'brightness-[0.88] contrast-[1.05] scale-[1.02]',
    overlayGradient: 'from-black/15 via-transparent to-[#080503]/80',
    ambientGlowClass: 'from-amber-400/20 via-yellow-300/10 to-transparent',
    eqGradientClass: 'from-amber-500 via-yellow-300 to-orange-300',
    particleColors: ['bg-amber-200', 'bg-yellow-200', 'bg-orange-200', 'bg-white'],
    accentHex: '#FBBF24',
  },
  {
    id: 'sunset_lantern',
    name: 'Sunset Lantern',
    subtitle: 'Beach lantern & pink bougainvillea glow',
    imageUrl: '/assets/party-backgrounds/sunset_lantern.webp',
    fallbackGradient: 'from-[#2E1720] via-[#18101C] to-[#09060E]',
    imageClass: 'brightness-[0.88] contrast-[1.05] scale-[1.02]',
    overlayGradient: 'from-black/20 via-transparent to-[#09060D]/80',
    ambientGlowClass: 'from-orange-400/20 via-pink-500/12 to-transparent',
    eqGradientClass: 'from-orange-400 via-rose-400 to-teal-300',
    particleColors: ['bg-orange-200', 'bg-pink-300', 'bg-teal-200', 'bg-amber-200'],
    accentHex: '#FB923C',
  },
  {
    id: 'pearl_shore',
    name: 'Pearl Shore',
    subtitle: 'Pink starfish, sea turtle & ocean pearls',
    imageUrl: '/assets/party-backgrounds/pearl_shore.webp',
    fallbackGradient: 'from-[#182B36] via-[#1B1824] to-[#0A0810]',
    imageClass: 'brightness-[0.86] contrast-[1.04] scale-[1.02]',
    overlayGradient: 'from-black/20 via-black/10 to-[#08070F]/82',
    ambientGlowClass: 'from-cyan-300/18 via-pink-300/12 to-transparent',
    eqGradientClass: 'from-cyan-400 via-pink-300 to-amber-100',
    particleColors: ['bg-cyan-200', 'bg-pink-200', 'bg-white', 'bg-sky-200'],
    accentHex: '#38BDF8',
  },
  {
    id: 'rose_bicycle',
    name: 'Rose Bicycle',
    subtitle: 'Crimson roses in misty blue pine woods',
    imageUrl: '/assets/party-backgrounds/rose_bicycle.webp',
    fallbackGradient: 'from-[#102232] via-[#101826] to-[#060910]',
    imageClass: 'brightness-[0.88] contrast-[1.05] scale-[1.02]',
    overlayGradient: 'from-black/18 via-transparent to-[#060910]/82',
    ambientGlowClass: 'from-rose-500/20 via-sky-400/12 to-transparent',
    eqGradientClass: 'from-rose-500 via-red-400 to-sky-300',
    particleColors: ['bg-rose-300', 'bg-red-300', 'bg-sky-200', 'bg-white'],
    accentHex: '#F43F5E',
  },
  {
    id: 'alpine_stag',
    name: 'Alpine Stag',
    subtitle: 'Majestic mountain deer on snowy peak',
    imageUrl: '/assets/party-backgrounds/alpine_stag.webp',
    fallbackGradient: 'from-[#10293B] via-[#0C1B29] to-[#050B12]',
    imageClass: 'brightness-[0.86] contrast-[1.05] scale-[1.02]',
    overlayGradient: 'from-black/20 via-black/10 to-[#050B12]/82',
    ambientGlowClass: 'from-sky-400/20 via-amber-200/10 to-transparent',
    eqGradientClass: 'from-sky-400 via-cyan-300 to-amber-200',
    particleColors: ['bg-sky-200', 'bg-white', 'bg-cyan-200', 'bg-amber-200'],
    accentHex: '#60A5FA',
  },
  {
    id: 'royal_peacock',
    name: 'Royal Peacock',
    subtitle: 'Sapphire feathers by sunlit window',
    imageUrl: '/assets/party-backgrounds/royal_peacock.webp',
    fallbackGradient: 'from-[#0B1E3D] via-[#0A182E] to-[#050A14]',
    imageClass: 'brightness-[0.88] contrast-[1.05] scale-[1.02]',
    overlayGradient: 'from-black/20 via-transparent to-[#050914]/82',
    ambientGlowClass: 'from-blue-500/20 via-emerald-400/12 to-transparent',
    eqGradientClass: 'from-blue-500 via-cyan-400 to-emerald-300',
    particleColors: ['bg-blue-300', 'bg-cyan-200', 'bg-emerald-300', 'bg-amber-200'],
    accentHex: '#3B82F6',
  },
  {
    id: 'shell_bloom',
    name: 'Shell Bloom',
    subtitle: 'Floral seashell floating on sunset water',
    imageUrl: '/assets/party-backgrounds/shell_bloom.webp',
    fallbackGradient: 'from-[#2A162C] via-[#191124] to-[#090610]',
    imageClass: 'brightness-[0.88] contrast-[1.05] scale-[1.02]',
    overlayGradient: 'from-black/18 via-transparent to-[#090510]/82',
    ambientGlowClass: 'from-pink-400/20 via-amber-300/12 to-transparent',
    eqGradientClass: 'from-pink-400 via-rose-300 to-amber-200',
    particleColors: ['bg-pink-200', 'bg-amber-200', 'bg-rose-200', 'bg-white'],
    accentHex: '#EC4899',
  },
  {
    id: 'floral_rain',
    name: 'Floral Rain',
    subtitle: 'Pastel umbrella romance in soft rain',
    imageUrl: '/assets/party-backgrounds/floral_rain.webp',
    fallbackGradient: 'from-[#1F182F] via-[#141024] to-[#070511]',
    imageClass: 'brightness-[0.86] contrast-[1.04] scale-[1.02]',
    overlayGradient: 'from-black/20 via-black/10 to-[#070511]/82',
    ambientGlowClass: 'from-fuchsia-400/20 via-sky-300/12 to-transparent',
    eqGradientClass: 'from-fuchsia-400 via-pink-300 to-sky-300',
    particleColors: ['bg-pink-200', 'bg-purple-200', 'bg-sky-200', 'bg-white'],
    accentHex: '#D946EF',
  },
  {
    id: 'meadow_bunny',
    name: 'Meadow Bunny',
    subtitle: 'Golden bunny with butterfly & petals',
    imageUrl: '/assets/party-backgrounds/meadow_bunny.webp',
    fallbackGradient: 'from-[#2A2014] via-[#1C1414] to-[#0B080A]',
    imageClass: 'brightness-[0.86] contrast-[1.04] scale-[1.02]',
    overlayGradient: 'from-black/20 via-black/10 to-[#0B080A]/82',
    ambientGlowClass: 'from-amber-300/20 via-pink-400/12 to-transparent',
    eqGradientClass: 'from-amber-400 via-pink-400 to-fuchsia-300',
    particleColors: ['bg-amber-200', 'bg-pink-300', 'bg-yellow-200', 'bg-white'],
    accentHex: '#F59E0B',
  },
  {
    id: 'blossom_bunnies',
    name: 'Blossom Bunnies',
    subtitle: 'Cute pair under soft pink sakura sky',
    imageUrl: '/assets/party-backgrounds/blossom_bunnies.webp',
    fallbackGradient: 'from-[#2A1424] via-[#1B0E1D] to-[#0A050D]',
    imageClass: 'brightness-[0.86] contrast-[1.04] scale-[1.02]',
    overlayGradient: 'from-black/20 via-black/10 to-[#09040C]/82',
    ambientGlowClass: 'from-pink-400/20 via-rose-300/12 to-transparent',
    eqGradientClass: 'from-pink-500 via-rose-300 to-purple-300',
    particleColors: ['bg-pink-200', 'bg-rose-200', 'bg-white', 'bg-fuchsia-200'],
    accentHex: '#F472B6',
  },
  {
    id: 'azure_wing',
    name: 'Azure Wing',
    subtitle: 'Blue morpho butterfly on white blossom',
    imageUrl: '/assets/party-backgrounds/azure_wing.webp',
    fallbackGradient: 'from-[#0D213B] via-[#0B172A] to-[#050A14]',
    imageClass: 'brightness-[0.88] contrast-[1.05] scale-[1.02]',
    overlayGradient: 'from-black/18 via-transparent to-[#050914]/82',
    ambientGlowClass: 'from-sky-400/22 via-blue-500/12 to-transparent',
    eqGradientClass: 'from-blue-500 via-sky-400 to-cyan-200',
    particleColors: ['bg-sky-300', 'bg-blue-300', 'bg-cyan-200', 'bg-white'],
    accentHex: '#0EA5E9',
  },
  {
    id: 'sweet_tea',
    name: 'Sweet Tea',
    subtitle: 'Pastel teacup with floating pink heart',
    imageUrl: '/assets/party-backgrounds/sweet_tea.webp',
    fallbackGradient: 'from-[#221A30] via-[#171224] to-[#090710]',
    imageClass: 'brightness-[0.85] contrast-[1.04] scale-[1.02]',
    overlayGradient: 'from-black/22 via-black/10 to-[#08060F]/82',
    ambientGlowClass: 'from-pink-400/20 via-violet-400/12 to-transparent',
    eqGradientClass: 'from-pink-400 via-purple-400 to-indigo-300',
    particleColors: ['bg-pink-200', 'bg-purple-200', 'bg-violet-200', 'bg-white'],
    accentHex: '#C084FC',
  },
  {
    id: 'sunset_roar',
    name: 'Sunset Roar',
    subtitle: 'Majestic roaring lion at fiery sunset peak',
    imageUrl: '/assets/party-backgrounds/sunset_roar.webp',
    fallbackGradient: 'from-[#3B180E] via-[#1E0C0A] to-[#090405]',
    imageClass: 'brightness-[0.88] contrast-[1.06] scale-[1.02]',
    overlayGradient: 'from-black/18 via-transparent to-[#090405]/82',
    ambientGlowClass: 'from-orange-500/22 via-amber-400/12 to-transparent',
    eqGradientClass: 'from-orange-500 via-amber-400 to-yellow-300',
    particleColors: ['bg-orange-300', 'bg-amber-200', 'bg-red-300', 'bg-yellow-200'],
    accentHex: '#F97316',
  },
  {
    id: 'galaxy_unicorn',
    name: 'Galaxy Unicorn',
    subtitle: 'Glowing nebula unicorn in cosmic stardust',
    imageUrl: '/assets/party-backgrounds/galaxy_unicorn.webp',
    fallbackGradient: 'from-[#1D1142] via-[#190D33] to-[#080414]',
    imageClass: 'brightness-[0.90] contrast-[1.05] scale-[1.02]',
    overlayGradient: 'from-black/15 via-transparent to-[#070312]/80',
    ambientGlowClass: 'from-fuchsia-500/22 via-cyan-400/14 to-transparent',
    eqGradientClass: 'from-fuchsia-400 via-purple-400 to-cyan-300',
    particleColors: ['bg-fuchsia-300', 'bg-cyan-200', 'bg-violet-300', 'bg-white'],
    accentHex: '#E879F9',
  },
  {
    id: 'crimson_muscle',
    name: 'Crimson Muscle',
    subtitle: 'Classic red muscle car under autumn maples',
    imageUrl: '/assets/party-backgrounds/crimson_muscle.webp',
    fallbackGradient: 'from-[#360E0E] via-[#1C0A0C] to-[#080405]',
    imageClass: 'brightness-[0.88] contrast-[1.06] scale-[1.02]',
    overlayGradient: 'from-black/20 via-transparent to-[#070405]/84',
    ambientGlowClass: 'from-red-500/22 via-orange-500/12 to-transparent',
    eqGradientClass: 'from-red-500 via-rose-500 to-orange-400',
    particleColors: ['bg-red-300', 'bg-orange-300', 'bg-rose-200', 'bg-amber-200'],
    accentHex: '#EF4444',
  },
  {
    id: 'cheetah_drift',
    name: 'Cheetah Drift',
    subtitle: 'Wild cheetah racing sports coupe in dust',
    imageUrl: '/assets/party-backgrounds/cheetah_drift.webp',
    fallbackGradient: 'from-[#301E0C] via-[#1A1109] to-[#090604]',
    imageClass: 'brightness-[0.86] contrast-[1.06] scale-[1.02]',
    overlayGradient: 'from-black/22 via-black/10 to-[#080503]/84',
    ambientGlowClass: 'from-amber-500/22 via-orange-400/12 to-transparent',
    eqGradientClass: 'from-amber-500 via-orange-400 to-yellow-300',
    particleColors: ['bg-amber-300', 'bg-orange-300', 'bg-yellow-200', 'bg-white'],
    accentHex: '#F59E0B',
  },
  {
    id: 'sunset_stallion',
    name: 'Sunset Stallion',
    subtitle: 'Wild stallion running through golden surf',
    imageUrl: '/assets/party-backgrounds/sunset_stallion.webp',
    fallbackGradient: 'from-[#341E12] via-[#1B1210] to-[#090607]',
    imageClass: 'brightness-[0.86] contrast-[1.05] scale-[1.02]',
    overlayGradient: 'from-black/20 via-black/10 to-[#080506]/82',
    ambientGlowClass: 'from-amber-400/22 via-orange-300/12 to-transparent',
    eqGradientClass: 'from-amber-400 via-orange-300 to-sky-200',
    particleColors: ['bg-amber-200', 'bg-orange-200', 'bg-sky-100', 'bg-white'],
    accentHex: '#FB923C',
  },
  {
    id: 'emerald_jaguar',
    name: 'Emerald Jaguar',
    subtitle: 'Stealth panther prowling emerald bamboo pool',
    imageUrl: '/assets/party-backgrounds/emerald_jaguar.webp',
    fallbackGradient: 'from-[#0B2914] via-[#07180D] to-[#030A05]',
    imageClass: 'brightness-[0.90] contrast-[1.06] scale-[1.02]',
    overlayGradient: 'from-black/16 via-transparent to-[#030905]/82',
    ambientGlowClass: 'from-emerald-500/22 via-lime-400/12 to-transparent',
    eqGradientClass: 'from-emerald-500 via-green-400 to-lime-300',
    particleColors: ['bg-emerald-300', 'bg-lime-300', 'bg-green-200', 'bg-white'],
    accentHex: '#22C55E',
  },
  {
    id: 'golden_stag',
    name: 'Golden Stag',
    subtitle: 'Shimmering gold deer in midnight stardust',
    imageUrl: '/assets/party-backgrounds/golden_stag.webp',
    fallbackGradient: 'from-[#241B0A] via-[#121118] to-[#05060C]',
    imageClass: 'brightness-[0.90] contrast-[1.06] scale-[1.03]',
    overlayGradient: 'from-black/18 via-transparent to-[#05050B]/82',
    ambientGlowClass: 'from-amber-400/22 via-yellow-300/12 to-transparent',
    eqGradientClass: 'from-amber-400 via-yellow-300 to-amber-200',
    particleColors: ['bg-amber-200', 'bg-yellow-200', 'bg-orange-200', 'bg-white'],
    accentHex: '#EAB308',
  },
  {
    id: 'crimson_petal',
    name: 'Crimson Petal',
    subtitle: 'Red flower umbrella at golden ocean sunset',
    imageUrl: '/assets/party-backgrounds/crimson_petal.webp',
    fallbackGradient: 'from-[#36111B] via-[#1D0B14] to-[#090408]',
    imageClass: 'brightness-[0.88] contrast-[1.05] scale-[1.02]',
    overlayGradient: 'from-black/18 via-transparent to-[#090408]/82',
    ambientGlowClass: 'from-rose-500/22 via-amber-400/12 to-transparent',
    eqGradientClass: 'from-red-500 via-rose-400 to-amber-300',
    particleColors: ['bg-rose-300', 'bg-red-300', 'bg-amber-200', 'bg-pink-200'],
    accentHex: '#F43F5E',
  },
  {
    id: 'royal_taj',
    name: 'Royal Taj',
    subtitle: 'Glowing crimson palace mirrored at dusk',
    imageUrl: '/assets/party-backgrounds/royal_taj.webp',
    fallbackGradient: 'from-[#0C2636] via-[#121628] to-[#060710]',
    imageClass: 'brightness-[0.90] contrast-[1.05] scale-[1.02]',
    overlayGradient: 'from-black/16 via-transparent to-[#050710]/82',
    ambientGlowClass: 'from-cyan-400/20 via-orange-400/14 to-transparent',
    eqGradientClass: 'from-cyan-400 via-orange-400 to-rose-400',
    particleColors: ['bg-cyan-200', 'bg-orange-300', 'bg-amber-200', 'bg-sky-200'],
    accentHex: '#06B6D4',
  },
  {
    id: 'clockwork_shore',
    name: 'Clockwork Shore',
    subtitle: 'Mystic jewel butterflies at crimson sunset',
    imageUrl: '/assets/party-backgrounds/clockwork_shore.webp',
    fallbackGradient: 'from-[#30141B] via-[#1B0F1A] to-[#09050B]',
    imageClass: 'brightness-[0.88] contrast-[1.05] scale-[1.02]',
    overlayGradient: 'from-black/18 via-transparent to-[#08050A]/82',
    ambientGlowClass: 'from-orange-400/20 via-teal-400/12 to-transparent',
    eqGradientClass: 'from-orange-400 via-rose-400 to-teal-300',
    particleColors: ['bg-orange-200', 'bg-teal-300', 'bg-rose-200', 'bg-amber-200'],
    accentHex: '#F97316',
  },
  {
    id: 'wild_cheetah',
    name: 'Wild Cheetah',
    subtitle: 'Sprinting cheetah on dark teal storm backdrop',
    imageUrl: '/assets/party-backgrounds/wild_cheetah.webp',
    fallbackGradient: 'from-[#0D2530] via-[#101820] to-[#06090D]',
    imageClass: 'brightness-[0.88] contrast-[1.06] scale-[1.02]',
    overlayGradient: 'from-black/18 via-transparent to-[#06090D]/82',
    ambientGlowClass: 'from-amber-400/22 via-teal-400/12 to-transparent',
    eqGradientClass: 'from-amber-400 via-orange-300 to-teal-300',
    particleColors: ['bg-amber-300', 'bg-orange-200', 'bg-teal-200', 'bg-white'],
    accentHex: '#F59E0B',
  },
  {
    id: 'golden_mustang',
    name: 'Golden Mustang',
    subtitle: 'Noble brown stallion under amber storm sky',
    imageUrl: '/assets/party-backgrounds/golden_mustang.webp',
    fallbackGradient: 'from-[#2D1C12] via-[#19110E] to-[#080605]',
    imageClass: 'brightness-[0.86] contrast-[1.05] scale-[1.02]',
    overlayGradient: 'from-black/20 via-black/10 to-[#080605]/82',
    ambientGlowClass: 'from-amber-500/20 via-orange-400/12 to-transparent',
    eqGradientClass: 'from-amber-500 via-yellow-400 to-orange-300',
    particleColors: ['bg-amber-200', 'bg-orange-200', 'bg-yellow-200', 'bg-white'],
    accentHex: '#D97706',
  },
  {
    id: 'lotus_magic',
    name: 'Lotus Magic',
    subtitle: 'Glowing twilight lotus & mystic butterflies',
    imageUrl: '/assets/party-backgrounds/lotus_magic.webp',
    fallbackGradient: 'from-[#181B36] via-[#141026] to-[#060511]',
    imageClass: 'brightness-[0.90] contrast-[1.05] scale-[1.02]',
    overlayGradient: 'from-black/16 via-transparent to-[#060510]/82',
    ambientGlowClass: 'from-amber-400/22 via-cyan-400/12 to-transparent',
    eqGradientClass: 'from-amber-400 via-pink-400 to-cyan-300',
    particleColors: ['bg-amber-200', 'bg-cyan-200', 'bg-pink-200', 'bg-yellow-200'],
    accentHex: '#FBBF24',
  },
  {
    id: 'amber_butterflies',
    name: 'Amber Butterflies',
    subtitle: 'Glowing golden wings in twilight wildflowers',
    imageUrl: '/assets/party-backgrounds/amber_butterflies.webp',
    fallbackGradient: 'from-[#0E1E2B] via-[#131420] to-[#06080E]',
    imageClass: 'brightness-[0.90] contrast-[1.06] scale-[1.02]',
    overlayGradient: 'from-black/16 via-transparent to-[#06080E]/82',
    ambientGlowClass: 'from-amber-400/22 via-sky-400/12 to-transparent',
    eqGradientClass: 'from-amber-400 via-orange-400 to-sky-300',
    particleColors: ['bg-amber-300', 'bg-orange-200', 'bg-sky-200', 'bg-yellow-200'],
    accentHex: '#F59E0B',
  },
  {
    id: 'violet_wave',
    name: 'Violet Wave',
    subtitle: 'Golden sunset crest & deep purple tide',
    imageUrl: '/assets/party-backgrounds/violet_wave.webp',
    fallbackGradient: 'from-[#28153E] via-[#180E30] to-[#080514]',
    imageClass: 'brightness-[0.88] contrast-[1.05] scale-[1.02]',
    overlayGradient: 'from-black/18 via-transparent to-[#080514]/82',
    ambientGlowClass: 'from-violet-500/22 via-orange-400/12 to-transparent',
    eqGradientClass: 'from-violet-400 via-purple-400 to-amber-300',
    particleColors: ['bg-violet-300', 'bg-amber-200', 'bg-purple-300', 'bg-white'],
    accentHex: '#8B5CF6',
  },
  {
    id: 'sparkle_beach',
    name: 'Sparkle Beach',
    subtitle: 'Glittering pink sand trail to turquoise sea',
    imageUrl: '/assets/party-backgrounds/sparkle_beach.webp',
    fallbackGradient: 'from-[#182936] via-[#1F1729] to-[#090711]',
    imageClass: 'brightness-[0.84] contrast-[1.04] scale-[1.02]',
    overlayGradient: 'from-black/22 via-black/12 to-[#090710]/84',
    ambientGlowClass: 'from-pink-400/20 via-cyan-300/14 to-transparent',
    eqGradientClass: 'from-pink-400 via-rose-300 to-cyan-300',
    particleColors: ['bg-pink-200', 'bg-cyan-200', 'bg-rose-200', 'bg-white'],
    accentHex: '#EC4899',
  },
  {
    id: 'prism_lion',
    name: 'Prism Lion',
    subtitle: 'Geometric crystal lion on mountain summit',
    imageUrl: '/assets/party-backgrounds/prism_lion.webp',
    fallbackGradient: 'from-[#17283D] via-[#1B1829] to-[#080812]',
    imageClass: 'brightness-[0.86] contrast-[1.05] scale-[1.02]',
    overlayGradient: 'from-black/22 via-black/10 to-[#080812]/84',
    ambientGlowClass: 'from-amber-400/20 via-sky-400/14 to-transparent',
    eqGradientClass: 'from-amber-400 via-sky-400 to-purple-400',
    particleColors: ['bg-amber-200', 'bg-sky-200', 'bg-purple-200', 'bg-white'],
    accentHex: '#38BDF8',
  },
  {
    id: 'aurora_unicorn',
    name: 'Aurora Unicorn',
    subtitle: 'Starlight unicorn beneath violet aurora sky',
    imageUrl: '/assets/party-backgrounds/aurora_unicorn.webp',
    fallbackGradient: 'from-[#281345] via-[#1A0D30] to-[#090414]',
    imageClass: 'brightness-[0.88] contrast-[1.05] scale-[1.02]',
    overlayGradient: 'from-black/18 via-transparent to-[#080412]/82',
    ambientGlowClass: 'from-purple-500/22 via-emerald-300/12 to-transparent',
    eqGradientClass: 'from-purple-400 via-pink-400 to-emerald-300',
    particleColors: ['bg-purple-200', 'bg-pink-200', 'bg-emerald-200', 'bg-white'],
    accentHex: '#A855F7',
  },
  {
    id: 'lilac_fairy',
    name: 'Lilac Fairy',
    subtitle: 'Pastel unicorn & lavender fairy dream',
    imageUrl: '/assets/party-backgrounds/lilac_fairy.webp',
    fallbackGradient: 'from-[#2A1B3D] via-[#1C122B] to-[#0A0614]',
    imageClass: 'brightness-[0.82] contrast-[1.04] scale-[1.02]',
    overlayGradient: 'from-black/24 via-black/12 to-[#090612]/84',
    ambientGlowClass: 'from-purple-400/20 via-pink-300/14 to-transparent',
    eqGradientClass: 'from-purple-400 via-fuchsia-300 to-pink-300',
    particleColors: ['bg-purple-200', 'bg-pink-200', 'bg-violet-200', 'bg-white'],
    accentHex: '#C084FC',
  },
  {
    id: 'moonlight_teddy',
    name: 'Moonlight Teddy',
    subtitle: 'Cozy plush bear under twilight crescent moon',
    imageUrl: '/assets/party-backgrounds/moonlight_teddy.webp',
    fallbackGradient: 'from-[#2F1B2E] via-[#1C1124] to-[#0A0611]',
    imageClass: 'brightness-[0.84] contrast-[1.04] scale-[1.02]',
    overlayGradient: 'from-black/22 via-black/10 to-[#090610]/84',
    ambientGlowClass: 'from-pink-400/20 via-amber-300/12 to-transparent',
    eqGradientClass: 'from-pink-400 via-purple-300 to-amber-200',
    particleColors: ['bg-pink-200', 'bg-amber-200', 'bg-purple-200', 'bg-white'],
    accentHex: '#F472B6',
  },
  {
    id: 'bubble_bears',
    name: 'Bubble Bears',
    subtitle: 'Sweet bear couple in glowing blue bubbles',
    imageUrl: '/assets/party-backgrounds/bubble_bears.webp',
    fallbackGradient: 'from-[#102B42] via-[#101C33] to-[#060B17]',
    imageClass: 'brightness-[0.84] contrast-[1.04] scale-[1.02]',
    overlayGradient: 'from-black/24 via-black/12 to-[#060B16]/84',
    ambientGlowClass: 'from-sky-400/22 via-pink-300/14 to-transparent',
    eqGradientClass: 'from-sky-400 via-cyan-300 to-pink-300',
    particleColors: ['bg-sky-200', 'bg-pink-200', 'bg-cyan-200', 'bg-white'],
    accentHex: '#38BDF8',
  },
  {
    id: 'mint_kittens',
    name: 'Mint Kittens',
    subtitle: 'Three fluffy white kittens on mint teal',
    imageUrl: '/assets/party-backgrounds/mint_kittens.webp',
    fallbackGradient: 'from-[#123032] via-[#0E1E24] to-[#060D11]',
    imageClass: 'brightness-[0.83] contrast-[1.04] scale-[1.02]',
    overlayGradient: 'from-black/24 via-black/12 to-[#060D11]/84',
    ambientGlowClass: 'from-teal-300/20 via-cyan-300/12 to-transparent',
    eqGradientClass: 'from-teal-300 via-cyan-300 to-emerald-200',
    particleColors: ['bg-teal-200', 'bg-cyan-200', 'bg-pink-200', 'bg-white'],
    accentHex: '#2DD4BF',
  },
  {
    id: 'daisy_kitten',
    name: 'Daisy Kitten',
    subtitle: 'Soft white kitten with pink bow & daisy',
    imageUrl: '/assets/party-backgrounds/daisy_kitten.webp',
    fallbackGradient: 'from-[#16302B] via-[#101E20] to-[#060C0E]',
    imageClass: 'brightness-[0.83] contrast-[1.04] scale-[1.02]',
    overlayGradient: 'from-black/24 via-black/12 to-[#060C0E]/84',
    ambientGlowClass: 'from-emerald-300/20 via-pink-300/12 to-transparent',
    eqGradientClass: 'from-emerald-300 via-teal-300 to-pink-300',
    particleColors: ['bg-emerald-200', 'bg-pink-200', 'bg-yellow-200', 'bg-white'],
    accentHex: '#34D399',
  },
];

export const VALID_PARTY_BACKGROUND_THEMES = new Set<string>(
  PARTY_BACKGROUND_CATALOG.map((item) => item.id)
);

export function isValidPartyBackgroundTheme(value: unknown): value is PartyBackgroundTheme {
  return typeof value === 'string' && VALID_PARTY_BACKGROUND_THEMES.has(value);
}

interface PartyRoomAtmosphereProps {
  isMusicPlaying?: boolean;
  theme?: PartyBackgroundTheme;
  customBackgroundUrl?: string | null;
  hostAvatar?: string;
}

const FLOATING_PARTICLES = [
  { top: '16%', left: '12%', size: 'w-1 h-1', dur: '4.4s' },
  { top: '24%', left: '84%', size: 'w-1.5 h-1.5', dur: '5.4s' },
  { top: '38%', left: '9%', size: 'w-1 h-1', dur: '3.9s' },
  { top: '44%', left: '91%', size: 'w-1.5 h-1.5', dur: '6.2s' },
  { top: '58%', left: '16%', size: 'w-1 h-1', dur: '4.8s' },
  { top: '67%', left: '82%', size: 'w-1 h-1', dur: '5.6s' },
];

export const PartyRoomAtmosphere: React.FC<PartyRoomAtmosphereProps> = ({
  isMusicPlaying = true,
  theme = DEFAULT_PARTY_BACKGROUND_THEME,
  customBackgroundUrl,
}) => {
  const [customImageError, setCustomImageError] = useState(false);
  const [themeImageError, setThemeImageError] = useState(false);
  const { tier: networkTier } = useSmartNetworkMode();
  const isLightMode = networkTier === 'weak_4g' || networkTier === 'very_weak' || networkTier === 'offline';

  const activeConfig =
    PARTY_BACKGROUND_CATALOG.find((item) => item.id === theme) || PARTY_BACKGROUND_CATALOG[0];

  const trimmedCustomUrl =
    typeof customBackgroundUrl === 'string' ? customBackgroundUrl.trim() : '';
  const isCustomActive = Boolean(trimmedCustomUrl) && !customImageError;
  const resolvedImageSrc = isCustomActive ? trimmedCustomUrl : activeConfig.imageUrl;

  useEffect(() => {
    setCustomImageError(false);
  }, [trimmedCustomUrl]);

  useEffect(() => {
    setThemeImageError(false);
  }, [theme, activeConfig.imageUrl]);

  return (
    <div
      data-keep-dark="true"
      className="absolute inset-0 pointer-events-none overflow-hidden z-0 select-none bg-[#070311]"
    >
      {/* Curated dark fallback gradient (guarantees zero blank/broken background) */}
      <div
        className={`absolute inset-0 bg-gradient-to-b ${activeConfig.fallbackGradient} transition-colors duration-700`}
      />

      {/* ACTIVE BACKGROUND ARTWORK LAYER (Custom Gallery Photo or WebP Themes) */}
      <div className="absolute inset-0 overflow-hidden">
        {resolvedImageSrc && !(isCustomActive ? customImageError : themeImageError) && (
          <img
            key={`${isCustomActive ? 'custom' : activeConfig.id}-${resolvedImageSrc.slice(0, 80)}`}
            src={resolvedImageSrc}
            alt={isCustomActive ? 'Custom Party Room Background' : activeConfig.name}
            decoding="async"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            onError={() => {
              if (isCustomActive) {
                setCustomImageError(true);
              } else {
                setThemeImageError(true);
              }
            }}
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
              isCustomActive ? 'brightness-[0.88] contrast-[1.04]' : activeConfig.imageClass
            }`}
          />
        )}

        {/* Balanced top/bottom readability scrim so seats & chat stay crystal clear */}
        <div
          className={`absolute inset-0 bg-gradient-to-b ${
            isCustomActive ? 'from-black/35 via-black/15 to-black/80' : activeConfig.overlayGradient
          } transition-all duration-700`}
        />
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
      </div>

      {/* THEME-MATCHED AMBIENT STAGE LIGHTING (disabled blur on weak/budget links to keep 60fps smooth) */}
      {!isLightMode && (
        <div
          className={`absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-lg h-72 bg-gradient-to-b ${activeConfig.ambientGlowClass} blur-3xl opacity-75 transition-all duration-700`}
        />
      )}

      {/* Subtle Theme-Matched Audio Equalizer Behind Host Seat */}
      <div className="absolute top-14 left-1/2 -translate-x-1/2 w-64 h-14 flex items-end justify-between px-6 opacity-25">
        {[24, 45, 68, 92, 54, 78, 36, 85, 96, 62, 48, 88, 70, 52, 34, 65, 82, 40].map((h, i) => (
          <div
            key={i}
            className={`w-1 rounded-full bg-gradient-to-t ${activeConfig.eqGradientClass}`}
            style={{
              height: isMusicPlaying ? `${h}%` : '18%',
              animation:
                isMusicPlaying && !isLightMode
                  ? `bounce ${0.65 + (i % 5) * 0.15}s infinite alternate ease-in-out`
                  : 'none',
              animationDelay: `${(i * 0.08).toFixed(2)}s`,
            }}
          />
        ))}
      </div>

      {/* Delicate Theme-Matched Floating Atmospheric Particles (paused in lightweight network mode) */}
      {!isLightMode && (
        <div className="absolute inset-0">
          {FLOATING_PARTICLES.map((pt, i) => {
            const colorClass = activeConfig.particleColors[i % activeConfig.particleColors.length];
            return (
              <div
                key={i}
                className={`absolute rounded-full ${pt.size} ${colorClass} shadow-[0_0_8px_currentColor] animate-float-heart opacity-55`}
                style={{
                  top: pt.top,
                  left: pt.left,
                  animationDuration: pt.dur,
                  animationDelay: `${i * 0.45}s`,
                }}
              />
            );
          })}
        </div>
      )}
    </div>
  );
};
