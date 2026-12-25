import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, CalendarDays, Presentation, Sparkles } from 'lucide-react';
import { Reveal } from '../ui/Section';
import VideoEmbed from '../ui/VideoEmbed';
import { pastorsCornerVideo } from '../../data/videos';

/** Pastor's Corner — homepage introduction with the 30-second YouTube Short (Dec 2026). */
const points = [
  { icon: BookOpen, title: 'Sermon workspace', text: 'Write and organize sermons, series and notes in one place.' },
  { icon: Sparkles, title: 'AI for preparation', text: 'Get help with outlines, Bible research and illustrations.' },
  { icon: Presentation, title: 'Ready to present', text: 'Turn your sermon into slides for Sunday in minutes.' },
  { icon: CalendarDays, title: 'Preaching calendar', text: 'Plan who preaches what, and when, weeks ahead.' },
];

export default function PastorsCornerShowcase() {
  return (
    <section id="pastors-corner" className="scroll-mt-20 bg-gradient-to-b from-white to-slate-50 py-16 sm:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:px-8">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-sm font-semibold text-brand-700">
            <Sparkles className="h-4 w-4" aria-hidden="true" /> For pastors
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Pastor's Corner</h2>
          <p className="mt-3 text-lg text-slate-600">
            A free AI tool for pastors — prepare sermons, research Scripture, build your presentation and plan your
            preaching calendar, right inside ChurchGeniusPro.
          </p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {points.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-3">
                <Icon className="mt-0.5 h-5 w-5 flex-none text-brand-600" aria-hidden="true" />
                <span>
                  <span className="block font-semibold text-slate-900">{title}</span>
                  <span className="text-sm text-slate-600">{text}</span>
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/signup"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-3 font-semibold text-white shadow hover:bg-brand-700"
            >
              Try it free for 2 months <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={`https://www.youtube.com/shorts/${pastorsCornerVideo.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-brand-700 hover:underline"
            >
              Watch on YouTube
            </a>
          </div>
        </Reveal>
        <Reveal>
          <VideoEmbed videoId={pastorsCornerVideo.id} title={pastorsCornerVideo.title} vertical className="mx-auto w-full max-w-[320px] shadow-xl" />
        </Reveal>
      </div>
    </section>
  );
}
