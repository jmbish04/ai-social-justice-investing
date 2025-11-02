import React from 'react';
import { Link } from 'react-router-dom';
import Stats from '../ui/Stats';
import RecentActivity from '../ui/RecentActivity';
import DraftEpisodes from '../ui/DraftEpisodes';

export default function HomePage() {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col">
      <div className="flex h-full min-h-screen">
        {/* SideNavBar */}
        <aside className="flex w-64 flex-col justify-between border-r border-slate-200/10 bg-[#112218] p-4">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3 px-2 py-2">
              <div
                className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10"
                data-alt="PodPulse logo gradient"
                style={{
                  backgroundImage:
                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDx7m_SjDzEprCakEXmtRcEXUcSPQobQ9TGrjrocsRcrVk_g1iznNp7soJQfm-DVgnnRVNiAb03rWxujxcl5jkuvyeDK_Mu5e1yYJgxakQfSq8twixFKwGKXwmxyAjGQTdRaoegElG4WNAdE1ldS1LBZ6_tZOOttbZYfcYGRXXjkGM-euf1LXUFWarjb3-jCXttLAgG-U4elap_4X5nEQCW9FPmmWnl3691E6wQKvMwilpDTRz4BzbN2XxBgoWrjGgU9Jp9wUhatbw")',
                }}
              ></div>
              <div className="flex flex-col">
                <h1 className="text-white text-base font-medium leading-normal">
                  PodPulse
                </h1>
                <p className="text-[#93c8a9] text-sm font-normal leading-normal">
                  Podcast Manager
                </p>
              </div>
            </div>
            <nav className="flex flex-col gap-2 mt-4">
              <Link
                className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-[#244733]/50 transition-colors duration-200"
                to="/"
              >
                <span className="material-symbols-outlined text-white text-[24px]">
                  dashboard
                </span>
                <p className="text-white text-sm font-medium leading-normal">
                  Dashboard
                </p>
              </Link>
              <Link
                className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-[#244733]/50 transition-colors duration-200"
                to="/episodes"
              >
                <span className="material-symbols-outlined text-white text-[24px]">
                  mic
                </span>
                <p className="text-white text-sm font-medium leading-normal">
                  Episodes
                </p>
              </Link>
              <a
                className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-[#244733]/50 transition-colors duration-200"
                href="#"
              >
                <span className="material-symbols-outlined text-white text-[24px]">
                  pie_chart
                </span>
                <p className="text-white text-sm font-medium leading-normal">
                  Analytics
                </p>
              </a>
              <a
                className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-[#244733]/50 transition-colors duration-200"
                href="#"
              >
                <span className="material-symbols-outlined text-white text-[24px]">
                  folder
                </span>
                <p className="text-white text-sm font-medium leading-normal">
                  Media Library
                </p>
              </a>
              <a
                className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-[#244733]/50 transition-colors duration-200"
                href="#"
              >
                <span className="material-symbols-outlined text-white text-[24px]">
                  settings
                </span>
                <p className="text-white text-sm font-medium leading-normal">
                  Settings
                </p>
              </a>
            </nav>
          </div>
          <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-[#112218] text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 transition-colors duration-200">
            <span className="truncate">+ New Episode</span>
          </button>
        </aside>
        {/* Main Content */}
        <div className="flex flex-1 flex-col">
          {/* TopNavBar */}
          <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-b-[#244733] px-10 py-3">
            <label className="flex flex-col min-w-40 !h-10 max-w-64">
              <div className="flex w-full flex-1 items-stretch rounded-lg h-full">
                <div className="text-[#93c8a9] flex border-none bg-[#244733] items-center justify-center pl-4 rounded-l-lg border-r-0">
                  <span className="material-symbols-outlined text-[24px]">
                    search
                  </span>
                </div>
                <input
                  className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-0 border-none bg-[#244733] focus:border-none h-full placeholder:text-[#93c8a9] px-4 rounded-l-none border-l-0 pl-2 text-base font-normal leading-normal"
                  placeholder="Search"
                  value=""
                />
              </div>
            </label>
            <div className="flex flex-1 justify-end gap-4 items-center">
              <button className="relative flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 bg-[#244733] text-white gap-2 text-sm font-bold leading-normal tracking-[0.015em] min-w-0 px-2.5 hover:bg-[#244733]/80 transition-colors duration-200">
                <span className="material-symbols-outlined text-white text-[20px]">
                  notifications
                </span>
                <div className="absolute top-1.5 right-1.5 size-2 bg-[#f5a623] rounded-full"></div>
              </button>
              <div
                className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10"
                data-alt="User avatar of Alex"
                style={{
                  backgroundImage:
                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuACGFxEOrP7MEczxi2B8-nRoVcfVIV6rKcpK-OHEv5xZy98ubCfZYOJhjZYMZz71eOXLyLIsXws0EKia20VovRJH3931yRs73YuZ-FtuHUO26xxEc7CfvJtkC-_PiYWhGLPRe4AJULfviFxELpMLwE2v11QNq_Dm2tfE_l7kxqlfPRbNOU9Lxs2PKAwOJl0KAvoEY9YcYXZTmJqciiFV7cG5tEun-FdehzfSIeh_4Lp2B8AyZKJl_K-i7W3E50gKIt3npxC4lZN8_o")',
                }}
              ></div>
            </div>
          </header>
          <main className="flex-1 overflow-y-auto p-10">
            {/* PageHeading */}
            <div className="flex flex-wrap justify-between gap-3">
              <div className="flex min-w-72 flex-col gap-2">
                <p className="text-white text-4xl font-black leading-tight tracking-[-0.033em]">
                  Welcome back, Alex
                </p>
                <p className="text-[#93c8a9] text-base font-normal leading-normal">
                  Here's what's happening with your podcasts today.
                </p>
              </div>
            </div>
            <Stats />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-6">
              <div className="lg:col-span-2">
                <RecentActivity />
              </div>
              <div>
                <DraftEpisodes />
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}