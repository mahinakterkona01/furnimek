import React, { useMemo, useState } from 'react';
import { SafeImage } from '../components/SafeImage';
import {
  BLUEPRINT_THUMB_URL,
  calculateStudioPricing,
  MAKER_PROPOSALS,
  MATERIAL_OPTIONS,
} from '../data/furnimekData';
import {
  AppTab,
  ChatMessage,
  MakerProposal,
  StudioConfig,
} from '../types';

interface MakersScreenProps {
  config: StudioConfig;
  onNavigate: (tab: AppTab) => void;
  onBookMaker: (maker: MakerProposal, quoteAmount: number) => void;
}

type SortFilter = 'all' | 'top_rated' | 'fastest' | 'best_value';

export const MakersScreen: React.FC<MakersScreenProps> = ({
  config,
  onNavigate,
  onBookMaker,
}) => {
  const [blueprintOpen, setBlueprintOpen] = useState(true);
  const [matrixOpen, setMatrixOpen] = useState(true);
  const [sortBy, setSortBy] = useState<SortFilter>('all');

  const [chatMaker, setChatMaker] = useState<{
    maker: MakerProposal;
    quote: number;
  } | null>(null);
  const [chatInput, setChatInput] = useState('');
  const [chatThreads, setChatThreads] = useState<Record<string, ChatMessage[]>>(
    {}
  );

  const pricing = useMemo(() => calculateStudioPricing(config), [config]);
  const selectedMat =
    MATERIAL_OPTIONS.find((m) => m.id === config.materialId) ||
    MATERIAL_OPTIONS[0];

  const proposalsWithQuotes = useMemo(() => {
    const baseRatio = pricing.total / 38500;
    const list = MAKER_PROPOSALS.map((maker) => ({
      maker,
      quote: Math.round((maker.baseQuote * baseRatio) / 100) * 100,
    }));

    if (sortBy === 'top_rated') {
      return [...list].sort((a, b) => b.maker.rating - a.maker.rating);
    }
    if (sortBy === 'fastest') {
      return [...list].sort((a, b) => a.maker.leadDays - b.maker.leadDays);
    }
    if (sortBy === 'best_value') {
      return [...list].sort((a, b) => a.quote - b.quote);
    }
    return list;
  }, [pricing.total, sortBy]);

  const getThread = (maker: MakerProposal): ChatMessage[] => {
    if (chatThreads[maker.id]) return chatThreads[maker.id];
    return [
      {
        id: 'm1',
        sender: 'maker',
        text: `Hello! We reviewed your 3D parametric export for #${config.designCode} (${config.title}). The mortise joints will be reinforced for extra rigidity. Shall we proceed with ${selectedMat.name}?`,
        time: '10:42 AM',
      },
      {
        id: 'u1',
        sender: 'user',
        text: `Yes, ${selectedMat.name} finish please! Also see my markup on the inner shelf spacing.`,
        time: '10:45 AM',
        attachment: 'spec-shelf-markup-v2.dwg',
      },
    ];
  };

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMaker || !chatInput.trim()) return;
    const makerId = chatMaker.maker.id;
    const text = chatInput.trim();
    const existing = getThread(chatMaker.maker);

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text,
      time: 'Just now',
    };

    setChatThreads((prev) => ({
      ...prev,
      [makerId]: [...existing, userMsg],
    }));
    setChatInput('');

    // Simulate prompt workshop acknowledgment
    window.setTimeout(() => {
      setChatThreads((prev) => {
        const current = prev[makerId] || existing;
        return {
          ...prev,
          [makerId]: [
            ...current,
            {
              id: `m-${Date.now()}`,
              sender: 'maker',
              text: `Noted! We've logged "${text}" into the #${config.designCode} workshop annex at no extra hardware charge.`,
              time: 'Just now',
            },
          ],
        };
      });
    }, 650);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 pt-4 pb-12 space-y-5">
      {/* Architectural Project Spec Bar */}
      <section className="p-4 sm:p-5 rounded-xl bg-[#faf3e9] shadow-xs">
        <div className="flex items-center justify-between gap-2 mb-1">
          <div className="flex items-center gap-1.5 font-mono text-xs text-[#855230] uppercase font-semibold tracking-wider">
            <span className="material-symbols-outlined text-[16px]">tune</span>
            <span>Project Blueprint</span>
          </div>
          <span className="font-mono text-xs font-semibold text-black tabular-nums">
            3 Active Proposals
          </span>
        </div>

        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h1 className="font-display text-2xl sm:text-3xl text-[#1e1b16] font-bold tracking-tight">
              Compare Makers
            </h1>
            <p className="text-xs sm:text-sm text-[#444748] mt-0.5 tabular-nums">
              Design{' '}
              <span className="font-mono text-black font-semibold">
                #{config.designCode}
              </span>{' '}
              · {config.title} ({config.width * 10} × {config.height * 10} ×{' '}
              {config.depth * 10} mm)
            </p>
          </div>
          <button
            type="button"
            onClick={() => setBlueprintOpen((o) => !o)}
            aria-label="Toggle Design Blueprint"
            className="shrink-0 p-2 rounded-lg bg-[#e8e1d8] text-black hover:bg-[#e0d9d0] transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">
              architecture
            </span>
          </button>
        </div>

        {blueprintOpen && (
          <div className="mt-3 p-3 rounded-xl bg-[#fff8f1] shadow-xs flex items-center gap-3">
            <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0 bg-[#eee7de]">
              <SafeImage
                src={BLUEPRINT_THUMB_URL}
                alt="Architectural technical CAD render of custom furniture"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-black truncate">
                {config.title}
              </p>
              <p className="font-mono text-xs text-[#444748] mt-0.5 truncate">
                {selectedMat.name} ·{' '}
                {config.modules.drawers ? '4-Drawer Tier' : 'Standard Bay'} ·{' '}
                {config.modules.led ? 'PIR LED' : 'Matte Wax'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('3d-studio')}
              aria-label="Open 3D View"
              className="px-3 py-2 rounded-lg bg-[#f4ede3] hover:bg-[#eee7de] text-[#855230] font-mono text-xs font-semibold flex items-center gap-1 shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">
                3d_rotation
              </span>
              <span className="hidden sm:inline">Edit 3D</span>
            </button>
          </div>
        )}
      </section>

      {/* Escrow Trust Guarantee Ribbon */}
      <section className="p-4 rounded-xl bg-white shadow-xs border border-[#e8e1d8]/70 flex items-start gap-3">
        <div className="w-10 h-10 rounded-lg bg-[#c8ead8] flex items-center justify-center shrink-0 text-[#012116]">
          <span
            className="material-symbols-outlined text-[22px]"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            verified_user
          </span>
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h2 className="text-sm sm:text-base text-black font-semibold">
              100% Escrow Milestone Shield
            </h2>
            <span className="font-mono text-[10px] font-bold text-[#855230] uppercase">
              Locked Protection
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#444748] mt-0.5">
            Funds released strictly when wood seasoning, framing, and final
            finishing are physically verified by you with photo proofs.
          </p>
        </div>
      </section>

      {/* Filter & Sort Strip */}
      <section className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {(
            [
              { id: 'all', label: 'All Proposals (3)' },
              { id: 'top_rated', label: 'Top Rated' },
              { id: 'fastest', label: 'Fastest' },
              { id: 'best_value', label: 'Best Value' },
            ] as const
          ).map((tab) => {
            const active = sortBy === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSortBy(tab.id)}
                className={`px-3 py-1.5 rounded-lg font-mono text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-black text-white shadow-xs'
                    : 'bg-[#eee7de] text-[#444748] hover:text-black'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
        <span className="font-mono text-xs text-[#444748]">
          Dhaka & Chattagong Guilds
        </span>
      </section>

      {/* Maker Comparison Cards Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {proposalsWithQuotes.map(({ maker, quote }, idx) => (
          <article
            key={maker.id}
            className={`p-5 rounded-xl bg-white flex flex-col justify-between gap-4 border ${
              idx === 0
                ? 'shadow-md border-[#855230]/35'
                : 'shadow-xs border-[#e8e1d8]/70'
            }`}
          >
            <div className="space-y-3.5">
              {/* Top Row */}
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0 bg-[#eee7de]">
                    <SafeImage
                      src={maker.avatarUrl}
                      alt={maker.avatarAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base text-black font-bold truncate">
                      {maker.name}
                    </h3>
                    <p className="text-xs text-[#444748] truncate">
                      {maker.location} ·{' '}
                      <span className="font-mono text-black font-medium">
                        {maker.distanceLabel}
                      </span>
                    </p>
                  </div>
                </div>

                <span
                  className={`font-mono text-[10px] font-bold uppercase shrink-0 ${
                    maker.badgeTone === 'tertiary'
                      ? 'text-[#012116]'
                      : maker.badgeTone === 'secondary'
                        ? 'text-[#855230]'
                        : 'text-[#444748]'
                  }`}
                >
                  {maker.badge}
                </span>
              </div>

              {/* Ratings & Fast Stats */}
              <div className="flex items-center justify-between py-2 px-3 bg-[#faf3e9] rounded-lg font-mono text-xs tabular-nums">
                <span className="flex items-center gap-1 font-bold text-black">
                  <span
                    className="material-symbols-outlined text-[15px] text-[#855230]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                  {maker.rating.toFixed(1)}
                  <span className="font-normal text-[#444748]">
                    ({maker.reviews})
                  </span>
                </span>
                <span className="text-[#c4c7c7]">|</span>
                <span className="flex items-center gap-1 font-semibold text-black">
                  <span className="material-symbols-outlined text-[15px] text-[#855230]">
                    schedule
                  </span>
                  {maker.leadDays} Days
                </span>
                <span className="text-[#c4c7c7]">|</span>
                <span className="text-[#444748]">{maker.trustTag}</span>
              </div>

              {/* Specs Breakdown */}
              <div className="space-y-2 text-xs sm:text-sm text-[#1e1b16]">
                <div className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-[16px] text-[#855230] mt-0.5 shrink-0">
                    inventory_2
                  </span>
                  <p className="leading-snug">
                    <strong>Materials:</strong> {maker.materialsDesc}
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-[16px] text-[#855230] mt-0.5 shrink-0">
                    {maker.secondIcon}
                  </span>
                  <p className="leading-snug">
                    <strong>{maker.secondDescLabel}</strong> {maker.secondDesc}
                  </p>
                </div>
              </div>
            </div>

            {/* Price & Actions */}
            <div className="pt-3 border-t border-[#f4ede3] flex items-center justify-between gap-2">
              <div>
                <span className="text-[10px] font-mono text-[#444748] uppercase tracking-wider block">
                  Estimated Quote
                </span>
                <span className="font-display text-2xl text-black font-bold tabular-nums">
                  ৳{quote.toLocaleString()}
                </span>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setChatMaker({ maker, quote })}
                  className="min-h-[42px] px-3 py-2 rounded-lg bg-[#eee7de] text-black hover:bg-[#e8e1d8] transition-colors flex items-center gap-1 text-xs font-semibold cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[17px]">
                    chat
                  </span>
                  <span>Chat</span>
                </button>
                <button
                  type="button"
                  onClick={() => onBookMaker(maker, quote)}
                  className="min-h-[42px] px-3.5 py-2 rounded-lg bg-black hover:bg-[#1c1b1b] text-white transition-all flex items-center gap-1 text-xs font-semibold shadow-xs active:scale-95 cursor-pointer"
                >
                  <span>{idx === 0 ? 'Book Maker' : 'Select Maker'}</span>
                  {idx === 0 && (
                    <span className="material-symbols-outlined text-[15px]">
                      arrow_forward
                    </span>
                  )}
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* Interactive Side-by-Side Parameter Matrix */}
      <section className="p-4 sm:p-5 rounded-xl bg-[#f4ede3] shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#855230] text-[20px]">
              table_chart
            </span>
            <h2 className="text-base font-semibold text-black">
              Direct Parameter Matrix
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setMatrixOpen((m) => !m)}
            className="font-mono text-xs text-[#855230] font-semibold hover:underline cursor-pointer"
          >
            {matrixOpen ? 'Collapse Specs' : 'Compare Specs'}
          </button>
        </div>

        {matrixOpen && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs font-mono">
            <div className="p-3 rounded-lg bg-white flex items-center justify-between gap-2">
              <span className="text-[#444748]">Core Wood</span>
              <span className="text-right text-black font-semibold">
                {MAKER_PROPOSALS.map((m) => m.matrixWood).join(' | ')}
              </span>
            </div>
            <div className="p-3 rounded-lg bg-white flex items-center justify-between gap-2 tabular-nums">
              <span className="text-[#444748]">Lead Days</span>
              <span className="text-right text-black font-semibold">
                12 Days | 15 Days |{' '}
                <span className="text-[#855230]">9 Days</span>
              </span>
            </div>
            <div className="p-3 rounded-lg bg-white flex items-center justify-between gap-2">
              <span className="text-[#444748]">Hardware</span>
              <span className="text-right text-black font-semibold">
                {MAKER_PROPOSALS.map((m) => m.matrixHardware).join(' | ')}
              </span>
            </div>
          </div>
        )}
      </section>

      {/* Live Consultation & Markup Drawer */}
      {chatMaker && (
        <div
          className="fixed inset-0 z-50 bg-black/45 flex flex-col justify-end sm:items-center sm:justify-center sm:p-4"
          onClick={() => setChatMaker(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Consultation with ${chatMaker.maker.name}`}
        >
          <div
            className="bg-[#fff8f1] rounded-t-2xl sm:rounded-2xl max-h-[82vh] w-full sm:max-w-lg flex flex-col shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="p-4 bg-[#faf3e9] border-b border-[#e8e1d8] flex items-center justify-between">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-full bg-[#855230] text-white flex items-center justify-center font-bold text-sm shrink-0">
                  {chatMaker.maker.name.charAt(0)}
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-bold text-black truncate">
                    {chatMaker.maker.name}
                  </h3>
                  <p className="font-mono text-[11px] text-[#444748] tabular-nums truncate">
                    #{config.designCode} {config.title} ·{' '}
                    <span className="font-bold text-black">
                      ৳{chatMaker.quote.toLocaleString()}
                    </span>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setChatMaker(null)}
                aria-label="Close Chat"
                className="w-8 h-8 rounded-full bg-[#eee7de] flex items-center justify-center text-[#444748] hover:text-black cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">
                  close
                </span>
              </button>
            </div>

            {/* Blueprint Markup Ribbon */}
            <div className="px-4 py-2 bg-[#eee7de] flex items-center justify-between text-xs">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="material-symbols-outlined text-[16px] text-[#855230]">
                  draw
                </span>
                <span className="font-mono text-[11px] font-semibold text-black truncate">
                  Attached: Shelf Height Modification Request (+50mm)
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setChatMaker(null);
                  onNavigate('3d-studio');
                }}
                className="font-mono text-[11px] text-[#855230] font-bold hover:underline shrink-0 cursor-pointer"
              >
                View 3D
              </button>
            </div>

            {/* Chat Stream */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3 min-h-[240px]">
              <div className="p-2 rounded-lg bg-[#faf3e9] text-center">
                <p className="font-mono text-[10px] text-[#444748] uppercase tracking-wider">
                  Direct Consultation Active · Escrow Milestone #1 Pending
                </p>
              </div>

              {getThread(chatMaker.maker).map((msg) => (
                <div
                  key={msg.id}
                  className={`flex max-w-[85%] ${
                    msg.sender === 'user' ? 'self-end' : 'self-start'
                  }`}
                >
                  <div
                    className={`p-3 rounded-xl flex flex-col gap-1.5 shadow-xs text-xs sm:text-sm ${
                      msg.sender === 'user'
                        ? 'bg-black text-white rounded-tr-none'
                        : 'bg-[#e8e1d8] text-[#1e1b16] rounded-tl-none'
                    }`}
                  >
                    <p className="leading-relaxed">{msg.text}</p>
                    {msg.attachment && (
                      <div className="flex items-center gap-1.5 p-1.5 rounded-lg bg-[#1c1b1b] text-[#c8c6c5] text-[11px] font-mono">
                        <span className="material-symbols-outlined text-[14px]">
                          attachment
                        </span>
                        <span className="truncate">{msg.attachment}</span>
                      </div>
                    )}
                    <span
                      className={`font-mono text-[10px] self-end ${
                        msg.sender === 'user'
                          ? 'text-[#c8c6c5]'
                          : 'text-[#444748]'
                      }`}
                    >
                      {msg.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Input Footer */}
            <form
              onSubmit={handleSendChat}
              className="p-4 bg-[#faf3e9] border-t border-[#e8e1d8] space-y-2.5"
            >
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Type a note or dimension request..."
                  className="flex-1 h-10 px-3 rounded-lg bg-white text-[#1e1b16] placeholder:text-[#747878] text-sm focus:outline-none focus:ring-1 focus:ring-black shadow-xs"
                />
                <button
                  type="submit"
                  aria-label="Send message"
                  className="w-10 h-10 rounded-lg bg-black text-white flex items-center justify-center hover:bg-[#1c1b1b] cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    send
                  </span>
                </button>
              </div>
              <div className="flex items-center justify-between text-[11px] font-mono text-[#444748]">
                <span>Specs logged to contract annex</span>
                <button
                  type="button"
                  onClick={() => {
                    const m = chatMaker.maker;
                    const q = chatMaker.quote;
                    setChatMaker(null);
                    onBookMaker(m, q);
                  }}
                  className="text-[#855230] font-bold hover:underline cursor-pointer"
                >
                  Proceed to Milestone Escrow →
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
