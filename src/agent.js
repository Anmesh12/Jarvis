const NOTES="jarvis.notes.v1", TASKS="jarvis.tasks.v1";
const read=k=>{try{return JSON.parse(localStorage.getItem(k)||"[]")}catch{return []}};
const write=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
export const getNotes=()=>read(NOTES);
export const getTasks=()=>read(TASKS);
export function runSandboxCommand(input){
 const text=input.trim(), low=text.toLowerCase();
 if(/^(help|what can you do)\b/.test(low)) return {message:"Sandbox tools: calculate 12 * 8; save note Buy a notebook; show notes; add task Revise algebra; show tasks. Arbitrary code and device control are disabled."};
 const m=text.match(/^(?:calculate|calc)\s+(.+)$/i);
 if(m){
  const e=m[1], tokens=e.match(/\d+(?:\.\d+)?|[()+\-*/%]/g)||[];
  if(tokens.join("")!==e.replace(/\s/g,"")) return {message:"Use basic arithmetic only, e.g. calculate (12 + 8) * 3"};
  let p=0;
  function factor(){const t=tokens[p++];if(t==="+")return factor();if(t==="-")return -factor();if(t==="("){const v=sum();if(tokens[p++]!==")")throw Error();return v}const n=Number(t);if(!Number.isFinite(n))throw Error();return n}
  function term(){let v=factor();while(["*","/","%"].includes(tokens[p])){const o=tokens[p++],r=factor();if((o==="/"||o==="%")&&!r)throw Error();v=o==="*"?v*r:o==="/"?v/r:v%r}return v}
  function sum(){let v=term();while(["+","-"].includes(tokens[p])){const o=tokens[p++],r=term();v=o==="+"?v+r:v-r}return v}
  try{const v=sum();if(p!==tokens.length||!Number.isFinite(v))throw Error();return {message:"Result: "+v}}catch{return {message:"Invalid calculation. Try calculate (12 + 8) * 3"}}
 }
 const n=text.match(/^save note\s+(.+)$/i);
 if(n){const a=getNotes();a.unshift({id:crypto.randomUUID(),text:n[1]});write(NOTES,a.slice(0,100));return {message:"Note saved in this browser.",refresh:true}}
 if(/^(show|list) notes$/i.test(text))return {message:getNotes().map((x,i)=>(i+1)+". "+x.text).join("\n")||"No saved notes."};
 const t=text.match(/^add task\s+(.+)$/i);
 if(t){const a=getTasks();a.unshift({id:crypto.randomUUID(),text:t[1],done:false});write(TASKS,a.slice(0,100));return {message:"Task added locally.",refresh:true}}
 if(/^(show|list) tasks$/i.test(text))return {message:getTasks().map((x,i)=>(i+1)+". ["+(x.done?"x":" ")+"] "+x.text).join("\n")||"No tasks."};
 return {message:"No approved sandbox tool for that action. Type help for available commands."};
}
