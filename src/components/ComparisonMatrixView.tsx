import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { OUR_PRODUCT } from '../data/mockBattlecards';
import type { CompetitorProfile } from '../types/battlecard';

interface ComparisonMatrixViewProps {
  competitors: CompetitorProfile[];
  activeCompetitorId: string;
  onOpenEvidence: (evidenceId: string) => void;
}

export function ComparisonMatrixView({
  competitors,
  activeCompetitorId,
  onOpenEvidence,
}: ComparisonMatrixViewProps) {
  return (
    <div className="space-y-6">
      {/* Side-by-Side Pricing Table */}
      <section className="ledger-card overflow-hidden">
        <div className="border-b border-border px-5 py-4">
          <h2 className="type-h2 text-ink-primary">Pricing &amp; Packaging Matrix</h2>
          <p className="type-caption mt-0.5 text-ink-muted">
            Side-by-side comparison highlighting hidden platform fees, SSO paywalls, and metering caps.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead>
              <tr className="border-b border-border bg-subtle/80">
                <th className="type-caption px-4 py-3 text-ink-muted">Tier / Metric</th>
                <th className="bg-brand-tint/70 px-4 py-3">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[13px] font-semibold text-brand">{OUR_PRODUCT.name}</span>
                    <span className="rounded-pill bg-brand px-1.5 py-0.5 text-[10px] font-medium text-white">
                      Us
                    </span>
                  </div>
                </th>
                {competitors.map((comp) => {
                  const isActive = comp.id === activeCompetitorId;
                  return (
                    <th
                      key={comp.id}
                      className={`px-4 py-3 ${isActive ? 'bg-surface' : ''}`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[13px] font-semibold text-ink-primary">
                          {comp.name}
                        </span>
                        <span className="font-mono-num text-[11px] font-medium text-ink-muted">
                          {comp.winRateAgainst} win
                        </span>
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-[13px]">
              <tr>
                <td className="px-4 py-3.5 font-medium text-ink-secondary">Entry / Starter</td>
                <td className="bg-brand-tint/40 px-4 py-3.5">
                  <p className="font-mono-num font-semibold text-ink-primary">
                    {OUR_PRODUCT.tiers[0].price}
                  </p>
                  <p className="mt-1 text-[12px] text-ink-secondary">
                    {OUR_PRODUCT.tiers[0].notes}
                  </p>
                </td>
                {competitors.map((comp) => {
                  const tier = comp.pricingTiers[0];
                  return (
                    <td key={comp.id} className="px-4 py-3.5 align-top">
                      <p className="font-mono-num font-semibold text-ink-primary">
                        {tier?.priceMonthly ?? '—'}
                      </p>
                      <p className="text-[11px] text-ink-muted">{tier?.billingNote}</p>
                      {tier?.hiddenCatch ? (
                        <p className="mt-1.5 flex items-start gap-1 text-[11px] text-signal-quarantine">
                          <AlertCircle className="mt-0.5 h-3 w-3 shrink-0" />
                          <span>{tier.hiddenCatch}</span>
                        </p>
                      ) : null}
                    </td>
                  );
                })}
              </tr>
              <tr>
                <td className="px-4 py-3.5 font-medium text-ink-secondary">Mid / Growth</td>
                <td className="bg-brand-tint/40 px-4 py-3.5">
                  <p className="font-mono-num font-semibold text-ink-primary">
                    {OUR_PRODUCT.tiers[1].price}
                  </p>
                  <p className="mt-1 text-[12px] text-ink-secondary">
                    {OUR_PRODUCT.tiers[1].notes}
                  </p>
                </td>
                {competitors.map((comp) => {
                  const tier = comp.pricingTiers[1];
                  return (
                    <td key={comp.id} className="px-4 py-3.5 align-top">
                      <p className="font-mono-num font-semibold text-ink-primary">
                        {tier?.priceMonthly ?? '—'}
                      </p>
                      <p className="text-[11px] text-ink-muted">{tier?.billingNote}</p>
                      {tier?.hiddenCatch ? (
                        <p className="mt-1.5 flex items-start gap-1 text-[11px] text-signal-quarantine">
                          <AlertCircle className="mt-0.5 h-3 w-3 shrink-0" />
                          <span>{tier.hiddenCatch}</span>
                        </p>
                      ) : null}
                    </td>
                  );
                })}
              </tr>
              <tr>
                <td className="px-4 py-3.5 font-medium text-ink-secondary">Enterprise / Scale</td>
                <td className="bg-brand-tint/40 px-4 py-3.5">
                  <p className="font-mono-num font-semibold text-ink-primary">
                    {OUR_PRODUCT.tiers[2].price}
                  </p>
                  <p className="mt-1 flex items-start gap-1 text-[12px] text-signal-verified">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    <span>{OUR_PRODUCT.tiers[2].notes}</span>
                  </p>
                </td>
                {competitors.map((comp) => {
                  const tier = comp.pricingTiers[2];
                  return (
                    <td key={comp.id} className="px-4 py-3.5 align-top">
                      {tier ? (
                        <>
                          <p className="font-mono-num font-semibold text-ink-primary">
                            {tier.priceMonthly}
                          </p>
                          <p className="text-[11px] text-ink-muted">{tier.billingNote}</p>
                          {tier.hiddenCatch ? (
                            <p className="mt-1.5 flex items-start gap-1 text-[11px] text-signal-quarantine">
                              <AlertCircle className="mt-0.5 h-3 w-3 shrink-0" />
                              <span>{tier.hiddenCatch}</span>
                            </p>
                          ) : null}
                        </>
                      ) : (
                        <span className="text-[12px] text-ink-muted">No separate Scale tier</span>
                      )}
                    </td>
                  );
                })}
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Recurring Customer Complaints Extracted from Reviews */}
      <section>
        <div className="mb-3 border-b border-border pb-2">
          <h2 className="type-h2 text-ink-primary">Recurring Customer Pain Points</h2>
          <p className="type-caption mt-0.5 text-ink-muted">
            Clustered directly from verified G2 and Capterra review records — click any citation to inspect raw quotes.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {competitors.map((comp) => {
            const maxMentions = Math.max(...comp.reviewThemes.map((t) => t.mentions), 1);
            return (
              <div key={comp.id} className="ledger-card flex flex-col p-4">
                <div className="flex items-center justify-between border-b border-border pb-2.5">
                  <h3 className="type-h3 text-ink-primary">{comp.name}</h3>
                  <span className="font-mono-num text-[11px] text-ink-muted">
                    {comp.evidence.length} sources
                  </span>
                </div>

                <div className="mt-3 space-y-3">
                  {comp.reviewThemes.map((theme) => {
                    const widthPct = Math.round((theme.mentions / maxMentions) * 100);
                    const source = comp.evidence.find((e) => e.id === theme.sampleSourceId);
                    const barColor =
                      theme.severity === 'high'
                        ? 'bg-signal-quarantine'
                        : theme.severity === 'medium'
                          ? 'bg-signal-material'
                          : 'bg-signal-info';

                    return (
                      <div key={theme.theme}>
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-[12.5px] font-medium text-ink-primary">
                            {theme.theme}
                          </p>
                          <span className="font-mono-num shrink-0 text-[11px] font-medium text-ink-muted">
                            {theme.mentions}
                          </span>
                        </div>
                        <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-subtle">
                          <div
                            className={`h-full rounded-full ${barColor}`}
                            style={{ width: `${widthPct}%` }}
                          />
                        </div>
                        <div className="mt-1.5">
                          <button
                            type="button"
                            onClick={() => onOpenEvidence(theme.sampleSourceId)}
                            className="citation-chip"
                          >
                            {source?.chipLabel ?? theme.sampleSourceId}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

