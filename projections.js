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

const buildingDetails = {
  "1905": [
    [
      0,
      0.55,
      "Остекление первых этажей",
      "Крупные витражи разделены светлыми простенками.",
      "1905.webp"
    ],
    [
      2,
      0.7,
      "Высотная часть",
      "На общем виде читается вертикальный рисунок башни.",
      "1905-side.webp"
    ]
  ],
  "clever": [
    [
      0,
      0.73,
      "Светлые пояса башни",
      "Горизонтальные пояса разбивают тёмный фасад на крупные участки.",
      "clever-fibre.jpg"
    ],
    [
      1,
      0.38,
      "Нижние этажи",
      "Со стороны аллеи видны витражи и чередование стекла с облицовкой.",
      "clever-detail.jpg"
    ]
  ],
  "kandinsky": [
    [
      1,
      0.64,
      "Выступающие витражи",
      "Остеклённые выступы добавляют глубину плоскости фасада.",
      "kandinsky-detail.jpg"
    ],
    [
      2,
      0.5,
      "Верхний карниз",
      "Вынесенный карниз завершает верхний объём здания.",
      "kandinsky.jpg"
    ]
  ],
  "kazan": [
    [
      1,
      0.53,
      "Горизонтальные пояса",
      "Пояса делят округлый фасад на крупные участки.",
      "kazan.jpg"
    ],
    [
      2,
      0.5,
      "Завершение башни",
      "В верхней части заметны закругление и более плотный рисунок поясов.",
      "kazan-detail.jpg"
    ],
    [
      0,
      0.5,
      "Входная группа",
      "Вход выделен отдельным объёмом на уровне улицы.",
      "kazan-entry-commons.webp",
      "https://commons.wikimedia.org/wiki/File:%D0%9A%D0%B0%D0%B7%D0%B0%D0%BD%D1%8C._%D0%92%D1%85%D0%BE%D0%B4_%D0%B2_%D0%B6%D0%B8%D0%BB%D0%BE%D0%B9_%D0%BA%D0%BE%D0%BC%D0%BF%D0%BB%D0%B5%D0%BA%D1%81_%C2%AB%D0%9B%D0%B0%D0%B7%D1%83%D1%80%D0%BD%D1%8B%D0%B5_%D0%BD%D0%B5%D0%B1%D0%B5%D1%81%D0%B0%C2%BB_(1).JPG"
    ]
  ],
  "lenina": [
    [
      2,
      0.53,
      "Светлые простенки",
      "Светлая сетка обрамляет тёмные оконные проёмы.",
      "lenina-detail.jpg"
    ],
    [
      3,
      0.78,
      "Ступенчатый силуэт",
      "Корпуса разной высоты формируют ступенчатый силуэт комплекса.",
      "lenina.jpg"
    ]
  ]
};

const facadeFinishes = {
  clever:{frame:'#c5c6ab', glass:'#527376', trim:'#dad4b6', spacing:.18},
  kandinsky:{frame:'#b6a387', glass:'#526373', trim:'#a77e58', spacing:.22},
  '1905':{frame:'#cbc5b2', glass:'#658597', trim:'#d7d4be', spacing:.26},
  kazan:{frame:'#a8bdce', glass:'#6e9aaf', trim:'#a9cadd', spacing:.08},
  lenina:{frame:'#d8cfb9', glass:'#526d7d', trim:'#ded7c3', spacing:.24}
};

function draw(canvas, model, view, {finish, featured, real} = {}) {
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

  const faces = model.parts.flatMap((item,index)=>partFaces(item,view).map(face=>({
    ...face,index,plot:face.points.map(view.map)
  })));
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
  if(real) {
    const shadow=context.createRadialGradient(width*.51,ground,0,width*.51,ground,width*.28);
    shadow.addColorStop(0,'#000a');
    shadow.addColorStop(1,'#0000');
    context.save();
    context.translate(0,ground*.79);
    context.scale(1,.21);
    context.fillStyle=shadow;
    context.fillRect(0,ground-width*.3,width,width*.6);
    context.restore();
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
    context.fillStyle=finish && face.kind==='wall' && face.index===0 ? finish.color : face.color;
    if(real) {
      const bottom=Math.max(...corners.map(([,y])=>y));
      const top=Math.min(...corners.map(([,y])=>y));
      const gradient=context.createLinearGradient(0,top,0,Math.max(top+1,bottom));
      gradient.addColorStop(0,face.kind==='roof'?'#9aacac':face.color);
      gradient.addColorStop(.42,face.color);
      gradient.addColorStop(1,face.kind==='roof'?'#435754':'#19282d');
      context.fillStyle=gradient;
    }
    context.fill();
    context.strokeStyle=face.index===featured?'#d5ec98':'#add3ce';
    context.lineWidth=1.05;
    context.stroke();
    if(face.kind !== 'wall' || face.solid) return;
    const [a,b,c,d]=corners;
    const joint=(u,v)=>[
      (a[0]*(1-u)+b[0]*u)*(1-v)+(d[0]*(1-u)+c[0]*u)*v,
      (a[1]*(1-u)+b[1]*u)*(1-v)+(d[1]*(1-u)+c[1]*u)*v
    ];
    if(finish && face.index===0) {
      const {rows,cols,seam,offset}=finish;
      for(let row=0;row<rows;row++) {
        const bottom=row/rows, top=(row+1)/rows;
        if(row) line(joint(0,bottom),joint(1,bottom),seam,1.15);
        for(let col=1;col<=cols;col++) {
          const x=(col-(offset && row%2 ? .5 : 0))/cols;
          if(x<1) line(joint(x,bottom),joint(x,top),seam,1.15);
        }
        line(joint(.01,top-.10/rows),joint(.99,top-.10/rows),'#ffffff2c',.7);
      }
      return;
    }
    if(real) {
      const {rows,cols}=face;
      for(let row=0; row<rows; row++) {
        const y=(row+.16)/rows, top=(row+.89)/rows;
        for(let col=0; col<cols; col++) {
          const left=(col+real.spacing/2)/cols, right=(col+1-real.spacing/2)/cols;
          const q=[joint(left,y),joint(right,y),joint(right,top),joint(left,top)];
          const seed=(row*19+col*13+face.index*7)%23;
          path(q,true);
          const reflection=context.createLinearGradient(...q[3],...q[1]);
          reflection.addColorStop(0,seed<2?'#b9a37f':real.glass);
          reflection.addColorStop(.48,seed<2?'#7b6651':'#3e5b68');
          reflection.addColorStop(1,'#13252e');
          context.fillStyle=reflection;
          context.fill();
          line(q[0],q[1],real.frame,.65);
          line(q[2],q[3],'#e8f4ec79',.45);
          if(cols<10 && scale>36) line(joint((left+right)/2,y),joint((left+right)/2,top),'#c3d6d05e',.45);
        }
        if(row%3===0) line(joint(0,row/rows),joint(1,row/rows),real.trim,.65);
      }
    }
    for(let i=1;i<face.rows;i++) line(joint(0,i/face.rows),joint(1,i/face.rows),'#9bc7ce54',.65);
    for(let i=1;i<face.cols;i++) line(joint(i/face.cols,0),joint(i/face.cols,1),face.pillars?'#c2d7d4be':'#9bc7ce65',face.pillars?1.8:.7);
    (face.bands||[]).forEach(v=>line(joint(0,v),joint(1,v),'#d0dfbf',1.45));
  });
  return point=>screen(view.map(point));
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
  const points=buildingDetails[key];
  if (!model || !assembly || !points) return;
  root.innerHTML=`
    <div class="building-stage">
      <div class="building-drawing">
        <canvas role="img"></canvas>
        <div class="building-markers" role="group" aria-label="Детали фасада">
          ${points.map(([, ,name],index)=>`<button type="button" class="building-marker" aria-label="${name}" aria-pressed="false">${index+1}</button>`).join('')}
        </div>
      </div>
      <div class="building-actions">
        <button type="button" class="projection-control" data-turn aria-label="Повернуть модель: ${model.name}">Повернуть</button>
        <button type="button" class="projection-control" data-split aria-pressed="false" aria-label="Разобрать объёмы: ${model.name}">Разобрать объёмы</button>
      </div>
    </div>
    <div class="building-parts" hidden><p>${model.description}</p><ul>${assembly.labels.map(label=>`<li>${label}</li>`).join('')}</ul></div>
    <div class="building-feature" hidden>
      <img alt="" decoding="async">
      <div>
        <p class="feature-title"></p><p class="feature-copy"></p>
        <p class="feature-credit" hidden><a></a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · уменьшенный снимок</p>
        <div class="feature-actions">
          <a class="photo-action" data-photo-jump href="${document.getElementById('gallery') ? '#gallery' : '#photos-'+key}">Дополнительные ракурсы</a>
          <button type="button" class="photo-action feature-close">Закрыть</button>
        </div>
      </div>
    </div>`;
  const canvas=root.querySelector('canvas');
  const turn=root.querySelector('[data-turn]');
  const split=root.querySelector('[data-split]');
  const parts=root.querySelector('.building-parts');
  const markers=Array.from(root.querySelectorAll('.building-marker'));
  const feature=root.querySelector('.building-feature');
  let selectedPoint=-1;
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
    const view=orbitView(yaw);
    const projectPoint=draw(canvas,{parts:parted},view,{featured:points[selectedPoint]?.[0],real:facadeFinishes[key]});
    if (projectPoint) {
      const [x,z]=view.toward;
      markers.forEach((marker,index)=>{
        const [partIndex,level]=points[index];
        const item=parted[partIndex];
        const point=[item.x+x*item.width*.49,item.bottom+(item.height-item.bottom)*level,item.z+z*item.depth*.49];
        const [left,top]=projectPoint(point);
        marker.style.left=left+'px';
        marker.style.top=top+'px';
      });
    }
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
  function showPoint(index) {
    selectedPoint=index;
    markers.forEach((marker,i)=>marker.setAttribute('aria-pressed',String(i===index)));
    feature.hidden=index<0;
    if(index>=0) {
      const [, ,name,copy,photo,credit]=points[index];
      feature.querySelector('.feature-credit').hidden=!credit;
      feature.querySelector('.feature-title').textContent=name;
      feature.querySelector('.feature-copy').textContent=copy;
      const image=feature.querySelector('img');
      if (credit) {
        const attribution=feature.querySelector('.feature-credit a');
        attribution.href=credit;
        attribution.textContent='Фото: MarSaf / Wikimedia Commons';
      }
      image.src='assets/'+photo;
      image.alt=name+' — '+model.name;
    }
    schedule();
  }
  markers.forEach((marker,index)=>marker.addEventListener('click',()=>showPoint(index===selectedPoint?-1:index)));
  feature.querySelector('[data-photo-jump]').addEventListener('click', event=>{
    const target=document.getElementById(event.currentTarget.hash.slice(1));
    if (target?.classList.contains('portfolio-photo-group')) target.open=true;
  });
  feature.querySelector('button').addEventListener('click',()=>{
    const marker=markers[selectedPoint];
    showPoint(-1);
    marker?.focus();
  });
  if ('ResizeObserver' in window) new ResizeObserver(schedule).observe(canvas);
  else window.addEventListener('resize',schedule);
  describe();
  schedule();
}

document.querySelectorAll('[data-projection]').forEach(mountProjection);
document.querySelectorAll('[data-building-model]').forEach(mountBuilding);


const finishes = [
  {name:'Керамогранит',image:'compare-porcelain.jpg',color:'#9e9b91',seam:'#3e423f',rows:5,cols:5,
    description:'Крупные плиты со спокойной раскладкой. Длинные горизонтальные швы подчёркивают пропорции здания.'},
  {name:'Фиброцемент',image:'clever-fibre.jpg',color:'#b8a78d',seam:'#655847',rows:7,cols:4,offset:true,
    description:'Смещённые вертикальные стыки дробят большую плоскость фасада.'},
  {name:'Металлические кассеты',image:'compare-metal.jpg',color:'#54818d',seam:'#162f38',rows:6,cols:8,
    description:'Частая сетка кассет формирует строгий ритм, особенно заметный вокруг витражей и на углах.'}
];

function mountFinishPreview(root) {
  const sample={parts:[
    part(0,0,4.2,1.9,3.8,5,7),
    part(.57,.98,1.29,.24,3.22,8,2,{bottom:.45,front:'#163e56',pillars:true}),
    part(-1.15,1.01,1.09,.29,1.06,2,2,{front:'#12394a'}),
    part(0,.01,4.32,1.98,.20,1,1,{front:'#263a40',solid:true})
  ]};
  root.innerHTML=`
    <div class="projection-inner">
      <div class="projection-heading">
        <div><p class="projection-kicker">Материалы фасада</p><h2>Примерка облицовки</h2></div>
        <p>Меняйте материал и сравнивайте цвет, размер панелей и раскладку швов на одном фасаде.</p>
      </div>
      <div class="projection-card">
        <div class="projection-drawing"><canvas role="img"></canvas></div>
        <div class="projection-copy finish-copy">
          <div class="projection-controls" role="group" aria-label="Материал облицовки">
            ${finishes.map((finish,index)=>`<button class="projection-control" type="button" data-finish="${index}" aria-pressed="false">${finish.name}</button>`).join('')}
          </div>
          <div aria-live="polite">
            <img class="finish-photo" alt="" loading="lazy" decoding="async">
            <h3></h3><p class="projection-description"></p>
          </div>
          <p class="projection-note">Цвет и раскладка показаны на условном фасаде.</p>
          <a class="projection-link" href="#brief">Запросить расчёт</a>
        </div>
      </div>
    </div>`;
  const canvas=root.querySelector('canvas');
  const buttons=Array.from(root.querySelectorAll('[data-finish]'));
  let selected=0;
  const view=orbitView(.5);
  const redraw=()=>draw(canvas,sample,view,{finish:finishes[selected]});
  function choose(index) {
    selected=index;
    const finish=finishes[index];
    buttons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
    root.querySelector('h3').textContent=finish.name;
    root.querySelector('.projection-description').textContent=finish.description;
    root.querySelector('.finish-photo').src='assets/'+finish.image;
    canvas.setAttribute('aria-label','Демонстрационный фасад. Облицовка: '+finish.name);
    redraw();
  }
  buttons.forEach((button,index)=>button.addEventListener('click',()=>choose(index)));
  root.querySelector('.projection-link').addEventListener('click',()=>{
    const topic=document.querySelector('#request [name=topic]');
    topic.value='Вентилируемый фасад · '+finishes[selected].name;
    topic.dispatchEvent(new Event('input',{bubbles:true}));
  });
  if ('ResizeObserver' in window) new ResizeObserver(redraw).observe(canvas);
  else window.addEventListener('resize',redraw);
  choose(0);
}

document.querySelectorAll('[data-finish-preview]').forEach(mountFinishPreview);
