import { useEffect, useRef, useState } from 'react';

export function useAudioDrone(isWorshiping: boolean) {
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscillatorRef = useRef<OscillatorNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  
  const initAudio = () => {
    if (audioCtxRef.current) return;
    
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    
    const ctx = new AudioContextClass();
    audioCtxRef.current = ctx;

    const mainGain = ctx.createGain();
    mainGain.gain.value = 0.05; // Base low volume
    mainGain.connect(ctx.destination);
    gainNodeRef.current = mainGain;

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = 55; // Low hum (A1)
    
    // Add some FM or detune to make it "holy/choir-like" using a second osc
    const osc2 = ctx.createOscillator();
    osc2.type = 'triangle';
    osc2.frequency.value = 110; // Octave higher
    osc2.connect(mainGain);
    
    osc.connect(mainGain);
    osc.start();
    osc2.start();
    oscillatorRef.current = osc;
  };

  useEffect(() => {
    if (isWorshiping && audioCtxRef.current?.state === 'suspended') {
      audioCtxRef.current.resume();
    }

    if (!gainNodeRef.current) return;

    if (isWorshiping) {
      // Ramp up intensity
      gainNodeRef.current.gain.setTargetAtTime(0.3, audioCtxRef.current?.currentTime || 0, 0.5);
      if (oscillatorRef.current) {
         oscillatorRef.current.frequency.setTargetAtTime(110, audioCtxRef.current?.currentTime || 0, 2);
      }
    } else {
      // Return to baseline
      gainNodeRef.current.gain.setTargetAtTime(0.05, audioCtxRef.current?.currentTime || 0, 2);
      if (oscillatorRef.current) {
         oscillatorRef.current.frequency.setTargetAtTime(55, audioCtxRef.current?.currentTime || 0, 1);
      }
    }
  }, [isWorshiping]);

  return { initAudio };
}
