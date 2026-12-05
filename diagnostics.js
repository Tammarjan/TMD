(function(root){'use strict';const R=6371000,rad=Math.PI/180;
function diagnose(a,lat,step){
 if(a.length!==5||a.some(w=>!Number.isFinite(w.u)||!Number.isFinite(w.v)))return null;
 const [c,w,e,s,n]=a,h=step*rad,p=lat*rad,factor=1e5/(2*R*h*Math.cos(p));
 const total=((e.u-w.u)+(n.v*Math.cos(p+h)-s.v*Math.cos(p-h)))*factor;
 const speed=x=>Math.hypot(x.u,x.v);if([w,e,s,n].some(x=>speed(x)<1e-8))return {total,speed:NaN,direction:NaN};
 const split=(a,b,key,ma,mb)=>{let sa=speed(a),sb=speed(b),da=a[key]/sa*ma,db=b[key]/sb*mb;return [(sa-sb)*(da+db)/2,(sa+sb)*(da-db)/2]};
 const x=split(e,w,'u',1,1),y=split(n,s,'v',Math.cos(p+h),Math.cos(p-h));return {total,speed:(x[0]+y[0])*factor,direction:(x[1]+y[1])*factor};
}const api={diagnose};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.TMDPhysics=api;})(globalThis);