// src/lib/twemoji.js
// Lightweight helper to parse emojis using Twemoji when available.
// Add Twemoji script to index.html or load via npm and then call parseAll on mount.

export function parseTwemoji(node){
  if(typeof window === 'undefined') return
  if(!window.twemoji) return
  try{
    // if a node is provided (element), parse inside it; otherwise parse document
    if(node && node instanceof HTMLElement){
      window.twemoji.parse(node, {folder: 'svg', ext: '.svg'})
    } else {
      window.twemoji.parse(document.body, {folder: 'svg', ext: '.svg'})
    }
  }catch(e){
    // ignore
    console.warn('twemoji parse failed', e)
  }
}
