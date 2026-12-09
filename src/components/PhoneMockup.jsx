import React from 'react';
import { ChevronLeft, Signal, Wifi, BatteryFull, User } from 'lucide-react';

function renderInteractiveMessage(message, linkUrl, onMessageLinkClick) {
  if (!linkUrl || !message.includes(linkUrl)) {
    return <span>{message}</span>;
  }

  const parts = message.split(linkUrl);
  return (
    <>
      <span>{parts[0]}</span>
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onMessageLinkClick();
        }}
        className="inline text-left text-[#0842A0] underline decoration-2 underline-offset-4 font-bold break-all hover:text-[#052C6B] py-0.5"
        aria-label={`Mesaj içindeki bağlantı: ${linkUrl}`}
      >
        {linkUrl}
      </button>
      <span>{parts.slice(1).join(linkUrl)}</span>
    </>
  );
}

function renderHighlightedMessage(message, phrases = [], isTrap = true) {
  if (!phrases || phrases.length === 0) {
    return <span>{message}</span>;
  }

  const validPhrases = phrases.filter((p) => p && message.includes(p));
  if (validPhrases.length === 0) {
    return <span>{message}</span>;
  }

  // Escape regex special characters for exact substring matching
  const escaped = validPhrases.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const regex = new RegExp(`(${escaped.join('|')})`, 'g');
  const segments = message.split(regex);

  const highlightClass = isTrap
    ? 'bg-[#FEE2E2] text-[#7F1D1D] border-b-[3px] border-[#B91C1C] px-1.5 py-0.5 rounded font-bold break-all'
    : 'bg-[#DCFCE7] text-[#14532D] border-b-[3px] border-[#15803D] px-1.5 py-0.5 rounded font-bold break-all';

  return segments.map((segment, index) => {
    const isMatch = validPhrases.includes(segment);
    if (isMatch) {
      return (
        <mark key={index} className={highlightClass}>
          {segment}
        </mark>
      );
    }
    return <span key={index}>{segment}</span>;
  });
}

export default function PhoneMockup({
  scenario,
  isInteractive,
  showHighlights,
  onMessageLinkClick,
}) {
  return (
    <div
      className="w-full bg-white rounded-2xl border-[3px] border-[#374151] overflow-hidden shadow-sm"
      aria-label="Telefon Kısa Mesaj Ekranı"
    >
      {/* Top Speaker & Phone Status Bar */}
      <div
        className="bg-[#111827] text-white px-4 py-2 flex items-center justify-between text-[16px] font-bold"
        aria-hidden="true"
      >
        <div className="flex items-center gap-2">
          <span>{scenario.time}</span>
          <span>•</span>
          <span>TR Mobil</span>
        </div>
        <div className="flex items-center gap-2">
          <Signal className="w-4 h-4 shrink-0" strokeWidth={2.3} />
          <Wifi className="w-4 h-4 shrink-0" strokeWidth={2.3} />
          <span>%86</span>
          <BatteryFull className="w-5 h-5 shrink-0" strokeWidth={2.3} />
        </div>
      </div>

      {/* SMS Application Header */}
      <div className="bg-[#E5E7EB] border-b-2 border-[#9CA3AF] px-3.5 py-3">
        <div className="flex items-center gap-2.5">
          <ChevronLeft className="w-6 h-6 text-[#111827] shrink-0" strokeWidth={2.5} aria-hidden="true" />
          <div
            className="w-11 h-11 rounded-full bg-white border-2 border-[#4B5563] flex items-center justify-center shrink-0"
            aria-hidden="true"
          >
            <User className="w-6 h-6 text-[#111827]" strokeWidth={2.3} />
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-[16px] text-[#1F2937] font-bold leading-tight">
              Gönderen:
            </div>
            <div className="text-[21px] sm:text-[23px] font-extrabold text-[#111827] tracking-tight break-words">
              {scenario.sender}
            </div>
          </div>
        </div>

        {showHighlights && scenario.senderFlag && (
          <div className="mt-2.5 bg-[#FEE2E2] text-[#7F1D1D] border-2 border-[#B91C1C] text-[18px] font-extrabold px-3 py-1.5 rounded-lg">
            Dikkat: {scenario.senderFlag}
          </div>
        )}
      </div>

      {/* SMS Conversation Body */}
      <div className="bg-white px-3.5 sm:px-6 py-4 sm:py-6">
        {/* Incoming High-Contrast Message Bubble */}
        <div className="sm:max-w-[92%] bg-[#F3F4F6] border-2 border-[#6B7280] text-[#111827] rounded-2xl rounded-tl-sm px-4 sm:px-5 py-4 text-[20px] sm:text-[22px] font-medium leading-[1.65] break-words [overflow-wrap:anywhere]">
          {isInteractive
            ? renderInteractiveMessage(
                scenario.message,
                scenario.link,
                onMessageLinkClick
              )
            : renderHighlightedMessage(
                scenario.message,
                scenario.highlightedPhrases,
                scenario.isTrap
              )}
        </div>

        <div className="mt-2.5 pl-1 text-[17px] text-[#1F2937] font-bold">
          Kısa Mesaj • Bugün {scenario.time}
        </div>
      </div>
    </div>
  );
}
