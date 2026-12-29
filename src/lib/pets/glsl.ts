// The shaders of the furry animals. Fur is the same body drawn again and again, each time a little larger and with
// more holes in it. The face is painted on in the shader, so its lines are sharp at any size and can take any expression.

export const FUR_V = `#version 300 es
precision highp float;
layout(location=0) in vec3 place;
layout(location=1) in vec4 normal;
layout(location=2) in vec4 marks;
layout(location=3) in vec4 way;
layout(location=4) in uvec4 bone;
layout(location=5) in vec4 share;
uniform highp sampler2D bones;
uniform vec4 frame;   // middle of the picture, and half of it upside down: 1/half
uniform vec4 fur;     // layers, length, distance of the eye, wind
uniform vec4 balls[4];
uniform vec4 floorAt; // the ground: a direction and how far
out vec3 vRest, vN, vP, vWay, vDown;
out vec4 vMarks;
out vec3 vMore;       // how high in the fur, how open to the sky, is it the head
mat4x3 joint(uint i) {
  int y = int(i);
  vec4 a = texelFetch(bones, ivec2(0, y), 0), b = texelFetch(bones, ivec2(1, y), 0), c = texelFetch(bones, ivec2(2, y), 0);
  return mat4x3(a.x, b.x, c.x, a.y, b.y, c.y, a.z, b.z, c.z, a.w, b.w, c.w);
}
void main() {
  mat4x3 m = joint(bone.x) * share.x;
  if (share.y > 0.) m += joint(bone.y) * share.y;
  if (share.z > 0.) m += joint(bone.z) * share.z;
  // the tips come first: what they hide need not be painted
  int left = int(fur.x) - 1 - gl_InstanceID;
  float h = left > 0 ? float(left) / (fur.x - 1.) : 0.;
  vec3 p = m * vec4(place, 1.);
  vec3 n = normalize(mat3(m) * normal.xyz);
  vec3 w = mat3(m) * way.xyz;
  w = normalize(w - n * dot(w, n) + 1e-4);
  float length_ = marks.w * ${'0.12'} * fur.y;
  // stiff at the root, laid over towards the tip
  p += (n * h * (1. - .28 * h) + w * h * h * .62 + vec3(0., -.12, 0.) * h * h) * length_;
  // which piece it is: 1 the head, 2 an arm, 3 a leg, 0 the rest
  float piece = bone.x >= 2u && bone.x <= 4u ? 1. : bone.x >= 5u && bone.x <= 10u ? 2. : bone.x >= 11u && bone.x <= 16u ? 3. : 0.;
  vRest = place;
  vN = n;
  vP = p;
  vWay = w;
  vDown = way.xyz - normal.xyz * dot(way.xyz, normal.xyz) + 1e-4;
  vMarks = vec4(marks.xyz, length_);
  // the big round parts keep the light off each other
  float open = 1.;
  for (int i = 0; i < 4; i++) {
    vec3 d = balls[i].xyz - p;
    float l = length(d), r = balls[i].w;
    if (l > r * 1.02) open *= 1. - clamp(dot(n, d / l) * .6 + .4, 0., 1.) * r * r / (l * l) * .55;
  }
  float ground = max(0., dot(p, floorAt.xyz) - floorAt.w);
  open *= mix(1., .6 + .4 * smoothstep(0., .5, ground), clamp(-dot(n, floorAt.xyz) * .5 + .5, 0., 1.));
  vMore = vec3(h, clamp(way.w * 1.15, 0., 1.) * open, piece);
  float far = 1. - p.z / fur.z;
  gl_Position = vec4((p.xy - frame.xy) * frame.zw, -p.z * .12 * far, far);
}`;

export const FUR_F = `#version 300 es
precision highp float;
precision highp sampler3D;
in vec3 vRest, vN, vP, vWay, vDown;
in vec4 vMarks;
in vec3 vMore;
uniform sampler3D hair;
uniform vec4 fur;
uniform vec3 coat, stripe, light, bare, nose, line;
uniform vec4 lids;  // open left, open right, arch, dizzy
uniform vec4 look;  // gaze, pupil, time
uniform vec4 lips;  // open, round, smile, tears
uniform vec2 brows; // cross, high
uniform vec3 sun;
uniform vec2 grain; // hairs to a unit, and how much of them is seen from here
out vec4 color;

float wide = 0.; // one pixel, on the face
float ink(float d) { return smoothstep(wide, -wide, d); }
float seg(vec2 p, vec2 a, vec2 b) { vec2 d = b - a; return length(p - a - clamp(dot(p - a, d) / dot(d, d), 0., 1.) * d); }
vec4 over(vec4 a, vec3 c, float k) { return vec4(mix(a.rgb, c, k), max(a.a, k)); }

/** One eye. p is from its middle, in halves of it. */
vec4 eye(vec2 p, float side, float open, vec4 face) {
  float round_ = length(p);
  float px = wide / .165;
  // the lids meet a little under the middle
  float gate = smoothstep(.12, .5, open);
  float lid = mix(-.35, 1.25, open) - .38 * p.x * p.x * (1. - open) - brows.x * (.22 + .55 * p.x * -side) * step(.2, open) - max(0., -brows.x) * (.1 + .3 * p.x * side);
  float inside = smoothstep(px, -px, round_ - 1.) * smoothstep(-px, px, lid - p.y) * gate;
  if (inside > 0.) {
    vec2 g = p - vec2(look.x * .13, -look.y * .11);
    float r = length(g * vec2(1.03, .97)), sz = look.z;
    float iris = .86;
    vec3 c = vec3(.055, .03, .032);
    // brown, lit from below, with fine rays
    float ray = texture(hair, vec3(atan(g.y, g.x) * .55, r * .06, .3)).r;
    vec3 brown = mix(vec3(.20, .085, .04), vec3(.70, .36, .15), smoothstep(.35, -.85, g.y)) * (.86 + .3 * ray);
    c = mix(c, brown, smoothstep(iris + px, iris - .05 - px, r));
    c = mix(c, vec3(.035, .018, .022), smoothstep(.62 * sz + .05 + px, .62 * sz - .04 - px, length((g - vec2(0., .05)) * vec2(1.06, 1.))));
    // the white shows as a crescent, low on the outside
    float moon = smoothstep(px, -px, round_ - .93) * smoothstep(-px, px + .02, r - .885) * smoothstep(-.1, .35, dot(normalize(p + 1e-4), vec2(side * .75, -.66)));
    c = mix(c, vec3(.97, .93, .90), moon);
    // a dark rim, heavier above
    c = mix(c, vec3(.075, .035, .035), smoothstep(-px, px, round_ - (.94 - .06 * smoothstep(-.2, 1., p.y))));
    c *= mix(1., .72, smoothstep(.35, 1., p.y) * smoothstep(.9, .6, round_));
    if (lids.w > .01) {
      float a = atan(p.y, p.x), t = fract(round_ * 2.4 - a / 6.2832 + look.w * 1.6);
      c = mix(c, mix(vec3(.98), vec3(.12, .06, .06), smoothstep(.0, .12, t) * smoothstep(.55, .43, t)), lids.w * smoothstep(px, -px, round_ - .9));
    }
    // light on it: a bright spot, a soft one, and a sheen underneath
    vec2 q = p - vec2(look.x, -look.y) * .035;
    c += vec3(.36, .20, .12) * smoothstep(.55, .0, length((q - vec2(0., -.62)) * vec2(.8, 1.5))) * .5;
    float shine = 1. - lids.w * .85;
    c = mix(c, vec3(1.), shine * smoothstep(px, -px, length((q - vec2(-.30, .37)) * vec2(1.12, .94)) - .185));
    c = mix(c, vec3(.93, .93, .97), shine * .78 * smoothstep(px + .05, -px, length((q - vec2(.34, .36)) * vec2(1.15, .95)) - .11));
    c = mix(c, vec3(1.), shine * .55 * smoothstep(px + .04, -px, length(q - vec2(.27, -.50)) - .06));
    // tears stand along the lower lid
    c = mix(c, vec3(.62, .84, 1.), lips.w * smoothstep(-.5, -.75, p.y + .05 * sin(p.x * 9. + look.w * 3.)) * .85);
    face = over(face, c, inside);
    face.a = max(face.a, inside);
  }
  // the edge of the upper lid, and shut eyes: a happy arch or a sleeping curve
  float half_ = open < .5 ? 1. : 0.;
  float shape = lids.z > 0. ? .40 * (1. - p.x * p.x) - .16 : -.30 * (1. - p.x * p.x) - .02;
  float slope = lids.z > 0. ? -.8 * p.x : .6 * p.x;
  float d = abs(p.y - mix(shape, lid, smoothstep(.1, .4, open))) / sqrt(1. + slope * slope) - .078 * sqrt(max(0., 1.02 - p.x * p.x));
  float edge = smoothstep(px, -px, d) * step(abs(p.x), 1.02) * mix(1., step(round_, 1.03), gate) * smoothstep(1.1, .8, open);
  face = over(face, line, edge);
  return face;
}
/** The pink under a paw: a pad of three lobes and a bean on each toe. p is from the middle of the paw, in halves of it. */
float pads(vec2 p) {
  float a = abs(p.x);
  float d = min(length(vec2(a / .30, (p.y - .02) / .27)), length(vec2(a - .22, p.y + .17) / vec2(.25, .22)));
  d = min(d, length((vec2(a, p.y) - vec2(.64, .40)) / vec2(.155, .165)));
  return min(d, length((vec2(a, p.y) - vec2(.235, .63)) / vec2(.16, .175)));
}
/** Everything painted on the head: colour, and how much there is of it. p is seen from the front. */
vec4 paint(vec2 p) {
  vec4 f = vec4(0.);
  for (float s = -1.; s < 2.; s += 2.) {
    vec2 e = (p - vec2(s * .32, -.085)) / vec2(.162, .182);
    if (abs(e.x) < 1.3 && abs(e.y) < 1.5) f = eye(e, s, s < 0. ? lids.x : lids.y, f);
    if (lips.w > .01) {
      // a tear rolls down
      float t = fract(look.w * .45 + s * .2);
      vec2 q = p - vec2(s * .37, -.27 - .2 * t);
      f = over(f, vec3(.60, .83, 1.) + .3 * smoothstep(.02, .0, length(q - vec2(-.008, .006))), lips.w * smoothstep(1., .85, t) * ink(length(q * vec2(1., q.y > 0. ? .55 : 1.)) - .026));
    }
  }
  // mouth: a line under the nose, two curves, and what is inside
  float open = lips.x, o = lips.y, up = lips.z, ax = abs(p.x);
  float top = -.302;
  float w = mix(.158, .10, max(o, step(up, .2) * .4));
  float u = ax / w;
  float curve = top - up * .052 * sin(3.14159 * min(1., pow(u * .84, .9))) + .036 * up * u * u * u + (1. - up) * .5 * .02 * (1. - u);
  if (up < 0.) curve = top - .012 + up * .055 * u * u;
  float jaw = open * mix(.185, .17, o);
  float wideOpen = mix(.122, .085, o) * smoothstep(0., .25, open);
  float gapTop = mix(top - .046 * sin(3.14159 * min(1., pow(ax / .158 * .84, .9))), top + .01 - .1 * ax, o);
  float mid = gapTop - jaw * .5;
  vec2 q = vec2(p.x / max(wideOpen, .001), (p.y - top + .012) / max(jaw, .001));
  float shell = o > .5 ? length(vec2(q.x, q.y * 2. + 1.)) - 1. : max(abs(q.x) - sqrt(max(0., 1. - pow(clamp(-q.y, 0., 1.), 2.2))), -q.y - 1.);
  float into = open > .02 ? smoothstep(wide / .1, -wide / .1, shell) * (o > .5 ? 1. : ink(p.y - gapTop)) : 0.;
  if (into > 0.) {
    vec3 c = mix(vec3(.40, .07, .09), vec3(.62, .13, .14), smoothstep(-.2, -1., q.y));
    vec2 k = vec2(q.x / .74, (q.y + 1.02) / .60);
    float tongue = smoothstep(.06, -.06, length(k) - 1.);
    vec3 pink = mix(vec3(.93, .36, .42), vec3(1., .56, .58), smoothstep(.9, .1, length(k - vec2(-.15, .25))));
    pink *= 1. - .18 * smoothstep(.14, .0, abs(q.x)) * smoothstep(-.35, -.7, q.y);
    c = mix(c, pink, tongue);
    f = over(f, c, into);
    f = over(f, line, into * smoothstep(-.13, -.04, shell) * .85);
  }
  float d = abs(p.y - curve) / 1.15 - .0082 * (1. - .55 * pow(min(u, 1.), 4.));
  float lines = ink(max(d, ax - w)) * (1. - o * smoothstep(.1, .3, open));
  lines = max(lines, ink(seg(p, vec2(0., -.24), vec2(0., top)) - .0075));
  return over(f, line, lines);
}
void main() {
  float h = vMore.x;
  vec3 n = normalize(vN);
  // each hair belongs to a spot on the skin; stretched along the way it lies, it looks combed
  vec3 lay = normalize(vDown);
  vec3 q = vRest - lay * dot(vRest, lay) * .84;
  if (vMore.z > .5 && vMore.z < 1.5) {
    // on the head it all lies away from the nose
    vec3 d = vRest - vec3(0., -.22, .75);
    float l = length(d);
    q = d / l * 1.75 + l * .17 * vec3(.62, .5, .6);
  }
  float strand = texture(hair, q * grain.x).r;
  float lock_ = texture(hair, q * grain.x * .42 + .37).r;
  float hairy = smoothstep(.0, .012, vMarks.w);
  float tall = clamp((strand * .72 + lock_ * .46 - .17) * 1.45, 0., 1.);
  float keep = h <= 0. ? 1. : smoothstep(-.16, .16, mix(.62, tall, grain.y) - h * .93) * hairy;

  // markings have torn edges, because every hair has one colour
  float tear = (strand - .5) * .62 * grain.y + (lock_ - .5) * .22;
  float dark = smoothstep(.20, .58, vMarks.x + tear * smoothstep(0., .2, vMarks.x));
  float pale = smoothstep(.28, .66, vMarks.y + tear * smoothstep(0., .15, vMarks.y));
  float skin = smoothstep(.35, .65, vMarks.z), rim = 0., toes = 0.; // toes: three soft lines between them
  if (vMore.z > 1.5) {
    vec3 r = vMore.z < 2.5 ? (vRest - vec3(0., -.46, .01)) / vec3(.13, 1., .15) : (vRest - vec3(0., -.40, .055)) / vec3(.122, 1., .165);
    float d = pads(r.xz), e = fwidth(d) + .02;
    skin = smoothstep(1. + e, 1. - e, d) * smoothstep(-.064, -.074, r.y);
    toes = min(abs(r.x), abs(abs(r.x) - .47)) * .13;
    toes = smoothstep(.0075, .001, toes) * smoothstep(.55, .85, r.z) * smoothstep(.04, .0, r.y) * smoothstep(-.08, -.05, r.y);
    rim = smoothstep(1.35, 1., d) * smoothstep(-.058, -.07, r.y);
    if (h > 0.) keep *= 1. - smoothstep(.2, .5, skin);
  }
  vec3 c = mix(coat, stripe, dark);
  c = mix(c, light, pale);
  c *= 1. + ((strand - .5) * .15 * grain.y + (lock_ - .5) * .05) * (1. - .55 * pale);
  c = mix(c, c * vec3(.93, .80, .74), rim);
  c = mix(c, c * vec3(.84, .70, .61), toes * pale * .85);
  float gloss = 0.;
  c = mix(c, bare, skin);
  if (h > 0. && keep < .02) discard;
  vec4 face = vec4(0.);
  if (vMore.z > .5 && vMore.z < 1.5) {
    vec3 r = vRest;
    float isNose = skin * step(.5, r.z) * step(abs(r.x), .13);
    c = mix(c, nose * mix(.72, 1.12, smoothstep(-.26, -.19, r.y)), isNose);
    gloss = max(gloss, isNose);
    if (r.z > .12 && r.y < .42 && isNose < .5) {
      wide = max(length(vec2(dFdx(r.x), dFdy(r.x))), length(vec2(dFdx(r.y), dFdy(r.y)))) * .75 + 1e-5;
      face = paint(r.xy);
      // brows: short, soft and brown
      vec2 b = vec2(abs(r.x) - .295, r.y - .185 - brows.y * .035 + max(brows.x, 0.) * .035);
      float sl = -.12 + .75 * brows.x;
      b.y -= b.x * sl - .9 * b.x * b.x * (1. - abs(brows.x)) * -1.;
      float brow = smoothstep(.014, -.010, max(abs(b.y) - .019 * (1. - pow(min(1., abs(b.x) / .07), 2.)), abs(b.x) - .07));
      c = mix(c, stripe * .62, brow * .9);
      // warm cheeks
      c = mix(c, vec3(1., .50, .40), .30 * exp(-pow(length((vec2(abs(r.x), r.y) - vec2(.47, -.30)) / vec2(.115, .07)), 2.)));
    }
  } else gloss = skin * .6;
  if (h > 0.) {
    keep *= 1. - smoothstep(.25, .6, face.a);
    if (keep < .04) discard;
  }

  // an ear lets some light through
  float thin = skin * step(.5, vMore.z) * step(vMore.z, 1.5) * step(vRest.z, .45);
  // light: a big soft one from above, colour in the shade, a bright edge
  float ao = mix(vMore.y, 1., thin * .75);
  vec3 bent = normalize(n + vWay * .25 * h + (strand - .5) * mix(.45, .18, pale) * grain.y * normalize(vWay + 1e-4) * hairy);
  float lit = smoothstep(-.80, .85, dot(bent, sun));
  float deep = mix(1., mix(.86, 1.02, smoothstep(0., .8, h)), hairy * grain.y * .9) * mix(.66, 1., ao);
  // shadows are warm on a warm coat, and plain on a grey one
  float warm = min(1., (1. - min(coat.r, min(coat.g, coat.b)) / max(.01, max(coat.r, max(coat.g, coat.b)))) * 1.5);
  vec3 shade = pow(c, mix(vec3(1.25), vec3(1.05, 1.42, 1.62), warm)) * mix(vec3(.91), vec3(.97, .89, .88), warm);
  vec3 lightOn = c * 1.01 + vec3(.012, .008, .004);
  vec3 o = mix(shade, lightOn, lit * mix(.7, 1., ao)) * deep;
  float edge = pow(1. - clamp(n.z, 0., 1.), 2.6);
  o += vec3(.13, .075, .04) * edge * hairy * (.35 + .65 * lit) * ao * mix(1., .5, pale);

  // hair shines across its length
  vec3 hv = normalize(sun + vec3(0., 0., 1.));
  float along_ = dot(normalize(vWay + n * .4), hv);
  o += vec3(1., .86, .66) * pow(max(0., 1. - along_ * along_), 14.) * .03 * lit * hairy * (.4 + strand) * (1. - pale);
  o += vec3(1., .95, .95) * gloss * (pow(max(0., dot(n, hv)), 46.) * .75 + .10 * smoothstep(.4, 1., n.y));
  if (face.a > 0. && h <= 0.) o = mix(o, face.rgb * mix(.80, 1.02, lit), face.a);
  // a says how many of the samples in this pixel it takes; each of them is then filled, see SOLID
  color = vec4(clamp(o, 0., 1.), keep > 0. && h > 0. ? keep : 1.);
}`;

/** Doubles whatever is there, over the whole picture. */
export const SOLID_V = `#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0., 1.); }`;
export const SOLID_F = `#version 300 es
precision highp float;
out vec4 color;
void main() { color = vec4(0., 0., 0., 1.); }`;

export const LINE_V = `#version 300 es
precision highp float;
layout(location=0) in vec4 place; // and which side of the line
layout(location=1) in vec4 next;  // the way it goes, and how far along
uniform highp sampler2D bones;
uniform vec4 frame, size;         // size: width and height in pixels, thickness, distance of the eye
uniform float sway;
out float vAlong, vSide;
vec4 put(vec3 p) { float far = 1. - p.z / size.w; return vec4((p.xy - frame.xy) * frame.zw, -p.z * .12 * far, far); }
void main() {
  vec4 a = texelFetch(bones, ivec2(0, 2), 0), b = texelFetch(bones, ivec2(1, 2), 0), c = texelFetch(bones, ivec2(2, 2), 0);
  mat4x3 m = mat4x3(a.x, b.x, c.x, a.y, b.y, c.y, a.z, b.z, c.z, a.w, b.w, c.w);
  vec3 r = place.xyz + vec3(0., sway * next.w * next.w, 0.);
  vec4 p = put(m * vec4(r, 1.)), q = put(m * vec4(r + next.xyz * .02, 1.));
  vec2 d = (q.xy / q.w - p.xy / p.w) * size.xy;
  d = length(d) > 1e-4 ? normalize(d) : vec2(1., 0.);
  float w = max(size.z * (1. - .75 * next.w), .9);
  p.xy += vec2(-d.y, d.x) * place.w * w / size.xy * 2. * p.w;
  gl_Position = p;
  vAlong = next.w;
  vSide = place.w;
}`;
export const LINE_F = `#version 300 es
precision highp float;
in float vAlong, vSide;
uniform vec3 line;
out vec4 color;
void main() {
  float a = smoothstep(1., .35, abs(vSide)) * mix(.92, .55, vAlong) * smoothstep(0., .04, vAlong);
  color = vec4(line * a, a);
}`;
