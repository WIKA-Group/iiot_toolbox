<script setup lang="ts">
import type { Protocol } from '~/utils/devices'
import { regionsOfProtocol } from '~/utils/regions'

const props = defineProps<{
  protocols: readonly Protocol[]
}>()

const { t } = useI18n()

const entries = computed(() => props.protocols.map(protocol => ({
  protocol,
  regions: regionsOfProtocol(protocol),
})))
</script>

<template>
  <UPopover arrow>
    <UButton
      icon="mdi:information-outline"
      size="xs"
      color="neutral"
      variant="link"
      class="p-0.5"
      :aria-label="t('region.infoLabel')"
    />
    <template #content>
      <div class="flex max-w-sm flex-col gap-3 p-3 text-sm">
        <p class="m-0 font-semibold text-highlighted">
          {{ t('region.infoTitle') }}
        </p>
        <p class="m-0 text-muted">
          {{ t('region.infoIntro') }}
        </p>
        <ul class="m-0 flex list-none flex-col gap-2 p-0">
          <li
            v-for="entry in entries"
            :key="entry.protocol"
            class="flex flex-col gap-0.5"
          >
            <span class="font-medium text-highlighted">{{ entry.regions.join(', ') }}</span>
            <span class="text-xs text-dimmed">{{ t('region.protocol', { protocol: entry.protocol }) }}</span>
          </li>
        </ul>
        <NuxtLink
          to="/parsers#regions"
          class="text-primary underline"
        >
          {{ t('region.guideLink') }}
        </NuxtLink>
      </div>
    </template>
  </UPopover>
</template>
