"use client";

import { useState, useEffect, useRef } from "react";
import Navigation from "@/components/navigation";

// 📸 ข้อมูลรูปภาพนักขับความละเอียดสูงแบบ 4K/Ultra-HD (Formula1.com CDN)
const DRIVER_IMAGES = {
  ANT: "https://media.formula1.com/image/upload/c_lfill,w_2560/q_auto:best/d_common:f1:2026:fallback:driver:2026fallbackdriverright.webp/v1740000001/common/f1/2026/mercedes/andant01/2026mercedesandant01right.webp",
  RUS: "https://media.formula1.com/image/upload/c_lfill,w_2560/q_auto:best/d_common:f1:2026:fallback:driver:2026fallbackdriverright.webp/v1740000001/common/f1/2026/mercedes/georus01/2026mercedesgeorus01right.webp",
  HAM: "https://media.formula1.com/image/upload/c_lfill,w_2560/q_auto:best/d_common:f1:2026:fallback:driver:2026fallbackdriverright.webp/v1740000001/common/f1/2026/ferrari/lewham01/2026ferrarilewham01right.webp",
  NOR: "https://media.formula1.com/image/upload/c_lfill,w_2560/q_auto:best/d_common:f1:2026:fallback:driver:2026fallbackdriverright.webp/v1740000001/common/f1/2026/mclaren/lannor01/2026mclarenlannor01right.webp",
  LEC: "https://media.formula1.com/image/upload/c_lfill,w_2560/q_auto:best/d_common:f1:2026:fallback:driver:2026fallbackdriverright.webp/v1740000001/common/f1/2026/ferrari/chalec01/2026ferrarichalec01right.webp",
  VER: "https://media.formula1.com/image/upload/c_lfill,w_2560/q_auto:best/d_common:f1:2026:fallback:driver:2026fallbackdriverright.webp/v1740000001/common/f1/2026/redbullracing/maxver01/2026redbullracingmaxver01right.webp",
  PIA: "https://media.formula1.com/image/upload/c_lfill,w_2560/q_auto:best/d_common:f1:2026:fallback:driver:2026fallbackdriverright.webp/v1740000001/common/f1/2026/mclaren/oscpia01/2026mclarenoscpia01right.webp",
  HAD: "https://media.formula1.com/image/upload/c_lfill,w_2560/q_auto:best/d_common:f1:2026:fallback:driver:2026fallbackdriverright.webp/v1740000001/common/f1/2026/redbullracing/isahad01/2026redbullracingisahad01right.webp",
  LAW: "https://media.formula1.com/image/upload/c_lfill,w_2560/q_auto:best/d_common:f1:2026:fallback:driver:2026fallbackdriverright.webp/v1740000001/common/f1/2026/redbullracing/lialaw01/2026redbullracinglialaw01right.webp",
  GAS: "https://media.formula1.com/image/upload/c_lfill,w_2560/q_auto:best/d_common:f1:2026:fallback:driver:2026fallbackdriverright.webp/v1740000001/common/f1/2026/alpine/piegas01/2026alpinepiegas01right.webp",
  LIN: "https://media.formula1.com/image/upload/c_lfill,w_2560/q_auto:best/d_common:f1:2026:fallback:driver:2026fallbackdriverright.webp/v1740000001/common/f1/2026/racingbulls/arvlin01/2026racingbullsarvlin01right.webp",
  COL: "https://media.formula1.com/image/upload/c_lfill,w_2560/q_auto:best/d_common:f1:2026:fallback:driver:2026fallbackdriverright.webp/v1740000001/common/f1/2026/alpine/fracol01/2026alpinefracol01right.webp",
  BEA: "https://media.formula1.com/image/upload/c_lfill,w_2560/q_auto:best/d_common:f1:2026:fallback:driver:2026fallbackdriverright.webp/v1740000001/common/f1/2026/haasf1team/olibea01/2026haasf1teamolibea01right.webp",
  BOR: "https://media.formula1.com/image/upload/c_lfill,w_2560/q_auto:best/d_common:f1:2026:fallback:driver:2026fallbackdriverright.webp/v1740000001/common/f1/2026/audi/gabbor01/2026audigabbor01right.webp",
  HUL: "https://media.formula1.com/image/upload/c_lfill,w_2560/q_auto:best/d_common:f1:2026:fallback:driver:2026fallbackdriverright.webp/v1740000001/common/f1/2026/audi/nichul01/2026audinichul01right.webp",
  SAI: "https://media.formula1.com/image/upload/c_lfill,w_2560/q_auto:best/d_common:f1:2026:fallback:driver:2026fallbackdriverright.webp/v1740000001/common/f1/2026/williams/carsai01/2026williamscarsai01right.webp",
  ALB: "https://media.formula1.com/image/upload/c_lfill,w_2560/q_auto:best/d_common:f1:2026:fallback:driver:2026fallbackdriverright.webp/v1740000001/common/f1/2026/williams/alealb01/2026williamsalealb01right.webp",
  OCO: "https://media.formula1.com/image/upload/c_lfill,w_2560/q_auto:best/d_common:f1:2026:fallback:driver:2026fallbackdriverright.webp/v1740000001/common/f1/2026/haasf1team/estoco01/2026haasf1teamestoco01right.webp",
  ALO: "https://media.formula1.com/image/upload/c_lfill,w_2560/q_auto:best/d_common:f1:2026:fallback:driver:2026fallbackdriverright.webp/v1740000001/common/f1/2026/astonmartin/feralo01/2026astonmartinferalo01right.webp",
  TSU: "https://media.formula1.com/image/upload/c_lfill,w_2560/q_auto:best/d_common:f1:2026:fallback:driver:2026fallbackdriverright.webp/v1740000001/common/f1/2026/racingbulls/yuktsu01/2026racingbullsyuktsu01right.webp",
  STR: "https://media.formula1.com/image/upload/c_lfill,w_2560/q_auto:best/d_common:f1:2026:fallback:driver:2026fallbackdriverright.webp/v1740000001/common/f1/2026/astonmartin/lanstr01/2026astonmartinlanstr01right.webp",
  BOT: "https://media.formula1.com/image/upload/c_lfill,w_2560/q_auto:best/d_common:f1:2026:fallback:driver:2026fallbackdriverright.webp/v1740000001/common/f1/2026/cadillac/valbot01/2026cadillacvalbot01right.webp",
  PER: "https://media.formula1.com/image/upload/c_lfill,w_2560/q_auto:best/d_common:f1:2026:fallback:driver:2026fallbackdriverright.webp/v1740000001/common/f1/2026/cadillac/serper01/2026cadillacserper01right.webp"
};

// ข้อมูลสนามแข่ง F1 ฤดูกาล 2026
const LEGACY_F1_2026_CALENDAR = [
  {
    round: "ROUND 01",
    country: "Australia",
    flag: "🇦🇺",
    grandPrix: "Australian Grand Prix 2026",
    circuit: "Albert Park Circuit",
    circuitImage: "https://media.formula1.com/image/upload/f_auto/q_auto:best/v1677244975/content/dam/fom-website/2018-redesign-assets/Circuit%20maps%2016x9/Australia_Circuit.png",
    date: "06 - 08 MAR",
    localTime: "15:00 AEST",
    thaiTime: "11:00 น. (เวลาไทย)",
    completed: true,
    length: "5.278 km",
    turns: 14,
    laps: 58,
    lapRecord: "1:19.813 (Charles Leclerc)",
    gallery: [
      "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=3840&q=100",
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=3840&q=100"
    ],
    top3: [
      { pos: "1ST", code: "RUS", driver: "George Russell", team: "Mercedes", time: "1:24:12.420", isWinner: true },
      { pos: "2ND", code: "ANT", driver: "Kimi Antonelli", team: "Mercedes", time: "+3.210", isWinner: false },
      { pos: "3RD", code: "LEC", driver: "Charles Leclerc", team: "Ferrari", time: "+12.450", isWinner: false },
    ]
  },
  {
    round: "ROUND 02",
    country: "China",
    flag: "🇨🇳",
    grandPrix: "Chinese Grand Prix 2026",
    circuit: "Shanghai International Circuit",
    circuitImage: "https://media.formula1.com/image/upload/f_auto/q_auto:best/v1677244975/content/dam/fom-website/2018-redesign-assets/Circuit%20maps%2016x9/China_Circuit.png",
    date: "13 - 15 MAR",
    localTime: "15:00 CST",
    thaiTime: "14:00 น. (เวลาไทย)",
    completed: true,
    length: "5.451 km",
    turns: 16,
    laps: 56,
    lapRecord: "1:32.238 (Michael Schumacher)",
    gallery: [
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=3840&q=100",
      "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=3840&q=100"
    ],
    top3: [
      { pos: "1ST", code: "ANT", driver: "Kimi Antonelli", team: "Mercedes", time: "1:33:15.607", isWinner: true },
      { pos: "2ND", code: "RUS", driver: "George Russell", team: "Mercedes", time: "+5.515", isWinner: false },
      { pos: "3RD", code: "HAM", driver: "Lewis Hamilton", team: "Ferrari", time: "+25.267", isWinner: false },
    ]
  },
  {
    round: "ROUND 03",
    country: "Japan",
    flag: "🇯🇵",
    grandPrix: "Japanese Grand Prix 2026",
    circuit: "Suzuka Circuit",
    circuitImage: "https://media.formula1.com/image/upload/f_auto/q_auto:best/v1677244975/content/dam/fom-website/2018-redesign-assets/Circuit%20maps%2016x9/Japan_Circuit.png",
    date: "27 - 29 MAR",
    localTime: "14:00 JST",
    thaiTime: "12:00 น. (เวลาไทย)",
    completed: true,
    length: "5.807 km",
    turns: 18,
    laps: 53,
    lapRecord: "1:30.983 (Lewis Hamilton)",
    gallery: [
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=3840&q=100",
      "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=3840&q=100"
    ],
    top3: [
      { pos: "1ST", code: "ANT", driver: "Kimi Antonelli", team: "Mercedes", time: "1:28:44.112", isWinner: true },
      { pos: "2ND", code: "PIA", driver: "Oscar Piastri", team: "McLaren", time: "+1.890", isWinner: false },
      { pos: "3RD", code: "LEC", driver: "Charles Leclerc", team: "Ferrari", time: "+8.330", isWinner: false },
    ]
  },
  {
    round: "ROUND 04",
    country: "Miami",
    flag: "🇺🇸",
    grandPrix: "Miami Grand Prix 2026",
    circuit: "Miami International Autodrome",
    circuitImage: "https://media.formula1.com/image/upload/f_auto/q_auto:best/v1677244975/content/dam/fom-website/2018-redesign-assets/Circuit%20maps%2016x9/Miami_Circuit.png",
    date: "01 - 03 MAY",
    localTime: "16:00 EDT",
    thaiTime: "03:00 น. (+1 วัน / เวลาไทย)",
    completed: true,
    length: "5.412 km",
    turns: 19,
    laps: 57,
    lapRecord: "1:29.708 (Max Verstappen)",
    gallery: [
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=3840&q=100",
      "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=3840&q=100"
    ],
    top3: [
      { pos: "1ST", code: "ANT", driver: "Kimi Antonelli", team: "Mercedes", time: "1:30:22.500", isWinner: true },
      { pos: "2ND", code: "NOR", driver: "Lando Norris", team: "McLaren", time: "+4.120", isWinner: false },
      { pos: "3RD", code: "PIA", driver: "Oscar Piastri", team: "McLaren", time: "+11.050", isWinner: false },
    ]
  },
  {
    round: "ROUND 05",
    country: "Canada",
    flag: "🇨🇦",
    grandPrix: "Canadian Grand Prix 2026",
    circuit: "Circuit Gilles-Villeneuve",
    circuitImage: "https://media.formula1.com/image/upload/f_auto/q_auto:best/v1677244975/content/dam/fom-website/2018-redesign-assets/Circuit%20maps%2016x9/Canada_Circuit.png",
    date: "22 - 24 MAY",
    localTime: "16:00 EDT",
    thaiTime: "03:00 น. (+1 วัน / เวลาไทย)",
    completed: true,
    length: "4.361 km",
    turns: 14,
    laps: 70,
    lapRecord: "1:13.078 (Valtteri Bottas)",
    gallery: [
      "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=3840&q=100"
    ],
    top3: [
      { pos: "1ST", code: "ANT", driver: "Kimi Antonelli", team: "Mercedes", time: "1:35:01.880", isWinner: true },
      { pos: "2ND", code: "HAM", driver: "Lewis Hamilton", team: "Ferrari", time: "+0.845", isWinner: false },
      { pos: "3RD", code: "VER", driver: "Max Verstappen", team: "Red Bull", time: "+6.402", isWinner: false },
    ]
  },
  {
    round: "ROUND 06",
    country: "Monaco",
    flag: "🇲🇨",
    grandPrix: "Monaco Grand Prix 2026",
    circuit: "Circuit de Monaco",
    circuitImage: "https://media.formula1.com/image/upload/f_auto/q_auto:best/v1677244975/content/dam/fom-website/2018-redesign-assets/Circuit%20maps%2016x9/Monaco_Circuit.png",
    date: "05 - 07 JUN",
    localTime: "15:00 CEST",
    thaiTime: "20:00 น. (เวลาไทย)",
    completed: true,
    length: "3.337 km",
    turns: 19,
    laps: 78,
    lapRecord: "1:12.909 (Lewis Hamilton)",
    gallery: [
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=3840&q=100",
      "https://images.unsplash.com/photo-1508974239320-0a029497e820?auto=format&fit=crop&w=3840&q=100"
    ],
    top3: [
      { pos: "1ST", code: "ANT", driver: "Kimi Antonelli", team: "Mercedes", time: "1:41:16.230", isWinner: true },
      { pos: "2ND", code: "HAM", driver: "Lewis Hamilton", team: "Ferrari", time: "+2.110", isWinner: false },
      { pos: "3RD", code: "GAS", driver: "Pierre Gasly", team: "Alpine", time: "+18.990", isWinner: false },
    ]
  },
  {
    round: "ROUND 07",
    country: "Spain",
    flag: "🇪🇸",
    grandPrix: "Barcelona-Catalunya Grand Prix 2026",
    circuit: "Circuit de Barcelona-Catalunya",
    circuitImage: "https://media.formula1.com/image/upload/f_auto/q_auto:best/v1677244975/content/dam/fom-website/2018-redesign-assets/Circuit%20maps%2016x9/Spain_Circuit.png",
    date: "12 - 14 JUN",
    localTime: "15:00 CEST",
    thaiTime: "20:00 น. (เวลาไทย)",
    completed: true,
    length: "4.657 km",
    turns: 14,
    laps: 66,
    lapRecord: "1:16.330 (Max Verstappen)",
    gallery: [
      "https://images.unsplash.com/photo-1541348263662-e08266f92f3a?auto=format&fit=crop&w=3840&q=100"
    ],
    top3: [
      { pos: "1ST", code: "HAM", driver: "Lewis Hamilton", team: "Ferrari", time: "1:29:08.777", isWinner: true },
      { pos: "2ND", code: "RUS", driver: "George Russell", team: "Mercedes", time: "+3.901", isWinner: false },
      { pos: "3RD", code: "NOR", driver: "Lando Norris", team: "McLaren", time: "+14.520", isWinner: false },
    ]
  },
  {
    round: "ROUND 08",
    country: "Austria",
    flag: "🇦🇹",
    grandPrix: "Austrian Grand Prix 2026",
    circuit: "Red Bull Ring",
    circuitImage: "https://media.formula1.com/image/upload/f_auto/q_auto:best/v1677244975/content/dam/fom-website/2018-redesign-assets/Circuit%20maps%2016x9/Austria_Circuit.png",
    date: "26 - 28 JUN",
    localTime: "15:00 CEST",
    thaiTime: "20:00 น. (เวลาไทย)",
    completed: true,
    length: "4.318 km",
    turns: 10,
    laps: 71,
    lapRecord: "1:05.619 (Carlos Sainz)",
    gallery: [
      "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=3840&q=100"
    ],
    top3: [
      { pos: "1ST", code: "RUS", driver: "George Russell", team: "Mercedes", time: "1:24:22.990", isWinner: true },
      { pos: "2ND", code: "VER", driver: "Max Verstappen", team: "Red Bull", time: "+1.988", isWinner: false },
      { pos: "3RD", code: "ANT", driver: "Kimi Antonelli", team: "Mercedes", time: "+7.610", isWinner: false },
    ]
  },
  {
    round: "ROUND 09",
    country: "Great Britain",
    flag: "🇬🇧",
    grandPrix: "British Grand Prix 2026",
    circuit: "Silverstone Circuit",
    circuitImage: "https://media.formula1.com/image/upload/f_auto/q_auto:best/v1677244975/content/dam/fom-website/2018-redesign-assets/Circuit%20maps%2016x9/Great_Britain_Circuit.png",
    date: "03 - 05 JUL",
    localTime: "15:00 BST",
    thaiTime: "21:00 น. (เวลาไทย)",
    completed: true,
    length: "5.891 km",
    turns: 18,
    laps: 52,
    lapRecord: "1:27.097 (Max Verstappen)",
    gallery: [
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=3840&q=100"
    ],
    top3: [
      { pos: "1ST", code: "LEC", driver: "Charles Leclerc", team: "Ferrari", time: "1:22:39.005", isWinner: true },
      { pos: "2ND", code: "RUS", driver: "George Russell", team: "Mercedes", time: "+4.410", isWinner: false },
      { pos: "3RD", code: "HAM", driver: "Lewis Hamilton", team: "Ferrari", time: "+9.120", isWinner: false },
    ]
  },
  {
    round: "ROUND 10",
    country: "Belgium",
    flag: "🇧🇪",
    grandPrix: "Belgian Grand Prix 2026",
    circuit: "Circuit de Spa-Francorchamps",
    circuitImage: "https://media.formula1.com/image/upload/f_auto/q_auto:best/v1677244975/content/dam/fom-website/2018-redesign-assets/Circuit%20maps%2016x9/Belgium_Circuit.png",
    date: "17 - 19 JUL",
    localTime: "15:00 CEST",
    thaiTime: "20:00 น. (เวลาไทย)",
    completed: true,
    length: "7.004 km",
    turns: 19,
    laps: 44,
    lapRecord: "1:46.286 (Valtteri Bottas)",
    gallery: [
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=3840&q=100"
    ],
    top3: [
      { pos: "1ST", code: "ANT", driver: "Kimi Antonelli", team: "Mercedes", time: "1:25:56.300", isWinner: true },
      { pos: "2ND", code: "LEC", driver: "Charles Leclerc", team: "Ferrari", time: "+2.890", isWinner: false },
      { pos: "3RD", code: "VER", driver: "Max Verstappen", team: "Red Bull", time: "+11.450", isWinner: false },
    ]
  },
  {
    round: "ROUND 11",
    country: "Hungary",
    flag: "🇭🇺",
    grandPrix: "Hungarian Grand Prix 2026",
    circuit: "Hungaroring",
    circuitImage: "https://media.formula1.com/image/upload/f_auto/q_auto:best/v1677244975/content/dam/fom-website/2018-redesign-assets/Circuit%20maps%2016x9/Hungary_Circuit.png",
    date: "24 - 26 JUL",
    localTime: "15:00 CEST",
    thaiTime: "20:00 น. (เวลาไทย)",
    completed: true,
    length: "4.381 km",
    turns: 14,
    laps: 70,
    lapRecord: "1:16.627 (Lewis Hamilton)",
    gallery: [
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=3840&q=100"
    ],
    top3: [
      { pos: "1ST", code: "NOR", driver: "Lando Norris", team: "McLaren", time: "1:35:40.110", isWinner: true },
      { pos: "2ND", code: "VER", driver: "Max Verstappen", team: "Red Bull", time: "+6.220", isWinner: false },
      { pos: "3RD", code: "ANT", driver: "Kimi Antonelli", team: "Mercedes", time: "+13.080", isWinner: false },
    ]
  },
  {
    round: "ROUND 12",
    country: "Netherlands",
    flag: "🇳🇱",
    grandPrix: "Dutch Grand Prix 2026",
    circuit: "Circuit Zandvoort",
    circuitImage: "https://media.formula1.com/image/upload/f_auto/q_auto:best/v1677244975/content/dam/fom-website/2018-redesign-assets/Circuit%20maps%2016x9/Netherlands_Circuit.png",
    date: "21 - 23 AUG",
    localTime: "15:00 CEST",
    thaiTime: "20:00 น. (เวลาไทย)",
    completed: true,
    length: "4.259 km",
    turns: 14,
    laps: 72,
    lapRecord: "1:11.097 (Lewis Hamilton)",
    gallery: [
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=3840&q=100"
    ],
    top3: [
      { pos: "1ST", code: "NOR", driver: "Lando Norris", team: "McLaren", time: "1:30:45.519", isWinner: true },
      { pos: "2ND", code: "ANT", driver: "Kimi Antonelli", team: "Mercedes", time: "+2.412", isWinner: false },
      { pos: "3RD", code: "RUS", driver: "George Russell", team: "Mercedes", time: "+8.995", isWinner: false },
    ]
  },
  {
    round: "ROUND 13",
    country: "Italy",
    flag: "🇮🇹",
    grandPrix: "Italian Grand Prix 2026",
    circuit: "Autodromo Nazionale Monza",
    circuitImage: "https://media.formula1.com/image/upload/f_auto/q_auto:best/v1677244975/content/dam/fom-website/2018-redesign-assets/Circuit%20maps%2016x9/Italy_Circuit.png",
    date: "04 - 06 SEP",
    localTime: "15:00 CEST",
    thaiTime: "20:00 น. (เวลาไทย)",
    completed: false,
    isCurrentUpcoming: true,
    length: "5.793 km",
    turns: 11,
    laps: 53,
    lapRecord: "1:21.046 (Rubens Barrichello)",
    gallery: [
      "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=3840&q=100",
      "https://images.unsplash.com/photo-1541348263662-e08266f92f3a?auto=format&fit=crop&w=3840&q=100"
    ],
    top3: null
  },
  {
    round: "ROUND 14",
    country: "Azerbaijan",
    flag: "🇦🇿",
    grandPrix: "Azerbaijan Grand Prix 2026",
    circuit: "Baku City Circuit",
    circuitImage: "https://media.formula1.com/image/upload/f_auto/q_auto:best/v1677244975/content/dam/fom-website/2018-redesign-assets/Circuit%20maps%2016x9/Baku_Circuit.png",
    date: "18 - 20 SEP",
    localTime: "15:00 AZT",
    thaiTime: "18:00 น. (เวลาไทย)",
    completed: false,
    length: "6.003 km",
    turns: 20,
    laps: 51,
    lapRecord: "1:43.009 (Charles Leclerc)",
    gallery: [
      "https://images.unsplash.com/photo-1508974239320-0a029497e820?auto=format&fit=crop&w=3840&q=100"
    ],
    top3: null
  },
  {
    round: "ROUND 15",
    country: "Singapore",
    flag: "🇸🇬",
    grandPrix: "Singapore Grand Prix 2026",
    circuit: "Marina Bay Street Circuit",
    circuitImage: "https://media.formula1.com/image/upload/f_auto/q_auto:best/v1677244975/content/dam/fom-website/2018-redesign-assets/Circuit%20maps%2016x9/Singapore_Circuit.png",
    date: "02 - 04 OCT",
    localTime: "20:00 SGT",
    thaiTime: "19:00 น. (เวลาไทย)",
    completed: false,
    length: "4.940 km",
    turns: 19,
    laps: 62,
    lapRecord: "1:35.867 (Lewis Hamilton)",
    gallery: [
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=3840&q=100"
    ],
    top3: null
  },
  {
    round: "ROUND 16",
    country: "United States",
    flag: "🇺🇸",
    grandPrix: "United States Grand Prix 2026",
    circuit: "Circuit of The Americas",
    circuitImage: "https://media.formula1.com/image/upload/f_auto/q_auto:best/v1677244975/content/dam/fom-website/2018-redesign-assets/Circuit%20maps%2016x9/USA_Circuit.png",
    date: "16 - 18 OCT",
    localTime: "14:00 CDT",
    thaiTime: "02:00 น. (+1 วัน / เวลาไทย)",
    completed: false,
    length: "5.513 km",
    turns: 20,
    laps: 56,
    lapRecord: "1:36.169 (Charles Leclerc)",
    gallery: [
      "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=3840&q=100"
    ],
    top3: null
  },
  {
    round: "ROUND 17",
    country: "Mexico",
    flag: "🇲🇽",
    grandPrix: "Mexico City Grand Prix 2026",
    circuit: "Autódromo Hermanos Rodríguez",
    circuitImage: "https://media.formula1.com/image/upload/f_auto/q_auto:best/v1677244975/content/dam/fom-website/2018-redesign-assets/Circuit%20maps%2016x9/Mexico_Circuit.png",
    date: "23 - 25 OCT",
    localTime: "14:00 CST",
    thaiTime: "03:00 น. (+1 วัน / เวลาไทย)",
    completed: false,
    length: "4.304 km",
    turns: 17,
    laps: 71,
    lapRecord: "1:17.774 (Valtteri Bottas)",
    gallery: [
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=3840&q=100"
    ],
    top3: null
  },
  {
    round: "ROUND 18",
    country: "Brazil",
    flag: "🇧🇷",
    grandPrix: "São Paulo Grand Prix 2026",
    circuit: "Autódromo José Carlos Pace",
    circuitImage: "https://media.formula1.com/image/upload/f_auto/q_auto:best/v1677244975/content/dam/fom-website/2018-redesign-assets/Circuit%20maps%2016x9/Brazil_Circuit.png",
    date: "06 - 08 NOV",
    localTime: "14:00 BRT",
    thaiTime: "23:00 น. (เวลาไทย)",
    completed: false,
    length: "4.309 km",
    turns: 15,
    laps: 71,
    lapRecord: "1:10.540 (Valtteri Bottas)",
    gallery: [
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=3840&q=100"
    ],
    top3: null
  },
  {
    round: "ROUND 19",
    country: "Las Vegas",
    flag: "🇺🇸",
    grandPrix: "Las Vegas Grand Prix 2026",
    circuit: "Las Vegas Strip Circuit",
    circuitImage: "https://media.formula1.com/image/upload/f_auto/q_auto:best/v1677244975/content/dam/fom-website/2018-redesign-assets/Circuit%20maps%2016x9/Las_Vegas_Circuit.png",
    date: "19 - 21 NOV",
    localTime: "22:00 PST",
    thaiTime: "13:00 น. (เวลาไทย)",
    completed: false,
    length: "6.201 km",
    turns: 17,
    laps: 50,
    lapRecord: "1:35.490 (Oscar Piastri)",
    gallery: [
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=3840&q=100"
    ],
    top3: null
  },
  {
    round: "ROUND 20",
    country: "Qatar",
    flag: "🇶🇦",
    grandPrix: "Qatar Grand Prix 2026",
    circuit: "Lusail International Circuit",
    circuitImage: "https://media.formula1.com/image/upload/f_auto/q_auto:best/v1677244975/content/dam/fom-website/2018-redesign-assets/Circuit%20maps%2016x9/Qatar_Circuit.png",
    date: "27 - 29 NOV",
    localTime: "20:00 AST",
    thaiTime: "00:00 น. (+1 วัน / เวลาไทย)",
    completed: false,
    length: "5.419 km",
    turns: 16,
    laps: 57,
    lapRecord: "1:24.319 (Max Verstappen)",
    gallery: [
      "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=3840&q=100"
    ],
    top3: null
  },
  {
    round: "ROUND 21",
    country: "Abu Dhabi",
    flag: "🇦🇪",
    grandPrix: "Abu Dhabi Grand Prix 2026",
    circuit: "Yas Marina Circuit",
    circuitImage: "https://media.formula1.com/image/upload/f_auto/q_auto:best/v1677244975/content/dam/fom-website/2018-redesign-assets/Circuit%20maps%2016x9/Abu_Dhabi_Circuit.png",
    date: "04 - 06 DEC",
    localTime: "17:00 GST",
    thaiTime: "20:00 น. (เวลาไทย)",
    completed: false,
    length: "5.281 km",
    turns: 16,
    laps: 58,
    lapRecord: "1:26.103 (Max Verstappen)",
    gallery: [
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=3840&q=100"
    ],
    top3: null
  }
];

const F1_DRIVER_DETAILS = {
  ANT: { driver: "Kimi Antonelli", team: "Mercedes" },
  RUS: { driver: "George Russell", team: "Mercedes" },
  HAM: { driver: "Lewis Hamilton", team: "Ferrari" },
  NOR: { driver: "Lando Norris", team: "McLaren" },
  LEC: { driver: "Charles Leclerc", team: "Ferrari" },
  VER: { driver: "Max Verstappen", team: "Red Bull" },
  PIA: { driver: "Oscar Piastri", team: "McLaren" },
  HAD: { driver: "Isack Hadjar", team: "Red Bull" },
};

const OFFICIAL_RACE_DETAILS = {
  "Australian Grand Prix 2026": {
    round: "ROUND 01",
    date: "06 - 08 MAR",
    raceDate: "2026-03-08",
    raceStartUtc: "2026-03-08T04:00:00Z",
    timeZone: "Australia/Melbourne",
    podiumCodes: ["RUS", "ANT", "LEC"],
    podiumTimes: ["1:23:06.801", "+2.974", "+15.519"],
  },
  "Chinese Grand Prix 2026": {
    round: "ROUND 02",
    date: "13 - 15 MAR",
    raceDate: "2026-03-15",
    raceStartUtc: "2026-03-15T07:00:00Z",
    timeZone: "Asia/Shanghai",
    podiumCodes: ["ANT", "RUS", "HAM"],
    podiumTimes: ["1:33:15.607", "+5.515", "+25.267"],
  },
  "Japanese Grand Prix 2026": {
    round: "ROUND 03",
    date: "27 - 29 MAR",
    raceDate: "2026-03-29",
    raceStartUtc: "2026-03-29T05:00:00Z",
    timeZone: "Asia/Tokyo",
    podiumCodes: ["ANT", "PIA", "LEC"],
    podiumTimes: ["1:28:03.403", "+13.722", "+15.270"],
  },
  "Miami Grand Prix 2026": {
    round: "ROUND 04",
    date: "01 - 03 MAY",
    raceDate: "2026-05-03",
    raceStartUtc: "2026-05-03T17:00:00Z",
    timeZone: "America/New_York",
    podiumCodes: ["ANT", "NOR", "PIA"],
    podiumTimes: ["1:33:19.273", "+3.264", "+27.092"],
  },
  "Canadian Grand Prix 2026": {
    round: "ROUND 05",
    date: "22 - 24 MAY",
    raceDate: "2026-05-24",
    raceStartUtc: "2026-05-24T20:00:00Z",
    timeZone: "America/Toronto",
    podiumCodes: ["ANT", "HAM", "VER"],
    podiumTimes: ["1:28:15.758", "+10.768", "+11.276"],
  },
  "Monaco Grand Prix 2026": {
    round: "ROUND 06",
    date: "05 - 07 JUN",
    raceDate: "2026-06-07",
    raceStartUtc: "2026-06-07T13:00:00Z",
    timeZone: "Europe/Monaco",
    podiumCodes: ["ANT", "HAM", "HAD"],
    podiumTimes: ["2:23:31.243", "+6.271", "+23.394"],
  },
  "Barcelona-Catalunya Grand Prix 2026": {
    round: "ROUND 07",
    date: "12 - 14 JUN",
    raceDate: "2026-06-14",
    raceStartUtc: "2026-06-14T13:00:00Z",
    timeZone: "Europe/Madrid",
    podiumCodes: ["HAM", "RUS", "NOR"],
    podiumTimes: ["1:32:28.105", "+19.561", "+23.719"],
  },
  "Austrian Grand Prix 2026": {
    round: "ROUND 08",
    date: "26 - 28 JUN",
    raceDate: "2026-06-28",
    raceStartUtc: "2026-06-28T13:00:00Z",
    timeZone: "Europe/Vienna",
    podiumCodes: ["RUS", "VER", "ANT"],
    podiumTimes: ["1:26:37.979", "+1.611", "+1.986"],
  },
  "British Grand Prix 2026": {
    round: "ROUND 09",
    date: "03 - 05 JUL",
    raceDate: "2026-07-05",
    raceStartUtc: "2026-07-05T14:00:00Z",
    timeZone: "Europe/London",
    podiumCodes: ["LEC", "RUS", "HAM"],
    podiumTimes: ["1:27:11.335", "+0.427", "+0.772"],
  },
  "Belgian Grand Prix 2026": {
    round: "ROUND 10",
    date: "17 - 19 JUL",
    raceDate: "2026-07-19",
    raceStartUtc: "2026-07-19T13:00:00Z",
    timeZone: "Europe/Brussels",
    podiumCodes: ["ANT", "LEC", "VER"],
    podiumTimes: ["1:24:42.479", "+1.952", "+11.586"],
  },
  "Hungarian Grand Prix 2026": {
    round: "ROUND 11",
    date: "24 - 26 JUL",
    raceDate: "2026-07-26",
    raceStartUtc: "2026-07-26T13:00:00Z",
    timeZone: "Europe/Budapest",
    podiumCodes: ["NOR", "VER", "ANT"],
    podiumTimes: ["1:39:56.180", "+15.080", "+18.728"],
  },
  "Dutch Grand Prix 2026": {
    round: "ROUND 12",
    date: "21 - 23 AUG",
    raceDate: "2026-08-23",
    raceStartUtc: "2026-08-23T13:00:00Z",
    timeZone: "Europe/Amsterdam",
    podiumCodes: ["NOR", "ANT", "RUS"],
    podiumTimes: ["2:04:44.859", "+11.536", "+15.906"],
  },
  "Italian Grand Prix 2026": {
    round: "ROUND 13",
    date: "04 - 06 SEP",
    raceDate: "2026-09-06",
    raceStartUtc: "2026-09-06T13:00:00Z",
    timeZone: "Europe/Rome",
    podiumCodes: ["ANT", "RUS", "VER"],
    podiumTimes: ["1:51:15.281", "+3.857", "+14.718"],
  },
  "Spanish Grand Prix 2026": {
    round: "ROUND 14",
    date: "11 - 13 SEP",
    raceDate: "2026-09-13",
    raceStartUtc: "2026-09-13T13:00:00Z",
    timeZone: "Europe/Madrid",
    country: "Spain",
    grandPrix: "Spanish Grand Prix 2026",
    circuit: "Madring",
    circuitImage: "https://media.formula1.com/image/upload/c_fit,h_704/q_auto/v1740000001/common/f1/2026/track/2026trackmadringdetailed.webp",
    length: "5.414 km",
    turns: 22,
    laps: 57,
    lapRecord: "1:35.587 (George Russell)",
    podiumCodes: ["ANT", "VER", "NOR"],
    podiumTimes: ["1:34:23.754", "+4.351", "+5.089"],
  },
  "Azerbaijan Grand Prix 2026": {
    round: "ROUND 15",
    date: "24 - 26 SEP",
    raceDate: "2026-09-26",
    raceStartUtc: "2026-09-26T11:00:00Z",
    timeZone: "Asia/Baku",
    podiumCodes: ["RUS", "VER", "HAD"],
    podiumTimes: ["1:38:02.143", "+0.196", "+10.704"],
  },
  "Bahrain Grand Prix in Malaysia 2026": {
    round: "ROUND 16",
    date: "02 - 04 OCT",
    raceDate: "2026-10-04",
    raceStartUtc: "2026-10-04T07:00:00Z",
    timeZone: "Asia/Kuala_Lumpur",
    country: "Bahrain in Malaysia",
    circuit: "Sepang International Circuit",
    circuitImage: "https://media.formula1.com/image/upload/c_fit,h_704/q_auto/v1740000001/common/f1/2026/track/2026trackkualalumpurdetailed.webp",
    length: "5.543 km",
    turns: 15,
    laps: 56,
    lapRecord: "1:34.080 (Sebastian Vettel)",
    podiumCodes: ["VER", "ANT", "HAM"],
    podiumTimes: ["1:47:14.808", "+2.307", "+4.919"],
  },
  "Singapore Grand Prix 2026": {
    round: "ROUND 17",
    date: "09 - 11 OCT",
    raceDate: "2026-10-11",
    raceStartUtc: "2026-10-11T12:00:00Z",
    timeZone: "Asia/Singapore",
    podiumCodes: ["VER", "LEC", "ANT"],
    podiumTimes: ["1:42:00.785", "+7.335", "+24.573"],
  },
  "United States Grand Prix 2026": {
    round: "ROUND 18",
    date: "23 - 25 OCT",
    raceDate: "2026-10-25",
    raceStartUtc: "2026-10-25T20:00:00Z",
    timeZone: "America/Chicago",
    podiumCodes: ["ANT", "LEC", "VER"],
    podiumTimes: ["1:35:16.650", "+13.078", "+17.485"],
  },
  "Mexico City Grand Prix 2026": {
    round: "ROUND 19",
    date: "30 OCT - 01 NOV",
    raceDate: "2026-11-01",
    raceStartUtc: "2026-11-01T20:00:00Z",
    timeZone: "America/Mexico_City",
    podiumCodes: ["VER", "HAM", "ANT"],
    podiumTimes: ["2:20:28.772", "+0.799", "+4.006"],
  },
  "São Paulo Grand Prix 2026": {
    round: "ROUND 20",
    date: "06 - 08 NOV",
    raceDate: "2026-11-08",
    raceStartUtc: "2026-11-08T17:00:00Z",
    timeZone: "America/Sao_Paulo",
    podiumCodes: ["NOR", "VER", "HAD"],
    podiumTimes: ["1:35:23.504", "+14.602", "+24.485"],
  },
  "Las Vegas Grand Prix 2026": {
    round: "ROUND 21",
    date: "19 - 21 NOV",
    raceDate: "2026-11-21",
    raceStartUtc: "2026-11-22T04:00:00Z",
    timeZone: "America/Los_Angeles",
    podiumCodes: ["VER", "NOR", "PIA"],
    podiumTimes: ["1:27:39.624", "+0.639", "+1.529"],
  },
  "Qatar Grand Prix 2026": {
    round: "ROUND 22",
    date: "27 - 29 NOV",
    raceDate: "2026-11-29",
    raceStartUtc: "2026-11-29T16:00:00Z",
    timeZone: "Asia/Qatar",
    podiumCodes: ["ANT", "RUS", "PIA"],
    podiumTimes: ["1:23:58.209", "+31.476", "+33.017"],
  },
  "Abu Dhabi Grand Prix 2026": {
    round: "ROUND 23",
    date: "04 - 06 DEC",
    raceDate: "2026-12-06",
    raceStartUtc: "2026-12-06T13:00:00Z",
    timeZone: "Asia/Dubai",
    podiumCodes: null,
    podiumTimes: null,
    lapRecord: "1:25.637 (Kevin Magnussen)",
  },
};

const ADDITIONAL_F1_RACES = [
  {
    flag: "🇪🇸",
    grandPrix: "Spanish Grand Prix 2026",
    gallery: [],
  },
  {
    flag: "🇧🇭",
    grandPrix: "Bahrain Grand Prix in Malaysia 2026",
    gallery: [],
  },
];

const createOfficialPodium = (codes, times) =>
  codes.map((code, index) => {
    const driverInfo = F1_DRIVER_DETAILS[code];
    if (!driverInfo) throw new Error(`Unknown driver code in official result: ${code}`);

    return {
      pos: ["1ST", "2ND", "3RD"][index],
      code,
      ...driverInfo,
      time: times[index],
      isWinner: index === 0,
    };
  });

const F1_2026_CALENDAR = [...LEGACY_F1_2026_CALENDAR, ...ADDITIONAL_F1_RACES]
  .map((race) => {
    const official = OFFICIAL_RACE_DETAILS[race.grandPrix];
    if (!official) throw new Error(`Missing official schedule for ${race.grandPrix}`);

    const { podiumCodes, podiumTimes, ...schedule } = official;
    return {
      ...race,
      ...schedule,
      completed: Boolean(podiumCodes),
      isCurrentUpcoming: false,
      top3: podiumCodes ? createOfficialPodium(podiumCodes, podiumTimes) : null,
    };
  })
  .sort((first, second) => first.raceStartUtc.localeCompare(second.raceStartUtc));

const getDateKey = (date, timeZone) => {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return `${values.year}-${values.month}-${values.day}`;
};

const getRaceTimeLabels = (race) => {
  const start = new Date(race.raceStartUtc);
  const localParts = new Intl.DateTimeFormat("en-GB", {
    timeZone: race.timeZone,
    hour: "2-digit",
    minute: "2-digit",
    timeZoneName: "short",
  }).formatToParts(start);
  const localTime = `${localParts.find(({ type }) => type === "hour").value}:${localParts.find(({ type }) => type === "minute").value} ${localParts.find(({ type }) => type === "timeZoneName").value}`;
  const thaiTime = new Intl.DateTimeFormat("th-TH", {
    timeZone: "Asia/Bangkok",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(start);
  const dayOffset = Math.round(
    (Date.parse(`${getDateKey(start, "Asia/Bangkok")}T00:00:00Z`) -
      Date.parse(`${race.raceDate}T00:00:00Z`)) /
      86400000,
  );
  const thaiDayLabel =
    dayOffset > 0 ? ` (+${dayOffset} วัน / เวลาไทย)` : " (เวลาไทย)";

  return { localTime, thaiTime: `${thaiTime} น.${thaiDayLabel}` };
};

const isRaceOver = (race, now) =>
  now === null ? Boolean(race.top3) : getDateKey(new Date(now), race.timeZone) > race.raceDate;

// F1 Team Styling & Neon Color Config
const getTeamStyling = (team) => {
  switch (team) {
    case "Mercedes":
      return {
        badgeBorder: "border-emerald-400",
        badgeBg: "bg-emerald-950/80",
        text: "text-emerald-300",
        glow: "hover:shadow-[0_0_20px_rgba(52,211,153,0.4)]"
      };
    case "Ferrari":
      return {
        badgeBorder: "border-red-500",
        badgeBg: "bg-red-950/80",
        text: "text-red-400",
        glow: "hover:shadow-[0_0_20px_rgba(239,68,68,0.4)]"
      };
    case "McLaren":
      return {
        badgeBorder: "border-orange-500",
        badgeBg: "bg-orange-950/80",
        text: "text-orange-400",
        glow: "hover:shadow-[0_0_20px_rgba(249,115,22,0.4)]"
      };
    case "Red Bull":
    case "Red Bull Racing":
      return {
        badgeBorder: "border-blue-500",
        badgeBg: "bg-blue-950/80",
        text: "text-blue-400",
        glow: "hover:shadow-[0_0_20px_rgba(59,130,246,0.4)]"
      };
    case "Alpine":
      return {
        badgeBorder: "border-[#0094e6]",
        badgeBg: "bg-sky-950/80",
        text: "text-sky-400",
        glow: "hover:shadow-[0_0_20px_rgba(56,189,248,0.4)]"
      };
    default:
      return {
        badgeBorder: "border-zinc-600",
        badgeBg: "bg-zinc-900",
        text: "text-zinc-300",
        glow: "hover:shadow-lg"
      };
  }
};

// Web Audio API Sound FX
const playF1EngineSound = () => {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sawtooth";

    const now = ctx.currentTime;
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(850, now + 0.35);
    osc.frequency.exponentialRampToValueAtTime(320, now + 0.75);

    gain.gain.setValueAtTime(0.01, now);
    gain.gain.linearRampToValueAtTime(0.2, now + 0.2);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.75);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.75);
  } catch (e) {
    console.error("Audio Context Error", e);
  }
};

// 🎬 F1 VIDEO INTRO COMPONENT (ตั้งค่าเสียงเริ่มต้น 50% พร้อมปุ่มเพิ่ม/ลด/ปิดเสียง)
function F1Intro({ onComplete }) {
  const [volume, setVolume] = useState(0.5); // ค่าเริ่มต้น 50% (0.5)
  const [isMuted, setIsMuted] = useState(false);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const videoRef = useRef(null);

  const VIDEO_SRC = "/videos/f1-intro.mp4";

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.volume = volume;
      videoRef.current.muted = false;

      videoRef.current.play().catch((err) => {
        console.warn("Autoplay with audio blocked by browser, muting initially:", err);
        if (videoRef.current) {
          videoRef.current.muted = true;
          setIsMuted(true);
          videoRef.current.play();
        }
      });
    }
  }, []);

  const handleSkip = () => {
    setIsFadingOut(true);
    setTimeout(() => {
      onComplete();
    }, 600);
  };

  const handleVolumeChange = (newVolume) => {
    const clampedVolume = Math.min(1, Math.max(0, newVolume));
    setVolume(clampedVolume);
    if (videoRef.current) {
      videoRef.current.volume = clampedVolume;
      if (clampedVolume > 0 && isMuted) {
        videoRef.current.muted = false;
        setIsMuted(false);
      } else if (clampedVolume === 0) {
        setIsMuted(true);
      }
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      const nextMuteState = !isMuted;
      setIsMuted(nextMuteState);
      videoRef.current.muted = nextMuteState;
      if (!nextMuteState && volume === 0) {
        handleVolumeChange(0.5);
      }
    }
  };

  return (
    <div
      className={`fixed inset-0 z-[100] bg-black overflow-hidden transition-opacity duration-700 select-none ${
        isFadingOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
        <video
          ref={videoRef}
          src={VIDEO_SRC}
          autoPlay
          playsInline
          controls={false}
          onEnded={handleSkip}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40 pointer-events-none" />

      {/* VOLUME CONTROL BAR (ปุ่มเพิ่ม/ลดเสียง & Mute) */}
      <div className="absolute top-6 right-6 z-50 flex items-center gap-2 px-4 py-2 bg-black/70 backdrop-blur-md border border-white/20 rounded-full shadow-2xl">
        <button
          onClick={toggleMute}
          className="text-sm hover:scale-110 transition-transform p-1"
          title={isMuted ? "Unmute" : "Mute"}
        >
          {isMuted || volume === 0 ? "🔇" : volume < 0.5 ? "🔉" : "🔊"}
        </button>

        <button
          onClick={() => handleVolumeChange(volume - 0.1)}
          className="w-6 h-6 flex items-center justify-center bg-zinc-800 hover:bg-[#E10600] text-white rounded-full font-bold text-xs transition-colors"
          title="ลดเสียง"
        >
          -
        </button>

        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={isMuted ? 0 : volume}
          onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
          className="w-20 accent-[#E10600] cursor-pointer h-1.5 bg-zinc-700 rounded-lg appearance-none"
        />

        <button
          onClick={() => handleVolumeChange(volume + 0.1)}
          className="w-6 h-6 flex items-center justify-center bg-zinc-800 hover:bg-[#E10600] text-white rounded-full font-bold text-xs transition-colors"
          title="เพิ่มเสียง"
        >
          +
        </button>

        <span className="font-mono text-[11px] text-zinc-300 min-w-[36px] text-right font-bold">
          {isMuted ? "0%" : `${Math.round(volume * 100)}%`}
        </span>
      </div>

      {/* HOVER BOTTOM TRIGGER & SKIP BUTTON */}
      <div className="absolute bottom-0 left-0 w-full h-28 z-50 flex items-center justify-center group">
        <div className="transform translate-y-12 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 ease-out">
          <button
            onClick={handleSkip}
            className="flex items-center gap-3 px-8 py-3 bg-[#E10600] hover:bg-red-700 text-white font-mono font-bold tracking-widest text-sm rounded-full shadow-[0_0_30px_rgba(225,6,0,0.8)] border border-red-400 hover:scale-105 active:scale-95 transition-all uppercase"
          >
            <span>SKIP</span>
            <span className="text-lg">⏩</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// 🏎️ MAIN APP PAGE
export default function F1CalendarApp() {
  const [showIntro, setShowIntro] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [selectedCircuit, setSelectedCircuit] = useState(null);
  const [now, setNow] = useState(null);

  useEffect(() => {
    const hasSeenIntro = sessionStorage.getItem("f1_intro_seen");
    if (!hasSeenIntro) {
      setShowIntro(true);
    }
  }, []);

  const handleIntroComplete = () => {
    sessionStorage.setItem("f1_intro_seen", "true");
    setShowIntro(false);
  };

  const handleReplayIntro = () => {
    setShowIntro(true);
  };

  useEffect(() => {
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const currentRace =
    now === null
      ? F1_2026_CALENDAR.find((race) => !race.top3)
      : F1_2026_CALENDAR.find((race) => !isRaceOver(race, now));
  const currentRaceHasStarted =
    currentRace !== undefined && now !== null && Date.parse(currentRace.raceStartUtc) <= now;
  const countdownSeconds =
    currentRace && now !== null
      ? Math.max(0, Math.floor((Date.parse(currentRace.raceStartUtc) - now) / 1000))
      : null;
  const timeLeft =
    countdownSeconds === null
      ? null
      : {
          days: Math.floor(countdownSeconds / 86400),
          hours: Math.floor((countdownSeconds % 86400) / 3600),
          mins: Math.floor((countdownSeconds % 3600) / 60),
          secs: countdownSeconds % 60,
        };
  const currentRaceTimes = currentRace ? getRaceTimeLabels(currentRace) : null;

  const filteredSchedule = F1_2026_CALENDAR.filter((race) => {
    const matchesSearch =
      race.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
      race.grandPrix.toLowerCase().includes(searchQuery.toLowerCase()) ||
      race.circuit.toLowerCase().includes(searchQuery.toLowerCase());

    if (activeFilter === "COMPLETED") return matchesSearch && isRaceOver(race, now);
    if (activeFilter === "UPCOMING") {
      const hasNotStarted =
        now === null ? !race.top3 : Date.parse(race.raceStartUtc) > now;
      return matchesSearch && hasNotStarted;
    }
    return matchesSearch;
  });

  return (
    <div className="relative min-h-screen bg-[#070709] text-white font-sans selection:bg-[#E10600] selection:text-white overflow-x-hidden">

      {/* 🏁 F1 VIDEO INTRO OVERLAY */}
      {showIntro && <F1Intro onComplete={handleIntroComplete} />}

      {/* BACKGROUND FX */}
      <div
        className="fixed inset-0 z-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `
            radial-gradient(circle at 50% 0%, rgba(225, 6, 0, 0.25), transparent 70%),
            linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)
          `,
          backgroundSize: "100% 100%, 40px 40px, 40px 40px"
        }}
      />

      <div className="fixed top-[-10%] left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#E10600]/15 blur-[140px] pointer-events-none z-0 rounded-full" />

      <div className="relative z-10">
        <div className="w-full h-2 bg-gradient-to-r from-red-700 via-[#E10600] to-orange-600 shadow-[0_0_25px_#E10600]" />

        <Navigation searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

        <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6">

          {/* HEADER SECTION */}
          <header className="mb-10 text-center sm:text-left relative">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
              <span className="text-[11px] font-mono font-black text-[#E10600] tracking-[0.25em] uppercase bg-[#E10600]/10 px-4 py-1.5 rounded-full border border-[#E10600]/40 shadow-[0_0_20px_rgba(225,6,0,0.3)] backdrop-blur-md inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#E10600] animate-ping" />
                FIA FORMULA ONE WORLD CHAMPIONSHIP™ 2026
              </span>

              <div className="flex items-center gap-2">
                {/* ปุ่มดูอินโทรอีกครั้ง */}
                <button
                  onClick={handleReplayIntro}
                  className="group relative inline-flex items-center gap-2 px-4 py-1.5 text-xs font-mono font-bold uppercase tracking-wider text-zinc-300 bg-zinc-900/80 border border-zinc-700 rounded-full hover:border-[#E10600] hover:text-white transition-all shadow-lg active:scale-95"
                >
                  <span className="text-[#E10600] group-hover:rotate-180 transition-transform duration-500">🎬</span>
                  <span>WATCH INTRO</span>
                </button>
              </div>
            </div>

            <h1 className="text-4xl sm:text-7xl font-black italic uppercase tracking-tighter bg-gradient-to-r from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent drop-shadow-2xl">
              F1 SCHEDULE <span className="text-[#E10600] drop-shadow-[0_0_25px_rgba(225,6,0,0.8)]">2026</span>
            </h1>
            <p className="text-zinc-400 text-xs sm:text-sm max-w-2xl font-mono mt-2 flex items-center gap-2">
              <span className="text-[#E10600]">///</span> OFFICIAL RACE CALENDAR, PODIUM RESULTS & CIRCUIT DATA • LOCALIZED SESSION TIMES
            </p>
            <a
              href="https://www.formula1.com/en/racing/2026"
              target="_blank"
              rel="noreferrer"
              className="inline-block mt-2 text-[10px] font-mono text-zinc-500 hover:text-white underline underline-offset-2"
            >
              อ้างอิงปฏิทิน F1 อย่างเป็นทางการ • ตรวจข้อมูลล่าสุด 2 ธ.ค. 2026
            </a>
          </header>

          {/* NEXT RACE BANNER */}
          {currentRace && (
            <section className="relative group bg-gradient-to-br from-zinc-900/90 via-zinc-950/95 to-black border-2 border-[#E10600] p-6 sm:p-8 rounded-3xl shadow-[0_0_40px_rgba(225,6,0,0.25)] mb-12 backdrop-blur-xl overflow-hidden">
              <div
                className="absolute inset-0 opacity-10 pointer-events-none"
                style={{
                  backgroundImage: "repeating-linear-gradient(-45deg, #E10600, #E10600 2px, transparent 2px, transparent 10px)"
                }}
              />

              <div className="relative z-10 flex flex-col lg:flex-row justify-between items-stretch gap-8">
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <span className="bg-[#E10600] text-white text-[10px] font-mono font-black tracking-widest px-3 py-1 rounded-sm uppercase inline-flex items-center gap-1.5 shadow-[0_0_15px_#E10600]">
                        <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                        {currentRaceHasStarted ? "RACE IN PROGRESS" : "NEXT RACE TRANSMISSION"}
                      </span>
                      <span className="text-xs font-mono text-zinc-400 bg-zinc-900 px-3 py-1 rounded-md border border-zinc-800">
                        {currentRace.round}
                      </span>
                    </div>

                    <h2 className="text-4xl sm:text-6xl font-black italic uppercase text-white flex items-center gap-4 tracking-tight">
                      <span className="filter drop-shadow-md">{currentRace.flag}</span> {currentRace.country}
                    </h2>
                    <p className="text-base font-bold text-zinc-200 uppercase mt-1 tracking-wider">{currentRace.grandPrix}</p>
                    <p className="text-xs text-zinc-400 font-mono mt-1 flex items-center gap-1">
                      <span className="text-[#E10600]">📍</span> {currentRace.circuit}
                    </p>
                  </div>

                  {/* COUNTDOWN */}
                  <div className="mt-6 pt-6 border-t border-zinc-800/80">
                    <p className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E10600]" />
                      LIGHTS OUT COUNTDOWN
                    </p>
                    {currentRaceHasStarted && (
                      <p className="text-xs font-mono text-amber-400 mb-2">การแข่งขันเริ่มแล้ว</p>
                    )}
                    <div className="grid grid-cols-4 gap-2 sm:gap-4 font-mono max-w-md">
                      {[
                        { label: "DAYS", val: timeLeft?.days },
                        { label: "HRS", val: timeLeft?.hours },
                        { label: "MINS", val: timeLeft?.mins },
                        { label: "SECS", val: timeLeft?.secs }
                      ].map((t, idx) => (
                        <div key={idx} className="bg-zinc-900/90 border border-zinc-800 p-2 sm:p-3 rounded-xl text-center shadow-inner">
                          <span className="text-xl sm:text-3xl font-black text-white block tracking-tighter">
                            {String(t.val ?? "--").padStart(2, "0")}
                          </span>
                          <span className="text-[9px] text-zinc-500 font-bold block">{t.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-between items-center lg:items-end gap-4">
                  <div
                    onClick={() => setSelectedCircuit(currentRace)}
                    className="cursor-pointer w-full sm:w-72 h-48 bg-gradient-to-b from-zinc-950 to-zinc-900 rounded-2xl p-4 border border-zinc-800/90 flex items-center justify-center relative shadow-2xl group-hover:border-[#E10600]/60 transition-colors"
                  >
                    <div className="absolute top-3 left-3 text-[9px] font-mono text-zinc-500 uppercase">CIRCUIT TELEMETRY (CLICK)</div>
                    <img
                      src={currentRace.circuitImage}
                      alt={currentRace.circuit}
                      className="max-h-full max-w-full object-contain invert opacity-95 group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  <div className="w-full flex gap-3 font-mono text-xs">
                    <div className="flex-1 bg-zinc-950/90 p-3 rounded-xl border border-zinc-800/90 shadow-inner">
                      <span className="text-zinc-500 block text-[10px] uppercase font-bold">เวลาไทย (TH)</span>
                      <span className="text-[#E10600] font-black text-sm">{currentRaceTimes.thaiTime}</span>
                    </div>
                    <div className="flex-1 bg-zinc-950/90 p-3 rounded-xl border border-zinc-800/90 shadow-inner">
                      <span className="text-zinc-500 block text-[10px] uppercase font-bold">เวลาสนาม (LOCAL)</span>
                      <span className="text-zinc-200 font-bold text-sm">{currentRaceTimes.localTime}</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* FILTER TABS */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 pb-4 border-b border-zinc-800/80">
            <h3 className="text-2xl font-black italic uppercase tracking-wider flex items-center gap-3">
              <span className="w-3 h-3 bg-[#E10600] rotate-45" />
              2026 RACE CALENDAR ({filteredSchedule.length})
            </h3>

            <div className="flex items-center gap-1.5 bg-zinc-900 p-1 rounded-xl border border-zinc-800 font-mono text-xs">
              {["ALL", "COMPLETED", "UPCOMING"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveFilter(tab)}
                  className={`px-4 py-1.5 rounded-lg font-bold transition-all ${
                    activeFilter === tab
                      ? "bg-[#E10600] text-white shadow-[0_0_12px_rgba(225,6,0,0.5)]"
                      : "text-zinc-400 hover:text-white hover:bg-zinc-800"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* RACE CARDS GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSchedule.map((race) => {
              const p1 = race.top3?.find((d) => d.pos === "1ST");
              const p2 = race.top3?.find((d) => d.pos === "2ND");
              const p3 = race.top3?.find((d) => d.pos === "3RD");
              const podiumOrdered = [p2, p1, p3].filter(Boolean);
              const raceIsOver = isRaceOver(race, now);
              const raceIsCurrent = currentRace && currentRace.round === race.round;
              const raceHasStarted = now !== null && Date.parse(race.raceStartUtc) <= now;
              const raceTimes = getRaceTimeLabels(race);

              return (
                <div
                  key={race.round}
                  className={`group relative bg-zinc-900/60 border rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1.5 backdrop-blur-md flex flex-col justify-between overflow-hidden ${
                    raceIsCurrent
                      ? "border-[#E10600] shadow-[0_0_35px_rgba(225,6,0,0.3)] bg-gradient-to-b from-red-950/20 to-zinc-900/80"
                      : raceIsOver
                      ? "border-zinc-800/80 hover:border-zinc-600"
                      : "border-zinc-800/40 opacity-75 hover:opacity-100 hover:border-zinc-700"
                  }`}
                >
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#E10600] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                  <div>
                    <div className="flex justify-between items-center mb-3 font-mono">
                      <span className="text-xs font-black text-[#E10600] tracking-wider flex items-center gap-1">
                        {raceIsOver && race.top3 && <span className="text-emerald-400 text-[10px]">✓ FINISHED</span>}
                        {raceIsOver && !race.top3 && <span className="text-amber-400 text-[10px]">RESULTS PENDING</span>}
                        {raceIsCurrent && (
                          <span className="text-amber-400 text-[10px] animate-pulse">
                            ● {raceHasStarted ? "LIVE NOW" : "LIVE NEXT"}
                          </span>
                        )}
                        {!raceIsOver && !raceIsCurrent && race.round}
                      </span>
                      <span className="text-xs bg-zinc-950 text-zinc-400 px-3 py-1 rounded-full border border-zinc-800">
                        {race.date}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 mb-1">
                      <span className="text-3xl filter drop-shadow">{race.flag}</span>
                      <h4 className="text-2xl font-black italic uppercase text-white tracking-tight group-hover:text-[#E10600] transition-colors">
                        {race.country}
                      </h4>
                    </div>
                    <p className="text-xs font-bold text-zinc-300 uppercase mb-4 line-clamp-1 tracking-wider">{race.grandPrix}</p>

                    {/* CLICKABLE TRACK CONTAINER */}
                    <div
                      onClick={() => setSelectedCircuit(race)}
                      className="cursor-pointer h-28 w-full bg-zinc-950/90 rounded-2xl border border-zinc-800/80 flex items-center justify-center p-3 mb-3 relative overflow-hidden group/track hover:border-[#E10600]/80 transition-all shadow-inner"
                    >
                      <span className="absolute bottom-2 right-3 text-[8px] font-mono text-zinc-500 uppercase group-hover/track:text-[#E10600]">
                        🔍 CLICK TO EXPLORE TRACK
                      </span>
                      <img
                        src={race.circuitImage}
                        alt={race.circuit}
                        className="max-h-full max-w-full object-contain invert opacity-75 group-hover/track:opacity-100 group-hover/track:scale-110 transition-all duration-500"
                        onError={(e) => {
                          e.target.style.display = "none";
                        }}
                      />
                    </div>

                    <button
                      onClick={() => setSelectedCircuit(race)}
                      className="w-full mb-4 py-2 bg-zinc-950 hover:bg-[#E10600] text-zinc-300 hover:text-white font-mono text-[11px] font-bold uppercase rounded-xl border border-zinc-800 hover:border-[#E10600] transition-all flex items-center justify-center gap-2 shadow-sm"
                    >
                      <span>🏎️ VIEW CIRCUIT DATA & PHOTOS</span>
                    </button>

                    <div className="space-y-1.5 bg-zinc-950/80 p-3 rounded-xl border border-zinc-800/60 text-xs font-mono mb-4 shadow-inner">
                      <div className="flex justify-between items-center">
                        <span className="text-zinc-500">เวลาไทย (TH):</span>
                        <span className="font-bold text-[#E10600]">{raceTimes.thaiTime}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-zinc-500">เวลาสนาม (LOCAL):</span>
                        <span className="text-zinc-300">{raceTimes.localTime}</span>
                      </div>
                    </div>
                  </div>

                  {/* 3D PODIUM STANDINGS */}
                  {raceIsOver && race.top3 && (
                    <div className="pt-3 border-t border-zinc-800/80">
                      <div className="flex justify-between items-center mb-3">
                        <p className="text-[10px] font-mono text-zinc-400 font-bold uppercase tracking-wider flex items-center gap-1">
                          <span className="text-amber-400">🏆</span> PODIUM TELEMETRY
                        </p>
                        <span className="text-[9px] font-mono text-zinc-500 uppercase">2ND - 1ST - 3RD</span>
                      </div>

                      <div className="grid grid-cols-3 gap-2 items-end">
                        {podiumOrdered.map((res) => {
                          const teamStyle = getTeamStyling(res.team);
                          const isFirst = res.pos === "1ST";
                          const isSecond = res.pos === "2ND";

                          return (
                            <div
                              key={res.pos}
                              className={`relative bg-gradient-to-b from-zinc-900 to-zinc-950 border rounded-2xl p-2.5 flex flex-col items-center text-center shadow-xl transition-all ${
                                teamStyle.badgeBorder
                              } ${teamStyle.glow} ${
                                isFirst ? "h-36 border-amber-500/80 z-10 scale-105 bg-gradient-to-b from-amber-950/20 to-zinc-950" : isSecond ? "h-32" : "h-28"
                              }`}
                            >
                              {isFirst && (
                                <span className="absolute -top-3 text-sm animate-bounce z-20">👑</span>
                              )}

                              <span
                                className={`text-[10px] font-black font-mono px-2 py-0.5 rounded-full mb-1 z-20 ${
                                  isFirst
                                    ? "bg-amber-400 text-black font-bold shadow-[0_0_10px_#f59e0b]"
                                    : isSecond
                                    ? "bg-slate-300 text-black font-bold"
                                    : "bg-amber-700 text-white font-bold"
                                }`}
                              >
                                {res.pos}
                              </span>

                              <div className="relative my-1 w-11 h-11 rounded-full overflow-hidden bg-zinc-950 border-2 shadow-md flex items-center justify-center">
                                <img
                                  src={DRIVER_IMAGES[res.code] || `https://api.dicebear.com/7.x/bottts-neutral/svg?seed=${res.code}`}
                                  alt={res.driver}
                                  className="w-full h-full object-cover object-top scale-125 translate-y-1"
                                />
                              </div>

                              <span className="text-xs font-black tracking-wider text-white uppercase line-clamp-1">
                                {res.code}
                              </span>

                              <span
                                className={`text-[8.5px] font-mono mt-auto ${
                                  res.isWinner ? "text-emerald-400 font-black" : "text-zinc-400"
                                }`}
                              >
                                {res.time}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                </div>
              );
            })}
          </div>
        </main>
      </div>

      {/* 🏁 CIRCUIT MODAL DETAILS & GALLERY */}
      {selectedCircuit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xl animate-in fade-in duration-200">
          <div
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-zinc-950 border-2 border-[#E10600] rounded-3xl p-6 sm:p-8 shadow-[0_0_50px_rgba(225,6,0,0.4)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedCircuit(null)}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 w-10 h-10 rounded-full bg-zinc-900 hover:bg-[#E10600] text-zinc-400 hover:text-white border border-zinc-700 flex items-center justify-center font-mono font-bold transition-all shadow-lg"
            >
              ✕
            </button>

            <div className="flex items-center gap-3 mb-2 font-mono text-xs">
              <span className="bg-[#E10600] text-white px-3 py-1 rounded-sm font-black uppercase">
                {selectedCircuit.round}
              </span>
              <span className="text-zinc-400">{selectedCircuit.date}</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-black italic uppercase text-white tracking-tight flex items-center gap-3 mb-1">
              <span>{selectedCircuit.flag}</span> {selectedCircuit.country}
            </h2>
            <p className="text-lg font-bold text-zinc-300 uppercase font-mono mb-6">{selectedCircuit.grandPrix}</p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono mb-8">
              <div className="bg-zinc-900/90 border border-zinc-800 p-3 rounded-2xl text-center">
                <span className="text-[10px] text-zinc-500 font-bold block">TRACK LENGTH</span>
                <span className="text-lg sm:text-xl font-black text-white">{selectedCircuit.length || "5.300 km"}</span>
              </div>
              <div className="bg-zinc-900/90 border border-zinc-800 p-3 rounded-2xl text-center">
                <span className="text-[10px] text-zinc-500 font-bold block">TURNS</span>
                <span className="text-lg sm:text-xl font-black text-white">{selectedCircuit.turns || "16"}</span>
              </div>
              <div className="bg-zinc-900/90 border border-zinc-800 p-3 rounded-2xl text-center">
                <span className="text-[10px] text-zinc-500 font-bold block">RACE LAPS</span>
                <span className="text-lg sm:text-xl font-black text-[#E10600]">{selectedCircuit.laps || "56"}</span>
              </div>
              <div className="bg-zinc-900/90 border border-zinc-800 p-3 rounded-2xl text-center">
                <span className="text-[10px] text-zinc-500 font-bold block">LAP RECORD</span>
                <span className="text-xs sm:text-sm font-bold text-emerald-400 block mt-1 line-clamp-1">
                  {selectedCircuit.lapRecord || "1:21.046"}
                </span>
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-sm font-mono font-bold text-zinc-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#E10600]" />
                OFFICIAL CIRCUIT MAP TELEMETRY
              </h3>
              <div className="w-full h-64 sm:h-80 bg-zinc-900/80 rounded-2xl border border-zinc-800 flex items-center justify-center p-6 relative">
                <img
                  src={selectedCircuit.circuitImage}
                  alt={selectedCircuit.circuit}
                  className="max-h-full max-w-full object-contain invert filter drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]"
                />
              </div>
            </div>

            {selectedCircuit.gallery && selectedCircuit.gallery.length > 0 && (
              <div>
                <h3 className="text-sm font-mono font-bold text-zinc-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#E10600]" />
                  CIRCUIT ATMOSPHERE & GALLERY (4K HD)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {selectedCircuit.gallery.map((imgUrl, idx) => (
                    <div key={idx} className="relative h-48 rounded-2xl overflow-hidden border border-zinc-800 group">
                      <img
                        src={imgUrl}
                        alt={`${selectedCircuit.circuit} photo ${idx + 1}`}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-4 flex items-end">
                        <span className="text-xs font-mono font-bold text-white">
                          {selectedCircuit.circuit} - View {idx + 1}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}