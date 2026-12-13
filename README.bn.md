<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/mistrikit-logo-dark.svg"><img src="assets/mistrikit-logo.svg" width="100%" alt="Mistrikit"></picture></p>

# মিস্ত্রিকিট (Mistrikit)

**ভালো তৈরি করুন। বুদ্ধিমত্তার সঙ্গে কোড করুন।** এআই কোডিং টুলের জন্য ব্যবহারিক স্কিল ও বিশেষজ্ঞ এজেন্টের একটি বিনামূল্যের ওপেন-সোর্স সংগ্রহ।

[Read in English](README.md)

বিভিন্ন কোডিং টুলে একই নির্দেশনা ব্যবহার করতে Mistrikit সাহায্য করে। এর কোনো dependency-হীন CLI আপনার প্রজেক্ট বা user profile-এ টুল-উপযোগী skill ও agent ফাইল বসায়।

## দ্রুত শুরু

**যা লাগবে:** Node.js 22 বা নতুন সংস্করণ।

Mistrikit এখন GitHub থেকে ব্যবহার করা যায়:

```bash
# আগে কী পরিবর্তন হবে দেখুন; কোনো ফাইল লেখা হবে না
npx github:mahinltd/mistrikit add --dry-run

# আপনি যে টুলগুলো ব্যবহার করেন সেগুলোর জন্য ইনস্টল করুন
npx github:mahinltd/mistrikit add --agent claude,codex
```

`claude,codex`-এর জায়গায় আপনার টুলের নাম দিন। `--agent` না দিলে প্রজেক্টের চিহ্ন দেখে টুল শনাক্ত করার চেষ্টা করে; কিছু না পেলে Claude Code ও Codex-এর জন্য ইনস্টল করে।

CLI-টি কম্পিউটারে রেখে বারবার ব্যবহার করতে GitHub থেকে global install করুন:

```bash
npm install -g github:mahinltd/mistrikit
mistrikit add
```

> **npm:** `@mahinltd/mistrikit` নামে প্যাকেজটি প্রস্তুত, তবে এখনো npm-এ প্রকাশিত হয়নি। প্রকাশের পর project-এ `npm install --save-dev @mahinltd/mistrikit` করে `npx mistrikit add` চালাতে পারবেন। চাইলে `npm install -g @mahinltd/mistrikit` দিয়ে global install, অথবা একবার চালাতে `npx @mahinltd/mistrikit add` ব্যবহার করুন।

## কী ইনস্টল হবে?

Mistrikit কপি করে:

- **৯টি skill:** engineering, frontend, backend, security, testing, debugging, dependency, SVG icon ও motion বিষয়ে পুনর্ব্যবহারযোগ্য নির্দেশনা।
- **৬টি বিশেষজ্ঞ agent:** architect, builder, reviewer, security auditor, debugger ও designer।

Skill-গুলো উন্মুক্ত Agent Skills ফরম্যাট ব্যবহার করে। Agent-গুলো প্রতিটি টুলের উপযোগী ফরম্যাটে তৈরি হয়। সেশন শুরু বা refresh হলে সংশ্লিষ্ট টুল এই ফাইলগুলো পড়ে; Mistrikit নিজে কোনো AI model চালায় না।

| টুল | `--agent` নাম | Skills | Agents |
| --- | --- | --- | --- |
| Claude Code | `claude` | হ্যাঁ | হ্যাঁ |
| Codex | `codex` | হ্যাঁ | হ্যাঁ |
| Gemini CLI | `gemini` | হ্যাঁ | হ্যাঁ |
| Antigravity | `antigravity` | হ্যাঁ | নেই |
| Cursor | `cursor` | হ্যাঁ | হ্যাঁ |
| GitHub Copilot | `copilot` | হ্যাঁ | শুধু project-এ |

[Compatibility ও ফাইলের অবস্থান](docs/COMPATIBILITY.md) দেখুন। Google AI Studio-র মতো skill-folder নেই এমন chat tool-এর জন্য নিচের `export` কমান্ড ব্যবহার করুন।

## CLI কমান্ড

npm-এ প্রকাশ না হওয়া পর্যন্ত নিচের উদাহরণগুলো GitHub version ব্যবহার করে। `add`-এর পরে প্রয়োজনীয় option যোগ করুন।

| কমান্ড | কী করে |
| --- | --- |
| `npx github:mahinltd/mistrikit add --dry-run` | ফাইল না লিখে সম্ভাব্য পরিবর্তন দেখায় |
| `npx github:mahinltd/mistrikit add --agent claude,codex` | বেছে নেওয়া টুলে ইনস্টল করে |
| `npx github:mahinltd/mistrikit add --global --agent claude` | সব প্রজেক্টে ব্যবহারের জন্য home profile-এ ইনস্টল করে |
| `npx github:mahinltd/mistrikit add --skill mistrikit-security` | শুধু একটি skill ইনস্টল করে; agent নয় |
| `npx github:mahinltd/mistrikit list` | skill, agent ও tool-এর নাম দেখায় |
| `npx github:mahinltd/mistrikit status` | Mistrikit-এর অধীনে থাকা ফাইল দেখায় |
| `npx github:mahinltd/mistrikit remove` | project install-এর অপরিবর্তিত ফাইল সরায় |
| `npx github:mahinltd/mistrikit export > mistrikit-prompt.md` | Google AI Studio-র মতো tool-এর জন্য skill-গুলো এক prompt-এ দেয় |

Global install সরাতে `remove --global` ব্যবহার করুন। একাধিক skill দিতে `--skill`-এর নাম comma দিয়ে আলাদা করুন। CLI global-ভাবে ইনস্টল করার পর সব option দেখতে `mistrikit --help` চালান।

## নিরাপদ ব্যবহার

- Mistrikit-এ runtime dependency, install script বা telemetry নেই; CLI নিজে network call করে না। GitHub থেকে Mistrikit আনতে `npx`-এর internet connection লাগবে।
- Mistrikit-এর ফাইল থেকে আলাদা কোনো ফাইল থাকলে সেটি রেখে দেয়। ইচ্ছা করে বদলাতে চাইলে `--force` দিন; আগে backup তৈরি হয়।
- `remove` শুধু Mistrikit-এর নথিভুক্ত এবং অপরিবর্তিত ফাইল সরায়।
- আপনার `AGENTS.md`, `CLAUDE.md`, settings বা অন্য অসংশ্লিষ্ট ফাইল পরিবর্তন করে না।
- Project install-এর হিসাব `.mistrikit/manifest.json`-এ রাখে, যাতে পরে update বা remove করার সময় নিজের ফাইল চিনতে পারে।

ইনস্টলের পর নতুন ফাইল শনাক্ত করাতে AI coding tool restart বা refresh করুন। Skill নির্দেশনা দেয়, নিশ্চয়তা নয়—agent-এর ফলাফল যাচাই করে নিন।

## Skill ও agent

| Skill | কাজ |
| --- | --- |
| `mistrikit-engineer` | ছোট, যত্নশীল ও যাচাইকৃত engineering পরিবর্তন |
| `mistrikit-frontend` | responsive ও accessible interface |
| `mistrikit-backend` | API, database ও background job |
| `mistrikit-security` | defensive security |
| `mistrikit-testing` | প্রয়োজনীয় test ও নির্ভরযোগ্য verification |
| `mistrikit-debugging` | সমস্যা পুনরুৎপাদন ও মূল কারণ ঠিক করা |
| `mistrikit-dependencies` | আধুনিক ও রক্ষণাবেক্ষিত package বাছাই |
| `mistrikit-svg-icons` | accessible, হাতে আঁকা SVG icon |
| `mistrikit-motion` | উদ্দেশ্যপূর্ণ ও accessible animation |

Agent: `mistrikit-architect`, `mistrikit-builder`, `mistrikit-reviewer`, `mistrikit-security-auditor`, `mistrikit-debugger` ও `mistrikit-designer`।

## অবদান

Issue ও pull request স্বাগত। পরিবর্তন করার আগে [CONTRIBUTING.md](CONTRIBUTING.md) পড়ুন। নিরাপত্তা-সংক্রান্ত সমস্যা [SECURITY.md](SECURITY.md) অনুযায়ী জানান।

## লাইসেন্স

[MIT](LICENSE)

[GitHub repository](https://github.com/mahinltd/mistrikit)
