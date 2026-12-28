import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  CAT_FACTS,
  ERROR_REPLIES,
  GOODBYE_LINES,
  GREETING_MESSAGES,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  MOOD_LABELS,
  MOOD_REPLIES,
  NOTICE_GENERAL,
  NOTICE_RATE,
  OPENING_HOOK_LINES,
  PRODUCTS_CONTEXT_MESSAGE,
  QUICK_CHIPS,
  SCRIPTED_REPLIES,
  SECRETS,
  buildSystemPrompt,
  getSongReply,
  pickSongPair,
} from '../data/chatData';

const ShiroKuroContext = createContext(null);

const BUSINESS_HINTS = [
  'ema-nate',
  'emanate',
  'candle',
  'scent',
  'vanilla',
  'wax',
  'soy',
  'classic',
  'gift',
  'box',
  'packag',
  'order',
  'instagram',
  'price',
  'cost',
  'shipping',
  'delivery',
  'gangtok',
  'care',
  'wick',
  'burn',
  'product',
  'shop',
  'buy',
  'store',
  'founder',
  'story',
  'meaning',
  'contact',
  'email',
  'wholesale',
  'custom',
  'collection',
  'edition',
  'website',
  'site',
  'page',
  'stock',
  'available',
  'where',
  'how much',
];

const COMMON_NON_NAMES = new Set([
  'hi',
  'hello',
  'hey',
  'yo',
  'meow',
  'yes',
  'no',
  'ok',
  'okay',
  'sure',
  'thanks',
  'thank',
  'you',
  'help',
  'order',
  'price',
  'candles',
  'candle',
  'good',
  'bad',
  'fine',
  'nice',
  'cool',
  'wow',
  'lol',
  'haha',
  'what',
  'why',
  'how',
  'who',
  'when',
  'where',
  'test',
  'shipping',
  'delivery',
  'cost',
  'blue',
  'vanilla',
  'gangtok',
  'emanate',
  'ema-nate',
  'scent',
  'wax',
  'soy',
  'gift',
  'classic',
  'stock',
  'buy',
  'shop',
  'website',
  'products',
  'about',
  'care',
  'tips',
  'secret',
  'song',
  'fact',
  'mood',
  'meh',
  'chaos',
]);

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function capitalizeName(name) {
  if (!name) return name;
  return name.charAt(0).toUpperCase() + name.slice(1);
}

function pickLine(lines, lastLine) {
  if (!lines.length) return '';
  if (lines.length === 1) return lines[0];
  let candidate = lines[Math.floor(Math.random() * lines.length)];
  let guard = 0;
  while (candidate === lastLine && guard < 8) {
    candidate = lines[Math.floor(Math.random() * lines.length)];
    guard += 1;
  }
  return candidate;
}

function guessSpeaker(text) {
  const lower = String(text || '').toLowerCase();
  return BUSINESS_HINTS.some((hint) => lower.includes(hint)) ? 'Shiro' : 'Kuro';
}

function parseNameIntroduction(text, isFirstUserTurn) {
  const t = String(text || '').trim();
  if (!t) return null;

  const intro = t.match(
    /^(?:(?:hi|hello|hey)[,!.\s]+)?(?:i'?m|i am|my name is|call me|this is|it'?s)\s+([\p{L}][\p{L}'-]{0,24})(?:[.!]*)$/iu
  );
  if (intro) return { name: capitalizeName(intro[1]), pure: true };

  if (isFirstUserTurn) {
    const single = t.match(/^([\p{L}][\p{L}'-]{1,19})[.!]*$/u);
    if (single && !COMMON_NON_NAMES.has(single[1].toLowerCase())) {
      return { name: capitalizeName(single[1]), pure: true };
    }
  }

  const inline = t.match(/\b(?:i'?m|i am|my name is|call me)\s+([\p{L}][\p{L}'-]{1,24})/iu);
  if (inline && !COMMON_NON_NAMES.has(inline[1].toLowerCase())) {
    return { name: capitalizeName(inline[1]), pure: false };
  }

  return null;
}

function isPlaceholderKey(key) {
  if (!key) return true;
  const lower = key.toLowerCase();
  return (
    lower.includes('your_api_key') ||
    lower.includes('placeholder') ||
    lower.includes('replace_me') ||
    lower === 'xxx' ||
    lower.startsWith('your_') ||
    lower.includes('api_key_here')
  );
}

function parseModelJson(rawText) {
  if (typeof rawText !== 'string' || !rawText.trim()) {
    throw { kind: 'general' };
  }
  let text = rawText.trim();
  text = text.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
  const first = text.indexOf('{');
  const last = text.lastIndexOf('}');
  if (first === -1 || last <= first) throw { kind: 'general' };
  text = text.slice(first, last + 1);

  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw { kind: 'general' };
  }

  if (!data || typeof data !== 'object' || !Array.isArray(data.replies) || !data.replies.length) {
    throw { kind: 'general' };
  }

  const replies = [];
  for (const item of data.replies.slice(0, 2)) {
    if (!item || typeof item !== 'object') throw { kind: 'general' };
    const speaker = item.speaker === 'Shiro' || item.speaker === 'Kuro' ? item.speaker : null;
    const replyText = typeof item.text === 'string' ? item.text.trim() : '';
    if (!speaker || !replyText) throw { kind: 'general' };
    replies.push({ speaker, text: replyText.slice(0, 600) });
  }
  if (!replies.length) throw { kind: 'general' };

  let detectedName = null;
  if (typeof data.detectedName === 'string') {
    const trimmed = data.detectedName.trim().slice(0, 30);
    if (trimmed && /^[\p{L}][\p{L}' -]{0,29}$/u.test(trimmed)) {
      detectedName = capitalizeName(trimmed);
    }
  }

  return { replies, detectedName };
}

const GROQ_REPLY_SCHEMA = {
  type: 'object',
  properties: {
    replies: {
      type: 'array',
      minItems: 1,
      maxItems: 2,
      items: {
        type: 'object',
        properties: {
          speaker: { type: 'string', enum: ['Shiro', 'Kuro'] },
          text: { type: 'string' },
        },
        required: ['speaker', 'text'],
        additionalProperties: false,
      },
    },
    detectedName: { type: ['string', 'null'] },
  },
  required: ['replies', 'detectedName'],
  additionalProperties: false,
};

function buildHistory(messages) {
  return messages
    .filter((message) => message.speaker !== 'system')
    .slice(-14)
    .map((message) => {
      if (message.speaker === 'user') {
        return { role: 'user', content: message.text };
      }
      const label = message.speaker === 'both' ? 'Shiro & Kuro' : message.speaker;
      return { role: 'assistant', content: `${label}: ${message.text}` };
    });
}

async function requestAiReply(history, context) {
  const provider = (import.meta.env.VITE_AI_PROVIDER || 'groq').trim().toLowerCase();
  const apiKey = (import.meta.env.VITE_AI_API_KEY || '').trim();
  const defaultModel = provider === 'gemini' ? 'gemini-2.0-flash' : 'openai/gpt-oss-20b';
  const model = (import.meta.env.VITE_AI_MODEL || defaultModel).trim();

  if (!apiKey || isPlaceholderKey(apiKey)) throw { kind: 'general' };
  if (provider !== 'groq' && provider !== 'gemini') throw { kind: 'general' };

  const systemPrompt = buildSystemPrompt(context);
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 8000);

  try {
    let rawText = '';

    if (provider === 'groq') {
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model,
          messages: [{ role: 'system', content: systemPrompt }, ...history],
          temperature: 0.6,
          max_tokens: 300,
          response_format: {
            type: 'json_schema',
            json_schema: {
              name: 'shiro_kuro_reply',
              strict: true,
              schema: GROQ_REPLY_SCHEMA,
            },
          },
          ...(/gpt-oss|qwen/i.test(model) ? { reasoning_effort: 'low' } : {}),
        }),
        signal: controller.signal,
      });
      const bodyText = await response.text();
      if (!response.ok) {
        const isRate =
          response.status === 429 ||
          /rate.?limit|quota|too many requests/i.test(bodyText || '');
        throw { kind: isRate ? 'rate' : 'general' };
      }
      let data;
      try {
        data = JSON.parse(bodyText);
      } catch {
        throw { kind: 'general' };
      }
      rawText = data?.choices?.[0]?.message?.content;
    } else {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
        model
      )}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const contents = history.map((message) => ({
        role: message.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: message.content }],
      }));
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents,
          generationConfig: {
            maxOutputTokens: 250,
            temperature: 0.7,
            responseMimeType: 'application/json',
          },
        }),
        signal: controller.signal,
      });
      const bodyText = await response.text();
      if (!response.ok) {
        const isRate =
          response.status === 429 ||
          /rate.?limit|quota|too many requests|resource_exhausted/i.test(bodyText || '');
        throw { kind: isRate ? 'rate' : 'general' };
      }
      let data;
      try {
        data = JSON.parse(bodyText);
      } catch {
        throw { kind: 'general' };
      }
      const parts = data?.candidates?.[0]?.content?.parts;
      rawText = Array.isArray(parts) ? parts.map((part) => part?.text || '').join('') : '';
    }

    return parseModelJson(rawText);
  } catch (error) {
    if (error && (error.kind === 'rate' || error.kind === 'general')) throw error;
    throw { kind: 'general' };
  } finally {
    clearTimeout(timeoutId);
  }
}

export function ShiroKuroProvider({ children }) {
  const [messages, setMessages] = useState([]);
  const [visitorName, setVisitorName] = useState(null);
  const [visitorMood, setVisitorMood] = useState(null);
  const [visitedPages, setVisitedPages] = useState([]);
  const [clickedChips, setClickedChips] = useState([]);
  const [pageReacted, setPageReacted] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hasOpenedOnce, setHasOpenedOnce] = useState(false);
  const [bubbleMode, setBubbleMode] = useState('hidden');
  const [bubbleText, setBubbleText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [typingSpeaker, setTypingSpeaker] = useState(null);
  const [moodPromptOpen, setMoodPromptOpen] = useState(false);

  const idRef = useRef(0);
  const messagesRef = useRef([]);
  const visitorNameRef = useRef(null);
  const visitorMoodRef = useRef(null);
  const visitedPagesRef = useRef([]);
  const clickedChipsRef = useRef([]);
  const pageReactedRef = useRef([]);
  const hasOpenedOnceRef = useRef(false);
  const isOpenRef = useRef(false);
  const busyRef = useRef(false);
  const bubbleTimerRef = useRef(null);
  const mountedRef = useRef(true);
  const secretIndexRef = useRef(0);
  const catFactIndexRef = useRef(0);
  const sessionSongPairRef = useRef(null);
  const hookLineRef = useRef(null);
  const hasShownHookRef = useRef(false);
  const lastGoodbyeRef = useRef(null);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (bubbleTimerRef.current) clearTimeout(bubbleTimerRef.current);
    };
  }, []);

  const addMessage = useCallback((speaker, text, extra = {}) => {
    idRef.current += 1;
    const message = {
      id: `sk-msg-${idRef.current}`,
      speaker,
      text,
      timestamp: Date.now(),
      ...extra,
    };
    messagesRef.current = [...messagesRef.current, message];
    setMessages(messagesRef.current);
    return message;
  }, []);

  const saveVisitorName = useCallback((name) => {
    visitorNameRef.current = name;
    setVisitorName(name);
  }, []);

  const showBubble = useCallback((mode, text, duration) => {
    if (bubbleTimerRef.current) clearTimeout(bubbleTimerRef.current);
    setBubbleMode(mode);
    setBubbleText(text);
    bubbleTimerRef.current = setTimeout(() => {
      if (!mountedRef.current) return;
      setBubbleMode('hidden');
      bubbleTimerRef.current = null;
    }, duration);
  }, []);

  const dismissBubble = useCallback(() => {
    if (bubbleTimerRef.current) {
      clearTimeout(bubbleTimerRef.current);
      bubbleTimerRef.current = null;
    }
    setBubbleMode('hidden');
  }, []);

  const showHookBubble = useCallback(() => {
    // One opening line per page visit: never switch or re-show on hover.
    if (isOpenRef.current || hasShownHookRef.current) return;
    if (bubbleMode === 'goodbye') return;
    hasShownHookRef.current = true;
    if (!hookLineRef.current) {
      hookLineRef.current = pickLine(OPENING_HOOK_LINES, null);
    }
    showBubble('hook', hookLineRef.current, 6500);
  }, [showBubble, bubbleMode]);

  const openChat = useCallback(() => {
    if (bubbleTimerRef.current) {
      clearTimeout(bubbleTimerRef.current);
      bubbleTimerRef.current = null;
    }
    setBubbleMode('hidden');
    hasShownHookRef.current = true;
    isOpenRef.current = true;
    setIsOpen(true);
    if (!hasOpenedOnceRef.current) {
      hasOpenedOnceRef.current = true;
      setHasOpenedOnce(true);
      GREETING_MESSAGES.forEach((greeting, index) => {
        addMessage(greeting.speaker, greeting.text, { stagger: index });
      });
    }
  }, [addMessage]);

  const closeChat = useCallback(() => {
    if (!isOpenRef.current) return;
    isOpenRef.current = false;
    setIsOpen(false);
    const line = pickLine(GOODBYE_LINES, lastGoodbyeRef.current);
    lastGoodbyeRef.current = line;
    showBubble('goodbye', line, 5000);
  }, [showBubble]);

  const toggleChat = useCallback(() => {
    if (isOpenRef.current) {
      closeChat();
    } else {
      openChat();
    }
  }, [closeChat, openChat]);

  const trackPage = useCallback(
    (pathname) => {
      if (!pathname) return;
      if (!visitedPagesRef.current.includes(pathname)) {
        visitedPagesRef.current = [...visitedPagesRef.current, pathname];
        setVisitedPages(visitedPagesRef.current);
      }
      if (
        pathname === '/products' &&
        hasOpenedOnceRef.current &&
        !pageReactedRef.current.includes('/products')
      ) {
        pageReactedRef.current = [...pageReactedRef.current, '/products'];
        setPageReacted(pageReactedRef.current);
        addMessage('Shiro', PRODUCTS_CONTEXT_MESSAGE);
      }
    },
    [addMessage]
  );

  const deliverReplies = useCallback(
    async (replies, options = {}) => {
      const { initialStart = null } = options;
      for (let i = 0; i < replies.length; i += 1) {
        const reply = replies[i];
        if (!mountedRef.current) return;
        setIsTyping(true);
        setTypingSpeaker(reply.speaker);
        const minDelay = 470 + Math.floor(Math.random() * 140);
        if (i === 0 && initialStart) {
          const elapsed = performance.now() - initialStart;
          if (elapsed < minDelay) await sleep(minDelay - elapsed);
        } else {
          await sleep(minDelay);
        }
        if (!mountedRef.current) return;
        setIsTyping(false);
        setTypingSpeaker(null);
        addMessage(
          reply.speaker,
          reply.text,
          reply.showInstagramCta ? { showInstagramCta: true } : {}
        );
        if (i < replies.length - 1) await sleep(110);
      }
    },
    [addMessage]
  );

  const sendUserMessage = useCallback(
    async (rawText) => {
      const text = String(rawText || '').trim().slice(0, 300);
      if (!text || busyRef.current) return;
      busyRef.current = true;
      setMoodPromptOpen(false);

      const isFirstUserTurn = !messagesRef.current.some((message) => message.speaker === 'user');
      addMessage('user', text);

      try {
        if (!visitorNameRef.current) {
          const parsed = parseNameIntroduction(text, isFirstUserTurn);
          if (parsed) {
            saveVisitorName(parsed.name);
            if (parsed.pure) {
              await deliverReplies([
                {
                  speaker: 'Shiro',
                  text: `${parsed.name} — good to finally have a name for you. Make yourself at home; we're both right here.`,
                },
              ]);
              return;
            }
          }
        }

        const history = buildHistory(messagesRef.current);
        const start = performance.now();
        setIsTyping(true);
        setTypingSpeaker(guessSpeaker(text));

        try {
          const result = await requestAiReply(history, {
            visitorName: visitorNameRef.current,
            visitorMood: visitorMoodRef.current,
            visitedPages: visitedPagesRef.current,
          });
          if (result.detectedName && !visitorNameRef.current) {
            saveVisitorName(result.detectedName);
          }
          await deliverReplies(result.replies, { initialStart: start });
        } catch (error) {
          const kind = error && error.kind === 'rate' ? 'rate' : 'general';
          if (!mountedRef.current) return;
          setIsTyping(false);
          setTypingSpeaker(null);
          addMessage('system', kind === 'rate' ? NOTICE_RATE : NOTICE_GENERAL);
          const fallback = ERROR_REPLIES[kind];
          await deliverReplies([
            { speaker: 'Shiro', text: fallback.Shiro },
            { speaker: 'Kuro', text: fallback.Kuro, showInstagramCta: true },
          ]);
        }
      } finally {
        busyRef.current = false;
        if (mountedRef.current) {
          setIsTyping(false);
          setTypingSpeaker(null);
        }
      }
    },
    [addMessage, deliverReplies, saveVisitorName]
  );

  const handleChip = useCallback(
    async (chipId) => {
      if (busyRef.current) return;
      const chip = QUICK_CHIPS.find((item) => item.id === chipId);
      if (!chip) return;
      busyRef.current = true;
      setMoodPromptOpen(false);

      if (!clickedChipsRef.current.includes(chipId)) {
        clickedChipsRef.current = [...clickedChipsRef.current, chipId];
        setClickedChips(clickedChipsRef.current);
      }
      addMessage('user', chip.label);

      try {
        if (chipId === 'about') {
          await deliverReplies([{ speaker: 'Shiro', text: SCRIPTED_REPLIES.about }]);
        } else if (chipId === 'care') {
          await deliverReplies([{ speaker: 'Shiro', text: SCRIPTED_REPLIES.care }]);
        } else if (chipId === 'order') {
          await deliverReplies([
            { speaker: 'Shiro', text: SCRIPTED_REPLIES.order, showInstagramCta: true },
          ]);
        } else if (chipId === 'rate') {
          await deliverReplies([{ speaker: 'Kuro', text: SCRIPTED_REPLIES.ratePrompt }]);
          if (mountedRef.current) setMoodPromptOpen(true);
        } else if (chipId === 'secret') {
          const secret = SECRETS[secretIndexRef.current % SECRETS.length];
          secretIndexRef.current += 1;
          await deliverReplies([{ speaker: 'Kuro', text: secret }]);
        } else if (chipId === 'catfact') {
          const item = CAT_FACTS[catFactIndexRef.current % CAT_FACTS.length];
          catFactIndexRef.current += 1;
          await deliverReplies([{ speaker: 'Kuro', text: `${item.fact} ${item.comment}` }]);
        } else if (chipId === 'song') {
          const mood = visitorMoodRef.current;
          if (sessionSongPairRef.current === null) {
            sessionSongPairRef.current = pickSongPair(mood);
          }
          const text = getSongReply(mood, sessionSongPairRef.current);
          await deliverReplies([{ speaker: 'Kuro', text }]);
        }
      } finally {
        busyRef.current = false;
        if (mountedRef.current) {
          setIsTyping(false);
          setTypingSpeaker(null);
        }
      }
    },
    [addMessage, deliverReplies]
  );

  const selectMood = useCallback(
    async (mood) => {
      if (busyRef.current || !MOOD_REPLIES[mood]) return;
      busyRef.current = true;
      setMoodPromptOpen(false);
      visitorMoodRef.current = mood;
      setVisitorMood(mood);
      addMessage('user', MOOD_LABELS[mood]);
      try {
        await deliverReplies([{ speaker: 'Kuro', text: MOOD_REPLIES[mood] }]);
      } finally {
        busyRef.current = false;
        if (mountedRef.current) {
          setIsTyping(false);
          setTypingSpeaker(null);
        }
      }
    },
    [addMessage, deliverReplies]
  );

  const value = useMemo(
    () => ({
      messages,
      visitorName,
      visitorMood,
      visitedPages,
      clickedChips,
      pageReacted,
      isOpen,
      hasOpenedOnce,
      bubbleMode,
      bubbleText,
      isTyping,
      typingSpeaker,
      moodPromptOpen,
      instagramUrl: INSTAGRAM_URL,
      instagramHandle: INSTAGRAM_HANDLE,
      openChat,
      closeChat,
      toggleChat,
      dismissBubble,
      showHookBubble,
      sendUserMessage,
      handleChip,
      selectMood,
      trackPage,
    }),
    [
      messages,
      visitorName,
      visitorMood,
      visitedPages,
      clickedChips,
      pageReacted,
      isOpen,
      hasOpenedOnce,
      bubbleMode,
      bubbleText,
      isTyping,
      typingSpeaker,
      moodPromptOpen,
      openChat,
      closeChat,
      toggleChat,
      dismissBubble,
      showHookBubble,
      sendUserMessage,
      handleChip,
      selectMood,
      trackPage,
    ]
  );

  return <ShiroKuroContext.Provider value={value}>{children}</ShiroKuroContext.Provider>;
}

export function useShiroKuro() {
  const context = useContext(ShiroKuroContext);
  if (!context) {
    throw new Error('useShiroKuro must be used within a ShiroKuroProvider');
  }
  return context;
}
