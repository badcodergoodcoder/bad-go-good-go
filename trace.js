function trace(labels,rows){
 const stage=document.querySelector('section'),trail=document.querySelector('footer')
 for(const x of labels){const node=document.createElement('article');node.textContent=x;node.append(document.createElement('b'));stage.append(node)}
 for(const [x] of rows){const node=document.createElement('span');node.textContent=x;trail.append(node)}
 let last=-1
 film(2*rows.length,t=>{
 const pos=Math.min(rows.length-1,Math.floor(t*rows.length));if(pos===last)return
 Array.from(trail.children).forEach((x,j)=>x.className=j===pos?'active':'')
 Array.from(stage.children).forEach((node,k)=>{const val=node.lastChild;val.textContent=rows[pos][k];if(!matchMedia('(prefers-reduced-motion:reduce)').matches&&rows[last]?.[k]!==rows[pos][k])val.animate([{transform:'translateY(4px)',opacity:.1},{transform:'none',opacity:1}],{duration:320})})
 last=pos})
}
