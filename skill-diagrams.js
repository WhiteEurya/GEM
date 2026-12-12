/* Explanatory constructions from the released SKILL.md files; not a cloth simulator. */
window.GEMSkillDiagram = (kind, progress=0) => {
  const clamp=x=>Math.max(0,Math.min(1,x)),u=clamp((progress-.18)/.64),t=u*u*(3-2*u);
  const phase=progress<.18?0:progress<.82?1:2;
  const text=(x,y,s,cls='sd-label')=>`<text x="${x}" y="${y}" class="${cls}">${s}</text>`;
  const path=(d,cls='sd-cloth',extra='')=>`<path class="${cls}" d="${d}" ${extra}/>`;
  const line=(x,y,a,b,cls='sd-guide')=>path(`M${x} ${y}L${a} ${b}`,cls);
  const dot=(x,y)=>`<circle class="sd-grasp-halo" cx="${x}" cy="${y}" r="10"/><circle class="sd-grasp" cx="${x}" cy="${y}" r="4"/>`;
  const shirt='M-55 -70L-27 -83Q0 -60 27 -83L55 -70L100 -35L78 2L55 -10L55 95Q0 101 -55 95L-55 -10L-78 2L-100 -35Z';
  const garment=(x,y,cls='sd-cloth')=>`<g transform="translate(${x} ${y})">${path(shirt,cls)}${path('M-27 -83Q0 -49 27 -83','sd-seam')}${path('M-48 86Q0 92 48 86','sd-seam')}</g>`;
  let body='',captions=[],alt='';
  if(kind==='opposite-side'){
    const fold=226+34*t,end=378+68*t;
    body=path('M226 128L285 144L285 238L226 250Z','sd-under')+
      path(`M${fold} 118L${fold+30} 101Q${fold+55} 122 ${fold+80} 101L${end} 119L${end+45} 146L${end+29} 177L${end} 164V264Q${(fold+end)/2} 271 ${fold} 264Z`)+
      path('M226 128L285 144L285 238L226 250Z','sd-hidden',`opacity="${.7*(1-t)}"`)+
      line(fold,118,fold,264,'sd-fold')+line(342,189,410,189,'sd-arrow')+dot(342+68*t,189)+
      text(66,135,'Folded underneath')+line(182,140,226,153)+text(331,153,'Single top layer')+text(398,218,'≈ 2w')+
      text(40,309,'SIDE VIEW','sd-small')+line(190,347,475,347,'sd-table')+
      path(`M300 340H${fold+12}Q${fold-2} 340 ${fold-2} 331Q${fold-2} 322 ${fold+12} 322H${end+22}`,'sd-section')+
      line(250,342,300,342,'sd-lower')+dot(end+12,322)+text(190,373,'Lower layer stays against the table','sd-small');
    captions=['No free flap edge: the cloth is underneath.','Pull only the top layer away from the fold.','Stop when the hidden region becomes visible.'];
    alt='Cutaway outer-fold example: a single top layer moves away from the fold by about twice the hidden width; the fold rolls and the lower layer is revealed.';
  }else if(kind==='reflection'){
    body=path('M266 128L292 112Q318 135 344 112L372 126L416 158L397 191L372 178V290Q320 297 266 290Z')+
      path('M266 128L194 150L194 190L266 205Z','sd-ghost')+
      `<g transform="translate(266 0) scale(${1-2*t} 1) translate(-266 0)">${path('M266 128L344 150L344 190L266 205Z','sd-active')}${line(335,153,335,185,'sd-free')}</g>`+
      line(266,103,266,312,'sd-fold')+line(335,169,197,169,'sd-arrow')+dot(335-138*t,169)+
      text(57,111,'Open side')+text(320,93,'Visible free edge')+line(364,100,342-152*t,148)+text(234,335,'Fold line L')+
      line(197,346,335,346)+line(197,341,197,351)+line(335,341,335,351)+text(228,369,'Drag ≈ 2d');
    captions=['A visible flap lies on top of the body.','Grasp its free edge; pull across the fold.','Stop when the flap has opened past the fold.'];
    alt='A sleeve flap on top of the body is grasped at its free edge and reflected across the fold line, along the perpendicular, by approximately twice its distance to the fold.';
  }else if(kind==='recenter'){
    body=`<rect x="64" y="88" width="410" height="272" rx="14" class="sd-workspace"/><path d="M474 88V360" class="sd-boundary"/>`+
      garment(403,217,'sd-ghost')+garment(403-133*t,217)+line(348,147,215,147,'sd-arrow')+dot(348-133*t,147)+
      text(381,69,'Table edge')+text(80,108,'TABLE','sd-small')+
      `<g opacity="${t}">${line(376,249,464,249,'sd-space')}${line(376,243,376,255,'sd-space')}${line(464,243,464,255,'sd-space')}${text(377,274,'Clearance','sd-small')}</g>`+
      text(114,376,'Move the whole garment; preserve its shape.','sd-small');
    captions=['An unfinished region is too close to the edge.','Grasp the far shoulder; drag toward the centre.','Leave room on every side, then resume unfolding.'];
    alt='A garment close to the table edge is translated toward the centre using a shoulder grasp on the side away from the boundary; its shape remains unchanged and clearance appears.';
  }else if(kind==='sleeve'){
    const cuffX=370+69*t,cuffY=182+23*t;
    body=path('M220 143L249 126Q275 150 301 126L335 143V294Q277 301 220 294V188L185 204L165 171Z')+
      path('M335 143L447 181L434 218L335 188Z','sd-ghost')+
      path(`M335 143Q${353+25*t} ${129+30*t} ${cuffX+8} ${cuffY-18}L${cuffX-7} ${cuffY+18}Q${351+12*t} ${219-13*t} 335 188Z`,'sd-active')+
      path('M345 151L359 169L344 184M352 191L363 202','sd-wrinkle',`opacity="${1-t}"`)+
      line(301,126,467,181,'sd-axis')+line(370,182,439,205,'sd-arrow')+dot(cuffX,cuffY)+
      line(335,224,335,315,'sd-axis')+text(345,337,'Body outline','sd-small')+
      text(351,100,'Along the shoulder')+text(72,250,'Body stays spread','sd-small')+text(370,249,'Visible cuff')+line(405,237,cuffX,cuffY+15);
    captions=['The body is spread; one visible cuff is gathered.','Pull the cuff outward, away from the chest.','Stop once the cuff lies outside the body outline.'];
    alt='The visible cuff of a gathered sleeve moves outward along the shoulder-line continuation by less than one sleeve length. The body stays spread; the cuff ends outside its outline.';
  }else throw new Error('Unknown skill construction: '+kind);
  return `<svg class="skill-construction" viewBox="0 0 560 448" role="img" aria-labelledby="atlas-diagram-title"><title id="atlas-diagram-title">${alt}</title><defs><marker id="sd-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M1 1L9 5L1 9" fill="none" stroke="#007e87" stroke-width="1.7"/></marker></defs><rect x="1" y="1" width="558" height="446" rx="16" fill="#fcfcfa"/>${['Identify','Act','Stop'].map((s,i)=>`<g class="${i===phase?'sd-phase active':'sd-phase'}"><rect x="${20+i*176}" y="18" width="168" height="32" rx="8"/>${text(34+i*176,39,`0${i+1}  ${s}`)}</g>`).join('')}${body}<line x1="22" y1="395" x2="538" y2="395" stroke="#dde5e2"/>${text(24,422,captions[phase],'sd-caption')}</svg>`;
};
