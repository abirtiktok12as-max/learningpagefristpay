import React, { useEffect, useState } from 'react';
import {
  Check,
  ChevronDown,
  Copy,
  Download,
  ShieldCheck,
  Smartphone,
  X,
} from 'lucide-react';
import { APK_DOWNLOAD_URL, type CommissionTier, type ContentBundle } from '../data/content';
import { AndroidIcon, FirstPayLogoImage } from './BrandAssets';

interface ModalShellProps {
  open: boolean;
  onClose: () => void;
  titleId: string;
  children: React.ReactNode;
}

const ModalShell: React.FC<ModalShellProps> = ({ open, onClose, titleId, children }) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#062147]/55 p-3 backdrop-blur-[3px] sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={onClose}
    >
      <div
        className="fp-modal-in relative w-full max-w-[420px] overflow-hidden rounded-[26px] bg-white p-5 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
};

interface DownloadModalProps {
  open: boolean;
  onClose: () => void;
  content: ContentBundle;
}

export const DownloadModal: React.FC<DownloadModalProps> = ({ open, onClose, content }) => {
  const [downloaded, setDownloaded] = useState(false);

  const handleDownload = () => {
    setDownloaded(true);
  };

  useEffect(() => {
    if (!open) setDownloaded(false);
  }, [open]);

  return (
    <ModalShell open={open} onClose={onClose} titleId="fp-download-title">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 shrink-0 overflow-hidden rounded-2xl bg-white p-1 shadow-md ring-1 ring-emerald-100">
            <FirstPayLogoImage variant="mark" idPrefix="modal-dl" />
          </div>
          <div>
            <h3 id="fp-download-title" className="text-[18px] font-bold leading-snug text-[#082f60]">
              {content.downloadModal.title}
            </h3>
            <p className="text-[13px] text-slate-500">{content.downloadModal.subtitle}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={content.close}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f7f24]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-4 flex items-center justify-between gap-2 border-y border-slate-100 py-3 text-[13px] text-slate-600 tabular-nums">
        <span className="inline-flex items-center gap-1.5 font-medium text-[#082f60]">
          <Smartphone className="h-4 w-4 text-[#119c2b]" />
          {content.downloadModal.version}
        </span>
        <span aria-hidden="true" className="text-slate-300">·</span>
        <span>{content.downloadModal.fileSize}</span>
        <span aria-hidden="true" className="text-slate-300">·</span>
        <span>{content.downloadModal.requirement}</span>
      </div>

      <div className="mt-4">
        <p className="text-[13px] font-bold text-[#082f60]">{content.downloadModal.stepsTitle}</p>
        <ol className="mt-2.5 space-y-2">
          {content.downloadModal.steps.map((step, index) => (
            <li key={step} className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-slate-600">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#e3fae7] text-[11.5px] font-bold text-[#0f7f24] tabular-nums">
                {index + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </div>

      <a
        href={APK_DOWNLOAD_URL}
        download="FirstPay.apk"
        rel="noopener noreferrer"
        onClick={handleDownload}
        className="fp-btn-gloss mt-5 flex h-12 w-full items-center justify-center gap-2.5 rounded-[16px] bg-gradient-to-r from-[#008633] via-[#13b32c] to-[#2ad925] text-[15px] font-bold text-white transition-transform duration-150 hover:scale-[1.01] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f7f24]"
      >
        {downloaded ? (
          <>
            <Check className="h-5 w-5" />
            <span>{content.downloadModal.downloadedBtn}</span>
          </>
        ) : (
          <>
            <AndroidIcon className="h-5 w-5" />
            <span>{content.downloadModal.startBtn}</span>
            <Download className="h-4 w-4 opacity-90" />
          </>
        )}
      </a>

      <p className="mt-3 flex items-start gap-1.5 text-[11.5px] leading-snug text-slate-400">
        <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
        <span>{content.downloadModal.note}</span>
      </p>
    </ModalShell>
  );
};

interface JoinModalProps {
  open: boolean;
  onClose: () => void;
  onOpenDownload: () => void;
  content: ContentBundle;
}

export const JoinModal: React.FC<JoinModalProps> = ({ open, onClose, onOpenDownload, content }) => {
  const [phone, setPhone] = useState('');
  const [inviteCode, setInviteCode] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) {
      setError('');
      setSubmitted(false);
    }
  }, [open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 8) {
      setError(content.joinModal.validationError);
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <ModalShell open={open} onClose={onClose} titleId="fp-join-title">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 id="fp-join-title" className="text-[20px] font-bold text-[#082f60]">
            {content.joinModal.title}
          </h3>
          <p className="mt-0.5 text-[13px] text-slate-500">{content.joinModal.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={content.close}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f7f24]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {submitted ? (
        <div className="mt-5 rounded-2xl bg-[#f1fcf4] p-4 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#12a72b] text-white shadow-md">
            <Check className="h-6 w-6" />
          </div>
          <h4 className="mt-3 text-[17px] font-bold text-[#082f60]">
            {content.joinModal.successTitle}
          </h4>
          <p className="mt-1.5 text-[13.5px] leading-relaxed text-slate-600">
            {content.joinModal.successBody}
          </p>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenDownload();
            }}
            className="fp-btn-gloss mt-4 flex h-11 w-full items-center justify-center rounded-[14px] bg-gradient-to-r from-[#008633] via-[#13b32c] to-[#2ad925] text-[14.5px] font-bold text-white transition-transform hover:scale-[1.01] active:scale-[0.98]"
          >
            {content.joinModal.doneBtn}
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
          <div>
            <label htmlFor="fp-phone" className="block text-[13px] font-semibold text-[#082f60]">
              {content.joinModal.phoneLabel}
            </label>
            <input
              id="fp-phone"
              type="tel"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (error) setError('');
              }}
              placeholder={content.joinModal.phonePlaceholder}
              className="mt-1.5 h-11 w-full rounded-[12px] border border-slate-200 bg-slate-50/70 px-3.5 text-[14.5px] text-[#082f60] placeholder:text-slate-400 focus:border-[#12a72b] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#12a72b]/20"
            />
            {error && <p className="mt-1.5 text-[12.5px] font-medium text-red-600">{error}</p>}
          </div>

          <div>
            <label htmlFor="fp-invite" className="block text-[13px] font-semibold text-[#082f60]">
              {content.joinModal.inviteLabel}
            </label>
            <input
              id="fp-invite"
              type="text"
              value={inviteCode}
              onChange={(e) => setInviteCode(e.target.value)}
              placeholder={content.joinModal.invitePlaceholder}
              className="mt-1.5 h-11 w-full rounded-[12px] border border-slate-200 bg-slate-50/70 px-3.5 text-[14.5px] text-[#082f60] placeholder:text-slate-400 focus:border-[#12a72b] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#12a72b]/20"
            />
          </div>

          <button
            type="submit"
            className="fp-btn-gloss flex h-12 w-full items-center justify-center rounded-[14px] bg-gradient-to-r from-[#008633] via-[#13b32c] to-[#2ad925] text-[15px] font-bold text-white transition-transform hover:scale-[1.01] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f7f24]"
          >
            {content.joinModal.submitBtn}
          </button>
        </form>
      )}
    </ModalShell>
  );
};

interface SupportModalProps {
  open: boolean;
  onClose: () => void;
  content: ContentBundle;
}

export const SupportModal: React.FC<SupportModalProps> = ({ open, onClose, content }) => {
  const [openFaq, setOpenFaq] = useState<number>(0);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content.support.handle);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <ModalShell open={open} onClose={onClose} titleId="fp-support-title">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 id="fp-support-title" className="text-[19px] font-bold text-[#082f60]">
            {content.support.title}
          </h3>
          <p className="mt-0.5 text-[13px] text-slate-500">{content.support.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={content.close}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-slate-200"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-4 divide-y divide-slate-100 rounded-2xl border border-slate-100 bg-slate-50/70">
        {content.support.faqs.map((item, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div key={item.q} className="px-3.5 py-2.5">
              <button
                type="button"
                onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                className="flex w-full items-center justify-between gap-2 text-left text-[13.5px] font-semibold text-[#082f60]"
                aria-expanded={isOpen}
              >
                <span>{item.q}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[#12a72b] transition-transform duration-150 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <p className="mt-1.5 pr-4 text-[13px] leading-relaxed text-slate-600">{item.a}</p>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-[#edf6ff] px-3.5 py-3">
        <div className="min-w-0">
          <p className="text-[11.5px] font-medium text-slate-500">{content.support.contactLabel}</p>
          <p className="truncate text-[14.5px] font-bold text-[#0c56c3]">{content.support.handle}</p>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-[#0d56c4] px-3.5 text-[12.5px] font-semibold text-white transition-colors hover:bg-[#0b47a3] whitespace-nowrap"
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          <span>{copied ? content.support.copied : content.close === 'বন্ধ করুন' ? 'কপি' : 'Copy'}</span>
        </button>
      </div>
    </ModalShell>
  );
};

interface CalculatorModalProps {
  tier: CommissionTier | null;
  kind: 'team' | 'rebate';
  onClose: () => void;
  content: ContentBundle;
}

export const CommissionCalculatorModal: React.FC<CalculatorModalProps> = ({
  tier,
  kind,
  onClose,
  content,
}) => {
  const [amount, setAmount] = useState(5000);

  if (!tier) return null;

  const reward = (amount * tier.rate) / 100;
  const gradientClass =
    tier.theme === 'blue'
      ? 'from-[#0029a8] via-[#0057d9] to-[#0877ff]'
      : tier.theme === 'teal'
        ? 'from-[#008286] via-[#00b0a5] to-[#03dac0]'
        : 'from-[#008a32] via-[#08be2f] to-[#34e41b]';

  return (
    <ModalShell open={Boolean(tier)} onClose={onClose} titleId="fp-calc-title">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 id="fp-calc-title" className="text-[19px] font-bold text-[#082f60]">
            {kind === 'team' ? content.calcModal.teamTitle : content.calcModal.rebateTitle}
          </h3>
          <p className="mt-0.5 text-[13px] text-slate-500">{tier.label}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={content.close}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-slate-200"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className={`fp-tile-sheen mt-4 rounded-[20px] bg-gradient-to-br ${gradientClass} p-4 text-white`}>
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-[14px] font-semibold opacity-95">{tier.tag}</span>
          <span className="text-[28px] font-extrabold leading-none tabular-nums">{tier.rateText}</span>
        </div>
        <p className="mt-2 text-[13px] leading-snug text-white/90">{tier.description}</p>
      </div>

      <div className="mt-4">
        <div className="flex items-center justify-between text-[13px]">
          <label htmlFor="fp-volume-range" className="font-semibold text-[#082f60]">
            {content.calcModal.volumeLabel}
          </label>
          <span className="font-bold text-[#0f7f24] tabular-nums">
            {content.calcModal.currencySymbol}
            {amount.toLocaleString()}
          </span>
        </div>
        <input
          id="fp-volume-range"
          type="range"
          min={1000}
          max={100000}
          step={1000}
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          className="mt-2.5 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-[#0f9d29]"
        />
        <div className="mt-3 flex items-center justify-between rounded-2xl bg-[#f1fcf4] px-4 py-3">
          <span className="text-[13px] font-medium text-slate-600">
            {content.calcModal.estimatedLabel}
          </span>
          <span className="text-[22px] font-extrabold text-[#0b7b24] tabular-nums">
            {content.calcModal.currencySymbol}
            {reward.toLocaleString(undefined, { maximumFractionDigits: 2 })}
          </span>
        </div>
        <p className="mt-2 text-[11.5px] text-slate-400">{content.calcModal.note}</p>
      </div>

      <button
        type="button"
        onClick={onClose}
        className="mt-4 h-11 w-full rounded-[14px] bg-[#082f60] text-[14.5px] font-bold text-white transition-colors hover:bg-[#0b3d7a]"
      >
        {content.calcModal.closeBtn}
      </button>
    </ModalShell>
  );
};
