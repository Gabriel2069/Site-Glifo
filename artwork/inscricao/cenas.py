"""Run in Blender 4.3 with --background --python to rebuild the three editable plates."""
import bpy as b
from pathlib import Path

directory = Path(__file__).resolve().parent
mark = directory.parents[1] / 'public/brand/oficio/emblema-do-grifo-lunar.svg'

from math import sin,cos,pi
from mathutils import Vector
b.ops.wm.read_factory_settings(use_empty=True)
s=b.context.scene
s.render.engine='CYCLES'
s.cycles.samples=24
s.cycles.max_bounces=4
s.cycles.use_denoising=False
s.render.film_transparent=True
s.world=b.data.worlds.new('Céu')
s.world.color=(.13,.15,.21)
s.view_settings.view_transform='AgX'
s.view_settings.look='AgX - Medium High Contrast'
s.render.image_settings.file_format='PNG'
def material(name,color,metal,rough,scale,depth):
 m=b.data.materials.new(name)
 m.use_nodes=True
 nodes=m.node_tree.nodes
 bs=nodes.get('Principled BSDF')
 bs.inputs['Base Color'].default_value=(*color,1)
 bs.inputs['Metallic'].default_value=metal
 bs.inputs['Roughness'].default_value=rough
 tex=nodes.new('ShaderNodeTexNoise')
 tex.inputs['Scale'].default_value=scale
 bump=nodes.new('ShaderNodeBump')
 bump.inputs['Strength'].default_value=.38
 bump.inputs['Distance'].default_value=depth
 m.node_tree.links.new(tex.outputs['Fac'],bump.inputs['Height'])
 m.node_tree.links.new(bump.outputs['Normal'],bs.inputs['Normal'])
 return m
gold=material('Latão',(.83,.495,.175),.94,.22,385,.0025)
satin=material('Tinta',(.013,.036,.066),.23,.43,460,.008)
def aim(o,t=(0,0,0)):
 o.rotation_euler=(Vector(t)-o.location).to_track_quat('-Z','Y').to_euler()
def light(loc,energy,size,color,width):
 b.ops.object.light_add(type='AREA',location=loc)
 l=b.context.object
 l.data.shape='RECTANGLE';l.data.size=size;l.data.size_y=width
 l.data.energy=energy;l.data.color=color;aim(l)
light((-3,4,4),780,4,(1,.9,.72),1.8)
light((4,-1,2),490,4,(.52,.8,1),.8)
light((1,1,5),340,2,(1,.87,.57),.65)
light((-4,-4,1),530,3,(.59,.4,1),2)
b.ops.object.camera_add(location=(0,0,10))
cam=b.context.object;s.camera=cam;cam.data.type='ORTHO'
def render(name,width,height,span):
 cam.data.ortho_scale=span
 s.render.resolution_x=width;s.render.resolution_y=height
 s.render.filepath=str(directory / (name+'.png'))
 b.ops.wm.save_as_mainfile(filepath=str(directory / (name+'.blend')),compress=True)
 b.ops.render.render(write_still=True)
 for o in list(s.objects):
  if o.type in ['CURVE','MESH']:b.data.objects.remove(o,do_unlink=True)
s.world.color=(.042,.04,.06)
key=next(o for o in s.objects if o.type=='LIGHT' and o.data.energy==340)
key.data.energy=550
key.data.size=1.3
b.ops.import_curve.svg(filepath=str(mark))
o=next(o for o in s.objects if o.type=='CURVE')
o.select_set(True);b.context.view_layer.objects.active=o
b.ops.object.origin_set(type='ORIGIN_GEOMETRY',center='BOUNDS')
o.location=(0,0,0)
o.scale*=3.4/o.dimensions.y
b.ops.object.transform_apply(location=False,rotation=False,scale=True)
o.data.materials.clear();o.data.materials.append(gold)
o.data.extrude=.011;o.data.bevel_depth=.003;o.data.bevel_resolution=4
o.data.resolution_u=4
o.rotation_euler=(.09,-.18,-.042)
render('grifo',1200,1200,4.05)
s.world.color=(.13,.15,.21)
key.data.energy=340
key.data.size=2
gold=material('Latão dos aros',(.83,.495,.175),.94,.26,195,.0028)
for r,t in [(2,.018),(2.13,.008),(1.83,.004)]:
 b.ops.mesh.primitive_torus_add(major_radius=r,minor_radius=t,major_segments=320,minor_segments=12)
 b.context.object.data.materials.append(gold)
for i in range(144):
 a=2*pi*i/144
 b.ops.mesh.primitive_cube_add(size=1,location=(2.066*cos(a),2.066*sin(a),0))
 o=b.context.object;o.rotation_euler.z=a;o.scale=(.079 if i%6==0 else .027,.009,.012);o.data.materials.append(gold)
for a,r in [(.31,.1),(2.48,.064),(4.7,.134),(5.46,.048)]:
 b.ops.mesh.primitive_uv_sphere_add(radius=r,location=(2*cos(a),2*sin(a),.055))
 b.context.object.data.materials.append(gold);b.ops.object.shade_smooth()
render('limbo',1260,1260,4.55)
n=275
vertices=[];faces=[]
for j in range(n):
 for i in range(n):
  x=12*(i/(n-1)-.5);y=9*(j/(n-1)-.5)
  u=x*.76-y*.87+.46*cos(y*1.17+x*.36)+.35*cos(.9*x)
  z=.36*sin(2.8*u)+.17*sin(5*u+.7)+.035*sin(8*u+2*x)+.22*cos(y*.86+x*.34)
  vertices.append((x,y,z))
  k=j*n+i
  if i*j:faces.append((k-n-1,k-n,k,k-1))
mesh=b.data.meshes.new('Drapeado');mesh.from_pydata(vertices,[],faces)
o=b.data.objects.new('Tecido',mesh);s.collection.objects.link(o);mesh.materials.append(satin)
for p in mesh.polygons:p.use_smooth=True
render('seda',1800,1200,11.9)
