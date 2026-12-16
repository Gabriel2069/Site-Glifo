// Parametric manufacturing outline. All dimensions are millimeters.
export function createMatrixTools(){
 const num=(v,min,max)=>typeof v==='number'&&Number.isFinite(v)&&v>=min&&v<=max;
 function geometry(p){if(!p||!['plate','disc','tag'].includes(p.kind)||!num(p.w,5,256)||!num(p.h,5,256)||!num(p.radius,0,128)||!num(p.hole,0,100)||!num(p.margin,0,100))throw Error('Confira as medidas (5 a 256 mm).');const w=p.w,h=p.kind==='disc'?p.w:p.h,r=p.kind==='disc'?w/2:p.radius;if(r>Math.min(w,h)/2)throw Error('Raio maior que metade da peça.');const hole=p.kind==='tag'?p.hole:0;if(p.kind==='tag'&&(hole<2||p.margin<1||p.margin+hole>Math.min(w,h)-1||p.margin+hole/2<r&&r>h/2-hole/2))throw Error('O furo deve ficar dentro da peça, com margem suficiente.');return {w,h,r,hole,cx:p.margin+hole/2,cy:h/2,kind:p.kind};}
 function svg(p){const g=geometry(p),{w,h,r,hole,cx,cy}=g;return '<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'mm" height="'+h+'mm" viewBox="0 0 '+w+' '+h+'"><g fill="none" stroke="#18212c" stroke-width=".2"><rect x=".1" y=".1" width="'+(w-.2)+'" height="'+(h-.2)+'" rx="'+Math.max(0,r-.1)+'"/>'+(hole?'<circle cx="'+cx+'" cy="'+cy+'" r="'+hole/2+'"/>':'')+'</g></svg>';}
 return {geometry,svg};
}
export const matrixTools=createMatrixTools();
