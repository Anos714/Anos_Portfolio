import { headers } from "next/headers";
import { SectionHeading } from "../SectionHeading";
import { Reveal } from "../Reveal";
import { SeeMoreLink } from "../SeeMoreLink";
import { GuestbookEntryCard } from "@/components/guestbook/GuestbookEntryCard";
import { StarRating } from "@/components/guestbook/StarRating";
import { GuestbookForm } from "@/components/guestbook/GuestbookForm";
import { auth } from "@/lib/auth";
import {
  getGuestbookEntryByUser,
  getGuestbookStats,
  getRecentGuestbookEntries,
} from "@/data/guestbook";

export async function GuestbookSection() {
  const reqHeaders = await headers();
  let session: Awaited<ReturnType<typeof auth.api.getSession>> = null;
  let entries: Awaited<ReturnType<typeof getRecentGuestbookEntries>> = [];
  let stats = { count: 0, average: 0 };

  try {
    [session, entries, stats] = await Promise.all([
      auth.api.getSession({ headers: reqHeaders }).catch((err) => {
        console.warn("[guestbook] session lookup failed:", err);
        return null;
      }),
      getRecentGuestbookEntries(3).catch((err) => {
        console.warn("[guestbook] recent entries lookup failed:", err);
        return [];
      }),
      getGuestbookStats().catch((err) => {
        console.warn("[guestbook] stats lookup failed:", err);
        return { count: 0, average: 0 };
      }),
    ]);
  } catch (err) {
    console.warn("[guestbook] section load failed:", err);
  }

  const user = session?.user
    ? {
        name: session.user.name,
        email: session.user.email,
        image: session.user.image,
      }
    : null;

  const existingEntry = session?.user
    ? await getGuestbookEntryByUser(session.user.id).catch((err) => {
        console.warn("[guestbook] existing entry lookup failed:", err);
        return null;
      })
    : null;

  return (
    <section id="guestbook" className="flex scroll-mt-24 flex-col gap-4">
      <Reveal>
        <SectionHeading>Guestbook</SectionHeading>
      </Reveal>

      {stats.count > 0 && (
        <Reveal delay={0.05}>
          <div className="flex items-center gap-3">
            <span className="font-mono text-2xl font-light tabular-nums text-foreground">
              {stats.average.toFixed(1)}
            </span>
            <div className="flex flex-col">
              <StarRating
                value={Math.round(stats.average)}
                readOnly
                size={14}
              />
              <span className="text-xs text-foreground/40">
                from {stats.count}{" "}
                {stats.count === 1 ? "visitor" : "visitors"}
              </span>
            </div>
          </div>
        </Reveal>
      )}

      {/* Sign in with Google when logged out; the rating form when logged in. */}
      <Reveal delay={0.1}>
        <GuestbookForm
          // Remount when the saved entry changes so the form picks up
          // the fresh rating/comment (shows "Update" after posting).
          key={
            existingEntry
              ? `${existingEntry.id}:${existingEntry.rating}:${existingEntry.comment ?? ""}`
              : "new"
          }
          user={user}
          existingEntry={existingEntry}
          callbackURL="/"
        />
      </Reveal>

      {entries.length > 0 && (
        <>
          <div className="my-2 flex flex-col gap-3">
            {entries.map((entry, i) => (
              <Reveal key={entry.id} delay={0.15 + i * 0.06}>
                <GuestbookEntryCard entry={entry} />
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.15 + entries.length * 0.06}>
            <SeeMoreLink href="/guestbook" label="See all guestbook entries" />
          </Reveal>
        </>
      )}
    </section>
  );
}
