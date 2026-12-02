import type { SummaryCardDefinition } from '../../../lib/types';
import { blueprintCard } from './blueprint';
import { catalogCard } from './catalog';
import { monographCard } from './monograph';
import { passportCard } from './passport';
import { vinylCard } from './vinyl';

export const SUMMARY_CARDS: SummaryCardDefinition[] = [
  catalogCard,
  passportCard,
  vinylCard,
  blueprintCard,
  monographCard,
];
