export const FORM_VERTEX_SHADER = `#version 300 es
precision highp float;
uniform float uW[6]; uniform float uT, uPulse, uAmt; uniform vec2 uRot; uniform vec3 uDir; uniform vec4 uPlace;
in vec3 d; out vec3 vP, vN;
float lobe(vec3 q, float a, float z, float p){ vec3 c = normalize(vec3(cos(a), sin(a), z)); return pow(max(dot(q, c), 0.), p); }
float form(int i, vec3 q){
  float a = atan(q.x, q.y), rho = length(q.xy);
  if(i==0){ float k = rho*rho, c = cos(3.*a + .1*sin(uT*.5)), o = pow(sqrt(c*c+.012), .62); return .74 + .42*o*k*k*smoothstep(1.,.3,abs(q.z)) + .16*(1.-k) - .12*exp(-k*14.); }
  if(i==1) return .93 + .06*cos(15.*q.y - uT*1.2)*smoothstep(.45,.95,rho);
  if(i==2){ vec3 b = abs(q); return .8*pow(pow(b.x,9.) + pow(b.y,9.) + pow(b.z,9.), -1./9.); }
  if(i==3){ float y = max(-q.y, 0.); return .92 + .05*sin(uT*.9)*q.x*q.x + .16*y*y*y + .13*smoothstep(.982, .997, y); }
  if(i==4){
    float w = uT*1.1, k = .68 + .014*sin(5.*q.x+w)*sin(4.*q.y-w);
    k += .50*lobe(q,.18,.1,30.) + .22*lobe(q,.72,.25,46.) + .44*lobe(q,1.26+.04*sin(w),.1,26.) + .30*lobe(q,1.92,.1,50.) + .52*lobe(q,2.62,.05,34.);
    return k + .24*lobe(q,3.2,.2,44.) + .46*lobe(q,3.84+.05*cos(w),.05,24.) + .30*lobe(q,4.52,.1,48.) + .50*lobe(q,5.12,.1,32.) + .26*lobe(q,5.74,.2,44.);
  }
  float s = 0.;
  for(int j=0;j<12;j++){ float f = float(j); s = max(s, (.42 + .13*sin(f*2.4))*lobe(q, f*.5236+.1, 0., 90.)); }
  for(int j=0;j<8;j++){ float f = float(j); s = max(s, .24*lobe(q, f*.7854+.4, .85, 90.)); }
  return .7 + s*(1. + .55*uPulse);
}
float radius(vec3 q){
  float r = 0.;
  for(int i=0;i<6;i++) if(abs(uW[i])>.002) r += uW[i]*form(i, q);
  return r + uAmt*.16*exp(-6.*(1.-dot(q, uDir))) ;
}
void main(){
  vec3 u = normalize(abs(d.y)>.95 ? cross(d, vec3(1,0,0)) : cross(d, vec3(0,1,0))), v = cross(d, u);
  float e = .012;
  vec3 a = normalize(d+e*u), b = normalize(d+e*v);
  vec3 p = d*radius(d), n = normalize(cross(a*radius(a)-p, b*radius(b)-p));
  if(dot(n,d)<0.) n = -n;
  float cx=cos(uRot.x), sx=sin(uRot.x), cy=cos(uRot.y), sy=sin(uRot.y);
  mat3 m = mat3(cy,0.,-sy, 0.,1.,0., sy,0.,cy)*mat3(1.,0.,0., 0.,cx,sx, 0.,-sx,cx);
  vP = m*p; vN = m*n;
  gl_Position = vec4(uPlace.xy + vP.xy*uPlace.zw*(1.+.1*vP.z), -vP.z*.25, 1.);
}`;

export const FORM_FRAGMENT_SHADER = `#version 300 es
precision highp float;
uniform float uW[6]; uniform sampler2D uTex[6]; uniform vec3 uFocus[6]; uniform float uAspect[6]; uniform vec3 uRim; uniform float uFacet;
in vec3 vP, vN; out vec4 o;
vec2 fit(int i, vec2 p){ vec3 f = uFocus[i]; return vec2(f.x + p.x*.5*f.z/uAspect[i], f.y - p.y*.5*f.z); }
vec3 pick(vec2 p){
  vec3 c = vec3(0.); float s = 0.;
  float w0=max(uW[0],0.), w1=max(uW[1],0.), w2=max(uW[2],0.), w3=max(uW[3],0.), w4=max(uW[4],0.), w5=max(uW[5],0.);
  if(w0>.01){ c+=w0*texture(uTex[0],fit(0,p)).rgb; s+=w0; } if(w1>.01){ c+=w1*texture(uTex[1],fit(1,p)).rgb; s+=w1; }
  if(w2>.01){ c+=w2*texture(uTex[2],fit(2,p)).rgb; s+=w2; } if(w3>.01){ c+=w3*texture(uTex[3],fit(3,p)).rgb; s+=w3; }
  if(w4>.01){ c+=w4*texture(uTex[4],fit(4,p)).rgb; s+=w4; } if(w5>.01){ c+=w5*texture(uTex[5],fit(5,p)).rgb; s+=w5; }
  return c/max(s,.001);
}
void main(){
  vec3 face = normalize(cross(dFdx(vP), dFdy(vP))); if(face.z<0.) face=-face;
  vec3 n = normalize(mix(normalize(vN), face, uFacet)); if(n.z<0.) n.z=-n.z*.2;
  float e = 1.-clamp(n.z,0.,1.);
  vec2 bend = n.xy*pow(e,1.7)*.62; vec2 p = vP.xy*.96;
  vec3 c = vec3(pick(p-bend*.92).r, pick(p-bend).g, pick(p-bend*1.08).b);
  vec3 r = reflect(vec3(0.,0.,-1.), n);
  float key = pow(max(dot(r, normalize(vec3(-.55,.72,.5))),0.), 48.);
  float soft = smoothstep(.62,.7,r.y)*smoothstep(.98,.86,r.y)*smoothstep(-.75,-.1,-abs(r.x));
  float low = smoothstep(.5,.95,-r.y)*.18;
  c *= 1.-.38*smoothstep(.35,1.,e);
  c += uRim*pow(e,3.)*.55 + vec3(1.)*(key*.75 + soft*.16) + uRim*low;
  o = vec4(c, 1.);
}`;

export const DOT_VERTEX_SHADER = `#version 300 es
precision highp float;
uniform float uW[6]; uniform float uT, uPulse, uPx; uniform vec4 uPlace; in vec4 s; out float vA; out float vK;
vec3 at(int i, float t){
  float a = s.x*6.2832, r = 1.12 + s.y*.55, z = s.z*2.-1.;
  if(i==0) return vec3(cos(a)*r + .12*sin(t*.4+a), mod(s.w*3.6 - t*.09*(1.+s.y), 3.6)-1.8, z);
  if(i==1) return vec3((s.x*2.-1.)*1.7, .16*sin(s.x*14. - t*1.6) + (floor(s.y*5.)-2.)*.42, -.9);
  if(i==2) return vec3((floor(s.x*9.)-4.)*.4, (floor(s.w*7.)-3.)*.4, -1.);
  if(i==3) return vec3(cos(a)*r, mod(s.w*3.6 + t*.24*(1.+s.y), 3.6)-1.8, z);
  if(i==4){ float q = fract(s.w + t*.16); return vec3(cos(a),sin(a),z*.6)*(.8+q*1.05) - vec3(0.,q*q*.5,0.); }
  return vec3(mod(s.x*4. + t*(.5+s.y)*(1.), 4.)-2., (floor(s.w*13.)-6.)*.24, -1.);
}
void main(){
  vec3 p = vec3(0.); for(int i=0;i<6;i++) if(abs(uW[i])>.002) p += uW[i]*at(i,uT);
  float big = .5 + s.z*s.z*1.6;
  vK = clamp(uW[2]+uW[5],0.,1.); vA = smoothstep(1.85,1.45,max(abs(p.x),abs(p.y)));
  gl_Position = vec4(uPlace.xy + p.xy*uPlace.zw, -p.z*.3, 1.);
  gl_PointSize = uPx*(.018*big*(1.-uW[2]*.55) + .012*max(uW[5],0.)*uPulse);
}`;

export const DOT_FRAGMENT_SHADER = `#version 300 es
precision highp float; uniform vec3 uDot; in float vA, vK; out vec4 o;
void main(){ vec2 q = gl_PointCoord*2.-1.; float r = mix(length(q), max(abs(q.x),abs(q.y)), vK); float a = smoothstep(1.,.88,r)*vA; if(a<.01) discard; o = vec4(uDot*a, a); }`;
