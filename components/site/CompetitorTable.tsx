import { ArrowUpRight } from "lucide-react";
import {
  competitors,
  unverifiedNames,
  unverifiedNote,
  verifiedOnLabel,
} from "@/lib/content/competitors";

/**
 * The comparison table.
 *
 * Everything in a cell comes from the business's own site or a public
 * directory listing — see lib/content/competitors.ts. Nothing here ranks the
 * businesses, scores them, or says one is better than another, because we have
 * not tested them and no source supports it.
 */
export function CompetitorTable() {
  return (
    <div>
      <div className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
        <table className="w-full min-w-[58rem] border-collapse text-left">
          <caption className="sr-only">
            Gold-buying businesses verified in Hyderabad, with the branch each
            one publishes, the services each one states, its website where one
            exists, and the date these details were last checked.
          </caption>
          <thead>
            <tr className="border-b border-line text-[0.55rem] uppercase tracking-[0.22em] text-gold-bright">
              <th scope="col" className="py-3 pr-5 font-normal">
                Business
              </th>
              <th scope="col" className="py-3 pr-5 font-normal">
                Hyderabad location published
              </th>
              <th scope="col" className="py-3 pr-5 font-normal">
                Services stated by the business
              </th>
              <th scope="col" className="py-3 pr-5 font-normal">
                Official website
              </th>
              <th scope="col" className="py-3 font-normal">
                Last verified
              </th>
            </tr>
          </thead>
          <tbody>
            {competitors.map((entry) => (
              <tr
                key={entry.name}
                className="border-b border-line-soft align-top transition-colors hover:bg-veil-soft"
              >
                <th
                  scope="row"
                  className="py-5 pr-5 text-left font-normal align-top"
                >
                  <span className="block text-[0.9rem] leading-snug text-bone">
                    {entry.name}
                  </span>
                  {entry.legalName && (
                    <span className="mt-1 block text-[0.7rem] leading-relaxed text-ash">
                      {entry.legalName}
                    </span>
                  )}
                  <a
                    href={entry.source.href}
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-[0.62rem] uppercase tracking-[0.14em] text-ash underline-offset-4 transition-colors hover:text-gold-bright hover:underline"
                  >
                    {entry.source.label}
                    <ArrowUpRight className="h-2.5 w-2.5" aria-hidden="true" />
                  </a>
                </th>
                <td className="py-5 pr-5 text-[0.82rem] leading-[1.7] text-ash">
                  {entry.hyderabad}
                </td>
                <td className="py-5 pr-5 text-[0.82rem] leading-[1.7] text-ash">
                  {entry.services}
                </td>
                <td className="py-5 pr-5 text-[0.82rem] leading-[1.7]">
                  {entry.website ? (
                    <a
                      href={entry.website.href}
                      target="_blank"
                      rel="nofollow noopener noreferrer"
                      className="inline-flex items-start gap-1 break-all text-bone/85 underline-offset-4 transition-colors hover:text-gold-bright hover:underline"
                    >
                      {entry.website.label}
                      <ArrowUpRight
                        className="mt-1 h-2.5 w-2.5 shrink-0"
                        aria-hidden="true"
                      />
                    </a>
                  ) : (
                    <span className="text-ash">Not verified</span>
                  )}
                </td>
                <td className="whitespace-nowrap py-5 text-[0.78rem] tabular-nums text-ash">
                  {verifiedOnLabel}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-3 text-[0.7rem] uppercase tracking-[0.14em] text-ash sm:hidden">
        Swipe the table sideways to see every column
      </p>

      <div className="mt-8 max-w-3xl space-y-4 rounded-[1.2rem] border border-line-soft bg-veil-soft p-5">
        <p className="text-[0.82rem] leading-[1.8] text-ash">
          Every row above was checked on {verifiedOnLabel} against the source
          linked under the business name — usually the company&apos;s own
          website, and a public directory listing where the company does not
          publish one. Branch lists change, and a listing is not a promise that
          a counter is open today, so call before you travel.
        </p>
        <p className="text-[0.82rem] leading-[1.8] text-ash">
          These are independent businesses. AK Gold Company has no partnership,
          affiliation or endorsement arrangement with any of them, and we have
          not tested their service, so this table does not rank them or say who
          pays more. &ldquo;Not verified&rdquo; means we could not confirm the
          detail — not that it does not exist.
        </p>
        <p className="text-[0.82rem] leading-[1.8] text-ash">
          Left out of the table:{" "}
          <span className="text-bone/75">{unverifiedNames.join(", ")}</span>.{" "}
          {unverifiedNote}
        </p>
      </div>
    </div>
  );
}
