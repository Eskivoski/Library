(function(root){
const R=3440.065, lat0=28.2*Math.PI/180, lon0=(-177-23/60)*Math.PI/180, a={x:137.5,y:100};
function forward(lat,lon){let p=lat*Math.PI/180,l=lon*Math.PI/180,dl=((l-lon0+3*Math.PI)%(2*Math.PI))-Math.PI,c=Math.acos(Math.max(-1,Math.min(1,Math.sin(lat0)*Math.sin(p)+Math.cos(lat0)*Math.cos(p)*Math.cos(dl)))),k=c<1e-10?1:c/Math.sin(c);return {x:a.x+R*k*Math.cos(p)*Math.sin(dl),y:a.y-R*k*(Math.cos(lat0)*Math.sin(p)-Math.sin(lat0)*Math.cos(p)*Math.cos(dl))};}
function inverse(x,y){let e=(x-a.x)/R,n=(a.y-y)/R,c=Math.hypot(e,n);if(c<1e-12)return {lat:lat0*180/Math.PI,lon:lon0*180/Math.PI};let p=Math.asin(Math.cos(c)*Math.sin(lat0)+n*Math.sin(c)*Math.cos(lat0)/c),l=lon0+Math.atan2(e*Math.sin(c),c*Math.cos(lat0)*Math.cos(c)-n*Math.sin(lat0)*Math.sin(c));return {lat:p*180/Math.PI,lon:((l*180/Math.PI+540)%360)-180};}
root.Geo={forward,inverse,R,anchor:a}; if(typeof module!=='undefined')module.exports=root.Geo;
})(globalThis);
