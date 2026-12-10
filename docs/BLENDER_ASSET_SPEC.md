# Agni Express — Blender 3D Asset Specification

Drop finished `.glb` files into `public/models/` and update their paths in `src/assets/manifest.ts` (`glb` and `glbMobile`). No scene code needs to change as long as node names and animation clip names match this table.

## Global Modelling Rules

- **Format**: Binary glTF (`.glb`), Draco or Meshopt geometry compression, KTX2 textures.
- **Scale & Axes**: `1 unit = 1 metre`, `Y` up, `+Z` forward, all transforms applied (`Ctrl+A`).
- **Pivot / Origin**: Base centre `(0, 0, 0)` for vehicles, buildings, markers, and props; volume centre for `parcel_hero`, `smartphone`, and `laptop`.
- **PBR Materials**: Metallic-roughness workflow, max 4 materials per asset.
  - Corrugated cardboard: roughness `0.85` with fibre normal map.
  - Vehicle paint: roughness `0.35`.
  - Phone/laptop glass: roughness `0.10`.
- **UVs & Maps**: Non-overlapping UVs where textured or AO-baked; pack Occlusion (R), Roughness (G), Metalness (B) into one ORM texture.
- **Geometry Hygiene**: Bevel visible edges; delete unseen interior faces.
- **File Budgets**: Hero parcel `< 1.5 MB`; combined desktop assets `< 8 MB`; combined mobile assets `< 3 MB`.
- **Device Screens**: Leave blank planes named `Screen` (`9:19.5` on smartphone, `16:10` on laptop); live React UI mounts onto them at runtime.
- **Shipping Label**: Display `AGNI EXPRESS` wordmark, tracking ID `AGX-DEMO-240117`, route `Chennai → Coimbatore`, weight `1.8 kg`, and decorative barcode.

## Asset Inventory

| Asset ID | Required Nodes | Max Triangles (Desktop / Mobile) | Max Texture (Desktop / Mobile) |
| --- | --- | --- | --- |
| `parcel_hero` | `BoxBody`, `Flap_FL`, `Flap_FR`, `Flap_BL`, `Flap_BR`, `Label`, `Tape` | 12k / 4k | 2048 / 1024 |
| `parcel_set` | `Carton_Small`, `Carton_Medium`, `Carton_Large`, `Poly_Mailer` | 6k / 2k | 1024 / 512 |
| `delivery_boxes` | `Stack_Root` (5 variants, instanced) | 3k / 1k | 512 / 512 |
| `motorcycle` | `Wheel_F`, `Wheel_R`, `Handlebar`, `CargoBox`, `Rider` | 25k / 8k | 1024 / 512 |
| `courier_van` | `Wheel_FL`, `Wheel_FR`, `Wheel_RL`, `Wheel_RR`, `Door_Rear_L`, `Door_Rear_R`, `BrandPanel` | 30k / 10k | 1024 / 512 |
| `warehouse` | `Shell`, `Roof`, `Racks`, `DockDoors` | 30k / 8k | 1024 / 512 |
| `conveyor` | `Belt`, `Rollers`, `Diverter` | 8k / 3k | 512 / 512 |
| `scanner` | `Gantry`, `Handheld`, `Beam` | 6k / 2k | 512 / 512 |
| `smartphone` | `Body`, `Glass`, `Screen` | 12k / 5k | 1024 / 512 |
| `laptop` | `Base`, `LidHinge`, `Screen` | 12k / 5k | 1024 / 512 |
| `logistics_hub` | `Building`, `Yard`, `Signage` | 15k / 5k | 1024 / 512 |
| `route_path` | `Route_Pickup`, `Route_Line`, `Route_LastMile` | 2k / 1k | none |
| `location_marker` | `Pin`, `GroundRing` | 1k / 500 | none |

## Animation Clips (30 fps, Scrubbed Only)

Never autoplay story clips; runtime sets paused `action.time = progress * duration` and calls `mixer.update(0)`.

- `parcel_turn` (`parcel_hero`, 120f) — S01 `p 0.20–0.52`
- `parcel_travel` (`parcel_hero`, 60f) — S01 `p 0.52–0.70`
- `parcel_open` (`parcel_hero`, 45f) — S01 `p 0.85–1.00`
- `route_draw` (`route_path`, 60f) — S01, S14
- `phone_reveal` (`smartphone`, 60f) — S10, S11 start
- `parcel_to_phone` (`parcel_hero` + `smartphone`, 45f) — S11 `p 0.00–0.06`
- `laptop_open` (`laptop`, 45f) — S17
- `belt_run` (`conveyor`, 30f loop) — S14 SCANNED/SORTED
- `scan_pass` (`scanner`, 20f) — S08, S13, S14
- `divert` (`conveyor`, 20f) — S14 SORTED
- `doors_close` (`courier_van`, 30f) — S14 DISPATCHED
- `drive` (`courier_van`, `motorcycle`, spline) — S14
- `marker_drop` (`location_marker`, 25f) — S14, S15
