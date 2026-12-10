import { Activity, Compass, MapPin, Video, Wifi } from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';

interface ProjectThumbnailProps {
  type: ProjectItem['thumbnailType'];
  screenshotUrl: string | null;
  title: string;
}

export default function ProjectThumbnail({
  type,
  screenshotUrl,
  title,
}: ProjectThumbnailProps) {
  if (screenshotUrl) {
    return (
      <div className="relative h-52 w-full overflow-hidden rounded-t-2xl border-b border-slate-200/80 dark:border-white/[0.07]">
        <img
          src={screenshotUrl}
          alt={`${title} screenshot`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
    );
  }

  if (type === 'wanderlust') {
    return (
      <div className="relative h-52 w-full overflow-hidden rounded-t-2xl border-b border-slate-200/80 bg-gradient-to-br from-[#121629] via-[#0d111e] to-[#1a1330] p-4 dark:border-white/[0.07]">
        <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.05] px-3 py-1.5">
          <div className="flex items-center gap-1.5">
            <Compass className="h-3.5 w-3.5 text-rose-400" />
            <span className="font-display text-[11px] font-semibold text-white">Wanderlust</span>
          </div>
          <span className="rounded-full bg-rose-500/20 px-2 py-0.5 font-mono text-[9px] text-rose-300">
            Explore Stays
          </span>
        </div>

        <div className="mt-3.5 grid grid-cols-3 gap-2.5">
          {[
            { name: 'Coastal Villa', tag: 'Destination', grad: 'from-violet-500/35 to-sky-500/25' },
            { name: 'Hilltop Retreat', tag: 'Listing', grad: 'from-sky-500/35 to-emerald-500/25' },
            { name: 'City Studio', tag: 'Booking', grad: 'from-rose-500/35 to-amber-500/20' },
          ].map((stay) => (
            <div
              key={stay.name}
              className="rounded-xl border border-white/10 bg-black/35 p-2 transition duration-300 group-hover:border-white/25"
            >
              <div className={`relative h-16 rounded-lg bg-gradient-to-br ${stay.grad}`}>
                <MapPin className="absolute right-1.5 bottom-1.5 h-3 w-3 text-white/80" />
              </div>
              <p className="mt-2 truncate text-[10px] font-semibold text-slate-200">
                {stay.name}
              </p>
              <p className="font-mono text-[9px] text-violet-300">{stay.tag}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'connectify') {
    return (
      <div className="relative h-52 w-full overflow-hidden rounded-t-2xl border-b border-slate-200/80 bg-gradient-to-br from-[#0d172a] via-[#0b101d] to-[#1a1030] p-4 dark:border-white/[0.07]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            <span className="font-mono text-[10px] text-emerald-300">WebRTC · Meeting Room</span>
          </div>
          <span className="inline-flex items-center gap-1 rounded-md border border-sky-400/25 bg-sky-500/10 px-2 py-0.5 font-mono text-[9px] text-sky-300">
            <Wifi className="h-2.5 w-2.5" /> Socket.IO
          </span>
        </div>

        <div className="mt-3.5 grid grid-cols-2 gap-2.5">
          <div className="flex h-28 flex-col justify-between rounded-xl border border-violet-400/25 bg-gradient-to-br from-violet-600/20 to-indigo-900/30 p-3">
            <div className="flex items-center justify-between">
              <Video className="h-3.5 w-3.5 text-violet-300" />
              <span className="rounded bg-black/40 px-1.5 py-0.5 font-mono text-[8px] text-slate-300">
                Active Stream
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-6 w-6 rounded-full bg-violet-500/40 text-center text-[10px] font-bold leading-6 text-white">
                AM
              </div>
              <span className="text-[10px] font-medium text-slate-200">Host Session</span>
            </div>
          </div>

          <div className="flex h-28 flex-col justify-between rounded-xl border border-white/10 bg-white/[0.04] p-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[8px] text-sky-300">REAL-TIME EVENTS</span>
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
            </div>
            <div className="space-y-1.5">
              <div className="rounded-md bg-white/[0.06] px-2 py-1 text-[9px] text-slate-300">
                Room created &amp; synced
              </div>
              <div className="rounded-md bg-violet-500/20 px-2 py-1 text-[9px] text-violet-200">
                Peer signaling active
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-52 w-full overflow-hidden rounded-t-2xl border-b border-slate-200/80 bg-gradient-to-br from-[#161026] via-[#0c101d] to-[#0d1926] p-4 dark:border-white/[0.07]">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <Activity className="h-3.5 w-3.5 text-sky-400" />
          <span className="font-mono text-[10px] font-semibold text-sky-300">
            Educational ML Pipeline
          </span>
        </div>
        <span className="rounded-full border border-violet-400/25 bg-violet-500/15 px-2 py-0.5 font-mono text-[9px] text-violet-300">
          UCI Dataset
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2.5">
        <div className="rounded-xl border border-white/10 bg-black/30 p-3">
          <p className="font-mono text-[9px] text-slate-400 uppercase">Workflow</p>
          <ul className="mt-2 space-y-1 font-mono text-[9px] text-slate-300">
            <li>• Preprocessing</li>
            <li>• EDA Visuals</li>
            <li>• Model Training</li>
            <li>• Prediction Flow</li>
          </ul>
        </div>

        <div className="rounded-xl border border-white/10 bg-black/30 p-3">
          <p className="font-mono text-[9px] text-slate-400 uppercase">Classifiers</p>
          <div className="mt-2 flex flex-wrap gap-1">
            {['LogReg', 'DT', 'RF', 'KNN', 'SVM'].map((algo) => (
              <span
                key={algo}
                className="rounded border border-sky-400/25 bg-sky-500/10 px-1.5 py-0.5 font-mono text-[9px] text-sky-200"
              >
                {algo}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
