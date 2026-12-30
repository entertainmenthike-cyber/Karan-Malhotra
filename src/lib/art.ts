/** The illustrations that ship with the site. Uploads always win over these. */
export const art = {
  b1: 'Camera and a row of shops', b2: 'Megaphone over a crowd', b3: 'Giant stopwatch', b4: 'Menu as tall as a building',
  b5: 'Small creator, close crowd', b6: 'Half-raised shutter and map pin', d1: 'One dim figure, three lit ones',
  d2: 'Night map with three pins', d3: 'Twenty-one little shops', w4: 'Phone as tall as a cinema', w5: 'Row of doors',
  w6: 'Giant yellow record', w7: 'Delhi street with yellow boxes', lookup: 'Glowing floor and a queue', lookoff: 'Dark building',
  mic: 'Microphone under spotlights', about: 'Man on a hill at sunset', blogtop: 'City at night (page header)', scene: 'Street scene with hoarding',
} as const

export type ArtKey = keyof typeof art
export const artOptions = Object.entries(art).map(([value, label]) => ({ value, label }))
/** Illustrations that also have a 1200 x 630 share picture. */
export const shareArt = new Set(['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'lookup', 'mic', 'about'])
