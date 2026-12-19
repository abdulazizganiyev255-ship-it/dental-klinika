import type {
  BookingSubmission,
  DoctorItem,
  NavSectionId,
  PricingCategory,
  PricingItem,
  SearchHit,
  ServiceItem,
  SmileCaseItem,
} from '../types';

export function filterSearchItems(
  query: string,
  services: Pick<ServiceItem, 'id' | 'title' | 'price'>[],
  doctors: Pick<DoctorItem, 'id' | 'name' | 'role'>[],
  cases: Pick<SmileCaseItem, 'id' | 'title' | 'categoryLabel'>[] = [],
  pricingCategories: PricingCategory[] = [],
): SearchHit[] {
  const pricingHits: SearchHit[] = [];
  for (const cat of pricingCategories) {
    for (const item of cat.items) {
      if (item.price) {
        pricingHits.push({
          kind: 'pricing',
          id: item.id,
          type: 'Narx',
          title: item.title,
          sub: `${cat.title} · ${item.price} so‘m`,
        });
      }
      if (item.subItems) {
        for (const sub of item.subItems) {
          pricingHits.push({
            kind: 'pricing',
            id: sub.id,
            type: 'Narx',
            title: `${item.title} — ${sub.title}`,
            sub: `${cat.title} · ${sub.price} so‘m`,
          });
        }
      }
    }
  }

  const all: SearchHit[] = [
    ...services.map((s) => ({
      kind: 'service' as const,
      id: s.id,
      type: 'Xizmat' as const,
      title: s.title,
      sub: s.price,
    })),
    ...cases.map((c) => ({
      kind: 'case' as const,
      id: c.id,
      type: 'Natija' as const,
      title: c.title,
      sub: c.categoryLabel,
    })),
    ...doctors.map((d) => ({
      kind: 'doctor' as const,
      id: d.id,
      type: 'Shifokor' as const,
      title: d.name,
      sub: d.role,
    })),
    ...pricingHits,
  ];

  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return all.slice(0, 12);
  }

  return all.filter(
    (item) =>
      item.title.toLowerCase().includes(normalized) ||
      item.sub.toLowerCase().includes(normalized) ||
      item.type.toLowerCase().includes(normalized),
  );
}

export function wrapIndex(current: number, delta: number, length: number): number {
  if (length <= 0) {
    return 0;
  }
  return (((current + delta) % length) + length) % length;
}

export interface SectionTop {
  id: NavSectionId;
  top: number;
}

export function computeActiveSectionId(
  scrollTop: number,
  viewportHeight: number,
  docHeight: number,
  headerHeight: number,
  sections: SectionTop[],
  lockedNavId: NavSectionId | null,
): NavSectionId {
  if (lockedNavId) {
    return lockedNavId;
  }
  if (scrollTop + viewportHeight >= docHeight - 24) {
    return 'booking';
  }
  const probeY = scrollTop + headerHeight + 64;
  let activeId: NavSectionId = 'home';
  for (const section of sections) {
    if (section.top <= probeY) {
      activeId = section.id;
    }
  }
  return activeId;
}

export type BookingValidationResult =
  | { ok: true; submission: BookingSubmission }
  | { ok: false; error: string };

export function validateBookingInput(
  rawName: string,
  rawPhone: string,
  doctorId: string,
  doctors: Pick<DoctorItem, 'id' | 'name'>[],
): BookingValidationResult {
  const name = rawName.trim();
  const phone = rawPhone.trim();

  if (!name) {
    return { ok: false, error: 'Iltimos, ismingizni kiriting.' };
  }
  if (!phone) {
    return { ok: false, error: 'Iltimos, telefon raqamingizni kiriting.' };
  }

  const chosen = doctors.find((d) => d.id === doctorId);
  return {
    ok: true,
    submission: {
      name,
      phone,
      doctorName: chosen ? chosen.name : null,
    },
  };
}

export function computeScrollDuration(distancePx: number): number {
  const abs = Math.abs(distancePx);
  if (abs < 4) {
    return 0;
  }
  return Math.round(Math.min(460, Math.max(260, 220 + Math.sqrt(abs) * 4.2)));
}

export function easeOutQuint(t: number): number {
  const clamped = Math.min(1, Math.max(0, t));
  return 1 - Math.pow(1 - clamped, 5);
}

export function clampSplitPercent(value: number): number {
  if (!Number.isFinite(value)) {
    return 50;
  }
  return Math.min(95, Math.max(5, Math.round(value)));
}

export function countPricingCategoryItems(category: PricingCategory): number {
  return category.items.reduce(
    (sum, item) => sum + (item.subItems && item.subItems.length > 0 ? item.subItems.length : 1),
    0,
  );
}

export interface FilteredPricingResult {
  categories: PricingCategory[];
  totalItemCount: number;
  visibleItemCount: number;
  categoryCounts: Record<string, number>;
}

export function filterPricingGroups(
  query: string,
  activeCategoryId: string,
  allCategories: PricingCategory[],
): FilteredPricingResult {
  const normalized = query.trim().toLowerCase();
  const categoryCounts: Record<string, number> = {};
  let totalItemCount = 0;

  const queryMatchedByCategory = allCategories.map((cat) => {
    const baseCount = countPricingCategoryItems(cat);
    categoryCounts[cat.id] = baseCount;
    totalItemCount += baseCount;

    if (!normalized) {
      return cat;
    }

    const catTitleMatches = cat.title.toLowerCase().includes(normalized);
    if (catTitleMatches) {
      return cat;
    }

    const matchedItems: PricingItem[] = [];
    for (const item of cat.items) {
      const parentMatches =
        item.title.toLowerCase().includes(normalized) ||
        (item.note ? item.note.toLowerCase().includes(normalized) : false);

      if (item.subItems && item.subItems.length > 0) {
        if (parentMatches) {
          matchedItems.push(item);
        } else {
          const matchingSubs = item.subItems.filter((sub) =>
            sub.title.toLowerCase().includes(normalized),
          );
          if (matchingSubs.length > 0) {
            matchedItems.push({ ...item, subItems: matchingSubs });
          }
        }
      } else if (parentMatches) {
        matchedItems.push(item);
      }
    }

    return {
      ...cat,
      items: matchedItems,
    };
  });

  const nonEmptyQueryCategories = queryMatchedByCategory.filter((c) => c.items.length > 0);
  const categories =
    activeCategoryId === 'all'
      ? nonEmptyQueryCategories
      : nonEmptyQueryCategories.filter((c) => c.id === activeCategoryId);

  const visibleItemCount = categories.reduce(
    (sum, cat) => sum + countPricingCategoryItems(cat),
    0,
  );

  return {
    categories,
    totalItemCount,
    visibleItemCount,
    categoryCounts,
  };
}

export interface ClinicOpenStatus {
  isOpen: boolean;
  label: string;
}

const UZ_NEXT_DAY_LABELS = [
  'DUSHANBA KUNI 09:00 DA OCHAMIZ',
  'SESHANBA KUNI 09:00 DA OCHAMIZ',
  'CHORSHANBA KUNI 09:00 DA OCHAMIZ',
  'PAYSHANBA KUNI 09:00 DA OCHAMIZ',
  'JUMA KUNI 09:00 DA OCHAMIZ',
  'SHANBA KUNI 09:00 DA OCHAMIZ',
  'DUSHANBA KUNI 09:00 DA OCHAMIZ',
] as const;

export function computeClinicOpenStatus(date: Date = new Date()): ClinicOpenStatus {
  const day = date.getDay(); // 0 = Sun, 1 = Mon .. 6 = Sat
  const minutes = date.getHours() * 60 + date.getMinutes();
  const openStart = 9 * 60;
  const openEnd = 20 * 60;

  if (day >= 1 && day <= 6 && minutes >= openStart && minutes < openEnd) {
    return {
      isOpen: true,
      label: 'HOZIR OCHIQ · 20:00 GACHA',
    };
  }

  if (day >= 1 && day <= 6 && minutes < openStart) {
    return {
      isOpen: false,
      label: 'HOZIR YOPIQ · BUGUN 09:00 DA OCHAMIZ',
    };
  }

  // After closing on Saturday (6) or anytime on Sunday (0), next open is Monday
  const nextLabel =
    day === 6 || day === 0 ? UZ_NEXT_DAY_LABELS[0] : UZ_NEXT_DAY_LABELS[day + 1];

  return {
    isOpen: false,
    label: `HOZIR YOPIQ · ${nextLabel}`,
  };
}
