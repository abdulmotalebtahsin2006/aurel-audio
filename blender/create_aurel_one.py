import bpy
import math
from mathutils import Vector

# AUREL AUDIO — Aurel One / first production-style prototype
# Run inside Blender's Scripting workspace. This creates a clean scene
# and exports an optimized GLB beside this script.

bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete(use_global=False)

for datablocks in (bpy.data.materials, bpy.data.curves, bpy.data.meshes):
    for block in list(datablocks):
        if block.users == 0:
            datablocks.remove(block)

def make_material(name, color, metallic=0.0, roughness=0.35):
    mat = bpy.data.materials.new(name)
    mat.diffuse_color = (*color, 1.0)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (*color, 1.0)
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Roughness"].default_value = roughness
    return mat

shell = make_material("Aurel | Graphite ceramic", (0.075, 0.095, 0.10), 0.48, 0.24)
metal = make_material("Aurel | Satin titanium", (0.48, 0.54, 0.54), 0.82, 0.22)
cushion = make_material("Aurel | Memory foam", (0.018, 0.023, 0.025), 0.0, 0.82)
accent = make_material("Aurel | Soft sage", (0.27, 0.38, 0.31), 0.38, 0.3)
inner = make_material("Aurel | Inner acoustic mesh", (0.035, 0.045, 0.047), 0.18, 0.62)

def smooth(obj):
    if obj.type == "MESH":
        for poly in obj.data.polygons:
            poly.use_smooth = True
    return obj

def bevelled_box(name, location, dimensions, bevel, material):
    bpy.ops.mesh.primitive_cube_add(size=1, location=location)
    obj = bpy.context.object
    obj.name = name
    obj.dimensions = dimensions
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    mod = obj.modifiers.new("Precision soft edges", "BEVEL")
    mod.width = bevel
    mod.segments = 5
    mod2 = obj.modifiers.new("Weighted corner normals", "WEIGHTED_NORMAL")
    obj.data.materials.append(material)
    return smooth(obj)

def cylinder(name, location, radius, depth, material, vertices=64):
    bpy.ops.mesh.primitive_cylinder_add(vertices=vertices, radius=radius, depth=depth,
                                       end_fill_type="NGON", location=location,
                                       rotation=(math.radians(90), 0, 0))
    obj = bpy.context.object
    obj.name = name
    obj.data.materials.append(material)
    bevel = obj.modifiers.new("Edge highlight", "BEVEL")
    bevel.width = 0.035
    bevel.segments = 3
    obj.modifiers.new("Weighted normals", "WEIGHTED_NORMAL")
    return smooth(obj)

def torus(name, location, major_radius, minor_radius, material):
    bpy.ops.mesh.primitive_torus_add(major_segments=64, minor_segments=16,
                                     location=location,
                                     rotation=(math.radians(90), 0, 0),
                                     major_radius=major_radius, minor_radius=minor_radius)
    obj = bpy.context.object
    obj.name = name
    obj.data.materials.append(material)
    return smooth(obj)

def curve_tube(name, points, radius, material):
    curve = bpy.data.curves.new(name, "CURVE")
    curve.dimensions = "3D"
    curve.resolution_u = 24
    curve.bevel_depth = radius
    curve.bevel_resolution = 5
    spline = curve.splines.new("BEZIER")
    spline.bezier_points.add(len(points) - 1)
    for point, co in zip(spline.bezier_points, points):
        point.co = co
        point.handle_left_type = "AUTO"
        point.handle_right_type = "AUTO"
    obj = bpy.data.objects.new(name, curve)
    bpy.context.collection.objects.link(obj)
    obj.data.materials.append(material)
    return obj

# Padded headband arch, shaped as a continuous engineered component.
curve_tube("01 | Titanium headband frame", [
    (-1.12, 0.02, 0.60), (-1.08, 0.02, 1.20),
    (-0.82, 0.02, 1.78), (0.0, 0.02, 2.02),
    (0.82, 0.02, 1.78), (1.08, 0.02, 1.20),
    (1.12, 0.02, 0.60)
], 0.085, metal)

curve_tube("02 | Cushioned headband underside", [
    (-0.86, -0.005, 1.63), (-0.58, -0.015, 1.82),
    (0.0, -0.02, 1.91), (0.58, -0.015, 1.82),
    (0.86, -0.005, 1.63)
], 0.105, cushion)

for side, x in (("L", -1.12), ("R", 1.12)):
    # Telescoping yokes and visible hinge details.
    bevelled_box(f"03 | {side} telescopic arm", (x, 0.015, 0.91), (0.13, 0.16, 0.48), 0.055, metal)
    cylinder(f"04 | {side} hinge pivot", (x, -0.105, 0.67), 0.16, 0.09, accent)
    cylinder(f"05 | {side} hinge cap", (x, -0.165, 0.67), 0.075, 0.035, metal, 48)

    # Outer earcup shell and acoustic cushion.
    bevelled_box(f"06 | {side} earcup outer shell", (x, -0.015, 0.30), (0.92, 0.43, 1.12), 0.19, shell)
    bevelled_box(f"07 | {side} rear acoustic plate", (x, -0.245, 0.30), (0.73, 0.07, 0.91), 0.15, inner)
    torus(f"08 | {side} titanium outer ring", (x, -0.292, 0.30), 0.405, 0.018, metal)
    torus(f"09 | {side} memory foam cushion", (x, 0.245, 0.30), 0.39, 0.105, cushion)
    cylinder(f"10 | {side} acoustic driver", (x, -0.292, 0.30), 0.27, 0.025, shell)
    cylinder(f"11 | {side} centre medallion", (x, -0.312, 0.30), 0.105, 0.018, accent, 48)

    # Small physical controls on the right cup.
    if side == "R":
        bevelled_box("12 | Power control", (1.60, -0.015, 0.48), (0.10, 0.18, 0.19), 0.045, metal)
        bevelled_box("13 | Volume rocker", (1.60, -0.015, 0.20), (0.10, 0.18, 0.16), 0.04, accent)

# Subtle A monogram on the outside of both earcups.
def add_monogram(name, x):
    curve = bpy.data.curves.new(name, "FONT")
    curve.body = "A"
    curve.align_x = "CENTER"
    curve.align_y = "CENTER"
    curve.size = 0.19
    curve.extrude = 0.0015
    obj = bpy.data.objects.new(name, curve)
    bpy.context.collection.objects.link(obj)
    obj.location = (x, -0.333, 0.30)
    obj.rotation_euler = (math.radians(90), 0, 0)
    obj.data.materials.append(metal)

add_monogram("14 | Aurel monogram L", -1.12)
add_monogram("14 | Aurel monogram R", 1.12)

# A small rear-facing microphone/charging detail is deliberately omitted:
# this is the clean everyday flagship silhouette; controls remain visible.

# Organize model objects in one collection for clean export.
model_collection = bpy.data.collections.new("AUREL ONE | HEADPHONE MODEL")
bpy.context.scene.collection.children.link(model_collection)
for obj in list(bpy.context.scene.objects):
    if obj.type in {"MESH", "CURVE"}:
        for collection in list(obj.users_collection):
            collection.objects.unlink(obj)
        model_collection.objects.link(obj)

# Neutral studio world and a camera for an optional local preview render.
world = bpy.data.worlds.new("Aurel Studio World") if not bpy.data.worlds else bpy.data.worlds[0]
bpy.context.scene.world = world
world.use_nodes = True
world.node_tree.nodes["Background"].inputs["Color"].default_value = (0.19, 0.22, 0.22, 1)
world.node_tree.nodes["Background"].inputs["Strength"].default_value = 0.45

def area_light(name, location, power, size, color):
    data = bpy.data.lights.new(name, "AREA")
    data.energy = power
    data.shape = "DISK"
    data.size = size
    data.color = color
    obj = bpy.data.objects.new(name, data)
    bpy.context.collection.objects.link(obj)
    obj.location = location
    obj.rotation_euler = (Vector((0, 0, 0.9)) - obj.location).to_track_quat("-Z", "Y").to_euler()

area_light("Studio | Key softbox", (1.5, -4.5, 5.0), 520, 4.0, (0.84, 0.91, 1.0))
area_light("Studio | Fill softbox", (-4.0, -2.0, 2.4), 330, 3.0, (0.72, 0.84, 0.78))
area_light("Studio | Rim light", (2.5, 2.8, 3.7), 650, 2.5, (1.0, 0.82, 0.62))

camera_data = bpy.data.cameras.new("Aurel Preview Camera")
camera = bpy.data.objects.new("Aurel Preview Camera", camera_data)
bpy.context.collection.objects.link(camera)
camera.location = (3.4, -7.8, 2.8)
target = Vector((0, 0, 1.0))
camera.rotation_euler = (target - camera.location).to_track_quat("-Z", "Y").to_euler()
camera_data.lens = 58
scene = bpy.context.scene
scene.camera = camera
scene.render.engine = "BLENDER_EEVEE_NEXT"
scene.render.resolution_x = 1200
scene.render.resolution_y = 1200
scene.render.resolution_percentage = 75
scene.render.image_settings.file_format = "PNG"
scene.render.film_transparent = False

# Select only the headphone for GLB export. Keep lights/camera out of the GLB.
bpy.ops.object.select_all(action="DESELECT")
for obj in model_collection.objects:
    obj.select_set(True)
bpy.context.view_layer.objects.active = next(iter(model_collection.objects), None)

output_path = bpy.path.abspath("//aurel-one-prototype.glb")
bpy.ops.export_scene.gltf(
    filepath=output_path,
    export_format="GLB",
    use_selection=True,
    export_apply=True,
    export_yup=True,
    export_materials="EXPORT",
    export_cameras=False,
    export_lights=False,
)
print("AUREL ONE GLB exported to:", output_path)
