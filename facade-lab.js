const lab = document.querySelector('#facade-model');
const canvas = lab.querySelector('canvas');
const toolbar = lab.querySelector('.lab-toolbar');
const description = lab.querySelector('.lab-description');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const layerDescriptions = {
  all: ['Вся система', 'Между облицовкой и утеплителем оставляют воздушный зазор. Вес облицовки передаётся на стену через направляющие и кронштейны.'],
  skin: ['Облицовка', 'Наружные панели защищают фасад от осадков. Формат панелей и шаг швов согласуют с оконными проёмами и рисунком здания.'],
  rail: ['Подсистема', 'Вертикальные направляющие держат панели. Кронштейны связывают направляющие с основанием и позволяют выровнять плоскость фасада.'],
  base: ['Основание и утеплитель', 'Кронштейны крепят к несущей стене. Плиты утеплителя прилегают к основанию, а воздушный зазор остаётся перед ними.']
};
const controls = lab.querySelectorAll('[data-layer]');
let selectedLayer = 'all';
let model;

function selectLayer(layer) {
  selectedLayer = layer;
  lab.dataset.selected = layer;
  controls.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.layer === layer)));
  const [title, body] = layerDescriptions[layer];
  description.querySelector('h3').textContent = title;
  description.querySelector('p').textContent = body;
  description.classList.remove('changed');
  if (!reduceMotion.matches) requestAnimationFrame(() => description.classList.add('changed'));
  model?.select(layer);
}

controls.forEach(button => button.addEventListener('click', () => selectLayer(button.dataset.layer)));

const vertexSource = `
attribute vec3 aPosition;
attribute vec3 aColor;
uniform vec2 uRotation;
uniform vec2 uFit;
uniform vec3 uOffset;
varying vec3 vColor;
varying vec3 vSurface;

void main() {
  vec3 p = aPosition + uOffset;
  float cy = cos(uRotation.y);
  float sy = sin(uRotation.y);
  p = vec3(cy * p.x + sy * p.z, p.y, cy * p.z - sy * p.x);
  float cx = cos(uRotation.x);
  float sx = sin(uRotation.x);
  p = vec3(p.x, cx * p.y - sx * p.z, sx * p.y + cx * p.z);
  gl_Position = vec4(p.xy * uFit * 3.18, -.65 * p.z, 5.85 - p.z);
  vColor = aColor;
  vSurface = aPosition;
}`;

const fragmentSource = `
precision mediump float;
varying vec3 vColor;
varying vec3 vSurface;
void main() {
  vec3 grainCell = floor(vSurface * 135.0);
  float grain = fract(sin(dot(grainCell, vec3(12.9898, 78.233, 37.719))) * 43758.5453) - .5;
  float sheen = .06 * smoothstep(.1, .95, sin(vSurface.y * 1.8 + vSurface.x * 2.5) * .5 + .5);
  vec3 lit = vColor * (.94 + sheen + grain * .045);
  gl_FragColor = vec4(lit, 1.0);
}`;

function compileProgram(gl) {
  const program = gl.createProgram();
  [[gl.VERTEX_SHADER, vertexSource], [gl.FRAGMENT_SHADER, fragmentSource]].forEach(([type, source]) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader));
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  });
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
  return program;
}

function box(vertices, x, y, z, width, height, depth, color) {
  const points = [
    [x-width/2,y-height/2,z-depth/2], [x+width/2,y-height/2,z-depth/2],
    [x+width/2,y+height/2,z-depth/2], [x-width/2,y+height/2,z-depth/2],
    [x-width/2,y-height/2,z+depth/2], [x+width/2,y-height/2,z+depth/2],
    [x+width/2,y+height/2,z+depth/2], [x-width/2,y+height/2,z+depth/2]
  ];
  const faces = [
    [[4,5,6,7],1], [[0,3,2,1],.54], [[0,4,7,3],.65],
    [[1,2,6,5],.76], [[3,7,6,2],1.13], [[0,1,5,4],.46]
  ];
  faces.forEach(([indices, light]) => {
    [0,1,2,0,2,3].forEach(index => {
      vertices.push(...points[indices[index]], ...color.map(channel => Math.min(1, channel * light)));
    });
  });
}

function createMesh() {
  const base = [], rail = [], skin = [];
  box(base,0,0,-.17,2.52,2.38,.26,[.31,.41,.42]);
  for (let column=0; column<3; column++) {
    for (let row=0; row<3; row++) {
      const x = (column-1)*.81, y = (row-1)*.77;
      box(base,x,y,.045,.796,.754,.16,[.77,.68,.40]);
    }
  }
  for (const x of [-.89,0,.89]) {
    box(rail,x,0,.37,.075,2.31,.11,[.70,.83,.85]);
    box(rail,x+.04,0,.417,.14,2.31,.039,[.57,.72,.74]);
    for (const y of [-.78,0,.78]) {
      box(rail,x-.11,y,.243,.20,.14,.045,[.45,.62,.65]);
      box(rail,x-.045,y,.30,.045,.11,.14,[.64,.78,.81]);
      box(rail,x-.16,y,.273,.045,.045,.031,[.87,.91,.89]);
    }
  }
  for (let column=0; column<3; column++) {
    for (let row=0; row<4; row++) {
      const x=(column-1)*.82, y=(row-1.5)*.57;
      const front=column===2 ? [.43,.74,.72] : [.21,.51,.51];
      box(skin,x,y,.525,.794,.547,.077,front);
      box(skin,x,y-.251,.569,.773,.016,.013,[.72,.89,.82]);
    }
  }
  return [
    {id:'base', points:base, dir:-1},
    {id:'rail', points:rail, dir:0},
    {id:'skin', points:skin, dir:1}
  ];
}

function mountModel(gl) {
  const program = compileProgram(gl);
  const position = gl.getAttribLocation(program, 'aPosition');
  const color = gl.getAttribLocation(program, 'aColor');
  const rotation = gl.getUniformLocation(program, 'uRotation');
  const fit = gl.getUniformLocation(program, 'uFit');
  const offset = gl.getUniformLocation(program, 'uOffset');
  gl.useProgram(program);
  gl.enable(gl.DEPTH_TEST);
  gl.enableVertexAttribArray(position);
  gl.enableVertexAttribArray(color);

  const meshes = createMesh().map(({id,points,dir}) => {
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(points), gl.STATIC_DRAW);
    return {id, dir, buffer, count:points.length/6};
  });

  const state = {x:.26,y:-.74,spread:1};
  const target = {...state};
  let raf = 0;
  let activeLayer = selectedLayer;
  let drag = null;

  function schedule() {
    if (!raf && !gl.isContextLost()) raf = requestAnimationFrame(render);
  }

  function render() {
    raf = 0;
    const blend = reduceMotion.matches ? 1 : .16;
    let moving = false;
    for (const axis of ['x','y','spread']) {
      const difference = target[axis] - state[axis];
      moving ||= Math.abs(difference) > .003;
      state[axis] += Math.abs(difference) > .003 ? difference * blend : difference;
    }
    const ratio = Math.min(devicePixelRatio || 1, 1.75);
    const width = Math.max(1,Math.round(canvas.clientWidth*ratio));
    const height = Math.max(1,Math.round(canvas.clientHeight*ratio));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    gl.viewport(0,0,width,height);
    gl.clearColor(0,0,0,0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const aspect = width / height;
    gl.uniform2f(fit, Math.min(1,1/aspect), Math.min(1,aspect));
    gl.uniform2f(rotation,state.x,state.y);
    meshes.forEach(mesh => {
      if (activeLayer !== 'all' && mesh.id !== activeLayer) return;
      const separation = activeLayer === 'all' ? mesh.dir * state.spread : 0;
      gl.uniform3f(offset,-.33*separation,.075*separation,.89*separation);
      gl.bindBuffer(gl.ARRAY_BUFFER,mesh.buffer);
      gl.vertexAttribPointer(position,3,gl.FLOAT,false,24,0);
      gl.vertexAttribPointer(color,3,gl.FLOAT,false,24,12);
      gl.drawArrays(gl.TRIANGLES,0,mesh.count);
    });
    if (moving && blend < 1) schedule();
  }

  canvas.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    drag = {x:event.clientX,y:event.clientY};
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener('pointermove', event => {
    if (!drag || !event.isPrimary) return;
    target.y += (event.clientX - drag.x) * .009;
    target.x = Math.min(1.05,Math.max(-1.05,target.x + (event.clientY - drag.y) * .007));
    drag = {x:event.clientX,y:event.clientY};
    schedule();
  });
  canvas.addEventListener('lostpointercapture', () => { drag = null; });
  new ResizeObserver(schedule).observe(canvas);
  canvas.addEventListener('webglcontextlost', () => {
    canvas.hidden = true;
    toolbar.hidden = true;
    lab.querySelector('.lab-fallback').hidden = false;
  }, {once:true});
  canvas.hidden = false;
  toolbar.hidden = false;
  lab.querySelector('.lab-fallback').hidden = true;
  schedule();

  return {
    select(layer){ activeLayer = layer; schedule(); },
    rotate(direction){ target.y += direction * .32; schedule(); },
    separate(enabled){ target.spread = enabled ? 1 : 0; schedule(); }
  };
}

function loadModel() {
  try {
    const gl = canvas.getContext('webgl', {alpha:true,antialias:true,powerPreference:'low-power'});
    if (gl) model = mountModel(gl);
  } catch {
    // Layer descriptions and the static diagram remain available.
  }
}

toolbar.querySelectorAll('[data-rotate]').forEach(button => {
  button.addEventListener('click', () => model?.rotate(Number(button.dataset.rotate)));
});
toolbar.querySelector('[data-explode]').addEventListener('click', event => {
  const expand = event.currentTarget.getAttribute('aria-pressed') !== 'true';
  event.currentTarget.setAttribute('aria-pressed', String(expand));
  selectLayer('all');
  model?.separate(expand);
});

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    loadModel();
  }, {rootMargin:'280px'});
  observer.observe(lab);
} else {
  loadModel();
}

