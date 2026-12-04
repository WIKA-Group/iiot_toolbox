import type { RegionId } from '~/utils/regions'

export function useRegions() {
  const { t } = useI18n()

  // Plan codes are short, but a long list is still shortened to "A, B +N"; the info popover lists all.
  function summary(ids: readonly RegionId[], max = 3): string {
    if (ids.length <= max) return ids.join(', ')
    return `${ids.slice(0, max).join(', ')} ${t('region.more', { count: ids.length - max })}`
  }

  return { summary }
}
