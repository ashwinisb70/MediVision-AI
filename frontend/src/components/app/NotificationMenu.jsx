import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bell, BellOff, HeartPulse } from "lucide-react";
import { Link } from "react-router-dom";
import { useHistory } from "../../hooks/useHistory";
import { usePreferences } from "../../context/PreferencesContext";
import { useClickOutside } from "../../hooks/useClickOutside";
import { formatDate, formatDisease } from "../../utils/format";

const SEEN_KEY = "medivision_notifications_seen";

/**
 * Activity notifications, derived from the user's own saved analyses.
 * (There is no push/notification backend.)
 */
function NotificationMenu() {
  const history = useHistory();
  const { notifications } = usePreferences();
  const [open, setOpen] = useState(false);
  const [seenAt, setSeenAt] = useState(() => localStorage.getItem(SEEN_KEY) || "");
  const ref = useRef(null);
  const close = useCallback(() => setOpen(false), []);
  useClickOutside(ref, close, open);

  const items = history.slice(0, 4);
  const unread = notifications && items.some((i) => !seenAt || i.createdAt > seenAt);

  const newest = items[0]?.createdAt;
  useEffect(() => {
    if (open && newest) localStorage.setItem(SEEN_KEY, newest);
  }, [open, newest]);

  function toggle() {
    if (!open && newest) setSeenAt(newest);
    setOpen((v) => !v);
  }

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={toggle}
        className="relative flex h-10 w-10 items-center justify-center rounded-xl text-body transition hover:bg-soft hover:text-ink"
        aria-label={unread ? "Notifications (new)" : "Notifications"}
        aria-expanded={open}
      >
        <Bell size={19} />
        {unread && <span className="absolute top-2 right-2.5 h-2 w-2 rounded-full bg-brand ring-2 ring-surface" />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            className="card absolute right-0 z-50 mt-2 w-[min(20rem,calc(100vw-2rem))] origin-top-right p-2 shadow-[var(--shadow-lift)]"
          >
            <p className="px-2.5 pt-1.5 pb-2 text-sm font-semibold text-ink">Notifications</p>
            {!notifications ? (
              <div className="flex items-center gap-3 px-2.5 py-4 text-sm text-muted">
                <BellOff size={18} />
                <span>Notifications are turned off in <Link to="/profile" onClick={close} className="font-semibold text-brand">Profile</Link>.</span>
              </div>
            ) : items.length === 0 ? (
              <p className="px-2.5 py-4 text-sm text-muted">You're all caught up. Saved analyses will show here.</p>
            ) : (
              items.map((item) => (
                <Link
                  key={item.id}
                  to={`/result?id=${item.id}`}
                  onClick={close}
                  className="flex gap-3 rounded-lg px-2.5 py-2.5 hover:bg-soft"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
                    <HeartPulse size={16} />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm text-ink">
                      Analysis saved: <strong className="font-semibold">{formatDisease(item.disease)}</strong>
                    </span>
                    <span className="text-xs text-muted">{formatDate(item.createdAt, true)}</span>
                  </span>
                </Link>
              ))
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default NotificationMenu;
