import React from 'react';

const recentActivityData = [
  {
    icon: 'publish',
    text: 'Episode 34 "The Future of AI" was published.',
    time: '2 hours ago',
  },
  {
    icon: 'comment',
    text: 'New comment on Episode 32 from ',
    author: 'Jane Doe',
    time: '5 hours ago',
  },
  {
    icon: 'file_upload',
    text: 'Audio file for "Interview with a Pro" was processed.',
    time: '1 day ago',
  },
  {
    icon: 'publish',
    text: 'Episode 33 "Minimalist Design Trends" was published.',
    time: '2 days ago',
  },
];

export default function RecentActivity() {
  return (
    <div>
      <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] pb-3 pt-5">
        Recent Activity
      </h2>
      <div className="flex flex-col gap-2 rounded-xl border border-[#346548] bg-[#1a3827]/50 p-4">
        {recentActivityData.map((activity, index) => (
          <div
            key={index}
            className="flex items-center gap-4 p-3 rounded-lg hover:bg-[#244733]/50"
          >
            <div className="flex items-center justify-center size-10 bg-[#244733] rounded-lg">
              <span className="material-symbols-outlined text-primary text-[24px]">
                {activity.icon}
              </span>
            </div>
            <div className="flex-1">
              <p className="text-white text-sm">
                {activity.text}
                {activity.author && (
                  <span className="font-semibold">{activity.author}</span>
                )}
                .
              </p>
            </div>
            <p className="text-xs text-[#93c8a9]">{activity.time}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
