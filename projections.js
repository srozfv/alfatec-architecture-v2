const part = (x, z, width, depth, height, rows, cols, options = {}) =>
  ({x,z,width,depth,height,rows,cols,bottom:0,...options});

const models = {
  clever:{
    name:'Clever Park', city:'Екатеринбург',
    description:'Высотный корпус соединён с протяжённым крылом. Светлые горизонтальные пояса разбивают тёмный фасад.',
    parts:[
      part(-1.6,.24,1.8,1.66,6.45,17,5,{bands:[.20,.43,.70,.94]}),
      part(.15,-.13,2.1,1.55,3.15,8,7,{bands:[.35,.93]}),
      part(1.59,-.60,1.6,1.4,2.05,5,5,{bands:[.91]})
    ]
  },
  kandinsky:{
    name:'Кандинский',city:'Екатеринбург',
    description:'Светлый верхний объём опирается на тёмный цоколь. Вынесенный карниз подчёркивает силуэт дома.',
    parts:[
      part(-.53,0,4.8,1.83,1.15,3,13,{front:'#162b3c'}),
      part(.12,-.16,3.5,1.60,4.18,9,10,{bottom:1.15,front:'#314d56',bands:[.63]}),
      part(.12,-.16,3.78,1.85,4.33,1,1,{bottom:4.18,front:'#71594a',solid:true}),
      part(-2.20,-.41,1.46,1.41,2.09,5,4,{front:'#203e49'})
    ]
  },
  '1905':{
    name:'19/05',city:'Екатеринбург',
    description:'Фасад читается через высокие остеклённые секции и выраженные вертикальные простенки.',
    parts:[
      part(-.16,0,2.78,1.64,.52,1,7,{front:'#22434b'}),
      part(-.76,.04,1.29,1.54,4.24,9,3,{bottom:.52,front:'#2d4d55',pillars:true}),
      part(.39,-.17,1.72,1.77,4.75,10,5,{bottom:.52,front:'#243f50',pillars:true})
    ]
  },
  kazan:{
    name:'Лазурные Небеса',city:'Казань',
    description:'Округлый силуэт башни пересекают горизонтальные пояса. На боковой проекции видно её вытянутый профиль.',
    parts:[
      part(0,0,2.5,1.48,.57,1,8,{front:'#223c51'}),
      part(0,0,2.05,1.31,7.20,31,20,{bottom:.45,round:true,front:'#24435a',bands:[.23,.54,.88,.95]}),
      part(0,0,1.92,1.24,7.42,1,20,{bottom:7.20,round:true,front:'#425c72',solid:true})
    ]
  },
  lenina:{
    name:'Ленина 8',city:'Екатеринбург',
    description:'Корпуса разной высоты объединяет строгая сетка светлых простенков. Отступы между объёмами видны в аксонометрии.',
    parts:[
      part(-1.7,-.15,1.58,1.70,4.85,10,5,{front:'#355057',pillars:true}),
      part(-.61,.14,1.10,1.37,2.38,5,4,{front:'#25414b',pillars:true}),
      part(.76,.38,1.86,1.68,3.72,8,6,{front:'#3d5761',pillars:true}),
      part(1.31,-.71,1.40,1.54,5.75,12,5,{front:'#284551',pillars:true})
    ]
  }
};

const views = {
  front:{label:'Вид спереди', map:([x,y,z])=>[x,-y,z], right:false, top:false},
  side:{label:'Вид сбоку', map:([x,y,z])=>[-z,-y,x],right:true,top:false},
  axon:{label:'Аксонометрия',map:([x,y,z])=>[.88*x-.57*z,.25*x+.38*z-.93*y,.53*x+.81*z+.26*y],right:true,top:true}
};

const assemblies = {
  clever:{labels:['Высотный корпус','Среднее крыло','Нижнее крыло'],offsets:[[-1.05,.3,.2],[0,0,0],[.9,0,-.3]]},
  kandinsky:{labels:['Цоколь','Основной объём','Карниз','Боковое крыло'],offsets:[[0,-.48,0],[.13,.37,0],[.13,1.05,0],[-.9,.05,-.3]]},
  '1905':{labels:['Основание','Нижняя секция','Высотная секция'],offsets:[[0,-.46,0],[-.72,.24,.14],[.74,.4,-.14]]},
  kazan:{labels:['Основание','Стеклянная башня','Верхнее завершение'],offsets:[[0,-.62,0],[0,.2,0],[0,1.1,0]]},
  lenina:{labels:['Левый корпус','Нижняя перемычка','Передний корпус','Высотный корпус'],offsets:[[-.85,.30,0],[-.15,-.44,.45],[.62,0,.68],[.82,.52,-.65]]}
};

function orbitView(yaw) {
  const cos=Math.cos(yaw), sin=Math.sin(yaw);
  const tilt=.39;
  return {
    toward:[sin,cos],
    top:true,
    map:([x,y,z])=>{
      const depth=sin*x+cos*z;
      return [cos*x-sin*z,Math.sin(tilt)*depth-Math.cos(tilt)*y,Math.cos(tilt)*depth+Math.sin(tilt)*y];
    }
  };
}

function partFaces(item, view) {
  const {x,z,width,depth,height,bottom,rows,cols,solid,bands,pillars} = item;
  const front = item.front || '#264552';
  const face = (points, kind, color, divisions = cols) =>
    ({points,kind,color,cols:divisions,rows,solid,bands,pillars});
  if (item.round) {
    const ring = Array.from({length:cols}, (_, i) => {
      const angle = 2*Math.PI*i/cols;
      return [x+width/2*Math.cos(angle),z+depth/2*Math.sin(angle)];
    });
    const toward = view.toward || (view === views.front ? [0,1] : view === views.side ? [1,0] : [.55,.82]);
    const sides = ring.flatMap(([a,b], i) => {
      const [c,d] = ring[(i+1)%cols];
      const angle = 2*Math.PI*(i+.5)/cols;
      const facing = Math.cos(angle)*toward[0]+Math.sin(angle)*toward[1];
      if (facing <= 0) return [];
      const colors = [front, '#2b4a60','#34566a','#406477'];
      return [face([[a,bottom,b],[c,bottom,d],[c,height,d],[a,height,b]],'wall',colors[Math.min(3,Math.floor(facing*4))],1)];
    });
    if (view.top) sides.push(face(ring.map(([a,b])=>[a,height,b]),'roof','#547581'));
    return sides;
  }
  const left=x-width/2, right=x+width/2, back=z-depth/2, near=z+depth/2;
  const faces=[];
  const [towardX,towardZ]=view.toward || [view.right ? 1 : 0,view === views.side ? 0 : 1];
  if (Math.abs(towardZ)>.015) {
    const visibleZ=towardZ>0 ? near : back;
    faces.push(face([[left,bottom,visibleZ],[right,bottom,visibleZ],[right,height,visibleZ],[left,height,visibleZ]],'wall',front));
  }
  if (Math.abs(towardX)>.015) {
    const visibleX=towardX>0 ? right : left;
    faces.push(face([[visibleX,bottom,near],[visibleX,bottom,back],[visibleX,height,back],[visibleX,height,near]],'wall','#1a3544',Math.max(3,Math.round(cols*depth/width))));
  }
  if (view.top) faces.push(face([[left,height,near],[right,height,near],[right,height,back],[left,height,back]],'roof','#486470'));
  return faces;
}

function draw(canvas, model, view) {
  if (!canvas.clientWidth || !canvas.clientHeight) return;
  const context = canvas.getContext('2d');
  if (!context) return;
  const ratio = Math.min(devicePixelRatio || 1, 2);
  const width = Math.max(1, canvas.clientWidth);
  const height = Math.max(1, canvas.clientHeight);
  const pixelsX=Math.round(width*ratio), pixelsY=Math.round(height*ratio);
  if(canvas.width!==pixelsX || canvas.height!==pixelsY) {
    canvas.width=pixelsX;
    canvas.height=pixelsY;
  }
  context.setTransform(ratio,0,0,ratio,0,0);
  context.clearRect(0,0,width,height);

  const faces = model.parts.flatMap(item=>partFaces(item,view)).map(face=>({...face,plot:face.points.map(view.map)}));
  const points = faces.flatMap(face=>face.plot);
  const minX=Math.min(...points.map(p=>p[0])), maxX=Math.max(...points.map(p=>p[0]));
  const minY=Math.min(...points.map(p=>p[1])), maxY=Math.max(...points.map(p=>p[1]));
  const scale=Math.min(width*.82/Math.max(.5,maxX-minX),height*.75/Math.max(.5,maxY-minY));
  const screen = ([x,y])=>[width/2+(x-(minX+maxX)/2)*scale,height/2+(y-(minY+maxY)/2)*scale];
  const ground = screen([0,maxY])[1]+5;

  function path(vertices, close = false) {
    context.beginPath();
    context.moveTo(...vertices[0]);
    vertices.slice(1).forEach(point=>context.lineTo(...point));
    if (close) context.closePath();
  }
  function line(a,b,color,size=1) {
    path([a,b]);
    context.strokeStyle=color;
    context.lineWidth=size;
    context.stroke();
  }
  line([width*.065,ground],[width*.935,ground],'#72b6b579');
  for(let i=1;i<20;i++) {
    const x=width*.065+width*.87*i/20;
    line([x,ground],[x,ground+(i%5===0?10:4)],'#72b6b579');
  }
  const depth=face=>face.plot.reduce((sum,p)=>sum+p[2],0)/face.plot.length;
  faces.sort((a,b)=>depth(a)-depth(b));
  faces.forEach(face=>{
    const corners=face.plot.map(screen);
    path(corners,true);
    context.fillStyle=face.color;
    context.fill();
    context.strokeStyle='#add3ce';
    context.lineWidth=1.05;
    context.stroke();
    if(face.kind !== 'wall' || face.solid) return;
    const [a,b,c,d]=corners;
    const joint=(u,v)=>[
      (a[0]*(1-u)+b[0]*u)*(1-v)+(d[0]*(1-u)+c[0]*u)*v,
      (a[1]*(1-u)+b[1]*u)*(1-v)+(d[1]*(1-u)+c[1]*u)*v
    ];
    for(let i=1;i<face.rows;i++) line(joint(0,i/face.rows),joint(1,i/face.rows),'#9bc7ce54',.65);
    for(let i=1;i<face.cols;i++) line(joint(i/face.cols,0),joint(i/face.cols,1),face.pillars?'#c2d7d4be':'#9bc7ce65',face.pillars?1.8:.7);
    (face.bands||[]).forEach(v=>line(joint(0,v),joint(1,v),'#d0dfbf',1.45));
  });
}

function mountProjection(root) {
  const requested = new URLSearchParams(location.search).get('object');
  const fixed = Object.hasOwn(models,root.dataset.project) ? root.dataset.project : null;
  let key = fixed || (Object.hasOwn(models,requested) ? requested : 'clever');
  let view = 'axon';
  const projects = Object.entries(models);
  root.innerHTML = `
    <div class="projection-inner">
      <div class="projection-heading">
        <div><p class="projection-kicker">Портфолио · Архитектурная графика</p><h2>Проекции объектов</h2></div>
        <p>Сравните силуэт здания спереди и сбоку или рассмотрите его объёмы в аксонометрии.</p>
      </div>
      ${fixed ? '' : `<div class="projection-controls" role="group" aria-label="Объекты портфолио">${projects.map(([id,item])=>`<button type="button" class="projection-control" data-object="${id}" aria-pressed="${id===key}">${item.name}</button>`).join('')}</div>`}
      <div class="projection-card">
        <div class="projection-drawing">
          <div class="projection-controls projection-views" role="group" aria-label="Вид проекции">
            ${Object.entries(views).map(([id,item])=>`<button type="button" class="projection-control" data-view="${id}" aria-pressed="${id===view}">${item.label}</button>`).join('')}
          </div>
          <canvas role="img"></canvas>
        </div>
        <div class="projection-copy">
          <p class="projection-city"></p><h3></h3><p class="projection-description"></p>
          <p class="projection-note">Схема по фотографиям. Пропорции приблизительные.</p>
          ${fixed ? `<a class="projection-link" href="index.html?object=${key}#project-projections">Все проекции</a>` : '<a class="projection-link" href="">Смотреть объект</a>'}
        </div>
      </div>
    </div>`;
  const canvas = root.querySelector('canvas');
  const rerender = () => draw(canvas,models[key],views[view]);
  function update() {
    const item = models[key];
    root.querySelector('.projection-city').textContent=item.city;
    root.querySelector('h3').textContent=item.name;
    root.querySelector('.projection-description').textContent=item.description;
    canvas.setAttribute('aria-label',`${item.name}. ${views[view].label}. ${item.description}`);
    if(!fixed) root.querySelector('.projection-link').href='detail.html?project='+key;
    root.querySelectorAll('[data-object]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.object===key)));
    root.querySelectorAll('[data-view]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.view===view)));
    rerender();
  }
  root.querySelectorAll('[data-object]').forEach(button=>button.addEventListener('click',()=>{key=button.dataset.object;update();}));
  root.querySelectorAll('[data-view]').forEach(button=>button.addEventListener('click',()=>{view=button.dataset.view;update();}));
  if ('ResizeObserver' in window) new ResizeObserver(rerender).observe(canvas);
  else window.addEventListener('resize',rerender);
  update();
}

function mountBuilding(root) {
  const key=root.dataset.buildingModel;
  const model=models[key];
  const assembly=assemblies[key];
  if (!model || !assembly) return;
  root.innerHTML=`
    <div class="building-stage">
      <canvas role="img"></canvas>
      <div class="building-actions">
        <button type="button" class="projection-control" data-turn aria-label="Повернуть модель: ${model.name}">Повернуть</button>
        <button type="button" class="projection-control" data-split aria-pressed="false" aria-label="Разобрать объёмы: ${model.name}">Разобрать объёмы</button>
      </div>
    </div>
    <div class="building-parts" hidden><p>${model.description}</p><ul>${assembly.labels.map(label=>`<li>${label}</li>`).join('')}</ul></div>`;
  const canvas=root.querySelector('canvas');
  const turn=root.querySelector('[data-turn]');
  const split=root.querySelector('[data-split]');
  const parts=root.querySelector('.building-parts');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let yaw=.56, targetYaw=yaw, separation=0, targetSeparation=0;
  let dragX=null;
  let frame=0;

  function schedule() {
    if(!frame) frame=requestAnimationFrame(render);
  }
  function render() {
    frame=0;
    const blend=reduced.matches?1:.2;
    const yawDelta=targetYaw-yaw;
    const separationDelta=targetSeparation-separation;
    yaw+=Math.abs(yawDelta)>.004?yawDelta*blend:yawDelta;
    separation+=Math.abs(separationDelta)>.004?separationDelta*blend:separationDelta;
    const parted=model.parts.map((item,index)=>{
      const [x,y,z]=assembly.offsets[index];
      return {...item,x:item.x+x*separation,z:item.z+z*separation,bottom:item.bottom+y*separation,height:item.height+y*separation};
    });
    draw(canvas,{parts:parted},orbitView(yaw));
    if(blend<1 && (Math.abs(yawDelta)>.004 || Math.abs(separationDelta)>.004)) schedule();
  }
  function describe() {
    canvas.setAttribute('aria-label',`${model.name}. ${targetSeparation ? 'Объёмы разнесены.' : 'Собранная модель.'} ${model.description}`);
  }
  canvas.addEventListener('pointerdown',event=>{
    if (!event.isPrimary || event.button!==0) return;
    dragX=event.clientX;
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener('pointermove',event=>{
    if (dragX===null || !event.isPrimary) return;
    targetYaw+=(event.clientX-dragX)*.013;
    dragX=event.clientX;
    schedule();
  });
  canvas.addEventListener('lostpointercapture',()=>{dragX=null;});
  turn.addEventListener('click',()=>{targetYaw+=Math.PI/4;schedule();});
  split.addEventListener('click',()=>{
    targetSeparation=targetSeparation?0:1;
    split.setAttribute('aria-pressed',String(!!targetSeparation));
    parts.hidden=!targetSeparation;
    describe();
    schedule();
  });
  if ('ResizeObserver' in window) new ResizeObserver(schedule).observe(canvas);
  else window.addEventListener('resize',schedule);
  describe();
  schedule();
}

document.querySelectorAll('[data-projection]').forEach(mountProjection);
document.querySelectorAll('[data-building-model]').forEach(mountBuilding);

