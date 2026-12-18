"use client";
/* PROTOTYPE — hero after Kathleen's Figma frame 2965:20941 ("From one scene /
   to multiple scenarios"): a full-screen manhua title strip, white between two
   slate bands with ink rules, with three browser windows inside.
   Entrance: blank screen → the bands slide in from top and bottom → the two
   caption boxes fade in → the windows pop up one by one → the chat starts.
   Layout is the 1512×905 frame, zoomed to fit the window (--mh-z). */
import { useEffect, useState } from "react";
import ZhName from "@/components/ZhName";
import { LogoMark, SignatureMark } from "./Marks";
import Chat from "./Chat";
import ProfileWin from "./ProfileWin";
import shadowHead from "./assets/mh-shadow-head.svg";
import shadowProf from "./assets/mh-shadow-prof.svg";
import shadowChat from "./assets/mh-shadow-chat.svg";

/** chat thread waits for its window: it pops at 3050ms and lands ~530ms later (first typing dots at 2600 + 1150) */
const CHAT_START = 2600;

export default function HeroStage() {
  const [go, setGo] = useState(false);
  useEffect(() => {
    const fit = () => {
      const w = document.documentElement.clientWidth, h = window.innerHeight;
      document.documentElement.style.setProperty("--mh-z", String(Math.min(w / 1512, h / 905)));
    };
    fit();
    addEventListener("resize", fit);
    // one frame on the blank screen first, so the bands visibly slide in
    const r = requestAnimationFrame(() => requestAnimationFrame(() => setGo(true)));
    return () => { removeEventListener("resize", fit); cancelAnimationFrame(r); };
  }, []);

  return (
    <section className="mh-hero" data-go={go || undefined} aria-label="Intro">
      <div className="mh-band mh-band--top" aria-hidden="true" />
      <div className="mh-band mh-band--bot" aria-hidden="true" />

      <div className="mh-stage">
        <p className="mh-cap mh-cap--a">From one scene</p>
        <p className="mh-cap mh-cap--b">to multiple scenarios</p>

        {/* who: logo · name · signature + role, with the status inside */}
        <div className="mh-wrap mh-wrap--head">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="mh-shadow" src={shadowHead.src} alt="" />
          <div className="mh-win">
            <header className="mh-win__bar">
              <h1 className="mh-hi">
                <LogoMark className="ph-mark ph-mark--logo mh-mark" />
                <span className="mh-hi__zh" aria-hidden="true"><span lang="zh-Hans">李</span><ZhName /></span>
                <SignatureMark className="ph-mark ph-mark--sig mh-mark mh-mark--sig" />
                <span className="mh-name">Kathleen Li</span>
                <span className="ph-sr"> (李妤𣎮)</span>
              </h1>
            </header>
            <div className="mh-win__body">
              <div className="mh-box mh-status">
                <p className="mh-role">Product Designer &amp; Design Engineer</p>
                <p><span className="mh-status__k">Status:</span> Open to opportunities in Product Design and Design Engineering!</p>
                <p><span className="mh-status__k">Last updated:</span> 12/10/26</p>
              </div>
            </div>
          </div>
        </div>

        {/* me: the IRL / drawing toggle window */}
        <div className="mh-wrap mh-wrap--prof">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="mh-shadow" src={shadowProf.src} alt="" />
          <ProfileWin />
        </div>

        {/* the conversation */}
        <div className="mh-wrap mh-wrap--chat">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="mh-shadow" src={shadowChat.src} alt="" />
          <div className="mh-win">
            <header className="mh-win__bar" aria-hidden="true" />
            <div className="mh-win__body">
              <div className="mh-box mh-chatbox"><Chat delay={CHAT_START} /></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
