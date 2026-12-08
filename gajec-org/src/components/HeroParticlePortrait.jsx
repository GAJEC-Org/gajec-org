import { useEffect, useRef } from "react";
import logo from "../assets/logos/gajec-official.png";

const vertexSource = `
  attribute vec3 aPosition;
  attribute vec4 aColor;
  attribute vec2 aParticle;
  attribute vec3 aExplosion;

  uniform vec2 uResolution;
  uniform float uDpr;
  uniform float uTime;
  uniform float uLogoSize;
  uniform float uCamera;
  uniform float uBurst;
  uniform float uBurstDistance;
  uniform float uHold;
  uniform vec2 uDragOffset;
  uniform vec2 uTilt;

  varying vec4 vColor;

  void main() {
    float pulse = 0.88 + 0.12 * sin(uTime * 0.0015 + aParticle.y);
    vec3 point = vec3(aPosition.xy * uLogoSize, aPosition.z * uLogoSize);
    point += aExplosion * (uBurst * uBurstDistance);
    point.xy += uDragOffset * mix(uBurst, 1.0, uHold);

    float angleY = sin(uTime * 0.00018) * 0.42 + uTilt.x * 0.16;
    float angleX = sin(uTime * 0.00014) * 0.06 + uTilt.y * 0.1;
    float cosY = cos(angleY);
    float sinY = sin(angleY);
    float cosX = cos(angleX);
    float sinX = sin(angleX);

    vec3 rotated;
    rotated.x = point.x * cosY - point.z * sinY;
    rotated.z = point.x * sinY + point.z * cosY;
    rotated.y = point.y * cosX - rotated.z * sinX;
    rotated.z = point.y * sinX + rotated.z * cosX;

    float perspective = uCamera / (uCamera + rotated.z);
    vec2 screen = rotated.xy * perspective + uResolution * 0.5;
    vec2 clip = vec2(screen.x / uResolution.x * 2.0 - 1.0, 1.0 - screen.y / uResolution.y * 2.0);

    gl_Position = vec4(clip, 0.0, 1.0);
    gl_PointSize = clamp(aParticle.x * uDpr * perspective * pulse, 1.0, 8.0);
    vColor = vec4(aColor.rgb, aColor.a * pulse);
  }
`;

const fragmentSource = `
  precision mediump float;
  varying vec4 vColor;

  void main() {
    float distanceFromCenter = length(gl_PointCoord - 0.5);
    float softness = 1.0 - smoothstep(0.18, 0.5, distanceFromCenter);
    if (softness < 0.02) discard;
    gl_FragColor = vec4(vColor.rgb, vColor.a * softness);
  }
`;

const compileShader = (gl, type, source) => {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;

  console.error("Hero particle shader failed to compile:", gl.getShaderInfoLog(shader));
  gl.deleteShader(shader);
  return null;
};

const createProgram = (gl) => {
  const vertexShader = compileShader(gl, gl.VERTEX_SHADER, vertexSource);
  const fragmentShader = compileShader(gl, gl.FRAGMENT_SHADER, fragmentSource);
  if (!vertexShader || !fragmentShader) {
    if (vertexShader) gl.deleteShader(vertexShader);
    if (fragmentShader) gl.deleteShader(fragmentShader);
    return null;
  }

  const program = gl.createProgram();
  if (!program) {
    gl.deleteShader(vertexShader);
    gl.deleteShader(fragmentShader);
    return null;
  }
  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.linkProgram(program);
  gl.deleteShader(vertexShader);
  gl.deleteShader(fragmentShader);

  if (gl.getProgramParameter(program, gl.LINK_STATUS)) return program;
  console.error("Hero particle program failed to link:", gl.getProgramInfoLog(program));
  gl.deleteProgram(program);
  return null;
};

const HeroParticlePortrait = () => {
  const hostRef = useRef(null);
  const canvasRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    const image = imageRef.current;
    if (!host || !canvas || !image) return undefined;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: false,
      depth: false,
      powerPreference: "low-power",
    });
    if (!gl) {
      console.warn("WebGL is unavailable; showing the static GAJEC logo.");
      return undefined;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sampler = document.createElement("canvas");
    let particleData;
    let particleCount = 0;
    let sourceWidth = 0;
    let sourceHeight = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;
    let lastFrame = 0;
    let lastTime = 0;
    let onScreen = true;
    let initialized = false;
    let dragging = false;
    let burst = 0;
    let dragX = 0;
    let dragY = 0;
    let dragBaseX = 0;
    let dragBaseY = 0;
    let dragStartX = 0;
    let dragStartY = 0;
    let tiltX = 0;
    let tiltY = 0;
    let targetTiltX = 0;
    let targetTiltY = 0;
    let program;
    let buffer;
    let uniforms;
    const FLOATS_PER_PARTICLE = 12;
    const frameInterval = 1000 / 60;

    const setPointerTilt = (event) => {
      const rect = host.getBoundingClientRect();
      targetTiltX = Math.max(-1, Math.min(1, (event.clientX - rect.left - rect.width / 2) / (rect.width / 2)));
      targetTiltY = Math.max(-1, Math.min(1, (event.clientY - rect.top - rect.height / 2) / (rect.height / 2)));
    };

    const makeParticles = () => {
      sourceWidth = image.naturalWidth;
      sourceHeight = image.naturalHeight;
      if (!sourceWidth || !sourceHeight) return false;

      sampler.width = sourceWidth;
      sampler.height = sourceHeight;
      const sampleContext = sampler.getContext("2d", { willReadFrequently: true });
      if (!sampleContext) return false;
      sampleContext.drawImage(image, 0, 0);

      const pixels = sampleContext.getImageData(0, 0, sourceWidth, sourceHeight);
      const maxSourceSize = Math.max(sourceWidth, sourceHeight);
      const step = Math.max(2, Math.round(maxSourceSize / 60));
      const data = [];

      for (let y = 0; y < sourceHeight; y += step) {
        for (let x = 0; x < sourceWidth; x += step) {
          const index = (y * sourceWidth + x) * 4;
          const alpha = pixels.data[index + 3] / 255;
          if (alpha < 0.25) continue;

          const positionX = (x - sourceWidth / 2) / maxSourceSize;
          const positionY = (y - sourceHeight / 2) / maxSourceSize;
          let explosionX = positionX + (Math.random() - 0.5) * 0.14;
          let explosionY = positionY + (Math.random() - 0.5) * 0.14;
          let explosionZ = (Math.random() - 0.5) * 0.8;
          const magnitude = Math.sqrt(
            explosionX * explosionX + explosionY * explosionY + explosionZ * explosionZ,
          ) || 1;
          const variation = 0.8 + Math.random() * 1.1;
          explosionX = (explosionX / magnitude) * variation;
          explosionY = (explosionY / magnitude) * variation;
          explosionZ = (explosionZ / magnitude) * variation;

          const red = pixels.data[index] / 255;
          const green = pixels.data[index + 1] / 255;
          const blue = pixels.data[index + 2] / 255;
          for (let layer = -1; layer <= 1; layer++) {
            data.push(
              positionX,
              positionY,
              (layer * 11 + (Math.random() - 0.5) * 5) / maxSourceSize,
              red,
              green,
              blue,
              alpha * (layer === 0 ? 1 : 0.4),
              1.2 + Math.random() * 0.9,
              Math.random() * Math.PI * 2,
              explosionX,
              explosionY,
              explosionZ,
            );
          }
        }
      }

      if (!data.length) return false;
      particleData = new Float32Array(data);
      particleCount = particleData.length / FLOATS_PER_PARTICLE;
      return true;
    };

    const resize = () => {
      const rect = host.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const draw = (time, delta) => {
      if (!width || !height || !program || !buffer) return;
      if (!dragging && burst > 0) {
        burst *= Math.exp(-delta * 1.8);
        if (burst < 0.005) {
          burst = 0;
          dragX = 0;
          dragY = 0;
        }
      }

      tiltX += (targetTiltX - tiltX) * 0.08;
      tiltY += (targetTiltY - tiltY) * 0.08;
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.uniform2f(uniforms.resolution, width, height);
      gl.uniform1f(uniforms.dpr, dpr);
      gl.uniform1f(uniforms.time, time);
      gl.uniform1f(uniforms.logoSize, Math.min(width, height) * 0.9);
      gl.uniform1f(uniforms.camera, Math.min(width, height) * 2.1);
      gl.uniform1f(uniforms.burst, burst);
      gl.uniform1f(uniforms.burstDistance, Math.min(width, height) * 0.42);
      gl.uniform1f(uniforms.hold, dragging ? 1 : 0);
      gl.uniform2f(uniforms.dragOffset, dragX, dragY);
      gl.uniform2f(uniforms.tilt, tiltX, tiltY);
      gl.drawArrays(gl.POINTS, 0, particleCount);
    };

    const frame = (time) => {
      raf = 0;
      const delta = Math.min((time - lastTime) / 1000, 0.05);
      if (time - lastFrame >= frameInterval) {
        draw(time, delta);
        lastFrame = time;
      }
      lastTime = time;
      if (onScreen && document.visibilityState === "visible" && !reducedMotion.matches) {
        raf = requestAnimationFrame(frame);
      }
    };

    const sync = () => {
      const shouldAnimate =
        initialized &&
        onScreen &&
        document.visibilityState === "visible" &&
        !reducedMotion.matches;
      if (shouldAnimate && !raf) {
        lastFrame = 0;
        lastTime = performance.now();
        raf = requestAnimationFrame(frame);
      } else if (!shouldAnimate && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
      if (!shouldAnimate && initialized) draw(performance.now(), 0);
    };

    const start = () => {
      if (initialized || !image.naturalWidth || !makeParticles()) return;
      program = createProgram(gl);
      if (!program) return;

      buffer = gl.createBuffer();
      if (!buffer) return;
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, particleData, gl.STATIC_DRAW);

      const stride = FLOATS_PER_PARTICLE * Float32Array.BYTES_PER_ELEMENT;
      const attributes = [
        ["aPosition", 3, 0],
        ["aColor", 4, 3],
        ["aParticle", 2, 7],
        ["aExplosion", 3, 9],
      ];
      for (const [name, size, offset] of attributes) {
        const location = gl.getAttribLocation(program, name);
        gl.enableVertexAttribArray(location);
        gl.vertexAttribPointer(
          location,
          size,
          gl.FLOAT,
          false,
          stride,
          offset * Float32Array.BYTES_PER_ELEMENT,
        );
      }

      uniforms = {
        resolution: gl.getUniformLocation(program, "uResolution"),
        dpr: gl.getUniformLocation(program, "uDpr"),
        time: gl.getUniformLocation(program, "uTime"),
        logoSize: gl.getUniformLocation(program, "uLogoSize"),
        camera: gl.getUniformLocation(program, "uCamera"),
        burst: gl.getUniformLocation(program, "uBurst"),
        burstDistance: gl.getUniformLocation(program, "uBurstDistance"),
        hold: gl.getUniformLocation(program, "uHold"),
        dragOffset: gl.getUniformLocation(program, "uDragOffset"),
        tilt: gl.getUniformLocation(program, "uTilt"),
      };

      gl.clearColor(0, 0, 0, 0);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      initialized = true;
      host.classList.add("has-webgl");
      resize();
      draw(performance.now(), 0);
      intersectionObserver.observe(host);
      resizeObserver.observe(host);
      sync();
    };

    const onPointerDown = (event) => {
      if (!initialized || (event.pointerType === "mouse" && event.button !== 0)) return;
      event.preventDefault();
      host.setPointerCapture(event.pointerId);
      dragBaseX = dragX * burst;
      dragBaseY = dragY * burst;
      dragX = dragBaseX;
      dragY = dragBaseY;
      burst = 0;
      dragStartX = event.clientX;
      dragStartY = event.clientY;
      dragging = true;
      host.classList.add("is-dragging");
      setPointerTilt(event);
    };

    const onPointerMove = (event) => {
      setPointerTilt(event);
      if (!dragging) return;
      const limitX = width * 0.42;
      const limitY = height * 0.42;
      dragX = Math.max(limitX * -1, Math.min(limitX, dragBaseX + event.clientX - dragStartX));
      dragY = Math.max(limitY * -1, Math.min(limitY, dragBaseY + event.clientY - dragStartY));
      if (reducedMotion.matches) draw(performance.now(), 0);
    };

    const onPointerUp = () => {
      if (!dragging) return;
      dragging = false;
      burst = reducedMotion.matches ? 0 : 1;
      if (reducedMotion.matches) {
        dragX = 0;
        dragY = 0;
        draw(performance.now(), 0);
      }
      host.classList.remove("is-dragging");
    };

    const onPointerCancel = () => {
      if (!dragging) return;
      dragging = false;
      burst = 0;
      dragX = 0;
      dragY = 0;
      host.classList.remove("is-dragging");
    };

    const onPointerLeave = () => {
      if (dragging) return;
      targetTiltX = 0;
      targetTiltY = 0;
    };

    const onKeyDown = (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      if (!reducedMotion.matches) burst = 1;
    };

    const onMotionChange = () => sync();
    const onVisibilityChange = () => sync();
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      sync();
    });
    const resizeObserver = new ResizeObserver(() => {
      if (!initialized) return;
      resize();
      if (!raf) draw(performance.now(), 0);
    });

    host.addEventListener("pointerdown", onPointerDown);
    host.addEventListener("pointermove", onPointerMove, { passive: true });
    host.addEventListener("pointerup", onPointerUp);
    host.addEventListener("pointercancel", onPointerCancel);
    host.addEventListener("pointerleave", onPointerLeave);
    canvas.addEventListener("keydown", onKeyDown);
    document.addEventListener("visibilitychange", onVisibilityChange);
    reducedMotion.addEventListener("change", onMotionChange);

    if (image.complete && image.naturalWidth) start();
    else image.addEventListener("load", start, { once: true });

    return () => {
      cancelAnimationFrame(raf);
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      host.removeEventListener("pointerdown", onPointerDown);
      host.removeEventListener("pointermove", onPointerMove);
      host.removeEventListener("pointerup", onPointerUp);
      host.removeEventListener("pointercancel", onPointerCancel);
      host.removeEventListener("pointerleave", onPointerLeave);
      canvas.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      reducedMotion.removeEventListener("change", onMotionChange);
      image.removeEventListener("load", start);
      host.classList.remove("has-webgl", "is-dragging");
      sampler.width = 0;
      sampler.height = 0;
      if (buffer) gl.deleteBuffer(buffer);
      if (program) gl.deleteProgram(program);
    };
  }, []);

  return (
    <div className="hero-particles" ref={hostRef}>
      <img className="hero-particles__image" ref={imageRef} src={logo} alt="" aria-hidden="true" />
      <canvas
        className="hero-particles__canvas"
        ref={canvasRef}
        role="button"
        tabIndex={0}
        aria-label="Hold and drag the GAJEC logo, then release to scatter the particles."
      />
    </div>
  );
};

export default HeroParticlePortrait;
