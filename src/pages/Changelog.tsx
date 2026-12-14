import Layout from '../components/Layout'
import { RELEASE_LINK, goatEvent, sitePath } from '../site'

export default function Changelog() {
  return (
    <Layout>
      <header className="text-center">
        <p className="text-[13px] font-medium uppercase tracking-[0.18em] text-neutral-400">Changelog</p>
        <h1 className="mt-3 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">Ledge public beta updates</h1>
        <p className="mx-auto mt-5 max-w-xl text-[16px] leading-relaxed text-neutral-500">A concise record of the current website-aligned release. GitHub remains the source for the complete archive and downloadable builds.</p>
      </header>

      <article className="mt-14 rounded-3xl border border-neutral-200/70 p-7 sm:p-9">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-2xl font-semibold">v0.9.36</h2>
          <time dateTime="2026-12-14" className="text-[12px] text-neutral-400">Released December 14, 2026</time>
        </div>
        <p className="mt-3 text-[14px] leading-relaxed text-neutral-500">Keep the sidebar on the left or move your tools into a compact bar at the top. Choose up to four of the five tools in Settings → General.</p>
        <ul className="mt-6 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-neutral-700">
          <li>Control Apple Music or Spotify from the island. Click the album art to open the player.</li>
          <li>Annotate screenshots in place or choose Extract Text to copy selected lines. OCR runs on your Mac.</li>
          <li>Pin a whole stack instead of pinning each item separately.</li>
          <li>See what changed when you update. Reopen the highlights from Settings → General.</li>
          <li>Fixed a bug that could clip the Ledge window as it expanded on dual-display setups.</li>
        </ul>
        <p className="mt-3 text-[14px] leading-relaxed text-neutral-500">The Universal download includes both Apple silicon and Intel versions. Testing on an Intel Mac is still pending for this release.</p>
      </article>

      <article className="mt-6 rounded-3xl border border-neutral-200/70 p-7 sm:p-9">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-2xl font-semibold">v0.9.34</h2>
          <time dateTime="2026-09-18" className="text-[12px] text-neutral-400">Released September 18, 2026</time>
        </div>
        <p className="mt-3 text-[14px] leading-relaxed text-neutral-500">A macOS 27 hover-compatibility release: the island reliably wakes at the exact screen edge and stays stable while the pointer remains there.</p>
        <ul className="mt-6 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-neutral-700">
          <li>The exact top edge is now included in screen, wake-zone and expanded-panel hit testing, fixing missed wakes and repeated closing at the edge.</li>
          <li>The fixed-size AppKit panel now owns its geometry while SwiftUI content changes inside it, preventing content sizing from shifting the island.</li>
          <li>Display and menu-bar layout updates reuse the existing hosting view so hover tracking is not torn down under a stationary pointer.</li>
          <li>Verified on macOS 27.0 (26A428) with a 12-second edge hold and 20 consecutive expand/collapse cycles; the universal build still supports Apple silicon and Intel.</li>
        </ul>
      </article>

      <article className="mt-6 rounded-3xl border border-neutral-200/70 p-7 sm:p-9">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-2xl font-semibold">v0.9.33</h2>
          <time dateTime="2026-09-07" className="text-[12px] text-neutral-400">Released September 7, 2026</time>
        </div>
        <p className="mt-3 text-[14px] leading-relaxed text-neutral-500">Hover preview and wake behaviour polish: previews stop blinking between cards, and the island only opens when you actually reach for it.</p>
        <ul className="mt-6 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-neutral-700">
          <li>Hover previews no longer disappear while moving between overlapping cards — the outgoing card can no longer cancel the incoming one.</li>
          <li>The notch wake zone is tightened to the real notch (plus a 4pt margin), so sweeping the top-centre of the screen no longer opens the island by accident.</li>
        </ul>
      </article>

      <article className="mt-6 rounded-3xl border border-neutral-200/70 p-7 sm:p-9">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-2xl font-semibold">v0.9.32</h2>
          <time dateTime="2026-09-04" className="text-[12px] text-neutral-400">Released September 4, 2026</time>
        </div>
        <p className="mt-3 text-[14px] leading-relaxed text-neutral-500">A power-behaviour fix release: Ledge no longer keeps your Mac awake, and recordings now do.</p>
        <ul className="mt-6 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-neutral-700">
          <li>Fixed a sleep-prevention assertion held from launch — Macs can idle-sleep again while Ledge runs in the background.</li>
          <li>Hover responsiveness is unchanged: App Nap stays opted out via a sleep-safe activity type.</li>
          <li>Meeting recordings now prevent idle sleep only while recording and release the assertion the moment they stop.</li>
        </ul>
      </article>

      <article className="mt-6 rounded-3xl border border-neutral-200/70 p-7 sm:p-9">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-2xl font-semibold">v0.9.31</h2>
          <time dateTime="2026-09-03" className="text-[12px] text-neutral-400">Released September 3, 2026</time>
        </div>
        <p className="mt-3 text-[14px] leading-relaxed text-neutral-500">A focused interaction release for pinned items, multi-selection and iCloud Relay.</p>
        <ul className="mt-6 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-neutral-700">
          <li>Pinned cards stay at the front of the shelf, keeping important material immediately reachable.</li>
          <li>Marquee selection yields to card dragging, so a selected batch drags out together instead of falling back to one card.</li>
          <li>Relay now matches the main shelf for batch dragging, selection clearing and post-drag state.</li>
          <li>Hover tracking is restored throughout Relay, including when its view is not the key window.</li>
        </ul>
      </article>

      <article className="mt-6 rounded-3xl border border-neutral-200/70 p-7 sm:p-9">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-2xl font-semibold">v0.9.30</h2>
          <time dateTime="2026-09-03" className="text-[12px] text-neutral-400">Released September 3, 2026</time>
        </div>
        <p className="mt-3 text-[14px] leading-relaxed text-neutral-500">Ledge is now a universal build — Intel Macs receive automatic updates again after v0.9.29 shipped Apple silicon only.</p>
        <ul className="mt-6 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-neutral-700">
          <li>The app and its embedded Sparkle framework ship as a single arm64 + Intel binary; the release pipeline verifies every Mach-O slice before publishing.</li>
          <li>The update feed no longer carries a chip requirement, so both Apple silicon and Intel Macs on macOS 14+ see and install this release.</li>
          <li>Release notes now state the architecture read from the actual signed binary instead of the build request.</li>
        </ul>
      </article>

      <article className="mt-6 rounded-3xl border border-neutral-200/70 p-7 sm:p-9">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-2xl font-semibold">v0.9.29</h2>
          <time dateTime="2026-09-02" className="text-[12px] text-neutral-400">Released September 2, 2026</time>
        </div>
        <p className="mt-3 text-[14px] leading-relaxed text-neutral-500">A reliability release focused on interaction — the notch no longer loses responsiveness during system-level drags, menus and dialogs.</p>
        <ul className="mt-6 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-neutral-700">
          <li>Timers now run in the common run-loop mode: hover fades, undo windows and background housekeeping keep working during native drag-and-drop, menu-bar tracking and open/save dialogs.</li>
          <li>Dragging from apps that offer several pasteboard types (files bundled with previews or plain text) no longer loses the underlying file — the strongest type always wins.</li>
          <li>Diagnostic logging is quieter: off by default in release builds, rotates at 1 MB and throttles repeated messages.</li>
          <li>Core interaction logic moved into a shared module with automated checks, and a UI smoke test now covers expand/collapse on installed release builds.</li>
        </ul>
      </article>

      <article className="mt-6 rounded-3xl border border-neutral-200/70 p-7 sm:p-9">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-2xl font-semibold">v0.9.28</h2>
          <time dateTime="2026-09-02" className="text-[12px] text-neutral-400">Released September 2, 2026</time>
        </div>
        <p className="mt-3 text-[14px] leading-relaxed text-neutral-500">The release that introduces iCloud Relay — move material between your Macs and hand files to friends through a shared folder.</p>
        <ul className="mt-6 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-neutral-700">
          <li>New Relay tool: create or connect an iCloud Drive shared folder and send files, folders, images, text and links from the notch.</li>
          <li>Shelf cards drag straight into Relay with the same cyan highlight as AirDrop and Beautify; the drop auto-opens the Relay view and originals stay on the shelf.</li>
          <li>The Relay view joins the island state machine: Esc returns to the shelf first, and collapsing always resets to the main view.</li>
          <li>Transactional imports (partial failures roll back), conflict-free duplicate names, and a disconnect that never deletes shared files.</li>
          <li>First-time Relay setup defaults to iCloud Drive with a guided flow; footer clipping on 13-inch MacBook Air displays is fixed.</li>
        </ul>
      </article>

      <article className="mt-6 rounded-3xl border border-neutral-200/70 p-7 sm:p-9">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-2xl font-semibold">v0.9.27</h2>
          <time dateTime="2026-08-29" className="text-[12px] text-neutral-400">Released August 29, 2026</time>
        </div>
        <p className="mt-3 text-[14px] leading-relaxed text-neutral-500">The current universal build for Apple silicon and Intel Macs, with safer and more efficient multi-display interaction.</p>
        <ul className="mt-6 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-neutral-700">
          <li>Choose the main display or all displays; only the active screen expands and accepts drops.</li>
          <li>Cross-screen hover and drag routing now use one global pointer monitor.</li>
          <li>AirDrop and Beautify drop targets correctly follow the visible vertical tool tiles.</li>
          <li>Transient hover, selection and stack state reset when interaction moves between screens.</li>
          <li>Single-item selection deletion and display hot-plug state reconciliation are fixed.</li>
        </ul>
      </article>

      <article className="mt-6 rounded-3xl border border-neutral-200/70 p-7 sm:p-9">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-2xl font-semibold">v0.9.25</h2>
          <time dateTime="2026-08-23" className="text-[12px] text-neutral-400">Released August 23, 2026</time>
        </div>
        <p className="mt-3 text-[14px] leading-relaxed text-neutral-500">The release that introduced marquee selection, protected pinning, configurable tool modules and local meeting recording.</p>
        <ul className="mt-6 list-disc space-y-2 pl-5 text-[14px] leading-relaxed text-neutral-700">
          <li>Notch and top-handle shelf for files, images, links, text and working windows.</li>
          <li>Vertical AirDrop, Beautify and audio-recording tools.</li>
          <li>Batch stacking, type organization, selection and protected pinned items.</li>
          <li>Optional image and text clipboard capture with password-manager pasteboard blocking.</li>
          <li>Dynamic screenshot visibility: hidden when collapsed and capturable while expanded.</li>
        </ul>
      </article>

      <div className="mt-10 text-center">
        <a href={RELEASE_LINK} target="_blank" rel="noopener noreferrer" {...goatEvent('release-notes')} className="inline-flex rounded-full bg-black px-6 py-2.5 text-[13px] font-medium text-white transition hover:scale-[1.03] active:scale-100">Read all GitHub releases</a>
      </div>

      <section className="mt-14 border-t border-neutral-100 pt-10 text-center">
        <h2 className="text-xl font-semibold">Before you install</h2>
        <p className="mx-auto mt-2 max-w-xl text-[13px] leading-relaxed text-neutral-500">The public beta is not notarized yet. Read the <a href={sitePath('/faq/')} className="font-medium text-neutral-900 underline underline-offset-4">installation FAQ</a> for the Gatekeeper confirmation steps.</p>
      </section>
    </Layout>
  )
}
