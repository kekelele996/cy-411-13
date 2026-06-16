export const TAG_COLORS = [
  'blue',
  'gold',
  'green',
  'purple',
  'cyan',
  'magenta',
  'orange',
  'red',
  'geekblue',
  'lime'
] as const;

export type TagColor = (typeof TAG_COLORS)[number];
