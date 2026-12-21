import type { FinancialBaseline, FinancialBaselineDraft } from '../../../core/models/finance';
import type {
  BaselineItem,
  BaselineItemInput,
  BaselineKind,
} from '../components/baseline-item-dialog/baseline-item-dialog';

const LIST = {
  income: 'incomeSources',
  expense: 'expenses',
  saving: 'savingPositions',
} as const satisfies Record<BaselineKind, keyof FinancialBaselineDraft>;

/** The origin link is the backend's; the item keeps it as long as its `id` is sent back. */
function input<T extends BaselineItem>(item: T): Omit<T, 'originImpactId'> {
  return Object.fromEntries(
    Object.entries(item).filter(([key]) => key !== 'originImpactId'),
  ) as Omit<T, 'originImpactId'>;
}

/** The PUT body that keeps the baseline as it is. */
export function toBaselineDraft(baseline: FinancialBaseline): FinancialBaselineDraft {
  return {
    incomeSources: baseline.incomeSources.map(input),
    expenses: baseline.expenses.map(input),
    savingPositions: baseline.savingPositions.map(input),
  };
}

/**
 * The whole baseline with one item replaced (same `id`) or added (no `id`), and the index the item has in its list,
 * which the backend's field errors (`incomeSources[2].money.amount`) refer to.
 */
export function withItem(
  baseline: FinancialBaseline,
  kind: BaselineKind,
  item: BaselineItemInput,
): { draft: FinancialBaselineDraft; index: number } {
  const draft = toBaselineDraft(baseline);
  const list = [...draft[LIST[kind]]] as BaselineItemInput[];
  const at = item.id ? list.findIndex((entry) => entry.id === item.id) : -1;
  const index = at >= 0 ? at : list.length;
  list[index] = item;
  return { draft: { ...draft, [LIST[kind]]: list }, index };
}

export function withoutItem(
  baseline: FinancialBaseline,
  kind: BaselineKind,
  id: string,
): FinancialBaselineDraft {
  const draft = toBaselineDraft(baseline);
  const list = draft[LIST[kind]] as readonly BaselineItemInput[];
  return { ...draft, [LIST[kind]]: list.filter((entry) => entry.id !== id) };
}

/**
 * Backend field errors of one item, keyed by the item field (`money.amount`, `effectiveTo`); errors of other items
 * are left out.
 */
export function itemFieldErrors(
  fieldErrors: Readonly<Record<string, string>>,
  kind: BaselineKind,
  index: number,
): Record<string, string> {
  const prefix = `${LIST[kind]}[${index}].`;
  return Object.fromEntries(
    Object.entries(fieldErrors)
      .filter(([path]) => path.startsWith(prefix))
      .map(([path, message]) => [path.slice(prefix.length), message]),
  );
}
