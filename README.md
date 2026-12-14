<div align="center">

# Ledge for Mac · 纳岛

[中文官网](https://ledgeformac.github.io/zh/) · [Website](https://ledgeformac.github.io/) · [Releases](https://github.com/DHLbigmonster/ledge/releases) · [反馈问题](https://github.com/DHLbigmonster/ledge/issues/new/choose)

**0.9.36 新增**：[原位截图标注与本机文字识别](https://ledgeformac.github.io/zh/#screenshot)。启用 ⌥A 后框选，直接标注，按回车复制图片。只需一行文字？点「提取文字」，在原图旁校对，选中后按 ⌘C。

**A free public-beta, work-focused Dynamic Island app for Mac.**
Drop files, screenshots, links, text, recordings — even windows. Grab them back whenever.

[![Release](https://img.shields.io/github/v/release/DHLbigmonster/ledge?style=flat-square)](https://github.com/DHLbigmonster/ledge/releases/latest)
[![Downloads](https://img.shields.io/github/downloads/DHLbigmonster/ledge/total?style=flat-square)](https://github.com/DHLbigmonster/ledge/releases)
[![macOS 14+](https://img.shields.io/badge/macOS-14%2B-black?style=flat-square)](https://github.com/DHLbigmonster/ledge/releases/latest)

<img src="public/demo.gif" alt="Ledge demo" width="710">

[Download](https://github.com/DHLbigmonster/ledge/releases/latest) · [Website](https://ledgeformac.github.io/) · [中文官网](https://ledgeformac.github.io/zh/) · [Report an issue](https://github.com/DHLbigmonster/ledge/issues)

</div>

---

## Updating Ledge · 如何更新

Already installed? Click Ledge in the Mac menu bar → **Check for Updates…**. If an update is available, follow the prompts to install and relaunch. No need to uninstall first.

已安装纳岛？点击 Mac 菜单栏的纳岛图标 → **检查更新…**。有新版本时，按提示安装并重新打开即可，无需先卸载。[查看已发布版本](https://github.com/DHLbigmonster/ledge/releases)

## Try it with your next screenshot

Drag a screenshot to the top edge of your Mac, switch to a chat, then drag it out of Ledge into the message. No notch required.

**第一次用纳岛？** 把截图拖到屏幕顶边，切到聊天窗口，再把截图拖进输入框。没有刘海的 Mac 也能用。

## 🆕 What's new in 0.9.36

- 🧰 **Choose your tools** — keep the sidebar on the left or switch to a compact bar at the top. Choose up to four of the five tools in Settings → General.
- 🎵 **Music controls** — control Apple Music or Spotify from the island. Click the album art to open the player.
- 📸 **Screenshot markup and on-device OCR** — annotate a capture in place or choose **Extract Text** to copy just the lines you need. Recognition runs on your Mac.
- 📌 **Pinned stacks** — pin a whole stack to keep related items together.
- ✨ **What’s new** — review the changes before updating. After upgrading, see the highlights once and reopen them anytime from Settings → General.
- 🖥 **Dual displays** — fixed a bug that could cut off part of the Ledge window when it expanded on a two-display setup.

**Compatibility:** One Universal build for Apple silicon and Intel. Testing on an Intel Mac is still pending for 0.9.36.

## 🆕 What's new in 0.9.34

- 🖱 **Reliable hover on macOS 27** — reaching the exact screen edge now wakes the island and keeps it open instead of missing the hit or flickering closed.
- 🧭 **Stable island hosting** — display and menu-bar layout updates reuse the existing SwiftUI host without letting content size move the AppKit panel.

## 🆕 What's new in 0.9.33

- 👁 **Steady hover previews** — moving between overlapping cards no longer cancels the incoming preview, so previews stop blinking out.
- 🎯 **Tighter notch wake zone** — the island only opens when you reach the actual notch, not while sweeping the top-centre of the screen.

## 🆕 What's new in 0.9.32

- 😴 **Macs can sleep again** — fixed an assertion that kept the system from idle-sleeping for as long as Ledge ran.
- 🔋 **Sleep-safe hover** — App Nap stays opted out via `userInitiatedAllowingIdleSystemSleep`, so hover latency is unchanged without blocking sleep.
- 🎙 **Recordings block sleep correctly** — an idle-sleep assertion is held only while a meeting recording runs and released on stop.

## 🆕 What's new in 0.9.31

- 📌 **Pinned means first** — pinned cards stay at the front of the shelf, so important material remains immediately reachable.
- 🖱 **Reliable multi-selection** — marquee selection no longer steals card drags, and a selected batch drags out together from the shelf or Relay.
- 🔄 **Relay interaction fixes** — hover, selection clearing and post-drag state now behave consistently with the main shelf.

---

## Why Ledge

Your desktop is not a storage system. Ledge lives in the notch — hover, drop, done. Everything stays on your Mac, exactly where you left it, until you need it again.

- 📥 **Drop anything** — files, images, links, text. Drag them in, or just press `⌘V`.
- ✨ **Beautify screenshots** — drop a screenshot onto the Beautify zone and get a share-ready image: aurora mesh gradient, rounded corners, soft shadow. 8 curated styles, result lands on your shelf and clipboard.
- 🪟 **Stash windows** — park any app window into the island with a shortcut, jump straight back to it later. Perfect for background AI agents and chat windows.
- 🗂 **Batch stacking** — drop several items at once and they stack into one tidy pile. Tap to fan them out, drag one out, or move the whole stack.
- 📤 **AirDrop zone** — drag any item onto the AirDrop zone and it sends. No Finder, no Share menu.
- 📋 **Clipboard capture** — screenshots and copied text can land on the shelf automatically (optional, off by default for text).
- 🎙 **Meeting recording** — choose a save folder the first time, then mix Mac system audio and your microphone into one local AAC `.m4a`. Ledge records audio only, never screen frames or video.
- 📌 **Permanent pinning** — pinned items never expire and survive Clear. Unpin them before using the card X, `⌘⌫`, or a bulk delete.
- ⚡️ **Your shortcuts** — every hotkey is remappable in Settings.
- 🖥 **Notch or no notch** — melts into the notch on notched MacBooks; becomes a slim Top Handle on notchless Macs, Intel included. One universal build.
- 🔒 **Local core, transparent updates** — shelf content and recordings stay on your Mac. There is no account, cloud sync, or in-app usage telemetry; Sparkle checks a GitHub Pages feed and retrieves updates from GitHub Releases.

---

## 📊 Ledge vs NotchNook

| | Ledge | NotchNook |
| --- | --- | --- |
| Price | Free public beta (paid 1.0 planned) | $25 one-time or $3/month |
| File & link shelf in the notch | ✅ With batch stacking | ✅ |
| Park whole windows | ✅ With snapshot thumbnails | ❌ |
| Drag text out into any input field | ✅ Native drag, works in web & Electron apps | ❌ |
| Clipboard capture (images / text) | ✅ Optional, password managers hard-blocked | ❌ |
| Copy a link, then double-click to open it | ✅ | ❌ |
| AirDrop / beautify / record tools | ✅ Left sidebar or compact top bar | Varies |
| Works on Macs without a notch | ✅ Slim opaque-black Top Handle | ✅ |
| Local-only, zero account | ✅ Core makes no network calls | ✅ |

Deeper breakdowns: [Ledge vs NotchNook](https://ledgeformac.github.io/compare/notchnook/) · [Ledge vs Yoink](https://ledgeformac.github.io/compare/yoink/)

---

## 🚀 Installation

**System requirements:** macOS 14 Sonoma or later · Apple Silicon or Intel (one universal build)

<a href="https://github.com/DHLbigmonster/ledge/releases/latest">
   <img src="public/icon-preview.png" alt="Download Ledge" width="120">
</a>

1. Download `Ledge.dmg` from the [latest release](https://github.com/DHLbigmonster/ledge/releases/latest).
2. Open the DMG and drag **Ledge** into `/Applications`.

> [!IMPORTANT]
> Ledge is not notarized yet, so macOS warns that it comes from an unidentified developer on first launch. This is expected and only needs bypassing once:

```bash
xattr -dr com.apple.quarantine /Applications/Ledge.app
```

Or: try opening the app → dismiss the warning → *System Settings → Privacy & Security* → scroll down → **Open Anyway**.

> [!TIP]
> - For **window stashing**, grant Accessibility access when prompted (*System Settings → Privacy & Security → Accessibility*).
> - The first **meeting recording** asks for a save folder plus *Screen & System Audio Recording* and *Microphone* permissions. Audio only — no screen video.

Ledge uses Sparkle for automatic update checks. Sparkle reads the signed appcast on GitHub Pages and retrieves approved releases from GitHub; Ledge does not send app-usage telemetry.

---

## ⌨️ Usage

1. Launch Ledge — the notch is now alive.
2. **Hover** over the notch to open the shelf.
3. **Drop** files, images, links or text onto it — or press `⌘V` while it's open to paste from the clipboard.
4. **Single-click** an item to copy it, **double-click** to open it, or **right-click** for Copy / Quick Look / Open / AirDrop / Delete.
5. **Drag a box** across empty shelf space to marquee-select several items, then copy, delete, or drag the whole pile out at once.
6. **Drag any card** along the shelf to reorder it — an accent line marks the landing spot. Dragging a selected card moves the whole selection.
7. **Drag** items out to wherever you need them — Finder, a chat box, a browser.
8. **Pin** anything you need to keep. Pinned items survive expiry and Clear; unpin before deleting.
9. Use **Record** to choose a folder on first use and start an audio-only meeting recording; stop it to save the local `.m4a` onto the shelf.

### Default shortcuts

| Action | Shortcut |
| --- | --- |
| Show / hide the island | `⌥ Space` |
| Stash the front window | `⌃ ⌥ L` |
| Jump back to a stashed window | `⌃ ⌥ ⇧ L` |
| Paste clipboard into the island | `⌘ V` (while open) |
| Delete hovered item | `⌘ ⌫` (while open; pinned items must be unpinned first) |
| Close the island | `Esc` |

All remappable in **Settings** (gear icon, top-right of the island). In Settings, choose the left sidebar or compact top bar, customise your tools, and set how long to keep temporary items (6, 24, or 72 hours; 24 by default).

---

## ❓ FAQ

**Does anything leave my Mac?**
Your shelf content, clipboard captures, and meeting recordings stay on your Mac. Ledge has no account system, cloud sync, or in-app usage telemetry. Sparkle does contact the signed appcast on GitHub Pages and GitHub Releases to check for and retrieve updates.

**What does meeting recording capture?**
Mac system audio and your microphone are mixed into one local AAC `.m4a` in the folder you choose on first use. The app registers audio output only, so it does not save screen frames or video. macOS asks for Screen & System Audio Recording and Microphone permissions.

**Can Clear delete something important?**
Not if you pin it. Pinned items never expire and Clear leaves them alone. The card X, `⌘⌫`, batch deletion, and stack deletion also refuse to remove pinned content until you unpin it.

**Why does window stashing need Accessibility access?**
macOS requires it to move and resize other apps' windows. Everything else in Ledge works without it.

**Intel Mac? No notch?**
Same download. Ledge detects your screen and attaches a slim, opaque-black Top Handle to the top edge. It stays compact while idle and expands into the same solid-black shelf.

**Where are my items stored?**
Shelf metadata and Ledge-created blobs live in `~/Library/Application Support/Ledge`. Files dragged in from Finder are referenced in place; clipboard images and generated beautified images are stored as local blobs so they remain available. Nothing is uploaded by Ledge.

---

## ⭐ Star History

[![Star History Chart](https://api.star-history.com/svg?repos=DHLbigmonster/ledge&type=Timeline)](https://star-history.com/#DHLbigmonster/ledge&Timeline)

---

## 🙏 Acknowledgments

- [Sparkle](https://sparkle-project.org) — MIT-licensed update framework powering transparent updates.
- [BozhengLong/meetrec](https://github.com/BozhengLong/meetrec) — reference reviewed while designing the audio-recording pipeline.
- Category inspiration: [boring.notch](https://github.com/TheBoredTeam/boring.notch), [NotchDrop](https://github.com/Lakr233/NotchDrop), NotchNook — and Xnapper-style screenshot beautifying.

## Feedback

Found a bug? Have an idea? [Open an issue](https://github.com/DHLbigmonster/ledge/issues) — every report gets read.

---

<details>
<summary>中文简介</summary>

纳岛（Ledge）把 MacBook 的刘海变成一个本地收纳架：文件、截图、链接、窗口都能拖进去，随时取回。支持框选多选与整批拖出、拖拽排序（落点指示线）、已有素材防重复入库、批量堆叠、隔空投送专区、剪贴板捕获、会议录音与永久固定。固定素材会被"清空"和删除操作保护。核心内容留在本机，没有账号、云同步或应用内使用遥测；Sparkle 仅通过 GitHub Pages 更新源和 GitHub Releases 检查、获取更新。没有刘海的 Mac 会显示贴顶的纯黑 Top Handle。

**0.9.36** 可选左侧栏或顶部紧凑栏。在「设置 → 通用」中从五个工具里最多勾选四个。在岛内控制 Apple Music 或 Spotify，点击专辑封面即可打开播放器。截图后可原位标注或在本机识别文字。新版还支持固定整个堆叠，并修复了双屏下窗口展开时内容被裁切的问题。

Apple 芯片和 Intel Mac 共用一个 Universal 安装包；0.9.36 的 Intel 实机验证尚未完成。

</details>

<details>
<summary>Website development · 官网开发</summary>

This repository also hosts the Ledge website (GitHub Pages).

```bash
npm install
npm run dev     # local dev
npm run lint    # pre-release check
npm run build   # outputs dist/ for GitHub Pages
```

Built with Vite, React, TypeScript and Tailwind CSS.

</details>
