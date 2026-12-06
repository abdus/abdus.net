type Props = { campaign: string };

/** Asks readers to join the Spends beta. Turned on per post with
 *  `banner: spends-beta` in the front matter. */
export function SpendsBetaBanner({ campaign }: Props) {
  const href = `https://spends.abdus.net/?utm_source=blog&utm_medium=banner&utm_campaign=${encodeURIComponent(campaign)}#install`;
  return (
    <aside className="on-pop nb-frame mb-12 mt-0 flex flex-col gap-5 bg-pop-green px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
      <div>
        <p className="eyebrow bg-surface">Looking for beta testers</p>
        <p className="mt-3 text-[18px] font-medium leading-[1.6] text-fg">
          Try Spends on your Android phone. It reads your bank texts on the phone and
          shows where your money goes. Different banks help the most.
        </p>
      </div>
      <a
        href={href}
        className="nb-btn shrink-0 self-start bg-fg px-5 py-2.5 text-[16px] text-bg sm:self-auto"
      >
        Join the beta
      </a>
    </aside>
  );
}
