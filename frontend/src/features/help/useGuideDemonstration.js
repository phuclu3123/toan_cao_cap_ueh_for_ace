import { useEffect, useRef, useState } from 'react';

// One finite demonstration when the illustration enters view. No animation
// clocks run on offscreen screenshots or while the browser tab is hidden.
export default function useGuideDemonstration(targetCount,ready) {
  const figureRef=useRef(null), played=useRef(false);
  const [reduced,setReduced]=useState(()=>typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [visible,setVisible]=useState(false),[playing,setPlaying]=useState(false),[target,setTarget]=useState(-1),[run,setRun]=useState(0);
  const [tabVisible,setTabVisible]=useState(()=>typeof document==='undefined'||!document.hidden);
  useEffect(()=>{
    const media=matchMedia('(prefers-reduced-motion: reduce)');
    const changed=()=>{setReduced(media.matches);if(media.matches)setPlaying(false);};
    media.addEventListener('change',changed);return()=>media.removeEventListener('change',changed);
  },[]);
  useEffect(()=>{
    const node=figureRef.current;
    if(!node||!targetCount)return;
    const observer=new IntersectionObserver(entries=>setVisible(entries[0].isIntersecting),{threshold:.25});
    observer.observe(node);return()=>observer.disconnect();
  },[targetCount]);
  useEffect(()=>{
    if(!visible||!tabVisible||!ready||reduced||played.current||!targetCount)return;
    played.current=true;setTarget(0);setPlaying(true);
  },[visible,tabVisible,ready,reduced,targetCount]);
  useEffect(()=>{
    if(!playing||!visible||!tabVisible||reduced)return;
    const clock=setTimeout(()=>{
      if(target+1>=targetCount)setPlaying(false);
      else setTarget(value=>value+1);
    },1900);
    return()=>clearTimeout(clock);
  },[playing,visible,tabVisible,reduced,target,targetCount,run]);
  useEffect(()=>{
    const hidden=()=>{setTabVisible(!document.hidden);if(document.hidden)setPlaying(false);};
    document.addEventListener('visibilitychange',hidden);return()=>document.removeEventListener('visibilitychange',hidden);
  },[]);
  const toggle=()=>{
    if(playing){setPlaying(false);return;}
    played.current=true;setTarget(0);setRun(value=>value+1);setPlaying(true);
  };
  return {figureRef,playing:playing&&visible&&tabVisible&&!reduced,target,run,reduced,toggle};
}
