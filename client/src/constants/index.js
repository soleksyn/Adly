export const STORAGE_KEYS = {
  TOKEN: 'adly_token',
  USER: 'adly_user',
};

export const AD_TYPES = {
  COMMERCIAL: 0,
  NON_COMMERCIAL: 1,
};

export const AD_TYPE_LABELS = {
  [AD_TYPES.COMMERCIAL]: 'Commercial',
  [AD_TYPES.NON_COMMERCIAL]: 'Non-Commercial',
};

export const AD_TYPE_OPTIONS = [
  { label: 'All Types', value: null },
  { label: 'Commercial', value: AD_TYPES.COMMERCIAL },
  { label: 'Non-Commercial', value: AD_TYPES.NON_COMMERCIAL },
];

export const AD_STATUSES = {
  ACTIVE: 0,
  PAUSED: 1,
  ARCHIVED: 2,
};

export const AD_STATUS_STYLES = {
  [AD_STATUSES.ACTIVE]: { label: 'Active', classes: 'bg-[var(--color-primary-light)] text-[var(--color-primary-hover)]' },
  [AD_STATUSES.PAUSED]: { label: 'Paused', classes: 'bg-amber-400/12 text-amber-700' },
  [AD_STATUSES.ARCHIVED]: { label: 'Archived', classes: 'bg-black/5 text-gray-400' },
};
