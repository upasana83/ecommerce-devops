"use client";

import { useState } from "react";

export default function OfferDetailsCard() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="mt-5 max-w-full overflow-hidden rounded-[16px] border border-[#d4d5d9] bg-white lg:hidden">
        <div className="flex min-w-0 items-center gap-3 px-3 py-3">
          <div className="grid size-12 shrink-0 place-items-center rounded-full bg-[#D4AF36] text-center text-[10px] font-black uppercase leading-[0.85] text-black">
            <span>
              Mega
              <br />
              Deal
            </span>
          </div>
          <p className="min-w-0 flex-1 truncate text-base font-black text-[#282c3f] min-[380px]:text-lg">
            Get at{" "}
            <span className="underline decoration-[#D4AF36] decoration-2 underline-offset-4">
              &#8377;257
            </span>
          </p>
          <span className="max-w-[116px] shrink-0 truncate rounded-[8px] bg-[#2dbb7f] px-2.5 py-2 text-xs font-black text-white min-[380px]:max-w-[136px] min-[380px]:px-3 min-[380px]:text-sm">
            Extra &#8377;139 Off
          </span>
        </div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex w-full min-w-0 items-center justify-between gap-3 border-t border-black/10 px-4 py-3 text-left text-sm text-[#535766]"
        >
          <span className="min-w-0 truncate">
            With Coupon + Bank Offer
          </span>
          <span className="shrink-0 font-black text-[#D4AF36]">Details &gt;</span>
        </button>
      </div>

      {open ? (
        <div
          className="fixed inset-0 z-[220] flex items-end justify-center bg-black/45 px-0 sm:items-center sm:px-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="offer-details-title"
        >
          <button
            type="button"
            aria-label="Close offer details"
            className="absolute inset-0 cursor-default"
            onClick={() => setOpen(false)}
          />
          <div className="relative w-full max-w-[520px] overflow-hidden rounded-t-[24px] bg-[#fffaf0] text-[#282c3f] shadow-2xl sm:rounded-[24px]">
            <div className="relative bg-white px-5 pb-4 pt-6 text-center">
              <button
                type="button"
                aria-label="Close offer details"
                onClick={() => setOpen(false)}
                className="absolute right-5 top-5 text-3xl leading-none text-[#282c3f]"
              >
                x
              </button>
              <h2 id="offer-details-title" className="text-xl font-black">
                Get at &#8377;257{" "}
                <span className="ml-2 rounded-[7px] bg-[#2dbb7f] px-2 py-1 text-sm text-white">
                  Extra &#8377;139 Off
                </span>
              </h2>
              <p className="mt-3 text-sm font-semibold text-[#535766]">
                Combine Lotus Impex coupons and offers to get maximum discount
              </p>
            </div>

            <div className="space-y-4 px-4 py-4">
              <OfferBox
                title="Coupon LOTUSIMPEXEXCLUSIVE1"
                subtitle="On orders above &#8377;300"
                saving="&#8377;245 off"
                details={[
                  "Add item worth &#8377;300 to avail coupon in bag",
                  "Applicable only on eligible Lotus Impex products",
                ]}
              />
              <OfferBox
                title="SBI Credit Card"
                subtitle="On SBI Credit Card on min spend of &#8377;3,500"
                saving="&#8377;45 off"
                icon="bank"
                details={[
                  "Get 10% instant discount",
                  "Offer eligible on orders &#8377;3,500 and above",
                  "Maximum discount of &#8377;800 during the offer period",
                  "Offer valid from 1st July 2026 till 6th July 2026",
                ]}
                termsLabel="T&C"
              />
            </div>

            <div className="bg-white px-4 pb-5 pt-4">
              <button
                type="button"
                className="flex w-full items-center justify-between rounded-[12px] bg-[#edfdf7] px-4 py-4 text-sm font-black text-[#282c3f]"
              >
                <span>More Offers Available</span>
                <span className="text-[#D4AF36]">View All</span>
              </button>
              <p className="mt-4 border-t border-dashed border-black/20 pt-3 text-center text-xs text-[#535766]">
                Final price may change based on the items in your bag.
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

function OfferBox({
  title,
  subtitle,
  saving,
  icon,
  details,
  termsLabel,
}: {
  title: string;
  subtitle: string;
  saving: string;
  icon?: "bank";
  details: string[];
  termsLabel?: string;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="rounded-[12px] border border-[#d4d5d9] bg-white px-4 py-4 text-left">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-[#282c3f]">
            {icon === "bank" ? (
              <span className="mr-2 inline-grid size-5 place-items-center rounded bg-[#eef4ff] text-xs">
                i
              </span>
            ) : null}
            {title}
          </p>
          <p
            className="mt-1 text-sm text-[#282c3f]"
            dangerouslySetInnerHTML={{ __html: subtitle }}
          />
        </div>
        <p
          className="shrink-0 text-sm font-black text-[#14958f]"
          dangerouslySetInnerHTML={{ __html: saving }}
        />
      </div>
      <button
        type="button"
        onClick={() => setExpanded((current) => !current)}
        className="mt-3 inline-flex items-center gap-1 text-sm font-black text-[#D4AF36]"
        aria-expanded={expanded}
      >
        <span>Details</span>
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          className={`size-4 transition-transform ${expanded ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
        >
          <path d="M5 7.5 10 12.5 15 7.5" />
        </svg>
      </button>
      {expanded ? (
        <div className="mt-3 border-t border-dashed border-black/20 pt-3">
          <ul className="list-disc space-y-1 pl-5 text-sm leading-5 text-[#535766]">
            {details.map((detail) => (
              <li key={detail}>
                <span dangerouslySetInnerHTML={{ __html: detail }} />
              </li>
            ))}
          </ul>
          {termsLabel ? (
            <button
              type="button"
              className="mt-2 text-xs font-black text-[#D4AF36]"
            >
              {termsLabel}
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
