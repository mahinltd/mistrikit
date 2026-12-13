<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/mistrikit-logo-dark.svg"><img src="assets/mistrikit-logo.svg" width="100%" alt="Mistrikit"></picture></p>

# Mistrikit — Universal AI Engineering Toolkit

**ভালো তৈরি করুন। বুদ্ধিমত্তার সঙ্গে কোড করুন।** AI coding tool ব্যবহারকারী developer-দের জন্য পুনর্ব্যবহারযোগ্য engineering skill ও বিশেষজ্ঞ agent।

সমর্থিত: **Claude Code, Codex, Gemini CLI, Cursor, GitHub Copilot এবং Antigravity** (শুধু skill); Google AI Studio-র জন্য prompt export আছে।

[Read in English](README.md) · [ইনস্টল গাইড](docs/INSTALLATION.md) · [Compatibility](docs/COMPATIBILITY.md)

## দ্রুত শুরু

Node.js 22 বা নতুন সংস্করণ লাগবে। Mistrikit এখন official GitHub repository থেকে ব্যবহার করুন:

```bash
npx github:mahinltd/mistrikit add --agent claude
```

ফাইল লেখার আগে কী হবে দেখতে:

```bash
npx github:mahinltd/mistrikit add --dry-run --agent claude
```

`claude`-এর জায়গায় `codex,gemini`-এর মতো আপনার টুলের নাম দিন। Mistrikit project-এ টুল-উপযোগী skill ও agent file বসায়; AI application ইনস্টল বা চালায় না।

> **npm অবস্থা:** `@mahinltd/mistrikit` নামে package প্রস্তুত, কিন্তু npm-এ প্রকাশিত হয়নি। প্রকাশের ঘোষণা না আসা পর্যন্ত npm install command ব্যবহার করবেন না।

## কী আছে

- **১২টি focused skill:** engineering, frontend, backend, security, testing, debugging, dependency, accessibility, database, DevOps, SVG icon ও motion।
- **৭টি বিশেষজ্ঞ agent:** architecture, building, review, security, debugging, design ও test engineering।
- Project/global install, dry-run, file verification, update ও নিরাপদ removal-সহ dependency-হীন CLI।

Google AI Studio-র মতো skill-folder নেই এমন tool-এর জন্য prompt export করুন:

```bash
npx github:mahinltd/mistrikit export > mistrikit-prompt.md
```

## নিরাপদ ব্যবহার

Mistrikit-এ runtime dependency, install script বা telemetry নেই; CLI নিজে network call করে না। নিজের থেকে আলাদা ফাইল রেখে দেয়, `--force` দিয়ে বদলানোর আগে backup নেয়, আর শুধু নিজের নথিভুক্ত অপরিবর্তিত ফাইল সরায়। GitHub থেকে আনতে `npx`-এর internet connection লাগবে—আগে `--dry-run` দিয়ে পরিকল্পনা দেখে নিন।

অবদান রাখতে [CONTRIBUTING.md](CONTRIBUTING.md), নিরাপত্তা জানাতে [SECURITY.md](SECURITY.md), আর ব্যবহার বুঝতে [ইনস্টল গাইড](docs/INSTALLATION.md) দেখুন।

## লাইসেন্স

[MIT](LICENSE)
