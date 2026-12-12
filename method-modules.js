/* Original figure panels on the left; the same clock drives the steps on the right. */
(() => {
  const chapters=[
    {id:'explore',name:'Exploration',box:[0,0,389,627.12],title:'Autonomous exploration',intro:'Follow the original exploration panel as its intention, ranked action, and interaction record appear.',steps:[[0,'State the intention','The agent records the physical effect it expects before acting.'],[600,'Explore ranked actions','Lower-ranked candidates can be tried alongside preferred actions.'],[1400,'Preserve the action and intention','Keep the chosen action connected to its original anticipated effect.'],[2500,'Save the interaction','The before and after observations complete the record used for offline discovery.']]},
    {id:'failures',name:'Failure Library',box:[414,0,426,240],title:'Collect recurring difficulties',intro:'Repeatedly difficult states become concrete targets for useful-effect discovery.',steps:[[0,'Identify limited progress','Review recorded trajectories for configurations where the agent repeatedly gets stuck.'],[700,'Collect the difficult states','Gather the observations that characterize these recurring problems.'],[1000,'Build the failure library','Use the collection to guide which action effects are worth retaining.']]},
    {id:'surprises',name:'Unexpected Effects',box:[414,262,426,365.12],title:'Find an effect the agent overlooked',intro:'Compare the intention shown in the panel with the physical change that followed.',steps:[[0,'Read the original intention','Start from what the agent said it expected before execution.'],[500,'Follow the executed action','Connect the manipulation to the resulting observation.'],[1400,'Notice an additional change','A physical effect appears beyond the originally stated goal.'],[2450,'Compare intention and outcome','Identify which observed change was absent from the original intention.'],[3000,'Retain a candidate effect','The unexpected relationship becomes a candidate for failure-guided review.']]},
    {id:'verify',name:'Verify & Filter',box:[865,0,278,627.12],title:'Assess usefulness against failures',intro:'The filter asks whether each unexpected effect could resolve a relevant difficult configuration.',steps:[[0,'Bring in the candidates','Review effects together with the recorded actions and supporting observations.'],[800,'Connect effects to difficulties','Compare candidate relationships with configurations in the failure library.'],[2000,'Assess relevance','Check whether an effect offers a useful way to address a recurring difficulty.'],[2800,'Keep or discard','Keep useful relationships with their evidence; discard changes without a relevant benefit.']]},
    {id:'skills',name:'Skill Consolidation',box:[1168,0,332,627.12],title:'Consolidate a reusable skill',intro:'Turn selected evidence into manipulation rules grounded in observable garment structure.',steps:[[0,'Create a skill description','Organize the useful relationship and its supporting evidence.'],[450,'Specify conditions and strategy','Describe when to use the skill, how to act, and when to stop.'],[1800,'Consolidate related skills','Organize the discovered strategies while preserving their applicability constraints.'],[3500,'Keep a reusable library','Freeze the acquired library before deployment on unseen garments.']]}
  ];
  const mediaDir='public/images/framework-evidence/';
  const sequence=['before.jpg','action.jpg',...[105,122,135,147,160,175,187,200].map(n=>`sequence-${n}.jpg`),'after.jpg'];
  const candidates=[
    {rank:1,score:92,name:'Pull the hem corner outward',a:[664,563],b:[792,601]},
    {rank:2,score:81,name:'Pull the candidate cuff to the right',a:[682,479],b:[813,455]},
    {rank:3,score:67,name:'Pull the upper-left edge outward',a:[499,319],b:[407,336]}
  ];
  const examples={
    0:{record:'R0059',intent:'Pull the inward-folded candidate right cuff outward to release the sleeve fold.',original:'抓住右侧内收的袖口向右外侧拉开，解除袖部折叠。',outcome:'The image-right sleeve extends outward and its cuff becomes more distinct. The left cuff is also more exposed; substantial body folds remain.',source:'public/images/framework-evidence/exploration-R0059-provenance.json'},
    2:{record:'E353',intent:'Grasp the candidate inward-folded right cuff and pull down-right to release the sleeve beside the body.',original:'抓住右侧内收的袖口向右下方拉开，释放叠在衣身旁的袖部。',outcome:'A sleeve-like region on the image-left becomes exposed beyond the recorded intention. The intended right-side release remains unverified.',source:'public/images/framework-evidence/E353-report.md'}
  };
  const outputBox=i=>`<div class="mm-record" data-record="${examples[i].record}"><header><strong>Recorded interaction · ${examples[i].record}</strong><span>Intent / observed outcome</span></header><div><label>INTENT <small>recorded before execution · translated</small></label><p class="mm-intent-output"></p></div><div><label>OUTCOME <small>observation-based description</small></label><p class="mm-outcome-output"></p></div><details><summary>Original intention and source</summary><p lang="zh">${examples[i].original}</p>${i===0?'<p class="mm-score-provenance">Scores 92, 81, and 67 are illustrative values for this animation, not historical model scores or probabilities. The candidate ordering comes from retrospective review; rank 2 spatially matches the executed action. The selection sequence illustrates the method rather than replaying a verified online sampling decision.</p>':''}<a href="${examples[i].source}">Read the source record</a></details></div>`;
  const operation=i=>{
    if(i===0)return `<div class="mm-exploration-example"><div class="mm-op-stack"><img class="shown" data-scene="before" src="${mediaDir}explore-R0059-before.jpg" alt="R0059 recorded before observation"><img data-scene="action" src="${mediaDir}explore-R0059-action.jpg" alt="R0059 actual recorded action"><img data-scene="after" src="${mediaDir}explore-R0059-after.jpg" alt="R0059 observed outcome"><svg class="mm-candidate-arrows" viewBox="0 0 1280 720" aria-label="Three retrospective action candidates">${candidates.map(c=>`<g data-rank="${c.rank}"><path d="M${c.a[0]} ${c.a[1]} L${c.b[0]} ${c.b[1]}"/><circle cx="${c.a[0]}" cy="${c.a[1]}" r="16"/><text x="${c.a[0]}" y="${c.a[1]+6}">${c.rank}</text><circle cx="${c.b[0]}" cy="${c.b[1]}" r="5"/></g>`).join('')}</svg><span class="mm-op-label">R0059 · before observation</span></div><div class="mm-ranking"><div class="mm-ranking-title"><strong>Candidate scores</strong><span>Three candidate actions</span></div>${candidates.map(c=>`<div class="mm-candidate" data-rank="${c.rank}"><span class="mm-rank-number">${c.rank}</span><span>${c.name}</span><span class="mm-score">Score: <strong>${c.score}</strong></span><b>${c.rank===2?'Matches executed action':''}</b></div>`).join('')}<p class="mm-selection-note">Compare the three candidates.</p></div></div>`;
    if(i===2)return `<div class="mm-surprise-example"><div class="mm-op-stack"><img class="shown" data-scene="before" src="${mediaDir}before.jpg" alt="E353 before observation"><img data-scene="action" src="${mediaDir}action.jpg" alt="E353 recorded action"><img data-scene="after" src="${mediaDir}after.jpg" alt="E353 after observation with the image-left region exposed"><svg class="mm-effect-highlight" viewBox="0 0 1200 675" aria-label="Newly exposed image-left sleeve-like region"><ellipse cx="585" cy="320" rx="95" ry="65"/></svg><span class="mm-op-label">E353 · before observation</span></div><div class="mm-image-key"><span>Before</span><span>Recorded action</span><span>Observed outcome</span></div></div>`;
    if(i===3)return `<div class="mm-op-focus"><img src="${mediaDir+(i===0?'exploration.png':'filter.png')}" alt="${i===0?'Diversity-oriented exploration diagram':'Useful versus irrelevant effects from the manuscript'}"><span class="mm-op-window" aria-hidden="true"></span></div>`;
    if(i===4)return `<video controls playsinline muted preload="metadata" poster="public/images/revised-skills/slide_top_layer_off_fold.jpg" aria-label="Opposite-side unfolding demonstration"><source src="public/videos/revised-skills/slide_top_layer_off_fold.mp4" type="video/mp4"></video>`;
    const files=i===1?['failure3.jpg','failure4.jpg','failure5.jpg']:sequence;
    return `<div class="mm-op-stack">${files.map((file,j)=>`<img class="${j===0?'shown':''}" src="${mediaDir+file}" alt="${i===1?'Illustrative difficult garment state':'E353 recorded observation or execution frame'}">`).join('')}<span class="mm-op-label"></span></div>`;
  };
  const mediaNotes=[
    'R0059 · recorded before/action/after observations. Candidate reconstruction and score provenance are available in the source details below.',
    'Difficult states C3–C5 from the local gallery; visually persistent occlusion does not establish confirmed execution or formal failure labels.',
    'E353: recorded observations and sampled wrist-camera frames. This is a separate example from the schematic on the left; material identity and causal mechanism remain uncertain.',
    'Manuscript examples: useful unfolding is retained; rotation without a relevant benefit is discarded.',
    'G2 deployment example, separate from the schematic. 8× playback from frames retained at 32×; the clip is not a traced E353 continuation.'
  ];
  const parsed=new DOMParser().parseFromString(document.getElementById('embedded-framework')?.innerHTML || window.GEM_METHOD_SVG,'image/svg+xml');
  if(parsed.querySelector('parsererror')) return;
  const source=parsed.documentElement;
  document.querySelectorAll('[data-method-modules]').forEach(root=>{
    const reduced=matchMedia('(prefers-reduced-motion: reduce)'),prefix=root.id||'diagram-player';
    root.classList.add('method-modules');
    root.innerHTML=`<header class="mm-heading"><h3>Inside the framework</h3></header><div class="mm-tabs" role="tablist" aria-label="Framework modules">${chapters.map((c,i)=>`<button type="button" role="tab" id="${prefix}-tab-${i}" aria-controls="${prefix}-panel-${i}" aria-selected="${i===0}" tabindex="${i===0?0:-1}" data-module="${i}"><span class="mm-number">0${i+1}</span><span>${c.name}</span><i aria-hidden="true"><b></b></i></button>`).join('')}</div><div class="mm-controls"><span class="mm-status" role="status">Module 1 of 5</span><div><label><input type="checkbox" class="mm-auto" checked> Auto-advance</label><button class="mm-play" type="button">Play</button><button class="mm-restart" type="button">Restart</button></div></div><div class="mm-panels">${chapters.map((c,i)=>`<article class="mm-panel" data-example="${i}" role="tabpanel" id="${prefix}-panel-${i}" aria-labelledby="${prefix}-tab-${i}" ${i?'hidden':''}><div class="mm-artwork" data-artwork="${c.id}"></div><div class="mm-copy"><p class="mm-kicker">Module ${i+1} of 5</p><h4>${c.title}</h4><p>${c.intro}</p><div class="mm-operation">${operation(i)}</div><p class="mm-op-caption">${mediaNotes[i]}</p>${examples[i]?outputBox(i):''}<ol class="mm-steps">${c.steps.map((step,j)=>`<li><span class="mm-step-number" aria-hidden="true">${j+1}</span><div><strong>${step[1]}</strong><p>${step[2]}</p><span class="mm-step-track" aria-hidden="true"><b></b></span></div></li>`).join('')}</ol></div></article>`).join('')}</div><footer class="mm-footer"><div class="mm-scrubber"><label for="${prefix}-position">Module progress</label><input id="${prefix}-position" type="range" min="0" max="1000" value="0" step="1" aria-label="Module playback position"></div><p>Shared playback progress · the original framework illustrates the method; the operation view provides corresponding diagrams or separately sourced examples.</p></footer>`;
    const q=s=>root.querySelector(s),panels=[...root.querySelectorAll('.mm-panel')],tabs=[...root.querySelectorAll('.mm-tabs button')];
    // Keep the evidence available without making it part of the playback height.
    panels.forEach(panel=>{
      const record=panel.querySelector('.mm-record');
      let details=record?.querySelector('details');
      if(!details){details=document.createElement('details');details.innerHTML='<summary>Evidence & source</summary>';}
      else details.querySelector('summary').textContent='Evidence & source';
      details.classList.add('mm-evidence');
      details.querySelector('summary').after(panel.querySelector('.mm-op-caption'));
      panel.querySelector('.mm-copy').append(details);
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
      svg.setAttribute('viewBox',chapter.box.join(' '));svg.setAttribute('role','img');svg.setAttribute('aria-label',chapter.name+' panel from the original GEM framework');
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
    let index=0,elapsed=0,playing=false,visible=false,pending=!reduced.matches,raf=null,lastTime=0,complete=false,resume=false;
    const duration=14000;
    const video=()=>panels[index].querySelector('video');
    function cancelFrame(){cancelAnimationFrame(raf);lastTime=0;}
    function status(){window.GEMControls.set(q('.mm-play'),playing?'pause':complete?'replay':'play',playing?'Pause module':complete?'Replay module':elapsed?'Continue module':'Play module');q('.mm-status').textContent=`Module ${index+1} of 5 · ${complete?'Complete':playing?'Playing':'Paused'}`;root.dataset.playing=String(playing);}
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
        const regions=index===0?[[1,1,42,55],[47,1,52,55],[47,61,52,38],[1,61,42,38]]:[[1,10,33,37],[34,10,30,37],[65,10,34,37],[1,60,33,38],[34,60,30,38],[65,60,34,38]];
        const rect=regions[Math.min(regions.length-1,Math.floor(progress*regions.length))],box=panel.querySelector('.mm-op-window');
        ['left','top','width','height'].forEach((key,i)=>box.style[key]=rect[i]+'%');
      }
      if(index===1){const frame=Math.min(2,Math.floor(progress*3));panel.querySelectorAll('.mm-op-stack img').forEach((im,i)=>im.classList.toggle('shown',i===frame));panel.querySelector('.mm-op-label').textContent=['C3 · Folded side','C4 · Overlapping layers','C5 · Narrow body'][frame];}
      if(index===0||index===2){
        const phase=index===0?(progress<.64?'before':progress<.82?'action':'after'):(progress<.3?'before':progress<.58?'action':'after');
        panel.querySelectorAll('[data-scene]').forEach(im=>im.classList.toggle('shown',im.dataset.scene===phase));
        panel.querySelector('.mm-op-label').textContent=examples[index].record+' · '+({before:'before observation',action:'recorded action',after:'observed outcome'}[phase]);
        const intentStart=index===0?.44:.08,outcomeStart=index===0?.83:.6;
        const write=(selector,text,start,span)=>{const fraction=Math.max(0,Math.min(1,(progress-start)/span));panel.querySelector(selector).textContent=progress<start?'Shown at the corresponding point in this replay.':text.slice(0,Math.ceil(fraction*text.length));};
        write('.mm-intent-output',examples[index].intent,intentStart,.15);
        write('.mm-outcome-output',examples[index].outcome,outcomeStart,index===0?.15:.3);
        if(index===0){
          panel.querySelectorAll('.mm-candidate').forEach((row,j)=>{row.classList.toggle('revealed',progress>=.14+j*.08);row.classList.toggle('selected',j===1&&progress>=.44);});
          panel.querySelectorAll('.mm-candidate-arrows g').forEach((g,j)=>{g.style.opacity=phase==='before'&&progress>=.14+j*.08?(progress>=.44?(j===1?1:.18):1):0;});
          panel.querySelector('.mm-selection-note').textContent=progress>=.44?'Rank 2 highlighted · spatial match to the recorded action.':'Candidates appear in their recorded retrospective order.';
        }else{
          panel.querySelector('.mm-effect-highlight').style.opacity=phase==='after'?1:0;
          panel.querySelectorAll('.mm-image-key span').forEach((el,j)=>el.classList.toggle('current',['before','action','after'][j]===phase));
        }
      }
    }
    function pause(manual=true){if(manual){pending=false;resume=false;}playing=false;cancelFrame();video()?.pause();status();}
    function select(i,start=false){pause();index=i;elapsed=0;complete=false;if(video())video().currentTime=0;panels.forEach((el,j)=>el.hidden=j!==i);tabs.forEach((el,j)=>{el.setAttribute('aria-selected',String(j===i));el.tabIndex=j===i?0:-1;});draw(0);status();if(start)play();}
    function finish(){pause(false);complete=true;elapsed=duration;draw(1);status();if(q('.mm-auto').checked&&index<4&&visible&&!document.hidden)select(index+1,true);}
    function tick(now){
      if(!playing)return;
      const v=video();
      if(v){if(Number.isFinite(v.duration)&&v.duration>0)elapsed=v.currentTime/v.duration*duration;}
      else elapsed+=lastTime?Math.min(250,now-lastTime):0;
      lastTime=now;const progress=Math.min(1,elapsed/duration);draw(progress);
      if(progress===1){finish();return;}raf=requestAnimationFrame(tick);
    }
    function play(){
      if(playing||!visible||document.hidden)return;
      pending=false;resume=false;if(complete){elapsed=0;complete=false;if(video())video().currentTime=0;}
      playing=true;cancelFrame();status();
      if(video()){video().muted=true;video().play().catch(()=>{pause();q('.mm-status').textContent='Video paused · use its play control';});}
      raf=requestAnimationFrame(tick);
    }
    panels.forEach(panel=>{const v=panel.querySelector('video');if(!v)return;
      v.addEventListener('ended',()=>{if(playing&&video()===v)finish();});
      v.addEventListener('pause',()=>{if(playing&&video()===v&&!v.ended)pause();});
      v.addEventListener('play',()=>{if(!playing&&video()===v&&visible){playing=true;complete=false;status();cancelFrame();raf=requestAnimationFrame(tick);}});
    });
    q('.mm-play').addEventListener('click',()=>playing?pause():play());q('.mm-restart').addEventListener('click',()=>select(index,true));
    tabs.forEach((tab,i)=>tab.addEventListener('click',()=>select(i)));
    q('.mm-tabs').addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const i=e.key==='Home'?0:e.key==='End'?4:(index+(e.key==='ArrowRight'?1:4))%5;select(i);tabs[i].focus();});
    q('.mm-scrubber input').addEventListener('pointerdown',()=>pause());
    q('.mm-scrubber input').addEventListener('input',e=>{pause();const p=+e.target.value/1000;elapsed=p*duration;complete=p===1;if(video()&&Number.isFinite(video().duration))video().currentTime=p*video().duration;draw(p);status();});
    new IntersectionObserver(entries=>{const entry=entries[0],next=entry.isIntersecting&&entry.intersectionRect.height>=Math.min(280,innerHeight*.35);if(next===visible)return;visible=next;if(!visible){resume=playing;pause(false);}else if(pending||resume)play();},{threshold:[0,.2,.4,.6]}).observe(q('.mm-panels'));
    document.addEventListener('visibilitychange',()=>{if(document.hidden){resume=playing;pause(false);}else if(visible&&resume)play();});
    reduced.addEventListener('change',()=>{if(reduced.matches)pause();});
    select(0);pending=!reduced.matches;
  });
})();
