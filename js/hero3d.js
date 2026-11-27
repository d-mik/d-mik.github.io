/* Interactive 3D in the hero. Shows the Blender model set in data-model
   (a .glb file); until one is set, a stand-in packaging box in site colours.
   Slow turn, tilts toward the pointer, drag to rotate, pauses off-screen. */
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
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
  camera.position.set(0, 0.4, 7);
  scene.add(new THREE.HemisphereLight(0xffffff, 0xd8cfc6, 1.6));
  const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(3, 4, 5); scene.add(key);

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
    new GLTFLoader().load(src, gltf => {
      const m = gltf.scene, box = new THREE.Box3().setFromObject(m);
      const size = box.getSize(new THREE.Vector3()).length(), c = box.getCenter(new THREE.Vector3());
      m.position.sub(c); m.scale.setScalar(3 / size); pivot.add(m);
    }, undefined, () => pivot.add(standIn()));
  } else pivot.add(standIn());

  let tx = 0, ty = 0, drag = null, spin = 0;
  host.addEventListener("pointermove", e => {
    const r = host.getBoundingClientRect();
    tx = ((e.clientY - r.top) / r.height - 0.5) * 0.5;
    ty = ((e.clientX - r.left) / r.width - 0.5) * 0.8;
    if (drag !== null) { spin += (e.clientX - drag) * 0.01; drag = e.clientX; }
  });
  host.addEventListener("pointerdown", e => { drag = e.clientX; host.setPointerCapture(e.pointerId); });
  host.addEventListener("pointerup", () => { drag = null; });
  host.addEventListener("pointerleave", () => { tx = 0; ty = 0; });

  function resize() {
    const w = host.clientWidth, h = host.clientHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(host); resize();

  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(host);

  const clock = new THREE.Clock();
  renderer.setAnimationLoop(() => {
    if (!visible) return;
    const dt = clock.getDelta();
    if (!reduce && drag === null) spin += dt * 0.35;
    pivot.rotation.y += (spin + ty - pivot.rotation.y) * 0.08;
    pivot.rotation.x += (tx - pivot.rotation.x) * 0.08;
    renderer.render(scene, camera);
  });
}
