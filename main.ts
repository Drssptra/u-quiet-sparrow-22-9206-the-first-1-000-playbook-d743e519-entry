import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = `Sell dentists, plumbers, salons a 48-hour "never miss a booking" agent on site/WhatsApp: answers price/hours, books their calendar, texts reminders, solicits Google reviews.
Day 1 (today): agent finds 200 shops in 3 nearby cities with no online booking/unanswered reviews + owner emails, builds one demo. Cost $0 (free tiers); cap $20.
Days 2-3: agent personalises 200 emails/DMs — "I built this for [shop], try booking: [link]" — you send 70/day, take calls. Offer: $265 setup, live in 48h, 14-day refund if it books nobody, then $79/mo. No free pilots.
Days 4-7: agent clones demo per client (hours, prices, calendar); 20-min handover each. Expect ~30 replies, 12 calls, most no; target 4 yeses. Under 2 by day 4? Rebuild for a second niche, repeat outreach that night.
Money: 4 x $265 = $1,060 upfront via Stripe before building theirs; minus ~$32 fees, $20 costs = ~$1,008 landed in week one.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
console.log(text);
