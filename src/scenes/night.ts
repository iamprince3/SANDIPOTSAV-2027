import * as T from "three";
import {GLTFLoader} from "three/examples/jsm/loaders/GLTFLoader.js";
import {rooms,type RoomDesign} from "../data";

export interface World {enter(id:string):void;dispose():void}
function release(group:T.Object3D){
 const geometries=new Set<T.BufferGeometry>(),materials=new Set<T.Material>(),textures=new Set<T.Texture>();
 group.traverse(o=>{if(o instanceof T.Mesh||o instanceof T.Points){geometries.add(o.geometry);for(const m of Array.isArray(o.material)?o.material:[o.material]){
 materials.add(m);for(const value of Object.values(m))if(value instanceof T.Texture)textures.add(value);
 }}});geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());textures.forEach(t=>t.dispose());
}
export function startWorld(host:HTMLElement):World{
 const renderer=new T.WebGLRenderer({alpha:true,antialias:innerWidth>800,powerPreference:"low-power"});
 renderer.setClearColor(0,0);renderer.setPixelRatio(Math.min(devicePixelRatio,innerWidth<800?1:1.4));host.append(renderer.domElement);
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(53,1,.1,70),loader=new GLTFLoader();
 scene.add(new T.HemisphereLight(0xfff8ea,0x55647d,2.1));
 const key=new T.DirectionalLight(0xffdfb4,3);key.position.set(-3,8,7);scene.add(key);
 let room=new T.Group(),entered=0,revision=0,stopped=false,raf=0,px=0,py=0,cx=0,progress=0,dirty=true;
 let screens:T.Mesh[]=[];let lastFrame=0;let focus:T.Mesh|undefined,focusTime=0;let animated:T.Mesh[]=[];const reduced=matchMedia("(prefers-reduced-motion: reduce)");
 const particleGeo=new T.BufferGeometry();const positions=Array.from({length:540},(_,i)=>Math.sin(i*43.769)*(i%3===2?12:7));
 particleGeo.setAttribute("position",new T.Float32BufferAttribute(positions,3));const dust=new T.Points(particleGeo,new T.PointsMaterial({color:0xffdbba,size:.018,transparent:true,opacity:.6}));scene.add(dust);
 // A single clip-space pass conceals the environment swap while the camera advances.
 const mist=new T.ShaderMaterial({transparent:true,depthWrite:false,depthTest:false,
 uniforms:{phase:{value:1},tint:{value:new T.Color("#aabdc7")}},
 vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",
 fragmentShader:`varying vec2 vUv;uniform float phase;uniform vec3 tint;
 void main(){float wave=sin(vUv.x*11.+vUv.y*5.+phase*3.)*.08+sin(vUv.x*19.-vUv.y*9.)*.035;
 float cloud=smoothstep(-.2,.9,vUv.y+wave);gl_FragColor=vec4(tint,(1.-phase)*(1.-phase)*(.12+.46*cloud));}`});
 const veil=new T.Mesh(new T.PlaneGeometry(2,2),mist);veil.frustumCulled=false;veil.renderOrder=100;scene.add(veil);
 function build(spec:RoomDesign){
 const metal=new T.MeshStandardMaterial({color:0x353d4a,metalness:.65,roughness:.34});
 const trim=new T.MeshStandardMaterial({color:spec.color,emissive:spec.color,emissiveIntensity:.46,metalness:.55,roughness:.32});
 const box=new T.BoxGeometry();
 function mesh(g:T.BufferGeometry,m:T.Material,x:number,y:number,z:number){
 const o=new T.Mesh(g,m);o.position.set(x,y,z);room.add(o);return o}
 function block(x:number,y:number,z:number,w:number,h:number,d:number,m:T.Material=metal){const o=mesh(box,m,x,y,z);o.scale.set(w,h,d);return o}
 const industrial=spec.form==="machine"||spec.form==="console";
 const surface=new T.TextureLoader().load("/rooms/"+(industrial?"hangar_concrete_floor_diff_1k.jpg":"marble_01_diff_1k.jpg"),()=>dirty=true);
 surface.colorSpace=T.SRGBColorSpace;surface.wrapS=surface.wrapT=T.RepeatWrapping;surface.repeat.set(6,5);
 const floor=new T.MeshStandardMaterial({map:surface,color:industrial?0x878b9b:0x999aa4,metalness:.18,roughness:.65,transparent:true,opacity:.73});
 block(0,-.24,-4,24,.32,20,floor);
 for(const side of [-1,1]){
 block(side*3,-.061,-4,.028,.018,20,trim);
 for(let i=0;i<(spec.form==="stage"?3:0);i++){const z=1-i*4,x=side*(5.6-i*.12);
 block(x,2,z,.21,4.2,.32);block(x,2,z+.18,.035,3.6,.015,trim);block(x,.12,z,.52,.32,.63);for(const y of [.32,3.75,3.98])block(x,y,z,.39,.085,.49,trim);
 if(spec.form==="stage"){const curtain=new T.MeshStandardMaterial({color:i%2?0x63172f:0x822437,roughness:.87});block(x+side*.27,2.9,z,.5,3.25,.32,curtain)}
 }}
 const heroX=innerWidth<700?.65:2.8;
 if(spec.form==="orbit"||spec.form==="machine"){for(let i=0;i<3;i++){const ring=mesh(new T.TorusGeometry(1.5+i*.21,.026,8,72),trim,heroX,2.8,-5);ring.rotation.set(.6+i*.5,.4+i*.8,0);animated.push(ring)}}
 if(spec.form==="console"){for(let i=0;i<3;i++){const x=heroX+(i-1)*1.45;block(x,.68,-3,1.42,1.42,.75);const monitor=block(x,1.8,-3,1.34,.85,.12);monitor.rotation.x=-.14;
 for(let j=0;j<7;j++){const bar=block(x-.49+j*.16,1.69,-2.9,.095,.2+Math.abs(Math.sin(j+i))*.39,.03,trim);animated.push(bar)}}}
 if(spec.form==="colonnade"){for(let i=0;i<5;i++){const x=heroX-2.2+i*1.1;mesh(new T.CylinderGeometry(.14,.24,3.1,16),metal,x,1.56,-6);block(x,3.2,-6,.55,.16,.55,trim)}block(heroX,3.47,-6,5.5,.35,.76)}
 if(spec.form==="stage"){for(let i=0;i<3;i++)block(heroX,i*.13,-4-i*.22,5-i*.32,.18,2.5,metal)}
 const corridor=host.dataset.room==="gallery";
 const photoLoader=new T.TextureLoader();
 if(corridor){
 const wall=new T.MeshStandardMaterial({color:0x3b3044,side:T.DoubleSide,roughness:.72});
 const arc=mesh(new T.CylinderGeometry(9,9,3.8,48,1,true,Math.PI-.7,1.4),wall,heroX,1.95,2);arc.receiveShadow=true;
 }
 spec.pictures?.forEach((name,i,list)=>{const a=(i-(list.length-1)/2)*.59;const x=heroX+Math.sin(a)*(corridor?8.8:4.8),z=corridor?2-8.8*Math.cos(a):-6+1.7*(1-Math.cos(a));
 const frame=block(x,corridor?2:3,z,2.36,1.65,.12,trim);frame.rotation.y=-a*(corridor?1:.45);
 const tex=photoLoader.load("/images/world/"+name+".webp",()=>dirty=true);tex.colorSpace=T.SRGBColorSpace;
 const photo=mesh(new T.PlaneGeometry(2.25,1.54),new T.MeshBasicMaterial({map:tex}),x,corridor?2:3,z+.09);photo.rotation.y=frame.rotation.y;
 if(spec.form==="exhibition"){
 photo.userData.index=i;screens.push(photo);
 const mat=photo.material as T.MeshBasicMaterial;
 mat.onBeforeCompile=shader=>{shader.fragmentShader=shader.fragmentShader.replace("#include <map_fragment>",`
 vec2 uv=vMapUv;vec2 edge=pow(abs(uv-.5)*2.,vec2(8.));vec2 offset=(uv-.5)*edge*.07;
 vec4 sampled=texture2D(map,uv-offset);sampled.r=texture2D(map,uv-offset*1.5).r;sampled.b=texture2D(map,uv-offset*.45).b;
 diffuseColor*=sampled;diffuseColor.rgb+=.17*max(edge.x,edge.y);
 `);};
 }
 });
 if(spec.model){const ticket=revision;loader.load("/rooms/"+spec.model+".glb",({scene:model})=>{
 if(stopped||ticket!==revision){release(model);return}
 const bounds=new T.Box3().setFromObject(model),size=bounds.getSize(new T.Vector3()),center=bounds.getCenter(new T.Vector3());
 const scale=(spec.form==="orbit"?3:5.2)/Math.max(size.x,size.y,size.z);model.scale.setScalar(scale);
 model.position.set(heroX-center.x*scale,-bounds.min.y*scale,-4.8-center.z*scale);room.add(model);dirty=true;
 },undefined,()=>{host.dataset.model="unavailable"})}
 }
 function enter(id:string){revision++;scene.remove(room);release(room);room=new T.Group();scene.add(room);animated=[];screens=[];entered=performance.now();progress=0;dirty=true;host.dataset.room=id;
 const spec=rooms[id];if(spec){key.color.set(spec.color);mist.uniforms.tint.value.set(spec.color);build(spec)}dust.material.color.set(spec?.color??"#ffdda0")}
 function pick(e:MouseEvent){
 if(!screens.length||(e.target as HTMLElement).closest("button,a,.dossier,dialog,header,.room-dock"))return;
 const ray=new T.Raycaster();ray.setFromCamera(new T.Vector2(2*e.clientX/innerWidth-1,1-2*e.clientY/innerHeight),camera);
 const hit=ray.intersectObjects(screens)[0];if(hit){focus=hit.object as T.Mesh;focusTime=performance.now();dirty=true;}
 }
 addEventListener("click",pick);
 function resize(){camera.fov=innerWidth<700?61:50;camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight,false);dirty=true}
 function pointer(e:PointerEvent){px=e.clientX/innerWidth-.5;py=e.clientY/innerHeight-.5}
 function draw(t:number){raf=requestAnimationFrame(draw);if(document.hidden)return;
 const delta=Math.min(.05,Math.max(0,(t-lastFrame)/1000));lastFrame=t;const damping=1-Math.exp(-8*delta);
 const quiet=reduced.matches;if(quiet&&!dirty)return;dirty=false;const u=quiet?1:Math.min(1,(t-entered)/1100),entry=(1-u)**3;
 progress+=(Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))-progress)*damping;cx+=((quiet?0:px)-cx)*damping;
 const id=host.dataset.room,arc=(progress-.45)*.95;
 const gallery=id==="gallery",gaming=id==="gaming";
 const x=gallery?1.8+4.4*Math.sin(arc):gaming?-1.3+progress*3.3:progress*1.65;
 camera.position.set(x+cx*.32+entry*1.2,2.13+(quiet?0:py*.09)+entry*.35, gallery?2+3.1*Math.cos(arc):7+entry*3.6-progress*(gaming?4.2:3.6));
 veil.visible=u<1;mist.uniforms.phase.value=u;const aim=new T.Vector3(gallery?2.8+7*Math.sin(arc):.2+progress*(gaming?2.8:1.6),1.9,gallery?-6:-4);
 if(focus){const f=quiet?1:Math.min(1,(t-focusTime)/900),ease=f*f*(3-2*f);
 const offset=new T.Vector3(0,0,3).applyQuaternion(focus.quaternion);camera.position.lerp(offset.add(focus.position),ease);aim.lerp(focus.position,ease);
 if(f===1){window.dispatchEvent(new CustomEvent("gallery-art",{detail:focus.userData.index}));focus=undefined;}}
 camera.lookAt(aim);dust.rotation.y=quiet?0:t*.000012;
 animated.forEach((o,i)=>{if(o.geometry instanceof T.TorusGeometry)o.rotation.z=quiet?0:t*.00015*(i+1);else o.scale.y=.27+.16*Math.sin(t*.002+i)});
 host.dataset.progress=progress.toFixed(3);host.dataset.pose=[...camera.position.toArray(),...camera.quaternion.toArray()].map(v=>v.toFixed(4)).join(",");renderer.render(scene,camera)}
 function lost(e:Event){e.preventDefault();cancelAnimationFrame(raf);host.dataset.mode="light"}
 function restored(){dirty=true;delete host.dataset.mode;raf=requestAnimationFrame(draw)}
 renderer.domElement.addEventListener("webglcontextlost",lost);renderer.domElement.addEventListener("webglcontextrestored",restored);
 resize();addEventListener("resize",resize);addEventListener("pointermove",pointer);raf=requestAnimationFrame(draw);
 return {enter,dispose(){stopped=true;removeEventListener("click",pick);cancelAnimationFrame(raf);removeEventListener("resize",resize);removeEventListener("pointermove",pointer);renderer.domElement.removeEventListener("webglcontextlost",lost);renderer.domElement.removeEventListener("webglcontextrestored",restored);release(scene);renderer.dispose();renderer.forceContextLoss();renderer.domElement.remove()}}
}

