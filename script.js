"use strict";
function solvedTiles(size){const t=[];for(let i=1;i<size*size;i++)t.push(i);t.push(0);return t;}
function isSolved(tiles){for(let i=0;i<tiles.length-1;i++)if(tiles[i]!==i+1)return false;return tiles[tiles.length-1]===0;}
function isSolvable(tiles,size){const nums=tiles.filter(n=>n!==0);let inv=0;
 for(let i=0;i<nums.length;i++)for(let j=i+1;j<nums.length;j++)if(nums[i]>nums[j])inv++;
 if(size%2===1)return inv%2===0;
 const blankRowFromBottom=size-Math.floor(tiles.indexOf(0)/size);
 return (inv+blankRowFromBottom)%2===1;}
function shuffledTiles(size,rng){rng=rng||Math.random;let tiles=solvedTiles(size);let last=-1;
 const steps=size*size*14;
 for(let s=0;s<steps;s++){const blank=tiles.indexOf(0),r=Math.floor(blank/size),c=blank%size;
  const opts=[];if(r>0)opts.push(blank-size);if(r<size-1)opts.push(blank+size);
  if(c>0)opts.push(blank-1);if(c<size-1)opts.push(blank+1);
  const choices=opts.filter(o=>o!==last);const pick=choices[Math.floor(rng()*choices.length)];
  tiles[blank]=tiles[pick];tiles[pick]=0;last=blank;}
 if(isSolved(tiles))return shuffledTiles(size,rng);
 return tiles;}
if(typeof document!=="undefined"){
let size=3,tiles=[],moves=0,seconds=0,timerId=null,started=false,won=false;
const boardEl=document.getElementById("board"),msg=document.getElementById("msg");
function fmt(s){return String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0");}
function bestKey(){return "era-sliding-best-"+size;}
function showBest(){const b=localStorage.getItem(bestKey());document.getElementById("best").textContent=b?b:"—";}
function sync(){document.getElementById("moves").textContent=moves;document.getElementById("timer").textContent=fmt(seconds);}
function render(peek){boardEl.innerHTML="";boardEl.style.gridTemplateColumns="repeat("+size+",1fr)";
 const show=peek?solvedTiles(size):tiles;
 show.forEach((n,i)=>{const b=document.createElement("button");
  b.className="tile"+(n===0?" blank":(n===i+1?" home":""));
  b.style.fontSize=size===3?"30px":size===4?"24px":"19px";
  b.textContent=n===0?"":n;b.setAttribute("aria-label",n===0?"Empty space":"Tile "+n);
  b.onclick=()=>slide(i);boardEl.appendChild(b);});}
function newGame(){tiles=shuffledTiles(size);moves=0;seconds=0;started=false;won=false;
 clearInterval(timerId);msg.textContent="Tap a tile beside the empty space to slide it.";
 showBest();sync();render(false);}
function slide(i){if(won)return;const blank=tiles.indexOf(0);
 const r1=Math.floor(i/size),c1=i%size,r2=Math.floor(blank/size),c2=blank%size;
 if(Math.abs(r1-r2)+Math.abs(c1-c2)!==1)return;
 tiles[blank]=tiles[i];tiles[i]=0;moves++;
 if(!started){started=true;timerId=setInterval(()=>{seconds++;sync();},1000);}
 sync();render(false);
 if(isSolved(tiles)){won=true;clearInterval(timerId);
  const prev=localStorage.getItem(bestKey());
  if(!prev||moves<+prev)localStorage.setItem(bestKey(),moves);
  showBest();msg.textContent="Solved in "+moves+" moves and "+fmt(seconds)+"! Shuffle for another round.";}}
document.querySelectorAll("#sizeSeg button").forEach(b=>b.onclick=()=>{
 size=+b.dataset.size;
 document.querySelectorAll("#sizeSeg button").forEach(x=>{x.classList.toggle("on",x===b);x.classList.toggle("ghost",x!==b);});
 newGame();});
document.getElementById("shuffleBtn").onclick=newGame;
const peekBtn=document.getElementById("peekBtn");
peekBtn.addEventListener("pointerdown",()=>render(true));
["pointerup","pointerleave","pointercancel"].forEach(ev=>peekBtn.addEventListener(ev,()=>render(false)));
addEventListener("keydown",e=>{const blank=tiles.indexOf(0),r=Math.floor(blank/size),c=blank%size;let i=null;
 if(e.key==="ArrowUp"&&r<size-1)i=blank+size;
 if(e.key==="ArrowDown"&&r>0)i=blank-size;
 if(e.key==="ArrowLeft"&&c<size-1)i=blank+1;
 if(e.key==="ArrowRight"&&c>0)i=blank-1;
 if(i!==null){e.preventDefault();slide(i);}});
newGame();}
if(typeof module!=="undefined")module.exports={shuffledTiles,isSolvable,isSolved,solvedTiles};
