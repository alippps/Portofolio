import { useState, useEffect, useRef } from "react";
import { FaEnvelope, FaFileDownload, FaPaperPlane, FaRegEnvelope } from "react-icons/fa";
import s from "../styles/Sections.module.css";
import { contact, socials } from "../data/portfolioData";
import { getSupabase } from "../lib/supabase";

function timeAgo(ts) {
  const diff = (Date.now() - new Date(ts).getTime()) / 1000;
  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return new Date(ts).toLocaleDateString();
}

export default function Contact() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const bottomRef = useRef(null);
  const seenCount = useRef(null);

  useEffect(() => {
    let cancelled = false;
    let client = null;
    let channel = null;

    (async () => {
      try {
        client = await getSupabase();
      } catch {
        client = null;
      }
      if (cancelled) return;
      if (!client) {
        setLoadFailed(true);
        setLoading(false);
        return;
      }

      const { data, error: fetchError } = await client
        .from("comments")
        .select("*")
        .order("created_at", { ascending: true });
      if (cancelled) return;
      if (fetchError) {
        if (import.meta.env.DEV) console.error("[guestbook] load failed:", fetchError);
        setLoadFailed(true);
      }
      else if (data) setMessages(data);
      setLoading(false);

      channel = client
        .channel("comments-realtime")
        .on("postgres_changes", { event: "INSERT", schema: "public", table: "comments" }, (payload) => {
          setMessages((prev) => (prev.some((m) => m.id === payload.new.id) ? prev : [...prev, payload.new]));
        })
        .subscribe();
    })();

    return () => {
      cancelled = true;
      if (client && channel) client.removeChannel(channel);
    };
  }, []);

  useEffect(() => {
    // Only a message arriving *after* the inbox has loaded should move the
    // view. The initial fetch also lands here - it replaces [] with a fresh
    // array, so a plain "did this run before?" flag lets the first load
    // through and scrolls the visitor past the page on arrival.
    if (seenCount.current === null) {
      if (!loading) seenCount.current = messages.length;
      return;
    }
    if (messages.length <= seenCount.current) return;
    seenCount.current = messages.length;

    // .inboxBody only scrolls once its messages overflow its height. While
    // it is short, scrollIntoView walks up to the document and drags the whole
    // page instead, so scroll the container by hand when it can take it.
    const body = bottomRef.current?.parentElement;
    if (body && body.scrollHeight > body.clientHeight) {
      body.scrollTo({ top: body.scrollHeight, behavior: "smooth" });
    }
  }, [messages, loading]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!message.trim() || sending) return;

    setSending(true);
    setError("");

    const client = await getSupabase().catch(() => null);
    if (!client) {
      setSending(false);
      setError("Messages are unavailable right now. Please reach out by email.");
      return;
    }

    const { data, error: insertError } = await client
      .from("comments")
      .insert({
        name: name.trim() || "Anonymous",
        message: message.trim(),
      })
      .select()
      .single();

    setSending(false);

    if (insertError) {
      if (import.meta.env.DEV) console.error("[guestbook] send failed:", insertError);
      // The rate-limit trigger raises a message meant for the visitor;
      // anything else is an internal detail not worth exposing.
      const raised = insertError.message || "";
      setError(
        /rate limit:/i.test(raised)
          ? raised.replace(/^.*rate limit:\s*/i, "")
          : "Message failed to send. Please try again."
      );
      return;
    }

    if (data) {
      setMessages((prev) => (prev.some((m) => m.id === data.id) ? prev : [...prev, data]));
    }
    setMessage("");
    setName("");
    setSent(true);
    setTimeout(() => setSent(false), 2500);
  };

  // Primary actions (email, CV) and social profiles get their own rows, so
  // neither grid ever ends on a single orphaned card.
  const primaryLinks = [
    { icon: <FaRegEnvelope />, label: "Email", value: contact.email, href: `mailto:${contact.email}` },
    { icon: <FaFileDownload />, label: "Resume", value: "Download CV", href: contact.cv, download: "Alif-Farhan-CV.pdf" },
  ];

  return (
    <section id="contact" className={s.contact}>
      <div className="container">
        <div className="section-head reveal">
          <p className="section-label">Contact</p>
          <h2 className="section-title">Let's Work Together</h2>
          <p className="section-lead">
            Have a website, landing page, or dashboard idea? I take on freelance
            work on a per-project basis, from a single landing page to a full web app.
          </p>
        </div>

        <div className={`${s.contactLayout} reveal`}>
          <div className={s.contactLeft}>
            <div className={s.contactList}>
              {primaryLinks.map(({ icon, label, value, href, download }) => (
                <a key={label} href={href} className={s.contactLink} download={download}>
                  <span className={s.contactIcon}>{icon}</span>
                  <span>
                    <strong>{label}</strong>
                    <small>{value}</small>
                  </span>
                </a>
              ))}
            </div>

            <p className={s.contactSubLabel}>Find me on</p>
            <div className={s.socialList}>
              {socials.map(({ icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  className={s.socialLink}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className={s.contactIcon}>{icon}</span>
                  <strong>{label}</strong>
                </a>
              ))}
            </div>
          </div>

          <div className={s.contactRight}>
            <div className={s.inbox}>
              <div className={s.inboxHeader}>
                <FaEnvelope size={13} />
                <span>Public guestbook</span>
                {messages.length > 0 && (
                  <span className={s.inboxCount}>{messages.length}</span>
                )}
              </div>

              <div className={s.inboxBody}>
                {loading ? (
                  <p className={s.inboxEmpty}>Loading...</p>
                ) : loadFailed ? (
                  <p className={s.inboxEmpty}>Could not load messages right now. Email works too!</p>
                ) : messages.length === 0 ? (
                  <p className={s.inboxEmpty}>No messages yet. Say hi below!</p>
                ) : (
                  messages.map((m) => (
                    <div key={m.id} className={s.msgBubble}>
                      <div className={s.msgMeta}>
                        <span className={s.msgName}>{m.name}</span>
                        <span className={s.msgTime}>{timeAgo(m.created_at)}</span>
                      </div>
                      <p className={s.msgText}>{m.message}</p>
                    </div>
                  ))
                )}
                <div ref={bottomRef} />
              </div>
            </div>

            <form className={s.msgForm} onSubmit={handleSend}>
              <input
                className={s.msgInput}
                type="text"
                placeholder="Your name (optional)"
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={40}
              />
              <div className={s.msgTextareaWrap}>
                <textarea
                  className={s.msgTextarea}
                  placeholder="Write a message..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  maxLength={300}
                  rows={3}
                />
                <button
                  type="submit"
                  className={`${s.msgSendBtn} ${sent ? s.sent : ""}`}
                  disabled={!message.trim() || sending}
                  aria-label="Send"
                >
                  {sent ? "✓" : <FaPaperPlane size={14} />}
                </button>
              </div>
              {error && (
                <p className={s.msgError} role="alert">
                  {error}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
