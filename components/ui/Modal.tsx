"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

// Route'ga bog'langan modal: ochilganda history yozuvi qo'shiladi,
// telefon "orqaga" tugmasi modalni yopadi (sahifadan chiqib ketilmaydi).
export function Modal({
  open,
  onOpenChange,
  title,
  closeLabel,
  children,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  closeLabel: string;
  children: ReactNode;
}) {
  const pushedRef = useRef(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);

  // Modal ochilganda: history yozuvi + fon scroll qulfi + fokus
  useEffect(() => {
    if (!open) return;
    restoreFocusRef.current = document.activeElement as HTMLElement | null;

    if (!pushedRef.current) {
      window.history.pushState({ kuyimModal: true }, "", window.location.href);
      pushedRef.current = true;
    }

    const lenis = (window as unknown as { __kuyimLenis?: { stop: () => void; start: () => void } }).__kuyimLenis;
    lenis?.stop();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const t = window.setTimeout(() => closeRef.current?.focus(), 60);

    const onPop = () => {
      if (pushedRef.current) {
        pushedRef.current = false;
        onOpenChange(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") requestClose();
      // Fokus trap: Tab dialog ichida aylanadi
      if (e.key === "Tab" && panelRef.current) {
        const items = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("popstate", onPop);
    window.addEventListener("keydown", onKey);

    return () => {
      window.clearTimeout(t);
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      lenis?.start();
      restoreFocusRef.current?.focus?.();
    };
    // requestClose onOpenChange ga bog'liq; ataylab faqat open o'zgarganda ishlaymiz
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  function requestClose() {
    if (pushedRef.current) {
      // Orqaga yozuvini bosib, popstate orqali yopamiz
      window.history.back();
    } else {
      onOpenChange(false);
    }
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center sm:p-6">
      <button
        type="button"
        aria-label={closeLabel}
        onClick={requestClose}
        className="modal-backdrop absolute inset-0 bg-inkdeep/70 backdrop-blur-sm"
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={cn(
          "modal-sheet safe-pad relative flex max-h-[92dvh] w-full flex-col overflow-hidden",
          "rounded-t-[28px] bg-ice shadow-card sm:max-w-2xl sm:rounded-[28px]"
        )}
      >
        <div className="flex items-center justify-between gap-4 px-5 pb-3 pt-5 sm:px-7 sm:pt-6">
          <h2 className="display text-base font-bold text-ink sm:text-lg">{title}</h2>
          <button
            ref={closeRef}
            type="button"
            onClick={requestClose}
            aria-label={closeLabel}
            className="min-touch inline-flex items-center justify-center rounded-full bg-ink/5 text-ink transition hover:bg-ink/10 active:scale-95"
          >
            <X className="h-5 w-5" aria-hidden />
          </button>
        </div>
        <div className="overflow-y-auto px-5 pb-6 sm:px-7 sm:pb-7">{children}</div>
      </div>
    </div>
  );
}
