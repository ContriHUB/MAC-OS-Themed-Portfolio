'use client';

import { useState, useEffect } from "react";
import Desktop from "./components/Desktop";
import Dock from "./components/Dock";
import MenuBar from "./components/MenuBar";
import Window from "./components/Window";
import ApplePreloader from "./components/ApplePreloader";
import { ThemeProvider } from "./contexts/ThemeContext";
import VSCodeEditor from "./components/VSCodeEditor";
import GeminiChat from "./components/BrowserWindow";
import Terminal from "./components/Terminal";
import ResumeWindow from "./components/ResumeWindow";
import wallpaper3 from "@/public/wallpaper-white.jpg";
import wallpaper2 from "@/public/wallpaper2.jpg";
import wallpaper from "@/public/wallpaper3.jpg";
import wallpaper4 from "@/public/wallpaper4.jpg";
import wallpaper5 from "@/public/wallpaper5.jpg";
import wallpaper7 from "@/public/wallpaper7.jpg";
import wallpaper8 from "@/public/wallpaper8.jpg";
import wallpaper9 from "@/public/wallpaper9.jpg";
import wallpaper10 from "@/public/wallpaper10.jpg";
import MusicPlayer from "./components/MusicPlayer";
import ProfileCard from "./components/AboutMe";
import ConnectWithMe from "./components/Social";
import Projects from "./components/Project";
import PacManGame from "./components/PacManGame";
import WorkExperience from "./components/WorkExperience";

export default function Home() {
  const [isMounted, setIsMounted] = useState(false);

  const [windowState, setWindowState] = useState({ openWindows: [] as string[], stackOrder: [] as string[] });
  const [wallpaper1, setWallpaper] = useState(wallpaper);
  const [isLoading, setIsLoading] = useState(true);

  const wallpapers = [wallpaper, wallpaper2, wallpaper3, wallpaper4, wallpaper5, wallpaper7, wallpaper8, wallpaper9, wallpaper10];

  useEffect(() => {
    setIsMounted(true);

    const savedWindows = localStorage.getItem("openWindows");
    if (savedWindows) {
      const parsed = JSON.parse(savedWindows);
      setWindowState({ openWindows: parsed, stackOrder: parsed });
    }

    const savedWallpaper = localStorage.getItem("wallpaper");
    if (savedWallpaper) setWallpaper({ src: savedWallpaper });
  }, []);

  useEffect(() => {
    if (!isMounted) return;
    localStorage.setItem("openWindows", JSON.stringify(windowState.openWindows));
  }, [windowState.openWindows, isMounted]);

  const bringWindowToFront = (id: string) => {
    setWindowState((prev) => ({
      ...prev,
      stackOrder: [...prev.stackOrder.filter((s) => s !== id), id]
    }));
  };

  const switchWallpaper = (wallpaperSrc: string) => {
    const selectedWallpaper = wallpapers.find((wall) => wall.src === wallpaperSrc);
    if (selectedWallpaper) {
      setWallpaper(selectedWallpaper);
      localStorage.setItem("wallpaper", selectedWallpaper.src);
    }
  };

  const toggleWindow = (id: string) => {
    setWindowState((prev) => {
      const isOpen = prev.openWindows.includes(id);
      if (isOpen) {
        return {
          openWindows: prev.openWindows.filter((w) => w !== id),
          stackOrder: prev.stackOrder.filter((s) => s !== id)
        };
      } else {
        return {
          openWindows: [...prev.openWindows, id],
          stackOrder: [...prev.stackOrder, id]
        };
      }
    });
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    if ((event.metaKey || event.ctrlKey) && event.key === "t") toggleWindow("terminal");
  };

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 10000);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  if (!isMounted) return null;

  return (
    <ThemeProvider>
      <div
        className="min-h-screen min-w-full overflow-hidden bg-cover bg-center text-black dark:text-white transition-colors duration-300"
        style={{ backgroundImage: `url(${wallpaper1.src})` }}
      >
        {isLoading ? (
          <ApplePreloader />
        ) : (
          <>
            <MenuBar switchWallpaper={switchWallpaper} />
            <Desktop toggleWindow={toggleWindow} />

            {windowState.openWindows.includes("about") && (
              <Window id="about" title="About Me" onClose={() => toggleWindow("about")} onFocus={bringWindowToFront} zIndex={windowState.stackOrder.indexOf("about") + 10}>
                <ProfileCard />
              </Window>
            )}
            {windowState.openWindows.includes("work-experience") && (
              <Window id="work-experience" title="Work Experience" onClose={() => toggleWindow("work-experience")} onFocus={bringWindowToFront} zIndex={windowState.stackOrder.indexOf("work-experience") + 10}>
                <WorkExperience />
              </Window>
            )}
            {windowState.openWindows.includes("projects") && (
              <Window id="projects" title="My Projects" onClose={() => toggleWindow("projects")} onFocus={bringWindowToFront} zIndex={windowState.stackOrder.indexOf("projects") + 10}>
                <Projects />
              </Window>
            )}
            {windowState.openWindows.includes("contact") && (
              <Window id="contact" title="Contact Me" onClose={() => toggleWindow("contact")} onFocus={bringWindowToFront} zIndex={windowState.stackOrder.indexOf("contact") + 10}>
                <ConnectWithMe />
              </Window>
            )}
            {windowState.openWindows.includes("vscode") && (
              <Window id="vscode" title="VS Code" onClose={() => toggleWindow("vscode")} onFocus={bringWindowToFront} zIndex={windowState.stackOrder.indexOf("vscode") + 10}>
                <VSCodeEditor />
              </Window>
            )}
            {windowState.openWindows.includes("browser") && (
              <Window id="browser" title="Browser" onClose={() => toggleWindow("browser")} onFocus={bringWindowToFront} zIndex={windowState.stackOrder.indexOf("browser") + 10}>
                <GeminiChat />
              </Window>
            )}
            {windowState.openWindows.includes("terminal") && (
              <Window id="terminal" title="Terminal" onClose={() => toggleWindow("terminal")} onFocus={bringWindowToFront} zIndex={windowState.stackOrder.indexOf("terminal") + 10}>
                <Terminal />
              </Window>
            )}
            {windowState.openWindows.includes("music-player") && (
              <Window id="music-player" title="Music Player" onClose={() => toggleWindow("music-player")} onFocus={bringWindowToFront} zIndex={windowState.stackOrder.indexOf("music-player") + 10}>
                <MusicPlayer />
              </Window>
            )}
            {windowState.openWindows.includes("resume") && <ResumeWindow onClose={() => toggleWindow("resume")} onFocus={bringWindowToFront} zIndex={windowState.stackOrder.indexOf("resume") + 10} />}
            {windowState.openWindows.includes("pacman-game") && (
              <Window id="pacman-game" title="Pac-Man Game" onClose={() => toggleWindow("pacman-game")} onFocus={bringWindowToFront} zIndex={windowState.stackOrder.indexOf("pacman-game") + 10}>
                <PacManGame />
              </Window>
            )}

            <Dock toggleWindow={toggleWindow} />
          </>
        )}
      </div>
    </ThemeProvider>
  );
}
