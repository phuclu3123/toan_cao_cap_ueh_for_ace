import { useEffect,useRef } from 'react';
import { Flame } from 'lucide-react';
import { safeLocalStorage } from '../../utils/safeStorage';
import { playStreakExtinguish,streakLossVariant } from '../../utils/streakEffects';

export default function StreakFlame({size=24,owner,loss,floating=false}) {
  const root=useRef(null);
  const lossKey=floating&&owner&&loss?`m4a:streak-extinguished:v1:${owner}:${loss.lastQualifiedDay}`:null;
  useEffect(()=>{
    if(!lossKey || safeLocalStorage.getItem(lossKey)==='1')return;
    let animations=[];
    const frame=requestAnimationFrame(()=>{
      safeLocalStorage.setItem(lossKey,'1');
      animations=playStreakExtinguish(root.current,streakLossVariant(lossKey));
    });
    return()=>{cancelAnimationFrame(frame);for(const animation of animations)animation.cancel();};
  },[lossKey]);
  return <span ref={root} className="study-streak-flame" style={{'--flame-size':`${size}px`}} aria-hidden="true">
    <svg className="study-streak-flame__outline" viewBox="0 0 26 30" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <g transform="translate(0 1) rotate(12 12 20)">
        <path className="study-streak-flame__sleep-body" d="M12.5 26C6.2 26 2.8 22.4 3.1 17.8c.1-3.4 2.2-6.2 5-8.4-.5 3.2.7 5 2.3 5.4C8.8 8.8 11.1 4.4 16 2.4c-2.6 4 1.8 5.8 3.8 8.7 2.7 4.3 1.8 10.5-1.9 13.3-1.6 1.2-3.4 1.6-5.4 1.6Z"/>
        <g className="study-streak-flame__sleep-face" strokeWidth="1.35"><path d="M6.6 18.2q1.5 1.7 3 0M13.8 18.2q1.5 1.7 3 0M10.4 22q1.4.8 2.8 0"/></g>
      </g>
    </svg>
    <Flame className="study-streak-flame__filled" fill="currentColor"/>
    <svg className="study-streak-flame__ember" viewBox="0 0 26 30" fill="none">
      <g className="study-streak-flame__live-body">
        <path d="M13 28C6.2 28 2.6 24.1 3 18.7c.3-3.8 3-6.9 5.5-9-.6 3.6.7 5.4 2.3 6.1C8.6 8.5 12.8 3.4 16.8 1.5c-1.6 5.9 3.5 7.7 5.1 12.8C24.3 21.3 20.2 28 13 28Z" fill="#ed7135"/>
        <path d="M13 28c-4.7 0-7.4-2.8-6.7-6.9.5-3.2 3.7-5 4.1-8.5 1.7 1.8 2.6 3.4 2.1 6.4 2.1-1.4 3.5-3.6 3.7-6.2 6.7 6.7 4.3 15.2-3.2 15.2Z" fill="#ffb44f"/>
        <path className="study-streak-flame__core" d="M13 27c-2.9 0-4.6-2.2-3.6-4.9.6-1.7 2.6-3.2 3-5.2.9 2.5 4.2 4.2 4 6.5-.2 2.2-1.4 3.6-3.4 3.6Z" fill="#ffe6a2"/>
      </g>
    </svg>
    <svg className="study-streak-loss study-streak-loss--water" viewBox="0 0 80 80" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <g className="study-streak-loss__can" stroke="#356d79" strokeWidth="1.15">
        <path d="M9 15C-3 10-4 29 8 28" strokeWidth="3.6"/>
        <path d="M9 15C-3 10-4 29 8 28" stroke="#a8d4d7" strokeWidth="1.3"/>
        <path d="m23 20 8 1.5 7 9-3 2-8-6-5-.5Z" fill="#8ac1c7"/>
        <path d="M7 14q8-3 18 0l-.8 16q-8 4-16 0Z" fill="#69a6b1"/>
        <path d="m20 14 5 .2-.8 15.8q-2 1-4 1.2Z" fill="#4d8c99" stroke="none"/>
        <ellipse cx="16" cy="14" rx="9" ry="2.7" fill="#b2dadc"/>
        <ellipse cx="16" cy="14" rx="5.2" ry="1.1" fill="#3f7a87" stroke="none"/>
        <path d="m11 19-.1 7" stroke="#bee3e3" strokeWidth="2"/>
        <path d="m34.2 29.6 4.5-3 3.1 4.8-4.5 3Z" fill="#c4e3df"/>
        <path d="m37.8 29.5 1.1 1.7m-3-.5 1.1 1.7" stroke="#538b94" strokeWidth=".8"/>
      </g>
      {Array.from({length:9},(_,i)=><path key={i} data-streak-drop={i} d="M0-1.8C-.2-.8-1.1.1-1.1 1a1.1 1.1 0 0 0 2.2 0C1.1.1.2-.8 0-1.8Z" fill={i%2?'#89c9db':'#5ba6c1'}/>)}
      <ellipse className="study-streak-loss__ripple" cx="44" cy="60" rx="8" ry="1.5" stroke="#80bbc8" strokeWidth=".8"/>
      {Array.from({length:5},(_,i)=><path key={i} data-streak-splash={i} d="M0-1.4Q-1.7.8 0 1.5 1.7.8 0-1.4Z" fill="#72b8ce"/>)}
    </svg>
    <svg className="study-streak-loss study-streak-loss--blow" viewBox="0 0 80 80" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <g className="study-streak-loss__person" stroke="#775249" strokeWidth=".95">
        <path d="M0 64v-6c0-5 4-9 9-9h6c5 0 10 4 10 9v6" fill="#7c9e85" stroke="#4b705d"/>
        <path d="m6 50 6 8 7-8" fill="#b6c9ad" stroke="#4b705d"/>
        <path d="M8 42v8q4 4 8 0v-6" fill="#e7ad88"/>
        <path d="M4 31c0-7 5-10 11-9 7 1 9 6 8 12l3 5q1 2-2 2l-.3 3q3 2-.7 3c-1.5 4-7.5 5-12 1-4-3-7-10-7-17Z" fill="#f4c4a1"/>
        <path d="M4 38C-1 34-1 26 3 23c0-4 6-6 9-4 5-2 12 1 13 6 1 4-3 6-7 5l-3-3q-1 6-6 8v5Z" fill="#514541" stroke="#514541"/>
        <path d="M5 24q4-4 8-2m2 1q4-1 6 2" stroke="#7e6860" strokeWidth="1.1"/>
        <path d="M9 37c-3-3-5 1-2 4l2 1" fill="#efb894"/>
        <path d="m18 35 3 1m-3 1q1.4 1.5 2.8 0" strokeWidth="1.1"/>
        <ellipse className="study-streak-loss__cheek" cx="18" cy="42" rx="3.2" ry="2.6" fill="#eaa487" stroke="none"/>
        <path d="m23.6 43 1.8.3m-2 1.5 1.8-.3" stroke="#ac6b58"/>
        <path d="M5 57v6m14-6v6" stroke="#4b705d"/>
      </g>
      <g stroke="#86afbb" strokeWidth="1.1">
        <path data-streak-wind="0" d="M29 42c5-1 9-1 11-4s-1-5-3-3c-1 1-.2 2 1 2"/>
        <path data-streak-wind="1" d="M29 46c8 0 9 4 17 4"/>
        <path data-streak-wind="2" d="M30 50c4 1 6 6 10 6 3 0 4-3 2-4"/>
      </g>
    </svg>
    <svg className="study-streak-loss__steam" viewBox="0 0 26 30" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round">
      <path data-streak-steam="0" d="M9 21c-5-4 4-6 0-11"/>
      <path data-streak-steam="1" d="M15 22c-4-4 4-6 1-10"/>
    </svg>
  </span>;
}
