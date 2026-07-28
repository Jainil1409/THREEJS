'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export default function SolarSystem() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mountNode = mountRef.current;
    if (!mountNode) return;

    // =========================
    // Renderer
    // =========================
    const renderer = new THREE.WebGLRenderer({antialias: true});
    renderer.setSize(window.innerWidth, window.innerHeight);
    mountNode.appendChild(renderer.domElement);

    // =========================
    // Scene
    // =========================
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    const orbit = new OrbitControls(camera, renderer.domElement);
    camera.position.set(-90, 140, 140);
    orbit.update();

    // Ambient light kept low on purpose — this is fill light, not the sun.
    // If it's too bright it flattens the shading you're trying to create.
    const ambientLight = new THREE.AmbientLight(0x0a0a0a);
    scene.add(ambientLight);

    const cubeTextureLoader = new THREE.CubeTextureLoader();
    scene.background = cubeTextureLoader.load([
      '/images/stars.jpg',
      '/images/stars.jpg',
      '/images/stars.jpg',
      '/images/stars.jpg',
      '/images/stars.jpg',
      '/images/stars.jpg',
    ]);

    const textureLoader = new THREE.TextureLoader();

    // Sun stays MeshBasicMaterial — it emits light, it doesn't receive it.
    const sunGeo = new THREE.SphereGeometry(16, 30, 30);
    const sunMat = new THREE.MeshBasicMaterial({
      map: textureLoader.load('/images/sun.jpg'),
    });
    const sun = new THREE.Mesh(sunGeo, sunMat);
    scene.add(sun);

    function createPlanet(
      size: number,
      texture: string,
      position: number,
      ring?: { innerRadius: number; outerRadius: number; texture: string }
    ): { mesh: THREE.Mesh; obj: THREE.Object3D } {
      const geo = new THREE.SphereGeometry(size, 30, 30);
      // Planets must use a lit material or the sun's light has nothing to act on.
      // MeshStandardMaterial works with PointLight/AmbientLight; MeshLambertMaterial
      // is a cheaper alternative if performance matters more than PBR shading.
      const mat = new THREE.MeshStandardMaterial({
        map: textureLoader.load(texture),
      });
      const mesh = new THREE.Mesh(geo, mat);
      const obj = new THREE.Object3D();
      obj.add(mesh);
      if (ring) {
        const ringGeo = new THREE.RingGeometry(ring.innerRadius, ring.outerRadius, 32);
        const ringMat = new THREE.MeshStandardMaterial({
          map: textureLoader.load(ring.texture),
          side: THREE.DoubleSide,
          transparent: true,
        });
        const ringMesh = new THREE.Mesh(ringGeo, ringMat);
        ringMesh.position.x = position;
        ringMesh.rotation.x = -0.5 * Math.PI;
        obj.add(ringMesh);
      }
      scene.add(obj);
      mesh.position.x = position;
      return { mesh, obj };
    }

    const mercury = createPlanet(3.2, '/images/mercury.jpg', 28);
    const venus = createPlanet(5.8, '/images/venus.jpg', 44);
    const earth = createPlanet(6, '/images/earth.jpg', 60);
    const mars = createPlanet(4, '/images/mars.jpg', 76);
    const jupiter = createPlanet(12, '/images/jupiter.jpg', 100);
    const saturn = createPlanet(10, '/images/saturn.jpg', 138, {
      innerRadius: 10,
      outerRadius: 20,
      texture: '/images/saturn ring.png',
    });
    const uranus = createPlanet(7, '/images/uranus.jpg', 176, {
      innerRadius: 7,
      outerRadius: 12,
      texture: '/images/uranus ring.png',
    });
    const neptune = createPlanet(7, '/images/neptune.jpg', 200);
    const pluto = createPlanet(2.8, '/images/pluto.jpg', 216);

    // Point light explicitly pinned to the sun's position — previously this
    // relied on both defaulting to (0,0,0), which breaks silently if the sun
    // ever moves. decay: 0 disables inverse-square falloff; at these distances
    // (up to ~216 units) physically-correct decay would leave the outer
    // planets essentially black unless you crank intensity way up.
    const pointLight = new THREE.PointLight(0xffffff, 2, 300, 0);
    pointLight.position.copy(sun.position);
    scene.add(pointLight);

    function animate(): void {
      sun.rotateY(0.004);
      mercury.mesh.rotateY(0.004);
      venus.mesh.rotateY(0.002);
      earth.mesh.rotateY(0.02);
      mars.mesh.rotateY(0.018);
      jupiter.mesh.rotateY(0.04);
      saturn.mesh.rotateY(0.038);
      uranus.mesh.rotateY(0.03);
      neptune.mesh.rotateY(0.032);
      pluto.mesh.rotateY(0.008);

      // Around sun rotation
      mercury.obj.rotateY(0.04);
      venus.obj.rotateY(0.015);
      earth.obj.rotateY(0.01);
      mars.obj.rotateY(0.008);
      jupiter.obj.rotateY(0.002);
      saturn.obj.rotateY(0.0009);
      uranus.obj.rotateY(0.0004);
      neptune.obj.rotateY(0.0001);
      pluto.obj.rotateY(0.00007);
      renderer.render(scene, camera);
    }
    renderer.setAnimationLoop(animate);

    function handleResize(): void {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    }
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      renderer.setAnimationLoop(null);
      renderer.dispose();
      mountNode.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} />;
}