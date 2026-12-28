import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useShiroKuro } from '../context/ShiroKuroContext';
import ShiroKuroAvatar from './ShiroKuroAvatar';
import { INSTAGRAM_HANDLE, MOOD_LABELS, QUICK_CHIPS } from '../data/chatData';

function SendIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M4 12L20 4L14 20L11.5 13.5L4 12Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CloseIcon({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M6 6L18 18M18 6L6 18"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function escapeRegExp(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function LinkifiedText({ text, instagramUrl, handle }) {
  const value = String(text || '');
  const tokens = [instagramUrl, instagramUrl.replace(/^https?:\/\//i, ''), handle]
    .filter(Boolean)
    .sort((a, b) => b.length - a.length);
  if (!tokens.length) return value;

  const pattern = new RegExp(`(${tokens.map(escapeRegExp).join('|')})`, 'gi');
  const lookup = new Set(tokens.map((token) => token.toLowerCase()));
  const parts = value.split(pattern);

  return parts.map((part, index) => {
    if (!part) return null;
    if (lookup.has(part.toLowerCase())) {
      return (
        <a
          key={`${part}-${index}`}
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="sk-inline-link"
        >
          {part}
        </a>
      );
    }
    return <span key={index}>{part}</span>;
  });
}

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(max-width: 767px)').matches;
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 767px)');
    const handleChange = (event) => setIsMobile(event.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return isMobile;
}

export default function ShiroKuroChat() {
  const { pathname } = useLocation();
  const {
    messages,
    clickedChips,
    isOpen,
    hasOpenedOnce,
    bubbleMode,
    bubbleText,
    isTyping,
    typingSpeaker,
    moodPromptOpen,
    instagramUrl,
    openChat,
    closeChat,
    toggleChat,
    dismissBubble,
    showHookBubble,
    sendUserMessage,
    handleChip,
    selectMood,
    trackPage,
  } = useShiroKuro();

  const [input, setInput] = useState('');
  const [launcherReady, setLauncherReady] = useState(false);
  const [mobileViewport, setMobileViewport] = useState({
    keyboardOpen: false,
    height: 0,
    top: 0,
  });
  const isMobile = useIsMobile();

  const launcherRef = useRef(null);
  const panelRef = useRef(null);
  const inputRef = useRef(null);
  const threadRef = useRef(null);
  const wasOpenRef = useRef(false);
  const didInitialHookRef = useRef(false);
  const keyboardBaselineRef = useRef(0);

  // Track internal route visits without reloading the tab (chat memory stays intact)
  useEffect(() => {
    trackPage(pathname);
  }, [pathname, trackPage]);

  // Delay launcher arrival so the hero unboxing stays clean
  useEffect(() => {
    let revealed = false;
    const reveal = () => {
      if (revealed) return;
      revealed = true;
      setLauncherReady(true);
    };
    const timer = window.setTimeout(reveal, 2700);
    const handleScroll = () => {
      if (window.scrollY > 60) reveal();
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // One soft opening hook after the launcher arrives
  useEffect(() => {
    if (!launcherReady || hasOpenedOnce || bubbleMode !== 'hidden' || didInitialHookRef.current) {
      return undefined;
    }
    didInitialHookRef.current = true;
    const timer = window.setTimeout(() => {
      showHookBubble();
    }, 450);
    return () => window.clearTimeout(timer);
  }, [launcherReady, hasOpenedOnce, bubbleMode, showHookBubble]);

  // Lock background scrolling while the mobile bottom sheet is open
  useEffect(() => {
    if (!isOpen || !isMobile) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, isMobile]);

  // Keep the mobile sheet anchored above the soft keyboard.
  // visualViewport handles browsers that overlay the keyboard (iOS Safari, Chrome default);
  // interactive-widget=resizes-content handles browsers that resize the layout viewport.
  useEffect(() => {
    if (!isOpen || !isMobile) {
      keyboardBaselineRef.current = 0;
      setMobileViewport((prev) =>
        prev.keyboardOpen || prev.height !== 0 || prev.top !== 0
          ? { keyboardOpen: false, height: 0, top: 0 }
          : prev
      );
      return undefined;
    }

    const input = inputRef.current;
    const viewport = window.visualViewport;
    let frame = 0;
    let lastWidth = window.innerWidth;

    const updateViewport = () => {
      frame = 0;
      const currentViewport = window.visualViewport;
      const height = currentViewport ? currentViewport.height : window.innerHeight;
      const top = currentViewport ? currentViewport.offsetTop : 0;
      const width = window.innerWidth;
      const widthChanged = Math.abs(width - lastWidth) > 8;
      lastWidth = width;

      const inputFocused = document.activeElement === inputRef.current;

      if (!inputFocused) {
        keyboardBaselineRef.current = height;
        setMobileViewport((prev) =>
          prev.keyboardOpen || prev.height !== 0 || prev.top !== 0
            ? { keyboardOpen: false, height: 0, top: 0 }
            : prev
        );
        return;
      }

      if (widthChanged || keyboardBaselineRef.current === 0) {
        keyboardBaselineRef.current = height;
      } else if (height > keyboardBaselineRef.current) {
        keyboardBaselineRef.current = height;
      }

      const keyboardOpen = keyboardBaselineRef.current - height > 100;
      if (!keyboardOpen) {
        setMobileViewport((prev) =>
          prev.keyboardOpen || prev.height !== 0 || prev.top !== 0
            ? { keyboardOpen: false, height: 0, top: 0 }
            : prev
        );
        return;
      }

      const next = {
        keyboardOpen: true,
        height: Math.round(height),
        top: Math.round(top),
      };
      setMobileViewport((prev) =>
        prev.keyboardOpen === next.keyboardOpen &&
        prev.height === next.height &&
        prev.top === next.top
          ? prev
          : next
      );
    };

    const scheduleUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(updateViewport);
    };

    scheduleUpdate();

    input?.addEventListener('focus', scheduleUpdate);
    input?.addEventListener('blur', scheduleUpdate);
    window.addEventListener('resize', scheduleUpdate);
    window.addEventListener('orientationchange', scheduleUpdate);
    viewport?.addEventListener('resize', scheduleUpdate);
    viewport?.addEventListener('scroll', scheduleUpdate);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      input?.removeEventListener('focus', scheduleUpdate);
      input?.removeEventListener('blur', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      window.removeEventListener('orientationchange', scheduleUpdate);
      viewport?.removeEventListener('resize', scheduleUpdate);
      viewport?.removeEventListener('scroll', scheduleUpdate);
    };
  }, [isOpen, isMobile]);

  // Clicking/tapping anywhere outside the panel closes the chat and shows the goodbye bubble
  useEffect(() => {
    if (!isOpen) return undefined;
    const handlePointerDown = (event) => {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (panelRef.current?.contains(target)) return;
      if (launcherRef.current?.contains(target)) return;
      closeChat();
    };
    document.addEventListener('pointerdown', handlePointerDown, true);
    return () => document.removeEventListener('pointerdown', handlePointerDown, true);
  }, [isOpen, closeChat]);

  // Escape closes the chat and triggers the goodbye bubble
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeChat();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, closeChat]);

  // Move focus into the chat on desktop open and return it to the launcher on close.
  // On mobile we let the user tap the input themselves so the keyboard doesn't cover the sheet on open.
  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      if (isMobile) return undefined;
      const timer = window.setTimeout(() => {
        inputRef.current?.focus({ preventScroll: true });
      }, 320);
      return () => window.clearTimeout(timer);
    }
    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      inputRef.current?.blur();
      launcherRef.current?.focus({ preventScroll: true });
    }
    return undefined;
  }, [isOpen, isMobile]);

  // Smooth auto-scroll inside the message thread only
  useEffect(() => {
    if (!isOpen) return;
    const node = threadRef.current;
    if (!node) return;
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    node.scrollTo({
      top: node.scrollHeight,
      behavior: reduced ? 'auto' : 'smooth',
    });
  }, [messages, isTyping, isOpen]);

  // Keep the newest message in view as the mobile keyboard opens or resizes the sheet
  useEffect(() => {
    if (!isOpen || !isMobile || !mobileViewport.keyboardOpen) return undefined;
    const frame = window.requestAnimationFrame(() => {
      const node = threadRef.current;
      if (!node) return;
      node.scrollTop = node.scrollHeight;
    });
    return () => window.cancelAnimationFrame(frame);
  }, [isOpen, isMobile, mobileViewport.keyboardOpen, mobileViewport.height]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const text = input.trim();
    if (!text || isTyping) return;
    setInput('');
    sendUserMessage(text);
  };

  const handleLauncherEnter = () => {
    if (!isOpen && bubbleMode !== 'goodbye') {
      showHookBubble();
    }
  };

  const bubbleVisible = bubbleMode !== 'hidden';
  const keyboardOpen = isMobile && isOpen && mobileViewport.keyboardOpen;
  const panelStyle = keyboardOpen
    ? {
        '--sk-vv-height': `${mobileViewport.height}px`,
        '--sk-vv-top': `${mobileViewport.top}px`,
      }
    : undefined;

  return (
    <>
      <div
        className={`sk-backdrop ${isOpen && isMobile ? 'sk-show' : ''}`}
        onClick={closeChat}
        aria-hidden="true"
      />

      <div
        id="shiro-kuro-panel"
        ref={panelRef}
        role="dialog"
        aria-modal={isMobile ? 'true' : undefined}
        aria-label="Chat with Shiro and Kuro"
        aria-hidden={!isOpen}
        inert={!isOpen}
        className={`sk-panel ${isOpen ? 'sk-open' : ''} ${
          keyboardOpen ? 'sk-keyboard-open' : ''
        }`}
        style={panelStyle}
      >
        <div className="sk-drag-handle" aria-hidden="true">
          <span />
        </div>

        <div className="sk-header">
          <div className="sk-header-id">
            <ShiroKuroAvatar speaker="both" size={38} />
            <div className="sk-header-text">
              <h2 className="sk-title">Shiro &amp; Kuro</h2>
              <p className="sk-subtitle">
                <span className="sk-status-dot" aria-hidden="true" />
                Always here · Mostly awake
              </p>
            </div>
          </div>
          <button
            type="button"
            className="sk-close"
            onClick={closeChat}
            aria-label="Close chat"
          >
            <CloseIcon />
          </button>
        </div>

        <div
          ref={threadRef}
          className="sk-thread"
          role="log"
          aria-live="polite"
          aria-label="Chat messages"
        >
          {messages.map((message) => {
            const animationDelay = message.stagger
              ? `${message.stagger * 140}ms`
              : undefined;

            if (message.speaker === 'system') {
              return (
                <div
                  key={message.id}
                  className="sk-msg sk-system-row"
                  style={{ animationDelay }}
                >
                  <div className="sk-notice" role="status">
                    <p>{message.text}</p>
                    {message.text.startsWith('Notice:') ? (
                      <p className="sk-notice-hint">
                        Quick buttons below still work normally.
                      </p>
                    ) : null}
                  </div>
                </div>
              );
            }

            if (message.speaker === 'user') {
              return (
                <div
                  key={message.id}
                  className="sk-msg sk-row-user"
                  style={{ animationDelay }}
                >
                  <div className="sk-user">{message.text}</div>
                </div>
              );
            }

            const label = message.speaker === 'both' ? 'Shiro & Kuro' : message.speaker;
            const bubbleClass =
              message.speaker === 'Kuro' ? 'sk-kuro' : 'sk-shiro';

            return (
              <div
                key={message.id}
                className="sk-msg sk-row-bot"
                style={{ animationDelay }}
              >
                <ShiroKuroAvatar speaker={message.speaker} size={30} />
                <div className="sk-bot-body">
                  <span className="sk-speaker-label">{label}</span>
                  <div className={`sk-bubble-bot ${bubbleClass}`}>
                    <LinkifiedText
                      text={message.text}
                      instagramUrl={instagramUrl}
                      handle={INSTAGRAM_HANDLE}
                    />
                  </div>
                  {message.showInstagramCta ? (
                    <a
                      href={instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sk-ig-cta"
                    >
                      Visit Instagram ({INSTAGRAM_HANDLE})
                      <span aria-hidden="true">→</span>
                    </a>
                  ) : null}
                </div>
              </div>
            );
          })}

          {isTyping && typingSpeaker ? (
            <div className="sk-msg sk-row-bot sk-typing">
              <ShiroKuroAvatar speaker={typingSpeaker} size={24} />
              <div className="sk-bot-body">
                <span className="sk-speaker-label">{typingSpeaker} is typing...</span>
                <div
                  className={`sk-bubble-bot sk-typing-bubble ${
                    typingSpeaker === 'Kuro' ? 'sk-kuro' : 'sk-shiro'
                  }`}
                >
                  <span className="sk-typing-dot" style={{ animationDelay: '0ms' }} />
                  <span className="sk-typing-dot" style={{ animationDelay: '160ms' }} />
                  <span className="sk-typing-dot" style={{ animationDelay: '320ms' }} />
                </div>
              </div>
            </div>
          ) : null}
        </div>

        <div className="sk-input-area">
          {moodPromptOpen ? (
            <div className="sk-mood-row" role="group" aria-label="How is your day?">
              {Object.entries(MOOD_LABELS).map(([mood, label]) => (
                <button
                  key={mood}
                  type="button"
                  className="sk-mood-btn"
                  onClick={() => selectMood(mood)}
                  disabled={isTyping}
                >
                  {label}
                </button>
              ))}
            </div>
          ) : null}

          <div
            className="sk-chips sk-no-scrollbar"
            role="group"
            aria-label="Quick replies"
          >
            {QUICK_CHIPS.map((chip) => (
              <button
                key={chip.id}
                type="button"
                className={`sk-chip ${
                  clickedChips.includes(chip.id) ? 'sk-chip-used' : ''
                }`}
                onClick={() => handleChip(chip.id)}
                disabled={isTyping}
              >
                {chip.label}
              </button>
            ))}
          </div>

          <form className="sk-form" onSubmit={handleSubmit}>
            <input
              ref={inputRef}
              type="text"
              className="sk-input"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask Shiro or chat with Kuro..."
              maxLength={300}
              enterKeyHint="send"
              autoComplete="off"
              aria-label="Ask Shiro or chat with Kuro"
            />
            <button
              type="submit"
              className="sk-send"
              disabled={!input.trim() || isTyping}
              aria-label="Send message"
            >
              <SendIcon />
            </button>
          </form>
        </div>
      </div>

      <button
        ref={launcherRef}
        type="button"
        className={`sk-launcher ${launcherReady ? 'sk-launcher-ready' : ''}`}
        onClick={toggleChat}
        onMouseEnter={handleLauncherEnter}
        aria-label={
          isOpen ? 'Close chat with Shiro and Kuro' : 'Open chat with Shiro and Kuro'
        }
        aria-expanded={isOpen}
        aria-controls="shiro-kuro-panel"
      >
        <span className="sk-launcher-photo">
          <ShiroKuroAvatar speaker="both" size={56} />
        </span>
        <span className="sk-launcher-dot" aria-hidden="true" />
      </button>

      <div
        className={`sk-bubble-wrap ${bubbleVisible ? 'sk-show' : ''}`}
        aria-live="polite"
        aria-hidden={!bubbleVisible}
      >
        <button
          type="button"
          className="sk-bubble"
          onClick={openChat}
          tabIndex={bubbleVisible ? 0 : -1}
        >
          {bubbleText}
        </button>
        <button
          type="button"
          className="sk-bubble-dismiss"
          onClick={dismissBubble}
          aria-label="Dismiss message"
          tabIndex={bubbleVisible ? 0 : -1}
        >
          <CloseIcon size={13} />
        </button>
      </div>
    </>
  );
}
