# A2 · AI-scripted room. Read it before you run it.
# Blender: Scripting workspace > Text > Open this file > Run Script (Alt+P).
import bpy

ROOM = {
    "Architecture": [
        ("Floor", (4, 4, 0.1), (0, 0, -0.05)),
        ("Wall_Back", (4, 0.1, 2.5), (0, 2, 1.25)),
        ("Wall_Left", (0.1, 4, 2.5), (-2, 0, 1.25)),
    ],
    "Furniture": [
        ("Table", (1.2, 0.8, 0.75), (0, 0, 0.375)),
        ("Chair", (0.45, 0.45, 0.9), (0.95, -0.15, 0.45)),
        ("Shelf", (1, 0.3, 1.6), (-1.3, 1.75, 0.8)),
        ("Lamp", (0.25, 0.25, 1.5), (1.5, 1.5, 0.75)),
    ],
}

for coll_name, items in ROOM.items():
    coll = bpy.data.collections.new(coll_name)
    bpy.context.scene.collection.children.link(coll)
    for name, dims, loc in items:
        bpy.ops.mesh.primitive_cube_add(size=1, location=loc)
        obj = bpy.context.active_object
        obj.name = name
        obj.scale = dims      # meters
        for c in obj.users_collection:
            c.objects.unlink(obj)
        coll.objects.link(obj)
