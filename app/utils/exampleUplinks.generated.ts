export interface ExampleUplink {
  protocol: 'TULIP2' | 'TULIP3'
  description: string
  hex: string
}

export const EXAMPLE_UPLINKS: Readonly<Record<string, readonly ExampleUplink[]>> = {
  'a2g': [
    {
      protocol: 'TULIP2',
      description: 'data message: 01 data message with 2 active measurement channels',
      hex: '010042DC6666442286660000000000000000000000000000000001',
    },
    {
      protocol: 'TULIP2',
      description: 'technical message: 04 data message',
      hex: '04000F',
    },
    {
      protocol: 'TULIP2',
      description: 'radio unit message: 05 data message',
      hex: '050D0102',
    },
    {
      protocol: 'TULIP2',
      description: 'Radio unit identification message: metrology information message',
      hex: '07660D0012030A8237313030455758360000000000000000C51C4000451C4000010B0214282E',
    },
    {
      protocol: 'TULIP2',
      description: 'keep-alive message: keep alive',
      hex: '0821C9',
    },
    {
      protocol: 'TULIP2',
      description: 'data message: 01 data message only 1 measurement channel (only pressure for longer battery life)',
      hex: '0101BE5CF94C',
    },
    {
      protocol: 'TULIP2',
      description: 'Radio unit identification message low power version: metrology information message',
      hex: '07010D0012030500325930303030314847485A0000000000C51C4000451C400001',
    },
    {
      protocol: 'TULIP2',
      description: 'data message: 01 data message with 2 active measurement channels (small value)',
      hex: '0100C2DDCCCDC29200000000000000000000000000000000000003',
    },
  ],
  'flru': [
    {
      protocol: 'TULIP2',
      description: 'data message: 01 data message with 1 active measurement channels',
      hex: '0100002E97',
    },
    {
      protocol: 'TULIP2',
      description: 'data message: 02 data message with 1 active measurement channels',
      hex: '0207001EB0',
    },
    {
      protocol: 'TULIP2',
      description: 'process alarm message: alert message low threshold',
      hex: '031100000D73',
    },
    {
      protocol: 'TULIP2',
      description: 'technical message: alert message general instrument error',
      hex: '040000040001',
    },
    {
      protocol: 'TULIP2',
      description: 'radio unit message: Battery is low and RF duty-cycle limit was exceeded',
      hex: '050D0005',
    },
    {
      protocol: 'TULIP2',
      description: 'Radio unit identification message: metrology information message',
      hex: '07110F0000140A00000000447A00003C',
    },
    {
      protocol: 'TULIP2',
      description: 'keep-alive message: keep alive',
      hex: '081F00C781A1006CA4F8',
    },
    {
      protocol: 'TULIP2',
      description: 'Extended identification message: extended radio unit & instrument identification',
      hex: '090A0F526565644D75737465722D3100BC614E00030001000000040200353E4E4E364555535832030106',
    },
    {
      protocol: 'TULIP3',
      description: 'data message: data message with compact encoding for 1 channel',
      hex: '1001062E97',
    },
    {
      protocol: 'TULIP3',
      description: 'process alarm message: low threshold alarm of 1st channel appears',
      hex: '12010080',
    },
    {
      protocol: 'TULIP3',
      description: 'device alarm message: Communication module alarms - low voltage and air time limitation',
      hex: '13010028',
    },
    {
      protocol: 'TULIP3',
      description: 'device alarm message: Sensor module alarms - sensor communication error',
      hex: '1302000001',
    },
    {
      protocol: 'TULIP3',
      description: 'device alarm message: Channel alarms - minimum physical limit for channel 1 sensor 1 (distance)',
      hex: '1303000010',
    },
    {
      protocol: 'TULIP3',
      description: 'keep alive message: Battery powered, 2 configs have been made and battery at 100%',
      hex: '160160000264',
    },
    {
      protocol: 'TULIP3',
      description: 'identification message: Read identification response with serial number',
      hex: '140201AB3141303132334142433435',
    },
    {
      protocol: 'TULIP3',
      description: 'identification message: Write identification response - success',
      hex: '14030001000300',
    },
  ],
  'gd20w': [
    {
      protocol: 'TULIP2',
      description: 'uplink - data message with channels 1,2 and 5 and no ongoing alarm',
      hex: '0104001254012135041754',
    },
    {
      protocol: 'TULIP2',
      description: 'uplink- process alarm message for channel 0 with high threshold alarm',
      hex: '0307000009BF',
    },
    {
      protocol: 'TULIP2',
      description: 'uplink - sensor technical alarm message for channel 0 with alarmtype 0400',
      hex: '0405000400',
    },
    {
      protocol: 'TULIP2',
      description: 'uplink - Device alarm message with battery low alarm triggered',
      hex: '05020001',
    },
    {
      protocol: 'TULIP2',
      description: 'uplink - Configuration status message with main configuration',
      hex: '060120040000003C00050000003C000100',
    },
    {
      protocol: 'TULIP2',
      description: 'uplink - Device identification message',
      hex: '070015400200010050484F454E49585F4642000407030A0101176E040C03076400000000000000',
    },
    {
      protocol: 'TULIP2',
      description: 'uplink - Keep alive message with restart event and 99% battery estimation',
      hex: '080063',
    },
    {
      protocol: 'TULIP2',
      description: 'uplink - Extended device identification message with measuring ranges',
      hex: '090000000000414000000000000048435000C220000042A0000000000000412000000000000043480000BF8000003F800000',
    },
  ],
  'netris1': [
    {
      protocol: 'TULIP2',
      description: 'data message: 01 data message (voltage)',
      hex: '0100000CB3',
    },
    {
      protocol: 'TULIP2',
      description: 'data message: 02 data message (voltage)',
      hex: '0207001EB0',
    },
    {
      protocol: 'TULIP2',
      description: 'data message: Process Alarm Message (voltage/low threshold)',
      hex: '031100010D73',
    },
    {
      protocol: 'TULIP2',
      description: 'data message: Technical Alarm Message',
      hex: '0401000081',
    },
    {
      protocol: 'TULIP2',
      description: 'data message: Device Alarm Message',
      hex: '05000001',
    },
    {
      protocol: 'TULIP2',
      description: 'configuration status message: Device confirms configuration transaction 3 was accepted and applied (0x06 0x03 0x20)',
      hex: '060320',
    },
    {
      protocol: 'TULIP2',
      description: 'data message: Keep-Alive Alarm Message',
      hex: '08003F',
    },
    {
      protocol: 'TULIP2',
      description: 'data message: Measurement Input Failure Alarm Message',
      hex: '0A00000004',
    },
    {
      protocol: 'TULIP3',
      description: 'data message: normal data message with compact encoding',
      hex: '1001062E97',
    },
    {
      protocol: 'TULIP3',
      description: 'process alarm message: low threshold alarm of 2nd channel',
      hex: '12010480',
    },
    {
      protocol: 'TULIP3',
      description: 'device alarm message: Communication module alarms - low voltage and air time limitation',
      hex: '13010028',
    },
    {
      protocol: 'TULIP3',
      description: 'device alarm message: Sensor module alarms - sensor communication error',
      hex: '1302000001',
    },
    {
      protocol: 'TULIP3',
      description: 'device alarm message: Channel alarms - minimum physical limit for channel 1 sensor 1 and maximum physical limit for channel 2 sensor 1 (device temperature)',
      hex: '1303000010',
    },
    {
      protocol: 'TULIP3',
      description: 'identification message: partial registers',
      hex: '140100041E02010107C1010F020101',
    },
    {
      protocol: 'TULIP3',
      description: 'identification message: register update message',
      hex: '14040F2102',
    },
    {
      protocol: 'TULIP3',
      description: 'identification message: Contains Serial number',
      hex: '140201AB3141303132334142433435',
    },
  ],
  'netris2': [
    {
      protocol: 'TULIP2',
      description: 'data message: 1 data message and no ongoing alarm',
      hex: '011F011807',
    },
    {
      protocol: 'TULIP2',
      description: 'data message: 2 data messages and at least one ongoing alarm',
      hex: '02000308D31F90',
    },
    {
      protocol: 'TULIP2',
      description: 'process alarm message: alarm message low threshold',
      hex: '031100000D73',
    },
    {
      protocol: 'TULIP2',
      description: 'technical alarm message: short condition on channel 0 and open condition on channel 1',
      hex: '0400030201',
    },
    {
      protocol: 'TULIP2',
      description: 'configuration status message: configuration status message',
      hex: '060120',
    },
    {
      protocol: 'TULIP2',
      description: 'radio unit identification message: radio unit identification message',
      hex: '07000E000106000110000001314131333755395430364B00',
    },
    {
      protocol: 'TULIP2',
      description: 'keep alive message: keep alive message',
      hex: '080C0000001300000020631A',
    },
    {
      protocol: 'TULIP2',
      description: 'data message: 1 data message and no ongoing alarm',
      hex: '0114011807',
    },
    {
      protocol: 'TULIP3',
      description: 'data message: compact encoding for sensor1/channel1 and sensor2/channel1',
      hex: '1001062E9746152F',
    },
    {
      protocol: 'TULIP3',
      description: 'process alarm message: low threshold alarm on sensor2/channel1',
      hex: '12014080',
    },
    {
      protocol: 'TULIP3',
      description: 'device alarm message: communication module alarms - low and air time limitation',
      hex: '13010028',
    },
    {
      protocol: 'TULIP3',
      description: 'device alarm message: sensor alarms - communication error',
      hex: '1302000001',
    },
    {
      protocol: 'TULIP3',
      description: 'device alarm message: channel alarms - min physical on sensor1/channel1 and max physical on sensor2/channel1',
      hex: '1303000010400020',
    },
    {
      protocol: 'TULIP3',
      description: 'keep alive message: battery powered, revision counter 2, battery 100%',
      hex: '160160000264',
    },
    {
      protocol: 'TULIP3',
      description: 'process alarm message: low threshold alarm disappears on sensor2/channel1',
      hex: '12014000',
    },
  ],
  'netris-f': [
    {
      protocol: 'TULIP2',
      description: 'data message: 01 data message with 2 active measurement channels',
      hex: '0141261C301A88',
    },
    {
      protocol: 'TULIP2',
      description: 'data message: 02 data message with 2 active measurement channels',
      hex: '02002309B91AF0',
    },
    {
      protocol: 'TULIP2',
      description: 'process alarm message: alert message low threshold',
      hex: '03000119B4',
    },
    {
      protocol: 'TULIP2',
      description: 'technical message: alert message general instrument error',
      hex: '040001',
    },
    {
      protocol: 'TULIP2',
      description: 'radio unit message: Battery is low',
      hex: '0500001C',
    },
    {
      protocol: 'TULIP2',
      description: 'configuration status message: configuration successful',
      hex: '060F20',
    },
    {
      protocol: 'TULIP2',
      description: 'Radio unit identification message: metrology information message',
      hex: '0741120002000100323230313038303234370002C39C4000439C4000C234000042DC0000B920',
    },
    {
      protocol: 'TULIP2',
      description: 'keep-alive message: keep alive',
      hex: '08003F',
    },
    {
      protocol: 'TULIP3',
      description: 'data message: normal data message with compact encoding',
      hex: '1001062E970E152F',
    },
    {
      protocol: 'TULIP3',
      description: 'process alarm message: low threshold alarm of 2nd channel',
      hex: '12010880',
    },
    {
      protocol: 'TULIP3',
      description: 'device alarm message: Communication module alarms - low voltage and air time limitation',
      hex: '13010028',
    },
    {
      protocol: 'TULIP3',
      description: 'device alarm message: Sensor module alarms - sensor communication error',
      hex: '1302000001',
    },
    {
      protocol: 'TULIP3',
      description: 'device alarm message: Channel alarms - minimum physical limit for channel 1 sensor 1 (strain) and maximum physical limit for channel 2 sensor 1 (device temperature)',
      hex: '1303000010080020',
    },
    {
      protocol: 'TULIP3',
      description: 'identification message: partial registers',
      hex: '140100041E02010107C1030F021DB915420101',
    },
    {
      protocol: 'TULIP3',
      description: 'identification message: register update message',
      hex: '14040F021DB9',
    },
    {
      protocol: 'TULIP3',
      description: 'identification message: Contains Serial number',
      hex: '140201AB3141303132334142433435',
    },
  ],
  'peu': [
    {
      protocol: 'TULIP2',
      description: 'data message: 01 data message with 2 active measurement channels',
      hex: '0100002E971253',
    },
    {
      protocol: 'TULIP2',
      description: 'data message: 02 data message with 1 active measurement channels',
      hex: '0207001EB0',
    },
    {
      protocol: 'TULIP2',
      description: 'process alarm message: alert message low threshold',
      hex: '031100000D73',
    },
    {
      protocol: 'TULIP2',
      description: 'technical message: alert message general instrument error',
      hex: '040000040001',
    },
    {
      protocol: 'TULIP2',
      description: 'radio unit message: Battery is low and RF duty-cycle limit was exceeded',
      hex: '050D0005',
    },
    {
      protocol: 'TULIP2',
      description: 'Radio unit identification message: metrology information message',
      hex: '07110F0000150300000000412000000701C22000004270000001',
    },
    {
      protocol: 'TULIP2',
      description: 'keep-alive message: keep alive',
      hex: '081F00C781A1006CA4F8',
    },
    {
      protocol: 'TULIP2',
      description: 'Extended identification message: extended radio unit & instrument identification',
      hex: '090A0F50484F454E49585F464E424E00BC614E00000000000100000800353E4E4E364555535832030106',
    },
    {
      protocol: 'TULIP3',
      description: 'data message: data message with compact encoding for 2 channels',
      hex: '1001062E970E152F',
    },
    {
      protocol: 'TULIP3',
      description: 'process alarm message: low threshold alarm of 2nd channel appears',
      hex: '12010880',
    },
    {
      protocol: 'TULIP3',
      description: 'device alarm message: Communication module alarms - low voltage and air time limitation',
      hex: '13010028',
    },
    {
      protocol: 'TULIP3',
      description: 'device alarm message: Sensor module alarms - sensor communication error',
      hex: '1302000001',
    },
    {
      protocol: 'TULIP3',
      description: 'device alarm message: Channel alarms - minimum physical limit for channel 1 (pressure) and maximum physical limit for channel 2 (device temperature)',
      hex: '1303000010080020',
    },
    {
      protocol: 'TULIP3',
      description: 'keep alive message: Battery powered, 2 configs have been made and battery at 100%',
      hex: '160160000264',
    },
    {
      protocol: 'TULIP3',
      description: 'identification message: Read identification response with serial number',
      hex: '140201AB3141303132334142433435',
    },
    {
      protocol: 'TULIP3',
      description: 'identification message: Write identification response - success',
      hex: '14030001000300',
    },
  ],
  'pew': [
    {
      protocol: 'TULIP2',
      description: 'data message: 01 data message with 2 active measurement channels and battery voltage',
      hex: '01002309B91AF0',
    },
    {
      protocol: 'TULIP2',
      description: 'data message: 02 data message with 2 active measurement channels with alarm present',
      hex: '02002309B91AF0',
    },
    {
      protocol: 'TULIP2',
      description: 'process alarm message: alert message rising threshold',
      hex: '03000119B4',
    },
    {
      protocol: 'TULIP2',
      description: 'technical message: sensor communication error triggered',
      hex: '040010',
    },
    {
      protocol: 'TULIP2',
      description: 'device alarm message: low battery',
      hex: '0500001C',
    },
    {
      protocol: 'TULIP2',
      description: 'configuration status message: configuration successful',
      hex: '060120',
    },
    {
      protocol: 'TULIP2',
      description: 'mioty main configuration message',
      hex: '0B0300000E1000020000012C00010000',
    },
    {
      protocol: 'TULIP2',
      description: 'mioty process alarm configuration message for pressure',
      hex: '0C03000064801388',
    },
    {
      protocol: 'TULIP3',
      description: 'data message: normal data message with compact encoding',
      hex: '1001062E970E152F',
    },
    {
      protocol: 'TULIP3',
      description: 'process alarm message: low threshold alarm of 2nd channel',
      hex: '12010880',
    },
    {
      protocol: 'TULIP3',
      description: 'device alarm message: Communication module alarms - low voltage and air time limitation',
      hex: '13010028',
    },
    {
      protocol: 'TULIP3',
      description: 'device alarm message: Sensor module alarms - sensor communication error',
      hex: '1302000001',
    },
    {
      protocol: 'TULIP3',
      description: 'device alarm message: Channel alarms - minimum physical limit for channel 1 sensor 1 (pressure) and maximum physical limit for channel 2 sensor 1 (device temperature)',
      hex: '1303000010080020',
    },
    {
      protocol: 'TULIP3',
      description: 'identification message: partial registers',
      hex: '140100041E02010107C1030F02030715420101',
    },
    {
      protocol: 'TULIP3',
      description: 'identification message: register update message',
      hex: '14040F2107',
    },
    {
      protocol: 'TULIP3',
      description: 'identification message: Contains Serial number',
      hex: '140201AB3141303132334142433435',
    },
  ],
  'pgu': [
    {
      protocol: 'TULIP2',
      description: 'data message: 01 data message with 2 active measurement channels',
      hex: '0100002E971253',
    },
    {
      protocol: 'TULIP2',
      description: 'data message: 02 data message with 1 active measurement channels',
      hex: '0207001EB0',
    },
    {
      protocol: 'TULIP2',
      description: 'process alarm message: alert message low threshold',
      hex: '031100000D73',
    },
    {
      protocol: 'TULIP2',
      description: 'technical message: alert message general instrument error',
      hex: '040000040001',
    },
    {
      protocol: 'TULIP2',
      description: 'radio unit message: Battery is low and RF duty-cycle limit was exceeded',
      hex: '050D0005',
    },
    {
      protocol: 'TULIP2',
      description: 'Radio unit identification message: metrology information message',
      hex: '07110F0000150300000000412000000701C22000004270000001',
    },
    {
      protocol: 'TULIP2',
      description: 'keep-alive message: keep alive',
      hex: '081F00C781A1006CA4F8',
    },
    {
      protocol: 'TULIP2',
      description: 'Extended identification message: extended radio unit & instrument identification',
      hex: '090A0F50484F454E49585F464E424E00BC614E00000000000100000800353E4E4E364555535832030106',
    },
    {
      protocol: 'TULIP3',
      description: 'data message: data message with compact encoding for 2 channels',
      hex: '1001062E970E152F',
    },
    {
      protocol: 'TULIP3',
      description: 'process alarm message: low threshold alarm of 2nd channel appears',
      hex: '12010880',
    },
    {
      protocol: 'TULIP3',
      description: 'device alarm message: Communication module alarms - low voltage and air time limitation',
      hex: '13010028',
    },
    {
      protocol: 'TULIP3',
      description: 'device alarm message: Sensor module alarms - sensor communication error',
      hex: '1302000001',
    },
    {
      protocol: 'TULIP3',
      description: 'device alarm message: Channel alarms - minimum physical limit for channel 1 (pressure) and maximum physical limit for channel 2 (device temperature)',
      hex: '1303000010080020',
    },
    {
      protocol: 'TULIP3',
      description: 'keep alive message: Battery powered, 2 configs have been made and battery at 100%',
      hex: '160160000264',
    },
    {
      protocol: 'TULIP3',
      description: 'identification message: Read identification response with serial number',
      hex: '140201AB3141303132334142433435',
    },
    {
      protocol: 'TULIP3',
      description: 'identification message: Write identification response - success',
      hex: '14030001000300',
    },
  ],
  'pgw23': [
    {
      protocol: 'TULIP2',
      description: 'data message: 01 data message with 2 active measurement channels and battery voltage',
      hex: '01002309B9226E',
    },
    {
      protocol: 'TULIP2',
      description: 'data message: 02 data message with 2 active measurement channels with alarm present',
      hex: '02002309B9226E',
    },
    {
      protocol: 'TULIP2',
      description: 'process alarm message: alert message rising threshold',
      hex: '03000119B4',
    },
    {
      protocol: 'TULIP2',
      description: 'technical message: alert message general instrument error',
      hex: '04000119B40932C8',
    },
    {
      protocol: 'TULIP2',
      description: 'device alarm message: low temperature',
      hex: '050040EC',
    },
    {
      protocol: 'TULIP2',
      description: 'configuration status message: configuration successful',
      hex: '060100',
    },
    {
      protocol: 'TULIP2',
      description: 'device identification message: metrology information message',
      hex: '07000A020001000500010050484F454E49585F464200020000000000002041000020C2000070420720',
    },
    {
      protocol: 'TULIP2',
      description: 'keep-alive message: keep alive',
      hex: '08003F',
    },
  ],
  'tgu': [
    {
      protocol: 'TULIP2',
      description: 'data message: 01 data message with 2 active measurement channels',
      hex: '0100002E971253',
    },
    {
      protocol: 'TULIP2',
      description: 'data message: 02 data message with 1 active measurement channels',
      hex: '0207001EB0',
    },
    {
      protocol: 'TULIP2',
      description: 'process alarm message: alert message low threshold',
      hex: '031100000D73',
    },
    {
      protocol: 'TULIP2',
      description: 'technical message: alert message general instrument error',
      hex: '040000040001',
    },
    {
      protocol: 'TULIP2',
      description: 'radio unit message: Battery is low and RF duty-cycle limit was exceeded',
      hex: '050D0005',
    },
    {
      protocol: 'TULIP2',
      description: 'Radio unit identification message: metrology information message',
      hex: '07110F00001601C1A00000430C00000101C22000004270000001',
    },
    {
      protocol: 'TULIP2',
      description: 'keep-alive message: keep alive',
      hex: '081F00C781A1006CA4F8',
    },
    {
      protocol: 'TULIP2',
      description: 'Extended identification message: extended radio unit & instrument identification',
      hex: '090A0F30303041313037373538392000BC614E00000001000000000800353E4E4E364555535832030106',
    },
    {
      protocol: 'TULIP3',
      description: 'data message: data message with compact encoding for 2 channels',
      hex: '1001062E970E152F',
    },
    {
      protocol: 'TULIP3',
      description: 'process alarm message: low threshold alarm of 2nd channel appears',
      hex: '12010880',
    },
    {
      protocol: 'TULIP3',
      description: 'device alarm message: Communication module alarms - low voltage and air time limitation',
      hex: '13010028',
    },
    {
      protocol: 'TULIP3',
      description: 'device alarm message: Sensor module alarms - sensor communication error',
      hex: '1302000001',
    },
    {
      protocol: 'TULIP3',
      description: 'device alarm message: Channel alarms - minimum physical limit for channel 1 (temperature) and maximum physical limit for channel 2 (device temperature)',
      hex: '1303000010080020',
    },
    {
      protocol: 'TULIP3',
      description: 'keep alive message: Battery powered, 2 configs have been made and battery at 100%',
      hex: '160160000264',
    },
    {
      protocol: 'TULIP3',
      description: 'identification message: Read identification response with serial number',
      hex: '140201AB3141303132334142433435',
    },
    {
      protocol: 'TULIP3',
      description: 'identification message: Write identification response - success',
      hex: '14030001000300',
    },
  ],
  'tru': [
    {
      protocol: 'TULIP2',
      description: 'data message: 01 data message with 1 active measurement channels',
      hex: '0100002E97',
    },
    {
      protocol: 'TULIP2',
      description: 'data message: 02 data message with 1 active measurement channels',
      hex: '0207001EB0',
    },
    {
      protocol: 'TULIP2',
      description: 'process alarm message: alert message low threshold',
      hex: '031100000D73',
    },
    {
      protocol: 'TULIP2',
      description: 'technical message: alert message general instrument error',
      hex: '040000040001',
    },
    {
      protocol: 'TULIP2',
      description: 'radio unit message: Battery is low and RF duty-cycle limit was exceeded',
      hex: '050D0005',
    },
    {
      protocol: 'TULIP2',
      description: 'Radio unit identification message: metrology information message',
      hex: '07110F00001001C1A00000430C000001',
    },
    {
      protocol: 'TULIP2',
      description: 'keep-alive message: keep alive',
      hex: '081F00C781A1006CA4F8',
    },
    {
      protocol: 'TULIP2',
      description: 'Extended identification message: extended radio unit & instrument identification',
      hex: '090A0F5254444D75737465722D313000BC614E00030001000000040200353E4E4E364555535832030106',
    },
    {
      protocol: 'TULIP3',
      description: 'data message: data message with compact encoding for 1 channel',
      hex: '1001062E97',
    },
    {
      protocol: 'TULIP3',
      description: 'process alarm message: low threshold alarm of 1st channel appears',
      hex: '12010080',
    },
    {
      protocol: 'TULIP3',
      description: 'device alarm message: Communication module alarms - low voltage and air time limitation',
      hex: '13010028',
    },
    {
      protocol: 'TULIP3',
      description: 'device alarm message: Sensor module alarms - sensor communication error',
      hex: '1302000001',
    },
    {
      protocol: 'TULIP3',
      description: 'device alarm message: Channel alarms - minimum physical limit for channel 1 sensor 1 (temperature)',
      hex: '1303000010',
    },
    {
      protocol: 'TULIP3',
      description: 'keep alive message: Battery powered, 2 configs have been made and battery at 100%',
      hex: '160160000264',
    },
    {
      protocol: 'TULIP3',
      description: 'identification message: Read identification response with serial number',
      hex: '140201AB3141303132334142433435',
    },
    {
      protocol: 'TULIP3',
      description: 'identification message: Write identification response - success',
      hex: '14030001000300',
    },
  ],
  'trw': [
    {
      protocol: 'TULIP2',
      description: 'data message: 01 data message (temperature)',
      hex: '0100000CB3',
    },
    {
      protocol: 'TULIP2',
      description: 'data message: 02 data message (temperature)',
      hex: '0207001EB0',
    },
    {
      protocol: 'TULIP2',
      description: 'data message: Process Alarm Message (temperature/low threshold)',
      hex: '031100010D73',
    },
    {
      protocol: 'TULIP2',
      description: 'data message: Technical Alarm Message',
      hex: '0401000081',
    },
    {
      protocol: 'TULIP2',
      description: 'data message: Device Alarm Message',
      hex: '05000001',
    },
    {
      protocol: 'TULIP2',
      description: 'configuration status message: Device confirms configuration transaction 3 was accepted and applied (0x06 0x03 0x20)',
      hex: '060320',
    },
    {
      protocol: 'TULIP2',
      description: 'data message: Keep-Alive Alarm Message',
      hex: '08003F',
    },
    {
      protocol: 'TULIP2',
      description: 'data message: Measurement Input Failure Alarm Message',
      hex: '0900000004',
    },
    {
      protocol: 'TULIP3',
      description: 'data message: normal data message with compact encoding',
      hex: '1001062E97',
    },
    {
      protocol: 'TULIP3',
      description: 'process alarm message: low threshold alarm of 2nd channel',
      hex: '12010480',
    },
    {
      protocol: 'TULIP3',
      description: 'device alarm message: Communication module alarms - low voltage and air time limitation',
      hex: '13010028',
    },
    {
      protocol: 'TULIP3',
      description: 'device alarm message: Sensor module alarms - sensor communication error',
      hex: '1302000001',
    },
    {
      protocol: 'TULIP3',
      description: 'device alarm message: Channel alarms - minimum physical limit for channel 1 sensor 1 (pressure) and maximum physical limit for channel 2 sensor 1 (device temperature)',
      hex: '1303000010',
    },
    {
      protocol: 'TULIP3',
      description: 'identification message: partial registers',
      hex: '140100041E02010107C1010F020101',
    },
    {
      protocol: 'TULIP3',
      description: 'identification message: register update message',
      hex: '14040F2102',
    },
    {
      protocol: 'TULIP3',
      description: 'identification message: Contains Serial number',
      hex: '140201AB3141303132334142433435',
    },
  ],
} as const
