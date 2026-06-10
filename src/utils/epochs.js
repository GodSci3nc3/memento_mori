/**
 * Default life epochs for contextual visualization.
 * Users can add, edit, or remove these.
 */

export const DEFAULT_EPOCHS = [
  { id: 'childhood', label: 'Childhood', startYear: 0, endYear: 12, color: 'rgba(180,160,130,0.13)' },
  { id: 'adolescence', label: 'Adolescence', startYear: 12, endYear: 18, color: 'rgba(130,150,180,0.13)' },
  { id: 'young-adult', label: 'Young Adult', startYear: 18, endYear: 30, color: 'rgba(130,175,150,0.13)' },
]

export const EPOCH_COLORS = [
  'rgba(180,160,130,0.18)',
  'rgba(130,150,180,0.18)',
  'rgba(130,175,150,0.18)',
  'rgba(175,145,165,0.18)',
  'rgba(165,175,130,0.18)',
  'rgba(150,165,175,0.18)',
]

export function generateEpochId() {
  return 'epoch-' + Math.random().toString(36).slice(2, 8)
}
