import React from 'react';

const draftEpisodesData = [
  {
    title: 'Tech Trends in 2024',
    status: 'Draft',
    lastModified: '1 day ago',
  },
  {
    title: 'Marketing for Creatives',
    status: 'Scheduled',
    lastModified: '3 days ago',
  },
  {
    title: 'The Art of Storytelling',
    status: 'Draft',
    lastModified: '5 days ago',
  },
];

const getStatusBadge = (status: string) => {
  switch (status) {
    case 'Draft':
      return (
        <span className="text-xs text-yellow-400 bg-yellow-400/20 px-2 py-1 rounded-full">
          Draft
        </span>
      );
    case 'Scheduled':
      return (
        <span className="text-xs text-blue-400 bg-blue-400/20 px-2 py-1 rounded-full">
          Scheduled
        </span>
      );
    default:
      return null;
  }
};

export default function DraftEpisodes() {
  return (
    <div>
      <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] pb-3 pt-5">
        Draft Episodes
      </h2>
      <div className="flex flex-col gap-2 rounded-xl border border-[#346548] bg-[#1a3827]/50 p-4">
        {draftEpisodesData.map((episode, index) => (
          <div
            key={index}
            className="p-3 rounded-lg hover:bg-[#244733]/50"
          >
            <div className="flex justify-between items-center">
              <p className="text-white text-sm font-medium">{episode.title}</p>
              {getStatusBadge(episode.status)}
            </div>
            <p className="text-xs text-[#93c8a9] mt-1">
              Last modified: {episode.lastModified}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
