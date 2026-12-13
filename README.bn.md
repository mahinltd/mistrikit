<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/mistrikit-logo-dark.svg"><img src="assets/mistrikit-logo.svg" width="100%" alt="Mistrikit"></picture></p>

# Mistrikit — Universal AI Engineering Toolkit

**ভালো তৈরি করুন। বুদ্ধিমত্তার সঙ্গে কোড করুন।** Mistrikit AI coding tool-কে পুনর্ব্যবহারযোগ্য engineering skill ও বিশেষজ্ঞ agent নির্দেশনা দেয়, যাতে বিভিন্ন project-এ একই রকম কার্যকর workflow ব্যবহার করা যায়।

**প্রকাশিত npm package:** [@mahinltd/mistrikit](https://www.npmjs.com/package/@mahinltd/mistrikit) · **Source:** [GitHub](https://github.com/mahinltd/mistrikit) · সর্বশেষ প্রকাশিত version দেখতে `npm view @mahinltd/mistrikit version` চালান।

Configuration adapter আছে **Claude Code, Codex, Gemini CLI, Cursor, GitHub Copilot এবং Antigravity**-এর জন্য (Antigravity-তে শুধু skill); Google AI Studio-তে prompt export করা যায়। এগুলো নথিভুক্ত file-format integration—সব tool version-এ live test হয়েছে এমন দাবি নয়। বিস্তারিত [compatibility guide](docs/COMPATIBILITY.md)-এ।

[Read in English](README.md) · [ইনস্টল গাইড](docs/INSTALLATION.md) · [Compatibility](docs/COMPATIBILITY.md)

## ইনস্টল

Node.js 22 বা নতুন সংস্করণ লাগবে। প্রকাশিত CLI global install করুন:

```bash
npm install --global @mahinltd/mistrikit
mistrikit --help
```

আগে কোন file তৈরি হবে দেখুন, তারপর আপনার AI tool-এর জন্য install করুন:

```bash
mistrikit add --dry-run --agent claude
mistrikit add --agent claude
mistrikit verify
```

Global install ছাড়াই একবার চালাতে:

```bash
npx --yes @mahinltd/mistrikit add --agent claude
```

Official GitHub repository থেকেও install করা যায়:

```bash
npx github:mahinltd/mistrikit add --agent claude
```

`claude`-এর বদলে `codex,gemini`-এর মতো এক বা একাধিক target দিন, অথবা `--agent all` ব্যবহার করুন। Mistrikit নির্বাচিত project বা profile-এ skill ও agent file লেখে; AI application install বা চালায় না।

## এতে যা আছে

- **১২টি focused skill:** engineering, frontend, backend, security, testing, debugging, dependency, accessibility, database, DevOps, SVG icon ও motion।
- **৭টি বিশেষজ্ঞ agent:** architecture, building, review, security, debugging, design ও test engineering।
- Project/global install, dry-run, verification, update ও নিরাপদ removal-সহ dependency-হীন CLI।

Google AI Studio-র মতো skill-folder নেই এমন tool-এর জন্য prompt export করুন:

```bash
mistrikit export > mistrikit-prompt.md
```

## নিরাপদ ব্যবহার

CLI-তে runtime dependency, install script বা telemetry নেই; CLI নিজে network call করে না। নিজের থেকে আলাদা file রেখে দেয়, `--force` দিয়ে বদলানোর আগে edited file-এর backup নেয়, আর শুধু নিজের নথিভুক্ত অপরিবর্তিত file সরায়। Package npm বা GitHub থেকে download হয়; project-এ কী লেখা হবে তা আগে `--dry-run` দিয়ে দেখুন।

অবদান রাখতে [CONTRIBUTING.md](CONTRIBUTING.md), নিরাপত্তা জানাতে [SECURITY.md](SECURITY.md), আর বিস্তারিত ব্যবহারের জন্য [ইনস্টল গাইড](docs/INSTALLATION.md) দেখুন।

## লাইসেন্স

[MIT](LICENSE)
