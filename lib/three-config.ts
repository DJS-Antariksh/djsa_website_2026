// Configure the shared drei GLTF loader once, before any model is loaded.
// Keeping the Draco decoder local removes a blocking third-party request
// (gstatic) from the hero's critical path.
import { useGLTF } from "@react-three/drei"

useGLTF.setDecoderPath("/draco/")

export const HERO_MODEL = "/models/avyaan-web.glb"
