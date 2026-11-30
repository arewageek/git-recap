import type { SummaryCardDefinition } from '../../../lib/types';
import { blueprintCard } from './blueprint';
import { catalogCard } from './catalog';
import { monographCard } from './monograph';
import { receiptCard } from './receipt';
import { vinylCard } from './vinyl';

export const SUMMARY_CARDS: SummaryCardDefinition[] = [
  catalogCard,
  vinylCard,
  receiptCard,
  blueprintCard,
  monographCard,
];
