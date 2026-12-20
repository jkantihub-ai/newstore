import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ComicItem, FranchiseId, WorldRealm } from '../types';
import { formatINR } from '../utils/whatsapp';
import { ScrollReveal } from './ScrollReveal';

interface WorldsExplorerProps {
  realms: WorldRealm[];
  comics: ComicItem[];
  onSelectComic: (comic: ComicItem) => void;
}

export function WorldsExplorer({ realms, comics, onSelectComic }: WorldsExplorerProps) {
  const [selectedRealmId, setSelectedRealmId] = useState<FranchiseId>('phantom');
  const [selectedSceneIndex, setSelectedSceneIndex] = useState(0);

  const activeRealm = realms.find((r) => r.id === selectedRealmId) ?? realms[0];
  const activeScene = activeRealm.scenes[selectedSceneIndex] ?? activeRealm.scenes[0];
  const realmComics = comics.filter((c) => c.franchise === activeRealm.id).slice(0, 3);

  const handleRealmChange = (id: FranchiseId) => {
    setSelectedRealmId(id);
    setSelectedSceneIndex(0);
  };

  return (
    <section
      id="worlds"
      className="relative overflow-hidden border-b border-[#E4E4E7] bg-[#F4F4F5] py-12 sm:py-16 lg:py-20"
    >
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 -bottom-6 h-56 w-56 opacity-[0.07]"
        viewBox="0 0 180 180"
      >
        <defs>
          <pattern id="worlds-dots" width="14" height="14" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="3" r="2" fill="#111827" />
          </pattern>
        </defs>
        <rect width="180" height="180" fill="url(#worlds-dots)" />
      </svg>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold tracking-wide text-[#DC2626]">
              Meet the Heroes
            </p>
            <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111827]">
              Explore Their Story Worlds
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Choose comic hero"
            className="flex flex-wrap items-center gap-1 rounded-xl bg-white p-1 border border-[#E4E4E7]"
          >
            {realms.map((realm) => {
              const isSelected = realm.id === activeRealm.id;
              return (
                <button
                  key={realm.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleRealmChange(realm.id)}
                  className={`min-h-[40px] rounded-lg px-4 py-1.5 text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer ${
                    isSelected
                      ? 'bg-[#DC2626] text-white shadow-sm'
                      : 'text-[#52525B] hover:text-[#111827]'
                  }`}
                >
                  {realm.heroTitle}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        <div key={activeRealm.id} className="mt-8 grid items-stretch gap-6 lg:grid-cols-12 lg:gap-10 animate-character-zoom-in">
          <div className="lg:col-span-5">
            <div className="group relative aspect-[4/3] lg:aspect-auto lg:h-full w-full overflow-hidden rounded-2xl bg-white p-2 shadow-sm border border-[#E4E4E7]">
              <div className="relative h-full w-full overflow-hidden rounded-xl">
                <img
                  key={`${activeRealm.id}-${activeScene.id}`}
                  src={activeRealm.coverImage}
                  alt={`${activeRealm.heroTitle} — ${activeRealm.name}`}
                  referrerPolicy="no-referrer"
                  className="animate-ken-burns h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-white">
                  <p className="text-xs text-white/80">
                    {activeRealm.location} · Est. {activeRealm.firstPublished}
                  </p>
                  <h3 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
                    {activeRealm.name}
                  </h3>
                  <p className="mt-1.5 text-xs text-white/80">
                    Created by {activeRealm.creatorCredit}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6 lg:col-span-7">
            <div>
              <p className="text-base leading-relaxed text-[#111827] max-w-2xl">
                {activeRealm.summary}
              </p>

              <div className="mt-6">
                <p className="text-xs font-semibold text-[#52525B] mb-2.5">
                  Key Story Locations
                </p>
                <div className="grid gap-2.5 sm:grid-cols-3">
                  {activeRealm.scenes.map((scene, idx) => {
                    const isCurrent = idx === selectedSceneIndex;
                    return (
                      <button
                        key={scene.id}
                        type="button"
                        onClick={() => setSelectedSceneIndex(idx)}
                        className={`flex flex-col rounded-lg border p-3.5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:scale-[1.03] active:scale-95 cursor-pointer ${
                          isCurrent
                            ? 'border-[#111827] bg-white shadow-sm'
                            : 'border-[#E4E4E7] bg-white/70 hover:border-[#A1A1AA]'
                        }`}
                      >
                        <span className="font-mono text-[11px] font-semibold text-[#DC2626] tabular-nums">
                          0{idx + 1}
                        </span>
                        <span className="mt-1 text-sm font-semibold text-[#111827] leading-snug">
                          {scene.title}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div key={activeScene.id} className="mt-4 border-t border-[#E4E4E7] pt-4 animate-character-zoom-in">
                  <p className="text-xs font-medium text-[#52525B]">{activeScene.setting}</p>
                  <p className="mt-1 text-sm leading-relaxed text-[#111827]">
                    {activeScene.caption}
                  </p>
                </div>
              </div>

              <div className="mt-5">
                <p className="text-xs font-semibold text-[#111827] mb-2">Characters:</p>
                <div className="flex flex-wrap items-center gap-2">
                  {activeRealm.keyCharacters.map((charName, cIdx) => (
                    <span
                      key={`${activeRealm.id}-${charName}`}
                      style={{ animationDelay: `${cIdx * 65}ms` }}
                      className="inline-flex items-center rounded-lg border border-[#E4E4E7] bg-white px-2.5 py-1 text-xs font-bold text-[#111827] shadow-xs animate-char-pop transition-transform duration-200 hover:scale-110 hover:border-[#DC2626] hover:text-[#DC2626]"
                    >
                      {charName}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-[#E4E4E7] pt-5">
              <p className="text-xs font-bold text-[#52525B] mb-3">
                Popular Comics from {activeRealm.name}
              </p>
              <div className="grid gap-3 sm:grid-cols-3">
                {realmComics.map((comic) => (
                  <button
                    key={comic.id}
                    type="button"
                    onClick={() => onSelectComic(comic)}
                    className="group flex items-center gap-3 rounded-xl border border-[#E4E4E7] bg-white p-2.5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:scale-[1.03] hover:border-[#111827] hover:shadow-md cursor-pointer"
                  >
                    {comic.coverImage && (
                      <div className="h-14 w-10 shrink-0 overflow-hidden rounded-md bg-[#FAFAFA]">
                        <img
                          src={comic.coverImage}
                          alt={comic.title}
                          loading="lazy"
                          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-115"
                        />
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-[#111827] truncate group-hover:text-[#DC2626]">
                        {comic.title}
                      </p>
                      <p className="font-mono text-xs text-[#52525B] tabular-nums">
                        {formatINR(comic.price)}
                      </p>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#52525B] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#DC2626]" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
