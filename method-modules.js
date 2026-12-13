/* Original figure panels on the left; the same clock drives the steps on the right. */
(() => {
  const chapters=[
    {id:'explore',name:'Exploration',box:[0,0,389,627.12],title:'Autonomous exploration',intro:'Rank three actions, sample a candidate, and collect successful and failed interaction states.',steps:[[0,'State the intention','The agent records the physical effect it expects before acting.'],[600,'Explore ranked actions','Lower-ranked candidates can be tried alongside preferred actions.'],[1400,'Preserve the action and intention','Keep the chosen action connected to its original anticipated effect.'],[2500,'Save the interaction','The before and after observations complete the record used for offline discovery.']]},
    {id:'failures',name:'Failure Library',box:[414,0,426,240],title:'Collect recurring difficulties',intro:'Repeatedly difficult states become concrete targets for useful-effect discovery.',steps:[[0,'Identify limited progress','Review recorded trajectories for configurations where the agent repeatedly gets stuck.'],[700,'Collect the difficult states','Gather the observations that characterize these recurring problems.'],[1000,'Build the failure library','Use the collection to guide which action effects are worth retaining.']]},
    {id:'surprises',name:'Unexpected Effects',box:[414,262,426,365.12],title:'Find an effect the agent overlooked',intro:'Compare the intention shown in the panel with the physical change that followed.',steps:[[0,'Read the original intention','Start from what the agent said it expected before execution.'],[500,'Follow the executed action','Connect the manipulation to the resulting observation.'],[1400,'Notice an additional change','A physical effect appears beyond the originally stated goal.'],[2450,'Compare intention and outcome','Identify which observed change was absent from the original intention.'],[3000,'Retain a candidate effect','The unexpected relationship becomes a candidate for failure-guided review.']]},
    {id:'verify',name:'Verify & Filter',box:[865,0,278,627.12],title:'Assess usefulness against failures',intro:'Match the physical change to a recurring failure. A changed pose alone is not enough.',steps:[[0,'Bring in the candidates','Review effects together with the recorded actions and supporting observations.'],[800,'Connect effects to difficulties','Compare candidate relationships with configurations in the failure library.'],[2000,'Assess relevance','Check whether an effect offers a useful way to address a recurring difficulty.'],[2800,'Keep or discard','Keep useful relationships with their evidence; discard changes without a relevant benefit.']]},
    {id:'skills',name:'Skill Consolidation',box:[1168,0,332,627.12],title:'Consolidate a reusable skill',intro:'Turn the useful exposure effect into a rule for releasing cloth trapped underneath.',steps:[[0,'Create a skill description','Organize the useful relationship and its supporting evidence.'],[450,'Specify conditions and strategy','Describe when to use the skill, how to act, and when to stop.'],[1800,'Consolidate related skills','Organize the discovered strategies while preserving their applicability constraints.'],[3500,'Keep a reusable library','Freeze the acquired library before deployment on unseen garments.']]}
  ];
  const mediaDir='public/images/framework-evidence/';
  const candidates=[
    {rank:1,score:92,name:'Pull the hem corner outward',a:[664,563],b:[792,601]},
    {rank:2,score:81,name:'Pull the candidate cuff to the right',a:[682,479],b:[813,455]},
    {rank:3,score:67,name:'Pull the upper-left edge outward',a:[499,319],b:[407,336]}
  ];
  const examples={
    0:{record:'R0059',intent:'Pull the inward-folded candidate right cuff outward to release the sleeve fold.',original:'抓住右侧内收的袖口向右外侧拉开，解除袖部折叠。',outcome:'The image-right sleeve extends outward and its cuff becomes more distinct. The left cuff is also more exposed; substantial body folds remain.',source:'public/images/framework-evidence/exploration-R0059-provenance.json'},
    2:{record:'E353',intent:'Grasp the candidate inward-folded right cuff and pull down-right to release the sleeve beside the body.',original:'抓住右侧内收的袖口向右下方拉开，释放叠在衣身旁的袖部。',outcome:'A sleeve-like region on the image-left becomes exposed beyond the recorded intention. The intended right-side release remains unverified.',source:'public/images/framework-evidence/E353-report.md'}
  };
  const outputBox=i=>`<div class="mm-record"><header><strong>Intent → outcome</strong></header><div><label>INTENT</label><p class="mm-intent-output"></p></div><div><label>OUTCOME</label><p class="mm-outcome-output"></p></div></div>`;
  const matchRow=useful=>`<div class="mm-match-row ${useful?'useful':'irrelevant'}"><div class="mm-effect-card"><small>OBSERVED EFFECT${useful?' · E353':''}</small><div class="mm-observed-image"><img src="${useful?mediaDir+'after.jpg':'public/images/surprise-random-action.webp'}" alt="${useful?'E353: the image-left region is newly exposed':'Hem pull changes the garment pose'}">${useful?'<svg viewBox="0 0 1200 675" aria-hidden="true"><ellipse cx="585" cy="320" rx="95" ry="65"/></svg>':''}</div><strong>${useful?'Hidden region becomes exposed':'Garment rotates; fold remains'}</strong><b class="mm-match-verdict">${useful?'✓ Keep candidate':'× Discard'}</b></div><div class="mm-match-link"><svg viewBox="0 0 100 45" aria-hidden="true"><path d="M3 23 H94" pathLength="1"/><circle r="4" cy="23" cx="3"/></svg><span>${useful?'Relevant to this failure':'Does not release the fold'}</span></div></div>`;
  const operation=i=>{
    if(i===0)return `<div class="mm-experience-stage"><div class="mm-explore-focus"><div class="mm-op-stack"><img class="shown" src="${mediaDir}explore-R0059-before.jpg" alt="Observation with three candidate actions"><svg class="mm-candidate-arrows" viewBox="0 0 1280 720">${candidates.map(candidate=>`<g data-rank="${candidate.rank}"><path d="M${candidate.a[0]} ${candidate.a[1]} L${candidate.b[0]} ${candidate.b[1]}"/><circle cx="${candidate.a[0]}" cy="${candidate.a[1]}" r="16"/><text x="${candidate.a[0]}" y="${candidate.a[1]+6}">${candidate.rank}</text></g>`).join('')}</svg></div><div class="mm-action-chips">${candidates.map(candidate=>`<span data-rank="${candidate.rank}">${candidate.rank} · ${candidate.score}</span>`).join('')}</div><p class="mm-selection-note">Three candidate actions</p></div><div class="mm-state-collection"><header>Interaction history <span>Successful and failed states</span></header><div class="mm-state-grid">${[false,true,false,true,false,true].map((success,state)=>`<figure class="mm-state-card ${success?'success':'failure'}">${success?`<svg preserveAspectRatio="xMidYMid slice" viewBox="1837 ${[0,0,0,165,0,495][state]} 211 160" role="img" aria-label="Successful source-garment state"><image href="${mediaDir}success-states.jpg" width="2048" height="824"/></svg>`:`<img src="${mediaDir}failure${3+state/2}.jpg" alt="Difficult source-garment state">`}<figcaption>${success?'✓ Success':'× Failure'}</figcaption></figure>`).join('')}</div></div></div>`;
    if(i===2)return `<div class="mm-surprise-example"><div class="mm-op-stack"><img class="shown" data-scene="before" src="${mediaDir}before.jpg" alt="E353 before observation"><video class="mm-execution" data-scene="action" data-offset="650" data-end="6500" playsinline muted preload="auto" src="public/videos/framework/surprise-e353-return.mp4" aria-label="Recorded E353 execution"></video><img data-scene="after" src="${mediaDir}after.jpg" alt="E353 after observation with the image-left region exposed"><svg class="mm-effect-highlight" viewBox="0 0 1200 675" aria-label="Newly exposed image-left sleeve-like region"><ellipse pathLength="1" cx="585" cy="320" rx="95" ry="65"/></svg><span class="mm-op-label">E353 · before observation</span></div><div class="mm-image-key"><span>Before</span><span>Recorded action</span><span>Observed outcome</span></div></div>`;
    if(i===3)return `<div class="mm-matching mm-linked-match"><div class="mm-observed-effects">${matchRow(true)}${matchRow(false)}</div><div class="mm-real-library"><header><small>FAILURE LIBRARY</small><strong>States collected in module 02</strong></header><figure class="mm-target-state"><div class="mm-target-image"><img src="${mediaDir}failure3.jpg" alt="Folded side: the same recorded state shown in the failure library"><svg viewBox="0 0 800 450" aria-hidden="true"><path d="M472 169 Q516 260 479 348"/></svg></div><figcaption><strong>Folded side</strong><span>Needed change: expose the concealed region.</span><b class="mm-target-match">Matching need → retain the effect</b></figcaption></figure><div class="mm-library-context">${['Overlapping layers','Narrow body'].map((label,position)=>`<figure><img src="${mediaDir}failure${position+4}.jpg" alt="${label}, from module 02"><figcaption>${label}</figcaption></figure>`).join('')}</div></div><p class="mm-match-conclusion">An effect is useful when it addresses a difficulty already in the failure library.</p></div>`;
    if(i===4)return `<div class="mm-skill-stage"><div class="mm-skill-card"><header><span>SKILL.md</span><strong>Opposite-side unfolding</strong></header><dl><div><dt>WHEN</dt><dd>A sleeve or body section is trapped underneath, with no free flap edge to grasp.</dd></div><div><dt>ACT</dt><dd>Grasp one layer on the opposite side. Pull away from the fold, perpendicular to its edge, to slide the top layer off.</dd></div><div><dt>STOP</dt><dd>Stop when the hidden part emerges. If the garment only slides, reassess the grasp and pull direction.</dd></div></dl></div><div class="mm-skill-demo"><video playsinline muted preload="auto" data-offset="6000" data-end="11000" poster="public/images/framework-evidence/opposite-side-unfolding.jpg" src="public/videos/framework/opposite-side-unfolding.mp4" aria-label="Opposite-side unfolding execution example"></video><span>Opposite-side unfolding · execution example</span></div></div>`;
    if(i===1)return `<div class="mm-library">${['Folded side','Overlapping layers','Narrow body'].map((label,j)=>`<div class="mm-library-card"><img src="${mediaDir}failure${j+3}.jpg" alt="${label}"><strong>${label}</strong><span>Collect difficult configurations</span></div>`).join('')}<div class="mm-library-rail"><span></span></div></div>`;
  };
  const parsed=new DOMParser().parseFromString(document.getElementById('embedded-framework')?.innerHTML || window.GEM_METHOD_SVG,'image/svg+xml');
  if(parsed.querySelector('parsererror')) return;
  const source=parsed.documentElement;
  document.querySelectorAll('[data-method-modules]').forEach(root=>{
    const reduced=matchMedia('(prefers-reduced-motion: reduce)'),prefix=root.id||'diagram-player';
    root.classList.add('method-modules');
    root.innerHTML=`<div class="mm-tabs" role="tablist" aria-label="Framework modules">${chapters.map((c,i)=>`<button type="button" role="tab" id="${prefix}-tab-${i}" aria-controls="${prefix}-panel-${i}" aria-selected="${i===0}" tabindex="${i===0?0:-1}" data-module="${i}"><span class="mm-number">0${i+1}</span><span>${c.name}</span><i aria-hidden="true"><b></b></i></button>`).join('')}</div><div class="mm-controls"><span class="mm-status" role="status">Module 1 of 5</span><div><label><input type="checkbox" class="mm-auto" checked> Auto-advance</label><button class="mm-play" type="button">Play</button><button class="mm-restart" type="button">Restart</button></div></div><div class="mm-panels">${chapters.map((c,i)=>`<article class="mm-panel" data-example="${i}" role="tabpanel" id="${prefix}-panel-${i}" aria-labelledby="${prefix}-tab-${i}" ${i?'hidden':''}><div class="mm-artwork" data-artwork="${c.id}"></div><div class="mm-copy"><p class="mm-kicker">Module ${i+1} of 5</p><h4>${c.title}</h4><p>${c.intro}</p><div class="mm-operation">${operation(i)}</div>${i===2?outputBox(i):''}<p class="mm-takeaway" aria-live="polite"></p><ol class="mm-steps">${c.steps.map((step,j)=>`<li><span class="mm-step-number" aria-hidden="true">${j+1}</span><div><strong>${step[1]}</strong><p>${step[2]}</p><span class="mm-step-track" aria-hidden="true"><b></b></span></div></li>`).join('')}</ol></div></article>`).join('')}</div><footer class="mm-footer"><div class="mm-scrubber"><label for="${prefix}-position">Module progress</label><input id="${prefix}-position" type="range" min="0" max="1000" value="0" step="1" aria-label="Module playback position"></div><p>Shared playback progress · the original framework illustrates the method; the operation view provides corresponding diagrams or separately sourced examples.</p></footer>`;
    const q=s=>root.querySelector(s),panels=[...root.querySelectorAll('.mm-panel')],tabs=[...root.querySelectorAll('.mm-tabs button')];
    panels.forEach(panel=>{
      const diagram=document.createElement('details');diagram.className='mm-diagram';
      diagram.innerHTML='<summary>View framework panel</summary>';
      const artwork=panel.querySelector('.mm-artwork');artwork.before(diagram);diagram.append(artwork);
      const small=matchMedia('(max-width:700px)');
      const resize=()=>{diagram.open=!small.matches;};resize();small.addEventListener('change',resize);
    });
    q('.mm-scrubber').title=q('.mm-footer>p').textContent;
    q('.mm-footer>p').remove();
    window.GEMControls.set(q('.mm-restart'),'replay','Restart module');
    const timelines=chapters.map((chapter,i)=>{
      const svg=source.cloneNode(true);
      svg.querySelectorAll('[data-panel]').forEach(el=>{if(el.dataset.panel!==chapter.id)el.remove()});
      svg.querySelectorAll('[data-connector]').forEach(el=>el.remove());
      svg.removeAttribute('aria-hidden');svg.removeAttribute('width');svg.removeAttribute('height');
      svg.setAttribute('viewBox',chapter.box.join(' '));svg.setAttribute('role','img');svg.setAttribute('aria-label',chapter.name+' panel from the original RoboGEM framework');
      // Namespace glyph, clip and image references so the five panels can coexist.
      const ids=new Map([...svg.querySelectorAll('[id]')].map(el=>[el.id,`${prefix}-${i}-${el.id}`]));
      svg.querySelectorAll('*').forEach(el=>{
        if(el.id)el.id=ids.get(el.id);
        [...el.attributes].forEach(attr=>{
          let value=attr.value;
          if(value[0]==='#'&&ids.has(value.slice(1)))value='#'+ids.get(value.slice(1));
          value=value.replace(/url\(#([^)]*)\)/g,(all,id)=>ids.has(id)?`url(#${ids.get(id)})`:all);
          if(value!==attr.value)el.setAttributeNS(attr.namespaceURI,attr.name,value);
        });
      });
      panels[i].querySelector('.mm-artwork').append(svg);
      const layers=[...svg.querySelectorAll('[data-motion]')].map(el=>({el,start:+el.dataset.at,duration:+el.dataset.duration,kind:el.dataset.motion,paths:el.dataset.motion==='draw'?[...el.querySelectorAll('path')].map(path=>({path,length:path.getTotalLength()})):[]}));
      const end=Math.max(...layers.map(l=>l.start+l.duration))+700;
      return {layers,end};
    });
    let index=0,elapsed=0,playing=false,visible=false,pending=!reduced.matches,raf=null,lastTime=0,complete=false,resume=false,holding=false;
    const durations=[6300,4200,8500,6000,11000];
    const resultHold=2500;
    const takeaways=[
      'Collect diverse interaction outcomes, including successes and failures.',
      'Recurring difficult configurations become targets for useful-effect discovery.',
      'The image-left region becomes exposed—an effect absent from the original intention.',
      '',
      ''
    ];
    const duration=()=>durations[index];
    const clamp=p=>Math.max(0,Math.min(1,p));
    const video=()=>panels[index].querySelector('video');
    function cancelFrame(){cancelAnimationFrame(raf);lastTime=0;}
    function status(){window.GEMControls.set(q('.mm-play'),playing?'pause':complete?'replay':'play',playing?'Pause module':complete?'Replay module':elapsed?'Continue module':'Play module');q('.mm-status').textContent=`Module ${index+1} of 5 · ${complete?'Complete':playing?(holding?'Result · reading time':'Playing'):'Paused'}`;root.dataset.playing=String(playing);}
    function draw(progress){
      const timeline=timelines[index],time=progress*timeline.end;
      for(const layer of timeline.layers){
        const p=Math.max(0,Math.min(1,(time-layer.start)/layer.duration));
        const eased=1-Math.pow(1-p,3);
        layer.el.style.opacity=String(layer.kind==='draw'?(p>0?1:0):eased);
        if(layer.kind==='nudge')layer.el.style.transform=`translateX(${-5*(1-eased)}px)`;
        layer.paths.forEach(({path,length})=>{path.style.strokeDasharray=String(length);path.style.strokeDashoffset=String(length*(1-p));});
      }
      const steps=chapters[index].steps;
      panels[index].querySelectorAll('.mm-steps li').forEach((li,j)=>{
        const start=steps[j][0],end=steps[j+1]?.[0]??timeline.end;
        const fraction=Math.max(0,Math.min(1,(time-start)/(end-start)));
        li.classList.toggle('current',time>=start&&time<end);
        li.classList.toggle('done',time>=end);
        if(time>=start&&time<end)li.setAttribute('aria-current','step');else li.removeAttribute('aria-current');
        li.querySelector('b').style.transform=`scaleX(${fraction})`;
      });
      tabs.forEach((tab,i)=>tab.querySelector('b').style.transform=`scaleX(${i<index?1:i===index?progress:0})`);
      q('.mm-scrubber input').value=Math.round(progress*1000);
      panels[index].dataset.progress=progress.toFixed(4);
      const panel=panels[index];
      if(index===3){
        panel.querySelector('.mm-target-state').classList.toggle('matched',progress>.25);
        panel.querySelectorAll('.mm-match-row').forEach((row,j)=>{
          const p=clamp((progress-j*.32)/.62),line=clamp(p*1.8-.25);
          row.style.opacity=String(.3+.7*clamp(p*5));
          row.style.transform=`translateY(${8*(1-clamp(p*5))}px)`;
          row.querySelector('path').style.strokeDasharray='1';row.querySelector('path').style.strokeDashoffset=String(1-line);
          row.querySelector('circle').setAttribute('cx',String(3+91*line));
          const verdict=row.querySelector('.mm-match-verdict');verdict.style.opacity=String(clamp((p-.55)*4));verdict.style.transform=`translateY(${5*(1-clamp((p-.55)*4))}px)`;
        });
        panel.querySelector('.mm-match-conclusion').style.opacity=String(clamp((progress-.8)*5));
      }
      if(index===1){
        panel.querySelectorAll('.mm-library-card').forEach((card,j)=>{const p=clamp((progress-j*.17)/.48);card.style.opacity=String(clamp(p*4));card.style.transform=`translate(${(1-p)*(35-j*10)}px,${(1-p)*25}px) scale(${.92+.08*p})`;card.querySelector('img').style.transform=`scale(${1.06-.06*p})`;card.classList.toggle('collected',p>.7);});
        panel.querySelector('.mm-library-rail span').style.transform=`scaleX(${progress})`;
      }
      if(index===4){
        const shift=clamp((progress*duration()-5700)/450);
        panel.querySelector('.mm-skill-card').style.opacity=String(1-shift);
        panel.querySelector('.mm-skill-card').style.transform=`translateX(${-20*shift}px)`;
        panel.querySelector('.mm-skill-demo').style.opacity=String(shift);
        panel.querySelector('.mm-skill-demo').style.transform=`translateX(${20*(1-shift)}px)`;
        panel.querySelectorAll('.mm-skill-card dl>div').forEach((row,j)=>{const p=clamp((progress*duration()-j*270)/500);row.style.opacity=String(.15+.85*p);row.style.transform=`translateY(${6*(1-p)}px)`;});
      }
      if(index===0){
        const movement=clamp((elapsed-2100)/900),eased=movement*movement*(3-2*movement);
        panel.querySelector('.mm-experience-stage').style.setProperty('--collect',eased);
        panel.querySelectorAll('.mm-candidate-arrows g').forEach((arrow,position)=>{arrow.style.opacity=String(elapsed>=200+position*220?(elapsed>=1400?(position===1?1:.15):1):0);});
        panel.querySelectorAll('.mm-action-chips span').forEach((chip,position)=>{chip.classList.toggle('selected',position===1&&elapsed>=1400);chip.style.opacity=String(elapsed>=200+position*220?1:0);});
        panel.querySelector('.mm-selection-note').textContent=elapsed>=1400?'Rank 2 selected':'Three candidate actions';
        panel.querySelectorAll('.mm-state-card').forEach((card,position)=>{const amount=clamp((elapsed-2900-position*240)/650);card.style.opacity=String(amount);card.style.transform=`translateY(${24*(1-amount)}px) scale(${.88+.12*amount})`;});
      }
      if(index===2){
        const phase=elapsed<650?'before':elapsed<6500?'action':'after';
        panel.querySelectorAll('[data-scene]').forEach(im=>im.classList.toggle('shown',im.dataset.scene===phase));
        panel.querySelector('.mm-op-label').textContent=examples[index].record+' · '+({before:'before observation',action:'recorded action',after:'observed outcome'}[phase]);
        const intentStart=0,outcomeStart=.82;
        const write=(selector,text,start,span)=>{const fraction=Math.max(0,Math.min(1,(progress-start)/span));panel.querySelector(selector).textContent=progress<start?'…':text.slice(0,Math.ceil(fraction*text.length));};
        write('.mm-intent-output',examples[index].intent,intentStart,.16);
        write('.mm-outcome-output',examples[index].outcome,outcomeStart,.16);
        {
          const focus=clamp((elapsed-7000)/350),circle=clamp((elapsed-7300)/450);
          panel.querySelector('.mm-effect-highlight').style.opacity=String(circle);
          panel.querySelector('.mm-effect-highlight ellipse').style.strokeDasharray='1';
          panel.querySelector('.mm-effect-highlight ellipse').style.strokeDashoffset=String(1-circle);
          const zoom=`scale(${1+.55*focus})`;
          panel.querySelector('[data-scene="after"]').style.transform=zoom;
          panel.querySelector('.mm-effect-highlight').style.transform=zoom;
          panel.querySelectorAll('.mm-image-key span').forEach((el,j)=>el.classList.toggle('current',['before','action','after'][j]===phase));
        }
      }
      panel.querySelectorAll('.mm-candidate-arrows path').forEach(path=>{const len=path.getTotalLength();path.style.strokeDasharray=String(len);path.style.strokeDashoffset=String(len*(1-clamp(progress/.16)));});
      const takeaway=panel.querySelector('.mm-takeaway'),message=progress===1?takeaways[index]:'';
      if(takeaway.textContent!==message)takeaway.textContent=message;
      syncVideo();
    }
    function syncVideo(force=false){
      const v=video();if(!v)return;
      const start=+v.dataset.offset,end=+v.dataset.end;
      const active=elapsed>=start&&elapsed<end;
      const target=Math.max(0,Math.min((elapsed-start)/1000,Number.isFinite(v.duration)?Math.max(0,v.duration-.01):0));
      // Let the browser decode continuously; seek only for explicit timeline changes.
      if(Number.isFinite(v.duration)&&force)v.currentTime=target;
      if(playing&&active&&v.paused&&!v.ended)v.play().catch(()=>{});
      else if((!playing||!active)&&!v.paused)v.pause();
    }
    function pause(manual=true){if(manual){pending=false;resume=false;}playing=false;cancelFrame();video()?.pause();status();}
    function select(i,start=false){pause();index=i;elapsed=0;complete=false;holding=false;if(video())video().currentTime=0;panels.forEach((el,j)=>el.hidden=j!==i);tabs.forEach((el,j)=>{el.setAttribute('aria-selected',String(j===i));el.tabIndex=j===i?0:-1;});draw(0);status();if(start)play();}
    function finish(){pause(false);holding=false;complete=true;elapsed=duration();draw(1);status();if(q('.mm-auto').checked&&index<4&&visible&&!document.hidden)select(index+1,true);}
    function tick(now){
      if(!playing)return;
      elapsed+=lastTime?Math.min(250,now-lastTime):0;
      lastTime=now;const progress=Math.min(1,elapsed/duration());draw(progress);
      if(progress===1&&!holding){holding=true;status();}
      if(elapsed>=duration()+resultHold){finish();return;}raf=requestAnimationFrame(tick);
    }
    function play(){
      if(playing||!visible||document.hidden)return;
      pending=false;resume=false;if(complete){elapsed=0;complete=false;holding=false;if(video())video().currentTime=0;}
      playing=true;cancelFrame();status();
      syncVideo(true);
      raf=requestAnimationFrame(tick);
    }
    panels.forEach(panel=>panel.querySelector('video')?.addEventListener('loadedmetadata',()=>{if(panel===panels[index])syncVideo(true);}));
    q('.mm-play').addEventListener('click',()=>playing?pause():play());q('.mm-restart').addEventListener('click',()=>select(index,true));
    tabs.forEach((tab,i)=>tab.addEventListener('click',()=>select(i,!reduced.matches)));
    q('.mm-tabs').addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const i=e.key==='Home'?0:e.key==='End'?4:(index+(e.key==='ArrowRight'?1:4))%5;select(i,!reduced.matches);tabs[i].focus();});
    q('.mm-scrubber input').addEventListener('pointerdown',()=>pause());
    q('.mm-scrubber input').addEventListener('input',e=>{pause();const p=+e.target.value/1000;elapsed=p*duration();complete=p===1;holding=false;draw(p);syncVideo(true);status();});
    new IntersectionObserver(entries=>{const entry=entries[0],next=entry.isIntersecting&&entry.intersectionRect.height>=Math.min(280,innerHeight*.35);if(next===visible)return;visible=next;if(!visible){resume=playing;pause(false);}else if(pending||resume)play();},{threshold:[0,.2,.4,.6]}).observe(q('.mm-panels'));
    document.addEventListener('visibilitychange',()=>{if(document.hidden){resume=playing;pause(false);}else if(visible&&resume)play();});
    reduced.addEventListener('change',()=>{if(reduced.matches)pause();});
    select(0);pending=!reduced.matches;
  });
})();
