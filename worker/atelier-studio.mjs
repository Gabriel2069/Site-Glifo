import {study,board,node,validateStudy} from './studio-schema.mjs';
import {matrixTools} from './atelier-matrix.mjs';
export function matrixStudy(data){
 const g=matrixTools.geometry(data.params),name=typeof data.name==='string'?data.name.trim().slice(0,140):'';
 if(!name)throw Error('Dê um nome à matriz.');
 const s=study(name,typeof data.projectId==='string'?data.projectId.slice(0,120):''),d=s.directions[0];
 const b=board('Matriz de fabricação','artboard',Math.max(64,g.w+10),Math.max(64,g.h+10));b.unit='mm';b.safe=0;
 const x=(b.width-g.w)/2,y=(b.height-g.h)/2;
 b.nodes.push(node('rect',{name:'Contorno da peça',x,y,w:g.w,h:g.h,radius:g.r,fillRole:'',fill:'#E8EBE9',stroke:'#18212C',strokeWidth:.2,text:''}));
 if(g.hole)b.nodes.push(node('circle',{name:'Marca de furo (não é subtração booleana)',x:x+g.cx-g.hole/2,y:y+g.cy-g.hole/2,w:g.hole,h:g.hole,fillRole:'',fill:'#F5F4F0',stroke:'#18212C',strokeWidth:.2,text:''}));
 d.boards.push(b);s.lastBoardId=b.id;s.lastTool='artboards';s.description='Matriz proveniente do Atelier. Prancha de referência, não arquivo CAD ou operação booleana.';if(!validateStudy(s))throw Error('Matriz inválida para o Studio.');return s;
}
