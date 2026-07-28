'use client';

import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { useEffect, useRef } from 'react';
import * as CANNON from 'cannon-es';

export default function Canon() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current!;
    const renderer = new THREE.WebGLRenderer();
    renderer.setSize(window.innerWidth, window.innerHeight);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    const orbit = new OrbitControls(camera, renderer.domElement);
    camera.position.set(0, 20, -30);
    orbit.update();

    const boxGeo= new THREE.BoxGeometry(2, 2, 2);
    const boxMat = new THREE.MeshBasicMaterial({
      color: 0xff0000,
      wireframe: true,
    });
    const box = new THREE.Mesh(boxGeo, boxMat);
    scene.add(box);

    const groundGeo = new THREE.PlaneGeometry(30,30);
    const groundMat = new THREE.MeshBasicMaterial({
      color: 0x00ff00,
      side: THREE.DoubleSide,
      wireframe: true,
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    scene.add(ground);

    const world = new CANNON.World({
      gravity: new CANNON.Vec3(0, -9.81, 0),
    });
    const groundPhysicsMat = new CANNON.Material();
    
    // const groundPhysicsContactMat = new CANNON.ContactMaterial(
    //   groundPhysicsMat,
    //   groundPhysicsMat,
    //   {
    //     friction: 0.4,
    //     restitution: 0.3,
    //   }
    // );
    // world.addContactMaterial(groundPhysicsContactMat);

    const groundbody= new CANNON.Body({
     // shape: new CANNON.Plane(),
      //mass: 10,
      shape: new CANNON.Box(new CANNON.Vec3(15, 15, 0.1)),
     type: CANNON.Body.STATIC,
     material: groundPhysicsMat,
    });
    world.addBody(groundbody);
    groundbody.quaternion.setFromEuler(-Math.PI / 2, 0, 0);


    const boxphysMat = new CANNON.Material();
    const boxbody = new CANNON.Body({
        mass: 1,
        shape: new CANNON.Box(new CANNON.Vec3(1, 1, 1)),
        position: new CANNON.Vec3(1, 20, 0),
        material: boxphysMat,
        });
        world.addBody(boxbody);
      //  boxbody.position.set(0, 10, 0);

      boxbody.angularVelocity.set(0, 10, 0);
        boxbody.angularDamping = 0.5; // Damping to slow down the box over time
    const sphereGeo = new THREE.SphereGeometry(2);
    const sphereMat = new THREE.MeshBasicMaterial({ color: 0x0000ff, wireframe: true });
    const sphere = new THREE.Mesh(sphereGeo, sphereMat);
    scene.add(sphere);


        const groundBodyContactMat= new CANNON.ContactMaterial(
            groundPhysicsMat,
            boxphysMat,
            {
              friction: 0
            }
        );
        world.addContactMaterial(groundBodyContactMat);

    const spherePhysMat = new CANNON.Material();
    const sBody = new CANNON.Body({
      mass: 10,
      shape: new CANNON.Sphere(2),
      position: new CANNON.Vec3(0, 15, 0),
      material: spherePhysMat,
    });
    world.addBody(sBody);
    sBody.linearDamping = 0.31;
    const groundBodyContactMat2 = new CANNON.ContactMaterial(
      groundPhysicsMat,
      spherePhysMat,
      {
        
        restitution: 0.9, // Bounciness
      }
    );
    world.addContactMaterial(groundBodyContactMat2);


    const timestep = 1 / 60;

    function animate() {
      world.step(timestep);
      ground.position.copy(groundbody.position as unknown as THREE.Vector3);
        ground.quaternion.copy(groundbody.quaternion as unknown as THREE.Quaternion);
        box.position.copy(boxbody.position as unknown as THREE.Vector3);
        box.quaternion.copy(boxbody.quaternion as unknown as THREE.Quaternion);
        sphere.position.copy(sBody.position as unknown as THREE.Vector3);
        sphere.quaternion.copy(sBody.quaternion as unknown as THREE.Quaternion);

      renderer.render(scene, camera);
    }
    renderer.setAnimationLoop(animate);

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      renderer.setAnimationLoop(null);
      window.removeEventListener('resize', handleResize);
      mount.removeChild(renderer.domElement);
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} style={{ width: '100vw', height: '100vh' }} />;
}
