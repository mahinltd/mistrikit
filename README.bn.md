<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/mistrikit-logo-dark.svg"><img src="assets/mistrikit-logo.svg" width="100%" alt="Mistrikit"></picture></p>

# Mistrikit — Universal AI Engineering Toolkit

**ভালো তৈরি করুন। বুদ্ধিমত্তার সঙ্গে কোড করুন।** Mistrikit হলো AI coding tool-এর জন্য পুনর্ব্যবহারযোগ্য engineering skill ও বিশেষজ্ঞ agent-এর toolkit।

**বর্তমান release: v0.1.0** · [npm package](https://www.npmjs.com/package/@mahinltd/mistrikit) · [GitHub repository](https://github.com/mahinltd/mistrikit)

**Claude Code, Codex, Gemini CLI, Cursor, GitHub Copilot এবং Antigravity** (শুধু skill)-এর configuration adapter আছে; Google AI Studio-র জন্য prompt export আছে। Target path ও সীমাবদ্ধতা [compatibility guide](docs/COMPATIBILITY.md)-এ দেখুন।

[Read in English](README.md) · [ইনস্টল গাইড](docs/INSTALLATION.md) · [Compatibility](docs/COMPATIBILITY.md)

## ইনস্টল

Node.js 22 বা নতুন সংস্করণ লাগবে। CLI global install করুন:

```bash
npm install --global @mahinltd/mistrikit@0.1.0
mistrikit --version
```

আগে পরিকল্পনা দেখে, তারপর আপনার AI tool-এর জন্য install করুন:

```bash
mistrikit add --dry-run --agent claude
mistrikit add --agent claude
mistrikit verify
```

Global install ছাড়াই একবার চালাতে:

```bash
npx --yes @mahinltd/mistrikit@0.1.0 add --agent claude
```

`claude`-এর বদলে `codex,gemini`-এর মতো এক বা একাধিক target দিন, অথবা `--agent all` ব্যবহার করুন। Mistrikit নির্বাচিত project বা profile-এ skill ও agent file বসায়; AI application install বা চালায় না।

## এতে যা আছে

- **১২টি focused skill:** engineering, frontend, backend, security, testing, debugging, dependency, accessibility, database, DevOps, SVG icon ও motion।
- **৭টি বিশেষজ্ঞ agent:** architecture, building, review, security, debugging, design ও test engineering।
- Project/global install, dry-run, verification, update ও নিরাপদ removal-সহ dependency-হীন CLI।

Google AI Studio-র মতো skill-folder নেই এমন tool-এর জন্য prompt export করুন:

```bash
mistrikit export > mistrikit-prompt.md
```

## নিরাপদ ব্যবহার

CLI-তে runtime dependency, install script বা telemetry নেই; CLI নিজে network call করে না। নিজের থেকে আলাদা ফাইল রেখে দেয়, `--force` দিয়ে বদলানোর আগে edited file-এর backup নেয়, আর শুধু নিজের নথিভুক্ত অপরিবর্তিত file সরায়। npm package download-এর জন্য network লাগে; project-এ কী লেখা হবে তা আগে `--dry-run` দিয়ে দেখুন।

অবদান রাখতে [CONTRIBUTING.md](CONTRIBUTING.md), নিরাপত্তা জানাতে [SECURITY.md](SECURITY.md), আর বিস্তারিত ব্যবহারের জন্য [ইনস্টল গাইড](docs/INSTALLATION.md) দেখুন।

## লাইসেন্স

[MIT](LICENSE)
