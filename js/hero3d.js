/* Interactive 3D in the hero. Shows the Blender model set in data-model
   (a .glb file); until one is set, a stand-in packaging box in site colours.
   Slow turn, tilts toward the pointer, drag to rotate, pauses off-screen. */
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

const host = document.getElementById("hero3d");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
let renderer;
try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { host && host.remove(); }

if (host && renderer) {
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  camera.position.set(0, 0.3, 6.4);
  scene.add(new THREE.HemisphereLight(0xffffff, 0xd8cfc6, 1.6));
  const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(3, 4, 5); scene.add(key);

  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const pivot = new THREE.Group(); scene.add(pivot);

  function standIn() {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new RoundedBoxGeometry(1.6, 2.4, 1.0, 6, 0.08),
      new THREE.MeshStandardMaterial({ color: 0xf4efe9, roughness: 0.55 }));
    const band = new THREE.Mesh(new RoundedBoxGeometry(1.64, 0.5, 1.04, 6, 0.06),
      new THREE.MeshStandardMaterial({ color: 0xce2222, roughness: 0.45 }));
    band.position.y = 0.45;
    g.add(body, band);
    return g;
  }

  const src = host.dataset.model;
  if (src) {
    const loader = new GLTFLoader();
    const draco = new DRACOLoader();
    draco.setDecoderPath("https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/libs/draco/gltf/");
    loader.setDRACOLoader(draco);
    loader.load(src, gltf => {
      const m = gltf.scene, box = new THREE.Box3().setFromObject(m);
      const sph = box.getBoundingSphere(new THREE.Sphere()), c = sph.center;
      /* Bounding sphere radius becomes 1: the ship fits at every rotation, wings never leave the frame */
      const s = 1 / sph.radius; m.scale.setScalar(s); m.position.copy(c).multiplyScalar(-s); pivot.add(m); fit();
    }, undefined, () => pivot.add(standIn()));
  } else { const g = standIn(); g.scale.setScalar(0.62); pivot.add(g); }

  /* Drift: slow, non-repeating tumble from mixed sines. Drag: rotate freely;
     after release the ship eases back into its drift. */
  let drag = null, userX = 0, userY = 0;
  host.addEventListener("pointerdown", e => { drag = { x: e.clientX, y: e.clientY }; host.setPointerCapture(e.pointerId); });
  host.addEventListener("pointermove", e => {
    if (!drag) return;
    userY += (e.clientX - drag.x) * 0.01;
    userX += (e.clientY - drag.y) * 0.01;
    drag = { x: e.clientX, y: e.clientY };
  });
  const release = () => { drag = null; };
  host.addEventListener("pointerup", release);
  host.addEventListener("pointercancel", release);

  /* The model is normalised to a bounding sphere of radius 1. The camera sits
     just far enough for that sphere plus a 20% margin to fit the stage. */
  const MARGIN = 1.0;
  function fit() {
    const half = THREE.MathUtils.degToRad(camera.fov / 2);
    const v = MARGIN / Math.sin(half);
    const h = MARGIN / Math.sin(Math.atan(Math.tan(half) * camera.aspect));
    camera.position.set(0, 0, Math.max(h, v));
    camera.lookAt(0, 0, 0);
  }
  function resize() {
    const w = host.clientWidth, h = host.clientHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); fit();
  }
  new ResizeObserver(resize).observe(host); resize();

  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(host);

  const clock = new THREE.Clock();
  let t = 0;
  renderer.setAnimationLoop(() => {
    if (!visible) return;
    const dt = Math.min(clock.getDelta(), 0.05);
    if (!reduce) t += dt;
    const driftX = Math.sin(t * 0.31) * 0.35 + Math.sin(t * 0.13) * 0.2;
    const driftY = t * 0.18 + Math.sin(t * 0.23) * 0.6;
    const driftZ = Math.sin(t * 0.19 + 1.3) * 0.25;
    if (!drag) { userX *= 0.985; userY *= 0.985; }
    pivot.rotation.x += (driftX + userX - pivot.rotation.x) * 0.06;
    pivot.rotation.y += (driftY + userY - pivot.rotation.y) * 0.06;
    pivot.rotation.z += (driftZ - pivot.rotation.z) * 0.06;
    pivot.position.y = reduce ? 0 : Math.sin(t * 0.7) * 0.05;
    renderer.render(scene, camera);
  });
}
