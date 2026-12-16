// Two bits per gate, least significant pair first. 0 = left, 1 = centre, 2 = right.
export const COURSES = [
  {name:'Azure Bay',code:18065,beat:2.65},
  {name:'Twin Peaks',code:25625,beat:2.35},
  {name:'Halo Run',code:25185,beat:2.1},
  {name:'Blue Shift',code:33929,beat:1.85},
];
export const COUNT = 8;
export const laneAt=(packed,i)=>Math.floor(packed / 4**i)%4;
export function tally(course,moves,count=COUNT){
  if(!COURSES.some(x=>x.code===course)||!Number.isInteger(count)||count<1||count>COUNT||
    !Number.isInteger(moves)||moves<0||moves>=4**count) throw Error('Invalid route.');
  let hits=0;
  for(let i=0;i<count;i++){
    const lane=laneAt(moves,i);
    if(lane>2)throw Error('Invalid lane.');
    if(lane===laneAt(course,i))hits++;
  }
  return hits;
}
export const laneName=lane=>['Left','Center','Right'][lane];
export const practiceContext=course=>({cid:0,uid:0,round:1,course,deadline:0});
export const clamp=(x,lo,hi)=>Math.min(hi,Math.max(lo,x));
// Distance in gate intervals. Count only a crossing through the opening. If the
// ship is between lanes on the boundary, charge the adjacent lane as a miss.
export function crossing(position,target){
  const nearest=clamp(Math.round(position),0,2);
  if(Math.abs(target-position)<=.36)return target;
  return nearest===target ? (position<target?target-1:target+1) : nearest;
}
