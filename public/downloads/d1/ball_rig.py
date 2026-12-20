# D1/D2 · Ball rig for Blender 5.x. Made for CGDD 4113.
# Scripting workspace > Text > Open this file > Run Script (Alt+P).
#
# Controls (animate these, never the ball mesh):
#   CTRL_Root    circle on the floor: place the whole rig
#   CTRL_Move    cube: move the ball (key Location)
#   CTRL_Squash  arrow at the contact point: scale Z below 1 to squash,
#                above 1 to stretch, rotate to aim the stretch along the arc
#   CTRL_Rotate  sphere at the center: roll the ball (key Rotation)
# Volume stays the same: X and Y scale follow 1 / sqrt(Z) through a driver.
import bpy

RADIUS = 0.15   # meters; a tennis ball is 0.033, a bowling ball 0.11, a beach ball 0.25

coll = bpy.data.collections.new("BallRig")
bpy.context.scene.collection.children.link(coll)

def empty(name, shape, size, parent=None, loc=(0, 0, 0)):
    ob = bpy.data.objects.new(name, None)
    ob.empty_display_type = shape
    ob.empty_display_size = size
    ob.location = loc
    ob.parent = parent
    coll.objects.link(ob)
    return ob

root = empty("CTRL_Root", 'CIRCLE', RADIUS * 2.2)
move = empty("CTRL_Move", 'CUBE', RADIUS * 1.3, root, (0, 0, 0))
squash = empty("CTRL_Squash", 'SINGLE_ARROW', RADIUS * 2.6, move, (0, 0, 0))
deform = empty("DEF_Squash", 'PLAIN_AXES', 0.01, move, (0, 0, 0))
rotate = empty("CTRL_Rotate", 'SPHERE', RADIUS * 1.15, deform, (0, 0, RADIUS))

bpy.ops.mesh.primitive_uv_sphere_add(radius=RADIUS, segments=32, ring_count=16, location=(0, 0, 0))
ball = bpy.context.active_object
ball.name = "Ball"
for c in ball.users_collection:
    c.objects.unlink(ball)
coll.objects.link(ball)
ball.parent = rotate
bpy.ops.object.shade_smooth()

# a stripe so rolling is visible
mat = bpy.data.materials.new("Ball_Mat")
mat.diffuse_color = (0.9, 0.35, 0.2, 1)
ball.data.materials.append(mat)

# the squash control only scales on Z
squash.lock_scale = (True, True, False)
squash.lock_location = (True, True, True)

# DEF_Squash copies the control: rotation directly, scale through drivers
con = deform.constraints.new('COPY_ROTATION')
con.target = squash

def drive(axis, expr):
    fc = deform.driver_add("scale", axis)
    drv = fc.driver
    drv.type = 'SCRIPTED'
    var = drv.variables.new()
    var.name = "z"
    var.type = 'TRANSFORMS'
    var.targets[0].id = squash
    var.targets[0].transform_type = 'SCALE_Z'
    var.targets[0].transform_space = 'LOCAL_SPACE'
    drv.expression = expr

drive(2, "max(z, 0.05)")
drive(0, "1 / sqrt(max(z, 0.05))")
drive(1, "1 / sqrt(max(z, 0.05))")

bpy.ops.object.select_all(action='DESELECT')
move.select_set(True)
bpy.context.view_layer.objects.active = move
print("Ball rig ready. Animate CTRL_Move, CTRL_Squash, CTRL_Rotate.")
