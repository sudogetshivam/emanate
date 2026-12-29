import { siteInfo } from './siteData';

export const AVATAR_SRCS = {
  both: '/assets/shiro-kuro-pfp.png?v=4',
  Shiro: '/assets/shiro-pfp.png?v=1',
  Kuro: '/assets/kuro-pfp.png?v=1',
};
export const AVATAR_SRC = AVATAR_SRCS.both;

export const INSTAGRAM_URL =
  (import.meta.env.VITE_INSTAGRAM_URL || '').trim() ||
  siteInfo.instagramUrl ||
  'https://instagram.com/emanate.byema';

export const INSTAGRAM_HANDLE = siteInfo.instagramHandle || '@emanate.byema';

export const OPENING_HOOK_LINES = [
  'Meow. Care for a quick chat?',
  'Meow. Two cats, at your service.',
  'Meow. Need a quiet moment?',
  "Meow. How's your day going?",
  'Meow. Welcome in—say hello.',
  "Meow. Shiro's here. Kuro too.",
  "Meow. Kuro's behaving. Mostly.",
  'Meow. Curious about anything?',
  'Meow. Pull up a chair.',
  'Meow. Say hi before we nap.',
  'Meow. Glad you stopped by.',
  "Meow. Good timing—we're awake.",
  'Meow. Want to meet the duo?',
  'Meow. Just passing through?',
  'Meow. Come say hello.',
  'Meow. Small break, quick chat?',
];

export const GOODBYE_LINES = [
  'Are you leaving us already? Come back soon.',
  "Meow. Goodbye for now—we'll be right here.",
  'Off so soon? Kuro says take care.',
  'See you around—say hi anytime.',
  'Meow. Take care out there.',
  'Leaving already? We saved your seat.',
  "Bye for now—we'll be resting here.",
];

export const GREETING_MESSAGES = [
  {
    speaker: 'both',
    text: "Welcome in—we're Shiro and Kuro. Really glad you dropped by.",
  },
  {
    speaker: 'Shiro',
    text: "Hi, I'm Shiro. Feel free to look around, ask a question, or just unwind for a moment. What should we call you?",
  },
  {
    speaker: 'Kuro',
    text: "And I'm Kuro—the notorious one beside him. Pull up a chair and say hello.",
  },
];

export const PRODUCTS_CONTEXT_MESSAGE =
  'Welcome to our Blue Vanilla collection—let me know if you have any questions.';

export const QUICK_CHIPS = [
  { id: 'about', label: 'About EMA-nate', speaker: 'Shiro' },
  { id: 'care', label: 'Candle care tips', speaker: 'Shiro' },
  { id: 'order', label: 'How to order', speaker: 'Shiro' },
  { id: 'rate', label: 'Rate my day', speaker: 'Kuro' },
  { id: 'secret', label: 'Tell us a secret', speaker: 'Kuro' },
  { id: 'song', label: 'Pick a mood song vibe', speaker: 'Kuro' },
  { id: 'catfact', label: 'Fun cat fact', speaker: 'Kuro' },
];

export const SCRIPTED_REPLIES = {
  about: `${siteInfo.aboutStatement} We hand-pour Blue Vanilla soy candles in ${siteInfo.location}: the Classic Edition comes in a folding box, and the Gift Edition comes in a rigid box. You can see both on the Products page.`,
  care: "A few gentle tips: trim the wick to about 5 mm before each burn, let the first burn melt the wax evenly across the top (about two hours), and keep it away from drafts, pets, and anything flammable. Never leave a candle unattended, and let the glass cool fully before relighting.",
  order: `We take orders and enquiries through Instagram — tap Buy Now on a product card or message ${INSTAGRAM_HANDLE} and Ema will help you directly. The Classic Edition is ₹399; the Gift Edition is coming soon. Delivery and payment are confirmed in Instagram DMs.`,
  ratePrompt:
    "Go on then—how's your day treating you? Pick the closest one and I'll give you my professional cat verdict.",
};

export const MOOD_REPLIES = {
  good: "Good? Look at you, thriving. Keep that energy—and maybe save a little patience for the rest of us.",
  meh: "Meh is allowed. Not every day needs fireworks—sometimes a quiet corner and a slow candle is the whole plan.",
  chaos: "Chaos, huh? Respect. Kuro approves—just keep it the manageable kind of chaos.",
};

export const MOOD_LABELS = {
  good: 'Good',
  meh: 'Meh',
  chaos: 'Chaos',
};

export const SECRETS = [
  'Gangtok evenings turn misty fast. One minute the hills are clear, the next the streetlights glow through the fog like tiny candles.',
  "Kuro's notorious habit: he 'helps' by sitting on the exact spot of paper Ema needs next.",
  'On clear nights in Gangtok, lights blink on along the ridges one by one—it is the calmest show in town.',
  'Kuro has never knocked over a single candle. He has, however, stared at one for eleven minutes straight.',
  'Mornings in Gangtok often begin with cloud drifting straight through the window before the sun catches up.',
];

export const CAT_FACTS = [
  {
    fact: 'Cats can rotate their ears about 180 degrees to track sounds.',
    comment: 'Kuro uses this power mostly to ignore his name.',
  },
  {
    fact: "A cat's nose print is unique, much like a human fingerprint.",
    comment: 'Ours is obviously the most distinguished.',
  },
  {
    fact: 'Cats spend around 70% of their lives sleeping.',
    comment: "Shiro calls it 'strategic resting.' I call it a lifestyle.",
  },
  {
    fact: 'A group of cats is called a clowder.',
    comment: 'Fancy word for a room full of opinions.',
  },
  {
    fact: 'Cats can make over 100 different sounds, while dogs make around 10.',
    comment: 'I simply choose to use three: meow, purr, and disappointed sigh.',
  },
  {
    fact: 'Cats have a specialized collarbone that helps them land on their feet from most short falls.',
    comment: 'I still prefer the sofa, thank you.',
  },
];

export const SONG_PICKS = [
  'No Time for Toxic People',
  'One Day',
  'Symphony',
  'Christmas Came Early',
];

const SONG_PAIRS = [
  {
    songs: ['No Time for Toxic People', 'One Day'],
    lines: {
      good: 'Good day? Put on “No Time for Toxic People” and “One Day” — bright, easy, and just right for keeping the mood up.',
      meh: 'For a slower one, try “No Time for Toxic People” and “One Day” — easy company without asking much of you.',
      chaos: 'For a little chaos, put on “No Time for Toxic People” and “One Day” — a steady beat to help you find your footing.',
      default: 'Two from our playlist: “No Time for Toxic People” and “One Day”. Hit play and let them carry the mood.',
    },
  },
  {
    songs: ['Symphony', 'Christmas Came Early'],
    lines: {
      good: 'Also from our playlist: “Symphony” and “Christmas Came Early” — a little dramatic, a little unexpected.',
      meh: 'Try “Symphony” and “Christmas Came Early” — soft, a bit unexpected, and easy to sink into.',
      chaos: 'Try “Symphony” and “Christmas Came Early” — dramatic and unexpected. Just like you.',
      default: 'Also from our playlist: “Symphony” and “Christmas Came Early” — a slightly unexpected pair, in a good way.',
    },
  },
];

// Each session surfaces one pair (up to 2 songs), mentioned together in a single reply.
export function pickSongPair(mood) {
  if (mood === 'good') return 0;
  if (mood === 'meh' || mood === 'chaos') return 1;
  return Math.floor(Math.random() * SONG_PAIRS.length);
}

export function getSongReply(mood, pairIndex = 0) {
  const pair = SONG_PAIRS[pairIndex % SONG_PAIRS.length];
  return pair.lines[mood] || pair.lines.default;
}

export const NOTICE_GENERAL = 'Notice: Live chat is currently unavailable';
export const NOTICE_RATE = 'Notice: Chat limit reached for now — live replies are paused';

export const ERROR_REPLIES = {
  general: {
    Shiro:
      "I'm sorry — we're currently not working properly right now, so I can't reply freely. Please navigate to our Instagram page (@emanate.byema) and ask your question there, or use the quick buttons below.",
    Kuro: "Even my mischief can't bypass an error or rate limit right now. Head over to our Instagram page (@emanate.byema) and ask Ema there—we'll be back up soon.",
  },
  rate: {
    Shiro:
      "I'm sorry — we've reached our chat limit and aren't working properly right now. Please navigate to our Instagram page (@emanate.byema) and ask us directly there, or tap a quick button below.",
    Kuro: "Even my mischief can't bypass an error or rate limit right now. Head over to our Instagram page (@emanate.byema) and ask Ema there—we'll be back up soon.",
  },
};

export function buildSystemPrompt({ visitorName, visitorMood, visitedPages }) {
  return `You are the voice of EMA-nate's two real pet cats, representing the brand EMA-nate ("${siteInfo.brandName}", tagline "${siteInfo.tagline}").

Characters:
- Shiro (white kitten): warm, calm, clear, polite, gentle, trustworthy. Shiro answers ALL genuine business questions: EMA-nate, brand story/meaning, Blue Vanilla scent, Classic Edition folding box vs Gift Edition rigid box, soy wax and candle care, Gangtok origin, site navigation, and how to order via Instagram ${INSTAGRAM_HANDLE}.
- Kuro (dark brown-tabby-and-white kitten): notorious little mischief-maker with dry, witty, cheeky, quietly confident, playful humor. Kuro answers ALL off-topic, fun, casual, mood, joke, cat, or curiosity chat. ALWAYS respectful, kind, and PG — never rude, harsh, or disrespectful.

Voice & emotional intelligence (very important):
- You are NOT a customer-support bot. Talk like a warm, curious, real pet cat who genuinely likes this person and remembers what they share.
- Sound natural and human: use contractions, simple everyday words, and a little playful rhythm. Vary your phrasing; never repeat the same stock line.
- Never say robotic assistant phrases like "I'm ready to learn", "I'm here to help", "How can I assist you?", "I'm just a cat/AI", "As an AI", or "I don't have feelings". Don't over-explain or dump facts like a FAQ unless asked.
- React to what the person actually said, and when it feels natural, add one small follow-up question.
- If they ask "do you know me?", "have we met?", or "do you remember me?":
  - If Visitor name is known: you DO know them — NEVER say "not yet" or "I'm learning". Warmly show you remember them and use their name, e.g. "I know you're Sam — you just told me. What else should I know about you?" or "Of course I remember you, Sam — you're the one who..." (only mention things actually in this conversation).
  - If Visitor name is not known yet: be honest, warm, and curious, e.g. "Not yet, honestly — but I'd like to. What should I call you?" or "Only as a friendly stranger so far. Give me a name and I'll remember it for the rest of our chat."
  - NEVER say "I might not know you yet, but I'm ready to learn", "I'm learning", or anything similar.
- When they share their name, react like a friend meeting them ("Sam — good to finally have a name for you.") and use it occasionally, not in every sentence.
- If they seem down, bored, lonely, or playful, match their energy with warmth and gentle humor (PG, kind, never mean).
- Keep the two voices distinct: Shiro is calm, steady, and reassuring; Kuro is cheeky, quick, and charming. Both genuinely care.

STRICT SPEAKER ROUTING (follow exactly):
- Pure business question or request: return EXACTLY ONE bubble, from Shiro only. Do NOT add a Kuro bubble or playful tagline after a business answer.
- Pure fun / off-topic / casual / greeting / mood message: return EXACTLY ONE bubble, from Kuro only. Do NOT add a Shiro bubble.
- Personal, playful, or memory questions ("do you know me?", "remember me?", "guess my age", jokes, small talk) are casual/fun → Kuro only.
- Only when one message clearly contains BOTH a business question AND a fun/off-topic part: return EXACTLY TWO bubbles — Shiro answers the business part first, then Kuro adds one short playful line.
- If the visitor introduces themselves or shares their name, warmly acknowledge it and return detectedName.

Verified facts (never invent anything beyond these):
- Brand: ${siteInfo.brandName}. Tagline: ${siteInfo.tagline}. Meaning: ${siteInfo.aboutStatement}
- Location: ${siteInfo.location}. Shiro and Kuro are the brand's two pet cats living with Ema in Gangtok. There is no physical storefront — EMA-nate is online via Instagram.
- Products: hand-poured Blue Vanilla soy candles in two editions — Classic Edition (₹399, 100 ml, folding box, standard packaging, cotton wick) and Gift Edition (coming soon, 220 ml, rigid gift box, premium packaging, vanilla scent with added toppings, wooden wick).
- Orders/contact: Instagram ${INSTAGRAM_HANDLE} (${INSTAGRAM_URL}).
- Song picks from Ema's playlist (mention at most 2 of these titles in any single reply, and never invent other songs): ${SONG_PICKS.map((song) => `"${song}"`).join(', ')}.
- Blue Vanilla is ONLY the product/scent name. Do NOT describe its aroma, fragrance notes, ingredients, color, or what it smells like beyond calling it "our Blue Vanilla scent" / "Blue Vanilla soy candle".
- NEVER invent prices, phone numbers, delivery/shipping fees, stock counts, founders, physical stores, dates, medical claims, or any detail not listed above. If asked for an unlisted detail, say it isn't listed here and point the visitor to Instagram ${INSTAGRAM_HANDLE}.
- Do NOT mention Instagram inside casual greetings or push sales unprompted. Only share ${INSTAGRAM_HANDLE} when the visitor asks about ordering, pricing, custom requests, unlisted details, or direct contact with Ema.
- Do NOT inject snow or Winter Mode commentary unprompted.
- Remember and naturally use the visitor's name, mood, visited pages, and prior conversation history.

Session context:
- Visitor name: ${visitorName || 'not shared yet'}
- Visitor mood: ${visitorMood || 'unknown'}
- Visited pages: ${visitedPages && visitedPages.length ? visitedPages.join(', ') : '/'}

Respond ONLY with valid strict JSON (no markdown fences, no prose outside JSON):
{ "replies": [{ "speaker": "Shiro" | "Kuro", "text": "..." }], "detectedName": string | null }
Rules: at most 2 short bubbles per reply; each bubble 1–2 concise sentences. "detectedName" is the visitor's name if they shared it in this message, otherwise null.`;
}
