import React, { useEffect, useState } from 'react';
import { useI18n } from '../i18n/LanguageContext';
import { MakerProposal } from '../types';
import {
  buildMakerPublicUrl,
  downloadMakerQrCardPng,
  getMakerQrToken,
  renderMakerQrDataUrl,
} from '../utils/qrProfile';

interface MakerQrCardProps {
  maker: MakerProposal;
  canRegenerate?: boolean;
  onRegenerateQr?: (makerId: string) => void;
  onPreviewScan?: (makerId: string, url: string) => void;
  onCopySuccess?: () => void;
}

export const MakerQrCard: React.FC<MakerQrCardProps> = ({
  maker,
  canRegenerate = false,
  onRegenerateQr,
  onPreviewScan,
  onCopySuccess,
}) => {
  const { t, pick, formatNumber } = useI18n();
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [confirmRegenOpen, setConfirmRegenOpen] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const token = getMakerQrToken(maker);
  const publicUrl = buildMakerPublicUrl(maker.id, token);
  const locationText = pick(maker.location);

  useEffect(() => {
    let cancelled = false;
    renderMakerQrDataUrl(publicUrl, 340).then((url) => {
      if (!cancelled) setQrDataUrl(url);
    });
    return () => {
      cancelled = true;
    };
  }, [publicUrl]);

  const handleDownload = async () => {
    setDownloading(true);
    try {
      const resolvedQr = qrDataUrl || (await renderMakerQrDataUrl(publicUrl, 420));
      await downloadMakerQrCardPng({
        makerId: maker.id,
        makerName: maker.name,
        locationLabel: locationText,
        profileUrl: publicUrl,
        qrDataUrl: resolvedQr,
        tagline: t('qr.cardTagline'),
        servicesLine: t('qr.cardServices'),
      });
    } finally {
      setDownloading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(publicUrl);
    } catch {
      // Fallback ignored if clipboard blocked
    }
    setCopied(true);
    onCopySuccess?.();
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Printable Branded QR Card */}
      <div className="lg:col-span-5 flex justify-center">
        <div className="furnimek-printable-qr w-full max-w-[360px] bg-white rounded-3xl border border-[#e8e1d8] shadow-md overflow-hidden">
          {/* Dark Warm Header */}
          <div className="bg-[#1e1b16] text-white px-6 py-5 text-center space-y-1">
            <div className="flex items-center justify-center gap-2">
              <span className="material-symbols-outlined text-[20px] text-[#ffdbc7]">
                chair
              </span>
              <span className="font-display text-2xl font-bold tracking-tight">
                FurniMek
              </span>
            </div>
            <p className="text-xs font-medium text-[#ffdbc7]">
              {t('qr.cardTagline')}
            </p>
          </div>

          {/* Scannable QR Body */}
          <div className="p-6 flex flex-col items-center text-center space-y-4">
            <div className="p-3.5 rounded-2xl bg-[#fff8f1] border border-[#e8e1d8] shadow-xs">
              {qrDataUrl ? (
                <img
                  src={qrDataUrl}
                  alt={`${maker.name} QR Code`}
                  className="w-56 h-56 object-contain"
                />
              ) : (
                <div className="w-56 h-56 rounded-xl bg-[#faf3e9] animate-pulse flex items-center justify-center">
                  <span className="material-symbols-outlined text-[40px] text-[#855230]">
                    qr_code_2
                  </span>
                </div>
              )}
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-center gap-1.5">
                <h3 className="font-display text-xl font-bold text-black">
                  {maker.name}
                </h3>
                {maker.verifiedBadge && (
                  <span className="material-symbols-outlined text-[18px] text-[#2f4d40]">
                    verified
                  </span>
                )}
              </div>
              <p className="text-xs text-[#444748]">{locationText}</p>
            </div>

            <div className="w-full pt-3 border-t border-[#e8e1d8] space-y-1.5">
              <p className="font-mono text-[11px] font-semibold text-[#855230]">
                {t('qr.cardServices')}
              </p>
              <p className="font-mono text-[10px] text-[#747878] break-all">
                /maker/{maker.id}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Actions, Public URL & Live QR Analytics */}
      <div className="lg:col-span-7 bg-white rounded-2xl p-5 sm:p-6 border border-[#e8e1d8] space-y-5">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#c8ead8] text-[#012116] font-mono text-[11px] font-semibold">
            <span className="material-symbols-outlined text-[14px]">shield</span>
            <span>{t('qr.privacyBadge')}</span>
          </div>
          <p className="text-sm text-[#444748] leading-relaxed pt-1">
            {t('qr.tabSubtitle')}
          </p>
        </div>

        {/* Public Link Box */}
        <div className="p-3.5 rounded-xl bg-[#faf3e9] border border-[#e8e1d8] space-y-2">
          <span className="font-mono text-[10px] uppercase font-semibold text-[#855230] block">
            {t('qr.publicLinkLabel')}
          </span>
          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
            <code className="flex-1 px-3 py-2 rounded-lg bg-white border border-[#e8e1d8] font-mono text-xs text-black truncate">
              {publicUrl}
            </code>
            <button
              type="button"
              onClick={handleCopy}
              className="min-h-[38px] px-3.5 py-2 rounded-lg bg-[#eee7de] hover:bg-[#e8e1d8] text-black font-mono text-xs font-semibold flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]">
                {copied ? 'check' : 'content_copy'}
              </span>
              <span>{copied ? t('qr.linkCopied') : t('qr.copyLinkBtn')}</span>
            </button>
          </div>
        </div>

        {/* Primary QR Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            disabled={downloading}
            onClick={handleDownload}
            className="min-h-[46px] px-4 py-2.5 rounded-xl bg-black hover:bg-[#1c1b1b] text-white font-mono text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
          >
            <span className="material-symbols-outlined text-[18px] text-[#ffdbc7]">
              download
            </span>
            <span>{t('qr.downloadBtn')}</span>
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="min-h-[46px] px-4 py-2.5 rounded-xl bg-[#855230] hover:bg-[#693b1b] text-white font-mono text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">print</span>
            <span>{t('qr.printBtn')}</span>
          </button>

          {onPreviewScan && (
            <button
              type="button"
              onClick={() => onPreviewScan(maker.id, publicUrl)}
              className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#faf3e9] hover:bg-[#eee7de] border border-[#e8e1d8] text-black font-mono text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px] text-[#855230]">
                qr_code_scanner
              </span>
              <span>{t('qr.previewScanBtn')}</span>
            </button>
          )}

          {canRegenerate && onRegenerateQr && (
            <button
              type="button"
              onClick={() => setConfirmRegenOpen(true)}
              className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#eee7de] hover:bg-[#e8e1d8] text-[#1e1b16] font-mono text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px] text-[#855230]">
                refresh
              </span>
              <span>{t('qr.regenerateBtn')}</span>
            </button>
          )}
        </div>

        {/* QR Engagement Stats */}
        <div className="grid grid-cols-2 gap-3 pt-1">
          <div className="p-3.5 rounded-xl bg-[#faf3e9] border border-[#e8e1d8]">
            <span className="font-mono text-[10px] uppercase text-[#444748]">
              {t('makerDash.kpiQrScans')}
            </span>
            <p className="font-display text-2xl font-bold text-black mt-0.5 tabular-nums">
              {formatNumber(maker.analytics.qrScans ?? 0)}
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#faf3e9] border border-[#e8e1d8]">
            <span className="font-mono text-[10px] uppercase text-[#444748]">
              {t('makerDash.kpiQrVisits')}
            </span>
            <p className="font-display text-2xl font-bold text-[#855230] mt-0.5 tabular-nums">
              {formatNumber(maker.analytics.qrVisits ?? 0)}
            </p>
          </div>
        </div>
      </div>

      {/* Confirm Regenerate Modal */}
      {confirmRegenOpen && canRegenerate && onRegenerateQr && (
        <div
          className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4"
          onClick={() => setConfirmRegenOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="w-full max-w-md bg-[#fff8f1] rounded-2xl p-5 sm:p-6 border border-[#e8e1d8] shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#ffdbc7] text-[#855230] flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[22px]">
                  qr_code_2
                </span>
              </div>
              <div className="space-y-1">
                <h3 className="font-display text-lg font-bold text-black">
                  {t('qr.regenConfirmTitle')}
                </h3>
                <p className="text-xs sm:text-sm text-[#444748] leading-relaxed">
                  {t('qr.regenConfirmDesc')}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  onRegenerateQr(maker.id);
                  setConfirmRegenOpen(false);
                }}
                className="flex-1 min-h-[42px] px-4 py-2 rounded-xl bg-black hover:bg-[#1c1b1b] text-white font-mono text-xs font-semibold cursor-pointer"
              >
                {t('qr.regenConfirmBtn')}
              </button>
              <button
                type="button"
                onClick={() => setConfirmRegenOpen(false)}
                className="flex-1 min-h-[42px] px-4 py-2 rounded-xl bg-[#eee7de] hover:bg-[#e8e1d8] text-black font-mono text-xs font-semibold cursor-pointer"
              >
                {t('qr.regenCancelBtn')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
