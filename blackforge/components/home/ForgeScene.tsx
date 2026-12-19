"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { cn } from "@/lib/utils";

type ThemeMaterial = {
  material: THREE.MeshBasicMaterial | THREE.MeshStandardMaterial | THREE.PointsMaterial;
  role: "accent" | "foreground" | "muted";
  opacity: number;
};

function cssColor(name: string, fallback: string) {
  const value = getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim();
  return new THREE.Color(value || fallback);
}

export function ForgeScene({ className }: { className?: string }) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.domElement.setAttribute("aria-hidden", "true");
    renderer.domElement.style.display = "block";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.width = "100%";
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0.15, 8.4);

    const themeMaterials: ThemeMaterial[] = [];
    const register = <T extends ThemeMaterial["material"]>(
      material: T,
      role: ThemeMaterial["role"],
      opacity = 1,
    ) => {
      material.transparent = opacity < 1;
      material.opacity = opacity;
      themeMaterials.push({ material, role, opacity });
      return material;
    };

    const applyTheme = () => {
      const colors = {
        accent: cssColor("--accent", "#d94b00"),
        foreground: cssColor("--foreground", "#0b0b0b"),
        muted: cssColor("--muted", "#5c5c56"),
      };
      themeMaterials.forEach(({ material, role, opacity }) => {
        material.color.copy(colors[role]);
        material.opacity = opacity;
      });
    };

    scene.add(new THREE.AmbientLight(0xffffff, 1.15));
    const keyLight = new THREE.DirectionalLight(0xffffff, 3.2);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);
    const accentLight = new THREE.PointLight(0xff6a1a, 18, 12, 1.8);
    accentLight.position.set(-3.5, -2, 3.5);
    scene.add(accentLight);

    const emblem = new THREE.Group();
    scene.add(emblem);

    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.02, 2),
      register(
        new THREE.MeshStandardMaterial({
          flatShading: true,
          metalness: 0.72,
          roughness: 0.3,
        }),
        "foreground",
      ),
    );
    emblem.add(core);

    const coreWire = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.1, 1),
      register(
        new THREE.MeshBasicMaterial({ wireframe: true }),
        "accent",
        0.42,
      ),
    );
    emblem.add(coreWire);

    const innerGem = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.34, 0),
      register(
new THREE.MeshBasicMaterial(),
        "accent",
      ),
    );
    innerGem.position.z = 0.84;
    emblem.add(innerGem);

    const rings: THREE.Mesh[] = [];
    const ringSpecs = [
      { radius: 1.72, tube: 0.026, role: "accent" as const, opacity: 0.95 },
      { radius: 2.12, tube: 0.018, role: "foreground" as const, opacity: 0.52 },
      { radius: 2.52, tube: 0.012, role: "muted" as const, opacity: 0.42 },
    ];
    ringSpecs.forEach((spec, index) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(spec.radius, spec.tube, 12, 180),
        register(new THREE.MeshBasicMaterial(), spec.role, spec.opacity),
      );
      ring.rotation.set(0.55 + index * 0.38, 0.25 - index * 0.22, index * 0.45);
      rings.push(ring);
      emblem.add(ring);
    });

    const orbit = new THREE.Group();
    emblem.add(orbit);
    for (let index = 0; index < 12; index += 1) {
      const angle = (index / 12) * Math.PI * 2;
      const node = new THREE.Mesh(
        new THREE.OctahedronGeometry(index % 3 === 0 ? 0.085 : 0.052, 0),
        register(
          new THREE.MeshStandardMaterial({
            flatShading: true,
            metalness: 0.45,
            roughness: 0.3,
          }),
          index % 3 === 0 ? "accent" : "foreground",
          index % 3 === 0 ? 1 : 0.72,
        ),
      );
      node.position.set(
        Math.cos(angle) * 2.12,
        Math.sin(angle) * 2.12,
        Math.sin(angle * 2) * 0.22,
      );
      orbit.add(node);
    }

    const particleCount = 460;
    const positions = new Float32Array(particleCount * 3);
    for (let index = 0; index < particleCount; index += 1) {
      const radius = 3 + Math.random() * 2.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[index * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[index * 3 + 1] = radius * Math.cos(phi) * 0.72;
      positions[index * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta) - 1.2;
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3),
    );
    const particles = new THREE.Points(
      particleGeometry,
      register(
        new THREE.PointsMaterial({
          depthWrite: false,
          size: 0.026,
          sizeAttenuation: true,
        }),
        "accent",
        0.52,
      ),
    );
    scene.add(particles);

    const polarGrid = new THREE.PolarGridHelper(3.35, 12, 6, 72, 0xd94b00, 0x8a8a82);
    polarGrid.rotation.x = Math.PI / 2;
    polarGrid.position.z = -1.55;
    const gridMaterials = Array.isArray(polarGrid.material)
      ? polarGrid.material
      : [polarGrid.material];
    gridMaterials.forEach((material) => {
      material.transparent = true;
      material.opacity = 0.16;
    });
    emblem.add(polarGrid);

    applyTheme();

    let width = 1;
    let height = 1;
    let visible = true;
    let pointerX = 0;
    let pointerY = 0;
    let smoothPointerX = 0;
    let smoothPointerY = 0;
    let smoothScroll = 0;
    let emblemBaseY = 0;

    const layout = () => {
      const rect = mount.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.setSize(width, height, false);

      const desktop = width >= 1024;
      const tablet = width >= 640;
      emblem.position.x = desktop ? 2.02 : tablet ? 1.18 : 0.72;
      emblemBaseY = desktop ? 0.12 : tablet ? 0.72 : 1.28;
      emblem.position.y = emblemBaseY;
      const scale = desktop ? 0.94 : tablet ? 0.82 : 0.54;
      emblem.scale.setScalar(scale);
      particles.position.x = emblem.position.x;
    };

    const renderFrame = (time = 0) => {
      const seconds = time / 1000;
      const rect = mount.getBoundingClientRect();
      const scrollTarget = THREE.MathUtils.clamp(
        -rect.top / Math.max(rect.height, 1),
        0,
        1,
      );
      smoothScroll += (scrollTarget - smoothScroll) * 0.065;
      smoothPointerX += (pointerX - smoothPointerX) * 0.045;
      smoothPointerY += (pointerY - smoothPointerY) * 0.045;

      emblem.rotation.y =
        seconds * 0.11 + smoothScroll * 2.35 + smoothPointerX * 0.28;
      emblem.rotation.x =
        Math.sin(seconds * 0.32) * 0.08 +
        smoothScroll * 0.58 -
        smoothPointerY * 0.18;
      emblem.position.y =
        emblemBaseY + Math.sin(seconds * 0.75) * 0.055 - smoothScroll * 0.18;

      core.rotation.y = -seconds * 0.18 - smoothScroll * 1.4;
      core.rotation.x = seconds * 0.08 + smoothScroll * 0.7;
      coreWire.rotation.y = seconds * 0.14 + smoothScroll * 1.8;
      coreWire.rotation.z = -seconds * 0.05;
      innerGem.rotation.y = seconds * 0.55;
      innerGem.rotation.x = seconds * 0.28;
      const pulse = 1 + Math.sin(seconds * 1.7) * 0.035 + smoothScroll * 0.12;
      innerGem.scale.setScalar(pulse);

      rings.forEach((ring, index) => {
        const direction = index % 2 === 0 ? 1 : -1;
        ring.rotation.z += direction * 0.0016;
        ring.rotation.x += direction * 0.0007;
        const ringScale = 1 + smoothScroll * (0.08 + index * 0.045);
        ring.scale.setScalar(ringScale);
      });

      orbit.rotation.z = seconds * 0.12 + smoothScroll * 1.15;
      orbit.rotation.x = 0.48 + Math.sin(seconds * 0.24) * 0.08;
      particles.rotation.y = seconds * 0.018 + smoothScroll * 0.55;
      particles.rotation.x = smoothPointerY * 0.08;
      camera.position.z = 8.4 - smoothScroll * 1.15;
      camera.position.x = smoothPointerX * 0.22;
      camera.position.y = 0.15 - smoothPointerY * 0.16;
      camera.lookAt(emblem.position.x * 0.72, 0, 0);

      renderer.render(scene, camera);
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = mount.getBoundingClientRect();
      pointerX = THREE.MathUtils.clamp(
        ((event.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1,
        -1,
        1,
      );
      pointerY = THREE.MathUtils.clamp(
        ((event.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1,
        -1,
        1,
      );
    };

    const resizeObserver = new ResizeObserver(() => {
      layout();
      if (reduceMotion) renderFrame(0);
    });
    resizeObserver.observe(mount);
    layout();

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.02 },
    );
    intersectionObserver.observe(mount);

    const themeObserver = new MutationObserver(() => {
      applyTheme();
      if (reduceMotion) renderFrame(0);
    });
    themeObserver.observe(document.documentElement, {
      attributeFilter: ["data-theme"],
      attributes: true,
    });

    if (reduceMotion) {
      renderFrame(0);
    } else {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      renderer.setAnimationLoop((time) => {
        if (!visible || document.hidden) return;
        renderFrame(time);
      });
    }

    return () => {
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      renderer.setAnimationLoop(null);
      scene.traverse((object) => {
        if (
          object instanceof THREE.Mesh ||
          object instanceof THREE.Points ||
          object instanceof THREE.LineSegments
        ) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material)
            ? object.material
            : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className={cn("forge-scene pointer-events-none absolute inset-0", className)}
    />
  );
}
