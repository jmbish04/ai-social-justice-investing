import React from 'react';

const statsData = [
  {
    label: 'Total Downloads',
    value: '28,482',
    change: '+5.2%',
  },
  {
    label: 'New Subscribers',
    value: '1,204',
    change: '+1.8%',
  },
  {
    label: 'Latest Episode Plays',
    value: '3,192',
    change: '+12.4%',
  },
];

export default function Stats() {
  return (
    <div className="flex flex-wrap gap-4 pt-8 pb-4">
      {statsData.map((stat, index) => (
        <div
          key={index}
          className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-xl p-6 border border-[#346548] bg-[#1a3827]/50"
        >
          <p className="text-[#93c8a9] text-base font-medium leading-normal">
            {stat.label}
          </p>
          <p className="text-white tracking-light text-2xl font-bold leading-tight">
            {stat.value}
          </p>
          <p className="text-[#0bda43] text-sm font-medium leading-normal">
            {stat.change}
          </p>
        </div>
      ))}
    </div>
  );
}