// The last pages are inked here, away from the fight, so the game keeps its sixty frames.
importScripts('art.js');
onmessage=async e=>{try{const{inkAll}=await import('./epilogue.js');const A=inkAll(e.data.s,e.data.fit,e.data.q),o={};for(const k in A)o[k]=A[k].transferToImageBitmap();postMessage(o,Object.values(o))}catch(x){postMessage({error:String(x)})}};
