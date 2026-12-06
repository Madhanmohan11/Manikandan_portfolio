import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import GlobeComponent, { type GlobeMethods } from 'react-globe.gl';

export interface GlobeCity {
  id: string;
  lat: number;
  lng: number;
  label: string;
  isHome?: boolean;
}

interface EarthGlobeProps {
  cities: GlobeCity[];
  className?: string;
}

const COLLISION_PX = 64;
const AUTO_ROTATE_RESUME_MS = 3000;

function loadTexture(loader: THREE.TextureLoader, url: string): Promise<THREE.Texture> {
  return new Promise((resolve, reject) => loader.load(url, resolve, undefined, reject));
}

function isWebGLAvailable(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

/** Builds a lightweight star field so the globe never floats over a flat void. */
function buildStarfield(radius: number): THREE.Points {
  const starCount = 420;
  const positions = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const r = radius * (6 + Math.random() * 6);
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const material = new THREE.PointsMaterial({
    color: '#dbe4ff',
    size: radius * 0.012,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
  });
  return new THREE.Points(geometry, material);
}

export const EarthGlobe: React.FC<EarthGlobeProps> = ({ cities, className = '' }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const globeEl = useRef<GlobeMethods | undefined>(undefined);
  const labelRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  const rafRef = useRef<number | undefined>(undefined);
  const resumeTimerRef = useRef<number | undefined>(undefined);
  const disposablesRef = useRef<{ dispose: () => void }[]>([]);

  const [size, setSize] = useState(360);
  const [ready, setReady] = useState(false);
  const [globeMaterial, setGlobeMaterial] = useState<THREE.Material | null>(null);
  const [inView, setInView] = useState(false);
  const webglAvailable = useMemo(isWebGLAvailable, []);

  const reducedMotion = useMemo(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    []
  );

  const home = cities.find((c) => c.isHome) ?? cities[0];
  const destinations = cities.filter((c) => c !== home);

  const arcs = useMemo(
    () =>
      destinations.map((city) => ({
        startLat: home.lat,
        startLng: home.lng,
        endLat: city.lat,
        endLng: city.lng,
      })),
    [destinations, home]
  );

  const points = useMemo(
    () =>
      cities.map((c) => ({
        ...c,
        color: c.isHome ? '#ffa31a' : '#ff3d86',
      })),
    [cities]
  );

  // Responsive square sizing
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width;
      if (width) setSize(Math.round(width));
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Pause rendering when off-screen or tab hidden
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '200px', threshold: 0.05 }
    );
    io.observe(el);

    const handleVisibility = () => {
      if (!globeEl.current) return;
      if (document.hidden) {
        globeEl.current.pauseAnimation();
      } else if (inView) {
        globeEl.current.resumeAnimation();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!globeEl.current) return;
    if (inView && !document.hidden) {
      globeEl.current.resumeAnimation();
    } else {
      globeEl.current.pauseAnimation();
    }
  }, [inView]);

  // Build day/bump/specular material once, sized for the viewport
  useEffect(() => {
    if (!webglAvailable) return;
    const isMobile = window.innerWidth < 640;
    const res = isMobile ? '1k' : '2k';
    const loader = new THREE.TextureLoader();
    let cancelled = false;

    Promise.all([
      loadTexture(loader, `/textures/earth-day-${res}.jpg`),
      loadTexture(loader, `/textures/earth-bump-${res}.jpg`),
      loadTexture(loader, `/textures/earth-specular-${res}.jpg`),
    ])
      .then(([dayMap, bumpMap, specularMap]) => {
        if (cancelled) return;
        dayMap.colorSpace = THREE.SRGBColorSpace;
        const material = new THREE.MeshPhongMaterial({
          map: dayMap,
          bumpMap,
          bumpScale: 6,
          specularMap,
          specular: new THREE.Color('#223344'),
          shininess: 7,
        });
        setGlobeMaterial(material);
      })
      .catch(() => {
        // Fall back to a flat, theme-colored sphere if textures fail to load
        if (!cancelled) {
          setGlobeMaterial(new THREE.MeshPhongMaterial({ color: '#13131d', shininess: 4 }));
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const handleGlobeReady = () => {
    const globe = globeEl.current;
    if (!globe) return;
    setReady(true);

    const renderer = globe.renderer();
    const isMobile = window.innerWidth < 640;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));

    const canvas = containerRef.current?.querySelector('canvas');
    if (canvas) {
      canvas.setAttribute('role', 'img');
      canvas.setAttribute('aria-label', 'Interactive globe showing clients worldwide');
      (canvas.style as CSSStyleDeclaration).touchAction = 'pan-y';
    }

    const controls = globe.controls();
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = true;
    controls.autoRotate = !reducedMotion;
    controls.autoRotateSpeed = 0.6;

    if (!reducedMotion) {
      controls.addEventListener('start', () => {
        controls.autoRotate = false;
        if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
      });
      controls.addEventListener('end', () => {
        resumeTimerRef.current = window.setTimeout(() => {
          controls.autoRotate = true;
        }, AUTO_ROTATE_RESUME_MS);
      });
    }

    const radius = globe.getGlobeRadius();
    const scene = globe.scene();

    // Starfield
    const stars = buildStarfield(radius);
    scene.add(stars);
    disposablesRef.current.push({
      dispose: () => {
        scene.remove(stars);
        stars.geometry.dispose();
        (stars.material as THREE.Material).dispose();
      },
    });

    // Cloud layer (lazy, independent of main material readiness)
    if (!reducedMotion || true) {
      const isMobileClouds = window.innerWidth < 640;
      const cloudsRes = isMobileClouds ? '1k' : '2k';
      const cloudsLoader = new THREE.TextureLoader();
      cloudsLoader.load(`/textures/earth-clouds-${cloudsRes}.png`, (cloudsTexture) => {
        const cloudsMesh = new THREE.Mesh(
          new THREE.SphereGeometry(radius * 1.012, 64, 64),
          new THREE.MeshPhongMaterial({ map: cloudsTexture, transparent: true, opacity: 0.55 })
        );
        scene.add(cloudsMesh);

        let cloudRaf: number;
        const spin = () => {
          if (!reducedMotion) {
            cloudsMesh.rotation.y += 0.0009;
          }
          cloudRaf = requestAnimationFrame(spin);
        };
        spin();

        disposablesRef.current.push({
          dispose: () => {
            cancelAnimationFrame(cloudRaf);
            scene.remove(cloudsMesh);
            cloudsMesh.geometry.dispose();
            (cloudsMesh.material as THREE.Material).dispose();
            cloudsTexture.dispose();
          },
        });
      });
    }

    // Label collision-suppression loop
    const priorityOrder = cities.map((c) => c.id);
    const tick = () => {
      const placed: { cx: number; cy: number }[] = [];
      for (const id of priorityOrder) {
        const el = labelRefs.current.get(id);
        if (!el) continue;
        const libVisible = el.dataset.libVisible === '1';
        if (!libVisible) {
          el.style.opacity = '0';
          continue;
        }
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const collides = placed.some((p) => Math.hypot(p.cx - cx, p.cy - cy) < COLLISION_PX);
        if (collides) {
          el.style.opacity = '0';
          continue;
        }
        placed.push({ cx, cy });
        el.style.opacity = '1';
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    tick();
  };

  useEffect(
    () => () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
      disposablesRef.current.forEach((d) => d.dispose());
      disposablesRef.current = [];
      globeMaterial?.dispose();
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  if (!webglAvailable) {
    // Static fallback so the section never looks empty on devices/browsers without WebGL
    return (
      <div ref={containerRef} className={`relative aspect-square ${className}`}>
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(111,184,255,0.25)_0%,transparent_70%)]"
        />
        <img
          src="/textures/earth-day-2k.jpg"
          alt=""
          role="img"
          aria-label="Globe showing clients worldwide"
          loading="lazy"
          className="absolute inset-[6%] rounded-full object-cover shadow-[0_0_60px_rgba(255,79,110,0.25)] border border-white/10"
        />
        <ul className="sr-only">
          {cities.map((c) => (
            <li key={c.id}>
              {c.label}
              {c.isHome ? ' (home base)' : ''}
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative aspect-square ${className}`}
      style={{ touchAction: 'pan-y' }}
    >
      {!ready && (
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-gradient-to-br from-[#ff4f6e]/15 to-[#13131d] border border-white/10 animate-pulse"
        />
      )}

      {globeMaterial && size > 0 && (
        <GlobeComponent
          ref={globeEl}
          width={size}
          height={size}
          backgroundColor="rgba(0,0,0,0)"
          rendererConfig={{ antialias: true, alpha: true }}
          globeMaterial={globeMaterial}
          showAtmosphere
          atmosphereColor="#6fb8ff"
          atmosphereAltitude={0.16}
          onGlobeReady={handleGlobeReady}
          pointsData={points}
          pointLat="lat"
          pointLng="lng"
          pointColor="color"
          pointAltitude={0.012}
          pointRadius={0.35}
          ringsData={home ? [home] : []}
          ringLat="lat"
          ringLng="lng"
          ringColor={() => (t: number) => `rgba(255,163,26,${reducedMotion ? 0 : 1 - t})`}
          ringMaxRadius={4.5}
          ringPropagationSpeed={2.2}
          ringRepeatPeriod={reducedMotion ? 1e9 : 1800}
          arcsData={arcs}
          arcColor={() => ['#ffa31a', '#ff3d86']}
          arcAltitudeAutoScale={0.32}
          arcStroke={0.45}
          arcDashLength={0.4}
          arcDashGap={0.18}
          arcDashAnimateTime={reducedMotion ? 0 : 2200}
          htmlElementsData={cities}
          htmlLat="lat"
          htmlLng="lng"
          htmlAltitude={0.02}
          htmlElement={(d) => {
            const city = d as GlobeCity;
            const el = document.createElement('div');
            el.className = [
              'pointer-events-none select-none whitespace-nowrap rounded-full backdrop-blur-sm',
              'text-[11px] sm:text-[13px] font-semibold px-2.5 py-1 sm:px-3 sm:py-1.5',
              'transition-opacity duration-500 ease-out',
              city.isHome
                ? 'bg-[#ffa31a]/90 text-[#17110a] border border-white/20'
                : 'bg-black/55 text-white border border-white/15',
            ].join(' ');
            el.textContent = city.isHome ? `${city.label} (HQ)` : city.label;
            el.style.opacity = '0';
            labelRefs.current.set(city.id, el);
            return el;
          }}
          htmlElementVisibilityModifier={(el, isVisible) => {
            el.dataset.libVisible = isVisible ? '1' : '0';
          }}
          enablePointerInteraction
        />
      )}

      {/* Screen-reader fallback for the city network, since the canvas conveys it visually */}
      <ul className="sr-only">
        {cities.map((c) => (
          <li key={c.id}>
            {c.label}
            {c.isHome ? ' (home base)' : ''}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default EarthGlobe;
