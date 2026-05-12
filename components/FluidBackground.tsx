import React, { useEffect, useRef } from 'react';

const FluidBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // 1. Force WebGL 2
    const gl = canvas.getContext('webgl2', { alpha: true, depth: false, stencil: false });
    if (!gl) {
        console.warn("WebGL 2 not supported");
        return;
    }

    const ext = gl.getExtension('EXT_color_buffer_float');
    gl.getExtension('OES_texture_float_linear'); 

    if (!ext) return;

    // --- Configuration ---
    const config = {
      SIM_RESOLUTION: 256,
      DYE_RESOLUTION: 1024,
      DENSITY_DISSIPATION: 0.985, 
      VELOCITY_DISSIPATION: 0.99,
      PRESSURE_DISSIPATION: 0.8,
      PRESSURE_ITERATIONS: 20,
      CURL: 30,
      SPLAT_RADIUS: 0.0035,
    };

    // --- Palette: Subtractive Color Mixing ---
    // The background is White (1.0).
    // The shader renders: Color = 1.0 - Dye.
    // To get the "Moody" dark colors, we must inject their INVERSE (1.0 - DesiredColor).
    
    // Desired: Black Forest Green (~0.11, 0.26, 0.18) -> Inject: (0.89, 0.74, 0.82)
    // Desired: Hale Navy (~0.17, 0.22, 0.35) -> Inject: (0.83, 0.78, 0.65)
    // Desired: Urbane Bronze (~0.31, 0.29, 0.26) -> Inject: (0.69, 0.71, 0.74)
    // Desired: Sulking Pink (~0.65, 0.51, 0.53) -> Inject: (0.35, 0.49, 0.47)
    // Desired: Charcoal/Soot (~0.18, 0.18, 0.18) -> Inject: (0.82, 0.82, 0.82)

    const PALETTE = [
        [0.89, 0.74, 0.82], // Result: Black Forest Green
        [0.83, 0.78, 0.65], // Result: Hale Navy
        [0.69, 0.71, 0.74], // Result: Urbane Bronze
        [0.35, 0.49, 0.47], // Result: Sulking Pink
        [0.82, 0.82, 0.82], // Result: Soot
    ];

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    // --- Shader Sources ---
    const baseVertexShader = `#version 300 es
      in vec2 aPosition;
      out vec2 vUv;
      void main () {
        vUv = aPosition * 0.5 + 0.5;
        gl_Position = vec4(aPosition, 0.0, 1.0);
      }
    `;

    const splatShader = `#version 300 es
      precision highp float;
      precision highp sampler2D;
      in vec2 vUv;
      out vec4 outColor;
      uniform sampler2D uTarget;
      uniform float aspectRatio;
      uniform vec3 color;
      uniform vec2 point;
      uniform float radius;
      void main () {
        vec2 p = vUv - point.xy;
        p.x *= aspectRatio;
        vec3 splat = exp(-dot(p, p) / radius) * color;
        vec3 base = texture(uTarget, vUv).xyz;
        outColor = vec4(base + splat, 1.0);
      }
    `;

    const advectionShader = `#version 300 es
      precision highp float;
      precision highp sampler2D;
      in vec2 vUv;
      out vec4 outColor;
      uniform sampler2D uVelocity;
      uniform sampler2D uSource;
      uniform vec2 texelSize;
      uniform float dt;
      uniform float dissipation;
      void main () {
        vec2 coord = vUv - dt * texture(uVelocity, vUv).xy * texelSize;
        outColor = dissipation * texture(uSource, coord);
        outColor.a = 1.0;
      }
    `;

    const divergenceShader = `#version 300 es
      precision highp float;
      precision highp sampler2D;
      in vec2 vUv;
      out vec4 outColor;
      uniform sampler2D uVelocity;
      uniform vec2 texelSize;
      void main () {
        float L = texture(uVelocity, vUv - vec2(texelSize.x, 0.0)).x;
        float R = texture(uVelocity, vUv + vec2(texelSize.x, 0.0)).x;
        float T = texture(uVelocity, vUv + vec2(0.0, texelSize.y)).y;
        float B = texture(uVelocity, vUv - vec2(0.0, texelSize.y)).y;
        vec2 C = texture(uVelocity, vUv).xy;
        if (vUv.x < 0.0) L = -C.x;
        if (vUv.x > 1.0) R = -C.x;
        if (vUv.y > 1.0) T = -C.y;
        if (vUv.y < 0.0) B = -C.y;
        float div = 0.5 * (R - L + T - B);
        outColor = vec4(div, 0.0, 0.0, 1.0);
      }
    `;

    const curlShader = `#version 300 es
      precision highp float;
      precision highp sampler2D;
      in vec2 vUv;
      out vec4 outColor;
      uniform sampler2D uVelocity;
      uniform vec2 texelSize;
      void main () {
        float L = texture(uVelocity, vUv - vec2(texelSize.x, 0.0)).y;
        float R = texture(uVelocity, vUv + vec2(texelSize.x, 0.0)).y;
        float T = texture(uVelocity, vUv + vec2(0.0, texelSize.y)).x;
        float B = texture(uVelocity, vUv - vec2(0.0, texelSize.y)).x;
        float vorticity = R - L - T + B;
        outColor = vec4(0.5 * vorticity, 0.0, 0.0, 1.0);
      }
    `;

    const vorticityShader = `#version 300 es
      precision highp float;
      precision highp sampler2D;
      in vec2 vUv;
      out vec4 outColor;
      uniform sampler2D uVelocity;
      uniform sampler2D uCurl;
      uniform float curl;
      uniform float dt;
      uniform vec2 texelSize;
      void main () {
        float L = texture(uCurl, vUv - vec2(texelSize.x, 0.0)).x;
        float R = texture(uCurl, vUv + vec2(texelSize.x, 0.0)).x;
        float T = texture(uCurl, vUv + vec2(0.0, texelSize.y)).x;
        float B = texture(uCurl, vUv - vec2(0.0, texelSize.y)).x;
        float C = texture(uCurl, vUv).x;
        vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
        float len = length(force);
        force /= len + 0.0001;
        force *= curl * C;
        force.y *= -1.0;
        vec2 velocity = texture(uVelocity, vUv).xy;
        outColor = vec4(velocity + force * dt, 0.0, 1.0);
      }
    `;

    const pressureShader = `#version 300 es
      precision highp float;
      precision highp sampler2D;
      in vec2 vUv;
      out vec4 outColor;
      uniform sampler2D uPressure;
      uniform sampler2D uDivergence;
      uniform vec2 texelSize;
      void main () {
        float L = texture(uPressure, vUv - vec2(texelSize.x, 0.0)).x;
        float R = texture(uPressure, vUv + vec2(texelSize.x, 0.0)).x;
        float T = texture(uPressure, vUv + vec2(0.0, texelSize.y)).x;
        float B = texture(uPressure, vUv - vec2(0.0, texelSize.y)).x;
        float C = texture(uPressure, vUv).x;
        float divergence = texture(uDivergence, vUv).x;
        float pressure = (L + R + B + T - divergence) * 0.25;
        outColor = vec4(pressure, 0.0, 0.0, 1.0);
      }
    `;

    const gradientSubtractShader = `#version 300 es
      precision highp float;
      precision highp sampler2D;
      in vec2 vUv;
      out vec4 outColor;
      uniform sampler2D uPressure;
      uniform sampler2D uVelocity;
      uniform vec2 texelSize;
      void main () {
        float L = texture(uPressure, vUv - vec2(texelSize.x, 0.0)).x;
        float R = texture(uPressure, vUv + vec2(texelSize.x, 0.0)).x;
        float T = texture(uPressure, vUv + vec2(0.0, texelSize.y)).x;
        float B = texture(uPressure, vUv - vec2(0.0, texelSize.y)).x;
        vec2 velocity = texture(uVelocity, vUv).xy;
        velocity.xy -= vec2(R - L, T - B);
        outColor = vec4(velocity, 0.0, 1.0);
      }
    `;

    // SUBTRACTIVE DISPLAY SHADER FOR WHITE BACKGROUND
    const displayShader = `#version 300 es
      precision highp float;
      precision highp sampler2D;
      in vec2 vUv;
      out vec4 outColor;
      uniform sampler2D uTexture;
      void main () {
        vec3 c = texture(uTexture, vUv).rgb;
        // Output 1.0 minus color.
        // If c is (0,0,0), result is White (1,1,1).
        // If c is (1,0,0), result is Cyan (0,1,1).
        outColor = vec4(1.0 - c, 1.0);
      }
    `;

    // --- Helpers ---
    function createProgram(vShader: string, fShader: string) {
        const program = gl.createProgram();
        if(!program) return null;
        
        const vs = gl.createShader(gl.VERTEX_SHADER)!;
        gl.shaderSource(vs, vShader);
        gl.compileShader(vs);
        
        const fs = gl.createShader(gl.FRAGMENT_SHADER)!;
        gl.shaderSource(fs, fShader);
        gl.compileShader(fs);

        gl.attachShader(program, vs);
        gl.attachShader(program, fs);
        gl.linkProgram(program);
        
        return program;
    }

    const programs = {
        splat: createProgram(baseVertexShader, splatShader)!,
        advect: createProgram(baseVertexShader, advectionShader)!,
        divergence: createProgram(baseVertexShader, divergenceShader)!,
        curl: createProgram(baseVertexShader, curlShader)!,
        vorticity: createProgram(baseVertexShader, vorticityShader)!,
        pressure: createProgram(baseVertexShader, pressureShader)!,
        gradientSubtract: createProgram(baseVertexShader, gradientSubtractShader)!,
        display: createProgram(baseVertexShader, displayShader)!,
    };

    const createFBO = (width: number, height: number) => {
        const texture = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, width, height, 0, gl.RGBA, gl.HALF_FLOAT, null);

        const fbo = gl.createFramebuffer();
        gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);

        return { texture, fbo, width, height };
    };

    let dye: any;
    let velocity: any;
    let divergence: any;
    let curl: any;
    let pressure: any;

    function initFBOs() {
        dye = createDoubleFBO(gl.canvas.width, gl.canvas.height);
        velocity = createDoubleFBO(config.SIM_RESOLUTION, config.SIM_RESOLUTION);
        divergence = createFBO(config.SIM_RESOLUTION, config.SIM_RESOLUTION);
        curl = createFBO(config.SIM_RESOLUTION, config.SIM_RESOLUTION);
        pressure = createDoubleFBO(config.SIM_RESOLUTION, config.SIM_RESOLUTION);
    }

    function createDoubleFBO(w: number, h: number) {
        let fbo1 = createFBO(w, h);
        let fbo2 = createFBO(w, h);
        return {
            get read() { return fbo1; },
            get write() { return fbo2; },
            swap() { let temp = fbo1; fbo1 = fbo2; fbo2 = temp; }
        };
    }

    initFBOs();

    const blit = (target: any) => {
        gl.bindFramebuffer(gl.FRAMEBUFFER, target ? target.fbo : null);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    const quad = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    
    Object.values(programs).forEach(p => {
        const loc = gl.getAttribLocation(p, 'aPosition');
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    });

    let lastTime = Date.now();
    let mouse = { x: 0, y: 0, dx: 0, dy: 0, moved: false };

    const update = () => {
        const dt = Math.min((Date.now() - lastTime) / 1000, 0.016);
        lastTime = Date.now();

        gl.viewport(0, 0, config.SIM_RESOLUTION, config.SIM_RESOLUTION);
        gl.useProgram(programs.advect);
        gl.uniform1i(gl.getUniformLocation(programs.advect, 'uVelocity'), 0);
        gl.uniform1i(gl.getUniformLocation(programs.advect, 'uSource'), 0);
        gl.uniform2f(gl.getUniformLocation(programs.advect, 'texelSize'), 1/config.SIM_RESOLUTION, 1/config.SIM_RESOLUTION);
        gl.uniform1f(gl.getUniformLocation(programs.advect, 'dt'), dt);
        gl.uniform1f(gl.getUniformLocation(programs.advect, 'dissipation'), config.VELOCITY_DISSIPATION);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, velocity.read.texture);
        blit(velocity.write);
        velocity.swap();

        gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);
        gl.useProgram(programs.advect);
        gl.uniform1i(gl.getUniformLocation(programs.advect, 'uVelocity'), 0);
        gl.uniform1i(gl.getUniformLocation(programs.advect, 'uSource'), 1);
        gl.uniform2f(gl.getUniformLocation(programs.advect, 'texelSize'), 1/gl.canvas.width, 1/gl.canvas.height);
        gl.uniform1f(gl.getUniformLocation(programs.advect, 'dissipation'), config.DENSITY_DISSIPATION);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, velocity.read.texture);
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, dye.read.texture);
        blit(dye.write);
        dye.swap();

        const splat = (x: number, y: number, dx: number, dy: number, color: number[]) => {
             gl.viewport(0, 0, config.SIM_RESOLUTION, config.SIM_RESOLUTION);
             gl.useProgram(programs.splat);
             gl.uniform1i(gl.getUniformLocation(programs.splat, 'uTarget'), 0);
             gl.uniform1f(gl.getUniformLocation(programs.splat, 'aspectRatio'), gl.canvas.width/gl.canvas.height);
             gl.uniform2f(gl.getUniformLocation(programs.splat, 'point'), x / gl.canvas.width, 1.0 - y / gl.canvas.height);
             gl.uniform3f(gl.getUniformLocation(programs.splat, 'color'), dx, -dy, 1.0);
             gl.uniform1f(gl.getUniformLocation(programs.splat, 'radius'), config.SPLAT_RADIUS);
             
             gl.activeTexture(gl.TEXTURE0);
             gl.bindTexture(gl.TEXTURE_2D, velocity.read.texture);
             blit(velocity.write);
             velocity.swap();

             gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);
             gl.uniform1i(gl.getUniformLocation(programs.splat, 'uTarget'), 1);
             gl.uniform3f(gl.getUniformLocation(programs.splat, 'color'), color[0], color[1], color[2]);
             
             gl.activeTexture(gl.TEXTURE1);
             gl.bindTexture(gl.TEXTURE_2D, dye.read.texture);
             blit(dye.write);
             dye.swap();
        }

        if (mouse.moved) {
            splat(mouse.x, mouse.y, mouse.dx * 5, mouse.dy * 5, PALETTE[Math.floor(Math.random() * PALETTE.length)]);
            mouse.moved = false;
        }

        if (Math.random() < 0.03) {
            const x = Math.random() * gl.canvas.width;
            const y = Math.random() * gl.canvas.height;
            const dx = (Math.random() - 0.5) * 200;
            const dy = (Math.random() - 0.5) * 200;
            splat(x, y, dx, dy, PALETTE[Math.floor(Math.random() * PALETTE.length)]);
        }

        gl.viewport(0, 0, config.SIM_RESOLUTION, config.SIM_RESOLUTION);
        gl.useProgram(programs.curl);
        gl.uniform2f(gl.getUniformLocation(programs.curl, 'texelSize'), 1/config.SIM_RESOLUTION, 1/config.SIM_RESOLUTION);
        gl.uniform1i(gl.getUniformLocation(programs.curl, 'uVelocity'), 0);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, velocity.read.texture);
        blit(curl);

        gl.useProgram(programs.vorticity);
        gl.uniform2f(gl.getUniformLocation(programs.vorticity, 'texelSize'), 1/config.SIM_RESOLUTION, 1/config.SIM_RESOLUTION);
        gl.uniform1i(gl.getUniformLocation(programs.vorticity, 'uVelocity'), 0);
        gl.uniform1i(gl.getUniformLocation(programs.vorticity, 'uCurl'), 1);
        gl.uniform1f(gl.getUniformLocation(programs.vorticity, 'curl'), config.CURL);
        gl.uniform1f(gl.getUniformLocation(programs.vorticity, 'dt'), dt);
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, curl.texture);
        blit(velocity.write);
        velocity.swap();

        gl.useProgram(programs.divergence);
        gl.uniform2f(gl.getUniformLocation(programs.divergence, 'texelSize'), 1/config.SIM_RESOLUTION, 1/config.SIM_RESOLUTION);
        gl.uniform1i(gl.getUniformLocation(programs.divergence, 'uVelocity'), 0);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, velocity.read.texture);
        blit(divergence);

        gl.useProgram(programs.pressure);
        gl.uniform2f(gl.getUniformLocation(programs.pressure, 'texelSize'), 1/config.SIM_RESOLUTION, 1/config.SIM_RESOLUTION);
        gl.uniform1i(gl.getUniformLocation(programs.pressure, 'uDivergence'), 0);
        gl.uniform1i(gl.getUniformLocation(programs.pressure, 'uPressure'), 1);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, divergence.texture);
        for (let i = 0; i < config.PRESSURE_ITERATIONS; i++) {
            gl.activeTexture(gl.TEXTURE1);
            gl.bindTexture(gl.TEXTURE_2D, pressure.read.texture);
            blit(pressure.write);
            pressure.swap();
        }

        gl.useProgram(programs.gradientSubtract);
        gl.uniform2f(gl.getUniformLocation(programs.gradientSubtract, 'texelSize'), 1/config.SIM_RESOLUTION, 1/config.SIM_RESOLUTION);
        gl.uniform1i(gl.getUniformLocation(programs.gradientSubtract, 'uPressure'), 0);
        gl.uniform1i(gl.getUniformLocation(programs.gradientSubtract, 'uVelocity'), 1);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, pressure.read.texture);
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, velocity.read.texture);
        blit(velocity.write);
        velocity.swap();

        gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);
        gl.useProgram(programs.display);
        gl.uniform1i(gl.getUniformLocation(programs.display, 'uTexture'), 0);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, dye.read.texture);
        blit(null);

        requestAnimationFrame(update);
    };

    const handleMouseMove = (e: MouseEvent) => {
        mouse = { x: e.clientX, y: e.clientY, dx: e.movementX, dy: e.movementY, moved: true };
    };
    
    const handleResize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        initFBOs(); 
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);
    const animId = requestAnimationFrame(update);

    for(let i=0; i<8; i++) {
        setTimeout(() => {
             mouse = { 
                 x: Math.random() * window.innerWidth, 
                 y: Math.random() * window.innerHeight, 
                 dx: (Math.random()-0.5)*50, 
                 dy: (Math.random()-0.5)*50, 
                 moved: true 
             };
        }, i * 150);
    }

    return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('resize', handleResize);
        cancelAnimationFrame(animId);
    };

  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 w-full h-full pointer-events-none" />;
};

export default FluidBackground;