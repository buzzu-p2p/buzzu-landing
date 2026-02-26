import React, { useState, useEffect, useRef } from 'react';
import {
  LogoIcon, LightningIcon, CrownIcon,
  MicIcon, SoundIcon, SettingsIcon, MenuIcon
} from './Icons';
import SidebarList from './SidebarList';
import SettingsPopover from './SettingsPopover';

interface SidebarProps {
  activeTab: 'chat' | 'friends';
  setActiveTab: (tab: 'chat' | 'friends') => void;
  onProfileClick: (event: React.MouseEvent<HTMLButtonElement>) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, onProfileClick }) => {
  const [showSettings, setShowSettings] = useState(false);
  const settingsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (settingsRef.current && !settingsRef.current.contains(event.target as Node)) {
        setShowSettings(false);
      }
    };

    if (showSettings) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showSettings]);

  return (
    <>
      {/* Mobile Header Bar equivalent for sidebar presence */}
      <div className="flex h-12 w-full flex-row items-center justify-between lg:hidden absolute top-0 left-0 right-0 z-20 px-2 shadow-md bg-background">
        <div className="flex items-center">
          <span className="flex px-2 mt-1">
            <MenuIcon />
          </span>
        </div>
        <div className="flex-1 flex justify-end gap-1">
          {/* Mobile icons placeholders to match header in html */}
        </div>
      </div>

      <aside className="h-full flex flex-col w-62 bg-popover max-lg:hidden z-10 border-r border-border/10">
        <div className="w-full h-12 flex items-center px-4 mb-2">
          <a href="#" className="flex items-center gap-1">
            <LogoIcon className="h-8 w-auto" />
          </a>
        </div>

        <div className="w-62 flex-1 min-h-0 overflow-hidden flex flex-col">
          <SidebarList activeTab={activeTab} setActiveTab={setActiveTab} />
        </div>

        {/* Footer */}
        <div className="flex-shrink-0 bg-panel px-1 relative z-10 pt-1">
          {/* Mobile Premium Button */}
          <button className="inline-flex sm:hidden disabled:select-none items-center rounded-md text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:bg-primary/90 h-10 py-2 mt-1.5 w-full justify-start bg-gradient-to-r from-pink-700 via-red-500 to-orange-500 px-2 text-brightness">
            <LightningIcon className="mr-2 h-5 w-5" /> Get Premium
          </button>

          {/* Desktop Premium Card */}
          <div className="relative hidden flex-col justify-end pt-6 sm:flex select-text dark:text-foreground text-background mb-1">
            <CrownIcon className="absolute -top-1.5 bottom-10 left-0 right-0 z-10 mx-auto" />
            <div className="rounded-lg relative w-56 justify-end self-center bg-gradient-to-tl from-indigo-700 to-purple-700 p-2 px-2 text-center mt-6">
              <div className="text-md mt-6 font-bold"></div>
              <p className="pb-2 pt-2 text-xs text-white">Unlock chat filters, Send and recieve images and videos and more!</p>
              <button className="group relative inline-flex w-full items-center justify-center overflow-hidden rounded-md p-0.5 font-bold">
                <span className="absolute h-full w-full bg-gradient-to-br from-[#ff8a05] via-[#ff5478] to-[#ff00c6] group-hover:from-[#ff00c6] group-hover:via-[#ff5478] group-hover:to-[#ff8a05]"></span>
                <span className="duration-400 relative w-full rounded-md bg-gray-900 py-1 transition-all ease-out group-hover:bg-opacity-0">
                  <span className="relative text-sm text-white flex items-center justify-center">Get Premium</span>
                </span>
              </button>
            </div>
          </div>

          <div className="shrink-0 bg-border h-[1px] w-full my-1.5"></div>

          {/* User Profile */}
          <div className="flex flex-row items-center gap-0.5 rounded-sm pb-1">
            <button onClick={onProfileClick} className="disabled:select-none rounded-md text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground h-10 inline-flex grow items-center justify-start gap-2 p-1">
              <div className="relative">
                <span className="flex shrink-0 overflow-hidden relative h-8 w-8 rounded-full">
                  <img className="aspect-square h-full w-full" alt="brand-new olive" src="https://api.dicebear.com/5.x/thumbs/png?shapeColor=FD8A8A,F1F7B5,82AAE3,9EA1D4,A084CA,EBC7E8,A7D2CB,F07DEA,EC7272,FFDBA4,59CE8F,ABC270,FF74B1,31C6D4&backgroundColor=554994,594545,495579,395144,3F3B6C,2B3A55,404258,344D67&translateY=5&&seed=698a1c9eebb5a312f8caacd9&scale=110&eyesColor=000000,ffffff&faceOffsetY=0&size=80" />
                </span>
                <div className="absolute rounded-full ring-2 ring-zinc-700 h-2 w-2 bottom-0 right-0 mr-[1px] mb-[1px] bg-success"></div>
              </div>
              <div className="flex w-20 flex-col items-start justify-around self-center">
                <span className="w-full text-start truncate text-sm font-bold leading-4">brand-new olive</span>
                <span className="text-xs leading-3">Free</span>
              </div>
            </button>
            <button className="inline-flex disabled:select-none items-center justify-center rounded-md text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground w-8 h-8">
              <MicIcon />
            </button>
            <button className="inline-flex disabled:select-none items-center justify-center rounded-md text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground w-8 h-8">
              <SoundIcon />
            </button>
            <div className="relative w-10" ref={settingsRef}>
              <button
                onClick={() => setShowSettings(!showSettings)}
                className="inline-flex disabled:select-none items-center justify-center rounded-md text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground h-10 w-10"
              >
                <SettingsIcon />
              </button>
              {showSettings && <SettingsPopover />}
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;