import type { BattlecardItem, CompetitorProfile } from '../types/battlecard';

const SECTION_LABELS: Record<BattlecardItem['section'], string> = {
  quick_dismiss: 'Quick Dismiss',
  landmine_questions: 'Landmine Questions',
  why_we_win: 'Why We Win',
  pricing_deltas: 'Pricing & Packaging Deltas',
  trap_objections: 'Trap-Setting Objections',
};

export function formatTalkTrackForCopy(
  competitor: CompetitorProfile,
  item: BattlecardItem
): string {
  const citationTags = item.sourceIds
    .map((id) => competitor.evidence.find((e) => e.id === id)?.chipLabel ?? id)
    .join(', ');

  return `${item.talkTrack}\n\n— ${competitor.name} · ${SECTION_LABELS[item.section]} [${citationTags}]`;
}

export function formatVerifiedCallBrief(competitor: CompetitorProfile): {
  markdown: string;
  includedCount: number;
  quarantinedCount: number;
} {
  const verifiedItems = competitor.battlecardItems.filter((item) => item.status === 'verified');
  const quarantinedCount = competitor.battlecardItems.length - verifiedItems.length;

  const lines: string[] = [
    `# Call Brief: ${competitor.name}`,
    `Updated: ${competitor.lastUpdated} | Win Rate vs ${competitor.name}: ${competitor.winRateAgainst}`,
    `Status: Sales-Ready (${verifiedItems.length} verified claims included, ${quarantinedCount} quarantined pending PMM review)`,
    '',
  ];

  const order: BattlecardItem['section'][] = [
    'quick_dismiss',
    'landmine_questions',
    'why_we_win',
    'pricing_deltas',
    'trap_objections',
  ];

  for (const section of order) {
    const items = verifiedItems.filter((i) => i.section === section);
    if (items.length === 0) continue;
    lines.push(`## ${SECTION_LABELS[section]}`);
    for (const item of items) {
      const citations = item.sourceIds
        .map((id) => competitor.evidence.find((e) => e.id === id)?.chipLabel ?? id)
        .join(', ');
      lines.push(`- **${item.title}** [${citations}]`);
      lines.push(`  > ${item.talkTrack}`);
    }
    lines.push('');
  }

  return {
    markdown: lines.join('\n'),
    includedCount: verifiedItems.length,
    quarantinedCount,
  };
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to legacy textarea copy
  }
  try {
    const el = document.createElement('textarea');
    el.value = text;
    el.style.position = 'fixed';
    el.style.opacity = '0';
    document.body.appendChild(el);
    el.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(el);
    return ok;
  } catch {
    return false;
  }
}

