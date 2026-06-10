import React, { useRef, useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { useAppState } from '../../context/AppState';
import gsap from 'gsap';

const ConstellationCanvas = () => {
  const containerRef = useRef();
  const canvasRef = useRef();
  const { projects, activeRole, selectedProjectId, setSelectedProjectId } = useAppState();

  const mouse = useRef(new THREE.Vector2());
  const raycaster = useMemo(() => new THREE.Raycaster(), []);
  const hoveredProjectId = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const width = window.innerWidth;
    const height = window.innerHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x020202);

    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    camera.position.z = 20;

    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      antialias: true,
      alpha: true
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Mobile optimization
    const isMobile = window.innerWidth < 768;

    // Nodes using InstancedMesh for performance
    const nodeCount = isMobile ? 15 : 200;
    const nodeGeometry = new THREE.IcosahedronGeometry(0.2, 1);
    const nodeMaterial = new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 },
        color: { value: new THREE.Color(0xF5F5F5) },
        roleColor: { value: new THREE.Color(activeRole === 'client' ? 0xFFB000 : 0xFF2A5F) },
        mixAmount: { value: 0 },
        isClient: { value: activeRole === 'client' ? 1.0 : 0.0 }
      },
      vertexShader: `
        varying vec3 vPosition;
        varying vec2 vUv;
        void main() {
          vPosition = position;
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vPosition;
        uniform vec3 color;
        uniform vec3 roleColor;
        uniform float mixAmount;
        uniform float time;
        uniform float isClient;

        void main() {
          vec3 finalColor = mix(color, roleColor, mixAmount);

          // Glitch / Pattern based on role
          float pattern = isClient > 0.5 ?
            step(0.5, fract(vPosition.x * 10.0 + time)) :
            sin(vPosition.y * 20.0 + time * 5.0) * 0.5 + 0.5;

          gl_FragColor = vec4(finalColor * (0.8 + pattern * 0.2), 0.8);
        }
      `,
      wireframe: true,
      transparent: true
    });

    const mesh = new THREE.InstancedMesh(nodeGeometry, nodeMaterial, nodeCount);
    scene.add(mesh);

    // Vector Trace Line
    const lineGeometry = new THREE.BufferGeometry();
    const lineMaterial = new THREE.LineBasicMaterial({
      color: activeRole === 'client' ? 0xFFB000 : 0xFF2A5F,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending
    });
    const vectorTrace = new THREE.Line(lineGeometry, lineMaterial);
    scene.add(vectorTrace);

    const dummy = new THREE.Object3D();
    const nodeData = Array.from({ length: nodeCount }, () => {
      const pos = new THREE.Vector3(
        (Math.random() - 0.5) * 40,
        (Math.random() - 0.5) * 40,
        (Math.random() - 0.5) * 40
      );
      return {
        position: pos.clone(),
        target: pos.clone(),
        velocity: new THREE.Vector3(),
        originalPos: pos.clone()
      };
    });

    nodeData.forEach((node, i) => {
      node.originalPos.copy(node.position);
      dummy.position.copy(node.position);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });

    // Project nodes (distinct from background nodes)
    const projectMeshes = [];
    projects.forEach((proj, i) => {
      const geo = new THREE.IcosahedronGeometry(0.5, 2);
      const mat = new THREE.MeshBasicMaterial({
        color: activeRole === 'client' ? 0xFFB000 : 0xFF2A5F,
        wireframe: true
      });
      const m = new THREE.Mesh(geo, mat);
      m.position.set(...proj.pos);
      m.userData = { id: proj.id, type: 'project' };
      scene.add(m);
      projectMeshes.push(m);
    });

    const handleMouseMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;

      // Hover detection for Vector Trace
      raycaster.setFromCamera(mouse.current, camera);
      const intersects = raycaster.intersectObjects(projectMeshes);
      if (intersects.length > 0) {
        hoveredProjectId.current = intersects[0].object.userData.id;
        lineMaterial.opacity = 1;
      } else {
        hoveredProjectId.current = null;
        lineMaterial.opacity = 0;
      }
    };

    const handleClick = () => {
      raycaster.setFromCamera(mouse.current, camera);
      const intersects = raycaster.intersectObjects(projectMeshes);
      if (intersects.length > 0) {
        setSelectedProjectId(intersects[0].object.userData.id);
      } else {
        setSelectedProjectId(null);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('click', handleClick);

    const spring = { stiffness: 0.05, damping: 0.1 };

    let animationFrameId;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      nodeMaterial.uniforms.time.value += 0.01;

      // Update Vector Trace Line
      if (hoveredProjectId.current) {
        const targetNode = projectMeshes.find(m => m.userData.id === hoveredProjectId.current);
        if (targetNode) {
          const vector = new THREE.Vector3(mouse.current.x, mouse.current.y, 0.5);
          vector.unproject(camera);

          lineGeometry.setFromPoints([
            targetNode.position,
            vector
          ]);
          lineGeometry.attributes.position.needsUpdate = true;
        }
      }

      nodeData.forEach((node, i) => {
        // Spring physics towards target
        const force = new THREE.Vector3().subVectors(node.target, node.position).multiplyScalar(spring.stiffness);
        node.velocity.add(force).multiplyScalar(1 - spring.damping);
        node.position.add(node.velocity);

        dummy.position.copy(node.position);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
      });

      mesh.instanceMatrix.needsUpdate = true;

      projectMeshes.forEach(m => {
        m.rotation.y += 0.01;
        m.rotation.x += 0.005;
      });

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Filter Physics: When role changes or interaction occurs, scatter or clump nodes
    const applyFilterPhysics = () => {
      nodeData.forEach(node => {
        if (activeRole === 'client') {
          // Ordered cubic structure for Client
          const grid = 5;
          const i = nodeData.indexOf(node);
          const x = (i % grid) - grid/2;
          const y = (Math.floor(i / grid) % grid) - grid/2;
          const z = (Math.floor(i / (grid * grid))) - grid/2;
          node.target.set(x * 6, y * 6, z * 6);
        } else {
          // Amorphous mutation for Freelancer
          node.target.copy(node.originalPos).multiplyScalar(1.5);
        }
      });
    };

    applyFilterPhysics();

    // Transition effect when role changes
    gsap.to(nodeMaterial.uniforms.mixAmount, {
      value: 1,
      duration: 1.5,
      ease: "power2.inOut",
      onComplete: () => {
        gsap.to(nodeMaterial.uniforms.mixAmount, { value: 0, duration: 1 });
      }
    });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleClick);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      renderer.dispose();
      nodeGeometry.dispose();
      nodeMaterial.dispose();
      lineGeometry.dispose();
      lineMaterial.dispose();
      // Dispose project meshes
      projectMeshes.forEach(m => {
        m.geometry.dispose();
        m.material.dispose();
      });
    };
  }, [projects, activeRole, raycaster, setSelectedProjectId]);

  return (
    <div ref={containerRef} className="fixed inset-0 w-full h-full pointer-events-auto z-0">
      <canvas ref={canvasRef} />
    </div>
  );
};

export default ConstellationCanvas;
