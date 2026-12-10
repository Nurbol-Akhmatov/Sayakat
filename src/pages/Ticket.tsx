import { useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { CircleCheck as CheckCircle2, Circle, Download, Share2, Car, Chrome as Home, Compass as CompassIcon, Copy, ChevronLeft } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { formatSom } from '@/lib/format';
import type { TicketSlot } from '@/context/AppContext';
import { OrnamentBorder, OrnamentDivider, Tunduk } from '@/components/ornaments';

const SLOT_META: Record<TicketSlot['kind'], { icon: typeof Car; labelKey: 'ticket.driver' | 'ticket.stay' | 'ticket.guide' }> = {
  driver: { icon: Car, labelKey: 'ticket.driver' },
  stay: { icon: Home, labelKey: 'ticket.stay' },
  guide: { icon: CompassIcon, labelKey: 'ticket.guide' },
};

export default function Ticket() {
  const { ticketId } = useParams<{ ticketId: string }>();
  const { t, lang, tickets } = useApp();
  const ticket = tickets.find((tk) => tk.id === ticketId);
  const cardRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  const [, force] = useState(0);

  if (!ticket) {
    return (
      <div className="mx-auto max-w-xl py-16 text-center">
        <p className="text-lg font-bold text-brand-navy">{t('verify.invalid')}</p>
        <Link to="/" className="btn-primary mt-4">{t('cta.start')}</Link>
      </div>
    );
  }

  const verifyUrl = `${window.location.origin}/verify/${ticket.id}`;

  const toggleCheck = (kind: TicketSlot['kind']) => {
    ticket.slots = ticket.slots.map((s) =>
      s.kind === kind && !s.checkedAt
        ? { ...s, checkedAt: new Date().toLocaleTimeString(lang === 'ky' ? 'ky-KG' : 'ru-RU', { hour: '2-digit', minute: '2-digit' }) }
        : s
    );
    const updated = tickets.map((tk) => (tk.id === ticket.id ? { ...ticket } : tk));
    localStorage.setItem('sayakat.tickets', JSON.stringify(updated));
    force((n) => n + 1);
  };

  const download = () => {
    // Print fallback with print styles — replaces html-to-image dependency.
    window.print();
  };

  const share = async () => {
    const shareData = { title: 'SAYAKAT', text: `${t('ticket.shareText')} ${ticket.routeName[lang]}`, url: verifyUrl };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }
      throw new Error('no share');
    } catch {
      await navigator.clipboard.writeText(verifyUrl).catch(() => undefined);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const slotIcons = { driver: Car, stay: Home, guide: CompassIcon };

  return (
    <div className="mx-auto max-w-md animate-fade-up">
      <OrnamentBorder height={12} color="var(--red)" className="rounded-t-3xl" />
      <div ref={cardRef} className="ticket-perf relative overflow-hidden border border-brand-navy/10 bg-white shadow-lg">
        <div className="bg-gradient-to-br from-brand-navy to-[#2A3D5C] px-5 py-6 text-center text-white">
          <Tunduk size={44} color="var(--yellow)" className="mx-auto mb-2" />
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-gold">SAYAKAT</p>
          <h1 className="mt-1 text-lg font-bold">{ticket.routeName[lang]}</h1>
          <p className="text-xs text-white/70">{ticket.region[lang]}</p>
        </div>

        <div className="relative flex justify-center border-b border-dashed border-brand-navy/20 py-6">
          <div className="rounded-2xl bg-white p-3 ring-1 ring-brand-navy/10">
            <QRCodeSVG value={verifyUrl} size={220} aria-label={`QR ${ticket.id}`} />
          </div>
        </div>

        <div className="space-y-2.5 px-5 py-4 text-sm">
          <div className="flex justify-between">
            <span className="text-brand-navy/60">{t('ticket.id')}</span>
            <span className="font-mono font-bold text-brand-navy">{ticket.id}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-brand-navy/60">{t('ticket.date')}</span>
            <span className="font-semibold text-brand-navy">{ticket.date}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-brand-navy/60">{t('ticket.participants')}</span>
            <span className="font-semibold text-brand-navy">{ticket.people}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-brand-navy/60">{t('label.total')}</span>
            <span className="font-bold text-brand-red">{formatSom(ticket.total)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-brand-navy/60">{t('ticket.valid')}</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
              <CheckCircle2 size={14} aria-hidden /> {t('ticket.valid')}
            </span>
          </div>
        </div>

        <div className="px-5 py-4">
          <OrnamentDivider className="mb-3" />
          <p className="text-xs font-bold uppercase tracking-wide text-brand-navy/50">{t('ticket.slots')}</p>
          <div className="mt-3 space-y-2.5">
            {ticket.slots.map((slot) => {
              const Icon = slotIcons[slot.kind];
              const meta = SLOT_META[slot.kind];
              return (
                <div key={slot.kind} className="flex items-center gap-3 rounded-xl bg-brand-cream p-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-red/10 text-brand-red">
                    <Icon size={17} aria-hidden />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-brand-navy">{t(meta.labelKey)}</p>
                    <p className="truncate text-xs text-brand-navy/70">{slot.partnerName}</p>
                    <p className="text-[11px] text-brand-navy/50">{slot.partnerPhone}</p>
                  </div>
                  {slot.checkedAt ? (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
                      <CheckCircle2 size={12} aria-hidden /> {t('btn.scanned')} {slot.checkedAt}
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => toggleCheck(slot.kind)}
                      className="inline-flex min-h-[36px] shrink-0 items-center gap-1 rounded-full border-2 border-brand-red/30 px-3 text-[11px] font-bold text-brand-red hover:bg-brand-red/5"
                    >
                      <Circle size={11} aria-hidden /> {t('btn.scan')}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
          <p className="mt-3 text-center text-[11px] leading-relaxed text-brand-navy/50">{t('ticket.show')}</p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 no-print">
        <button type="button" onClick={download} className="btn-secondary">
          <Download size={17} aria-hidden /> {t('btn.download')}
        </button>
        <button type="button" onClick={share} className="btn-primary">
          <Share2 size={17} aria-hidden /> {t('btn.share')}
        </button>
      </div>
      {copied && (
        <p className="mt-2 text-center text-xs font-semibold text-emerald-700">
          <Copy size={12} className="mr-1 inline" aria-hidden /> {t('share.copied')}
        </p>
      )}

      <Link to="/results" className="mt-6 inline-flex min-h-[44px] items-center gap-1 text-sm font-semibold text-brand-navy/70 hover:text-brand-red no-print">
        <ChevronLeft size={18} aria-hidden /> {t('res.title')}
      </Link>
    </div>
  );
}
