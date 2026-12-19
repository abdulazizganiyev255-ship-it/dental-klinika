import assert from 'node:assert/strict';
import test from 'node:test';
import type { PricingCategory } from '../types';
import {
  clampSplitPercent,
  computeActiveSectionId,
  computeClinicOpenStatus,
  computeScrollDuration,
  easeOutQuint,
  filterPricingGroups,
  filterSearchItems,
  validateBookingInput,
  wrapIndex,
} from './clinic.ts';

const sampleServices = [
  { id: 'terapiya', title: 'Terapiya', price: '350 000 so‘mdan' },
  { id: 'implantologiya', title: 'Implantologiya', price: '4 800 000 so‘mdan' },
];

const sampleDoctors = [
  { id: 'bekzod-ali', name: 'Dr. Bekzod Alimov', role: 'Terapevt-stomatolog' },
  { id: 'malika-karimova', name: 'Dr. Malika Karimova', role: 'Ortodont · Bosh shifokor' },
];

const sampleCases = [
  { id: 'vinirlar', title: 'Keramik vinirlar', categoryLabel: 'Estetika · 6 tish' },
];

const samplePricing: PricingCategory[] = [
  {
    id: 'umumiy',
    title: 'Umumiy xizmatlar',
    items: [
      { id: 'korik', title: 'Shifokor qabul va ko‘rik', price: '200 000' },
      {
        id: 'anesteziya',
        title: 'Anesteziya',
        subItems: [
          { id: 'karpulali', title: 'Karpulali (bir martalik kartrijlar) — 1 ampula', price: '100 000' },
          { id: 'lidokain', title: 'Lidokain — 1 shprits', price: '100 000' },
        ],
      },
    ],
  },
  {
    id: 'terapiya',
    title: 'Terapevtik muolajalar',
    items: [
      { id: 'plomba', title: 'Estetik kompozit plomba', price: '450 000' },
    ],
  },
];

test('filterSearchItems returns capped overview when empty and filters across services, cases, doctors, and pricing', () => {
  assert.equal(
    filterSearchItems('', sampleServices, sampleDoctors, sampleCases, samplePricing).length,
    9,
  );
  assert.equal(
    filterSearchItems('   ', sampleServices, sampleDoctors, sampleCases, samplePricing).length,
    9,
  );

  const byCase = filterSearchItems('vinir', sampleServices, sampleDoctors, sampleCases, samplePricing);
  assert.equal(byCase.length, 1);
  assert.equal(byCase[0].kind, 'case');

  const byPricingSub = filterSearchItems('lidokain', sampleServices, sampleDoctors, sampleCases, samplePricing);
  assert.equal(byPricingSub.length, 1);
  assert.equal(byPricingSub[0].kind, 'pricing');

  const byRole = filterSearchItems('ORTODONT', sampleServices, sampleDoctors, sampleCases, samplePricing);
  assert.equal(byRole.length, 1);
  assert.equal(byRole[0].id, 'malika-karimova');

  const none = filterSearchItems('kardiologiya', sampleServices, sampleDoctors, sampleCases, samplePricing);
  assert.equal(none.length, 0);
});

test('wrapIndex cycles forward and backward cleanly', () => {
  assert.equal(wrapIndex(0, -1, 3), 2);
  assert.equal(wrapIndex(2, 1, 3), 0);
  assert.equal(wrapIndex(1, 1, 3), 2);
  assert.equal(wrapIndex(0, 5, 0), 0);
});

test('computeActiveSectionId respects lock, bottom fallback, and probe threshold', () => {
  const sections = [
    { id: 'home' as const, top: 0 },
    { id: 'services' as const, top: 900 },
    { id: 'cases' as const, top: 1400 },
    { id: 'doctors' as const, top: 1900 },
    { id: 'pricing' as const, top: 2400 },
    { id: 'location' as const, top: 3000 },
    { id: 'booking' as const, top: 3500 },
  ];

  assert.equal(computeActiveSectionId(1200, 800, 4200, 72, sections, 'doctors'), 'doctors');
  assert.equal(computeActiveSectionId(3450, 800, 4260, 72, sections, null), 'booking');
  assert.equal(computeActiveSectionId(0, 800, 4200, 72, sections, null), 'home');
  assert.equal(computeActiveSectionId(1350, 800, 4200, 72, sections, null), 'cases');
  assert.equal(computeActiveSectionId(2350, 800, 4200, 72, sections, null), 'pricing');
  assert.equal(computeActiveSectionId(2950, 800, 4200, 72, sections, null), 'location');
});

test('validateBookingInput trims inputs, rejects empty fields, and maps optional doctor', () => {
  const emptyName = validateBookingInput('  ', '+998 90 123 45 67', '', sampleDoctors);
  assert.equal(emptyName.ok, false);

  const emptyPhone = validateBookingInput('Jasur', '', '', sampleDoctors);
  assert.equal(emptyPhone.ok, false);

  const withoutDoctor = validateBookingInput(
    '  Jasur Karimov ',
    ' +998 90 123 45 67 ',
    '',
    sampleDoctors,
  );
  assert.deepEqual(withoutDoctor, {
    ok: true,
    submission: {
      name: 'Jasur Karimov',
      phone: '+998 90 123 45 67',
      doctorName: null,
    },
  });

  const withDoctor = validateBookingInput(
    'Jasur',
    '+998 90 123 45 67',
    'malika-karimova',
    sampleDoctors,
  );
  assert.deepEqual(withDoctor, {
    ok: true,
    submission: {
      name: 'Jasur',
      phone: '+998 90 123 45 67',
      doctorName: 'Dr. Malika Karimova',
    },
  });
});

test('computeScrollDuration stays snappy across short and long distances', () => {
  assert.equal(computeScrollDuration(0), 0);
  assert.equal(computeScrollDuration(3), 0);
  assert.ok(computeScrollDuration(400) >= 260 && computeScrollDuration(400) <= 340);
  assert.equal(computeScrollDuration(4000), 460);
  assert.equal(computeScrollDuration(-4000), 460);
});

test('easeOutQuint clamps bounds and eases smoothly', () => {
  assert.equal(easeOutQuint(-1), 0);
  assert.equal(easeOutQuint(0), 0);
  assert.equal(easeOutQuint(1), 1);
  assert.equal(easeOutQuint(2), 1);
  assert.ok(easeOutQuint(0.5) > 0.9);
});

test('clampSplitPercent keeps slider handles inside [5, 95]', () => {
  assert.equal(clampSplitPercent(-10), 5);
  assert.equal(clampSplitPercent(120), 95);
  assert.equal(clampSplitPercent(42.6), 43);
  assert.equal(clampSplitPercent(Number.NaN), 50);
});

test('filterPricingGroups filters by query and category while counting nested subItems accurately', () => {
  const all = filterPricingGroups('', 'all', samplePricing);
  assert.equal(all.totalItemCount, 4);
  assert.equal(all.visibleItemCount, 4);
  assert.equal(all.categoryCounts.umumiy, 3);
  assert.equal(all.categoryCounts.terapiya, 1);

  const subSearch = filterPricingGroups('karpulali', 'all', samplePricing);
  assert.equal(subSearch.categories.length, 1);
  assert.equal(subSearch.visibleItemCount, 1);
  assert.equal(subSearch.categories[0].items[0].subItems?.length, 1);

  const catFiltered = filterPricingGroups('', 'terapiya', samplePricing);
  assert.equal(catFiltered.categories.length, 1);
  assert.equal(catFiltered.categories[0].id, 'terapiya');
  assert.equal(catFiltered.visibleItemCount, 1);
});

test('computeClinicOpenStatus accurately reflects Mon-Sat 09:00-20:00 and Sunday closed', () => {
  const monOpen = computeClinicOpenStatus(new Date(2026, 2, 16, 14, 30)); // Mon 14:30
  assert.equal(monOpen.isOpen, true);

  const monMorning = computeClinicOpenStatus(new Date(2026, 2, 16, 8, 15)); // Mon 08:15
  assert.equal(monMorning.isOpen, false);
  assert.match(monMorning.label, /BUGUN 09:00/);

  const satEvening = computeClinicOpenStatus(new Date(2026, 2, 21, 20, 5)); // Sat 20:05
  assert.equal(satEvening.isOpen, false);
  assert.match(satEvening.label, /DUSHANBA/);

  const sunday = computeClinicOpenStatus(new Date(2026, 2, 22, 12, 0)); // Sun 12:00
  assert.equal(sunday.isOpen, false);
  assert.match(sunday.label, /DUSHANBA/);
});
