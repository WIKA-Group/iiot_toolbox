import type { Protocol } from '~/utils/devices'

// A region is identified by its LoRaWAN frequency plan, the name shown in the network server and the device's "channel plan".
// Plans do not map cleanly to continents or countries, so no area names are shown next to them.
export type RegionId = 'EU868' | 'IN865' | 'US915' | 'AU915' | 'AS923'

const ALL_REGIONS: readonly RegionId[] = ['EU868', 'IN865', 'US915', 'AU915', 'AS923']

// The only place that says where a protocol is available. A new plan, or a protocol in more plans, is a change here.
const PROTOCOL_REGIONS: Readonly<Record<Protocol, readonly RegionId[]>> = {
  TULIP2: ['EU868', 'IN865'],
  TULIP3: ['US915', 'AU915', 'AS923'],
}

export const regionsOfProtocol = (protocol: Protocol): readonly RegionId[] => PROTOCOL_REGIONS[protocol]

export function regionsOfProtocols(protocols: readonly Protocol[]): RegionId[] {
  const available = new Set(protocols.flatMap(protocol => PROTOCOL_REGIONS[protocol]))
  return ALL_REGIONS.filter(id => available.has(id))
}

export const protocolsOfRegion = (region: RegionId, available: readonly Protocol[]): Protocol[] =>
  available.filter(protocol => PROTOCOL_REGIONS[protocol].includes(region))
