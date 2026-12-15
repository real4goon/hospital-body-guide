// A small, smooth presentation-only adjustment to the male skin mesh.
// Internal organ geometry and source GLB files are unchanged.
const smooth=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
export function maleSurfacePoint({x,y,z}){
 const w=(1-smooth(.018,.045,Math.abs(x)))*smooth(.70,.745,y)*(1-smooth(.84,.875,y))*smooth(.025,.06,z);
 const scale=1-.22*w;
 return{x:x*scale,y:.865+(y-.865)*scale,z:.075+(z-.075)*scale};
}
