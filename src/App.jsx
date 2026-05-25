import React, { useState, useEffect, useRef } from "react";
import EmojiPicker from "emoji-picker-react";

const THEME_PRESETS = [
  { id: "kakao", name: "Kakao Yellow", primary: "#FEE500", secondary: "#3C1E1E", background: "#FFFDF5", bubbleMe: "#FEE500", bubbleOther: "#FFFFFF", header: "#3C1E1E" },
  { id: "dark", name: "Dark", primary: "#1F2933", secondary: "#E5E7EB", background: "#111827", bubbleMe: "#374151", bubbleOther: "#1F2933", header: "#000000" },
  { id: "pastel", name: "Pastel", primary: "#FFB6C1", secondary: "#4B5563", background: "#FFF7F9", bubbleMe: "#FFE4E1", bubbleOther: "#FFFFFF", header: "#F472B6" },
];

const baseFontStack = {
  ar: `"Cairo", system-ui, sans-serif`,
  en: `"Inter", system-ui, sans-serif`,
  ko: `"Noto Sans KR", system-ui, sans-serif`,
};

function detectLang(text) {
  if (!text) return "ar";
  if (/[\u0600-\u06FF]/.test(text)) return "ar";
  if (/[A-Za-z]/.test(text)) return "en";
  if (/[\u1100-\u11FF\u3130-\u318F\uAC00-\uD7AF]/.test(text)) return "ko";
  return "ar";
}

const initialMessages = [
  { id: 1, fromMe: false, text: "안녕! كيفك اليوم؟", channel: "internet", type: "text", time: "21:05" },
  { id: 2, fromMe: true, text: "تمام 🙌 عم جرّب Y-allo", channel: "sms", type: "text", time: "21:06" },
];

const contactsMock = [
  { id: 1, name: "أحمد", status: "online" },
  { id: 2, name: "Jisoo", status: "sms" },
  { id: 3, name: "Minho", status: "offline" },
  { id: 4, name: "Sarah", status: "online" },
];

export default function App() {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [selectedContact, setSelectedContact] = useState(contactsMock[0]);
  const [search, setSearch] = useState("");
  const [theme, setTheme] = useState(THEME_PRESETS[0]);
  const [showSidebarMobile, setShowSidebarMobile] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [recording, setRecording] = useState(false);
  const [audioMessages, setAudioMessages] = useState({});
  const [callState, setCallState] = useState(null);

  const messagesEndRef = useRef(null);
  const chatContainerRef = useRef(null);

  const activeTheme = theme;
// Auto-scroll
  useEffect(() => {
    if (!chatContainerRef.current) return;
    const el = chatContainerRef.current;
    const nearBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 120;
    if (nearBottom && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  // Typing indicator
  useEffect(() => {
    if (!input) {
      setIsTyping(false);
      return;
    }
    setIsTyping(true);
    const t = setTimeout(() => setIsTyping(false), 1500);
    return () => clearTimeout(t);
  }, [input]);

  const decideChannel = (contact) => {
    if (contact.status === "sms") return "sms";
    if (contact.status === "offline") return "sms";
    return "internet";
  };

  const handleSend = () => {
    if (!input.trim()) return;
    const channel = decideChannel(selectedContact);

    const newMsg = {
      id: Date.now(),
      fromMe: true,
      text: input,
      channel,
      type: "text",
      time: new Date().toLocaleTimeString("ar-EG", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, newMsg]);
    setInput("");
    setShowEmojiPicker(false);
  };

  const handleEmojiSelect = (emoji) => {
    setInput((prev) => prev + emoji.native);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const channel = decideChannel(selectedContact);

      const newMsg = {
        id: Date.now(),
        fromMe: true,
        type: "image",
        imageSrc: reader.result,
        channel,
        time: new Date().toLocaleTimeString("ar-EG", {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      setMessages((prev) => [...prev, newMsg]);
    };

    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleStartRecording = () => {
    setRecording(true);

    setTimeout(() => {
      const fakeAudioUrl =
        "https://www2.cs.uic.edu/~i101/SoundFiles/StarWars60.wav";

      const channel = decideChannel(selectedContact);
      const id = Date.now();

      const newMsg = {
        id,
        fromMe: true,
        type: "audio",
        audioId: id,
        channel,
        time: new Date().toLocaleTimeString("ar-EG", {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      setAudioMessages((prev) => ({
        ...prev,
        [id]: fakeAudioUrl,
      }));

      setMessages((prev) => [...prev, newMsg]);
      setRecording(false);
    }, 1500);
  };

  const handleCall = () => {
    if (!callState) {
      setCallState("calling");
      setTimeout(() => setCallState("in-call"), 2000);
    } else {
      setCallState(null);
    }
  };

  const filteredContacts = contactsMock.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );
const appStyles = {
    fontFamily: baseFontStack.ar,
    direction: "rtl",
    backgroundColor: activeTheme.background,
    color: activeTheme.secondary,
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "stretch",
  };

  return (
    <div style={appStyles}>
      <div style={{ width: "100%", maxWidth: 1200, height: "100%", display: "flex" }}>
        
        {/* SIDEBAR */}
        <div
          className={"sidebar" + (showSidebarMobile ? " mobile-visible" : "")}
          style={{
            width: 280,
            background: "#fff",
            borderLeft: "1px solid #eee",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div style={{ padding: 12, borderBottom: "1px solid #eee" }}>
            <input
              style={{
                width: "100%",
                padding: "6px 10px",
                borderRadius: 999,
                border: "1px solid #ddd",
                fontFamily: baseFontStack.ar,
              }}
              placeholder="بحث…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div style={{ flex: 1, overflowY: "auto" }}>
            {filteredContacts.map((c) => (
              <div
                key={c.id}
                onClick={() => {
                  setSelectedContact(c);
                  setShowSidebarMobile(false);
                }}
                style={{
                  padding: "10px 12px",
                  borderBottom: "1px solid #f3f3f3",
                  cursor: "pointer",
                  background:
                    selectedContact.id === c.id ? "rgba(0,0,0,0.04)" : "#fff",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>{c.name}</span>
                  <span
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      background:
                        c.status === "online"
                          ? "#22C55E"
                          : c.status === "sms"
                          ? "#F97316"
                          : "#9CA3AF",
                    }}
                  />
                </div>
                <span style={{ fontSize: 11, color: "#999" }}>
                  {c.status === "online"
                    ? "متصل الآن"
                    : c.status === "sms"
                    ? "يستقبل عبر SMS"
                    : "غير متصل"}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* CHAT AREA */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          
          {/* HEADER */}
          <div
            style={{
              height: 64,
              background: activeTheme.header,
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 16px",
            }}
          >
            <button
              onClick={() => setShowSidebarMobile((p) => !p)}
              style={{
                background: "rgba(255,255,255,0.15)",
                border: "none",
                padding: "4px 8px",
                borderRadius: 999,
                color: "#fff",
              }}
            >
              ☰
            </button>

            <div style={{ textAlign: "right" }}>
              <div style={{ fontWeight: 700 }}>{selectedContact.name}</div>
              <div style={{ fontSize: 11, opacity: 0.8 }}>
                {selectedContact.status === "online"
                  ? "متصل الآن"
                  : selectedContact.status === "sms"
                  ? "يستقبل عبر SMS"
                  : "غير متصل"}
              </div>
            </div>
          </div>

          {/* MESSAGES */}
          <div
            ref={chatContainerRef}
            style={{
              flex: 1,
              overflowY: "auto",
              padding: 12,
              display: "flex",
              flexDirection: "column",
              gap: 6,
            }}
          >
            {messages.map((m) => {
              const lang = detectLang(m.text);
              const fontFamily =
                lang === "ar"
                  ? baseFontStack.ar
                  : lang === "en"
                  ? baseFontStack.en
                  : baseFontStack.ko;

              return (
                <div
                  key={m.id}
                  style={{
                    display: "flex",
                    justifyContent: m.fromMe ? "flex-start" : "flex-end",
                  }}
                >
                  <div
                    style={{
                      maxWidth: "70%",
                      background: m.fromMe
                        ? activeTheme.bubbleMe
                        : activeTheme.bubbleOther,
                      padding: "8px 12px",
                      borderRadius: 16,
                      fontFamily,
                      boxShadow: "0 1px 2px rgba(0,0,0,0.1)",
                    }}
                  >
                    {m.type === "text" && <span>{m.text}</span>}

                    {m.type === "image" && (
                      <img
                        src={m.imageSrc}
                        style={{ maxWidth: 220, borderRadius: 12 }}
                      />
                    )}

                    {m.type === "audio" && (
                      <audio controls src={audioMessages[m.audioId]} />
                    )}

                    <div
                      style={{
                        fontSize: 10,
                        color: "#666",
                        marginTop: 4,
                        textAlign: "left",
                      }}
                    >
                      {m.time} — {m.channel === "sms" ? "SMS" : "Internet"}
                    </div>
                  </div>
                </div>
              );
            })}

            {isTyping && (
              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <div
                  style={{
                    background: activeTheme.bubbleOther,
                    padding: "6px 10px",
                    borderRadius: 16,
                    fontSize: 12,
                    color: "#666",
                  }}
                >
                  يكتب الآن…
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* INPUT AREA */}
          <div style={{ padding: 8, borderTop: "1px solid #eee", position: "relative" }}>
            {showEmojiPicker && (
              <div style={{ position: "absolute", bottom: 60, right: 8, zIndex: 20 }}>
                <EmojiPicker
                  onEmojiClick={(emoji) =>
                    handleEmojiSelect({ native: emoji.emoji })
                  }
                  theme={activeTheme.background === "#111827" ? "dark" : "light"}
                />
              </div>
            )}

            <div style={{ display: "flex", gap: 8 }}>
              <button
                onClick={() => setShowEmojiPicker((p) => !p)}
                style={{ background: "none", border: "none", fontSize: 20 }}
              >
                😊
              </button>

              <label style={{ fontSize: 20 }}>
                📎
                <input
                  type="file"
                  accept="image/*"
                  style={{ display: "none" }}
                  onChange={handleImageUpload}
                />
              </label>

              <button
                onClick={handleStartRecording}
                style={{ background: "none", border: "none", fontSize: 20 }}
              >
                🎤
              </button>

              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="اكتب رسالة…"
                style={{
                  flex: 1,
                  padding: "8px 12px",
                  borderRadius: 999,
                  border: "1px solid #ddd",
                  fontFamily: baseFontStack.ar,
                }}
              />

              <button
                onClick={handleCall}
                style={{ background: "none", border: "none", fontSize: 20 }}
              >
                📞
              </button>

              <button
                onClick={handleSend}
                style={{
                  background: activeTheme.primary,
                  color: activeTheme.secondary,
                  border: "none",
                  padding: "6px 14px",
                  borderRadius: 999,
                  fontWeight: 600,
                }}
              >
                إرسال
              </button>
            </div>

            {recording && (
              <div style={{ fontSize: 11, color: "#E11D48", marginTop: 4 }}>
                جاري تسجيل رسالة صوتية…
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
