import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { PCDLoader } from "three/examples/jsm/loaders/PCDLoader";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";
import "./MapView.css";

function MapView({ zoom }) {
  // reference to DOM container
  const mountRef = useRef(null);

  // store camera so zoom can be updated later
  const cameraRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;

    // create three.js scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x111111);

    // create camera
    const camera = new THREE.PerspectiveCamera(
      75,
      container.clientWidth / container.clientHeight,
      0.1,
      1000,
    );

    // initial camera position
    camera.position.set(0, 0, 5);

    // store camera reference
    cameraRef.current = camera;

    // create renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true });

    // match renderer to container size
    renderer.setSize(container.clientWidth, container.clientHeight);

    // add canvas to DOM
    container.appendChild(renderer.domElement);

    // enable mouse orbit controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;

    // ambient light for visibility
    const light = new THREE.AmbientLight(0xffffff, 1);
    scene.add(light);

    // load point cloud map
    const loader = new PCDLoader();

    loader.load("/maps/map.pcd", (points) => {
      points.material.size = 0.05;
      scene.add(points);
    });

    // render loop
    const animate = () => {
      requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    // cleanup on component unmount
    return () => {
      container.removeChild(renderer.domElement);
    };
  }, []);

  // update camera zoom when zoom prop changes
  useEffect(() => {
    if (cameraRef.current) {
      cameraRef.current.zoom = zoom;
      cameraRef.current.updateProjectionMatrix();
    }
  }, [zoom]);

  // container for three.js canvas
  return <div ref={mountRef} className="map-container"></div>;
}

export default MapView;