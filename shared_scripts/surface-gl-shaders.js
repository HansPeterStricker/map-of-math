// The shaders of the surfaces drawn with WebGL on the page areas.html (todo B1068, plan reports/B1068 2026-12-09 Flaechen scharf
// beim Zoomen/plan-einbau.md, E2, E3, E7; taken from the sketch skizzen/2026-12-09 0930 b1068-webgl.js, only the variants wash
// (uStyle 0), glaze (1) and ink (3); without wet in wet, coloured pens and the landscape). GLSL ES 3.00 (WebGL 2).
// The passes of one frame (area-surface-gl.js):
//   0 VS_FILL + FS_LAND: the land under the regions (the land of the groups, their pale tone, the tones of the areas), each
//     shape as triangle fans with the stencil (even-odd), its colour premultiplied as a uniform
//   1 VS_FILL + FS_FILL: the regions of the layers (map, area in focus) into a buffer RGBA16UI of the size of the picture plus
//     a margin; every channel the number of the region of one layer of paint (r: the wash and the hatching, g b a: the three
//     glazes); the outline of the area (stencil bit 2) cuts its regions (bit 1)
//   1b VS_FULL + FS_CLOSE: narrow gaps between the regions closed
//   2 VS_FULL + FS_PAINT: one fragment per pixel: the fine raggedness of the borders, the tone, the darker rim, mottling,
//     granulation, paper fibre, the hatching and its borders; premultiplied alpha, 0 where no region lies
// The coarse flow of the borders moves the corners of the fans before they are uploaded (surface-gl-geometry.js flow).
//   window.SURFACE_GL_SHADERS = { VS_FILL, FS_FILL, VS_FULL, FS_CLOSE, FS_PAINT, FS_LAND, AMAX }
// Loaded by areas.html before area-surface-gl.js.
(function () {
  "use strict";
  const AMAX = 4;
  const NOISE = `
  uint pcg(uint v) { uint s = v * 747796405u + 2891336453u; uint w = ((s >> ((s >> 28u) + 4u)) ^ s) * 277803737u; return (w >> 22u) ^ w; }
  float h01(ivec2 c, int k) {
    uint a = uint(c.x + 1048576), b = uint(c.y + 1048576), q = uint(k + 1048576);
    return float(pcg(a ^ pcg(b ^ pcg(q))) >> 8u) / 16777216.0;
  }
  // value noise in [-1, 1]
  float vnoise(vec2 p, int k) {
    vec2 i = floor(p), f = p - i, u = f * f * (3.0 - 2.0 * f);
    ivec2 c = ivec2(i);
    float a = h01(c, k), b = h01(c + ivec2(1, 0), k), d = h01(c + ivec2(0, 1), k), e = h01(c + ivec2(1, 1), k);
    return mix(mix(a, b, u.x), mix(d, e, u.x), u.y) * 2.0 - 1.0;
  }`;

  // passes 0 and 1: shapes in units of their layer; uM = (a, e, f): px = a · unit + (e, f) in px of the target, uOff the margin
  // of the buffer; uFlip -1 for the picture itself (row 0 at the bottom), 1 for the buffer of the regions (row = y)
  const VS_FILL = `#version 300 es
  precision highp float;
  in vec2 aPos;
  uniform vec3 uM;
  uniform vec2 uOff, uBuf;
  uniform float uFlip;
  void main() {
    vec2 b = aPos * uM.x + uM.yz + uOff;
    vec2 c = b / uBuf * 2.0 - 1.0;
    gl_Position = vec4(c.x, uFlip * c.y, 0.0, 1.0);
  }`;
  const FS_FILL = `#version 300 es
  precision highp float; precision highp int;
  uniform uint uId;
  out uvec4 o;
  void main() { o = uvec4(uId); }`;
  const FS_LAND = `#version 300 es
  precision highp float;
  uniform vec4 uColor;
  out vec4 o;
  void main() { o = uColor; }`;

  const VS_FULL = `#version 300 es
  in vec2 aPos;
  void main() { gl_Position = vec4(aPos, 0.0, 1.0); }`;

  // pass 1b: a pixel without a region whose two opposite neighbours at the distance uG are both in a region takes the region
  // of one of them; per channel
  const FS_CLOSE = `#version 300 es
  precision highp float; precision highp int; precision highp usampler2D;
  uniform usampler2D uSrc;
  uniform float uG;
  uniform ivec2 uSize;
  out uvec4 o;
  void main() {
    ivec2 mx = uSize - 1, b = ivec2(gl_FragCoord.xy);
    uvec4 r = texelFetch(uSrc, b, 0);
    for (int i = 0; i < 4; i++) {
      vec2 d = uG * vec2(cos(float(i) * 0.7853982), sin(float(i) * 0.7853982));
      uvec4 a = texelFetch(uSrc, clamp(b + ivec2(round(d)), ivec2(0), mx), 0), e = texelFetch(uSrc, clamp(b - ivec2(round(d)), ivec2(0), mx), 0);
      for (int c = 0; c < 4; c++) if (r[c] == 0u && a[c] > 0u && e[c] > 0u) r[c] = a[c];
    }
    o = r;
  }`;

  // pass 2
  const FS_PAINT = `#version 300 es
  precision highp float; precision highp int; precision highp usampler2D;
  uniform usampler2D uIds;    // pass 1b: region numbers per layer of paint (r: wash and hatching, g b a: glazes)
  uniform sampler2D uInfo;    // 2048 × 4: row 0 absorbance of the region, its area; row 1 angle, density, key of the tone, subarea lines
  uniform vec3 uView;         // the map: px per unit, offset x, y (px of the picture)
  uniform vec2 uScreen;       // size of the picture (px)
  uniform ivec2 uBufSize;     // size of the buffer in use (px)
  uniform float uM, uDpr;
  uniform vec4 uWarp;         // c, top period, smallest period of pass 1, seed
  uniform int uStyle, uBorders;
  uniform vec3 uPaper;
  out vec4 outColor;
  const float AMAX = ${AMAX.toFixed(1)};
  ${NOISE}
  float S;
  float fbmA(vec2 p, float period, float gain, int seed) {
    float sum = 0.0, amp = 1.0, norm = 0.0, P = period, lo = 2.0 * uDpr;
    for (int o = 0; o < 16; o++) {
      float px = P * S;
      if (px < lo) break;
      float fade = min(1.0, (px - lo) / (1.5 * lo));
      sum += amp * fade * vnoise(p / P + vec2(float(o) * 0.379, float(o) * 0.617), seed * 64 + o);
      norm += amp; amp *= gain; P *= 0.5;
    }
    return norm > 0.0 ? sum / norm * 1.6 : 0.0;
  }
  float fbmW(vec2 p, float minPx, float maxPx, int seed, vec2 aniso) {
    float lev = floor(log2(minPx / S)), sum = 0.0, wsum = 0.0;
    for (int o = 0; o < 6; o++) {
      float L = lev + float(o), P = exp2(L), px = P * S;
      float w = smoothstep(minPx, 2.0 * minPx, px) * (1.0 - smoothstep(maxPx, 2.0 * maxPx, px));
      if (w <= 0.0) continue;
      sum += w * vnoise(p * aniso / P + vec2(L * 0.379, L * 0.617), seed * 64 + int(L) + 32);
      wsum += w;
    }
    return wsum > 0.0 ? sum / wsum * 1.6 : 0.0;
  }
  vec2 fineWarp(vec2 p) {
    vec2 d = vec2(0.0); float P = uWarp.y; int seed = int(uWarp.w), o = 0;
    for (; o < 8; o++) { if (P < uWarp.z) break; P *= 0.5; }
    float lo = 2.0 * uDpr;
    for (int n = 0; n < 12; n++, o++) {
      float px = P * S;
      if (px < lo) break;
      float fade = min(1.0, (px - lo) / (1.5 * lo));
      vec2 q = p / P + vec2(float(o) * 0.379, float(o) * 0.617);
      d += fade * uWarp.x * P * vec2(vnoise(q, seed * 64 + o), vnoise(q, seed * 64 + 32 + o));
      P *= 0.5;
    }
    return d;
  }
  int idAt(vec2 b, int ch) {
    uvec4 t = texelFetch(uIds, clamp(ivec2(floor(b)), ivec2(0), uBufSize - 1), 0);
    return int(t[ch]);
  }
  int areaOf(int id) { return id == 0 ? 0 : int(texelFetch(uInfo, ivec2(id, 0), 0).w + 0.5); }
  int keyOf(int id) { return id == 0 ? 0 : int(texelFetch(uInfo, ivec2(id, 1), 0).z + 0.5); }
  vec3 absOf(int id) { return id == 0 ? vec3(0.0) : texelFetch(uInfo, ivec2(id, 0), 0).rgb; }
  vec4 hatchOf(int id) { return texelFetch(uInfo, ivec2(id, 1), 0); }
  float hsh(float a, float b, float c) { return h01(ivec2(int(a), int(b)), int(c)); }

  // the hatching: lines in direction ang, about spPx apart on the screen, anchored in the map (as hatch-raster.js)
  float hatch(vec2 p, float ang, float spPx, float kb) {
    vec2 dir = vec2(cos(ang), sin(ang)), nrm = vec2(-dir.y, dir.x);
    float u = dot(p, dir), wv = dot(p, nrm);
    float t = log2(spPx / S), lev = floor(t), fade = t - lev, d = exp2(lev);
    float Lev = floor(log2(34.0 * uDpr / S)), L = exp2(Lev);
    float kc = floor(wv / d + 0.5), ink = 0.0;
    for (int n = -1; n <= 1; n++) {
      float k = kc + float(n);
      bool odd = mod(k, 2.0) != 0.0;
      if (odd && fade > 0.97) continue;
      float a = odd ? 1.0 - fade : 1.0;
      float kk = k, lv = lev;
      for (int r = 0; r < 24; r++) { if (kk == 0.0 || mod(kk, 2.0) != 0.0) break; kk *= 0.5; lv += 1.0; }
      float dl = exp2(lv);
      float key = kk * 7.0 + lv * 131.0 + kb * 977.0;
      float w = k * d + dl * 0.3 * (hsh(kk, lv, kb + 1.0) - 0.5);
      float stag = (mod(kk, 3.0) / 3.0 + 0.2 * hsh(kk, lv, kb + 11.0)) * L;
      float j = floor((u - stag) / L);
      for (int m = -1; m <= 0; m++) {
        float jj = j + float(m);
        float kj = key + jj * 7.0;
        if (hsh(kj, Lev, 5.0) < 0.06) continue;
        float s0 = stag + jj * L + L * 0.12 * hsh(kj, Lev, 6.0), s1 = stag + (jj + 1.0) * L - L * (0.05 + 0.2 * hsh(kj, Lev, 7.0));
        float mid = 0.5 * (s0 + s1), tt = clamp((u - s0) / (s1 - s0), 0.0, 1.0);
        float turn = (hsh(floor(kk / 5.0) * 131.0 + jj, Lev, 8.0) - 0.5) * 0.16;
        float bow = (s1 - s0) * (hsh(kj, Lev, 9.0) - 0.5) * 0.12 * 4.0 * tt * (1.0 - tt);
        float trem = (1.1 * vnoise(vec2(tt * 0.6, 3.3), int(kj) & 65535) + 0.35 * vnoise(vec2(tt * 6.0, 7.7), (int(kj) + 7) & 65535)) * uDpr / S;
        float perp = (wv - w - (u - mid) * tan(turn) - bow - trem) * S;
        float along = (u < s0 ? s0 - u : u > s1 ? u - s1 : 0.0) * S;
        float dist = length(vec2(along, perp));
        float width = 0.65 * uDpr * (0.8 + 0.4 * hsh(kj, Lev, 4.0));
        ink = max(ink, clamp(0.5 * width + 0.5 - dist, 0.0, 1.0) * a);
      }
    }
    return ink;
  }

  void main() {
    S = uView.x;
    vec2 frag = vec2(gl_FragCoord.x, uScreen.y - gl_FragCoord.y);
    vec2 p = (frag - uView.yz) / S;
    vec2 w = fineWarp(p);
    vec2 bq = frag + w * S + uM;
    float r1 = clamp(1.2 * S, 1.0 * uDpr, 2.5 * uDpr), r2 = clamp(3.0 * S, 1.5 * uDpr, 5.5 * uDpr);
    int id0 = idAt(bq, 0), k0 = keyOf(id0);
    vec4 res = vec4(0.0);
    float fibre = fbmW(p, 1.5 * uDpr, 8.0 * uDpr, 9, vec2(1.0, 0.3)) * (2.5 / 255.0);
    if (uStyle == 0) {
      // washes: the tone of the region, the colour run in from the neighbours, the darker rim
      vec3 A0 = absOf(id0), acc = vec3(0.0);
      float diff = 0.0, land = 0.0;
      bool inside = id0 > 0;
      for (int i = 0; i < 4 && inside; i++) { float an = float(i) * 1.5707963 + 0.3927; if (keyOf(idAt(bq + r2 * vec2(cos(an), sin(an)), 0)) != k0) inside = false; }
      if (inside) { land = 8.0; acc = 16.0 * A0; }
      else for (int i = 0; i < 8; i++) {
        float an = float(i) * 0.7853982;
        int a = idAt(bq + r1 * vec2(cos(an), sin(an)), 0), b = idAt(bq + r2 * vec2(cos(an + 0.3927), sin(an + 0.3927)), 0);
        diff += (keyOf(a) != k0 ? 0.6 : 0.0) + (keyOf(b) != k0 ? 0.4 : 0.0);
        land += a > 0 ? 1.0 : 0.0;
        acc += (a > 0 ? absOf(a) : A0) + (b > 0 ? absOf(b) : A0);
      }
      diff /= 8.0;
      vec3 A = mix(A0, acc / 16.0, 0.4);
      float cover = (id0 > 0 ? 0.5 : 0.0) + 0.5 * land / 8.0;
      float dark = min(0.7, diff * 1.4);
      dark += fbmA(p, 55.0, 0.58, 6) * 0.38;
      dark += fbmW(p, 10.0 * uDpr, 80.0 * uDpr, 8, vec2(1.0)) * 0.1;
      dark += fbmW(p, 2.0 * uDpr, 6.0 * uDpr, 7, vec2(1.0)) * 0.14;
      vec3 c = uPaper * exp(-A * max(0.2, 1.0 + dark)) + fibre;
      float al = clamp(cover * 1.15, 0.0, 1.0);
      res = vec4(c * al, al);
    } else if (uStyle == 1) {
      // glazes: three layers with sharp edges, each its own flow; pigment gathers at the edge of each layer
      vec3 A = vec3(0.0); float cover = 0.0;
      for (int L = 1; L <= 3; L++) {
        int id = idAt(bq, L), k = keyOf(id);
        float diff = 0.0, land = 0.0;
        for (int i = 0; i < 4; i++) {
          float an = float(i) * 1.5707963 + float(L) * 0.5;
          int a = idAt(bq + r1 * vec2(cos(an), sin(an)), L);
          diff += keyOf(a) != k ? 0.25 : 0.0; land += a > 0 ? 0.25 : 0.0;
        }
        float dens = 0.24 + 0.22 * smoothstep(-0.5, 0.6, fbmA(p, 90.0, 0.5, 30 + L));
        A += absOf(id) * dens * (1.0 + 0.7 * diff);
        cover = max(cover, (id > 0 ? 0.5 : 0.0) + 0.5 * land);
      }
      float dark = fbmA(p, 55.0, 0.58, 6) * 0.3 + fbmW(p, 10.0 * uDpr, 80.0 * uDpr, 8, vec2(1.0)) * 0.08 + fbmW(p, 2.0 * uDpr, 6.0 * uDpr, 7, vec2(1.0)) * 0.12;
      vec3 c = uPaper * exp(-A * max(0.2, 1.0 + dark)) + fibre;
      float al = clamp(cover * 1.15, 0.0, 1.0);
      res = vec4(c * al, al);
    } else if (id0 > 0) {
      // the hatching Ink: freehand lines in one sepia ink
      vec4 h = hatchOf(id0);
      float sp = (3.2 + 6.0 * (1.0 - h.y)) * uDpr;
      float a = hatch(p, h.x, sp, float(k0)) * 0.62;
      res = vec4(vec3(61.0, 47.0, 38.0) / 255.0 * a, a);
    }
    // the borders of the hatching (as hatch-raster.js): the areas 1.2 px in the ink, the subareas 0.6 px at 0.35; the
    // washes and glazes keep the outlines of the <svg>
    if (uStyle == 3 && uBorders > 0 && id0 > 0) {
      int a0 = areaOf(id0);
      float edge = 0.0, subEdge = 0.0;
      for (int i = 0; i < 8; i++) {
        float an = float(i) * 0.7853982;
        vec2 dv = vec2(cos(an), sin(an));
        int n1 = idAt(bq + 0.6 * uDpr * dv, 0), n2 = idAt(bq + 1.2 * uDpr * dv, 0);
        if (areaOf(n1) != a0) edge = 1.0;
        else if (areaOf(n2) != a0) edge = max(edge, 0.5);
        else if (uBorders == 2 && hatchOf(id0).w > 0.5 && i < 4 && keyOf(n1) != k0) subEdge = 1.0;
      }
      vec3 inkC = vec3(61.0, 47.0, 38.0) / 255.0;
      float ba = edge > 0.0 ? edge : subEdge * 0.35;
      res = vec4(inkC * ba, ba) + res * (1.0 - ba);
    }
    if (res.a < 0.004) discard;
    outColor = res;
  }`;

  window.SURFACE_GL_SHADERS = { VS_FILL, FS_FILL, VS_FULL, FS_CLOSE, FS_PAINT, FS_LAND, AMAX };
})();
