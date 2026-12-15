import { useState, useEffect, useMemo, useRef, Fragment } from 'react';
import { marked } from 'marked';

// --- TYPES ---

interface SpeakerInfo {
  name: string;
  slug: string;
  pronouns?: string;
  title?: string;
  company?: string;
  photoUrl?: string;
}

interface RoomInfo {
  name: string;
  briefLocation?: string;
  mapLink?: string;
}

interface Talk {
  id: number | string;
  slug: string;
  title: string;
  speaker: SpeakerInfo[];
  startTime?: string;
  endTime?: string;
  room?: string;
  roomInfo?: RoomInfo;
  track: string;
  abstract: string;
}

interface Props {
  talks: Talk[];
  eventDate: string;
  eventSlug?: string;
}

// --- HELPERS ---

const TRACK_COLORS: Record<string, string> = {
  'Red Team': 'bg-red-500',
  'Talk': 'bg-blue-500',
  'Cyber Fundamentals': 'bg-green-500',
  'Keynote': 'bg-purple-500',
  'Breakout Sessions': 'bg-blue-300',
  'BSides ROA Coordination': 'bg-gray-400',
};

const getTrackColor = (track: string): string => TRACK_COLORS[track] || 'bg-slate-600';

const formatTime = (iso?: string): string => {
  if (!iso) return '';
  const d = new Date(iso);
  if (isNaN(d.getTime())) return '';
  return d.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
    timeZone: 'America/New_York',
  });
};

const formatTimeRange = (start?: string, end?: string): string => {
  const s = formatTime(start);
  const e = formatTime(end);
  if (s && e) return `${s} - ${e}`;
  return s || e || '';
};

const stripMarkdown = (markdown: string): string =>
  (markdown || '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');

const parseTalkSlugFromHash = (hash: string): string | null => {
  const m = (hash || '').match(/#talk=(.+?)(?:&|$)/);
  return m ? decodeURIComponent(m[1]) : null;
};

// --- PRESENTATIONAL COMPONENTS ---

const MobileTalkCard = ({ talk, onOpen }: { talk: Talk; onOpen: (talk: Talk) => void }) => (
  <button
    type="button"
    onClick={() => onOpen(talk)}
    className="w-full text-left bg-slate-800 rounded-lg border border-slate-700 p-4 hover:border-blue-500 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
  >
    <div className="flex items-center justify-between gap-2 mb-1.5">
      <span className="text-xs text-gray-400">{formatTimeRange(talk.startTime, talk.endTime)}</span>
      <span className={`shrink-0 px-2 py-0.5 rounded-full text-white text-xs font-medium ${getTrackColor(talk.track)}`}>
        {talk.track}
      </span>
    </div>
    <h3 className="text-white font-semibold leading-snug">{stripMarkdown(talk.title)}</h3>
    {talk.speaker.length > 0 && (
      <p className="text-gray-400 text-sm mt-1">{talk.speaker.map((s) => s.name).join(', ')}</p>
    )}
  </button>
);

const TalkCell = ({ talk, onOpen }: { talk: Talk; onOpen: (talk: Talk) => void }) => (
  <button
    type="button"
    onClick={() => onOpen(talk)}
    className="h-full min-h-[5rem] text-left bg-slate-800 p-3 rounded-lg border border-slate-700 hover:border-blue-500 transition-colors flex flex-col justify-between focus:outline-none focus:ring-2 focus:ring-blue-500"
  >
    <h3 className="text-white font-semibold text-sm leading-snug mb-2">
      {stripMarkdown(talk.title)}
    </h3>
    <div className="flex items-center justify-between gap-2 text-xs text-gray-400">
      <span className="truncate">
        {talk.speaker.map((s) => s.name).join(', ')}
      </span>
      <span className={`shrink-0 px-2 py-0.5 rounded-full text-white font-medium ${getTrackColor(talk.track)}`}>
        {talk.track}
      </span>
    </div>
  </button>
);

const SpeakerCard = ({ speaker }: { speaker: SpeakerInfo }) => (
  <div className="flex items-start gap-3 bg-slate-900/50 rounded-xl p-3 border border-slate-700">
    <div className="w-14 h-14 rounded-full overflow-hidden bg-slate-700 shrink-0 flex items-center justify-center text-slate-300 font-bold text-lg">
      {speaker.photoUrl ? (
        <img src={speaker.photoUrl} alt={`Photo of ${speaker.name}`} className="w-full h-full object-cover" />
      ) : (
        <span>{speaker.name.charAt(0)}</span>
      )}
    </div>
    <div className="min-w-0">
      <p className="text-white font-semibold">
        {speaker.name}
        {speaker.pronouns && <span className="text-gray-400 font-normal text-sm"> ({speaker.pronouns})</span>}
      </p>
      {speaker.title && <p className="text-blue-400 text-sm">{speaker.title}</p>}
      {speaker.company && <p className="text-gray-400 text-sm">{speaker.company}</p>}
      <a href={`/speakers/${speaker.slug}`} className="text-blue-400 hover:underline text-sm mt-1 inline-block">
        Full profile &rarr;
      </a>
    </div>
  </div>
);

const RoomCard = ({ roomInfo, venueHref }: { roomInfo?: RoomInfo; venueHref?: string }) => {
  if (!roomInfo) return null;
  return (
    <div className="bg-slate-900/50 rounded-xl p-3 border border-slate-700">
      <div className="flex items-center gap-2 text-white font-semibold">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        {roomInfo.name}
      </div>
      {roomInfo.briefLocation && <p className="text-gray-400 text-sm mt-1">{roomInfo.briefLocation}</p>}
      {venueHref && (
        <a href={venueHref} className="text-blue-400 hover:underline text-sm mt-1 inline-block">
          Venue &amp; parking &rarr;
        </a>
      )}
    </div>
  );
};

// --- DRAWER ---

const Drawer = ({
  talk,
  venueHref,
  onClose,
}: {
  talk: Talk;
  venueHref?: string;
  onClose: () => void;
}) => {
  const drawerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    const closeBtn = drawerRef.current?.querySelector<HTMLElement>('[data-autofocus]');
    (closeBtn || drawerRef.current)?.focus();

    const focusables = () =>
      Array.from(
        drawerRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
        ) || []
      );

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === 'Tab') {
        const items = focusables();
        if (items.length === 0) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      previouslyFocused?.focus?.();
    };
  }, [talk, onClose]);

  const processedAbstract = (talk.abstract || '').replace(
    /href="\//g,
    venueHref ? `href="${venueHref.replace(/\/[^/]*$/, '/')}` : 'href="/'
  );
  const abstractHtml = marked(processedAbstract || talk.abstract || '');

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label={stripMarkdown(talk.title)}>
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <aside
        ref={drawerRef}
        tabIndex={-1}
        className="absolute right-0 top-0 h-full w-full md:w-[26rem] bg-slate-800 border-l border-slate-700 shadow-2xl flex flex-col animate-[drawerIn_180ms_ease-out] focus:outline-none"
      >
        <div className="p-5 border-b border-slate-700 flex justify-between items-start gap-3">
          <div className="min-w-0">
            <h2 className="text-xl font-bold text-white leading-snug">{stripMarkdown(talk.title)}</h2>
            <p className="text-gray-400 text-sm mt-1">{formatTimeRange(talk.startTime, talk.endTime)}</p>
          </div>
          <button
            type="button"
            data-autofocus
            onClick={onClose}
            aria-label="Close"
            className="text-gray-400 hover:text-white text-2xl leading-none shrink-0 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
          >
            &times;
          </button>
        </div>
        <div className="p-5 overflow-y-auto flex-1 space-y-4">
          {talk.speaker.map((s) => (
            <SpeakerCard key={s.slug} speaker={s} />
          ))}
          <RoomCard roomInfo={talk.roomInfo} venueHref={venueHref} />
          <div
            className="prose prose-invert max-w-none pt-2"
            dangerouslySetInnerHTML={{ __html: abstractHtml as string }}
          />
        </div>
      </aside>
    </div>
  );
};

// --- MAIN COMPONENT ---

const ImprovedSchedule = ({ talks = [], eventSlug }: Props) => {
  const [selectedTalk, setSelectedTalk] = useState<Talk | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRoom, setSelectedRoom] = useState('');
  const pushedRef = useRef(false);

  const venueHref = eventSlug ? `/venue/${eventSlug}` : undefined;

  const findTalkBySlug = (slug: string): Talk | undefined =>
    talks.find((t) => t.slug === slug);

  const openTalk = (talk: Talk) => {
    setSelectedTalk(talk);
    history.pushState({ talkSlug: talk.slug }, '', `#talk=${encodeURIComponent(talk.slug)}`);
    pushedRef.current = true;
  };

  const clearDrawer = () => {
    setSelectedTalk(null);
    history.replaceState(null, '', window.location.pathname + window.location.search);
  };

  const closeTalk = () => {
    if (pushedRef.current) {
      history.back();
    } else {
      clearDrawer();
    }
  };

  // Initial load: open drawer if a talk hash is present.
  useEffect(() => {
    const slug = parseTalkSlugFromHash(window.location.hash);
    if (slug) {
      const talk = findTalkBySlug(slug);
      if (talk) {
        setSelectedTalk(talk);
        pushedRef.current = false;
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Back/forward navigation syncs the drawer.
  useEffect(() => {
    const onPop = () => {
      const slug = parseTalkSlugFromHash(window.location.hash);
      if (slug) {
        const talk = findTalkBySlug(slug);
        if (talk) {
          setSelectedTalk(talk);
          pushedRef.current = true;
          return;
        }
      }
      setSelectedTalk(null);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [talks]);

  const filteredTalks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return talks;
    return talks.filter(
      (talk) =>
        (talk.title && talk.title.toLowerCase().includes(q)) ||
        (talk.speaker && talk.speaker.some((s) => s.name.toLowerCase().includes(q))) ||
        (talk.room && talk.room.toLowerCase().includes(q))
    );
  }, [talks, searchQuery]);

  const { rowKeys, rooms, cellMap } = useMemo(() => {
    const gridTalks = filteredTalks.filter((t) => t.startTime);
    const rows = Array.from(new Set(gridTalks.map((t) => t.startTime as string))).sort(
      (a, b) => new Date(a).getTime() - new Date(b).getTime()
    );
    const earliest = new Map<string, number>();
    gridTalks.forEach((t) => {
      const r = t.room || 'Unassigned';
      const s = new Date(t.startTime as string).getTime();
      if (!earliest.has(r) || s < (earliest.get(r) as number)) earliest.set(r, s);
    });
    const roomList = Array.from(new Set(gridTalks.map((t) => t.room || 'Unassigned'))).sort(
      (a, b) => (earliest.get(a) as number) - (earliest.get(b) as number) || a.localeCompare(b)
    );
    const cells = new Map<string, Talk>();
    gridTalks.forEach((t) => cells.set(`${t.startTime}||${t.room || 'Unassigned'}`, t));
    return { rowKeys: rows, rooms: roomList, cellMap: cells };
  }, [filteredTalks]);

  // Keep the mobile room selector pointed at a room that still exists.
  useEffect(() => {
    if (rooms.length > 0 && !rooms.includes(selectedRoom)) {
      setSelectedRoom(rooms[0]);
    }
  }, [rooms, selectedRoom]);

  const mobileTalks = useMemo(
    () =>
      filteredTalks
        .filter((t) => (t.room || 'Unassigned') === selectedRoom)
        .sort(
          (a, b) =>
            new Date((a.startTime as string) || 0).getTime() -
            new Date((b.startTime as string) || 0).getTime()
        ),
    [filteredTalks, selectedRoom]
  );

  return (
    <div className="min-h-screen bg-gray-900 font-sans text-gray-100">
      <div className="bg-slate-800 p-4 rounded-xl shadow-lg mb-6">
        <input
          type="text"
          placeholder="Search talks..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="bg-slate-700 text-gray-200 py-2 px-3 rounded-lg border border-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full md:w-80"
        />
      </div>

      {rowKeys.length === 0 ? (
        <div className="text-center text-gray-400 text-lg mt-16">No talks found matching your criteria.</div>
      ) : (
        <>
          {/* Desktop: full time x room grid */}
          <div className="hidden md:block overflow-x-auto pb-2">
          <div
            className="grid gap-2"
            style={{ gridTemplateColumns: `5.5rem repeat(${rooms.length}, minmax(15rem, 1fr))` }}
          >
            <div className="sticky left-0 z-30 bg-gray-900 flex items-end justify-center pb-1 text-xs text-gray-500">
              Time
            </div>
            {rooms.map((room) =>
              venueHref ? (
                <a
                  key={`head-${room}`}
                  href={venueHref}
                  className="sticky top-0 z-20 bg-gray-900 text-center font-bold text-white py-2 rounded-lg hover:text-blue-400 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {room}
                </a>
              ) : (
                <div key={`head-${room}`} className="sticky top-0 z-20 bg-gray-900 text-center font-bold text-white py-2 rounded-lg">
                  {room}
                </div>
              )
            )}

            {rowKeys.map((ts) => (
              <Fragment key={ts}>
                <div className="sticky left-0 z-10 bg-gray-900 flex items-start justify-end pt-2 pr-2 text-xs text-gray-400">
                  {formatTime(ts)}
                </div>
                {rooms.map((room) => {
                  const talk = cellMap.get(`${ts}||${room}`);
                  return talk ? (
                    <TalkCell key={`${ts}-${room}`} talk={talk} onOpen={openTalk} />
                  ) : (
                    <div key={`${ts}-${room}`} className="min-h-[5rem] rounded-lg border border-dashed border-slate-800" />
                  );
                })}
              </Fragment>
            ))}
          </div>
          </div>

          {/* Mobile: one room at a time via dropdown */}
          <div className="md:hidden">
            <label className="block mb-3">
              <span className="sr-only">Select room</span>
              <select
                value={selectedRoom}
                onChange={(e) => setSelectedRoom(e.target.value)}
                className="w-full bg-slate-700 text-gray-200 py-2.5 px-3 rounded-lg border border-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {rooms.map((room) => (
                  <option key={room} value={room}>{room}</option>
                ))}
              </select>
            </label>
            {mobileTalks.length === 0 ? (
              <div className="text-center text-gray-400 mt-8">No talks in this room.</div>
            ) : (
              <div className="space-y-2">
                {mobileTalks.map((talk) => (
                  <MobileTalkCard key={`${selectedRoom}-${talk.slug}`} talk={talk} onOpen={openTalk} />
                ))}
              </div>
            )}
          </div>
        </>
      )}

      {selectedTalk && (
        <Drawer talk={selectedTalk} venueHref={venueHref} onClose={closeTalk} />
      )}

      <style>{`
        @keyframes drawerIn {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </div>
  );
};

export default ImprovedSchedule;
