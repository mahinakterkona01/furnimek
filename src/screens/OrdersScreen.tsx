import React from 'react';
import { SafeImage } from '../components/SafeImage';
import {
  AppTab,
  OrderRecord,
  SavedBlueprint,
  StudioConfig,
  UserRole,
} from '../types';

interface OrdersScreenProps {
  role: UserRole;
  orders: OrderRecord[];
  savedBlueprints: SavedBlueprint[];
  onApproveMilestone: (orderId: string, milestoneId: string) => void;
  onLoadBlueprint: (config: StudioConfig) => void;
  onNavigate: (tab: AppTab) => void;
}

export const OrdersScreen: React.FC<OrdersScreenProps> = ({
  role,
  orders,
  savedBlueprints,
  onApproveMilestone,
  onLoadBlueprint,
  onNavigate,
}) => {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 pt-5 pb-12 space-y-8">
      {/* Header Banner */}
      <section className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-[#faf3e9] rounded-xl p-5 shadow-xs">
        <div>
          <span className="font-mono text-xs text-[#855230] uppercase font-semibold tracking-wider">
            {role === 'maker'
              ? 'Verified Workshop Guild Portal'
              : 'Escrow Pipeline & Saved Drafts'}
          </span>
          <h1 className="font-display text-2xl sm:text-3xl text-black font-bold tracking-tight mt-0.5">
            {role === 'maker'
              ? 'Workshop Production Queue'
              : 'Orders & Saved Blueprints'}
          </h1>
          <p className="text-xs sm:text-sm text-[#444748] mt-1">
            {role === 'maker'
              ? 'Review incoming parametric CAD specs, submit moisture QA proofs, and track escrow disbursements.'
              : 'Track milestone QA photos, release escrow payments safely, or reopen your saved 3D furniture drafts.'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('3d-studio')}
          className="min-h-[44px] px-4 py-2.5 rounded-lg bg-black hover:bg-[#1c1b1b] text-white font-mono text-xs font-semibold flex items-center justify-center gap-2 shrink-0 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]">
            view_in_ar
          </span>
          <span>New 3D Design</span>
        </button>
      </section>

      {/* Active Escrow Orders */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-black">
            {role === 'maker'
              ? `Active Commissions (${orders.length})`
              : `Active Escrow Orders (${orders.length})`}
          </h2>
          <span className="font-mono text-xs text-[#855230] font-semibold">
            100% Milestone Shield
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {orders.map((order) => {
            const releasedSum = order.milestones
              .filter((m) => m.status === 'released')
              .reduce((acc, m) => acc + m.amount, 0);

            return (
              <article
                key={order.id}
                className="bg-white rounded-xl p-5 shadow-xs border border-[#e8e1d8]/80 space-y-4"
              >
                <div className="flex items-start gap-3.5">
                  <div className="w-20 h-20 rounded-lg overflow-hidden bg-[#eee7de] shrink-0">
                    <SafeImage
                      src={order.imageUrl}
                      alt={order.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-[#855230] font-semibold">
                        {order.id} · #{order.designCode}
                      </span>
                      <span className="font-mono text-xs text-[#444748]">
                        {order.createdAt}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-black truncate mt-0.5">
                      {order.title}
                    </h3>
                    <p className="text-xs text-[#444748] truncate">
                      {order.makerName} ({order.makerLocation}) ·{' '}
                      {order.materialName}
                    </p>
                    <p className="font-mono text-xs text-[#1e1b16] mt-1 tabular-nums">
                      {order.dimsSummary} · Lead {order.leadDays} days
                    </p>
                  </div>
                </div>

                {/* Financial Summary Strip */}
                <div className="bg-[#faf3e9] rounded-lg p-3 flex items-center justify-between text-xs font-mono tabular-nums">
                  <div>
                    <span className="text-[#444748] block">Total Escrow</span>
                    <span className="text-sm font-bold text-black">
                      ৳ {order.totalAmount.toLocaleString()}
                    </span>
                  </div>
                  <div className="text-center">
                    <span className="text-[#444748] block">Released</span>
                    <span className="text-sm font-bold text-[#2f4d40]">
                      ৳ {releasedSum.toLocaleString()}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[#444748] block">Current Stage</span>
                    <span className="text-xs font-semibold text-[#855230]">
                      {order.stageLabel}
                    </span>
                  </div>
                </div>

                {/* Milestones */}
                <div className="space-y-2.5">
                  {order.milestones.map((ms) => (
                    <div
                      key={ms.id}
                      className="p-3 rounded-lg bg-[#f4ede3]/70 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className={`material-symbols-outlined text-[17px] shrink-0 ${
                              ms.status === 'released'
                                ? 'text-[#2f4d40]'
                                : ms.status === 'inspecting'
                                  ? 'text-[#855230]'
                                  : 'text-[#747878]'
                            }`}
                            style={
                              ms.status === 'released'
                                ? { fontVariationSettings: "'FILL' 1" }
                                : undefined
                            }
                          >
                            {ms.status === 'released'
                              ? 'check_circle'
                              : ms.status === 'inspecting'
                                ? 'fact_check'
                                : 'lock'}
                          </span>
                          <span className="text-xs sm:text-sm font-semibold text-black">
                            {ms.title} ({ms.percent}%)
                          </span>
                        </div>
                        <p className="text-[11px] text-[#444748] mt-0.5 pl-6">
                          {ms.proofNote}
                        </p>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-3 pl-6 sm:pl-0 shrink-0">
                        <span className="font-mono text-xs font-bold text-black tabular-nums">
                          ৳{ms.amount.toLocaleString()}
                        </span>
                        {ms.status === 'inspecting' ? (
                          <button
                            type="button"
                            onClick={() => onApproveMilestone(order.id, ms.id)}
                            className="px-3 py-1.5 rounded-md bg-black hover:bg-[#1c1b1b] text-white font-mono text-[11px] font-semibold cursor-pointer whitespace-nowrap"
                          >
                            {role === 'maker'
                              ? 'Log QA Proof'
                              : 'Approve & Release'}
                          </button>
                        ) : (
                          <span
                            className={`font-mono text-[11px] font-semibold uppercase ${
                              ms.status === 'released'
                                ? 'text-[#2f4d40]'
                                : 'text-[#747878]'
                            }`}
                          >
                            {ms.status === 'released' ? 'Released' : 'Locked'}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Saved 3D Blueprints */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-black">
            Saved 3D Blueprints ({savedBlueprints.length})
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('catalog')}
            className="font-mono text-xs text-[#855230] font-semibold hover:underline cursor-pointer"
          >
            Explore Catalog →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {savedBlueprints.map((bp) => (
            <div
              key={bp.designCode}
              className="bg-[#faf3e9] rounded-xl p-4 shadow-xs flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-[#855230] font-semibold">
                    #{bp.designCode}
                  </span>
                  <span className="text-[#444748]">{bp.savedAt}</span>
                </div>
                <h3 className="font-display text-base font-bold text-black mt-1">
                  {bp.title}
                </h3>
                <p className="font-mono text-xs text-[#444748] mt-1 tabular-nums">
                  {bp.dimsSummary} · {bp.materialName}
                </p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-[#e8e1d8]">
                <span className="font-display text-lg font-bold text-black tabular-nums">
                  ৳{bp.estimatedPrice.toLocaleString()}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onLoadBlueprint(bp.config)}
                    className="px-3 py-1.5 rounded-lg bg-[#eee7de] hover:bg-[#e8e1d8] text-black font-mono text-xs font-semibold cursor-pointer"
                  >
                    Open 3D
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onLoadBlueprint(bp.config);
                      onNavigate('makers');
                    }}
                    className="px-3 py-1.5 rounded-lg bg-black hover:bg-[#1c1b1b] text-white font-mono text-xs font-semibold cursor-pointer"
                  >
                    Get Quotes
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
