"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const vertexShader = `
uniform float uTime;

void main()
{
    vec3 newPosition = position;

    newPosition.y +=
    sin(position.x * 5.0 + uTime) * 0.4;

    gl_Position =
    projectionMatrix *
    modelViewMatrix *
    vec4(newPosition,1.0);
}
`;

const fragmentShader = `
uniform float uTime;

void main()
{
    float red = abs(sin(uTime));
    float green = abs(cos(uTime));

    gl_FragColor =
    vec4(
        red,
        green,
        1.0,
        1.0
    );
}
`;

export default function ThreeScene() {

    const mountRef = useRef<HTMLDivElement>(null);

    useEffect(() => {

        const scene = new THREE.Scene();

        const camera =
            new THREE.PerspectiveCamera(
                75,
                window.innerWidth /
                window.innerHeight,
                0.1,
                1000
            );

        camera.position.z = 5;

        const renderer =
            new THREE.WebGLRenderer();

        renderer.setSize(
            window.innerWidth,
            window.innerHeight
        );

        mountRef.current?.appendChild(
            renderer.domElement
        );

        const geometry =
            new THREE.SphereGeometry(
                1,
                128,
                128
            );

        const material =
            new THREE.ShaderMaterial({

                vertexShader,

                fragmentShader,

                uniforms: {

                    uTime: {
                        value: 0
                    }

                }

            });

        const sphere =
            new THREE.Mesh(
                geometry,
                material
            );

        scene.add(sphere);

        const clock =
            new THREE.Clock();

        const animate = () => {

            requestAnimationFrame(
                animate
            );

            material.uniforms.uTime.value =
                clock.getElapsedTime();

            renderer.render(
                scene,
                camera
            );

        };

        animate();

        return () => {

            renderer.dispose();

        };

    }, []);

    return <div ref={mountRef}></div>;

}