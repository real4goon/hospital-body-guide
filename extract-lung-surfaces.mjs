import fs from 'node:fs/promises';
import path from 'node:path';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
if(!process.argv[2])throw Error('Usage: node extract-lung-surfaces.mjs /path/to/3d-vh-m-lung.glb');
const source=await fs.readFile(process.argv[2]);
const loaded=await new GLTFLoader().parseAsync(source.buffer.slice(source.byteOffset,source.byteOffset+source.byteLength),'');
loaded.scene.updateMatrixWorld(true);
const names=[['R_upper','lung_surface_r_upper'],['R_middle','lung_surface_r_middle'],['R_lower','lung_surface_r_lower'],['L_upper','lung_surface_l_upper'],['L_lower','lung_surface_l_lower']];
const gltf={asset:{version:'2.0',generator:'Hospital Body Guide · HRA lung surface extraction',copyright:'Kristen Browne and Heidi Schlehlein, HuBMAP HRA Lung Male v1.4, CC BY 4.0'},scene:0,scenes:[{nodes:[]}],nodes:[],meshes:[],bufferViews:[],accessors:[],buffers:[{byteLength:0}]};
let offset=0;const chunks=[];
function accessor(array,type,componentType,bounds){const data=Buffer.from(array.buffer,array.byteOffset,array.byteLength);const view=gltf.bufferViews.length;gltf.bufferViews.push({buffer:0,byteOffset:offset,byteLength:data.length});chunks.push(data);offset+=data.length;if(offset%4){const pad=Buffer.alloc(4-offset%4);chunks.push(pad);offset+=pad.length;}const id=gltf.accessors.length;gltf.accessors.push({bufferView:view,componentType,count:array.length/(type==='VEC3'?3:1),type,...bounds});return id;}
let triangles=0;
for(const [suffix,key]of names){
 const group=loaded.scene.getObjectByName('VH_M_lungs_'+suffix+'_lobe');if(!group)throw Error('Missing lobe '+suffix);
 const positions=[],normals=[],indices=[];const box=new T.Box3();
 group.traverse(n=>{if(!n.isMesh)return;const p=n.geometry.getAttribute('position'),normal=n.geometry.getAttribute('normal'),index=n.geometry.index,base=positions.length/3,nm=new T.Matrix3().getNormalMatrix(n.matrixWorld);for(let i=0;i<p.count;i++){const v=new T.Vector3().fromBufferAttribute(p,i).applyMatrix4(n.matrixWorld);box.expandByPoint(v);positions.push(...v.toArray());const nor=new T.Vector3().fromBufferAttribute(normal,i).applyNormalMatrix(nm);normals.push(...nor.toArray());}if(index)for(let i=0;i<index.count;i++)indices.push(base+index.getX(i));else for(let i=0;i<p.count;i++)indices.push(base+i);});
 const a=accessor(new Float32Array(positions),'VEC3',5126,{min:box.min.toArray(),max:box.max.toArray()}),b=accessor(new Float32Array(normals),'VEC3',5126),c=accessor(new Uint32Array(indices),'SCALAR',5125);const node=gltf.nodes.length;gltf.nodes.push({name:key,mesh:gltf.meshes.length});gltf.scenes[0].nodes.push(node);gltf.meshes.push({name:key,primitives:[{attributes:{POSITION:a,NORMAL:b},indices:c,mode:4}]});triangles+=indices.length/3;
 console.log(key,'triangles',indices.length/3,'bounds',box.min.toArray(),box.max.toArray());
}
gltf.buffers[0].byteLength=offset;let json=Buffer.from(JSON.stringify(gltf));if(json.length%4)json=Buffer.concat([json,Buffer.alloc(4-json.length%4,32)]);const binary=Buffer.concat(chunks);const header=Buffer.alloc(12);header.writeUInt32LE(0x46546c67);header.writeUInt32LE(2,4);header.writeUInt32LE(12+8+json.length+8+binary.length,8);const jh=Buffer.alloc(8);jh.writeUInt32LE(json.length);jh.writeUInt32LE(0x4e4f534a,4);const bh=Buffer.alloc(8);bh.writeUInt32LE(binary.length);bh.writeUInt32LE(0x004e4942,4);const result=Buffer.concat([header,jh,json,bh,binary]);await fs.writeFile(path.resolve(import.meta.dirname,'lung-surfaces.glb'),result);console.log({triangles,bytes:result.length});
