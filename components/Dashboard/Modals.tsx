import React, { useState, useEffect, useRef } from 'react';
import { UserIcon } from './Icons';

interface ModalProps {
  onClose: () => void;
}

// --- Interests Modal ---
export const InterestsModal: React.FC<ModalProps> = ({ onClose }) => {
  const [matchEnabled, setMatchEnabled] = useState(true);
  const [selectedDuration, setSelectedDuration] = useState('30s');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div
        role="dialog"
        id="radix-_r_8g_"
        aria-describedby="radix-_r_8i_"
        aria-labelledby="radix-_r_8h_"
        data-state="open"
        className="fixed left-[50%] sm:top-[50%] max-sm:bottom-0 z-50 grid w-full translate-x-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 sm:data-[state=closed]:zoom-out-95 sm:data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=open]:slide-in-from-left-1/2 sm:data-[state=closed]:slide-out-to-top-[48%] data-[state=closed]:slide-out-to-bottom-[48%] sm:data-[state=open]:slide-in-from-top-[48%] data-[state=open]:slide-in-from-bottom-[48%] sm:max-w-lg sm:translate-y-[-50%] sm:rounded-lg md:w-full select-text"
        tabIndex={-1}
        style={{ pointerEvents: 'auto' }}
      >
        <div className="flex flex-col space-y-1.5 text-center sm:text-left">
          <h2 id="radix-_r_8h_" className="font-semibold tracking-tight flex flex-row text-start gap-2 text-2xl">Manage Interests</h2>
          <p id="radix-_r_8i_" className="text-sm text-muted-foreground text-start">Add and remove interests to help us find better matches for you.</p>
        </div>
        <div className="w-full flex flex-row justify-between font-semibold bg-card p-2 rounded-md">
          Match with interests
          <button
            type="button"
            role="switch"
            aria-checked={matchEnabled}
            data-state={matchEnabled ? "checked" : "unchecked"}
            value="on"
            className="peer inline-flex h-[24px] w-[44px] shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-placeholder"
            onClick={() => setMatchEnabled(!matchEnabled)}
          >
            <span
              data-state={matchEnabled ? "checked" : "unchecked"}
              className="pointer-events-none relative block h-5 w-5 rounded-full bg-primary-foreground data-[state=unchecked]:bg-foreground shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0 [&>*]:data-[state=checked]:text-primary [&>*]:data-[state=unchecked]:text-placeholder [&>*:first-child]:data-[state=unchecked]:block [&>*:first-child]:data-[state=checked]:hidden [&>*:last-child]:data-[state=unchecked]:hidden [&>*:last-child]:data-[state=checked]:block"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-x w-4 h-4 absolute inset-0 m-auto" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check w-4 h-4 absolute inset-0 m-auto" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
            </span>
          </button>
        </div>
        <div>
          <div className="flex flex-wrap gap-2 bg-muted rounded-md p-2 py-4 mb-4">
            <input className="w-32 select-auto sm:text-sm text-sm rounded-md bg-popover dark:bg-placeholder p-1 focus-visible:outline-none inline-flex" maxLength={32} placeholder="Add an interest..." type="text" />
          </div>
          <div className="flex flex-col gap-2.5 pt-2.5 pr-2 bg-card py-3 rounded-md px-2">
            <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 inline-flex items-center gap-1 space-y-1" htmlFor="necessary">
              Max Wait Duration
              <span className="max-lg:hidden" data-state="closed">
                <svg xmlns="http://www.w3.org/2000/svg" width="16.5" height="16.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-question-mark cursor-pointer focus:outline-primary max-lg:hidden" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><path d="M12 17h.01"></path></svg>
              </span>
            </label>
            <div role="radiogroup" aria-required="false" dir="ltr" className="flex flex-row gap-1.5 sm:gap-3" tabIndex={0} style={{ outline: 'none' }}>
              <div className="flex-shrink-0 flex-wrap">
                <button
                  type="button"
                  role="radio"
                  aria-checked={selectedDuration === '5s'}
                  data-state={selectedDuration === '5s' ? "checked" : "unchecked"}
                  value="5s"
                  className="aspect-square h-4 w-4 rounded-full border border-primary text-primary ring-offset-background focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 peer sr-only"
                  id="5s"
                  tabIndex={-1}
                  data-radix-collection-item=""
                  onClick={() => setSelectedDuration('5s')}
                >
                  <span data-state={selectedDuration === '5s' ? "checked" : "unchecked"} className="flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle h-2.5 w-2.5 fill-current text-current" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle></svg>
                  </span>
                </button>
                <label
                  className="peer-disabled:cursor-not-allowed peer-disabled:opacity-70 inline-flex disabled:select-none items-center justify-center text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-9 rounded-md px-3 cursor-pointer peer-data-[state=checked]:text-primary-foreground peer-data-[state=checked]:bg-primary [&:has([data-state=checked])]:bg-primary [&:has([data-state=checked])]:text-primary-foreground"
                  htmlFor="5s"
                  onClick={() => setSelectedDuration('5s')}
                >
                  5 sec
                </label>
              </div>
              <div className="flex-shrink-0 flex-wrap">
                <button
                  type="button"
                  role="radio"
                  aria-checked={selectedDuration === '10s'}
                  data-state={selectedDuration === '10s' ? "checked" : "unchecked"}
                  value="10s"
                  className="aspect-square h-4 w-4 rounded-full border border-primary text-primary ring-offset-background focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 peer sr-only"
                  id="10s"
                  tabIndex={-1}
                  data-radix-collection-item=""
                  onClick={() => setSelectedDuration('10s')}
                >
                  <span data-state={selectedDuration === '10s' ? "checked" : "unchecked"} className="flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle h-2.5 w-2.5 fill-current text-current" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle></svg>
                  </span>
                </button>
                <label
                  className="peer-disabled:cursor-not-allowed peer-disabled:opacity-70 inline-flex disabled:select-none items-center justify-center text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-9 rounded-md px-3 cursor-pointer peer-data-[state=checked]:text-primary-foreground peer-data-[state=checked]:bg-primary [&:has([data-state=checked])]:bg-primary [&:has([data-state=checked])]:text-primary-foreground"
                  htmlFor="10s"
                  onClick={() => setSelectedDuration('10s')}
                >
                  10 sec
                </label>
              </div>
              <div className="flex-shrink-0 flex-wrap">
                <button
                  type="button"
                  role="radio"
                  aria-checked={selectedDuration === '30s'}
                  data-state={selectedDuration === '30s' ? "checked" : "unchecked"}
                  value="30s"
                  className="aspect-square h-4 w-4 rounded-full border border-primary text-primary ring-offset-background focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 peer sr-only"
                  id="30s"
                  tabIndex={-1}
                  data-radix-collection-item=""
                  onClick={() => setSelectedDuration('30s')}
                >
                  <span data-state={selectedDuration === '30s' ? "checked" : "unchecked"} className="flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle h-2.5 w-2.5 fill-current text-current" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle></svg>
                  </span>
                </button>
                <label
                  className="peer-disabled:cursor-not-allowed peer-disabled:opacity-70 inline-flex disabled:select-none items-center justify-center text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-9 rounded-md px-3 cursor-pointer peer-data-[state=checked]:text-primary-foreground peer-data-[state=checked]:bg-primary [&:has([data-state=checked])]:bg-primary [&:has([data-state=checked])]:text-primary-foreground"
                  htmlFor="30s"
                  onClick={() => setSelectedDuration('30s')}
                >
                  30 sec
                </label>
              </div>
              <div>
                <button
                  type="button"
                  role="radio"
                  aria-checked={selectedDuration === '10m'}
                  data-state={selectedDuration === '10m' ? "checked" : "unchecked"}
                  value="10m"
                  className="aspect-square h-4 w-4 rounded-full border border-primary text-primary ring-offset-background focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 peer sr-only"
                  id="10m"
                  tabIndex={-1}
                  data-radix-collection-item=""
                  onClick={() => setSelectedDuration('10m')}
                >
                  <span data-state={selectedDuration === '10m' ? "checked" : "unchecked"} className="flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle h-2.5 w-2.5 fill-current text-current" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle></svg>
                  </span>
                </button>
                <label
                  className="peer-disabled:cursor-not-allowed peer-disabled:opacity-70 inline-flex disabled:select-none items-center justify-center text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-9 rounded-md px-3 cursor-pointer peer-data-[state=checked]:text-primary-foreground peer-data-[state=checked]:bg-primary [&:has([data-state=checked])]:bg-primary [&:has([data-state=checked])]:text-primary-foreground"
                  htmlFor="10m"
                  onClick={() => setSelectedDuration('10m')}
                >
                  Forever
                </label>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col-reverse max-md:gap-3 sm:flex-row sm:justify-end sm:space-x-2">
          <button onClick={onClose} className="inline-flex disabled:select-none items-center justify-center rounded-md text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-secondary text-secondary-foreground hover:bg-secondary/80 h-10 px-4 py-2">
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

// --- Profile Popover (Modal) ---
interface ProfilePopoverProps extends ModalProps {
  triggerRef?: HTMLElement;
  onEditProfile: () => void;
}

export const ProfilePopover: React.FC<ProfilePopoverProps> = ({ onClose, onEditProfile }) => {
  return (
    <>
      <div
        data-state="open"
        className="fixed inset-0 z-50 bg-overlay/70 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        role="dialog"
        id="radix-_r_61_"
        aria-describedby="radix-_r_63_"
        aria-labelledby="radix-_r_62_"
        data-state="open"
        className="fixed left-[50%] sm:top-[50%] max-sm:bottom-0 z-50 grid w-full translate-x-[-50%] gap-4 border shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 sm:data-[state=closed]:zoom-out-95 sm:data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=open]:slide-in-from-left-1/2 sm:data-[state=closed]:slide-out-to-top-[48%] data-[state=closed]:slide-out-to-bottom-[48%] sm:data-[state=open]:slide-in-from-top-[48%] data-[state=open]:slide-in-from-bottom-[48%] sm:translate-y-[-50%] sm:rounded-lg md:w-full select-text bg-transparent sm:max-w-[300px] p-0 border-none outline-none"
        tabIndex={-1}
        style={{ pointerEvents: 'auto' }}
      >
        <div className="bg-popover mt-1 sm:-mt-1 rounded-t-lg sm:rounded-lg relative pb-1 max-h-[75vh] overflow-y-auto">
          <div>
            <div className="space-y-1.5 text-center sm:text-left flex flex-col items-center rounded-t-lg justify-center gap-2 px-2 py-4 bg-muted h-24 relative">
            </div>
            <div className="absolute top-0 my-16 left-0 right-0 mx-auto inline-block w-min">
              <span className="flex shrink-0 overflow-hidden relative h-16 w-16 rounded-3xl ring-2 ring-popover">
                <img className="aspect-square h-full w-full" alt="brand-new olive" src="https://api.dicebear.com/5.x/thumbs/png?shapeColor=FD8A8A,F1F7B5,82AAE3,9EA1D4,A084CA,EBC7E8,A7D2CB,F07DEA,EC7272,FFDBA4,59CE8F,ABC270,FF74B1,31C6D4&backgroundColor=554994,594545,495579,395144,3F3B6C,2B3A55,404258,344D67&translateY=5&&seed=698a1c9eebb5a312f8caacd9&scale=110&eyesColor=000000,ffffff&faceOffsetY=0&size=80" />
              </span>
            </div>
            <div>
              <div className="bg-action rounded-md my-2.5 mx-5 flex items-center justify-center flex-col overflow-y-auto">
                <span className="flex items-center gap-1 font-semibold w-full justify-center mt-8 text-brightness">brand-new olive</span>
                <div className="flex flex-col items-center justify-center px-2 pb-4 w-full">
                  <code className="text-muted-foreground rounded-md text-xs">ID:698a1c9eebb5a312f8caacd9</code>
                  <div data-orientation="horizontal" role="none" className="shrink-0 h-[1px] w-full mt-2 bg-border/40"></div>
                  <div className="mt-2 w-full flex items-center justify-center rounded-md">
                    <button
                      onClick={onEditProfile}
                      className="inline-flex disabled:select-none items-center justify-center text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-9 rounded-md px-3 w-full"
                    >
                      Edit Profile
                    </button>
                  </div>
                </div>
              </div>
              <div className="bg-action rounded-md py-2.5 my-2.5 mx-5 flex items-center justify-center flex-col px-2">
                <div className="mb-1 text-xs text-brightness/90 font-bold uppercase">Chitchat JOIN DATE</div>
                <div className="text-xs">09/02/2026</div>
                <div className="text-xs text-brightness/90 mt-3 mb-1 font-bold uppercase">Interests</div>
                <div className="mt-1 w-full max-w-xs rounded-md bg-panel px-4 py-2 text-center cursor-default max-h-64 overflow-y-auto scrollbar-thin scrollbar-t !px-6">
                  <div id="parent" className="relative">
                    <div className="">
                      <div className="inline-flex items-center justify-center px-2.5 py-1 text-sm font-medium rounded-full my-2 mr-1 bg-placeholder" color="secondary">No interests</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

// --- Settings Modal ---
export const SettingsModal: React.FC<ModalProps> = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState('Profile');
  const tabs = ['Profile', 'Account', 'Privacy', 'Preferences', 'Blocked'];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div role="dialog" id="radix-_r_6d_" aria-describedby="radix-_r_6f_" aria-labelledby="radix-_r_6e_" data-state="open" className="fixed left-[50%] sm:top-[50%] max-sm:bottom-0 z-50 w-full translate-x-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 sm:data-[state=closed]:zoom-out-95 sm:data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=open]:slide-in-from-left-1/2 sm:data-[state=closed]:slide-out-to-top-[48%] data-[state=closed]:slide-out-to-bottom-[48%] sm:data-[state=open]:slide-in-from-top-[48%] data-[state=open]:slide-in-from-bottom-[48%] sm:max-w-lg sm:translate-y-[-50%] sm:rounded-lg md:w-full select-text md:min-w-[620px] md:h-[450px] flex flex-col max-md:px-3.5 border-none" tabIndex={-1} style={{ pointerEvents: 'auto' }}>
        <div className="flex flex-col space-y-1.5 text-center sm:text-left">
          <h2 id="radix-_r_6e_" className="text-lg font-semibold leading-none tracking-tight">Settings</h2>
        </div>

        {/* Mobile Navigation */}
        <nav className="w-full flex-row gap-2 flex md:hidden">
          <div dir="ltr" data-orientation="horizontal" className="h-[400px] overflow-auto max-md:gap-2.5 max-md:content-start max-md:flex max-md:flex-wrap max-md:justify-center ">
            <div role="tablist" aria-orientation="horizontal" className="h-10 items-center rounded-md bg-muted p-1 text-muted-foreground overflow-x-auto flex justify-normal" tabIndex={0} data-orientation="horizontal" style={{ outline: 'none' }}>
              {tabs.map(tab => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab}
                  data-state={activeTab === tab ? "active" : "inactive"}
                  className="inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm"
                  tabIndex={-1}
                  data-orientation="horizontal"
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>
            {activeTab === 'Profile' && (
              <div data-state="active" data-orientation="horizontal" role="tabpanel" className="mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 w-full">
                <div className="flex flex-col w-full">
                  <label className="text-sm font-bold text-card-foreground" htmlFor="_r_1as_"> Avatar </label>
                  <div className="flex w-full gap-1 min-w-full justify-between items-center py-1 pb-2">
                    <span className="relative flex shrink-0 overflow-hidden rounded-full w-16 h-16">
                      <img className="aspect-square h-full w-full" alt="brand-new olive" src="https://api.dicebear.com/5.x/thumbs/png?shapeColor=FD8A8A,F1F7B5,82AAE3,9EA1D4,A084CA,EBC7E8,A7D2CB,F07DEA,EC7272,FFDBA4,59CE8F,ABC270,FF74B1,31C6D4&backgroundColor=554994,594545,495579,395144,3F3B6C,2B3A55,404258,344D67&translateY=5&&seed=698a1c9eebb5a312f8caacd9&scale=110&eyesColor=000000,ffffff&faceOffsetY=0&size=80" />
                    </span>
                    <div className="flex flex-row gap-1">
                      <button className="inline-flex disabled:select-none items-center justify-center text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-secondary text-secondary-foreground hover:bg-secondary/80 h-9 rounded-md px-3">Change</button>
                      <button className="inline-flex disabled:select-none items-center justify-center text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 underline-offset-4 hover:underline h-9 rounded-md px-3 text-brightness">Remove</button>
                    </div>
                    <input className="hidden" id="_r_1as_" type="file" />
                  </div>
                  <span className="text-xs text-card-foreground">Avatars are reviewed before displaying. Do not upload inappropriate avatars. Limit: 3 changes daily. Max 8MB.</span>
                </div>
                <div data-orientation="horizontal" role="none" className="shrink-0 bg-border h-[1px] w-full my-2.5"></div>
                <span className="text-sm font-bold text-card-foreground">Banner</span>
                <div className="flex flex-row gap-2 items-center">
                  <div className="flex items-center flex-col gap-0.5">
                    <button className="disabled:select-none items-center justify-center text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground h-12 w-14 rounded-md bg-muted relative flex flex-col p-0 m-0" style={{ backgroundColor: 'rgb(91, 33, 182)' }}>
                      <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 20 20" aria-hidden="true" className="absolute right-0 top-0 mr-1 mt-1" color="white" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg" style={{ color: 'white' }}><path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z"></path></svg>
                    </button>
                    <span className="text-xs">Simple</span>
                  </div>
                  <div>
                    <div className="flex items-center flex-col gap-0.5">
                      <button className="disabled:select-none items-center justify-center text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground h-12 w-14 rounded-md bg-muted relative flex flex-col p-0 m-0" style={{ backgroundImage: 'linear-gradient(45deg, rgb(213, 63, 140), rgb(79, 70, 229))' }}>
                      </button>
                      <span className="text-xs">Gradient</span>
                    </div>
                  </div>
                </div>
                <div data-orientation="horizontal" role="none" className="shrink-0 bg-border h-[1px] w-full my-2.5"></div>
                <div className="relative flex w-full basis-0 flex-col gap-1 min-w-full">
                  <form className="space-y-6">
                    <input hidden autoComplete="username" type="text" />
                    <div className="space-y-2">
                      <label className="peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-xs font-bold text-card-foreground" htmlFor="_r_1au_-form-item">USERNAME</label>
                      <div className="flex flex-col !mt-1" id="_r_1au_-form-item">
                        <div className="w-full flex flex-row items-center justify-between">
                          <span className="text-brightness/65">brand-new olive</span>
                          <button className="inline-flex disabled:select-none items-center justify-center text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-secondary text-secondary-foreground hover:bg-secondary/80 h-9 rounded-md px-3" type="button">Edit</button>
                        </div>
                      </div>
                      <p className="text-muted-foreground text-xs">You have <b>3</b> name changes left for today.</p>
                    </div>
                  </form>
                </div>
                <div data-orientation="horizontal" role="none" className="shrink-0 bg-border h-[1px] w-full my-2.5"></div>
                <label className="text-sm font-bold text-card-foreground"> INTERESTS (ON)</label>
                <div className="relative flex w-full basis-0 flex-row items-center justify-between gap-1 min-w-full">
                  <label className="text-xs text-muted-foreground">You have 0 interests</label>
                  <button className="inline-flex disabled:select-none items-center justify-center text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-secondary text-secondary-foreground hover:bg-secondary/80 h-9 rounded-md px-3">Edit</button>
                </div>
              </div>
            )}
            {/* Placeholders for other mobile tabs content could go here, but omitted for brevity based on requirement to focus on Profile structure */}
          </div>
        </nav>

        {/* Desktop Navigation */}
        <div className="flex-row gap-4 overflow-y-hidden py-1.5 hidden select-text md:flex">
          <nav className="flex [&>button]:w-full [&>button]:gap-2 [&>button]:justify-start flex-col gap-1.5">
            <button onClick={() => setActiveTab('Profile')} className={`inline-flex disabled:select-none items-center justify-center rounded-md text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-10 px-4 py-2 ${activeTab === 'Profile' ? 'bg-secondary text-secondary-foreground hover:bg-secondary/80' : 'hover:bg-accent hover:text-accent-foreground'}`}>
              <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-user" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>Profile
            </button>
            <button onClick={() => setActiveTab('Account')} className={`inline-flex disabled:select-none items-center justify-center rounded-md text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-10 px-4 py-2 ${activeTab === 'Account' ? 'bg-secondary text-secondary-foreground hover:bg-secondary/80' : 'hover:bg-accent hover:text-accent-foreground'}`}>
              <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-cog" aria-hidden="true"><path d="M11 10.27 7 3.34"></path><path d="m11 13.73-4 6.93"></path><path d="M12 22v-2"></path><path d="M12 2v2"></path><path d="M14 12h8"></path><path d="m17 20.66-1-1.73"></path><path d="m17 3.34-1 1.73"></path><path d="M2 12h2"></path><path d="m20.66 17-1.73-1"></path><path d="m20.66 7-1.73 1"></path><path d="m3.34 17 1.73-1"></path><path d="m3.34 7 1.73 1"></path><circle cx="12" cy="12" r="2"></circle><circle cx="12" cy="12" r="8"></circle></svg>Account
            </button>
            <button onClick={() => setActiveTab('Privacy')} className={`inline-flex disabled:select-none items-center justify-center rounded-md text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-10 px-4 py-2 ${activeTab === 'Privacy' ? 'bg-secondary text-secondary-foreground hover:bg-secondary/80' : 'hover:bg-accent hover:text-accent-foreground'}`}>
              <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path></svg>Privacy
            </button>
            <button onClick={() => setActiveTab('Preferences')} className={`inline-flex disabled:select-none items-center justify-center rounded-md text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-10 px-4 py-2 ${activeTab === 'Preferences' ? 'bg-secondary text-secondary-foreground hover:bg-secondary/80' : 'hover:bg-accent hover:text-accent-foreground'}`}>
              <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-settings2 lucide-settings-2" aria-hidden="true"><path d="M14 17H5"></path><path d="M19 7h-9"></path><circle cx="17" cy="17" r="3"></circle><circle cx="7" cy="7" r="3"></circle></svg>Preferences
            </button>
            <button onClick={() => setActiveTab('Blocked')} className={`inline-flex disabled:select-none items-center justify-center rounded-md text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-10 px-4 py-2 ${activeTab === 'Blocked' ? 'bg-secondary text-secondary-foreground hover:bg-secondary/80' : 'hover:bg-accent hover:text-accent-foreground'}`}>
              <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-ban" aria-hidden="true"><path d="M4.929 4.929 19.07 19.071"></path><circle cx="12" cy="12" r="10"></circle></svg>Blocked
            </button>
          </nav>
          <div dir="ltr" className="relative overflow-hidden pr-3 w-full [&>*]:pb-1 [&>*]:pr-1" style={{ position: 'relative', '--radix-scroll-area-corner-width': '0px', '--radix-scroll-area-corner-height': '0px' } as React.CSSProperties}>
            <div data-radix-scroll-area-viewport="" className="h-full w-full rounded-[inherit]" style={{ overflow: 'hidden scroll' }}>
              <div style={{ minWidth: '100%', display: 'table' }}>
                {activeTab === 'Profile' && (
                  <>
                    <div className="flex flex-col w-full">
                      <label className="text-sm font-bold text-card-foreground" htmlFor="_r_1av_"> Avatar </label>
                      <div className="flex w-full gap-1 min-w-full justify-between items-center py-1 pb-2">
                        <span className="relative flex shrink-0 overflow-hidden rounded-full w-16 h-16">
                          <img className="aspect-square h-full w-full" alt="brand-new olive" src="https://api.dicebear.com/5.x/thumbs/png?shapeColor=FD8A8A,F1F7B5,82AAE3,9EA1D4,A084CA,EBC7E8,A7D2CB,F07DEA,EC7272,FFDBA4,59CE8F,ABC270,FF74B1,31C6D4&backgroundColor=554994,594545,495579,395144,3F3B6C,2B3A55,404258,344D67&translateY=5&&seed=698a1c9eebb5a312f8caacd9&scale=110&eyesColor=000000,ffffff&faceOffsetY=0&size=80" />
                        </span>
                        <div className="flex flex-row gap-1">
                          <button className="inline-flex disabled:select-none items-center justify-center text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-secondary text-secondary-foreground hover:bg-secondary/80 h-9 rounded-md px-3">Change</button>
                          <button className="inline-flex disabled:select-none items-center justify-center text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 underline-offset-4 hover:underline h-9 rounded-md px-3 text-brightness">Remove</button>
                        </div>
                        <input className="hidden" id="_r_1av_" type="file" />
                      </div>
                      <span className="text-xs text-card-foreground">Avatars are reviewed before displaying. Do not upload inappropriate avatars. Limit: 3 changes daily. Max 8MB.</span>
                    </div>
                    <div data-orientation="horizontal" role="none" className="shrink-0 bg-border h-[1px] w-full my-2.5"></div>
                    <span className="text-sm font-bold text-card-foreground">Banner</span>
                    <div className="flex flex-row gap-2 items-center">
                      <div className="flex items-center flex-col gap-0.5">
                        <button className="disabled:select-none items-center justify-center text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground h-12 w-14 rounded-md bg-muted relative flex flex-col p-0 m-0" style={{ backgroundColor: 'rgb(91, 33, 182)' }}>
                          <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 20 20" aria-hidden="true" className="absolute right-0 top-0 mr-1 mt-1" color="white" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg" style={{ color: 'white' }}><path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z"></path></svg>
                          <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 20 20" aria-hidden="true" className="absolute right-0 top-0 mr-1 mt-1" color="white" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg" style={{ color: 'white' }}><path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z"></path></svg>
                        </button>
                        <span className="text-xs">Simple</span>
                      </div>
                      <div>
                        <div className="flex items-center flex-col gap-0.5">
                          <button className="disabled:select-none items-center justify-center text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground h-12 w-14 rounded-md bg-muted relative flex flex-col p-0 m-0" style={{ backgroundImage: 'linear-gradient(45deg, rgb(213, 63, 140), rgb(79, 70, 229))' }}>
                            <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 20 20" aria-hidden="true" className="text-brightness" height="15" width="15" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2 17.5 9.134a1 1 0 010 1.732l-3.354 1.935-1.18 4.455a1 1 0 01-1.933 0L9.854 12.8 6.5 10.866a1 1 0 010-1.732l3.354-1.935 1.18-4.455A1 1 0 0112 2z" clipRule="evenodd"></path></svg>
                            <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 20 20" aria-hidden="true" className="absolute right-0 top-0 mr-1 mt-1" color="white" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg" style={{ color: 'white' }}><path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z"></path></svg>
                            <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 20 20" aria-hidden="true" className="absolute right-0 top-0 mr-1 mt-1" color="white" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg" style={{ color: 'white' }}><path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z"></path></svg>
                          </button>
                          <span className="text-xs">Gradient</span>
                        </div>
                      </div>
                    </div>
                    <div data-orientation="horizontal" role="none" className="shrink-0 bg-border h-[1px] w-full my-2.5"></div>
                    <div className="relative flex w-full basis-0 flex-col gap-1 min-w-full">
                      <form className="space-y-6">
                        <input hidden autoComplete="username" type="text" />
                        <div className="space-y-2">
                          <label className="peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-xs font-bold text-card-foreground" htmlFor="_r_1b1_-form-item">USERNAME</label>
                          <div className="flex flex-col !mt-1" id="_r_1b1_-form-item">
                            <div className="w-full flex flex-row items-center justify-between">
                              <span className="text-brightness/65">brand-new olive</span>
                              <button className="inline-flex disabled:select-none items-center justify-center text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-secondary text-secondary-foreground hover:bg-secondary/80 h-9 rounded-md px-3" type="button">Edit</button>
                            </div>
                          </div>
                          <p className="text-muted-foreground text-xs">You have <b>3</b> name changes left for today.</p>
                        </div>
                      </form>
                    </div>
                    <div data-orientation="horizontal" role="none" className="shrink-0 bg-border h-[1px] w-full my-2.5"></div>
                    <label className="text-sm font-bold text-card-foreground"> INTERESTS (ON)</label>
                    <div className="relative flex w-full basis-0 flex-row items-center justify-between gap-1 min-w-full">
                      <label className="text-xs text-muted-foreground">You have 0 interests</label>
                      <button className="inline-flex disabled:select-none items-center justify-center text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-secondary text-secondary-foreground hover:bg-secondary/80 h-9 rounded-md px-3">Edit</button>
                    </div>
                  </>
                )}
                {activeTab !== 'Profile' && (
                  <div className="flex items-center justify-center h-full text-muted-foreground py-10">
                    <p>Content for {activeTab} tab</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        <button
          type="button"
          className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none"
          onClick={onClose}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-x h-4 w-4" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
          <span className="sr-only">Close</span>
        </button>
      </div>
    </div>
  );
};