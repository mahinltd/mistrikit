<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/mistrikit-logo-dark.svg"><img src="assets/mistrikit-logo.svg" width="100%" alt="Mistrikit"></picture></p>

# মিস্ত্রিকিট (Mistrikit)

এআই কোডিং টুলের জন্য স্কিল ও এজেন্ট, যাতে কোড হয় ছোট, আধুনিক ও নিরাপদ, আর ডিজাইন হয় সুন্দর।

[Read in English](README.md)

## ইনস্টল

Node.js 22 বা নতুন সংস্করণ লাগবে। আপনার প্রজেক্ট ফোল্ডারে চালান:

```bash
npm install @mahinltd/mistrikit
npx mistrikit add
```

প্রজেক্টে ইনস্টল না করে একবার চালাতে:

```bash
npx @mahinltd/mistrikit add
npx github:mahinltd/mistrikit add
```

| কমান্ড | কাজ |
| --- | --- |
| `npx mistrikit add --dry-run` | কী বদলাবে আগে দেখা |
| `npx mistrikit add --agent claude,gemini` | নির্দিষ্ট টুলে বসানো |
| `npx mistrikit add --global` | সব প্রজেক্টের জন্য |
| `npx mistrikit list` | সব স্কিল ও এজেন্ট দেখা |
| `npx mistrikit status` | কী ইনস্টল আছে দেখা |
| `npx mistrikit remove` | সরিয়ে ফেলা |
| `npx mistrikit export > prompt.md` | Google AI Studio-তে বসানোর লেখা তৈরি |

সমর্থিত টুল: Claude Code, Codex, Gemini CLI, Antigravity (শুধু স্কিল), Cursor, GitHub Copilot।
বিস্তারিত: [docs/COMPATIBILITY.md](docs/COMPATIBILITY.md)

[GitHub](https://github.com/mahinltd/mistrikit) · [npm](https://www.npmjs.com/package/@mahinltd/mistrikit)

## নিরাপত্তা

- আপনার বদলানো ফাইল মুছে ফেলা হয় না।
- কোনো ডিপেনডেন্সি, টেলিমেট্রি বা ইন্টারনেট অনুরোধ নেই।
- স্কিল হলো মডেলের জন্য নির্দেশনা, নিশ্চয়তা নয়। ফলাফল নিজে যাচাই করুন।

লাইসেন্স: [MIT](LICENSE)
