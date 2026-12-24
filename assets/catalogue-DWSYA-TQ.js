function e(e,t){return e==null||t==null?NaN:e<t?-1:e>t?1:e>=t?0:NaN}function t(e,t){return e==null||t==null?NaN:t<e?-1:t>e?1:t>=e?0:NaN}function n(n){let i,a,o;n.length===2?(i=n===e||n===t?n:r,a=n,o=n):(i=e,a=(t,r)=>e(n(t),r),o=(e,t)=>n(e)-t);function s(e,t,n=0,r=e.length){if(n<r){if(i(t,t)!==0)return r;do{let i=n+r>>>1;a(e[i],t)<0?n=i+1:r=i}while(n<r)}return n}function c(e,t,n=0,r=e.length){if(n<r){if(i(t,t)!==0)return r;do{let i=n+r>>>1;a(e[i],t)<=0?n=i+1:r=i}while(n<r)}return n}function l(e,t,n=0,r=e.length){let i=s(e,t,n,r-1);return i>n&&o(e[i-1],t)>-o(e[i],t)?i-1:i}return{left:s,center:l,right:c}}function r(){return 0}function i(e){return e===null?NaN:+e}var a=n(e);a.right,a.left,n(i).center;var o=class{constructor(){this._partials=new Float64Array(32),this._n=0}add(e){let t=this._partials,n=0;for(let r=0;r<this._n&&r<32;r++){let i=t[r],a=e+i,o=Math.abs(e)<Math.abs(i)?e-(a-i):i-(a-e);o&&(t[n++]=o),e=a}return t[n]=e,this._n=n+1,this}valueOf(){let e=this._partials,t=this._n,n,r,i,a=0;if(t>0){for(a=e[--t];t>0&&(n=a,r=e[--t],a=n+r,i=r-(a-n),!i););t>0&&(i<0&&e[t-1]<0||i>0&&e[t-1]>0)&&(r=i*2,n=a+r,r==n-a&&(a=n))}return a}};Array.prototype.slice;function*s(e){for(let t of e)yield*t}function c(e){return Array.from(s(e))}var l=1e-6,u=1e-12,d=Math.PI,f=d/2,p=d/4,m=d*2,h=180/d,g=d/180,_=Math.abs,v=Math.atan,y=Math.atan2,b=Math.cos,x=Math.exp,S=Math.hypot,C=Math.log,w=Math.sin,T=Math.sign||function(e){return e>0?1:e<0?-1:0},E=Math.sqrt,D=Math.tan;function O(e){return e>1?0:e<-1?d:Math.acos(e)}function k(e){return e>1?f:e<-1?-f:Math.asin(e)}function A(e){return(e=w(e/2))*e}function j(){}function M(e,t){e&&P.hasOwnProperty(e.type)&&P[e.type](e,t)}var N={Feature:function(e,t){M(e.geometry,t)},FeatureCollection:function(e,t){for(var n=e.features,r=-1,i=n.length;++r<i;)M(n[r].geometry,t)}},P={Sphere:function(e,t){t.sphere()},Point:function(e,t){e=e.coordinates,t.point(e[0],e[1],e[2])},MultiPoint:function(e,t){for(var n=e.coordinates,r=-1,i=n.length;++r<i;)e=n[r],t.point(e[0],e[1],e[2])},LineString:function(e,t){F(e.coordinates,t,0)},MultiLineString:function(e,t){for(var n=e.coordinates,r=-1,i=n.length;++r<i;)F(n[r],t,0)},Polygon:function(e,t){I(e.coordinates,t)},MultiPolygon:function(e,t){for(var n=e.coordinates,r=-1,i=n.length;++r<i;)I(n[r],t)},GeometryCollection:function(e,t){for(var n=e.geometries,r=-1,i=n.length;++r<i;)M(n[r],t)}};function F(e,t,n){var r=-1,i=e.length-n,a;for(t.lineStart();++r<i;)a=e[r],t.point(a[0],a[1],a[2]);t.lineEnd()}function I(e,t){var n=-1,r=e.length;for(t.polygonStart();++n<r;)F(e[n],t,1);t.polygonEnd()}function L(e,t){e&&N.hasOwnProperty(e.type)?N[e.type](e,t):M(e,t)}new o,new o;function R(e){return[y(e[1],e[0]),k(e[2])]}function z(e){var t=e[0],n=e[1],r=b(n);return[r*b(t),r*w(t),w(n)]}function ee(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]}function te(e,t){return[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]]}function B(e,t){e[0]+=t[0],e[1]+=t[1],e[2]+=t[2]}function V(e,t){return[e[0]*t,e[1]*t,e[2]*t]}function ne(e){var t=E(e[0]*e[0]+e[1]*e[1]+e[2]*e[2]);e[0]/=t,e[1]/=t,e[2]/=t}var H,re,ie,ae,oe,se,ce,le,ue,de,fe,pe,me,U,W,G,K={sphere:j,point:he,lineStart:_e,lineEnd:be,polygonStart:function(){K.lineStart=xe,K.lineEnd=Se},polygonEnd:function(){K.lineStart=_e,K.lineEnd=be}};function he(e,t){e*=g,t*=g;var n=b(t);ge(n*b(e),n*w(e),w(t))}function ge(e,t,n){++H,ie+=(e-ie)/H,ae+=(t-ae)/H,oe+=(n-oe)/H}function _e(){K.point=ve}function ve(e,t){e*=g,t*=g;var n=b(t);U=n*b(e),W=n*w(e),G=w(t),K.point=ye,ge(U,W,G)}function ye(e,t){e*=g,t*=g;var n=b(t),r=n*b(e),i=n*w(e),a=w(t),o=y(E((o=W*a-G*i)*o+(o=G*r-U*a)*o+(o=U*i-W*r)*o),U*r+W*i+G*a);re+=o,se+=o*(U+(U=r)),ce+=o*(W+(W=i)),le+=o*(G+(G=a)),ge(U,W,G)}function be(){K.point=he}function xe(){K.point=Ce}function Se(){we(pe,me),K.point=he}function Ce(e,t){pe=e,me=t,e*=g,t*=g,K.point=we;var n=b(t);U=n*b(e),W=n*w(e),G=w(t),ge(U,W,G)}function we(e,t){e*=g,t*=g;var n=b(t),r=n*b(e),i=n*w(e),a=w(t),o=W*a-G*i,s=G*r-U*a,c=U*i-W*r,l=S(o,s,c),u=k(l),d=l&&-u/l;ue.add(d*o),de.add(d*s),fe.add(d*c),re+=u,se+=u*(U+(U=r)),ce+=u*(W+(W=i)),le+=u*(G+(G=a)),ge(U,W,G)}function Te(e){H=re=ie=ae=oe=se=ce=le=0,ue=new o,de=new o,fe=new o,L(e,K);var t=+ue,n=+de,r=+fe,i=S(t,n,r);return i<u&&(t=se,n=ce,r=le,re<l&&(t=ie,n=ae,r=oe),i=S(t,n,r),i<u)?[NaN,NaN]:[y(n,t)*h,k(r/i)*h]}function Ee(e,t){function n(n,r){return n=e(n,r),t(n[0],n[1])}return e.invert&&t.invert&&(n.invert=function(n,r){return n=t.invert(n,r),n&&e.invert(n[0],n[1])}),n}function De(e,t){return _(e)>d&&(e-=Math.round(e/m)*m),[e,t]}De.invert=De;function Oe(e,t,n){return(e%=m)?t||n?Ee(Ae(e),je(t,n)):Ae(e):t||n?je(t,n):De}function ke(e){return function(t,n){return t+=e,_(t)>d&&(t-=Math.round(t/m)*m),[t,n]}}function Ae(e){var t=ke(e);return t.invert=ke(-e),t}function je(e,t){var n=b(e),r=w(e),i=b(t),a=w(t);function o(e,t){var o=b(t),s=b(e)*o,c=w(e)*o,l=w(t),u=l*n+s*r;return[y(c*i-u*a,s*n-l*r),k(u*i+c*a)]}return o.invert=function(e,t){var o=b(t),s=b(e)*o,c=w(e)*o,l=w(t),u=l*i-c*a;return[y(c*i+l*a,s*n+u*r),k(u*n-s*r)]},o}function Me(e){e=Oe(e[0]*g,e[1]*g,e.length>2?e[2]*g:0);function t(t){return t=e(t[0]*g,t[1]*g),t[0]*=h,t[1]*=h,t}return t.invert=function(t){return t=e.invert(t[0]*g,t[1]*g),t[0]*=h,t[1]*=h,t},t}function Ne(e,t,n,r,i,a){if(n){var o=b(t),s=w(t),c=r*n;i==null?(i=t+r*m,a=t-c/2):(i=Pe(o,i),a=Pe(o,a),(r>0?i<a:i>a)&&(i+=r*m));for(var l,u=i;r>0?u>a:u<a;u-=c)l=R([o,-s*b(u),-s*w(u)]),e.point(l[0],l[1])}}function Pe(e,t){t=z(t),t[0]-=e,ne(t);var n=O(-t[1]);return((-t[2]<0?-n:n)+m-l)%m}function Fe(){var e=[],t;return{point:function(e,n,r){t.push([e,n,r])},lineStart:function(){e.push(t=[])},lineEnd:j,rejoin:function(){e.length>1&&e.push(e.pop().concat(e.shift()))},result:function(){var n=e;return e=[],t=null,n}}}function Ie(e,t){return _(e[0]-t[0])<l&&_(e[1]-t[1])<l}function Le(e,t,n,r){this.x=e,this.z=t,this.o=n,this.e=r,this.v=!1,this.n=this.p=null}function Re(e,t,n,r,i){var a=[],o=[],s,c;if(e.forEach(function(e){if(!((t=e.length-1)<=0)){var t,n=e[0],r=e[t],c;if(Ie(n,r)){if(!n[2]&&!r[2]){for(i.lineStart(),s=0;s<t;++s)i.point((n=e[s])[0],n[1]);i.lineEnd();return}r[0]+=2*l}a.push(c=new Le(n,e,null,!0)),o.push(c.o=new Le(n,null,c,!1)),a.push(c=new Le(r,e,null,!1)),o.push(c.o=new Le(r,null,c,!0))}}),a.length){for(o.sort(t),ze(a),ze(o),s=0,c=o.length;s<c;++s)o[s].e=n=!n;for(var u=a[0],d,f;;){for(var p=u,m=!0;p.v;)if((p=p.n)===u)return;d=p.z,i.lineStart();do{if(p.v=p.o.v=!0,p.e){if(m)for(s=0,c=d.length;s<c;++s)i.point((f=d[s])[0],f[1]);else r(p.x,p.n.x,1,i);p=p.n}else{if(m)for(d=p.p.z,s=d.length-1;s>=0;--s)i.point((f=d[s])[0],f[1]);else r(p.x,p.p.x,-1,i);p=p.p}p=p.o,d=p.z,m=!m}while(!p.v);i.lineEnd()}}}function ze(e){if(t=e.length){for(var t,n=0,r=e[0],i;++n<t;)r.n=i=e[n],i.p=r,r=i;r.n=i=e[0],i.p=r}}function Be(e){return _(e[0])<=d?e[0]:T(e[0])*((_(e[0])+d)%m-d)}function Ve(e,t){var n=Be(t),r=t[1],i=w(r),a=[w(n),-b(n),0],s=0,c=0,h=new o;i===1?r=f+l:i===-1&&(r=-f-l);for(var g=0,_=e.length;g<_;++g)if(x=(v=e[g]).length)for(var v,x,S=v[x-1],C=Be(S),T=S[1]/2+p,E=w(T),D=b(T),O=0;O<x;++O,C=j,E=N,D=P,S=A){var A=v[O],j=Be(A),M=A[1]/2+p,N=w(M),P=b(M),F=j-C,I=F>=0?1:-1,L=I*F,R=L>d,ee=E*N;if(h.add(y(ee*I*w(L),D*P+ee*b(L))),s+=R?F+I*m:F,R^C>=n^j>=n){var B=te(z(S),z(A));ne(B);var V=te(a,B);ne(V);var H=(R^F>=0?-1:1)*k(V[2]);(r>H||r===H&&(B[0]||B[1]))&&(c+=R^F>=0?1:-1)}}return(s<-l||s<l&&h<-u)^c&1}function He(e,t,n,r){return function(i){var a=t(i),o=Fe(),s=t(o),l=!1,u,d,f,p={point:m,lineStart:g,lineEnd:_,polygonStart:function(){p.point=v,p.lineStart=y,p.lineEnd=b,d=[],u=[]},polygonEnd:function(){p.point=m,p.lineStart=g,p.lineEnd=_,d=c(d);var e=Ve(u,r);d.length?(l||(i.polygonStart(),l=!0),Re(d,We,e,n,i)):e&&(l||(i.polygonStart(),l=!0),i.lineStart(),n(null,null,1,i),i.lineEnd()),l&&(i.polygonEnd(),l=!1),d=u=null},sphere:function(){i.polygonStart(),i.lineStart(),n(null,null,1,i),i.lineEnd(),i.polygonEnd()}};function m(t,n){e(t,n)&&i.point(t,n)}function h(e,t){a.point(e,t)}function g(){p.point=h,a.lineStart()}function _(){p.point=m,a.lineEnd()}function v(e,t){f.push([e,t]),s.point(e,t)}function y(){s.lineStart(),f=[]}function b(){v(f[0][0],f[0][1]),s.lineEnd();var e=s.clean(),t=o.result(),n,r=t.length,a,c,p;if(f.pop(),u.push(f),f=null,r){if(e&1){if(c=t[0],(a=c.length-1)>0){for(l||(i.polygonStart(),l=!0),i.lineStart(),n=0;n<a;++n)i.point((p=c[n])[0],p[1]);i.lineEnd()}}else r>1&&e&2&&t.push(t.pop().concat(t.shift())),d.push(t.filter(Ue))}}return p}}function Ue(e){return e.length>1}function We(e,t){return((e=e.x)[0]<0?e[1]-f-l:f-e[1])-((t=t.x)[0]<0?t[1]-f-l:f-t[1])}var Ge=He(function(){return!0},Ke,Je,[-d,-f]);function Ke(e){var t=NaN,n=NaN,r=NaN,i;return{lineStart:function(){e.lineStart(),i=1},point:function(a,o){var s=a>0?d:-d,c=_(a-t);_(c-d)<l?(e.point(t,n=(n+o)/2>0?f:-f),e.point(r,n),e.lineEnd(),e.lineStart(),e.point(s,n),e.point(a,n),i=0):r!==s&&c>=d&&(_(t-r)<l&&(t-=r*l),_(a-s)<l&&(a-=s*l),n=qe(t,n,a,o),e.point(r,n),e.lineEnd(),e.lineStart(),e.point(s,n),i=0),e.point(t=a,n=o),r=s},lineEnd:function(){e.lineEnd(),t=n=NaN},clean:function(){return 2-i}}}function qe(e,t,n,r){var i,a,o=w(e-n);return _(o)>l?v((w(t)*(a=b(r))*w(n)-w(r)*(i=b(t))*w(e))/(i*a*o)):(t+r)/2}function Je(e,t,n,r){var i;if(e==null)i=n*f,r.point(-d,i),r.point(0,i),r.point(d,i),r.point(d,0),r.point(d,-i),r.point(0,-i),r.point(-d,-i),r.point(-d,0),r.point(-d,i);else if(_(e[0]-t[0])>l){var a=e[0]<t[0]?d:-d;i=n*a/2,r.point(-a,i),r.point(0,i),r.point(a,i)}else r.point(t[0],t[1])}function Ye(e){var t=b(e),n=2*g,r=t>0,i=_(t)>l;function a(t,r,i,a){Ne(a,e,n,i,t,r)}function o(e,n){return b(e)*b(n)>t}function s(e){var t,n,a,s,l;return{lineStart:function(){s=a=!1,l=1},point:function(f,p){var m=[f,p],h,g=o(f,p),_=r?g?0:u(f,p):g?u(f+(f<0?d:-d),p):0;if(!t&&(s=a=g)&&e.lineStart(),g!==a&&(h=c(t,m),(!h||Ie(t,h)||Ie(m,h))&&(m[2]=1)),g!==a)l=0,g?(e.lineStart(),h=c(m,t),e.point(h[0],h[1])):(h=c(t,m),e.point(h[0],h[1],2),e.lineEnd()),t=h;else if(i&&t&&r^g){var v;!(_&n)&&(v=c(m,t,!0))&&(l=0,r?(e.lineStart(),e.point(v[0][0],v[0][1]),e.point(v[1][0],v[1][1]),e.lineEnd()):(e.point(v[1][0],v[1][1]),e.lineEnd(),e.lineStart(),e.point(v[0][0],v[0][1],3)))}!g||t&&Ie(t,m)||e.point(m[0],m[1]),t=m,a=g,n=_},lineEnd:function(){a&&e.lineEnd(),t=null},clean:function(){return l|(s&&a)<<1}}}function c(e,n,r){var i=z(e),a=z(n),o=[1,0,0],s=te(i,a),c=ee(s,s),u=s[0],f=c-u*u;if(!f)return!r&&e;var p=t*c/f,m=-t*u/f,h=te(o,s),g=V(o,p);B(g,V(s,m));var v=h,y=ee(g,v),b=ee(v,v),x=y*y-b*(ee(g,g)-1);if(!(x<0)){var S=E(x),C=V(v,(-y-S)/b);if(B(C,g),C=R(C),!r)return C;var w=e[0],T=n[0],D=e[1],O=n[1],k;T<w&&(k=w,w=T,T=k);var A=T-w,j=_(A-d)<l,M=j||A<l;if(!j&&O<D&&(k=D,D=O,O=k),M?j?D+O>0^C[1]<(_(C[0]-w)<l?D:O):D<=C[1]&&C[1]<=O:A>d^(w<=C[0]&&C[0]<=T)){var N=V(v,(-y+S)/b);return B(N,g),[C,R(N)]}}}function u(t,n){var i=r?e:d-e,a=0;return t<-i?a|=1:t>i&&(a|=2),n<-i?a|=4:n>i&&(a|=8),a}return He(o,s,a,r?[0,-e]:[-d,e-d])}function Xe(e,t,n,r,i,a){var o=e[0],s=e[1],c=t[0],l=t[1],u=0,d=1,f=c-o,p=l-s,m=n-o;if(!(!f&&m>0)){if(m/=f,f<0){if(m<u)return;m<d&&(d=m)}else if(f>0){if(m>d)return;m>u&&(u=m)}if(m=i-o,!(!f&&m<0)){if(m/=f,f<0){if(m>d)return;m>u&&(u=m)}else if(f>0){if(m<u)return;m<d&&(d=m)}if(m=r-s,!(!p&&m>0)){if(m/=p,p<0){if(m<u)return;m<d&&(d=m)}else if(p>0){if(m>d)return;m>u&&(u=m)}if(m=a-s,!(!p&&m<0)){if(m/=p,p<0){if(m>d)return;m>u&&(u=m)}else if(p>0){if(m<u)return;m<d&&(d=m)}return u>0&&(e[0]=o+u*f,e[1]=s+u*p),d<1&&(t[0]=o+d*f,t[1]=s+d*p),!0}}}}}var Ze=1e9,Qe=-Ze;function $e(e,t,n,r){function i(i,a){return e<=i&&i<=n&&t<=a&&a<=r}function a(i,a,s,c){var l=0,d=0;if(i==null||(l=o(i,s))!==(d=o(a,s))||u(i,a)<0^s>0)do c.point(l===0||l===3?e:n,l>1?r:t);while((l=(l+s+4)%4)!==d);else c.point(a[0],a[1])}function o(r,i){return _(r[0]-e)<l?i>0?0:3:_(r[0]-n)<l?i>0?2:1:_(r[1]-t)<l?+(i>0):i>0?3:2}function s(e,t){return u(e.x,t.x)}function u(e,t){var n=o(e,1),r=o(t,1);return n===r?n===0?t[1]-e[1]:n===1?e[0]-t[0]:n===2?e[1]-t[1]:t[0]-e[0]:n-r}return function(o){var l=o,u=Fe(),d,f,p,m,h,g,_,v,y,b,x,S={point:C,lineStart:D,lineEnd:O,polygonStart:T,polygonEnd:E};function C(e,t){i(e,t)&&l.point(e,t)}function w(){for(var t=0,n=0,i=f.length;n<i;++n)for(var a=f[n],o=1,s=a.length,c=a[0],l,u,d=c[0],p=c[1];o<s;++o)l=d,u=p,c=a[o],d=c[0],p=c[1],u<=r?p>r&&(d-l)*(r-u)>(p-u)*(e-l)&&++t:p<=r&&(d-l)*(r-u)<(p-u)*(e-l)&&--t;return t}function T(){l=u,d=[],f=[],x=!0}function E(){var e=w(),t=x&&e,n=(d=c(d)).length;(t||n)&&(o.polygonStart(),t&&(o.lineStart(),a(null,null,1,o),o.lineEnd()),n&&Re(d,s,e,a,o),o.polygonEnd()),l=o,d=f=p=null}function D(){S.point=k,f&&f.push(p=[]),b=!0,y=!1,_=v=NaN}function O(){d&&(k(m,h),g&&y&&u.rejoin(),d.push(u.result())),S.point=C,y&&l.lineEnd()}function k(a,o){var s=i(a,o);if(f&&p.push([a,o]),b)m=a,h=o,g=s,b=!1,s&&(l.lineStart(),l.point(a,o));else if(s&&y)l.point(a,o);else{var c=[_=Math.max(Qe,Math.min(Ze,_)),v=Math.max(Qe,Math.min(Ze,v))],u=[a=Math.max(Qe,Math.min(Ze,a)),o=Math.max(Qe,Math.min(Ze,o))];Xe(c,u,e,t,n,r)?(y||(l.lineStart(),l.point(c[0],c[1])),l.point(u[0],u[1]),s||l.lineEnd(),x=!1):s&&(l.lineStart(),l.point(a,o),x=!1)}_=a,v=o,y=s}return S}}var et,tt,nt,rt,it={sphere:j,point:j,lineStart:at,lineEnd:j,polygonStart:j,polygonEnd:j};function at(){it.point=st,it.lineEnd=ot}function ot(){it.point=it.lineEnd=j}function st(e,t){e*=g,t*=g,tt=e,nt=w(t),rt=b(t),it.point=ct}function ct(e,t){e*=g,t*=g;var n=w(t),r=b(t),i=_(e-tt),a=b(i),o=r*w(i),s=rt*n-nt*r*a,c=nt*n+rt*r*a;et.add(y(E(o*o+s*s),c)),tt=e,nt=n,rt=r}function lt(e){return et=new o,L(e,it),+et}var ut=[null,null],dt={type:`LineString`,coordinates:ut};function ft(e,t){return ut[0]=e,ut[1]=t,lt(dt)}var pt={Feature:function(e,t){return ht(e.geometry,t)},FeatureCollection:function(e,t){for(var n=e.features,r=-1,i=n.length;++r<i;)if(ht(n[r].geometry,t))return!0;return!1}},mt={Sphere:function(){return!0},Point:function(e,t){return gt(e.coordinates,t)},MultiPoint:function(e,t){for(var n=e.coordinates,r=-1,i=n.length;++r<i;)if(gt(n[r],t))return!0;return!1},LineString:function(e,t){return _t(e.coordinates,t)},MultiLineString:function(e,t){for(var n=e.coordinates,r=-1,i=n.length;++r<i;)if(_t(n[r],t))return!0;return!1},Polygon:function(e,t){return vt(e.coordinates,t)},MultiPolygon:function(e,t){for(var n=e.coordinates,r=-1,i=n.length;++r<i;)if(vt(n[r],t))return!0;return!1},GeometryCollection:function(e,t){for(var n=e.geometries,r=-1,i=n.length;++r<i;)if(ht(n[r],t))return!0;return!1}};function ht(e,t){return e&&mt.hasOwnProperty(e.type)?mt[e.type](e,t):!1}function gt(e,t){return ft(e,t)===0}function _t(e,t){for(var n,r,i,a=0,o=e.length;a<o;a++){if(r=ft(e[a],t),r===0||a>0&&(i=ft(e[a],e[a-1]),i>0&&n<=i&&r<=i&&(n+r-i)*(1-((n-r)/i)**2)<u*i))return!0;n=r}return!1}function vt(e,t){return!!Ve(e.map(yt),bt(t))}function yt(e){return e=e.map(bt),e.pop(),e}function bt(e){return[e[0]*g,e[1]*g]}function xt(e,t){return(e&&pt.hasOwnProperty(e.type)?pt[e.type]:ht)(e,t)}function St(e,t){var n=e[0]*g,r=e[1]*g,i=t[0]*g,a=t[1]*g,o=b(r),s=w(r),c=b(a),l=w(a),u=o*b(n),d=o*w(n),f=c*b(i),p=c*w(i),m=2*k(E(A(a-r)+o*c*A(i-n))),_=w(m),v=m?function(e){var t=w(e*=m)/_,n=w(m-e)/_,r=n*u+t*f,i=n*d+t*p,a=n*s+t*l;return[y(i,r)*h,y(a,E(r*r+i*i))*h]}:function(){return[n*h,r*h]};return v.distance=m,v}var Ct=e=>e,wt=new o,Tt=new o,Et,Dt,Ot,kt,q={point:j,lineStart:j,lineEnd:j,polygonStart:function(){q.lineStart=At,q.lineEnd=Nt},polygonEnd:function(){q.lineStart=q.lineEnd=q.point=j,wt.add(_(Tt)),Tt=new o},result:function(){var e=wt/2;return wt=new o,e}};function At(){q.point=jt}function jt(e,t){q.point=Mt,Et=Ot=e,Dt=kt=t}function Mt(e,t){Tt.add(kt*e-Ot*t),Ot=e,kt=t}function Nt(){Mt(Et,Dt)}var J=1/0,Pt=J,Ft=-J,It=Ft,Lt={point:Rt,lineStart:j,lineEnd:j,polygonStart:j,polygonEnd:j,result:function(){var e=[[J,Pt],[Ft,It]];return Ft=It=-(Pt=J=1/0),e}};function Rt(e,t){e<J&&(J=e),e>Ft&&(Ft=e),t<Pt&&(Pt=t),t>It&&(It=t)}var zt=0,Bt=0,Vt=0,Ht=0,Ut=0,Y=0,Wt=0,Gt=0,Kt=0,qt,Jt,X,Z,Q={point:$,lineStart:Yt,lineEnd:Qt,polygonStart:function(){Q.lineStart=$t,Q.lineEnd=en},polygonEnd:function(){Q.point=$,Q.lineStart=Yt,Q.lineEnd=Qt},result:function(){var e=Kt?[Wt/Kt,Gt/Kt]:Y?[Ht/Y,Ut/Y]:Vt?[zt/Vt,Bt/Vt]:[NaN,NaN];return zt=Bt=Vt=Ht=Ut=Y=Wt=Gt=Kt=0,e}};function $(e,t){zt+=e,Bt+=t,++Vt}function Yt(){Q.point=Xt}function Xt(e,t){Q.point=Zt,$(X=e,Z=t)}function Zt(e,t){var n=e-X,r=t-Z,i=E(n*n+r*r);Ht+=i*(X+e)/2,Ut+=i*(Z+t)/2,Y+=i,$(X=e,Z=t)}function Qt(){Q.point=$}function $t(){Q.point=tn}function en(){nn(qt,Jt)}function tn(e,t){Q.point=nn,$(qt=X=e,Jt=Z=t)}function nn(e,t){var n=e-X,r=t-Z,i=E(n*n+r*r);Ht+=i*(X+e)/2,Ut+=i*(Z+t)/2,Y+=i,i=Z*e-X*t,Wt+=i*(X+e),Gt+=i*(Z+t),Kt+=i*3,$(X=e,Z=t)}function rn(e){this._context=e}rn.prototype={_radius:4.5,pointRadius:function(e){return this._radius=e,this},polygonStart:function(){this._line=0},polygonEnd:function(){this._line=NaN},lineStart:function(){this._point=0},lineEnd:function(){this._line===0&&this._context.closePath(),this._point=NaN},point:function(e,t){switch(this._point){case 0:this._context.moveTo(e,t),this._point=1;break;case 1:this._context.lineTo(e,t);break;default:this._context.moveTo(e+this._radius,t),this._context.arc(e,t,this._radius,0,m)}},result:j};var an=new o,on,sn,cn,ln,un,dn={point:j,lineStart:function(){dn.point=fn},lineEnd:function(){on&&pn(sn,cn),dn.point=j},polygonStart:function(){on=!0},polygonEnd:function(){on=null},result:function(){var e=+an;return an=new o,e}};function fn(e,t){dn.point=pn,sn=ln=e,cn=un=t}function pn(e,t){ln-=e,un-=t,an.add(E(ln*ln+un*un)),ln=e,un=t}var mn,hn,gn,_n,vn=class{constructor(e){this._append=e==null?yn:bn(e),this._radius=4.5,this._=``}pointRadius(e){return this._radius=+e,this}polygonStart(){this._line=0}polygonEnd(){this._line=NaN}lineStart(){this._point=0}lineEnd(){this._line===0&&(this._+=`Z`),this._point=NaN}point(e,t){switch(this._point){case 0:this._append`M${e},${t}`,this._point=1;break;case 1:this._append`L${e},${t}`;break;default:if(this._append`M${e},${t}`,this._radius!==gn||this._append!==hn){let e=this._radius,t=this._;this._=``,this._append`m0,${e}a${e},${e} 0 1,1 0,${-2*e}a${e},${e} 0 1,1 0,${2*e}z`,gn=e,hn=this._append,_n=this._,this._=t}this._+=_n}}result(){let e=this._;return this._=``,e.length?e:null}};function yn(e){let t=1;this._+=e[0];for(let n=e.length;t<n;++t)this._+=arguments[t]+e[t]}function bn(e){let t=Math.floor(e);if(!(t>=0))throw RangeError(`invalid digits: ${e}`);if(t>15)return yn;if(t!==mn){let e=10**t;mn=t,hn=function(t){let n=1;this._+=t[0];for(let r=t.length;n<r;++n)this._+=Math.round(arguments[n]*e)/e+t[n]}}return hn}function xn(e,t){let n=3,r=4.5,i,a;function o(e){return e&&(typeof r==`function`&&a.pointRadius(+r.apply(this,arguments)),L(e,i(a))),a.result()}return o.area=function(e){return L(e,i(q)),q.result()},o.measure=function(e){return L(e,i(dn)),dn.result()},o.bounds=function(e){return L(e,i(Lt)),Lt.result()},o.centroid=function(e){return L(e,i(Q)),Q.result()},o.projection=function(t){return arguments.length?(i=t==null?(e=null,Ct):(e=t).stream,o):e},o.context=function(e){return arguments.length?(a=e==null?(t=null,new vn(n)):new rn(t=e),typeof r!=`function`&&a.pointRadius(r),o):t},o.pointRadius=function(e){return arguments.length?(r=typeof e==`function`?e:(a.pointRadius(+e),+e),o):r},o.digits=function(e){if(!arguments.length)return n;if(e==null)n=null;else{let t=Math.floor(e);if(!(t>=0))throw RangeError(`invalid digits: ${e}`);n=t}return t===null&&(a=new vn(n)),o},o.projection(e).digits(n).context(t)}function Sn(e){return function(t){var n=new Cn;for(var r in e)n[r]=e[r];return n.stream=t,n}}function Cn(){}Cn.prototype={constructor:Cn,point:function(e,t){this.stream.point(e,t)},sphere:function(){this.stream.sphere()},lineStart:function(){this.stream.lineStart()},lineEnd:function(){this.stream.lineEnd()},polygonStart:function(){this.stream.polygonStart()},polygonEnd:function(){this.stream.polygonEnd()}};function wn(e,t,n){var r=e.clipExtent&&e.clipExtent();return e.scale(150).translate([0,0]),r!=null&&e.clipExtent(null),L(n,e.stream(Lt)),t(Lt.result()),r!=null&&e.clipExtent(r),e}function Tn(e,t,n){return wn(e,function(n){var r=t[1][0]-t[0][0],i=t[1][1]-t[0][1],a=Math.min(r/(n[1][0]-n[0][0]),i/(n[1][1]-n[0][1])),o=+t[0][0]+(r-a*(n[1][0]+n[0][0]))/2,s=+t[0][1]+(i-a*(n[1][1]+n[0][1]))/2;e.scale(150*a).translate([o,s])},n)}function En(e,t,n){return Tn(e,[[0,0],t],n)}function Dn(e,t,n){return wn(e,function(n){var r=+t,i=r/(n[1][0]-n[0][0]),a=(r-i*(n[1][0]+n[0][0]))/2,o=-i*n[0][1];e.scale(150*i).translate([a,o])},n)}function On(e,t,n){return wn(e,function(n){var r=+t,i=r/(n[1][1]-n[0][1]),a=-i*n[0][0],o=(r-i*(n[1][1]+n[0][1]))/2;e.scale(150*i).translate([a,o])},n)}var kn=16,An=b(30*g);function jn(e,t){return+t?Nn(e,t):Mn(e)}function Mn(e){return Sn({point:function(t,n){t=e(t,n),this.stream.point(t[0],t[1])}})}function Nn(e,t){function n(r,i,a,o,s,c,u,d,f,p,m,h,g,v){var b=u-r,x=d-i,S=b*b+x*x;if(S>4*t&&g--){var C=o+p,w=s+m,T=c+h,D=E(C*C+w*w+T*T),O=k(T/=D),A=_(_(T)-1)<l||_(a-f)<l?(a+f)/2:y(w,C),j=e(A,O),M=j[0],N=j[1],P=M-r,F=N-i,I=x*P-b*F;(I*I/S>t||_((b*P+x*F)/S-.5)>.3||o*p+s*m+c*h<An)&&(n(r,i,a,o,s,c,M,N,A,C/=D,w/=D,T,g,v),v.point(M,N),n(M,N,A,C,w,T,u,d,f,p,m,h,g,v))}}return function(t){var r,i,a,o,s,c,l,u,d,f,p,m,h={point:g,lineStart:_,lineEnd:y,polygonStart:function(){t.polygonStart(),h.lineStart=b},polygonEnd:function(){t.polygonEnd(),h.lineStart=_}};function g(n,r){n=e(n,r),t.point(n[0],n[1])}function _(){u=NaN,h.point=v,t.lineStart()}function v(r,i){var a=z([r,i]),o=e(r,i);n(u,d,l,f,p,m,u=o[0],d=o[1],l=r,f=a[0],p=a[1],m=a[2],kn,t),t.point(u,d)}function y(){h.point=g,t.lineEnd()}function b(){_(),h.point=x,h.lineEnd=S}function x(e,t){v(r=e,t),i=u,a=d,o=f,s=p,c=m,h.point=v}function S(){n(u,d,l,f,p,m,i,a,r,o,s,c,kn,t),h.lineEnd=y,y()}return h}}var Pn=Sn({point:function(e,t){this.stream.point(e*g,t*g)}});function Fn(e){return Sn({point:function(t,n){var r=e(t,n);return this.stream.point(r[0],r[1])}})}function In(e,t,n,r,i){function a(a,o){return a*=r,o*=i,[t+e*a,n-e*o]}return a.invert=function(a,o){return[(a-t)/e*r,(n-o)/e*i]},a}function Ln(e,t,n,r,i,a){if(!a)return In(e,t,n,r,i);var o=b(a),s=w(a),c=o*e,l=s*e,u=o/e,d=s/e,f=(s*n-o*t)/e,p=(s*t+o*n)/e;function m(e,a){return e*=r,a*=i,[c*e-l*a+t,n-l*e-c*a]}return m.invert=function(e,t){return[r*(u*e-d*t+f),i*(p-d*e-u*t)]},m}function Rn(e){return zn(function(){return e})()}function zn(e){var t,n=150,r=480,i=250,a=0,o=0,s=0,c=0,l=0,u,d=0,f=1,p=1,m=null,_=Ge,v=null,y,b,x,S=Ct,C=.5,w,T,D,O,k;function A(e){return D(e[0]*g,e[1]*g)}function j(e){return e=D.invert(e[0],e[1]),e&&[e[0]*h,e[1]*h]}A.stream=function(e){return O&&k===e?O:O=Pn(Fn(u)(_(w(S(k=e)))))},A.preclip=function(e){return arguments.length?(_=e,m=void 0,N()):_},A.postclip=function(e){return arguments.length?(S=e,v=y=b=x=null,N()):S},A.clipAngle=function(e){return arguments.length?(_=+e?Ye(m=e*g):(m=null,Ge),N()):m*h},A.clipExtent=function(e){return arguments.length?(S=e==null?(v=y=b=x=null,Ct):$e(v=+e[0][0],y=+e[0][1],b=+e[1][0],x=+e[1][1]),N()):v==null?null:[[v,y],[b,x]]},A.scale=function(e){return arguments.length?(n=+e,M()):n},A.translate=function(e){return arguments.length?(r=+e[0],i=+e[1],M()):[r,i]},A.center=function(e){return arguments.length?(a=e[0]%360*g,o=e[1]%360*g,M()):[a*h,o*h]},A.rotate=function(e){return arguments.length?(s=e[0]%360*g,c=e[1]%360*g,l=e.length>2?e[2]%360*g:0,M()):[s*h,c*h,l*h]},A.angle=function(e){return arguments.length?(d=e%360*g,M()):d*h},A.reflectX=function(e){return arguments.length?(f=e?-1:1,M()):f<0},A.reflectY=function(e){return arguments.length?(p=e?-1:1,M()):p<0},A.precision=function(e){return arguments.length?(w=jn(T,C=e*e),N()):E(C)},A.fitExtent=function(e,t){return Tn(A,e,t)},A.fitSize=function(e,t){return En(A,e,t)},A.fitWidth=function(e,t){return Dn(A,e,t)},A.fitHeight=function(e,t){return On(A,e,t)};function M(){var e=Ln(n,0,0,f,p,d).apply(null,t(a,o)),m=Ln(n,r-e[0],i-e[1],f,p,d);return u=Oe(s,c,l),T=Ee(t,m),D=Ee(u,T),w=jn(T,C),N()}function N(){return O=k=null,A}return function(){return t=e.apply(this,arguments),A.invert=t.invert&&j,M()}}function Bn(e){return function(t,n){var r=b(t),i=b(n),a=e(r*i);return a===1/0?[2,0]:[a*i*w(t),a*w(n)]}}function Vn(e){return function(t,n){var r=E(t*t+n*n),i=e(r),a=w(i),o=b(i);return[y(t*a,r*o),k(r&&n*a/r)]}}var Hn=Bn(function(e){return E(2/(1+e))});Hn.invert=Vn(function(e){return 2*k(e/2)});var Un=Bn(function(e){return(e=O(e))&&e/w(e)});Un.invert=Vn(function(e){return e});function Wn(e,t){return[e,C(D((f+t)/2))]}Wn.invert=function(e,t){return[e,2*v(x(t))-f]};function Gn(){return Kn(Wn).scale(961/m)}function Kn(e){var t=Rn(e),n=t.center,r=t.scale,i=t.translate,a=t.clipExtent,o=null,s,c,l;t.scale=function(e){return arguments.length?(r(e),u()):r()},t.translate=function(e){return arguments.length?(i(e),u()):i()},t.center=function(e){return arguments.length?(n(e),u()):n()},t.clipExtent=function(e){return arguments.length?(e==null?o=s=c=l=null:(o=+e[0][0],s=+e[0][1],c=+e[1][0],l=+e[1][1]),u()):o==null?null:[[o,s],[c,l]]};function u(){var n=d*r(),i=t(Me(t.rotate()).invert([0,0]));return a(o==null?[[i[0]-n,i[1]-n],[i[0]+n,i[1]+n]]:e===Wn?[[Math.max(i[0]-n,o),s],[Math.min(i[0]+n,c),l]]:[[o,Math.max(i[1]-n,s)],[c,Math.min(i[1]+n,l)]])}return u()}function qn(e,t){return[e,t]}qn.invert=qn,E(3)/2;function Jn(e,t){return[b(t)*w(e),w(t)]}Jn.invert=Vn(k);function Yn(){return Rn(Jn).scale(249.5).clipAngle(90+l)}var Xn=[{c:`AF`,n:4,name:`Afghanistan`,r:`Asie`,ll:[65.93,33.82],k:7.5},{c:`ZA`,n:710,name:`Afrique du Sud`,r:`Afrique`,ll:[25.19,-28.97],k:6.3},{c:`AL`,n:8,name:`Albanie`,r:`Europe`,ll:[20.05,41.13],k:28},{c:`DZ`,n:12,name:`Algérie`,r:`Afrique`,ll:[2.63,28.06],k:4.9},{c:`DE`,n:276,name:`Allemagne`,r:`Europe`,ll:[10.35,51.03],k:11.8},{c:`AD`,n:20,name:`Andorre`,r:`Europe`,ll:[1.56,42.54],k:28},{c:`AO`,n:24,name:`Angola`,r:`Afrique`,ll:[17.56,-12.31],k:7.4},{c:`AI`,n:660,name:`Anguilla`,r:`Amérique du Nord`,ll:[-63.07,18.22],k:28},{c:`AG`,n:28,name:`Antigua-et-Barbuda`,r:`Amérique du Nord`,ll:[-61.79,17.08],k:28},{c:`SA`,n:682,name:`Arabie saoudite`,r:`Moyen-Orient`,ll:[44.67,24.09],k:4.7},{c:`AR`,n:32,name:`Argentine`,r:`Amérique du Sud`,ll:[-64.75,-34.54],k:2.9},{c:`AM`,n:51,name:`Arménie`,r:`Europe`,ll:[44.94,40.29],k:28},{c:`AW`,n:533,name:`Aruba`,r:`Amérique du Nord`,ll:[-69.98,12.52],k:28},{c:`AU`,n:36,name:`Australie`,r:`Océanie`,ll:[134.21,-25.63],k:2.5},{c:`AT`,n:40,name:`Autriche`,r:`Europe`,ll:[14.11,47.59],k:17.5},{c:`AZ`,n:31,name:`Azerbaïdjan`,r:`Europe`,ll:[47.67,40.34],k:22},{c:`BS`,n:44,name:`Bahamas`,r:`Amérique du Nord`,ll:[-77.28,26.42],k:28},{c:`BH`,n:48,name:`Bahreïn`,r:`Moyen-Orient`,ll:[50.54,26.04],k:28},{c:`BD`,n:50,name:`Bangladesh`,r:`Asie`,ll:[90.23,23.89],k:15.6},{c:`BB`,n:52,name:`Barbade`,r:`Amérique du Nord`,ll:[-59.56,13.18],k:28},{c:`BE`,n:56,name:`Belgique`,r:`Europe`,ll:[4.65,50.64],k:28},{c:`BZ`,n:84,name:`Belize`,r:`Amérique du Nord`,ll:[-88.72,17.19],k:28},{c:`BJ`,n:204,name:`Bénin`,r:`Afrique`,ll:[2.33,9.64],k:14.6},{c:`BM`,n:60,name:`Bermudes`,r:`Amérique du Nord`,ll:[-64.76,32.31],k:28},{c:`BT`,n:64,name:`Bhoutan`,r:`Asie`,ll:[90.4,27.41],k:28},{c:`BY`,n:112,name:`Biélorussie`,r:`Europe`,ll:[28.02,53.52],k:15.9},{c:`BO`,n:68,name:`Bolivie`,r:`Amérique du Sud`,ll:[-64.7,-16.68],k:6.8},{c:`BA`,n:70,name:`Bosnie-Herzégovine`,r:`Europe`,ll:[17.77,44.17],k:28},{c:`BW`,n:72,name:`Botswana`,r:`Afrique`,ll:[23.81,-22.17],k:9.9},{c:`BR`,n:76,name:`Brésil`,r:`Amérique du Sud`,ll:[-53.24,-10.69],k:2.3},{c:`BN`,n:96,name:`Brunei`,r:`Asie`,ll:[114.59,4.49],k:28},{c:`BG`,n:100,name:`Bulgarie`,r:`Europe`,ll:[25.21,42.77],k:19.6},{c:`BF`,n:854,name:`Burkina Faso`,r:`Afrique`,ll:[-1.76,12.27],k:11.6},{c:`BI`,n:108,name:`Burundi`,r:`Afrique`,ll:[29.88,-3.36],k:28},{c:`KH`,n:116,name:`Cambodge`,r:`Asie`,ll:[104.91,12.72],k:17.4},{c:`CM`,n:120,name:`Cameroun`,r:`Afrique`,ll:[12.73,5.68],k:7.9},{c:`CA`,n:124,name:`Canada`,r:`Amérique du Nord`,ll:[-99,58.59],k:2},{c:`CV`,n:132,name:`Cap-Vert`,r:`Afrique`,ll:[-23.64,15.08],k:28},{c:`CL`,n:152,name:`Chili`,r:`Amérique du Sud`,ll:[-70.95,-34.36],k:2.5},{c:`CN`,n:156,name:`Chine`,r:`Asie`,ll:[103.35,36.76],k:1.8},{c:`CY`,n:196,name:`Chypre`,r:`Europe`,ll:[33.01,34.92],k:28},{c:`CO`,n:170,name:`Colombie`,r:`Amérique du Sud`,ll:[-73.08,3.9],k:5.4},{c:`KM`,n:174,name:`Comores`,r:`Afrique`,ll:[43.34,-11.65],k:28},{c:`CG`,n:178,name:`Congo-Brazzaville`,r:`Afrique`,ll:[15.22,-.84],k:10.4},{c:`CD`,n:180,name:`Congo-Kinshasa`,r:`Afrique`,ll:[23.64,-2.87],k:4.7},{c:`KP`,n:408,name:`Corée du Nord`,r:`Asie`,ll:[127.16,40.14],k:17},{c:`KR`,n:410,name:`Corée du Sud`,r:`Asie`,ll:[127.87,36.45],k:20.9},{c:`CR`,n:188,name:`Costa Rica`,r:`Amérique du Nord`,ll:[-84.19,9.98],k:27.3},{c:`CI`,n:384,name:`Côte d’Ivoire`,r:`Afrique`,ll:[-5.57,7.63],k:14.1},{c:`HR`,n:191,name:`Croatie`,r:`Europe`,ll:[16.42,45.16],k:21.7},{c:`CU`,n:192,name:`Cuba`,r:`Amérique du Nord`,ll:[-78.91,21.63],k:9},{c:`CW`,n:531,name:`Curaçao`,r:`Amérique du Nord`,ll:[-68.97,12.2],k:28},{c:`DK`,n:208,name:`Danemark`,r:`Europe`,ll:[9.35,56.23],k:28},{c:`DJ`,n:262,name:`Djibouti`,r:`Afrique`,ll:[42.56,11.75],k:28},{c:`DM`,n:212,name:`Dominique`,r:`Amérique du Nord`,ll:[-61.36,15.44],k:28},{c:`EG`,n:818,name:`Égypte`,r:`Afrique`,ll:[29.88,26.46],k:8.3},{c:`AE`,n:784,name:`Émirats arabes unis`,r:`Moyen-Orient`,ll:[54.3,23.9],k:20.4},{c:`EC`,n:218,name:`Équateur`,r:`Amérique du Sud`,ll:[-78.39,-1.44],k:14},{c:`ER`,n:232,name:`Érythrée`,r:`Afrique`,ll:[38.85,15.36],k:14},{c:`ES`,n:724,name:`Espagne`,r:`Europe`,ll:[-3.57,40.37],k:9.4},{c:`EE`,n:233,name:`Estonie`,r:`Europe`,ll:[25.84,58.68],k:28},{c:`SZ`,n:748,name:`Eswatini`,r:`Afrique`,ll:[31.48,-26.56],k:28},{c:`VA`,n:336,name:`État de la Cité du Vatican`,r:`Europe`,ll:[12.43,41.9],k:28},{c:`US`,n:840,name:`États-Unis`,r:`Amérique du Nord`,ll:[-98.82,39.89],k:2},{c:`ET`,n:231,name:`Éthiopie`,r:`Afrique`,ll:[39.61,8.61],k:6.1},{c:`FJ`,n:242,name:`Fidji`,r:`Océanie`,ll:[-179.96,-16.49],k:1.8},{c:`FI`,n:246,name:`Finlande`,r:`Europe`,ll:[26.21,64.26],k:8.8},{c:`FR`,n:250,name:`France`,r:`Europe`,ll:[2.46,46.57],k:10.1},{c:`GA`,n:266,name:`Gabon`,r:`Afrique`,ll:[11.79,-.59],k:14.5},{c:`GM`,n:270,name:`Gambie`,r:`Afrique`,ll:[-15.4,13.45],k:28},{c:`GE`,n:268,name:`Géorgie`,r:`Europe`,ll:[43.52,42.17],k:18.1},{c:`GH`,n:288,name:`Ghana`,r:`Afrique`,ll:[-1.22,7.95],k:14.1},{c:`GR`,n:300,name:`Grèce`,r:`Europe`,ll:[22.57,39.46],k:17},{c:`GD`,n:308,name:`Grenade`,r:`Amérique du Nord`,ll:[-61.68,12.12],k:28},{c:`GL`,n:304,name:`Groenland`,r:`Amérique du Nord`,ll:[-41.8,73.08],k:3.8},{c:`GU`,n:316,name:`Guam`,r:`Océanie`,ll:[144.77,13.44],k:28},{c:`GT`,n:320,name:`Guatemala`,r:`Amérique du Nord`,ll:[-90.37,15.69],k:22.1},{c:`GG`,n:831,name:`Guernesey`,r:`Europe`,ll:[-2.57,49.47],k:28},{c:`GN`,n:324,name:`Guinée`,r:`Afrique`,ll:[-10.93,10.44],k:12.4},{c:`GQ`,n:226,name:`Guinée équatoriale`,r:`Afrique`,ll:[10.47,1.57],k:28},{c:`GW`,n:624,name:`Guinée-Bissau`,r:`Afrique`,ll:[-14.92,12.06],k:28},{c:`GY`,n:328,name:`Guyana`,r:`Amérique du Sud`,ll:[-58.98,4.79],k:12.3},{c:`HT`,n:332,name:`Haïti`,r:`Amérique du Nord`,ll:[-72.68,18.93],k:28},{c:`HN`,n:340,name:`Honduras`,r:`Amérique du Nord`,ll:[-86.62,14.83],k:15},{c:`HU`,n:348,name:`Hongrie`,r:`Europe`,ll:[19.38,47.17],k:19.5},{c:`IM`,n:833,name:`Île de Man`,r:`Europe`,ll:[-4.54,54.22],k:28},{c:`NF`,n:574,name:`Île Norfolk`,r:`Océanie`,ll:[167.95,-29.05],k:28},{c:`AX`,n:248,name:`Îles Åland`,r:`Europe`,ll:[19.94,60.23],k:28},{c:`KY`,n:136,name:`Îles Caïmans`,r:`Amérique du Nord`,ll:[-81.29,19.32],k:28},{c:`CK`,n:184,name:`Îles Cook`,r:`Océanie`,ll:[-159.79,-21.22],k:28},{c:`FO`,n:234,name:`Îles Féroé`,r:`Europe`,ll:[-6.88,62.17],k:28},{c:`FK`,n:238,name:`Îles Malouines`,r:`Amérique du Sud`,ll:[-58.76,-51.74],k:28},{c:`MP`,n:580,name:`Îles Mariannes du Nord`,r:`Océanie`,ll:[145.74,15.18],k:28},{c:`MH`,n:584,name:`Îles Marshall`,r:`Océanie`,ll:[171.19,7.11],k:28},{c:`PN`,n:612,name:`Îles Pitcairn`,r:`Amérique du Sud`,ll:[-128.32,-24.36],k:28},{c:`SB`,n:90,name:`Îles Salomon`,r:`Océanie`,ll:[159.19,-8.03],k:28},{c:`TC`,n:796,name:`Îles Turques-et-Caïques`,r:`Amérique du Nord`,ll:[-71.74,21.81],k:28},{c:`VG`,n:92,name:`Îles Vierges britanniques`,r:`Amérique du Nord`,ll:[-64.4,18.49],k:28},{c:`VI`,n:850,name:`Îles Vierges des États-Unis`,r:`Amérique du Nord`,ll:[-64.77,17.74],k:28},{c:`IN`,n:356,name:`Inde`,r:`Asie`,ll:[79.53,22.8],k:3.3},{c:`ID`,n:360,name:`Indonésie`,r:`Asie`,ll:[101.52,-.45],k:7.8},{c:`IQ`,n:368,name:`Irak`,r:`Moyen-Orient`,ll:[43.77,33.01],k:10.8},{c:`IR`,n:364,name:`Iran`,r:`Moyen-Orient`,ll:[54.44,32.53],k:5.5},{c:`IE`,n:372,name:`Irlande`,r:`Europe`,ll:[-8.14,53.16],k:23.1},{c:`IS`,n:352,name:`Islande`,r:`Europe`,ll:[-18.58,65],k:19.5},{c:`IL`,n:376,name:`Israël`,r:`Moyen-Orient`,ll:[35,31.45],k:22.8},{c:`IT`,n:380,name:`Italie`,r:`Europe`,ll:[12.3,43.49],k:9.8},{c:`JM`,n:388,name:`Jamaïque`,r:`Amérique du Nord`,ll:[-77.31,18.16],k:28},{c:`JP`,n:392,name:`Japon`,r:`Asie`,ll:[137.88,36.63],k:10.1},{c:`JE`,n:832,name:`Jersey`,r:`Europe`,ll:[-2.13,49.22],k:28},{c:`JO`,n:400,name:`Jordanie`,r:`Moyen-Orient`,ll:[36.76,31.24],k:21.5},{c:`KZ`,n:398,name:`Kazakhstan`,r:`Asie`,ll:[67.25,48.36],k:3.3},{c:`KE`,n:404,name:`Kenya`,r:`Afrique`,ll:[37.8,.6],k:8.8},{c:`KG`,n:417,name:`Kirghizstan`,r:`Asie`,ll:[74.51,41.47],k:10.9},{c:`KI`,n:296,name:`Kiribati`,r:`Océanie`,ll:[-157.37,1.85],k:28},{c:`KW`,n:414,name:`Koweït`,r:`Moyen-Orient`,ll:[47.56,29.32],k:28},{c:`LA`,n:418,name:`Laos`,r:`Asie`,ll:[103.78,18.49],k:10.5},{c:`LS`,n:426,name:`Lesotho`,r:`Afrique`,ll:[28.23,-29.58],k:28},{c:`LV`,n:428,name:`Lettonie`,r:`Europe`,ll:[24.92,56.86],k:22.9},{c:`LB`,n:422,name:`Liban`,r:`Moyen-Orient`,ll:[35.88,33.92],k:28},{c:`LR`,n:430,name:`Liberia`,r:`Afrique`,ll:[-9.32,6.45],k:21.5},{c:`LY`,n:434,name:`Libye`,r:`Afrique`,ll:[18.07,27.02],k:6.4},{c:`LI`,n:438,name:`Liechtenstein`,r:`Europe`,ll:[9.54,47.14],k:28},{c:`LT`,n:440,name:`Lituanie`,r:`Europe`,ll:[23.9,55.32],k:27.6},{c:`LU`,n:442,name:`Luxembourg`,r:`Europe`,ll:[6.07,49.77],k:28},{c:`MK`,n:807,name:`Macédoine du Nord`,r:`Europe`,ll:[21.68,41.6],k:28},{c:`MG`,n:450,name:`Madagascar`,r:`Afrique`,ll:[46.74,-19.32],k:6.7},{c:`MY`,n:458,name:`Malaisie`,r:`Asie`,ll:[114.72,3.62],k:9.3},{c:`MW`,n:454,name:`Malawi`,r:`Afrique`,ll:[34.28,-13.21],k:11.6},{c:`MV`,n:462,name:`Maldives`,r:`Asie`,ll:[73.5,4.2],k:28},{c:`ML`,n:466,name:`Mali`,r:`Afrique`,ll:[-3.59,17.32],k:5.7},{c:`MT`,n:470,name:`Malte`,r:`Europe`,ll:[14.44,35.89],k:28},{c:`MA`,n:504,name:`Maroc`,r:`Afrique`,ll:[-8.73,29.77],k:6.2},{c:`MU`,n:480,name:`Maurice`,r:`Afrique`,ll:[57.57,-20.28],k:28},{c:`MR`,n:478,name:`Mauritanie`,r:`Afrique`,ll:[-10.37,20.22],k:7.2},{c:`MX`,n:484,name:`Mexique`,r:`Amérique du Nord`,ll:[-102.15,23.92],k:3.2},{c:`FM`,n:583,name:`Micronésie`,r:`Océanie`,ll:[158.23,6.89],k:28},{c:`MD`,n:498,name:`Moldavie`,r:`Europe`,ll:[28.47,47.19],k:28},{c:`MC`,n:492,name:`Monaco`,r:`Europe`,ll:[7.41,43.75],k:28},{c:`MN`,n:496,name:`Mongolie`,r:`Asie`,ll:[103.12,46.96],k:4.1},{c:`ME`,n:499,name:`Monténégro`,r:`Europe`,ll:[19.24,42.79],k:28},{c:`MS`,n:500,name:`Montserrat`,r:`Amérique du Nord`,ll:[-62.19,16.74],k:28},{c:`MZ`,n:508,name:`Mozambique`,r:`Afrique`,ll:[35.6,-17.2],k:5.5},{c:`MM`,n:104,name:`Myanmar (Birmanie)`,r:`Asie`,ll:[96.49,21.15],k:4.9},{c:`NA`,n:516,name:`Namibie`,r:`Afrique`,ll:[17.2,-22.07],k:7.2},{c:`NR`,n:520,name:`Nauru`,r:`Océanie`,ll:[166.93,-.52],k:28},{c:`NP`,n:524,name:`Népal`,r:`Asie`,ll:[83.95,28.26],k:12.6},{c:`NI`,n:558,name:`Nicaragua`,r:`Amérique du Nord`,ll:[-85.03,12.85],k:20.5},{c:`NE`,n:562,name:`Niger`,r:`Afrique`,ll:[9.33,17.41],k:6},{c:`NG`,n:566,name:`Nigeria`,r:`Afrique`,ll:[8.08,9.59],k:7.6},{c:`NU`,n:570,name:`Niue`,r:`Océanie`,ll:[-169.87,-19.05],k:28},{c:`NO`,n:578,name:`Norvège`,r:`Europe`,ll:[12.16,63.79],k:6.9},{c:`NC`,n:540,name:`Nouvelle-Calédonie`,r:`Océanie`,ll:[165.48,-21.32],k:28},{c:`NZ`,n:554,name:`Nouvelle-Zélande`,r:`Océanie`,ll:[170.61,-43.95],k:14.7},{c:`OM`,n:512,name:`Oman`,r:`Moyen-Orient`,ll:[56.06,20.56],k:10.8},{c:`UG`,n:800,name:`Ouganda`,r:`Afrique`,ll:[32.37,1.27],k:15.8},{c:`UZ`,n:860,name:`Ouzbékistan`,r:`Asie`,ll:[63.29,41.78],k:7},{c:`PK`,n:586,name:`Pakistan`,r:`Asie`,ll:[69.17,29.88],k:6.4},{c:`PW`,n:585,name:`Palaos`,r:`Asie`,ll:[134.58,7.51],k:28},{c:`PA`,n:591,name:`Panama`,r:`Amérique du Nord`,ll:[-80.11,8.53],k:15.6},{c:`PG`,n:598,name:`Papouasie-Nouvelle-Guinée`,r:`Océanie`,ll:[144.23,-6.6],k:9.1},{c:`PY`,n:600,name:`Paraguay`,r:`Amérique du Sud`,ll:[-58.44,-23.21],k:10.9},{c:`NL`,n:528,name:`Pays-Bas`,r:`Europe`,ll:[5.63,52.28],k:28},{c:`PE`,n:604,name:`Pérou`,r:`Amérique du Sud`,ll:[-74.42,-9.11],k:4.9},{c:`PH`,n:608,name:`Philippines`,r:`Asie`,ll:[121.42,15.95],k:14.9},{c:`PL`,n:616,name:`Pologne`,r:`Europe`,ll:[19.42,52.11],k:14.7},{c:`PF`,n:258,name:`Polynésie française`,r:`Océanie`,ll:[-149.42,-17.66],k:28},{c:`PR`,n:630,name:`Porto Rico`,r:`Amérique du Nord`,ll:[-66.48,18.23],k:28},{c:`PT`,n:620,name:`Portugal`,r:`Europe`,ll:[-7.98,39.65],k:17.5},{c:`QA`,n:634,name:`Qatar`,r:`Moyen-Orient`,ll:[51.18,25.3],k:28},{c:`HK`,n:344,name:`R.A.S. chinoise de Hong Kong`,r:`Asie`,ll:[114.14,22.44],k:28},{c:`MO`,n:446,name:`R.A.S. chinoise de Macao`,r:`Asie`,ll:[113.51,22.22],k:28},{c:`CF`,n:140,name:`République centrafricaine`,r:`Afrique`,ll:[20.46,6.57],k:7},{c:`DO`,n:214,name:`République dominicaine`,r:`Amérique du Nord`,ll:[-70.51,18.9],k:26},{c:`RO`,n:642,name:`Roumanie`,r:`Europe`,ll:[24.98,45.85],k:13.7},{c:`UK`,n:826,name:`Royaume-Uni`,r:`Europe`,ll:[-2.41,53.83],k:10.4},{c:`RU`,n:643,name:`Russie`,r:`Europe`,ll:[95.53,65.89],k:1.8},{c:`RW`,n:646,name:`Rwanda`,r:`Afrique`,ll:[29.92,-1.99],k:28},{c:`EH`,n:732,name:`Sahara occidental`,r:`Afrique`,ll:[-12.27,24.21],k:11.7},{c:`BL`,n:652,name:`Saint-Barthélemy`,r:`Amérique du Nord`,ll:[-62.84,17.9],k:28},{c:`KN`,n:659,name:`Saint-Christophe-et-Niévès`,r:`Amérique du Nord`,ll:[-62.75,17.33],k:28},{c:`SM`,n:674,name:`Saint-Marin`,r:`Europe`,ll:[12.46,43.94],k:28},{c:`MF`,n:663,name:`Saint-Martin`,r:`Amérique du Nord`,ll:[-63.06,18.09],k:28},{c:`SX`,n:534,name:`Saint-Martin (partie néerlandaise)`,r:`Amérique du Nord`,ll:[-63.06,18.05],k:28},{c:`PM`,n:666,name:`Saint-Pierre-et-Miquelon`,r:`Amérique du Nord`,ll:[-56.33,46.94],k:28},{c:`VC`,n:670,name:`Saint-Vincent-et-les Grenadines`,r:`Amérique du Nord`,ll:[-61.2,13.25],k:28},{c:`SH`,n:654,name:`Sainte-Hélène`,r:`Afrique`,ll:[-5.72,-15.96],k:28},{c:`LC`,n:662,name:`Sainte-Lucie`,r:`Amérique du Nord`,ll:[-60.97,13.89],k:28},{c:`SV`,n:222,name:`Salvador`,r:`Amérique du Nord`,ll:[-88.87,13.74],k:28},{c:`WS`,n:882,name:`Samoa`,r:`Océanie`,ll:[-172.44,-13.63],k:28},{c:`AS`,n:16,name:`Samoa américaines`,r:`Océanie`,ll:[-170.72,-14.3],k:28},{c:`ST`,n:678,name:`Sao Tomé-et-Principe`,r:`Afrique`,ll:[6.61,.24],k:28},{c:`SN`,n:686,name:`Sénégal`,r:`Afrique`,ll:[-14.47,14.36],k:15.1},{c:`RS`,n:688,name:`Serbie`,r:`Europe`,ll:[20.81,44.21],k:22.9},{c:`SC`,n:690,name:`Seychelles`,r:`Afrique`,ll:[55.48,-4.66],k:28},{c:`SL`,n:694,name:`Sierra Leone`,r:`Afrique`,ll:[-11.79,8.57],k:28},{c:`SG`,n:702,name:`Singapour`,r:`Asie`,ll:[103.82,1.36],k:28},{c:`SK`,n:703,name:`Slovaquie`,r:`Europe`,ll:[19.47,48.71],k:24},{c:`SI`,n:705,name:`Slovénie`,r:`Europe`,ll:[14.8,46.12],k:28},{c:`SO`,n:706,name:`Somalie`,r:`Afrique`,ll:[45.68,4.74],k:6.6},{c:`SD`,n:729,name:`Soudan`,r:`Afrique`,ll:[29.91,15.97],k:5.6},{c:`SS`,n:728,name:`Soudan du Sud`,r:`Afrique`,ll:[30.25,7.31],k:8.2},{c:`LK`,n:144,name:`Sri Lanka`,r:`Asie`,ll:[80.7,7.61],k:23.3},{c:`SE`,n:752,name:`Suède`,r:`Europe`,ll:[16.25,62.43],k:6.6},{c:`CH`,n:756,name:`Suisse`,r:`Europe`,ll:[8.21,46.8],k:28},{c:`SR`,n:740,name:`Suriname`,r:`Amérique du Sud`,ll:[-55.91,4.13],k:21.7},{c:`SY`,n:760,name:`Syrie`,r:`Moyen-Orient`,ll:[38.49,35.02],k:16.7},{c:`TJ`,n:762,name:`Tadjikistan`,r:`Asie`,ll:[71.03,38.53],k:14.8},{c:`TW`,n:158,name:`Taïwan`,r:`Asie`,ll:[120.96,23.75],k:26.8},{c:`TZ`,n:834,name:`Tanzanie`,r:`Afrique`,ll:[34.79,-6.27],k:8.1},{c:`TD`,n:148,name:`Tchad`,r:`Afrique`,ll:[18.64,15.28],k:5.6},{c:`CZ`,n:203,name:`Tchéquie`,r:`Europe`,ll:[15.32,49.74],k:20.7},{c:`PS`,n:275,name:`Territoires palestiniens`,r:`Moyen-Orient`,ll:[35.25,31.95],k:28},{c:`TH`,n:764,name:`Thaïlande`,r:`Asie`,ll:[101,15.1],k:6.1},{c:`TL`,n:626,name:`Timor oriental`,r:`Asie`,ll:[125.92,-8.81],k:28},{c:`TG`,n:768,name:`Togo`,r:`Afrique`,ll:[.96,8.52],k:17.9},{c:`TO`,n:776,name:`Tonga`,r:`Océanie`,ll:[-175.22,-21.17],k:28},{c:`TT`,n:780,name:`Trinité-et-Tobago`,r:`Amérique du Nord`,ll:[-61.29,10.42],k:28},{c:`TN`,n:788,name:`Tunisie`,r:`Afrique`,ll:[9.55,34.09],k:12.7},{c:`TM`,n:795,name:`Turkménistan`,r:`Asie`,ll:[59.45,39.13],k:8.2},{c:`TR`,n:792,name:`Turquie`,r:`Moyen-Orient`,ll:[35.41,39.06],k:6.2},{c:`UA`,n:804,name:`Ukraine`,r:`Europe`,ll:[31.32,49.2],k:7.7},{c:`UY`,n:858,name:`Uruguay`,r:`Amérique du Sud`,ll:[-56.03,-32.79],k:18.6},{c:`VU`,n:548,name:`Vanuatu`,r:`Océanie`,ll:[166.85,-15.23],k:28},{c:`VE`,n:862,name:`Venezuela`,r:`Amérique du Sud`,ll:[-66.18,7.12],k:6.7},{c:`VN`,n:704,name:`Viêt Nam`,r:`Asie`,ll:[106.35,16.55],k:6.1},{c:`WF`,n:876,name:`Wallis-et-Futuna`,r:`Océanie`,ll:[-178.13,-14.29],k:28},{c:`YE`,n:887,name:`Yémen`,r:`Moyen-Orient`,ll:[47.52,15.94],k:9},{c:`ZM`,n:894,name:`Zambie`,r:`Afrique`,ll:[27.81,-13.46],k:7.9},{c:`ZW`,n:716,name:`Zimbabwe`,r:`Afrique`,ll:[29.85,-19],k:12.2}],Zn=new Map(`jjazz|Ryo Fukui,93833802,,;Terumasa Hino,190451,,;Masabumi Kikuchi,4655383,,
enka|Hiroshi Itsuki,4897619,,;Rimi Natsukawa,10862752,462537086,;Shinichi Mori,5845959,275368573,;Kenichi Mikawa,389656021,,;Misaki Iwasa,10421698,,;Yuki Maeda,14562731,207350504,;MINA AOE,198715537,,;Aki Yashiro,4026004,103827518,;Fuyumi Sakamoto,243812,335459363,;Ayako Fuji,5563007,,;Takashi Hosokawa,221303325,103899257,;Kaori Mizumori,14852053,,;Hiroshi Miyama,357149362,,;Jiro Atsumi,12832413,,;Natsuko Godai,96413782,,;Masao Sen,6681929,,;Toru Funamura,4465596,,;Takuya Nakazawa,178206147,,;Toshimi Tagawa,230979945,,;Natsumi Kawano,406229962,,;Shoji Koganezawa,258133592,,;AYA SHIMAZU,256890402,,;Midori Oka,208420827,,;Hiroko Asakawa,215069775,,;Yoshio Kimura,4897367,193510659,;Yuki Tokunaga,77661062,,;YUTO TATSUMI,198377967,,;Vanesa Oshiro,215259,,;Yukino Ichikawa,208722077,,;Junko Ishihara,96399272,,
ymo|Yellow Magic Orchestra,5088,,1970.1980.1990;Haruomi Hosono,4457161,,1970.1980.1990;Miharu Koshi,8948792,,1970.1980.1990;Tomo Akikawabaya,10801066,,1970.1980.1990
kankyo|Hiroshi Yoshimura,13480371,,1980.1990;Satoshi Ashikawa,57775132,,1980.1990
jrock|Happy End,853679,,1960.1970.1980.1990.2000.2010.2020;Flower Travellin' Band,264006,,1960.1970.1980.1990.2000.2010.2020;Les Rallizes Denudes,6973369,,1960.1970.1980.1990.2000.2010.2020
noisejp|Merzbow,8583,,1980.1990.2000.2010.2020;Boredoms,5497,,1980.1990.2000.2010.2020;Keiji Haino,1235121,,1980.1990.2000.2010.2020
okinawa|Shoukichi Kina,1361053,,;Rinken Band,120910,,;Rimi Natsukawa,10862752,462537086,
kpop|BTS,6982223,883131348,2010.2020;Hyukoh,6839351,,1990.2000.2010.2020;BLACKPINK,10803980,1141774019,2010.2020;TWICE,161553,1203816887,2010.2020;JENNIE,1228100,913944,2010.2020;EXO,88684,657630070,2010.2020;Kara,70570,385160775,2000.2010;WANNA ONE,13577033,,2010;Red Velvet,338654,906961899,2010.2020;Rm,83448,1439549457,2010.2020;JIN,150688792,1191850724,2010.2020;SUPER JUNIOR,1020444,284066214,2000.2010.2020;2NE1,1492615,329155759,2000.2010.2020;SHINee,1377613,433371033,2000.2010.2020;j-hope,9031142,1354883995,2010.2020;ITZY,3649631,1451964345,2010.2020;aespa,113547672,1540251304,2020;GOT7,6209854,802694659,2010.2020;JIHYO,379431,1071369936,2010.2020;TAEYEON,2562931,435966642,2000.2010.2020;ENHYPEN,113915572,1541011620,2020;TVXQ!,63705822,540125745,2000.2010.2020;LE SSERAFIM,168158797,1616740364,2020;NewJeans,178008437,1635469693,2020;Wonder Girls,410599,289029151,2000.2010.2020;i-dle,15065941,1378887586,2010.2020;MOMO,241671,1666205004,2010.2020;CL,193587,655853528,2000.2010.2020;ATEEZ,49280302,1439301205,2010.2020;TOMORROW X TOGETHER,60552072,1454642552,2010.2020
trot|Crayon Pop,5128105,,;Tae Jin Ah,78719322,,;Lim Young Woong,90171722,,;Park Hyun Bin,101764132,,;SONG GA IN,72991322,,;YOYOMI,14181311,1466012189,;Song Hae,5792825,,;Lee Nan Young,155581202,,;Bae Ho,148729,,;Lee Chanwon,83442912,,;Jeong Kwang-Tae,5632778,,;Shin Yu,4519860,,;Choi Hee Jun,8050403,,;Jin Miryung,74614312,,;So Yumi,78797002,,;Ha Chun Hwa,150318312,,;Shin Mi Rae,116694442,,;Lee Ae Ran,176798407,,;Han Young,3542611,,;Hooni Yongi,14803787,,;Lee Ingwon,96063872,352519292,;Johnny Lee,62352,,;Kim Jeong Gu,153014782,,;Tae.1,57242832,,;Lee Jin Gwan,177627117,,;Lee Hae Ri,64753882,,;Kim Yong Man,104393302,,;Jo eunsae,242645271,,;Yangyang,56654702,,;Ma A Sung,12839475,,
kpsych|Kim Jung Mi,1407434,,;Sanullim,104397342,,
cantopop|Leslie Cheung,79503,,1970.1980.1990.2000.2010.2020;Anita Mui,4189393,,1970.1980.1990.2000.2010.2020;Faye Wong,131693,,1970.1980.1990.2000.2010.2020;Tat Ming Pair,78661,,1980.1990.2000.2010.2020;Hiromi,15354,,2000.2010.2020;C AllStar,5945418,,2000.2010.2020;Freeze,300056,,2000.2010.2020;Viva,128909,,2020;Rammie Guo,149248,,2000.2010.2020
shidaiqu|Zhou Xuan,170554,,
chinarock|Cui Jian,243128,,1980.1990.2000.2010.2020;Tang Dynasty,1302541,,1980.1990.2000.2010.2020;Dou Wei,5328105,,1980.1990.2000.2010.2020;Cold Fairyland,2933441,,2000.2010.2020
mandopop|Teresa Teng,78360,,1970.1980.1990.2000.2010.2020;Jay Chou,69175,,1970.1980.1990.2000.2010.2020;S.H.E,2348,104129527,2000.2010.2020;Power Station,1520903,593436026,1990.2000.2010.2020;Yoga Lin,4987556,436847316,2000.2010.2020;SpeXial,4251737,,2010.2020;Lala Hsu,7041413,387317532,2000.2010.2020;Popu Lady,5201400,,2010.2020;Winnie Hsin,266778,,1980.1990.2000.2010.2020;Sarah Chen,240657,,1970.1980.1990.2000.2010.2020;Bobby Chen,272723,,1970.1980.1990.2000.2010.2020;Hey Girl,1526664,,2000.2010.2020;Chyi Chin,131692,368198804,1980.1990.2000.2010.2020;Tank,114382762,549411173,2000.2010.2020;Xiao Yu,9599456,311541510,2000.2010.2020;Waa Wei,4784381,426913195,2000.2010.2020;Zheng Zhi-Hua,11154650,786431513,1970.1980.1990.2000.2010.2020;Lion,92590,,2010.2020;伍思凯,6029466,,1980.1990.2000.2010.2020;Where Chou,5297976,312520358,1990.2000.2010.2020;Comic Boyz,1400816,,2000.2010.2020;Ukulele,454887,,1990.2000.2010.2020;Twinko,5349552,,2010.2020;Real Huang,264696,,1990.2000.2010.2020;Stella Chang,5455659,,1980.1990.2000.2010.2020;Michelle Pan,264662,152297993,1970.1980.1990.2000.2010.2020;1976,320196,,1990.2000.2010.2020;PER6IX,90468842,,2020;Kevin Lin,4953538,,1980.1990.2000.2010.2020;Vash Hsu,156663192,1603793484,2010.2020
khoomei|The HU,52876842,,;Altan Urag,282923,,;Batzorig Vaanchig,7928168,,
nhacvang|Khanh Ly,4396292,,;Thanh Thuy,863452,,;Trinh Cong Son,4397551,,;Che Linh,4631632,,;Thanh Lan,1015178,,;Hoang Oanh,4396395,,;Duy Khanh,8951438,,;Giao Linh,4075518,,;Hong Van,4993830,,;Carol Kim,10598031,,
lukthung|Sayan Sanya,8743686,,;Siriporn Ampaipong,252254,,;Sornphet Sornsuphan,226769015,803697900,;Seri Rungsawang,4139756,,
molam|Rasmee,9906214,,;Siriporn Ampaipong,252254,,
dangdut|Rhoma Irama,4728609,,1970.1980.1990.2000.2010.2020;Elvy Sukaesih,4736240,,1970.1980.1990.2000.2010.2020;Inul Daratista,4674559,,1970.1980.1990.2000.2010.2020;Detty Kurnia,9857182,,1970.1980.1990.2000.2010.2020;Abiem Ngesti,5700867,,1990.2000.2010.2020;Nella Kharisma,8647884,1027929860,2010.2020;Yan Juneid,13043057,1273725094,1970.1980.1990.2000.2010.2020;Jenita Janet,4905663,,2000.2010.2020;ALAM,394821,,2000.2010.2020;Jacky Zimah,11917919,,1980.1990.2000.2010.2020;David Iztambul,49845882,1452828987,2010.2020;Ona Sutra,4653426,,1980.1990.2000.2010.2020;Aftershine,5501950,,2010.2020;Ovhi Firsty,4726888,634236532,2010.2020;Nada Soraya,4863048,,1970.1980.1990.2000.2010.2020;Wawa Marisa,5463658,,2000.2010.2020;Seruni Bahar,4711329,,2010.2020;Ratna Antika,4702226,,2000.2010.2020;Noer Halimah,4931585,,1970.1980.1990.2000.2010.2020;Arlida Putri,13105751,,2010.2020;Duo Serigala,7624024,,2010.2020;Leo Waldy,2126681,,1970.1980.1990.2000.2010;Edot Arisna,13693541,,2010.2020;Diana Sastra,10788392,,1990.2000.2010.2020;Yeni Inka,86778432,1580343671,2010.2020;Vita Alvia,9985584,1091307613,2010.2020
kroncong|Gesang,555078,,;Waldjinah,4959244,,;Hetty Koes Endang,1208674,,;Waljinah,5608901,160200189,;Sundari Soekotjo,2407701,160200160,;Payung Teduh,7002959,,;Ming Luhulima,6955935,,;TutI Maryati,2407771,,
opm|Freddie Aguilar,116092,,1970.1980.1990.2000.2010.2020;APO Hiking Society,453534,,1970.1980.1990.2000.2010.2020;Eraserheads,14979,,1970.1980.1990.2000.2010.2020;Pilita Corrales,1177344,,1970.1980.1990.2000.2010.2020;Jose Mari Chan,4156837,201055206,1970.1980.1990.2000.2010.2020;Basil Valdez,1137929,,1970.1980.1990.2000.2010.2020;Ace Banzuelo,13361713,1296603463,2010.2020;Arthur Miguel,92863932,,2010.2020;ALLMO$T,49399572,,2010.2020;WAKASA VII,369634282,,2020
malaypop|Amir Yussof,5614598,,
bollywood|Asha Bhosle,73805,,;My Geet AI Beats,285144281,1772169946,
hindustani|Ravi Shankar,2033,13219,;Ali Akbar Khan,106350,1408125472,;Zakir Hussain,1158,,;Ram Narayan,112418,,;Ustad Bismillah Khan,99897,,;Girija Devi,103207,,;Hariprasad Chaurasia,99508,,;Gangubai Hangal,126474,,;Alla Rakha,118655,,;Kishori Amonkar,103821,,;Jasraj,106066,,;Palak Muchhal,1680753,341183555,;Naushad,380610,,;Amjad Ali Khan,98160,,;Bade Ghulam Ali Khan,105952,,;Mallikarjun Mansur,106702,,;Rashid Khan,99726,,;Ghulam Ali,12613,18456274,;Ghulam Mustafa Khan,1055583,,;Kumar Gandharva,101582,,;Nikhil Banerjee,106687,,;Amir Khan,106094,,;Siddheshwari Devi,5615680,,;Pannalal Ghosh,106232,,;Ajoy Chakrabarty,111417,,;Kesarbai Kerkar,106373,,;Richa Sharma,110142,,;Sultan Khan,101691,,;Rasoolan Bai,5615679,,;Brij Bhushan Kabra,106167,,
carnatic|L. Subramaniam,8973,,;Purandara Dasa,3402361,,;Aruna Sairam,98030,,;Devi Sri Prasad,247365,273046345,;Semmangudi Srinivasa Iyer,4284370,,;Vikku Vinayakram,1569359,,;Sheik Chinna Moulana,5652025,,;Mysore Vasudevachar,343697,,;Sid Sriram,1216625,,;Suma Sudhindra,120840,,;Palghat T.S. Mani Iyer,6588243,,;Nedunuri Krishnamurthy,122135,,;Nirmala Rajasekar,3402311,,;Pantula Rama,1645372,,;Shimoga Subbanna,4284903,,;Sripada Pinakapani,10102396,,;T. Brinda,50911522,,;Vandana Srinivasan,2731041,,;Megha,269920,,;Chembai,5701246,,;G. N. Balasubramaniam,105718,,;Bombay Sisters,105571,,;Sanjay Subrahmanyan,107082,,;Sikkil Gurucharan,113180,,;T. K. Murthy,8056873,,;Haricharan,1215220,,;Abhay Jodhpurkar,4898107,,;A. K. C. Natarajan,303267,,;Jayanthi Kumaresh,883261,,;K. S. Narayanaswamy,5834624,,
bhangra|Gurdas Maan,96441,,;Daler Mehndi,16023,,;Malkit Singh,107177,18440776,;Kanika Kapoor,6854503,820888407,;Harshdeep Kaur,70669,266191448,;Jaswinder Brar,2594061,,;Miss Pooja,147420,,;Aman Hayer,323697,,;Sukhbir,113572,,;Ranjit Bawa,5368678,,;Preet Harpal,99514,,;Sukshinder Shinda,99065,,;Nachhatar Gill,99504,,;Mukhtar Sahota,115790,,;Silinder Pardesi,323692,,;Jaidev Kumar,94098,,;Preet Brar,1609793,,;Lehmber Hussainpuri,123089,,
goatrance|Hallucinogen,428521,,1990.2000.2010.2020;Infected Mushroom,1956,,1990.2000.2010.2020
qawwali|Nusrat Fateh Ali Khan,2907,465998,;Sabri Brothers,97308,,;Abida Parveen,93728,,;Amjad Sabri,1407409,,;Aziz Mian,97434,,;Fareed Ayaz,4680498,,;Farrukh Fateh Ali Khan,4932598,,;Ghulam Farid Sabri,4598646,,;Fateh Ali Khan,1479413,,;Maqbool Ahmed Sabri,122239,,;Badar Ali Khan,12578,,;Abdullah Niazi Qawwal,54992802,,
pakpop|Nazia Hassan,106769,,1980.1990.2000.2010.2020;Junoon,15548,,1980.1990.2000.2010.2020;Ali Zafar,190119,,1980.1990.2000.2010.2020;Abrar-Ul-Haq,96489,,1990.2000.2010.2020
baul|Shah Abdul Karim,5181837,,;Momtaz Begum,11099632,,
baila|Wally Bastiansz,115489782,,
nepali|Narayan Gopal,1863491,,;Aruna Lama,1864111,,
afghan|Ahmad Zahir,205422,,;Ustad Mohammad Omar,301962,,;Homayoun Sakhi,109586682,,
shashmaqam|Sevara Nazarkhan,240585,,;Turgun Alimatov,1851051,,;Monâjât Yultchieva,1199298,,
dombra|Ulytau,1486254,,;Roza Rymbaeva,4616243,,
tuva|Huun-Huur-Tu,8084,,;Yat-Kha,8083,,;Sainkho Namtchylak,54743,,
russianrock|DDT,350040,215934500,1980.1990.2000.2010.2020;Земфира,4913467,380174444,1990.2000.2010.2020;Ундервуд,4315717,362306259,1990.2000.2010.2020;The Чиж & Co,5820594,843628594,1990.2000.2010.2020;Смысловые галлюцинации,10918,,1980.1990.2000.2010.2020
estrada|Alla Pugacheva,1025491,,;Muslim Magomayev,5182377,,
arabesk|Orhan Gencebay,113766,,1970.1980.1990.2000.2010.2020;Müslüm Gürses,99563,,1970.1980.1990.2000.2010.2020;Ferdi Tayfur,97092,,1970.1980.1990.2000.2010.2020;Güllü,304663,289377317,1980.1990.2000.2010.2020;Tülay Özer,4323056,,1970.1980.1990.2000.2010;Gülden Karaböcek,299636,274333860,1970.1980.1990.2000.2010.2020;Nalan,301854,,1990.2000.2010.2020;Enver Yılmaz,304649,,1980.1990.2000.2010.2020
turkpop|Tarkan,3254,,1980.1990.2000.2010.2020;Ajda Pekkan,16628,,1980.1990.2000.2010.2020;Aynur Aydın,1643930,518877829,2010.2020;Sinan Özen,299140,,1980.1990.2000.2010.2020;Buray,8409310,608509915,2010.2020;Seden Gürel,96425,,1980.1990.2000.2010.2020;Tülay German,101931,256875326,1980.1990.2000.2010.2020;Yaşar,94825,,1990.2000.2010.2020;Çelik,112182,,1980.1990.2000.2010.2020;Ergüder Yoldaş,5794062,,1980.1990.2000.2010.2020;Emre Kaya,304648,,2000.2010.2020;Zeynep Mansur,1460331,,1990.2000.2010.2020
tarab|Mohammed Abdel Wahab,1241915,,;Abdel Halim Hafez,210960,,
mahraganat|Oka Wi Ortega,13233327,,2000.2010.2020
fairuz|Fairuz,211187,,;Ziad Rahbani,215618,,;Wadih El Safi,1104743,,;Maritta Hallani,13051681,1050544633,;Katia Harb,1449562,931936921,
dabke|Omar Souleyman,397079,,
iraqmaqam|Munir Bashir,1216523,,
persian|Hossein Alizadeh,1156478,86092117,;Kayhan Kalhor,81074,,;Mohammad Reza Shadjarian,4839666,86077445,;Homeyra,1258423,285845026,;Marzieh,1358637,90368195,;Alireza Eftekhari,1233238,122025495,;Shusha Guppy,1307099,,;Ramesh,100054,19653406,;Hamid Hiraad,12743775,1255239387,;Roozbeh Azar,1525228,483339921,;Aliasghar Shahzeidi,55029462,,;Mojtaba Asgari,5807361,,;Ali Master,133666152,1464084788,;Salman Salek,1438042,,;Sina Alam,5217796,506760560,
iranpop|Googoosh,1116739,,;Dariush,119691,,;Ebi,106083,,
mizrahi|Zohar Argov,4134223,,1970.1980.1990.2000.2010.2020;Ofra Haza,64132,,1970.1980.1990.2000.2010.2020;Sarit Hadad,451220,,1990.2000.2010.2020;Omer Adam,3618691,451953510,2000.2010.2020;Eden Ben Zaken,6595470,,2010.2020;Haïm Moshe,307743,,1970.1980.1990.2000.2010.2020;Moshe Peretz,1523810,516575068,2000.2010.2020;Avihu Medina,4162354,,1970.1980.1990.2000.2010.2020;Boaz Sharabi,101354,,1970.1980.1990.2000.2010.2020;Linet,325691,319038277,1980.1990.2000.2010.2020;עדן חסון,11443832,1180539623,2010.2020;Dudu Aharon,4162363,379679286,2000.2010.2020;Pe'er Tasi,7604590,625991443,2000.2010.2020;Itzik Kala,3618561,,1970.1980.1990.2000.2010.2020;Kobi Peretz,11217,,1990.2000.2010.2020;Ishay Levi,5483440,,1970.1980.1990.2000.2010.2020;Ahuva Ozeri,1341915,,1970.1980.1990.2000.2010;Moshik Afia,1804531,,1990.2000.2010.2020;Aviva Avidan,1341160,,1970.1980.1990.2000.2010.2020;Itay Levy,10348162,679531587,2010.2020;Itzik Dadya,6398292,,2000.2010.2020;Agam Buhbut,13201359,868587591,2010.2020;Bustan Abraham,83259,,1990.2000.2010.2020;Kfir Atia,72287122,1007686015,2000.2010.2020;Shar-el,1803911,,1990.2000.2010.2020;Avi Sinuani,4162357,,1980.1990.2000.2010.2020;Maor Edri,8351404,,2000.2010.2020;Yaniv Ben Mashiach,3618601,,1990.2000.2010.2020;Liran Aviv,4907701,,2010.2020;Chaim Israel,3210631,,1990.2000.2010.2020
amman|Autostrad,1101418,,2000.2010.2020;El Morabba3,3984461,,2000.2010.2020;Jadal,1251828,,2000.2010.2020
saudi|Abadi Al Johar,135618762,,
khaleeji|Nawal El Kuwaitia,229465965,,;Nabeel Shuail,113756,,
yemen|Abu Bakr Salem,114571,,;A-wa,8475842,,
georgia|Hamlet Gonashvili,207681,,;Trio Mandili,8730264,,;Ensemble Basiani,4500211,,
duduk|Djivan Gasparyan,253339,,;Arto Tunçboyacıyan,648901,,;Tigran Hamasyan,150420,,;Djivan Gasparyan,253339,,;Anahit Papayan,6321830,,
mugham|Alim Qasimov,1669845,,;Aziza Mustafa Zadeh,6164,,;İlkin Dövlətov,268545582,,;Arif Babayev,5451715,,;Habil Aliyev,117937,4660800,;Ramiz Guliyev,5531608,1618257778,;Islam Rzayev,7918710,,;Teymur Mustafayev,5451714,,;Məhəbbət Kazımov,115361942,,;Elçin Həşimov,104050742,,;Humay Qədimova,155826392,,;Sakhavat Mammadov,65286362,1461908783,;Elçin Hüseynov,13591221,,;Rəvanə Qurbanova,209300117,1681996820,
chanson|Serge Gainsbourg,1007,,;Barbara,3590,,;Jacques Brel,1560,,;Joe Dassin,2636,27541729,;Georges Brassens,671,13452274,;Isabelle Aubret,143987,15192119,;Léo Ferré,1626,13501672,;Frida Boccara,152262,,;Jean Ferrat,3925,,;Michèle Arnaud,84516,,;Michel Berger,4594,,;Pierre Bachelet,7537,,;Claude Nougaro,1423,14763619,;Guy Béart,166096,,;Richard Anthony,7139,,;Calogero,29,14959299,;Marcel Amont,131593,,;Gérard Lenorman,4674,15549307,;Hugues Aufray,3194,13502245,;Véronique Sanson,6263,14750172,;Michel Polnareff,1803,19074438,;Jean Philippe,1048331,,;Alain Barrière,13997,6817343,;-M-,867,7003061,;Maxime Le Forestier,3192,14785967,;Anne Sylvestre,55015,,;Michel Fugain,2900,,;Laurent Voulzy,439,20748942,;Claude Lombard,3652871,,;Didier Barbelivien,55755,,
yeye|Françoise Hardy,4676,,;Sylvie Vartan,11440,,;Eddie Barclay,87946,,;Les Parisiennes,146399,,
rapfr|IAM,48,,1990.2000.2010.2020;Suprême NTM,752,,1990.2000.2010.2020;MC Solaar,63,,1990.2000.2010.2020;Booba,390,26485617,1990.2000.2010.2020;Sinik,751,41864733,1990.2000.2010.2020;PNL,1519461,370571621,2010.2020;L'Algérino,13501,,1990.2000.2010.2020;Médine,14289,219204820,1990.2000.2010.2020;Saïan Supa Crew,234,,1990.2000.2010.2020;Lomepal,5111084,609909194,2010.2020;Gradur,5876247,,2010.2020;Freeze Corleone,13755123,1281039362,2000.2010.2020;Mafia K'1 Fry,12986,,1990.2000.2010.2020;STUPEFLIP,939,19333119,2000.2010.2020;Shurik'n,1798,17656303,1990.2000.2010.2020;SCH,162665,252981331,2000.2010.2020;Ninho,5542343,320366644,2010.2020;Tayc,12526056,1240753121,2010.2020;Chilla,4121259,1147222491,2010.2020;Alpha Wann,4428187,458552235,2000.2010.2020;Imen Es,49569672,1420761903,2010.2020;Gazo,8873540,1039356043,2010.2020;Tiakola,13918545,1334731593,2010.2020;kamelancien,13382,79400244,1990.2000.2010.2020;Barack Adama,4432583,504848557,2000.2010.2020;Dadoo,2539,,1990.2000.2010.2020;Fababy,1435566,,2000.2010.2020;Franglish,10695573,1133992199,2010.2020;Jok'air,4907510,527379198,2000.2010.2020;Zola,13962203,1367253654,2010.2020
manouche|Django Reinhardt,1609,104576,;Stéphane Grappelli,15323,,;Biréli Lagrène,8567,,;Didier Lockwood,75591,,;Richard Galliano,7888,,;Quintette Du Hot Club De France,87153,,;Babik Reinhardt,78262,,;Christian Escoudé,78808,,;Raphael Fays,86667,,;David Reinhardt,330775,,;Dorado Schmitt,68700,271644623,;Diego Imbert,288899,,;Tchan-tchou Vidal,56350,,;Coco Briaval,2582961,,;Steeve Laffont,197693,,;Frédéric Belinsky,2205621,,;Samy Daussat,5040516,,;Christine Tassan,14194549,1529951538,;Frank Anastasio,4839659,,
musette|Gus Viseur,80602,,;Tony Murena,85613,,;Jo Privat,85617,,;Yvette Horner,70293,,
coldwave|Asylum Party,4636146,,1970.1980;Trisomie 21,55287,,1970.1980;Die Form,8037,,1970.1980;Opera Multi Steel,1275748,,1980
zouk|Kassav',16242,15532121,1980.1990.2000.2010.2020;Jocelyne Béroard,55790,,1980.1990.2000.2010.2020;Zouk Machine,3184,,1980.1990.2000.2010.2020;La Compagnie Créole,4667,78950408,1980.1990.2000.2010.2020;Kaysha,741,,1990.2000.2010.2020;Francky Vincent,5609,,1980.1990.2000.2010.2020;Kalash,73018,,2000.2010.2020;Patrick Saint-Eloi,58880,,1980.1990.2000.2010;Jennifer Dias,537303,,2000.2010.2020;Fanny J,73441,,2000.2010.2020;Experience 7,452615,,1980.1990.2000.2010.2020;Soumia,85003,,1990.2000.2010.2020;Gilles Floro,57021,204348702,1980.1990.2000.2010.2020;Jocelyne Labylle,83134,,1990.2000.2010.2020;Medhy Custos,13341,,1990.2000.2010.2020;Perle Lama,142313,,2000.2010.2020;Christiane Vallejo,148869,,1980.1990.2000.2010.2020;Eddy Miath,144671,,1980.1990.2000.2010.2020;Eric Brouta,367292,,1980.1990.2000.2010;Harry Diboula,17024,,1990.2000.2010.2020;Jane Fostin,55392,32731033,1980.1990.2000.2010.2020;Jean-claude Naimro,58881,,1980.1990.2000.2010.2020;Jean-michel Rotin,84945,,1980.1990.2000.2010.2020;Jean-philippe Marthely,57018,,1980.1990.2000.2010.2020;Joyeux de Cocotier,1915321,,1980.1990.2000.2010.2020;Leila Chicot,85131,129978372,1990.2000.2010.2020;Richard birman,150356,,1980.1990.2000.2010.2020;Sonia Dersion,17194,,1990.2000.2010.2020;Claude Vamur,12620,,1980.1990.2000.2010.2020;Célia Delver,259830,,1990.2000.2010.2020
maloya|Danyel Waro,15624,,;Firmin Viry,1530657,,;Christine Salem,1449671,,;Davy Sicard,66542,,;René Lacaille,605795,,;Tiloun,4410227,,;Meddy Gerville,355741,,;Michou,441183,,;Maya Kamaty,4935263,,;Ziskakan,55617,,;Alain Péters,171327,299024947,;Francoise Guimbert,6871635,,;Jean-pierre Boyer,56464,,;Ann O'aro,50958062,,;Lindigo,158194,,;Gramoun Bébé,171144,,;Lo Rwa Kaf,661959,,;Michel Admette,646676,,;Nathalie Natiembé,70951,,;Ti-Fred,6473735,,;Benjam,377960,,;Frédéric Joron,1419010,,;Gwendoline Absalon,9175764,,;Zanmari Baré,5351421,,;Maximin Boyer,6667680,,;Tapok,68966,,;Zong,58338,,;Grèn Sémé,1631192,,;Gramoun Sello,440312,,;Jako Maron,810946,,
ukrock|The Kinks,1415,,;The Rolling Stones,11,,;David Bowie,997,,
ukelectro|808 State,4960,,1980.1990.2000.2010;The Chemical Brothers,81,,1980.1990.2000.2010;Orbital,3065,,1980.1990.2000.2010
britpop|Blur,743,528564,1990;Oasis,927,512633,1990;Pulp,2003,312518,1990
punkuk|The Clash,2,,1970.1980;Buzzcocks,2485,,1970.1980
postpunk|Joy Division,1249,,1970.1980;The Fall,10735,,1970.1980
grime|Dizzee Rascal,2388,3028529,2000.2010.2020;Wiley,2370,7057897,2000.2010.2020;Skepta,432022,167376669,2000.2010.2020
dnb|Roni Size,3618,,1990.2000.2010.2020;Goldie,5523,,1990.2000.2010.2020;LTJ Bukem,3619,,1990.2000.2010.2020
triphop|Massive Attack,612,526404,1990.2000.2010.2020;Tricky,1541,,1990.2000.2010.2020
dubstep|Skream,198649,255055183,2000.2010.2020;Burial,6281,468355684,2000.2010.2020;Benga,300357,,2000.2010.2020
idm|Aphex Twin,580,933316773,1990.2000.2010.2020;Autechre,6374,,1990.2000.2010.2020;Boards of Canada,1098,2989314,1990.2000.2010.2020
nwobhm|Black Sabbath,647,,1970.1980.1990.2000.2010.2020;Judas Priest,533,,1970.1980.1990.2000.2010.2020;Iron Maiden,931,546381,1970.1980.1990.2000.2010.2020
shoegaze|my bloody valentine,2465,206711,1980.1990;Slowdive,2021,528315,1980.1990;Ride,1303,496692,1980.1990
britfolk|Nick Drake,2062,,1960.1970.1980.1990.2000.2010.2020;Fairport Convention,74254,,1960.1970.1980.1990.2000.2010.2020;Pentangle,108402,,1960.1970.1980.1990.2000.2010.2020
asianunder|Talvin Singh,4991,,1990.2000.2010.2020;Asian Dub Foundation,1422,,1990.2000.2010.2020
welsh|Super Furry Animals,5921,,1990.2000.2010.2020;Manic Street Preachers,2498,,1990.2000.2010.2020;Gorky's Zygotic Mynci,5104,,1990.2000.2010.2020
glasgow|Orange Juice,6390,,1980.1990.2000.2010.2020;Belle and Sebastian,887535,,1980.1990.2000.2010.2020;Teenage Fanclub,2821,,1980.1990.2000.2010.2020
irishtrad|The Chieftains,3332,,;The Dubliners,3786,484873,;Planxty,103645,78429331,;Dervish,98273,155907700,;Luke Kelly,126380,,;Wolfe Tones,85146,,;John Sheahan,4311930,,;Seán Cannon,4311929,,;Patsy Watchorn,93955,,;Aimee Banks,14086959,,;Lankum,13157879,,;Johnny McEvoy,116353,,;Mícheál Ó Súilleabháin,211327,,;Iarla Ó Lionáird,211033,,;We Banjo 3,5010625,,;The Mary Wallopers,74582192,1480009717,;Brigid Mae Power,10312926,,;Grooveline,1105155,1542256011,;SexyTadhg,252164382,1727716818,;Radie Peat,13433621,,;Oisin,108394,,
technode|Basic Channel,180051,,1980.1990.2000.2010.2020;Ellen Allien,2031,,1990.2000.2010.2020;Paul Kalkbrenner,6377,,1980.1990.2000.2010.2020;Sven Väth,6567,,1980.1990.2000.2010.2020;Boris Brejcha,133863,202970860,2000.2010.2020;DJ Hell,146696,7283002,1980.1990.2000.2010.2020;Westbam,15813,,1980.1990.2000.2010.2020;Boys Noize,9907,,2000.2010.2020;Modeselektor,573,79932122,1990.2000.2010.2020;Zombie Nation,2603,,1990.2000.2010.2020;Ricardo Villalobos,13763,,1990.2000.2010.2020;Moritz von Oswald,202217,,1990.2000.2010.2020;DJ Quicksilver,3067,,1990.2000.2010.2020;Hardfloor,10152,,1990.2000.2010.2020;Jam & Spoon,137,13432262,1990.2000.2010.2020;Alec Empire,9902,,1990.2000.2010.2020;Darren Emerson,396064,,1980.1990.2000.2010.2020;Monika Kruse,181167,,1990.2000.2010.2020;Oliver Lieb,15256,,1980.1990.2000;DJ Dean,6656,,1990.2000.2010.2020;Robert Babicz,63380,,1990.2000.2010.2020;MEUTE,9686854,1074700244,2010.2020;Aérea Negrot,712350,,2000.2010.2020;Royal Gigolos,437,,2000.2010.2020;Dr. Motte,4457348,,1980.1990.2000.2010.2020;le Shuuk,161551,292061424,2000.2010.2020;Oliver Huntemann,292291,,1980.1990.2000.2010.2020;Members of Mayday,3722,,1990.2000.2010.2020;Ben Klock,178264,,1990.2000.2010.2020;Marek Hemmann,277650,,1990.2000.2010.2020
ndw|Nena,2211,,1980;Ideal,104352232,,1980;Peter Schilling,2488,40633216,1970.1980;Fehlfarben,67148,,1970.1980;Extrabreit,16454,,1970.1980;Der Plan,184338,,1970.1980
schlager|Udo Jürgens,70292,,;Roland Kaiser,70387,,;Helene Fischer,215668,,;Nicole,69904,,;Andrea Berg,16317,,;Ireen Sheer,81211,13498087,;Michelle,5645,4580770,;Lena Valaitis,17223,28097989,;Lou,129712,,;Tony Marshall,76956,16229114,;Andrea Jürgens,75452,17838470,;Costa Cordalis,76397,14662589,;Cindy & Bert,272520,,;Michael Holm,71195,14428311,;Kristina Bach,71177,15809797,;Werner Müller,80774,,;Michael Wendler,16674,56839534,;Bläck Fööss,5770,44827285,;Henry Valentino,142537,32950296,;Andreas Martin,70472,16304057,;Edina Pop,203079,,;Margot Hellwig,196640,,;Höhner,13585,,;Die Flippers,16899,18934574,;Andreas Holm,77216,,;Diana Sorbello,134751,,;Daniela Alfinito,364135,299818082,;Eberhard Hertel,78922,,;Wolkenfrei,4995016,674057363,;Martin Mann,450054,,
eurodance|Snap!,126,41892336,1990;Culture Beat,3182,,1990;La Bouche,6346,,1990;Dieter Bohlen,69949,2627866,1990;Blue System,13547,,1990;Mr. President,134,,1990;A Touch Of Class,77000,190723073,1990;Captain Jack,3668,72551112,1990;U96,4135,14387602,1990;E-Rotic,2958,14608962,1990;Fragma,8238,64970583,1990;Masterboy,1468,,1990;MAXX,1120023,,1990;666,41,68166258,1990;Fun Factory,2418,192627475,1990;Sin With Sebastian,14804,,1990;Yanou,152237,,1990;Captain Hollywood Project,12023,,1990;Pulsedriver,772,,1990;Bass Bumpers,86552,,1990;Loft,4486,,1990;Milk & Sugar,9961,16996830,1990;Centory,9406,,1990;Chyp-Notic,450576,,1990;Taboo,65176,,1990
gabber|Neophyte,58372,,1990.2000.2010.2020;DJ Paul Elstak,1218733,24044627,1990.2000.2010.2020;Korsakoff,468074,,2000.2010.2020;Gabber Piet,4944664,,1990.2000.2010.2020;Day-Mar,789185,,2000.2010.2020;Kasparov,1203864,,1990.2000.2010.2020
trancenl|Tiësto,434,,1990.2000.2010.2020;Armin van Buuren,10620,17976294,1990.2000.2010.2020;Ferry Corsten,4352,,1990.2000.2010.2020;Richard Durand,295935,209775796,2000.2010.2020;Jorn Van Deynhoven,470519,,2000.2010.2020
newbeat|Confetti's,86531,,1980.1990;Erotic Dissidents,1003173,,1980.1990
swisselectro|Yello,3353,,1970.1980.1990.2000.2010.2020;Grauzone,9570,,1970.1980.1990.2000.2010.2020;The Young Gods,4274,,1970.1980.1990.2000.2010.2020
austropop|Falco,8803,,1970.1980.1990.2000.2010.2020;Wolfgang Ambros,71859,,1970.1980.1990.2000.2010.2020;Rainhard Fendrich,69930,,1970.1980.1990.2000.2010.2020;Voodoo Jürgens,10384022,1450978470,2000.2010.2020;4xang,170272097,,1990.2000.2010.2020;Pauls Jets,15162853,1403090655,2010.2020
viennadub|Kruder & Dorfmeister,2612,,1990.2000.2010.2020;Parov Stelar,3452,62288424,1990.2000.2010.2020;Waldeck,8106,,1990.2000.2010.2020;Tosca,2044,,1990.2000.2010.2020
italia|Ennio Morricone,1536,,;Piero Umiliani,4916,,;Mina,9492,,
canzone|Fabrizio De André,3164,,;Lucio Battisti,3305,,;Paolo Conte,635,,
italodisco|Gazebo,8804,,1980;Righeira,4332,17049862,1980;Baltimora,12794,42176775,1980;Raf,7369,,1980;Matia Bazar,10261,,1970.1980;La Bionda,1164,,1970.1980;Koto,9229,,1980;Radiorama,83036,,1980;Albert One,379973,,1970.1980;Kano,7659574,,1970.1980;Silver Pozzoli,375435,,1980;Gary Low,86529,,1980;My Mine,260233,,1980;Baby's Gang,12993,,1980;Pink Project,422692,,1980;Mr. Flagio,10950410,,1980
napoli|Roberto Murolo,83238,,;Renato Carosone,64635,,;Pino Daniele,64816,,;Natale Galletta,78481,,;Eugenio Bennato,72218,,;Mauro Nardi,78521,,;Tony Tammaro,4787329,,;Nuova Compagnia Di Canto Popolare,12751,,;Tony Marciano,111172,,;Tamburi Del Vesuvio,10144734,,;Le Piccole Ore,103370,,
tarantella|Canzoniere Grecanico Salentino,281732,,;Officina Zoè,391610,,;Antonio Infantino,60306,,;Nuova Compagnia Di Canto Popolare,12751,,
flamenco|Paco de Lucía,3293,,1970.1980.1990.2000.2010;Camarón de la Isla,7768,,1970.1980.1990.2000.2010.2020;Lole y Manuel,12497,,1970.1980.1990.2000.2010.2020;Las Ketchup,4312,525316,2000.2010.2020;Azúcar Moreno,77176,15411979,1980.1990.2000.2010.2020;Remedios Amaya,77276,,1970.1980.1990.2000.2010.2020;Vicente Amigo,4902,,1980.1990.2000.2010.2020;Carmen Linares,134094,,1970.1980.1990.2000.2010.2020;Enrique Morente,77291,,1970.1980.1990.2000.2010;Mala Rodríguez,15373,3181420,1990.2000.2010.2020;Chambao,6623,,2000.2010.2020;Lola Indigo,48765861,1408847364,2010.2020;Tomatito,75091,,1970.1980.1990.2000.2010.2020;Paco Peña,95401,,1970.1980.1990.2000.2010.2020;Niña Pastori,11980,27407782,1990.2000.2010.2020;Martirio,250899,,1970.1980.1990.2000.2010.2020;Antonio Carbonell,1428559,,1990.2000.2010.2020;Manolo Sanlucar,75277,,1970.1980.1990.2000.2010.2020;Miguel Poveda,253903,,1990.2000.2010.2020;Dolores Vargas,877038,,1970.1980.1990.2000.2010.2020;Paco Cepero,159017,,1970.1980.1990.2000.2010.2020;María Peláe,13327367,,2010.2020;Jorge Pardo,15446,,1970.1980.1990.2000.2010.2020;Juan Martin,251691,,1970.1980.1990.2000.2010.2020;Manuel Agujetas,1710804,,1970.1980.1990.2000.2010.2020;Gerardo Nuñez,65348,,1980.1990.2000.2010.2020;El Lebrijano,74385,,1970.1980.1990.2000.2010.2020;Javier Ruibal,125989,,1970.1980.1990.2000.2010.2020;El Cabrero,153735,,1970.1980.1990.2000.2010.2020;Nino Josele,70278,,1990.2000.2010.2020
rumbacat|Peret,14540,,;Los Manolos,77274,,;La Pegatina,299712,,;Ladilla Rusa,12621593,,;La Cabra Mecánica,66403,,;Azucarillo Kings,106396,,;Argentina Coral,360495,,;Svetlana,295564311,1599351431,;La Banda del Panda,4690199,,;Gertrudis,102620,,;Xanguito,12797167,1270662623,;Serko,8308166,314375722,;Landry el rumbero,1445817,,
movida|Alaska Y Dinarama,242244,,1970.1980;Radio Futura,4802,,1970.1980;Nacha Pop,4788,,1970.1980
galicia|Carlos Núñez,7489,,;Milladoiro,248955,,;Mercedes Peón,348455,,;Uxía,174898,,
fado|Amália Rodrigues,5005,,;Carlos Do Carmo,55354,18401377,;Mariza,16455,,;Ana Moura,314634,,;Cristina Branco,4684,14968821,;Paulo De Carvalho,123002,,;Linda de Suza,273719,293259234,;Katia Guerreiro,94047,41674224,;Carminho,638273,,;Celeste Rodrigues,337776,,;Mafalda Arnauth,242045,,;Deolinda,99991,,;Camané,211401,,;Antonio Zambujo,56103,189688500,;Argentina Santos,1330483,,;Gisela João,4843819,,;Adriano Correia De Oliveira,449307,,;Raquel Tavares,396785,,;Cuca Roseta,1204719,,;Lula Pena,1368925,,;Maria Teresa De Noronha,83202,,;António Chainho,1425300,,;A Naifa,113860,,;Fernando Machado Soares,314729,,;Júlio Resende,1333212,,;Joana Amendoeira,93628,,;Maria José Valério,4149056,,;Joao Braga,85887,,;Armandinho,12941,,;Beatriz Da Conceiçao,453350,,
rebetiko|Markos Vamvakaris,78273,,;Rosa Eskenazi,551303,,;Vassilis Tsitsanis,77706,,;Roza Eskenazy,435998,68839092,;Sotiria Bellou,125038,,;Dimitrios Semsis,250648082,,;Marika Ninou,80832,,;Anestis Delias,1320133,,;Manolis Chiotis,740599,,;Yannis Papaioannou,1306856,,;Giovan Tsaous,4247579,,;Michalis Genitsaris,78275,,;Spyros Peristeris,1306857,157147540,;Antonis Diamantidis,4178447,,;Kostas Roukounas,584465,,;Grigoris Asikis,1320172,,;Stelios Perpiniadis,4519637,,;Loukas Daralas,584466,,;Stella Haskil,1306493,,;Giorgos Mitsakis,584071,,;Dimitris Gogos,1306396,,;Prodromos Tsaousakis,241049,,;Mary Linda,1643408,211306556,;Voula Gika,1480210,,;Kostas Kaplanis,584464,,;Ioanna Georgakopoulou,1306492,,;Ria Kourti,375500,,;Rena Dalia,1320674,,;Kostas Papadopoulos,70223,,;Odysseas Moschonas,1307813,263430222,
entechno|Manos Hadjidakis,80554,,;Maria Farantouri,153127,,;Haris Alexiou,80597,39701368,;Dionysis Savvopoulos,80921,,;Nikos Papazoglou,100348,,;Giannis Parios,374993,,;Fivos Delivorias,69870,172421960,;Melina Aslanidou,70468,17794419,;Kostas Chatzis,112264,270669503,;Giorgos Chatzinasios,281256,31364922,;Chronis Aidonidis,1321949,,;Stamatis Kraounakis,70101,,;Sokratis Malamas,100336,,;Miltos Pashalidis,241692,363412295,;Giorgos Karadimos,329848,,;Christos Thivaios,375264,106100891,;Thanasis Gkaifyllias,12536706,,;Haris & Panos Katsimihas,136689,26390490,;Sofia Papazoglou,79986,,;Andreas Katsigiannis,375506,208435051,;Giannis Vardis,112433,,;Lakis Chalkias,116196,,;Nikos Zoudiaris,374970,,;Stathis Drogosis,240292,,;Penny Baltatzi,5515647,,;Dimitris Kanellos,378682,,;Dimitris Mystakidis,516276,377822252,;Dimitris Zervoudakis,243369,,;Elena Leoni,153794282,,;Giorgos Papachristoudis,206984847,1689847440,
nordic|ABBA,180,,1970.1980.1990.2000.2010.2020;Roxette,1755,,1970.1980.1990.2000.2010.2020;Robyn,2648,,1970.1980.1990.2000.2010.2020
melodeath|At the Gates,5581,57658038,1990.2000.2010.2020;In Flames,120,15866128,1990.2000.2010.2020;Dark Tranquillity,3561,18243687,1990.2000.2010.2020;Arch Enemy,1392,18098340,1990.2000.2010.2020;Amon Amarth,6065,54261107,1990.2000.2010.2020;Soilwork,1786,6767103,1990.2000.2010.2020;Amaranthe,807296,421114522,2000.2010.2020;Dissection,7372,,1990.2000;Hypocrisy,3023,15788810,1990.2000.2010.2020;Sonic Syndicate,14973,80083126,2000.2010.2020;Scar Symmetry,65412,81695527,2000.2010.2020;Avatar,114366,187616241,2000.2010.2020;Niklas Sundin,4599607,,1990.2000.2010.2020;Nightrage,101130,19092957,2000.2010.2020;Dimension Zero,14643,,1990.2000.2010.2020;The Unguided,1669637,,2010.2020;The Halo Effect,149492812,1592180647,2020;Carnal Forge,161210,,1990.2000.2010.2020;Darkane,66735,,1990.2000.2010.2020;In Mourning,789040,272340162,2000.2010.2020;Skyfire,1090019,,1990.2000.2010.2020;Anders Björler,4601994,,1990.2000.2010.2020;Solution .45,1475744,,2000.2010.2020;One Man Army And The Undead Quartet,65414,,2000.2010.2020;Christian Älvestam,4429776,,1990.2000.2010.2020;Unanimated,1695980,,1990.2000.2010.2020;Peter Dolving,3912581,,1990.2000.2010.2020;Zonaria,155568,261989161,2000.2010.2020;This Ending,428403,,2000.2010.2020;Centinex,327867,,1990.2000.2010.2020
blackmetal|Darkthrone,7641,,1990.2000.2010.2020;Mayhem,6696,,1990.2000.2010.2020
ecmjazz|Jan Garbarek,7706,,1970.1980.1990.2000.2010.2020;Terje Rypdal,5149,,1970.1980.1990.2000.2010.2020;Nils Petter Molvær,76613,,1970.1980.1990.2000.2010.2020
bergen|Röyksopp,480,,1990.2000.2010.2020;Annie,576,,1990.2000.2010.2020
danishindie|Mew,2160,,1990.2000.2010.2020;Efterklang,7256,,1990.2000.2010.2020;Kashmir,4041,,1990.2000.2010.2020
suomirock|Hanoi Rocks,77982,,1980.1990.2000.2010.2020;HIM,1071,,1980.1990.2000.2010.2020;Eppu Normaali,211201,74323563,1980.1990.2000.2010.2020;YO,132118182,80716382,1980.1990.2000.2010.2020;Popeda,241068,74611549,1980.1990.2000.2010.2020;Juice Leskinen Grand Slam,4313002,,1980.1990.2000.2010.2020
fintango|Olavi Virta,249669,,;Reijo Taipale,69725,,;Eino Gron,243491,,
iceland|Björk,630,,1980.1990.2000.2010.2020;Sigur Rós,1417,,1980.1990.2000.2010.2020;múm,1672,,1980.1990.2000.2010.2020
estonia|Arvo Pärt,1613,,1970.1980.1990.2000.2010.2020;Veljo Tormis,2012671,,1970.1980.1990.2000.2010.2020
latvia|Raimonds Pauls,96930,,1970.1980.1990.2000.2010.2020;Prāta Vētra,103210,,1970.1980.1990.2000.2010.2020;Laima Vaikule,4658413,,1970.1980.1990.2000.2010.2020
vilnius|Vladimir Tarasov,1045258,,1970.1980.1990.2000.2010.2020
polishjazz|Tomasz Stanko,79685,,;Zbigniew Namysłowski,6304440,,
discopolo|Marcin Miller,4095768,,1990.2000.2010.2020;Toples,5883597,,1990.2000.2010.2020;domiNo,7549,,1990.2000.2010.2020;Top One,1158465,,1990.2000.2010.2020;Tomasz Niecik,7294754,954818004,2000.2010.2020;Classic,249171,,1990.2000.2010.2020;Skaner,5547631,,1990.2000.2010.2020;Milano,189989,,1990.2000.2010.2020
czpop|Karel Gott,79674,,;Helena Vondrackova,194231,,;Olympic,1335285,,
slovpop|Elán,5529583,,1970.1980.1990.2000.2010.2020;Marika Gombitová,1515311,,1970.1980.1990.2000.2010.2020;Miroslav Žbirka,1514381,,1970.1980.1990.2000.2010.2020
tanchaz|Muzsikas,372004,,1970.1980.1990.2000.2010.2020;Márta Sebestyén,4089,,1970.1980.1990.2000.2010.2020;Kálmán Balogh,518044,,1970.1980.1990.2000.2010.2020
lautari|Taraf de Haïdouks,10097,63357674,;Fanfare Ciocarlia,169931,,;Mahala Rai Banda,258646,,;Grigoras Dinicu,1322736,,;Tzanca Uraganu,8951156,,;Nelu Ploiesteanu,74287,,
rominimal|Rhadoo,504889,,2000.2010.2020;Petre Inspirescu,1366667,,2000.2010.2020;Raresh,432774,,2000.2010.2020
bgvoices|Le Mystère Des Voix Bulgares,148984,,;Ivo Papasov,516831,,;Valya Balkanska,1229475,,
chalga|Azis,356996,,1990.2000.2010.2020;Preslava,6937433,,2000.2010.2020;Sofi Marinova,182304,,1990.2000.2010.2020;Anelia,11979660,,2000.2010.2020;Galena,5195381,,2000.2010.2020;Desi Slava,11190584,355854717,1990.2000.2010.2020;Ivana,817030,,1990.2000.2010.2020;Gergana,56772992,,2000.2010.2020;Malina,2159021,,2000.2010.2020;Emanuela,290939,328119421,2000.2010.2020;Toni Storaro,1422393,,2000.2010.2020;Alisia,166310,,2000.2010.2020;Krum,1418014,,2000.2010.2020;Reni,1000573,,1990.2000.2010.2020;Galin,11200218,509475381,2010.2020;Teodora,51907152,,2000.2010.2020;Tzvetelina,9047698,,1990.2000.2010.2020;Tanya Boeva,400985,,1990.2000.2010.2020;Valia,5187819,,2000.2010.2020;Dimana,7216824,,2000.2010.2020;Silvia,874487,,1990.2000.2010.2020;Yanitsa,1466710,,2000.2010.2020;LUNA,113877532,,1990.2000.2010.2020;Vanya,537805,,2010.2020;Esil Duran,122885032,,1990.2000.2010.2020;Veronika,604982,,2000.2010;Emi Stambolova,356880,,1990.2000.2010.2020;AMET,53252232,,1990.2000.2010.2020;Magda,91433,,2000.2010.2020;Nelina,1250960,,1990.2000.2010.2020
turbofolk|Ceca,16554,,1990.2000.2010.2020;Lepa Brena,1128796,,1990.2000.2010.2020;Dragana Mirkovic,1118651,,1990.2000.2010.2020;Jelena Karleusa,103421,276663819,1990.2000.2010.2020;Milan Stankovic,1397506,,2000.2010.2020;Seka Aleksic,1095291,309535625,2000.2010.2020;Indira Radic,1388925,,1990.2000.2010.2020;Neda Ukraden,356932,,1990.2000.2010.2020;Stoja,1085507,272347862,1990.2000.2010.2020;Sinan Sakic,1385805,396338800,1990.2000.2010;Dara Bubamara,1388929,,1990.2000.2010.2020;Aca Lukas,553740,309427432,1990.2000.2010.2020;Viki Miljkovic,1388932,1143487193,1990.2000.2010.2020;Mile Kitic,1119010,310363401,1990.2000.2010.2020;Miroslav Ilic,432917,288032548,1990.2000.2010.2020;Nedeljko Bajic Baja,804969,,1990.2000.2010.2020;Vesna Zmijanac,1388926,,1990.2000.2010.2020;Tanja Savic,1388965,,2000.2010.2020;Goga Sekulic,1159581,,2000.2010.2020;Sandra Afrika,5170846,417977064,2000.2010.2020;Lepi Mica,4890528,,1990.2000.2010.2020;Milica Todorovic,1397522,,2000.2010.2020;Mina Kostic,1397519,,2000.2010.2020;Zlata Petrovic,1388955,,1990.2000.2010.2020;Marta Savic,1385833,352384466,1990.2000.2010.2020;Breskvica,73119332,1478616969,2010.2020;Slađa Delibašić,1560979,,1990.2000.2010.2020;đani,9280570,,1990.2000.2010.2020;Aco Pejovic,810381,391928556,2000.2010.2020;Goca Bozinovska,1385830,,1990.2000.2010.2020
guca|Boban Markovic,182309,,;Goran Bregović,640,,;Fejat Sejdic,4308896,,
klapa|Klapa Cambi,321778,,;Klapa Intrade,321784,,;Oliver Dragojevic,321900,1499026496,;KLAPA SAGENA,4652957,,
laibach|Laibach,3551,19515616,1980.1990.2000.2010.2020;Borghesia,261127,,1980.1990.2000.2010.2020;Pankrti,1552006,,1980.1990.2000.2010.2020
sevdah|Safet Isovic,3631371,291506254,;Himzo Polovina,1686502,,;Damir Imamovic,436339,,;Hanka Paldum,99871,259999677,;Sabahudin Kurt,11428580,807802748,;Mostar Sevdah Reunion,263233,,;Zaim Imamović,4125324,,;Al Dino,1397527,,;Armin Muzaferija,4313072,,;Rade Jovanovic,4877091,,;DIVANHANA,463480,771585701,;Hasiba Agic,4800856,,;Alma Subašić,142719862,,;Vinko Brnada,1397476,,
skopje|Esma Redžepova-Teodosievska,10173584,62208061,;Ferus Mustafov,182302,,;Toše Proeski,112104,,;Kočani Orkestar,11640,,;Ajnur Serbezovski,4859602,659289646,
isopoly|Saz'iso,13275393,,;Eli Fara,4031730,,
kyiv|Okean Elzy,796042,,1990.2000.2010.2020;DakhaBrakha,5492952,,1990.2000.2010.2020;Go_A,11498862,,1990.2000.2010.2020
minsk|Super Besse,7792564,,2000.2010.2020;Nurnberg,1054675,1506273916,2010.2020
moldova|O-Zone,22,,2000.2010.2020;Zdob şi Zdub,466643,,2000.2010.2020
hiphop|Public Enemy,3233,,1980.1990.2000;A Tribe Called Quest,1862,1587965,1980.1990.2000;Nas,73,,1980.1990.2000;Beastie Boys,194746,1971863,1980.1990.2000;Missy Elliott,91,162802,1980.1990.2000;will.i.am,10226,3495273,1980.1990.2000;Macklemore,152291,283347662,2000;TLC,183,17360,1990.2000;G-Unit,2544,,1990.2000;Lupe Fiasco,5047,2851441,2000;DJ Shadow,1214,133086,1980.1990.2000;Lloyd Banks,737,5499815,1990.2000;Afroman,3335,88434,1990.2000;Ghostface Killah,2528,462455,1990.2000;Swizz Beatz,15383,1244409,1990.2000;Bad Meets Evil,1272458,148485360,1990.2000;Obie Trice,397,,1990.2000;Immortal Technique,3525,,2000;Masta Killa,15340,877178,1990.2000;Tony Yayo,2533,,1990.2000;De La Soul,1312,3496517,1980.1990.2000;Biz Markie,8885,397061,1980.1990.2000;N.E.R.D,240,626510,1990.2000;Mase,5814,1413499,1990.2000;J Dilla,4064,1453916030,1990.2000;Dj Premier,290503,1209631,1980.1990.2000;Salt-N-Pepa,280,80680,1980.1990.2000;The Sugarhill Gang,299,,1980.1990.2000;U-God,13057,31967835,1990.2000;Twista,298,745519,1990.2000
soul|Marvin Gaye,1154,,;Stevie Wonder,166,,;Aretha Franklin,2059,,
blues|Muddy Waters,5414,26643,;Howlin' Wolf,8987,,;B.B. King,3614,75207,;Chuck Berry,2833,343170,;Stevie Ray Vaughan,12297,484957,;John Lee Hooker,1159,97536,;J.J. Cale,1436,,;Buddy Guy,8680,97577,;Ry Cooder,4419,,;Big Mama Thornton,8989,,;Gregg Allman,77522,,;Duane Allman,133105,,;Taj Mahal,4418,10735,;Johnny Winter,4191,474961,;Bobby Bland,134168,,;Albert King,4192,,;Sister Rosetta Tharpe,57107,83567,;Freddie King,8569,,;Little Walter,5426,,;T-bone Walker,58312,533197,;Elmore James,9522,,;Mississippi John Hurt,54188,,;Skip James,8424,,;Junior Wells,73559,1166346,;Koko Taylor,8992,34085,;Lightnin' Hopkins,9521,179321,;Blind Willie Johnson,5397,,;Paul Butterfield,66964,,;Sonny Terry,78279,,;Mike Bloomfield,73824,897260,
funk|James Brown,1622,117118,1960.1970.1980;Parliament,909,79943,1960.1970.1980;Ohio Players,7638,133901,1960.1970.1980;Marvin Gaye,1154,,1960.1970.1980;Earth  Wind & Fire,248,290699,1970.1980;Curtis Mayfield,2027,,1960.1970.1980;Kool & The Gang,305,128491,1960.1970.1980;Rick James,5091,101367,1960.1970.1980;George Clinton,2721,291329,1960.1970.1980;Sly Stone,122028,,1960.1970.1980;Teddy Pendergrass,10808,162183,1970.1980;Kc & The Sunshine Band,86548,,1970.1980;Larry Graham,318720,722093,1960.1970.1980;Commodores,173,127282,1960.1970.1980;Aaron Neville,7445,94614,1960.1970.1980;Funkadelic,2720,32181103,1960.1970.1980;Sylvester,7179,266221530,1970.1980;Lamont Dozier,64519,,1960.1970.1980;Charles Bradley,1027239,206064023,1960.1970.1980;Jeffrey Osborne,76292,35677,1970.1980;Tower of Power,247,487841,1960.1970.1980;Parliament/Funkadelic,1019676,,1960.1970.1980;The Meters,899,7314214,1960.1970.1980;Bobby Byrd,8588,,1960.1970.1980;Frankie Beverly,243790,,1960.1970.1980;DeBarge,10812,,1970.1980;The Bar-Kays,11204,,1960.1970.1980;Archie Bell & The Drells,66486,13692062,1960.1970.1980;Zapp,251375,567602,1970.1980;Jean Knight,6686,,1960.1970.1980
usrock|The Doors,847,,1960.1970.1980.1990.2000;Fleetwood Mac,169,,1960.1970.1980.1990.2000
bebop|Charlie Parker,2692,284786497,;Dizzy Gillespie,9242,,;Thelonious Monk,5136,45058,;Sarah Vaughan,2393,79995,;Stan Getz,3458,,;Dexter Gordon,133534,,;Cannonball Adderley,5622,120183,;Kenny Clarke,57550,,;Ray Brown,75656,121207,;Clark Terry,56926,,;Clifford Brown,6163,,;Lee Konitz,66049,1386802,;J.J. Johnson,73517,,;Milt Jackson,57555,50103,;Paul Chambers,103160,2162181,;Lou Donaldson,14902,394680,;Philly Joe Jones,78502,1101553,;Oliver Nelson,5117,,;Gene Ammons,57529,,;Shirley Scott,152062,,;Andrew Hill,5137,,;Mickey Roker,4431032,,;Ted Curson,74658,,;Don Byas,57559,,;Illinois Jacquet,58321,,;Charlie Rouse,69637,,;Hampton Hawes,74577,,;Dannie Richmond,777865,,;Leroy Vinnegar,435317,,
nola|Louis Armstrong,2337,,;Jelly Roll Morton,57544,,;Sidney Bechet,55667,,
freejazz|Ornette Coleman,6531,,;Albert Ayler,5140,,;Cecil Taylor,104893,,;Charlie Haden,15424,,;Eric Dolphy,10603,,;Don Cherry,78613,,;Weather Report,2569,499809,;Pharoah Sanders,5999,27988,;Jack DeJohnette,78606,125516,;Sheila Jordan,242114,,;Tom Harrell,4680,,;Gary Peacock,14709,,;Jimmy Giuffre,64413,,;Paul Motian,76392,5324392,;Chris Potter,74604,,;Muhal Richard Abrams,105509,,;Jaki Byard,70906,,;Dewey Redman,63559,,;Ravi Coltrane,71541,3567864,;Grachan Moncur III,93664,,;Burton Greene,109142,,;Art Ensemble Of Chicago,76031,,;Amina Claudine Myers,454913,,;William Parker,615205,,;Julian Priester Pepo Mtoto,828868,,;Jeanne Lee,133127,,;Arthur Doyle,1165088,,;Joe McPhee,96871,,;Hamid Drake,615202,,;Joe Maneri,79715,,
spiritual|Pharoah Sanders,5999,,1960.1970.1980.1990.2000.2010.2020;Alice Coltrane,5145,,1960.1970.1980.1990.2000.2010.2020;Sun Ra,9317,,1960.1970.1980.1990.2000.2010.2020;Albert Heath,4462339,,1960.1970.1980.1990.2000.2010.2020
memphis|Otis Redding,2945,,;Al Green,2369,,;Bettye Crutcher,80796,,
phillysoul|The O'Jays,5451,67816,1960.1970.1980;Harold Melvin & The Blue Notes,11211,,1960.1970.1980;MFSB,3231,461544,1970.1980
disco|Chic,2640,555106,1970.1980;Donna Summer,3521,,1970.1980;Sylvester,7179,266221530,1970.1980;Village People,1089,51097,1970.1980;Barry Gibb,15500,81312551,1970.1980;Rick James,5091,101367,1970.1980;Teddy Pendergrass,10808,162183,1970.1980;Kc & The Sunshine Band,86548,,1970.1980;Sister Sledge,2397,721030,1970.1980;Lipps Inc.,160511,371100,1970.1980;Leon Ware,131782,352990,1970.1980;Van McCoy,2192,,1970.1980;Alicia Bridges,4701,,1970.1980;Oliver Cheatham,3443,,1970.1980;Peaches & Herb,4595,867627,1970.1980;Gene Page,209433,,1970.1980;Val Young,183726,2320905,1970.1980;Midnight Star,301,,1970.1980;Boys Town Gang,977,,1980;The Ritchie Family,9998,53349754,1970.1980;Keith Barrow,3120901,,1970.1980;Sandra St. Victor,253524,,1980;Dexter Wansel,1066822,,1970.1980;Taana Gardner,1279942,,1970.1980;Ecstasy  Passion & Pain,243467,,1970.1980;Double Exposure,645929,,1970.1980
gospel|Mahalia Jackson,71446,26168,;Sister Rosetta Tharpe,57107,,;Sister Rosetta Tharpe,57107,83567,;Cissy Houston,61658,,;Blind Willie Johnson,5397,,;Andrae Crouch,157589,160991,;Kirk Franklin,295,3293094,;Chanté Moore,9333,17410,;CeCe Winans,7141,655149,;Edwin Hawkins,16717,,;Ray Dalton,4868195,457021381,;Johnnie Taylor,66445,,;Jocelyn Brown,13686,7117384,;Mandisa,200257,154185311,;Shirley Caesar,64350,1904662,;Bernice Johnson Reagon,265718,,;Kierra Sheard,244886,120931396,;BeBe Winans,14318,164660,;Carman,65984,,;Bernard Wright,7672,,;Doris Akers,4434231,,;Bessie Jones,449751,,;Carolyn Franklin,158476,489720,;The Soul Stirrers,74639,2133642,;Jevetta Steele,2883,,;Kenny Lattimore,69884,72909148,;Inez Andrews,103588,,;Karen Clark Sheard,64377,790180,;Sandra Crouch,240682,,;Carline Ray,5532876,,
gogo|Trouble Funk,261802,,1970.1980.1990.2000.2010.2020;Rare Essence,876673,,1970.1980.1990.2000.2010.2020;Wale,281561,129335935,2000.2010.2020;Club Nouveau,16277,,1980.1990.2000.2010.2020;DJ Kool,269759,,1970.1980.1990.2000.2010.2020;Experience Unlimited,1088343,,1970.1980.1990.2000.2010.2020;Mambo Sauce,419889,,2000.2010.2020
doowop|The Platters,6859,,;The Drifters & Friends,8011354,,;Neil Sedaka,69696,181715,;The Shirelles,90451,,;The Chordettes,8285,,;The Tokens,7729,,;The Chiffons,1880,,;The Marvelettes,10728,,;Dion & The Belmonts,211208,,;The Teenagers,13538,,;The Dells,6176,,;The Chantels,66930,,;Little Anthony & The Imperials,7960,,;LaBelle,10894,539324,;Barry De Vorzon,14142,,;The Chords,9214,,;The Five Satins,73930,,;The Famous Flames,1647854,,;The Five Keys,147680,,;The Orioles,86393,,;The Parliaments,3670751,,;The Crests,123582,,;The Skyliners,164735,,;Randy & The Rainbows,116576,,;The Bobbettes,142943,,;The Midnighters,1037388,,;The Impalas,142941,,;The Orlons,167376,,;The Cleftones,140977,,;Shep And The Limelites,339653,,
detroittechno|Juan Atkins,210806,,1980.1990.2000.2010.2020;Derrick May,394099,,1980.1990.2000.2010.2020;Jeff Mills,8290,,1980.1990.2000.2010.2020;Claude Young,177785,,2010.2020;Mike Huckaby,396067,,1980.1990.2000.2010.2020;Jay Denham,178172,,2010.2020;Gerald Mitchell,1309100,,1980.1990.2000.2010.2020;Los Hermanos,6512541,,2000.2010.2020
chicagohouse|Frankie Knuckles,531679,,1980.1990.2000.2010.2020;Larry Heard,74753,,1980.1990.2000.2010.2020;Marshall Jefferson,411542,,1980.1990.2000.2010.2020
westcoast|Dr. Dre,763,,1980.1990.2000.2010.2020;Snoop Dogg,3,,1980.1990.2000.2010.2020;Kendrick Lamar,525046,368183298,2000.2010.2020;N.W.A,1004,569363,1980.1990.2000;Schoolboy Q,1057597,333097675,2000.2010.2020;Jay Rock,265914,204678674,2000.2010.2020;Odd Future,984385,468152555,2000.2010.2020;The D.O.C.,9782,,1980.1990.2000.2010.2020;Digital Underground,10139,,1980.1990.2000;Westside Connection,9139,,1990.2000;Daz Dillinger,11708,,1990.2000.2010.2020;Kid Ink,1154611,432461273,2000.2010.2020;213,783,,1990.2000.2010;Tha Dogg Pound,13385,3451086,1990.2000.2010.2020;Mustard,1113629,304270345,2000.2010.2020;Ab-Soul,1155002,392386318,2000.2010.2020;DJ Quik,6658,184839847,1980.1990.2000.2010.2020;Mac Dre,464618,,1980.1990.2000.2010.2020;The Pharcyde,3831,2736420,1980.1990.2000.2010.2020;Aminé,10792606,1097595072,2010.2020;Tha Eastsidaz,13391,,1990.2000.2010.2020;Luniz,720,,1990.2000.2010.2020;Soopafly,13041,,1990.2000.2010.2020;Yukmouth,265647,2319940,1990.2000.2010.2020;Compton's Most Wanted,11517,277622845,1980.1990.2000.2010.2020;Crooked I,365201,,1990.2000.2010.2020;New Boyz,338116,318083238,2000.2010.2020;Keak da Sneak,13534,7176431,1990.2000.2010.2020;Spice 1,13685,1619591,1980.1990.2000.2010.2020;Above The Law,77986,715154,1980.1990.2000.2010.2020
southrap|Outkast,9,289550,1990.2000;T.I.,2527,,1990.2000.2010.2020;Future,165930,128050210,2000.2010.2020;Lil Pump,10668131,1129587661,2010.2020;Young Thug,1590752,81886939,2010.2020;Migos,4962010,569925101,2000.2010.2020;DaBaby,11363014,1175595427,2010.2020;Lil Baby,398521,1276656483,2010.2020;YoungBoy Never Broke Again,11279454,1168822104,2010.2020;Offset,68334,3973268,2000.2010.2020;Gunna,4344192,1236267297,2010.2020;Ace Hood,154055,278942211,2000.2010.2020;Ken Carson,2568121,1434801023,2010.2020;Jelly Roll,613934,,2000.2010.2020;BROCKHAMPTON,7406332,960102996,2010.2020;Slim Thug,11133,927827,1990.2000.2010.2020;Rich The Kid,4989034,561444659,2010.2020;GloRilla,59691632,1441017729,2010.2020;Z-Ro,5481,42030420,1990.2000.2010.2020;Big K.R.I.T.,493082,159204910,2000.2010.2020;Lil' Flip,4985,1903801,1990.2000.2010.2020;Curren$y,402158,,2000.2010.2020;Jazze Pha,1411914,,1990.2000.2010.2020;Rasheeda,7183,100714,1990.2000.2010.2020;Rich Homie Quan,4312845,572481429,2010.2020;Isaiah Rashad,5515551,605391263,2000.2010.2020;Moneybagg Yo,7889792,991187319,2010.2020;Hurricane Chris,15047,,2000.2010.2020;Shawty Lo,1210408,,2000.2010.2020;Drumma Boy,2068151,,2000.2010.2020
newjack|Teddy Riley,186533,,1980.1990;Ricky Bell,3805761,,1980.1990
grunge|Nirvana,415,112018,1980.1990;Soundgarden,1865,133036,1980.1990;Pearl Jam,1319,467464,1990;Alice in Chains,691,462221,1980.1990;Chris Cornell,8547,106336,1980.1990;Hole,477,115269,1980.1990;Stone Temple Pilots,4435,889772,1980.1990;Jerry Cantrell,3122,462225,1980.1990;Mark Lanegan,4738,484831,1980.1990;Scott Weiland,13446,469946,1980.1990;Mudhoney,2859,191949,1980.1990;Temple of the Dog,3416,,1990;The Presidents of the United States of America,2096,,1990;Mad Season,4335,485997,1990;Mother Love Bone,149162,,1980.1990;L7,1738,192131,1980.1990;William Duvall,4521566,,1980.1990;Bumblefoot,1991,,1980.1990;Skin Yard,1252391,,1990;Tad,66888,,1980.1990;Sunny Day Real Estate,3547,3248555,1990;Candlebox,1985,1093119,1990;Buffalo Tom,6040,,1980.1990;7 Year Bitch,64316,,1990;Love Battery,66887,,1980.1990;Grey Daze,59294822,,1990;Local H,3921,37771,1980.1990;Steve Fisk,60720,,1980.1990;Gruntruck,159347,,1980.1990;Seaweed,60700,,1980.1990
nypunk|Ramones,1725,,1970.1980
dchc|Minor Threat,2950,,1980.1990.2000.2010.2020;Bad Brains,8302,,1980.1990.2000.2010.2020;Fugazi,2873,,1980.1990.2000.2010.2020
sfpsych|Santana,553,,1960.1970
surf|Dick Dale,16895,,;The Ventures,14156,,
yacht|Steely Dan,1156,59606,1970.1980;Donald Fagen,3703,,1970.1980
rockabilly|Elvis Presley,1125,197443,;Carl Perkins,8991,251646,;Buddy Holly,1437,,;The Everly Brothers,1883,188397,;Brenda Lee,6301,592664936,;Gene Vincent,10906,,;Sam Phillips,8578,,;Wanda Jackson,6174,7036716,;Duane Eddy,9047,216289,;The Crickets,152095,,;Roy Brown,57521,252073,;Bill Black,1235193,,;Billy Lee Riley,90860,,;Buddy Knox,6074,,;Million Dollar Quartet,647263,,;Jack Scott,142946,,;Cliff Gallup,4693865,,;Boyd Bennett,1037395,,;Sanford Clark,142949,,;Ray Campi,124021,,;Charlie Gracie,63361,,;Carl Mann,93240,,;Sonny West,15574,,;Ray Sharpe,809321,,;The Tennessee Three,402877,,;Rod Bernard,383060,,;Luke Mcdaniel,316648,,;Alis Lesley,165259,,;Benny Joy,298994,,;The Fendermen,95042,,
country|Johnny Cash,405,,;Dolly Parton,8741,,;Hank Williams,8493,,;Faith Hill,1459,168620,;Patsy Cline,4602,,;Loretta Lynn,5098,59398,;Jackson Brown,1266757,388900,;George Jones,62346,17488,;Alison Krauss & Union Station,3131,170878,;Blake Shelton,8638,189204,;Chet Atkins,7635,212083,;Merle Haggard,8510,,;Kacey Musgraves,399990,466044182,;Miranda Lambert,5057,18732261,;Lady A,97638282,215542909,;Maren Morris,393541,262260873,;Brad Paisley,2554,203739,;Keith Urban,3249,549836,;The Chicks,281865,635633,;Martina McBride,3242,215278,;Bobby Helms,16032,,;Alan Jackson,517,16365,;Wanda Jackson,6174,7036716,;Jimmie Rodgers,8790,,;Gram Parsons,66235,718175,;Conway Twitty,14783,59426,;Luke Combs,9626504,815635315,;Morgan Wallen,7188840,829142092,;Kenny Chesney,347,205322,;Kitty Wells,61685,,
bluegrass|Bill Monroe,61743,,;Flatt & Scruggs,70087,,;Alison Krauss,4324,,;Alan Jackson,517,16365,;Earl Scruggs,7487,,;Doc Watson,94209,,;Vince Gill,12904,27175,;Clarence White,15640,,;Ralph Stanley,7177,,;Ricky Skaggs,7473,170861,;Tom T. Hall,80729,,;Sam Bush,7509,1412996,;Nickel Creek,3371,,;Chris Thile,15357,,;John Hartford,11216,,;Marty Stuart,7488,27422,;Dan Tyminski,7480,2519881,;Tyler Childers,5801503,473667472,;Amy Allen,3567331,,;The Stanley Brothers,71430,70981,;Sara Carter,1398199,,;Old Crow Medicine Show,6000,5253595,;Carolina Chocolate Drops,394655,159978044,;Mac Wiseman,191173,,;Wade Mainer,376347,,;Don Reno,1332636,,;Darol Anger,76106,2548124,;The Cox Family,15469,,;The Dillards,64504,,;Byron Berline,990628,,
cajun|Clifton Chenier,12720,,;Boozoo Chavis,12487,,;Chris Ardoin,603443,,;Rosie Ledet,12490,,;Nathan Williams,1187210,,;Keith Frank,410647,,;Fernest Arceneaux,1297499,,;Terrance Simien,8611,,;Geno Delafose,272178,,;Joe Walker,1297906,,;Roy Carrier,1298799,,;Donna The Buffalo,98270,,;Preston Frank,5503492,,;Jeffery Broussard,404448,,;Chubby Carrier And The Bayou Swamp Band,1455098,,;The Revelers,168805,,
tejano|Selena,5644,,;Flaco Jiménez,3610,,;Little Joe,165466,,;SIR DOUGLAS QUINTET,79892,107514870,;Patsy Torres,1105767,,;Emilio Navaira,243569,,;Shelly Lares,4441003,,;Texas Tornados,253432,,;Intocable,16644,549010,;Jay Perez,185818,,;Laura Canales,245055,,;Elida Reyna,4628852,,;Duelo,329951,,;La Mafia,9168,,;AJ Castillo,4758301,,;Ruben Ramos,524079,,;Oscar de la Rosa,2075311,,;Los Super Seven,71764,471444,;Paulino Bernal,1266733,,;La Sombra,1005071,,;La Conquista,1131334,,
salsa|Héctor Lavoe,94024,,1960.1970.1980.1990.2000.2010.2020;Willie Colón,5611,31526769,1960.1970.1980.1990.2000.2010.2020;Celia Cruz,5024,,1960.1970.1980.1990.2000.2010.2020;Eddie Palmieri,9899,,1960.1970.1980.1990.2000.2010.2020;Ray Barretto,5130,,1960.1970.1980.1990.2000;La India,487555,248953,1980.1990.2000.2010.2020;Cheo Feliciano,84997,64825211,1980.1990.2000.2010.2020;Elvis Crespo,302,326519,1980.1990.2000.2010.2020;Dave Valentin,74615,,1960.1970.1980.1990.2000.2010.2020;Frankie Ruiz,16240,,1970.1980.1990.2000.2010.2020;Jerry Rivera,7969,6764253,1980.1990.2000.2010.2020;Victor Manuelle,8650,4190895,1980.1990.2000.2010.2020;Ricardo "Richie" Ray,62267622,,1960.1970.1980.1990.2000.2010.2020;Gilberto Santa Rosa,2314,,1970.1980.1990.2000.2010.2020;Tito Rojas,190482,,1970.1980.1990.2000.2010.2020;Willie Rosario,14624,,1960.1970.1980.1990.2000.2010.2020;Ismael Rivera,55868,,1960.1970.1980.1990.2000.2010.2020;Tito Nieves,6717,,1970.1980.1990.2000.2010.2020;Bobby Cruz,97295,133593,1960.1970.1980.1990.2000.2010.2020;Giovanni Hidalgo,155368,,1980.1990.2000.2010.2020;El Gran Combo de Puerto Rico,9676,28451929,1960.1970.1980.1990.2000.2010.2020;Son by Four,6563,,1990.2000.2010.2020;Tony Succar,1084754,269542939,2000.2010.2020;Andy Montañez,95238,86766,1960.1970.1980.1990.2000.2010.2020;Tommy Olivencia,112230,305162795,1960.1970.1980.1990.2000.2010.2020;Joe Cuba,14856,,1960.1970.1980.1990.2000.2010.2020;Lalo Rodriguez,93555,,1970.1980.1990.2000.2010.2020;Fania All Stars,55870,,1960.1970.1980.1990.2000.2010.2020;Joe Bataan,9672,,1960.1970.1980.1990.2000.2010.2020;Bobby Valentin,97139,,1960.1970.1980.1990.2000.2010.2020
slackkey|Gabby Pahinui,154194,,;Keola Beamer,120772,,
canfolk|Joni Mitchell,3283,,;Neil Young,1379,,;Gordon Lightfoot,3097,,
quebec|Felix Leclerc,57795,,;Robert Charlebois,15593,,;Harmonium,1553,,;Sylvain Lelièvre,54182,,;Isabelle Pierre,5797149,,;Oktopus,5909289,266602653,;Alphonse Bisaillon,107321572,,
toronto|The Weeknd,4050205,,2010.2020;Drake,246791,,2010.2020;PARTYNEXTDOOR,4925172,,2010.2020
inuit|Tanya Tagaq,123309,,;Elisapie,2987531,,;The Jerry Cans,4401496,,;Silla + Rise,11002352,1458204572,;Iva and Angu,227287035,,;Qattuu,184008217,1645841534,
mariachi|Vicente Fernández,8798,,;Mariachi Vargas De Tecalitlan,72035,164188070,;Lola Beltrán,197006,,;Juan Gabriel,71813,295294,;Angela Aguilar,4028765,,;José Alfredo Jiménez,343074,332254,;Ruben Fuentes,3349601,,;Las Jilguerillas,575534,,;Beto Peña,8411864,1016846417,;Toño Lizarraga,4482419,352482530,
norteno|Los Tigres del Norte,13611,34829626,;Ramón Ayala,115142,,;Los Alegres De Teran,245205,,;El Chapo De Sinaloa,147292,,;Grupo Frontera,7201102,,;Calibre 50,1530946,,;Lalo Mora,290543,,;Grupo Limite,373940,,;El Fantasma,5230088,,;Remmy Valenzuela,4044277,,;Los Titanes De Durango,373924,,;Grupo Exterminador,345061,,;Grupo Arranke,11690581,1194855234,;Los Alameños De La Sierra,2462501,384236193,;Luis Angel "El Flaco",85216072,1497949275,;Gutty Quezada y Su 2zero6,12104284,1531754141,;Catarino Leos,1705837,,;Retoños Del Rio,9267456,,;Los Viejones De Linares,48923751,682157848,;Los 2 Plebes Y Su Tuba De Oro,51908942,1438694430,;Los Gorriones Del Topo Chico,438257,64810549,;Los Rancheritos Del Topo Chico,539405,568518,;El Flaco Elizalde,1819261,220236718,;Charly Pérez,4596645,319761741,
bolero|Trio Los Panchos,171043,,;Agustin Lara,71805,,;Javier Solis,10400,,;Roberto Cantoral,123793,,;Maria Enriqueta,5146846,,;Yrma Lydya,78377282,,;Los Tres Reyes,328880,,;Gilberto Puente,1194441,109501960,;Mario Quintero,1255470,28477881,
jarocho|Son De Madera,67320,,;Los Cojolites,287840,,;Andrés Vega Delfín,3944861,,;Alberto de la Rosa,5779109,,;Tembembe Ensamble Continuo,7423712,,;VIBRA MUCHÁ,1177899,,;Mono Blanco,1270563,,;Andrés Alfonso,5219962,,;Los Aguas Aguas,5897747,,;Los Vega,1361218,,;Los Utrera,498352,,
punta|Andy Palacio,12442,,1980.1990.2000.2010.2020;Pen Cayetano,15102849,,1980.1990.2000.2010.2020;aurelio martinez,1085023,,1980.1990.2000.2010.2020
nicaragua|Carlos Mejia Godoy,306013,,1970.1980.1990.2000.2010.2020;Luis Enrique Mejía Godoy,1180068,,1970.1980.1990.2000.2010.2020;Katia Cardenal,1136637,,1970.1980.1990.2000.2010.2020
panama|Nando Boom,1256393,,1980.1990.2000.2010.2020;Predikador,5998770,,1990.2000.2010.2020
son|Trío Matamoros,82488,,;Compay Segundo,809,,;Arsenio Rodriguez,93495,,;Ibrahím Ferrer,3583,17264530,;Buena Vista Social Club,2799,5620149,;Rubén González,174381,152715293,;Cachao,77344,,;Manuel Galbán,2712921,,;Monguito ,1336051,,;Orquesta Aragon,56280,,;Sierra Maestra,12404,,;Felix Chappottin,3368301,,;Jóvenes Clásicos Del Son,116052,,;Marta Valdés,353657,,;Adonis Puentes,4037062,,;Hector Casanova,4907974,,;Grupo Manguaré,349666,,;Niño Rivera,364941,,;Lilí Martínez,350062,,;Los Guaracheros de Oriente,12612,,;SEPTETO NABORI,472556,,
mambo|Pérez Prado,10399,,;Benny Moré,83154,,;Orquesta Aragon,56280,,;Rene Touzet,15316,,
afrocuban|Irakere,12514,,;Chucho Valdes,66774,,;Machito,81742,,;Candido Camero,143978,,;AMADITO VALDES,766485,250513534,;Anga Diaz,307676,,;Alfredo Rodriguez,101372,,;Daniel Ponce,1347467,,;Ignacio Berroa,244293,,;Dayramir Gonzalez,11721509,,;Axel Tosca Laugart,9647928,,
rumbacuba|Los Muñequitos De Matanzas,100867,,;Los Papines,123940,,;Yoruba Andabo,109609,,
ska|The Skatalites,2693,,;Desmond Dekker,4511,,;Jimmy Cliff,2425,30804,;Peter Tosh,2326,461717,;Toots & The Maytals,5871,,;Laurel Aitken,8423,,;Toots Hibbert,81092,,;The Wailers,7010,2532511,;Jackie Mittoo,7072,,;Ken Boothe,2768,,;Don Drummond,93364,,;Boris Gardiner,11353,,;Tommy McCook,11978,,;The Melodians,16183,,;The Paragons,93344,,;Derrick Morgan,123623,,;Delroy Wilson,9131,,;Stranger Cole,167275,,;Doreen Shaffer,143925,,;Lester Sterling,167307,,;Joe Higgs,123595,,;Byron Lee,85139,,;Lloyd Brevett,4414914,,;The Pioneers,69386,,;Owen Gray,193946,,;Slim Smith,93404,,;Lloyd Charmers,182956,,;Justin Hinds,93366,,;Lord Tanamo,167266,,;Baba Brooks,6449,,
rocksteady|The Paragons,93344,,1960;Peter Tosh,2326,461717,1960;Toots & The Maytals,5871,,1960;The Heptones,2764,,1960;Tommy McCook,11978,,1960;Stranger Cole,167275,,1960;The Techniques,167280,,1960;Lloyd Charmers,182956,,1960;The Uniques,167305,,1960;Lloyd Parks,185913,,1960
dancehall|Yellowman,3606,2531410,1980.1990.2000.2010.2020;Shabba Ranks,71712,,1980.1990.2000.2010.2020;Vybz Kartel,100675,79371544,2000.2010.2020;Sizzla,806,,1990.2000.2010.2020;Bounty Killer,10762,,1990.2000.2010.2020;Spice,17008,62804092,1990.2000.2010.2020;Lady Saw,13364,1610046,1980.1990.2000.2010.2020;Tanya Stephens,431,,1990.2000.2010.2020;Shenseea,10668885,1132311326,2010.2020;Junior Kelly,15075,,1980.1990.2000.2010.2020;Ziggy Marley & The Melody Makers,6317,,1980.1990.2000.2010.2020;Alaine,156225,,2000.2010.2020;Scientist,1714,,1980.1990.2000.2010.2020;Super Cat,11677,485563,1980.1990.2000.2010.2020;Sister Nancy,7054,,1980.1990.2000.2010.2020;Original Koffee,514127,,2010.2020;Popcaan,377827,,2000.2010.2020;Mavado,156229,,2000.2010.2020;Tenor Saw,202983,,1980.1990.2000.2010.2020;Sister Carol,332947,2507691,1980.1990.2000.2010.2020;Rvssian,4660899,628716915,2000.2010.2020;Cutty Ranks,61235,,1980.1990.2000.2010.2020;Lady G,202428,,1980.1990.2000.2010.2020;Johnny Osbourne,5348,,1980.1990.2000.2010.2020;Tommy Lee Sparta,4112751,,2000.2010.2020;FyaVerse,276335961,1441579316,2010.2020;Dirtsman,474592,,1980.1990.2000.2010.2020;Kiprich,171696,5536839,1990.2000.2010.2020;Konshens,164002,201225044,2000.2010.2020;Turbulence,62393,3218524,1990.2000.2010.2020
kompa|Tabou Combo,12767,,;T-vice,55383,,;Michel Martelly,57178,,;Alan Cavé,368263,,;Webert Sicot,1066047,,;Dadou Pasquet,57176,,;Dieudonné Larose,4011941,,;Rayy Raymond,7953464,,;Magnum Band,56679,,;Carimi,15157,,;Djakout Mizik,85057,,;Ti Manno,85062,,;Rutshelle Guillaume,6746413,1094836985,;Gérard Daniel,5537887,,;Kelly Krow,8413164,,;Oswald,82110,,;Zafem,77296522,,
rasin|Boukman Eksperyans,146052,,1980.1990.2000.2010.2020;Boukan Ginen,331885,,1990.2000.2010.2020;Ram,73927352,,1990.2000.2010.2020
merengue|Johnny Ventura,360318,301745,;Wilfrido Vargas,331848,,;Juan Luis Guerra,4527779,6786499,;Milly Quezada,380533,,;Los Hermanos Rosario,367462,,;rubby perez,802345,,;Fernando Villalona,449158,,;El Cata,350043,,;Sergio Vargas,448830,,;Chichi Peralta,16468,4513363,;Rita Indiana,1594935,,;Alex Bueno,260094,,;Toño Rosario,67488,332988,;Eddy Herrera,260084,,;Las Chicas Del Can,449191,,;Luis Alberti,1460321,,;Bonny Cepeda,244534162,,;El Jeffrey,1332685,,;Félix Cumbé,6246308,,;Fulanito,16492,,;Jochy Hernandez,8970820,,;Manny Cruz,5090991,,;Freddy Kenton,380470,,;Tony Seval,8058747,,;Sujeto Oro 24,6546307,,;Oscar Dominic,13752451,1512545049,
bachata|Aventura,700,38495706,;Romeo Santos,1272674,,;Antony Santos,496454,,;Juan Luis Guerra,4527779,6786499,;Anthony Santos,1311276,,;Ramón Tórres El Poeta,165639207,,;Frank Reyes,8797,303334,;Zacarías Ferreira,260107,,;Yoskar Sarante,260101,,;Henry Santos,1473894,,;Félix Cumbé,6246308,,;Joan Soriano,1032052,,;Monchy & Alexandra,16235,,;El Chaval De La Bachata,440530,,;Leonardo Paniagua,195771,,;Wason Brazoban,4475571,,;Luis Miguel del Amargue,358295,264569080,;Monchy,100937012,1522562024,;Silvestre Peguero,9082624,1029509618,
reggaeton|Rkm & Ken-y,271530,80994594,2000.2010.2020;Ñejo & Dálmata,671073,252651680,2000.2010.2020;Casa De Leones,265298,,2000.2010.2020;Erre Xi,271531,,2000.2010.2020
calypso|Mighty Sparrow,186789,,;Lord Kitchener,92584,,;Calypso Rose,361476,,;David Rudder,277732,,;Black Stalin,502168,,;Crazy,179949,,;Black Prince,5499748,,
soca|Machel Montano,186783,41954608,1980.1990.2000.2010.2020;Destra Garcia,250718,,1990.2000.2010.2020;Calypso Rose,361476,,1970.1980.1990.2000.2010.2020;Bunji Garlin,81698,,1990.2000.2010.2020;Patrice Roberts,158803,,1990.2000.2010.2020;Shurwayne Winchester,327336,,1990.2000.2010.2020
cumbia|Lucho Bermudez,306027,,;Andrés Landero,1259223,,;Totó La Momposina,12626,,;Joe Arroyo,331851,,;Bomba Estéreo,472353,250837405,;Pastor Lopez,16331,,;Doctor Krapula,877980,,;Los Gaiteros de San Jacinto,301973,,;Adolfo Echeverria,4490555,,;Armando Hernandez,1236664,,;Nacho Paredes,4482369,,;Amparito Jiménez,6097616,,;Tres Pasos,70051792,1473636014,
champeta|Charles King,5471999,,1980.1990.2000.2010.2020;Mr Black,1629859,,1980.1990.2000.2010.2020;Viviano Torres,4785166,,1980.1990.2000.2010.2020;Systema Solar,472354,334649558,2000.2010.2020;La Perla,67812,,2010.2020
vallenato|Alejo Durán,1220750,,;Diomedes Diaz,1373920,73026993,;Carlos Vives,7343,,;Fonseca,243761,,;Rafael Escalona,1238722,,;Jorge Oñate,1198500,,;Jorge Celedón,94686,,;Israel Romero,4596609,,;Leandro Diaz,4680450,,;Yeison Jimenez,8642854,957975178,;Guillermo Buitrago,1220588,,;Calixto Ochoa,991951,,;Kaleth Morales,1399506,267954942,;Egidio Cuadrado,5396881,,;Silvestre Dangond,525343,311205761,;Antonio Rivas,420056,,;Jean Carlos Centeno,245918,,;Ivan Villazon,449183,,;El Gran Martin Elias,5862597,878703476,;Binomio de Oro de América,102352,,;Ivan Zuleta,4702254,,;Los Hermanos Zuleta,451731,,;Poncho Zuleta,1403326,176334682,;Felipe Peláez,460250,250194015,;Didier Moreno,4861659,,;Luis Mateus,4288705,,;Ilan Camargo,13449423,,;Deiner Florez,51323992,,;Rafa Perez,10579847,,;Los Inquietos del Vallenato,12251454,1198353172,
salsacali|Grupo Niche,16107,,1970.1980.1990.2000.2010.2020;Joe Arroyo,331851,,1970.1980.1990.2000.2010.2020;Fruko Y Sus Tesos,152107,,1970.1980.1990.2000.2010.2020
joropo|Simon Diaz,321122,,;Reynaldo Armas,1220862,,;Cecilia Todd,117531,,;Luis Silva,102108,,;Armando Martínez,1314561,,;Fernando Tovar,6746139,911542174,;Miguelito Díaz,5435308,,;Cimarrones del Joropo,423491601,,
pasillo|Julio Jaramillo,67781,,;Carlota Jaramillo,4175298,,;Hermanos Miño Naranjo,4230983,,;Fresia Saavedra,4230051,,
chicha|Los Destellos,815912,,1960.1970.1980.1990.2000.2010.2020;Los Mirlos,83786,,1960.1970.1980.1990.2000.2010.2020;Juaneco Y Su Combo,2366331,,1960.1970.1980.1990.2000.2010.2020;Tongo,1335090,,1980.1990.2000.2010.2020;Los Shapis,815921,,1980.1990.2000.2010.2020;Cachuca,253864422,,1980.1990.2000.2010.2020;Brunella Torpoco,87747042,1501703684,2010.2020;Mauricio Mesones,13214773,1227534572,1990.2000.2010.2020;Pintura Roja,6882355,931701195,1980.1990.2000.2010.2020;Pascualillo Coronado,7016599,592539323,1970.1980.1990.2000.2010.2020;Chechito,96187032,1751030418,2010.2020;Carlos Miguel,1516034,,1990.2000.2010.2020
afroperu|Susana Baca,12491,3736941,;Chabuca Granda,242914,,;Peru Negro,896899,,
andean|Los Kjarkas,128856,,;Savia Andina,1096228,,;Ernesto Cavour,331854,,;Sukay,1084359,,;Zulma Yugar,1328601,,;Wayra JaponAndes,118823072,1547439715,;Inkuyo,1245620,,;Los Jairas,4477331,,;Ruphay,7205462,,;Chila Jatun,9921028,,;Awatiñas,10748304,,;Rumillajta,166467,,;Inca  The Peruvian Ensemble,96280,,;Proyección,6898387,,;Anata Bolivia,5296184,729182502,;Llajtaymanta,7205472,,;Inti Punchai,165609,,
nuevacancion|Víctor Jara,12527,,1960.1970;Violeta Parra,55106,,1960;Quilapayún,114790,,1960.1970
argentina|Charly García,4300,,;Luis Alberto Spinetta,75041,,
folkarg|Mercedes Sosa,10606,,;Atahualpa Yupanqui,103609,,;Los Chalchaleros,101644,,
rockarg|Soda Stereo,4345,,1960.1970.1980.1990.2000.2010.2020;Sui Generis,8355,,1960.1970.1980.1990.2000.2010.2020;Callejeros,12134,,1990.2000.2010.2020;JAF,1021321,,1970.1980.1990.2000.2010.2020;Claudia Puyó,1418419,,1970.1980.1990.2000.2010.2020;Pedro Y Pablo,274359,267839795,1960.1970.1980.1990.2000.2010.2020;Juan Terrenal,6701113,,2000.2010.2020;Inmigrantes,438379,,2000.2010.2020;La Mississippi,98605,213300044,1980.1990.2000.2010.2020;Los Alfiles,355137,,1970.1980.1990.2000.2010.2020;La Grecia,255986612,1756140006,2020
candombe|Ruben Rada,12483,,;Jaime Roos,112321,,;Eduardo Mateo,4867612,,;Alfredo Zitarrosa,821587,33251395,;Beto Satragni,284836,,;Jorge Trasante,5608523,,;Pedro Restuccia,5850889,,;Limonada,9355086,,
guarania|Luis Alberto Del Paraná,303805,,;Los Paraguayos,133225,,;Berta Rojas,415647,,;Ricardo Flecha,11686519,,;Mimados,112648302,1540345518,
samba|Cartola,15551,26496483,;Clara Nunes,12524,3735743,;Martinho da Vila,12762,,;João Gilberto,5168,43976,;Astrud Gilberto,1293,117128,;Elis Regina,15827,117940,;Zeca Pagodinho,188053,2722877,;Maria Bethânia,15588,82810,;Toquinho,80624,1105787,;Elza Soares,9727,,;Beth Carvalho,12449,178430361,;Clementina De Jesus,211191,,;Cássia Eller,13576,406399,;Maria Rita,4334,6748928,;Noël Rosa,81756,,;Marcos Valle,9728,138939,;Djavan,14687,10416,;Jamelão,15866,22704774,;Dona Ivone Lara,434727,,;Fernanda Abreu,454426,90232835,;Nelson Gonçalves,526197,,;Bezerra Da Silva,16016,,;Jair Rodrigues,99132,,;Jackson do Pandeiro,92620,,;Sandra De Sá,67655,,;Nelson Cavaquinho,69670,27676760,;Heitor dos Prazeres,4715713,,;Jorge Aragão,12530,14780249,;Arlindo Cruz,494525,,;Francis Hime,353854,,
choro|Zequinha de Abreu,1638979,,;Ernesto Nazareth,1621364,,;Radamés Gnatalli,1592417,,;Joao Pernambuco,1640950,,;Rogério Guimarães,12830593,,;Tia Amélia,5794532,,;Emiliano Sampaio,5156575,,;Época de Ouro,7850468,,;Freire Junior,3432361,,;João Dias Carrasqueira,10685939,,
forro|Luiz Gonzaga,54185,,;Jackson do Pandeiro,92620,,;Dominguinhos,13682,,;Sivuca,131716,,;Carrapicho,284654651,,;Genival Lacerda,186343,,;Marinês,1498429,,;Aviões do Forró,1092645,,;Matheus Fernandes,5566782,828255811,;Dorgival Dantas,314746,,;Eliezer Setton,456386,,;Frank Aguiar,243782,,;Zezo,5550166,,;Millane Hora,4055498,,;Catuaba Com Amendoim,1505065,,;Papangu,135683702,,;Del Feliz,7246060,,;Adelmário Coelho,5082517,,;Alcymar Monteiro,281607,,;Alíce Maciel,7063099,,;Biliu de Campina,5309929,,;Clemilda,1256668,,;Elino Julião,1528689,,;Jorge De Altinho,1562250,,;Anastacia,5673779,,;Francis Dalva,4917977,663518804,;Pedro Sertanejo,3429031,,;Trio Forrozão,503985,,;Banda Styllus,5387361,,;Bonde do Forro,14604,,
funkcarioca|DJ Marlboro,4107425,,1980.1990.2000.2010.2020;Anitta,4390053,,1980.1990.2000.2010.2020;Pabllo Vittar,11301722,1171421960,2010.2020;Fernanda Abreu,454426,90232835,1980.1990.2000.2010.2020;Mc Carol,5055625,491679005,2010.2020;Tati Quebra Barraco,379106,,1990.2000.2010.2020;Lia Clark,9762450,,2010.2020;Jojo Maronttinni,13027401,1271810770,2010.2020;L7NNON,45663272,1383158892,2010.2020;Bonde das Maravilhas,4730344,643574454,2020;Fabiana Masili,5831445,,1990.2000.2010.2020;Bonde do Tigrão,14631,,2000.2010.2020;MC Pelé,8872364,,1980.1990.2000.2010.2020;MC Beth,4448283,,1990.2000.2010.2020;Mc Duduzinho,4842382,,2010.2020;Delano,276228,,2010.2020;Dornelles,8665050,,2010.2020
axe|Olodum,65531,,1980.1990.2000.2010.2020;Daniela Mercury,8649,,1980.1990.2000.2010.2020;Ivete Sangalo,8647,,1980.1990.2000.2010.2020;Carlinhos Brown,12745,,1980.1990.2000.2010.2020;Netinho,188608,,1980.1990.2000.2010.2020;Timbalada,152180,,1990.2000.2010.2020;Chiclete Com Banana,298143,,1980.1990.2000.2010.2020;Ilê Aiyê,264888,,1980.1990.2000.2010.2020;Luiz Caldas,200190,,1980.1990.2000.2010.2020;Durval Lelys,3431371,,1980.1990.2000.2010.2020;Ara Ketu,448690,268453768,1980.1990.2000.2010.2020;Asa De Águia,362980,,1980.1990.2000.2010.2020;Axé Blond,1430619,310216129,1990.2000.2010.2020;Márcia Freire,1410893,,1980.1990.2000.2010.2020;Millane Hora,4055498,,2000.2010.2020;Jammil E Uma Noites,362606,163342538,1990.2000.2010.2020;Rafa & Pipo Marques,11204022,,2010.2020;Gigi,173711,,1980.1990.2000.2010.2020;Tatau,873967,,1980.1990.2000.2010.2020;Filhos De Jorge,4326531,590254058,2000.2010.2020
mangue|Mundo Livre S/A,495846,,1990.2000.2010.2020;Chico Science,242950,,1990.2000.2010.2020;Nação Zumbi,99156,,1990.2000.2010.2020;Jorge Du Peixe,4835274,,1990.2000.2010.2020;Lucio Maia,1451656,,1990.2000.2010.2020;Sheik Tosado,124183,,1990.2000.2010.2020
afrobeats|Burna Boy,4338602,,2000.2010.2020;Wizkid,3933641,309335750,2000.2010.2020;DaVido,125372,254654363,2010.2020;Rema,5259966,1304716885,2010.2020;Tems,13905711,1413909060,2010.2020;CKay,903536,1168769616,2010.2020;Ada Ehi,8292430,,2000.2010.2020;D'banj,303670,119240106,2000.2010.2020;Joeboy,11888005,,2010.2020;9ice,1539994,,2000.2010.2020;Olamide,3744641,,2010.2020;Timaya,1449654,,2000.2010.2020;Korede Bello,5587929,,2000.2010.2020;Omah lay,56094992,,2010.2020;MohBad,52433712,,2010.2020;Runtown,2597231,,2010.2020;Tekno,1363197,,2010.2020;BNXN,161314272,,2010.2020;Wande Coal,299718,,2000.2010.2020;LADIPOE,12461772,,2010.2020;CDQ,6971511,,2000.2010.2020;Blaqbonez,8774338,,2010.2020;Odumodublvck,61550652,1447195099,2010.2020;Nonso Amadi,8785664,,2010.2020;Laycon,13220213,,2010.2020;Oxlade,7548984,,2010.2020;Asuquomo,60947882,,2010.2020;Ajebo Hustlers,12852519,,2010.2020;Darkoo,8481356,,2010.2020;Magixx,14216835,,2010.2020
juju|King Sunny Ade,79773,77539,;Ebenezer Obey,243474,,;Ayinde Bakare,575561,,;Kokoro,1634031,,
fuji|9ice,1539994,,2000.2010.2020;Abass Akande Obesere,1702978,,1980.1990.2000.2010.2020
highlife|Ebo Taylor,336332,,;Pat Thomas,300491,,;Cina Soul,12860585,1262099186,;KiDi,6109722,1158209017,;Kofi Kinaata,5571690,,;Kuami Eugene,12379688,,;Abiana,51466192,,;Moliy,82018452,1493122482,;Nana Ampadu,1696828,,;Akwaboah,6032684,,;Amakye Dede,1696756,,;Kwabena Kwabena,302817,,;Nana Tuffour,1796491,,;Keche,3112331,,;Daasebre Gyamenah,10801372,,;K. K. Kabobo,173284597,,;Boabis,67348592,1468272633,
hiplife|Reggie Rockstone,1796071,,1990.2000.2010.2020;Sarkodie,4101336,326184896,2000.2010.2020;Obrafour,2133441,,1990.2000.2010.2020;Kwesi Arthur,11743249,,2010.2020;Kofi Kinaata,5571690,,2010.2020;Eno Barony,13904389,,2010.2020;Keche,3112331,,2000.2010.2020;Pappy Kojo,7349448,,2010.2020;Kirani Ayat,14622029,,2000.2010.2020;DopeNation,12629835,,2010.2020;Sony Achiba,152828382,,2000.2010.2020;Capasta,8535674,,2010.2020
mbalax|Youssou N'Dour,203,153580,1970.1980.1990.2000.2010.2020;Omar Pene,80407,,1970.1980.1990.2000.2010.2020;Thione Seck,55428,,1970.1980.1990.2000.2010.2020;Cheikh Lo,198440,21442743,1970.1980.1990.2000.2010.2020;Viviane Chidid,4101594,,1990.2000.2010.2020;Touré Kunda,3569,,1970.1980.1990.2000.2010.2020;Super Diamono,372138,,1970.1980.1990;Élage Diouf,436145,208493447,1970.1980.1990.2000.2010.2020;Pape Diouf,5244770,,1990.2000.2010.2020;Etoile de Dakar,372140,,1970.1980.1990.2000.2010.2020;Souleymane Faye,55430,,1970.1980.1990.2000.2010.2020;Wally B. Seck,5796893,,2000.2010.2020
baobab|Orchestra Baobab,9143,,1970.1980.1990.2000.2010.2020;Star Band De Dakar,84415,,1970.1980.1990.2000.2010.2020;Xalam,84342,,1970.1980.1990.2000.2010.2020
mali|Terakaft,54490,,
guinea|Bembeya Jazz National,55398,,;Mory Kanté,4656,,;Sona Diabate,1024508,,
coupedecale|Dj Arafat,55440,,1990.2000.2010.2020;MAGIC SYSTEM,734,15160978,1990.2000.2010.2020;Douk Saga,55438,,1990.2000.2010.2020;Soum Bill,68805,,1990.2000.2010.2020;l'enfant Siro,6149018,,1990.2000.2010.2020;Petit Denis,196881,,1990.2000.2010.2020;Petit Yodé,6134918,,1990.2000.2010.2020;Lato crespino,194215,,2000.2010.2020;Molière,66738,,2000.2010.2020;Yodé & Siro,68598,,1990.2000.2010.2020;Dezy Champion,1237925,141995109,1990.2000.2010.2020
burkina|Amadou Balake,74517,,;Victor Démé,68684,,
tuareg|BOMBINO,1201007,,2000.2010.2020;Mdou Moctar,3787071,552742374,2000.2010.2020;Group Inerane,366082342,,2000.2010.2020
benin|Angélique Kidjo,6165,,1960.1970.1980.1990.2000.2010.2020
togo|Bella Bellow,4507434,,1970.1980.1990.2000.2010.2020;King mensah,289360,,1970.1980.1990.2000.2010.2020;Jimi Hope,5050733,,1970.1980.1990.2000.2010.2020
makossa|Manu Dibango,4929,5361622,;Moni Bile,1243669,,;Petit pays,209218,,;Francis Bebey,376157,,;Sam Fan Thomas,127280,,;Charlotte Mbango,1221316,,;Diboué Black,1366674,,;Kaïssa,12496,,;Ekambi Brillant,4508277,,;Penda Dalle,1380314,1630862310,;Djene Djento,7102939,,;Prince Eyango,616977,,;Ben Decca,1227055,,;Dora Decca,1243672,,;Emile Kangue,5131178,,;Nar6 Pryze,15176053,,;Pierre De Moussy,1315979,,;Nono Flavy,126896,,;Ulanda,57134202,,;Black Styl,7074317,,
bikutsi|Les Têtes Brulées,457023,,;K-Tino,4926438,,;Coco Argentée,9748664,,;Mani Bella,7441728,,;Majoie Ayi,5630892,,;Roger Bekono,197457387,,;Cysoul,51167232,,
gabon|Pierre Akendengue,114745,,1970.1980.1990.2000.2010.2020;Patience Dabany,241254,,1970.1980.1990.2000.2010.2020;Oliver N'goma,56386,,1970.1980.1990.2000.2010.2020
rumbacongo|Franco & le T.P OK Jazz,128295062,,;Tabu Ley Rochereau,103702,,;Papa Wemba,57404,,;Franco Luambo,987195,,;Zaïko Langa-Langa,1221234,,;Innoss'B,5013120,675919606,;Papa Noel,161259,,;Gaz Mawete,6066854,,;Charles Mombaya,1541641,,;Langa Langa Stars,4047705,,;Voldie Mapenzi,52366182,,;Orchestre Afrisa International,11499628,,
congotronics|Kasai Allstars,260435,,2000.2010.2020;Mbongwana Star,7632910,,2000.2010.2020
brazza|Les Bantous De La Capitale,84412,,;Extra Musica,1227052,,;Franklin Boukaka,372162,,;Cegra Karl,14040591,1339694331,;Orchestre Sinza Kotoko,139227092,,;L'Orchestre Tshi-Fumb',84392712,1496722455,
semba|Bonga,1426,,;Paulo Flores,282125,,;Yola Araujo,3130341,,;N'Gola Ritmos,92597,,;Yuri da Cunha,463754,265081961,;PUTO PORTUGUES,253646,,
kuduro|Buraka Som Sistema,114228,195511742,2000.2010.2020;Os Lambas,4679384,,1990.2000.2010.2020;PUTO PORTUGUES,253646,,2000.2010.2020
kwaito|Arthur Mafokate,4698733,,1990.2000.2010.2020;Mandoza,211180,,2010.2020;Lebo Mathosa,245066,,1990.2000.2010.2020;Big Nuz,319981,,2010.2020;TKZEE,309012,,1990.2000.2010.2020
amapiano|Kabza De Small,8671236,,2010.2020;DJ Maphorisa,8355648,,2010.2020;Focalistic,11871785,,2010.2020;Tyla,1220981,1552925732,2010.2020;Costa Titch,13323529,934023503,2010.2020;Zee Nxumalo,158207492,,2020;Babalwa M,102631682,,2020;TXC,268423,1626508795,2010.2020;Pritish S,94204372,1512613636,2020
gqom|DJ LAG,647437,,2010.2020;Distruction Boyz,9854432,,2010.2020;Babes Wodumo,10282494,1108018795,2010.2020
sajazz|Hugh Masekela,6796,,;Abdullah Ibrahim,73231,,
mbaqanga|Mahlathini and the Mahotella Queens,65853,,;Soul Brothers,12148,,;West Nkosi,12690,,;Mahotella Queens,12494,,;Mandisa Dlanga,6416390,,;The Boyoyo Boys,8135592,,
chimurenga|Thomas Mapfumo,12734,,1970.1980.1990.2000.2010.2020;Oliver Mtukudzi,357788,,1970.1980.1990.2000.2010.2020;Stella Chiweshe,170073,,1970.1980.1990.2000.2010.2020
zamrock|WITCH,203418087,,1970.1980;Amanaz,4048889,,1970.1980
marrabenta|Fany Mpfumo,4253687,,;Wazimbo,5946714,,;Ghorwane,67795,,;Eyuphuro,243655,,;Lizha James,5305076,,;Orchestra Marrabenta Star de Mocambique,1387017,,;Mr. Bow,10372754,,
salegy|Jaojoby,153657,,1970.1980.1990.2000.2010.2020;Rossy,810743,,1970.1980.1990.2000.2010.2020;Tarika,12482,,1970.1980.1990.2000.2010.2020;Tence Mena,6445022,,2000.2010.2020;WAWA,74010,,2000.2010.2020;Saramba,4023552,,2000.2010.2020
sega|David Ramen,4042392,,;Annega,74713452,,
benga|Them Mushrooms,299606,,;Sauti Sol,275975,,;George Ramogi,5066106,,;Daudi Kabaka,299604,,
taarab|Siti binti Saad,1236917,,;Bi Kidudé,57838,,;Culture Musical Club,1236200,,
bongoflava|Diamond Platnumz,5259968,,1990.2000.2010.2020;Alikiba,343152,,1990.2000.2010.2020;Lady Jaydee,805933,,2000.2010.2020;A.Y.,4194886,,1990.2000.2010.2020;RAY C,5325699,,2000.2010.2020;Harmonize,8380538,,2010.2020;Marioo,5390118,,2010.2020;Dizasta Vina,67967532,1572598960,2010.2020;DJ Davizo,63927492,,2000.2010.2020
kampala|Nihiloxica,53768842,,2010.2020;Otim Alpha,11846251,,2010.2020;Eddy Kenzo,5818703,,2010.2020
burundi|Khadja Nin,8210,,
somalia|Iftin Band,76018402,,1970.1980.1990.2000.2010.2020
sudan|Abdel Gadir Salim,1257557,,;Sharhabil Ahmed,11736921,,;Abdel Karim Alkabli,4705537,,
gnawa|Mahmoud Guinia,4243696,,;Hamid El Kasri,874905,,;Majid Bekkas,111696,,;Hassan Hakmoun,632910,,;Malika Zarra,430080,,;Imazzalen,133182692,,;Hassan Boussou,4817758,,;Mohamed Errebbaa,146688672,,
ghiwane|Nass el Ghiwane,172264,,1970.1980.1990.2000.2010.2020;Jil Jilala,1223125,,1970.1980.1990.2000.2010.2020;Lemchaheb,456879,,1970.1980.1990.2000.2010.2020
rai|Cheikha Rimitti,68157,,;Khaled,75354,323143474,;Cheb Hasni,101645,,;Rachid Taha,1012,132444,;Faudel,4989,13492433,;Cheikha Rimitti,68157,21498417,;Cheikha Rabia,69209,,;Cheb Bilal,92782,,;Rachid Baba Ahmed,136429392,,;Houari Manar,92751,,;Messaoud Bellemou,8026667,,;Maurice El Medioni,55330,,;Raïna Raï,12474,,;Bouteldja Belkacem,2564251,,;Houari Benchenet,362334,,;Kader Japonais,1229678,,;Cheb Anouar,1197191,,;Cheb Tarik,12685,,;Cheb Akil,92777,,;K-Mel,450933,,;Lotfi Attar,10828382,,;Cheb Redouane,1232065,,;Cheb Azzedine,1270276,,;Houari Dauphin,362332,,;Mohamed Belkhayati,1351369,,;Abderrahmane Djalti,182817407,,;Cheb Moumen,457470,433287059,;Chaba Zohra,1270049,190238990,;Cheb Bello,10391776,,;Cheb Aissa,166822,,
chaabi|El Hadj M'hamed El Anka,1270058,,;Dahmane El Harrachi,12556,,;Amar Ezzahi,1243209,,;Hadj El Anka,6221058,,;Kamel Messaoudi,1351245,,;Mustapha Skandrani,5833361,,;Abdelkader Chaou,456964,,;Abdelmadjid Meskoud,1198110,,;Kamel El Harrachi,279414,,;Abdelkader Bouhi,11666663,,;Aziouz Raïs,1270014,,;Naïma Dziria,1279109,176799541,;Djamel Allam,1351317,,;Mohamed El Badji,61787772,,;Sid Ali Lekkam,4399593,192219229,;Hadj Menouar,4648004,,;Mohamed Zerbout,1233809,,;Dahmane Ben Achour,1233586,,
kabyle|Idir,1427,,1970.1980.1990.2000.2010.2020;Lounès Matoub,70860,,1970.1980.1990.2000.2010.2020;Aït Menguellet,166134,,1970.1980.1990.2000.2010.2020;Hassiba Amrouche,1279145,,1970.1980.1990.2000.2010.2020;Chérif Kheddam,1493483,,1970.1980.1990.2000.2010.2020;Djamel Allam,1351317,,1970.1980.1990.2000.2010.2020;Atmani,5431894,572180804,1970.1980.1990.2000.2010.2020;Rabah Taleb,5382231,,1970.1980.1990.2000.2010.2020;Farid Ferragui,452601,,1970.1980.1990.2000.2010.2020;Rahim,114188,,1980.1990.2000.2010.2020
oudtn|Anouar Brahem,1401,,;Dhafer Youssef,353454,,;Lotfi Bouchnak,1312831,,;Belgaçem Bouguenna,10969346,1151188229,
libya|Ahmed Fakroun,668074,,1970.1980.1990.2000.2010.2020;Najib Alhoush,130712362,,1970.1980.1990.2000.2010.2020;Mohamed Hassan,2178401,,1970.1980.1990.2000.2010.2020
mauritania|Dimi Mint Abba,1294090,,;Noura Mint Seymali,5436826,,;Malouma,56693,,
morna|Cesária Evora,4086,27458425,;Bana,283624851,,;Mayra Andrade,15736,,;Nancy Vieira,358143,,;Fantcha,12566,,;Boy Gé Mendès,12555,,;Mirri Lobo,1269599,,;Luis Morais,312829,,
kora|Foday Musa Suso,127300,,;Sona Jobarteh,10274130,,
gumbe|Super Mama Djombo,1220976,,1970.1980.1990.2000.2010.2020;Nino Galissa,348469,,1970.1980.1990.2000.2010.2020;Manecas Costa,9640,132808745,1980.1990.2000.2010.2020
palmwine|Bai Kamara Jr.,125187,,;Sierra Leone's Refugee All Stars,198439,,
aboriginal|Yothu Yindi,1399266,,;Archie Roach,266817,,
outback|AC/DC,115,,1970.1980.1990.2000.2010.2020;The Birthday Party,9025,,1970.1980.1990.2000.2010.2020;Nick Cave & The Bad Seeds,1581,,1970.1980.1990.2000.2010.2020;Paul Kelly,110369,,1970.1980.1990.2000.2010.2020
ozpsych|Tame Impala,134790,290242959,2000.2010.2020;King Gizzard & The Lizard Wizard,3973121,440629621,2010.2020;Pond,66236,,2000.2010.2020;Courtney Barnett,1701387,479276137,2000.2010.2020;Tash Sultana,10218968,1105306265,2010.2020;Royel Otis,111498872,,2010.2020
dunedin|The Clean,280263,,1980.1990.2000.2010.2020;The Chills,150709,,1980.1990.2000.2010.2020;The Verlaines,265011,,1980.1990.2000.2010.2020
maori|Moana and The Moahunters,4732588,,1980.1990.2000.2010.2020;Stan Walker,331307,,1980.1990.2000.2010.2020
jpop|Hikaru Utada,211217,18756224,1990.2000.2010.2020;AKB48,4043546,292706922,2000.2010.2020;LiSA,11446160,573943518,2000.2010.2020;ARASHI,77565452,548185047,1990.2000.2010.2020;Perfume,515029,351343399,2000.2010.2020;Nana Mizuki,4897191,308629932,2000.2010.2020;Mariya Takeuchi,266352,41754449,1990.2000.2010.2020;IZ*ONE,53330262,1440449616,2010.2020;Yuki Kajiura,4663498,251013990,1990.2000.2010.2020;Miki Matsubara,10830710,259021134,1990.2000.2010.2020;YOASOBI,108153772,1490256993,2010.2020;Berryz Kobo,15082437,207350402,2000.2010.2020;Kalafina,1575953,,2000.2010.2020;Yukari Tamura,5424424,270043493,1990.2000.2010.2020;NiziU,98774292,1519410581,2020;AAA,14918,79789358,2000.2010.2020;Maki Goto,301436251,202113585,1990.2000.2010.2020;Kenshi Yonezu,5289039,530814268,2000.2010.2020;Sumire Uesaka,7242988,631094874,2000.2010.2020;Sora Amamiya,11073602,,2010.2020;Yui Horie,2930561,203031482,1990.2000.2010.2020;Tetsuya Komuro,1284090,256180517,1990.2000.2010.2020;Kikuko Inoue,1293354,,1990.2000.2010.2020;Hey! Say! JUMP,15119451,,2000.2010.2020;Yoko Hikasa,6882347,376826320,2000.2010.2020;Ado,121146382,1492604670,2010.2020;Rië Tanaka,7096891,120459904,1990.2000.2010.2020;Kanon Wakeshima,1447286,546269929,2000.2010.2020;AI,134039,74381958,1990.2000.2010.2020;Hello! Project,293607441,,1990.2000.2010.2020
jfusion|Casiopea,1380184,78904443,1970.1980.1990;Masayoshi Takanaka,1573284,74566445,1970.1980.1990;Ryo Kawasaki,816358,4616331,1970.1980.1990;Sadao Watanabe,317243,298235,1970.1980.1990;Yosuke Yamashita,158718,4214803,1970.1980.1990;Makoto Ozone,76033,75844,1970.1980.1990;Akira Jimbo,4918016,74996188,1970.1980.1990
jrockmain|Number Girl,13625917,,1980.1990.2000.2010.2020;ASIAN KUNG-FU GENERATION,831,,1980.1990.2000.2010.2020;GO!GO!7188,11082,,1990.2000.2010;Boom Boom Satellites,2895,105461375,1990.2000.2010.2020;Doll$Boxx,4400933,,2010.2020;Yurika,4026500,,2010.2020;COOL JOKE,877,,2000.2010.2020;The Boom,1503557,,1980.1990.2000.2010;YUKI,4066,,1990.2000.2010.2020;Novelbright,54689622,,2010.2020;RIDER CHIPS,237667101,,2000.2010.2020;Suchmos,7685208,977044086,2010.2020;Seth,56150,,1990.2000.2010.2020;LUNKHEAD,1178212,,1990.2000.2010.2020;Nav Katze,1349263,,1980.1990.2000.2010.2020;Ginji Ito,4876949,319650815,1980.1990.2000.2010.2020;Bed In,7311276,953899585,2010.2020;blistar,15202381,383870927,2000.2010.2020;Jun Suzuki,4537805,,1980.1990.2000.2010.2020;Tomoyuki Nagasawa,1383434,,2000.2010.2020;IRabBits,49196682,,2000.2010.2020;Jiaen,177283097,,1980.1990.2000.2010.2020;Melody,123505,,1990.2000.2010.2020;SOUTH BLOW,137811932,,2000.2010.2020;Ganbare! Victory,14312181,,2000.2010.2020;anderlust,96406562,1093390544,2010.2020;The 3 minutes,14092443,,2010.2020;Newspeak,526032,1292034933,2010.2020;Upiko,114329882,,2010.2020;DEXCORE,14475847,,2010.2020
visualkei|X JAPAN,969,,1980.1990.2000.2010.2020;LUNA SEA,5935,76035150,1980.1990.2000.2010.2020;Dir en grey,682,,1980.1990.2000.2010.2020;Vivid,118802022,,2000.2010.2020;klaha,401892371,,1990.2000.2010.2020;Janne Da Arc,16904,,1990.2000.2010.2020;MEGAMASSO,6884251,,2000.2010.2020;D'ERLANGER,13694871,,1980.1990.2000.2010.2020;Rentrer En Soi,75715,,2000.2010.2020;Diaura,1397418,,2010.2020;Psycho le Cému,923,,1990.2000.2010.2020;KIRYU,303121,,2000.2010.2020;SOPHIA,148144792,,1990.2000.2010.2020;Der Zibet,1708342,,1980.1990.2000.2010.2020;DANGER☆GANG,362807882,,2000.2010.2020;xaa-xaa,160097972,,2010.2020;Hitsugi,7407850,,2000.2010.2020;Mirage,57329,,1990.2000.2010.2020;FAIRY FORE,353532352,,1990.2000.2010.2020;Chrome Shelled,212011167,,2000.2010.2020;RUKI,5209122,,1990.2000.2010.2020;bis,9353,,2000.2010.2020;Bergerac,5592786,,2000.2010.2020;Jagged Little Pill,219024015,,1990.2000.2010.2020;Purple Stone,158039992,,2010.2020;KAZUAKI,48823881,,2000.2010.2020
anisong|YOKO KANNO,1315228,,1970.1980.1990.2000.2010.2020;LiSA,11446160,573943518,2000.2010.2020;Aimer,8623006,,1970.1980.1990.2000.2010.2020;Nana Mizuki,4897191,308629932,2000.2010.2020;Yukari Tamura,5424424,270043493,1990.2000.2010.2020;Hiroyuki Sawano,1315147,156620523,2000.2010.2020;Yui Horie,2930561,203031482,1990.2000.2010.2020;Sumire Uesaka,7242988,631094874,2000.2010.2020;Yoko Hikasa,6882347,376826320,2000.2010.2020;Nao Tōyama,166243397,689893082,2010.2020;Hironobu Kageyama,9780734,576139319,1970.1980.1990.2000.2010.2020;Shiro Sagisu,4663521,76121793,1970.1980.1990.2000.2010.2020;Yoko Takahashi,7951446,73407309,1990.2000.2010.2020;Eir Aoi,8002046,569938402,2010.2020;JAM Project,6372,266646521,2000.2010.2020;Miku Ito,115290642,1084662565,2010.2020;Kushida Akira,1359443,,1980.1990.2000.2010.2020;Shiina Natsukawa,66704762,1220306302,2010.2020;Masami Okui,4929099,263554940,1990.2000.2010.2020;Masaaki Endoh,49662332,259025989,1990.2000.2010.2020;Satoko Yamano,208717537,307859872,1980.1990.2000.2010.2020;GRANRODEO,14108227,,2000.2010.2020;aki misato,82802192,,2000.2010.2020;Moe Toyota,82262422,,2010.2020;Hideaki Takatori,4929087,76126798,1990.2000.2010.2020;Eizo Sakamoto,7816154,130643002,1980.1990.2000.2010.2020;Masato Shimon,13766321,290852747,1970.1980.1990.2000.2010.2020;Chumei Watanabe,4434187,304694437,1970.1980.1990.2000.2010.2020;Mina Kubota,4897174,276212591,2000.2010.2020;Zaq,3584751,94276579,2010.2020
vgmjp|Michiru Yamane,1966161,,1980.1990.2000.2010.2020;Masaharu Iwata,11189694,,1980.1990.2000.2010.2020;Kumi Tanioka,6348620,,1990.2000.2010.2020;Masafumi Takada,6846943,,1990.2000.2010.2020;Takenobu Mitsuyoshi,9361290,,1990.2000.2010.2020;Manami Matsumae,5352135,,1980.1990.2000.2010.2020;Hideki Sakamoto,8556644,,1990.2000.2010.2020;Mosaic.wav,1311879,,2000.2010.2020;Zuntata,6388604,,1980.1990.2000.2010.2020;Michiko Naruke,6086900,,1990.2000.2010.2020;Falcom Sound Team jdk,90212602,120174391,1980.1990.2000.2010.2020;Miyu Inoue,14448789,,2000.2010.2020;Yasunori Shiono,51057992,,1980.1990.2000.2010.2020;Kicco,82751972,,2000.2010.2020;N.A.N.A.,12649825,,2000.2010.2020;Koichi Namiki,12473636,,1980.1990.2000.2010.2020;Kimihiro Abe,94453312,,2000.2010.2020;Kazuki Yanagawa,14228365,,2000.2010.2020;Hayato Asano,53897652,,2000.2010.2020;Tatsuya Yano,15193593,,2000.2010.2020;Daisuke Achiwa,123592692,,1990.2000.2010.2020
tsugaru|Yoshida Brothers,8889,,;KUNI-KEN,14773571,,
jhiphop|Nujabes,1978,,1990.2000.2010.2020;Rhymester,7984080,,1990.2000.2010.2020;KING GIDDRA,62175572,,1990.2000.2010.2020;Daoko,5344401,547853144,2010.2020;Kohh,5863901,1727997785,2000.2010.2020;Ketsumeishi,4867042,419100566,1990.2000.2010.2020;Hannya,3696971,76126253,1990.2000.2010.2020;Schadaraparr,4892933,74588142,1990.2000.2010.2020;NORIKIYO,5210170,266303694,1990.2000.2010.2020;SALU,4904943,,2010.2020;AKLO,4871010,215974274,2000.2010.2020
khiphop|Epik High,4814124,,1990.2000.2010.2020;Dynamicduo,5585951,,1990.2000.2010.2020;Zico,369105,,1990.2000.2010.2020;iKON,16407,1044506362,2010.2020;JESSI,1165265,911707693,2000.2010.2020;1TYM,3830,,1990.2000.2010.2020;AlphaBAT,5391255,,2010.2020;C Jamm,7631168,722071359,2010.2020;Changmo,12786195,,2010.2020;Swings,4574510,,2000.2010.2020;lIlBOI,85954012,,2000.2010.2020;Okasian,5131823,,2010.2020;Paloalto,10634,718024407,2000.2010.2020;KittiB,5117480,695226130,2010.2020;JTL,4629700,,2000.2010.2020;MC Sniper,4024538,182593893,2000.2010.2020;Loptimist,345433,,2000.2010.2020;Kiggen,4567785,,2000.2010.2020;MFBTY,10812758,,2010.2020;sokodomo,14182599,,2010.2020
krnb|Dean,70036,,2010.2020;HEIZE,6777467,,2010.2020
pansori|LEENALCHI,81087052,,;Park Cho Wol,60892942,,
chineseclassic|Liu Fang,116937,,
hokkien|Jody Chiang,7874772,,;EggPlantEgg,74541982,,;黃妃,7206120,,;Fire Ex.,1290712,,;Michelle Pan,264662,152297993,;Chris Hung,51029732,,;Ruka Banana,192333067,,;Achi,4950853,,;Li Wu Brothers,196483227,,;Lilium,5416,,
vpop|My Tam,863447,,2000.2010.2020;Son Tung M-TP,5400939,,2000.2010.2020;Phuong Vy,1067382,,2000.2010.2020;Suboi,5160282,400263502,2000.2010.2020;Vu Cat Tuong,5975294,874806604,2010.2020;Trong Hieu,11545391,,2000.2010.2020;Uyen Linh,5311241,,2000.2010.2020;Ho Quang Hieu,5087925,,2010.2020;Nguyen Van Chung,5135776,,2000.2010.2020;Erik,159969,,2010.2020;Orange,64196,,2010.2020;Quang Hùng MasterD,76312232,1483574844,2010.2020;Rhyder,64984522,,2010.2020;Soobin,8621616,,2010.2020;Trang Phap,5087926,,2000.2010.2020;Đăng Khôi,9621360,,2000.2010.2020;Đinh Hương,13384341,,2010.2020;Mew Amazing,11300952,,2010.2020;Dtap,90436762,,2010.2020;Nguyen Hoang Duy,9031908,,2000.2010.2020;Pháp Kiều,207794077,,2010.2020;Hale,211189,,2000.2010.2020;Thang,5443881,,2010.2020;Lyhan,68547962,1571539277,2010.2020;Mat Ngoc,5319905,321717026,2000.2010.2020;Monstar,1208950,,2010.2020;Xuan Mai,4396711,,2000.2010.2020;UPRIZE,11882981,,2020;Gà Loading,279735071,1772815205,2020;TIEP.,394150841,6775256444,2010.2020
indopop|Koes Plus,1207813,,1970.1980.1990.2000.2010.2020;Dewa 19,12799,,1970.1980.1990.2000.2010.2020;JKT48,6894035,,2010.2020;StarBe,79624122,,2010.2020
jaipong|Detty Kurnia,9857182,,1970.1980.1990.2000.2010.2020
pinoyhiphop|Gloc-9,4193141,,1990.2000.2010.2020
indianindie|Peter Cat Recording Co.,2304731,,2010.2020;The Local Train,9597678,,2010.2020;Euphoria,3511,,2010.2020
punjabipop|Diljit Dosanjh,1199677,,2000.2010.2020;AP Dhillon,76708242,,2000.2010.2020
ghazal|Begum Akhtar,105901,,;Jagjit Singh,70330,,;Mehdi Hassan,93871,,;Pankaj Udhas,77491,19749462,;Chitra Singh,106336,19094432,;Hirabai Barodekar,121102,,;Richa Sharma,110142,,;Talat Aziz,101500,,;Asad Amanat Ali Khan,100893,,;Akbar Khan,4615984,,
kollywood|Ilaiyaraaja,101677,,1970.1980.1990.2000.2010.2020;A.R. Rahman,491,,1970.1980.1990.2000.2010.2020;Anirudh Ravichander,1516162,,1970.1980.1990.2000.2010.2020
rabindra|Hemanta Mukherjee,105707,,;Debabrata Biswas,102345,,;Kanika Banerjee,106009,,
shaabieg|Hakim,13841,,1970.1980.1990.2000.2010.2020;Shaaban Abdel Rahim,11210558,,1970.1980.1990.2000.2010.2020
egpop|Amr Diab,99345,,1980.1990.2000.2010.2020;Mohamed Mounir,15788,,1980.1990.2000.2010.2020;Ramy Gamal,478534,303769021,2000.2010.2020
lebindie|Mashrou' Leila,997154,,1990.2000.2010.2020;Yasmine Hamdan,1632428,,1990.2000.2010.2020
arabpop|Nancy Ajram,11088,,1990.2000.2010.2020;Elissa,722,,1990.2000.2010.2020;Haifa Wehbe,99302,,1990.2000.2010.2020;Darine Hadchiti,243197,55265487,2000.2010.2020
israrock|Arik Einstein,116623,,1970.1980.1990.2000.2010.2020;Kaveret,10985362,657229211,1970;Mashina,3979371,,1970.1980.1990.2000.2010.2020;Meir Ariel,360333,,1970.1980.1990;Monica Sex,5427254,,1990.2000.2010.2020;Eran Zur,4378417,169717217,1980.1990.2000.2010.2020
iranrap|Yas,75600,474048046,2000.2010.2020;Zedbazi,1622437,,2000.2010.2020;Salome MC,4592191,628588444,2000.2010.2020;amin kashef,181269417,1641677540,2000.2010.2020;Mohammad Azadfar,188476007,1656272593,2010.2020
kurdish|Sivan Perwer,96904,,;Ciwan Haco,112204,,;Aynur Dogan,163777,,
turkrap|Ceza,14546,,1990.2000.2010.2020;Sagopa Kajmer,12934,,1990.2000.2010.2020;Ezhel,8354140,,1990.2000.2010.2020;Norm Ender,11818971,,2000.2010.2020
turku|Aşık Veysel,343782,,;Neset Ertas,111965,,;Musa Eroglu,101625,,;Arif Sag,86338,,;Mustafa Yıldızdoğan,304696,,
varfr|Johnny Hallyday,1060,,;Michel Sardou,4509,,;Claude François,306,,
frpop|Phoenix,15,5500360,2000.2010.2020;Christine and the Queens,1520407,,2000.2010.2020;Clara Luciani,4889156,,2000.2010.2020;Carla Bruni,1038,15046518,2000.2010.2020;Pomme,5382747,498198638,2010.2020;Jena Lee,282194,,2000.2010.2020;Leslie,528,,2000.2010.2020;Clémentine,79979732,,2000.2010.2020;Imen Es,49569672,1420761903,2010.2020;Marine,171939867,1790549673,2010.2020;Lynda,13330,1458545085,2010.2020;Styleto,170886747,,2010.2020;Lyna Mahyem,7995536,,2010.2020;Julien Lieb,266834372,,2010.2020;Bleu Berline,100329052,1522683875,2020;Tessa B.,15306857,,2010.2020;Alexis Carlier,102066502,,2010.2020;James Baker,4482671,,2000.2010.2020;Whities,4930568,1462770486,2010.2020;AGAV,13352443,,2010.2020;Esmée,210306127,,2010.2020;Porte des Princes,301944741,,2020
jazzparis|Barney Wilen,69492,,;Martial Solal,74840,,
bretagne|Alan Stivell,5189,3167281,;Tri Yann,4203,13502081,;Denez Prigent,4750,,;Jacques Pellen,160691,,;Yann-Fañch Kemener,456714,,;Les Ramoneurs de menhirs,95676,284441363,;Gilles Servat,74717,15412070,;Les Soeurs Goadec,1482044,,;Gerard Jaffres,5493856,,;Pascal Lamour,5286855,,;Didier Squiban,85064,,;Startijenn,95675,,;Fleuves,11514337,1183924640,;Jacky Molard,56207,,;Soig Siberil,653,,;Bleizi Ruz,85069,,;Gwerz,311251,,;Pennoù Skoulm,246370,,;Marthe Vassallo,5176041,,;Alain Genty,1369585,,;André Le Meut,6578077,,;Fred Guichen,455303,,;Gilles Le Bigot,667773,,;Jean-Charles Guichen,452585,,;Jean-Luc Roudaut,109674,,;Jean-Michel Veillon,5770381,,;Nicolas Quemener,1482046,,;Patrick Molard,183319,,;Ronan Le Bars,183320,,;Titom,351281,,
corse|A Filetta,162183,,;I Muvrini,3659,,;Canta U Populu Corsu,85082,,
synthwavefr|Kavinsky,13358,,2000.2010.2020;Carpenter Brut,4346304,593656958,2010.2020;Perturbator,4740810,548930485,2010.2020;College,68581,,2000.2010.2020
belgianscene|Stromae,310260,,2010.2020;Angèle,1042268,,2010.2020;Damso,9197980,,2010.2020
ebm|Front 242,3788,,1980.1990.2000.2010.2020;Nitzer Ebb,210652,,1980.1990.2000.2010.2020;Absolute Body Control,818035,,1980.1990.2000.2010.2020;Vomito Negro,353457,,1980.1990.2000.2010.2020
nederpop|Golden Earring,6875,,1960.1970.1980.1990.2000.2010.2020;Shocking Blue,9055,,1960.1970.1980.1990.2000.2010.2020;Marco Borsato,13657,121287973,1990.2000.2010.2020;Roxy Dekker,126228992,1557844527,2020;Nielson,3897901,,2000.2010.2020;MEAU,100244112,1526602781,2020;Arno Krabman,4424490,,2000.2010.2020;Jet van der Steen,54865922,1588411473,2010.2020;Danique,1267650,,2010.2020;Roxy Rosa,68643042,,2010.2020;Vic Willems,7851884,,2010.2020;Laura Sjin,13318797,,2010.2020;Irene Hin,163641127,,2020;Lola Cedès,81861262,,2000.2010.2020;Faske,84463042,,2020;Ben Forte,12376052,,2010.2020;Nienke Leone,224403515,,2010.2020
merseybeat|The Beatles,1,136975,;Gerry & The Pacemakers,1886,14571352,;The Searchers,1894,,
madchester|The Stone Roses,2731,,1980.1990;Happy Mondays,1310,,1980.1990;Inspiral Carpets,210651,,1980.1990
loversrock|Janet Kay,183638,,1970.1980.1990.2000.2010.2020;Carroll Thompson,109785,73211838,1970.1980.1990.2000.2010.2020;Dennis Bovell,243311,,1970.1980.1990.2000.2010.2020
ukdrill|Headie One,12676237,1235623728,2010.2020;Loski,7682224,,2010.2020
ukjazz|Ezra Collective,13882529,,2010.2020;Sons Of Kemet,4964353,,2010.2020;Nubya Garcia,9872848,,2010.2020
ukambient|Brian Eno,2042,38124,1970.1980.1990.2000.2010.2020;The Orb,68163,77255,1980.1990.2000.2010.2020;The KLF,2846,,1970.1980.1990.2000.2010.2020
irishrock|U2,163,,1970.1980.1990.2000.2010.2020;Thin Lizzy,2139,,1970.1980.1990.2000.2010.2020;The Cranberries,196,,1970.1980.1990.2000.2010.2020
deutschrap|Kool Savas,72038,,1990.2000.2010.2020;Haftbefehl,807606,321946239,2010.2020;Fler,7881,56651502,1990.2000.2010.2020;Casper,396351,1391979812,2000.2010.2020;Saad,1395594,,2000.2010.2020;Dendemann,16616,104013120,1990.2000.2010.2020;Luciano,12632197,1168706047,2010.2020;badmómzjay,67823492,1467754372,2020;SXTN,9454970,1231662712,2010.2020;Silla,583155,,2000.2010.2020;Bausa,5210092,708229222,2010.2020;Pashanim,61343932,1455932742,2010.2020;Toni-L,4549099,,1990.2000.2010.2020;Taktloss,985381,,1990.2000.2010.2020;Samson jones,5497985,,1990.2000.2010.2020;Bero Bass,5210399,,2000.2010.2020;Harris,336093,,1990.2000.2010.2020;BattleBoi Basti,4801915,,2000.2010.2020;King Orgasmus One,583154,,1990.2000.2010.2020;grim104,5336293,,2010.2020;Miami Yacine,10877418,1144886059,1990.2000.2010.2020;Zugezogen Maskulin,6942611,803084645,2010.2020;Blokkmonsta,2577301,,2000.2010.2020;AchtVier,1390470,,2000.2010.2020;HEXER,395278,1438687317,2010.2020;Massive Töne,65048,,1990.2000.2010.2020;Spezializtz,80581,,1990.2000.2010.2020;Stieber Twins,454408,,1990.2000.2010.2020;D-Bo,427733,,1990.2000.2010.2020;Gauner,334778,213618488,1990.2000.2010.2020
hamburg|Tocotronic,3472,,1990.2000.2010.2020;Blumfeld,70594,,1990.2000.2010.2020;Die Sterne,145568,14953252,1990.2000.2010.2020;Die Braut haut ins Auge,7683256,,1990.2000.2010.2020
itpop|Eros Ramazzotti,938,,1980.1990.2000.2010.2020;Laura Pausini,1456,,1980.1990.2000.2010.2020;Zucchero,2851,,1980.1990.2000.2010.2020
itrap|Articolo 31,10855,,1990.2000.2010.2020;Fabri Fibra,7979,,1990.2000.2010.2020;Club Dogo,186233,,1990.2000.2010.2020;Geolier,48975581,1414503043,2010.2020;Shiva,2936,1477657249,2010.2020;Madame,57573792,1450567125,2010.2020;Rondodasosa,82531122,1493411752,2020;Baby Gang,6855525,,2010.2020;Tony Effe,12726119,1244906381,2000.2010.2020;Dj Gruff,76631,,1990.2000.2010.2020;Kid Yugi,139795852,1577365560,2010.2020;Dj Enzo,69772,,1990.2000.2010.2020;Dj Shocca,186234,,1990.2000.2010.2020;Niky Savage,152910402,,2010.2020;Vale pain,57841142,,2010.2020;Silent Bob,864178,569578315,2010.2020;Escomar,128072682,,2010.2020
italohouse|Datura,145955,,1980.1990;Alex Party,330333,267660843,1990;Double Dee,11878,,1990
spanpop|Mecano,357,,1980.1990.2000.2010.2020;Alejandro Sanz,4479,,1980.1990.2000.2010.2020;Amaral,2446,,1980.1990.2000.2010.2020
newflamenco|Ketama,75249,,1980.1990.2000.2010.2020;Pata Negra,75285,,1980.1990.2000.2010.2020;ROSALÍA,554792,313845115,2010.2020;C. Tangana,5620251,600574924,2000.2010.2020;Las Grecas,79344,,1980.1990.2000.2010.2020;Lole y Manuel,12497,,1980.1990.2000.2010.2020;Maita Vende Ca,74307,202638002,1980.1990.2000.2010.2020;Demarco Flamenco,9801076,,1990.2000.2010.2020;El Combo Linga,64817,118168934,1990.2000.2010.2020;Miguel Campello,1194541,,1990.2000.2010.2020
spindie|Los Planetas,4904,,1990.2000.2010.2020;Vetusta Morla,262717,,1990.2000.2010.2020;Triángulo de Amor Bizarro,470889,,1990.2000.2010.2020
intervencao|Jose Afonso,206467,,;José Mário Branco,1588697,,;Sérgio Godinho,240601,,;Luis Cilia,3064291,,;Francisco Fanhais,4883537,,
laiko|Stelios Kazantzidis,171012,,;Giorgos Dalaras,70113,,;Haris Alexiou,80597,39701368,;Marinella,70189,39700037,;Agathonas Iakovidis,101014,,;Antonis Remos,70138,,;Glykeria,12700,18795369,;Roza Eskenazy,435998,68839092,;Nikos Vertis,80956,60931226,;Giorgos Mazonakis,81110,56904265,;Sotiria Bellou,125038,,;Konstantinos Argiros,1569225,,;Eleftheria Arvanitaki,80609,,;Natasa Theodoridou,70229,26388376,;Notis Sfakianakis,79664,,;Vasilis Karras,215309,,;Pantelis Pantelidis,4448218,550603572,;Peggy Zina,211089,39700177,;Nikos Oikonomopoulos,49346372,1418549697,;Vassilis Tsitsanis,77706,,;Elli Kokkinou,69664,,;Dionysis Savvopoulos,80921,,;Dimitris Mitropanos,243362,,;Irini Merkouri,79989,,;Marika Ninou,80832,,;Eleni Vitali,69873,215074758,;Rita Sakellariou,81155,,;Grigoris Bithikotsis,145877,,;Phoebus,159905,,;Manolis Chiotis,740599,,
swejazz|Jan Johansson,1447655,,;Monica Zetterlund,75039,,;Lars Gullin,210061,,
swehouse|Swedish House Mafia,407188,375569761,2000.2010.2020;Avicii,293585,,2000.2010.2020;Pryda,167920,27065447,2000.2010.2020;AN21,471649,,2000.2010.2020;Dimitri Vangelis & Wyman,1622015,,2010.2020;Marcus Schossow,269719,262637657,2000.2010.2020;Kaaze,5488118,803119165,2000.2010.2020;Manse,4552872,202996280,2010.2020;anamē ,10095674,1615014643,2020
russpop|t.A.T.u.,37,,1990.2000.2010.2020;Елена Темникова,7100349,661638057,2000.2010.2020;Александр Шоуа,4657235,1097757555,1990.2000.2010.2020;CMH,13199391,1286472066,2010.2020
russrap|Kasta,2795521,,1990.2000.2010.2020;Noize MC,148130,,1990.2000.2010.2020;Oxxxymiron,291076,,1990.2000.2010.2020;Morgenshtern,14468689,1371400021,2010.2020;Miyagi & Andy Panda,57256202,1408882613,2010.2020;CMH,13199391,1286472066,2010.2020;Сява,5027579,,2000.2010.2020;163Onmyneck,62817482,,2020;3H Company,145876852,1584366504,2020
bards|Vladimir Vysotsky,1230245,,;Bulat Okudzhava,4466625,,
novival|IDOLI,1982661,,1970.1980.1990;Haustor,321649,,1970.1980.1990
rnbus|Mary J. Blige,152,,1990.2000.2010.2020;Aaliyah,206,,1990.2000.2010.2020;SZA,5531258,605800394,2010.2020;R. Kelly,185,140083,1990.2000.2010;Missy Elliott,91,162802,1990.2000.2010.2020;Khalid,362326,82842423,2010.2020;TLC,183,17360,1990.2000.2010.2020;Gnarls Barkley,3467,129039724,2000.2010;Kehlani,5603027,690126399,2000.2010.2020;Normani,12549876,1351375726,2010.2020;H.E.R.,8114447,123049323,2010.2020;Lauren Jauregui,10433448,935727844,2010.2020;Don Toliver,13631667,1237012992,2010.2020;James Ingram,15679,,1990.2000.2010;THE-DREAM,75530,,1990.2000.2010.2020;Jazmine Sullivan,134123,27880734,2000.2010.2020;Bryson Tiller,7004075,642591128,2010.2020;Dinah Jane,5114236,467700476,2010.2020;Gunna,4344192,1236267297,2010.2020;Mike Will Made-It,5147523,511333957,2010.2020;Victoria Monét,5000503,540070252,2010.2020;Ruben Studdard,256,1574875,2000.2010.2020;Summer Walker,14482665,990402287,2010.2020;Stacie Orrico,3934,,1990.2000.2010.2020;Neptunes,8085829,148040071,1990.2000.2010.2020;Sister Sledge,2397,721030,1990.2000.2010.2020;Jeremih,196045,303296550,2000.2010.2020;98°,1571829,257902,1990.2000.2010.2020;Anthony Hamilton,4654,2089624,1990.2000.2010.2020;Teddy Riley,186533,,1990.2000.2010.2020
uspop|Michael Jackson,259,,1980.1990.2000.2010.2020;Madonna,290,,1980.1990.2000.2010.2020;Taylor Swift,12246,,1980.1990.2000.2010.2020
indieus|Pavement,1676,,1980.1990.2000.2010.2020;Yo La Tengo,1587,2959228,1980.1990.2000.2010.2020;The Strokes,569,560289,1990.2000.2010.2020;Sonic Youth,1302,36034,1980.1990.2000.2010;Pixies,652,2730151,1980.1990.2000.2010.2020;Elliott Smith,1023,2893902,1990.2000;The Black Keys,2483,5893059,2000.2010.2020;Interpol,1652,2960765,1990.2000.2010.2020;Yeah Yeah Yeahs,964,1265171,2000.2010.2020;Phoebe Bridgers,1058631,697833299,2010.2020;LP,112259,516169807,2000.2010.2020;Lee Ranaldo,116580,,1980.1990.2000.2010.2020;Neutral Milk Hotel,2189,5611466,1980.1990;Julian Casablancas,295821,560395,1990.2000.2010.2020;Brandon Flowers,560341,23934543,2000.2010.2020;Death Cab for Cutie,383,5448636,1990.2000.2010.2020;HAIM,93674,164483115,2000.2010.2020;Josh Klinghoffer,4213811,,1990.2000.2010.2020;Modest Mouse,1237,467112,1990.2000.2010.2020;The National,1578,51075707,1990.2000.2010.2020;Daniel Johnston,8508,,1980.1990.2000.2010;Bright Eyes,947,6547614,1990.2000.2010.2020;!!!,2824,213181158,1990.2000.2010.2020;Portugal. The Man,181878,167649475,2000.2010.2020;Sixpence None the Richer,3240,22683,1990.2000.2010.2020;Beach House,75055,,2000.2010.2020;d4vd,153913832,1599361691,2020;Liz Phair,2280,,1990.2000.2010.2020;Karen O,869752,199356498,2000.2010.2020;Frank Black,1631,,1980.1990.2000.2010.2020
emo|Rites of Spring,1021335,,1980.1990.2000.2010.2020;Sunny Day Real Estate,3547,3248555,1990.2000.2010.2020;American Football,988403,,1980.1990.2000.2010.2020;Death Cab for Cutie,383,5448636,1990.2000.2010.2020;At the Drive-In,1868,41990355,1990.2000.2010;Escape the Fate,12882,145719026,2000.2010.2020;Falling In Reverse,1346116,439592053,2000.2010.2020;Alesana,12809,120993966,2000.2010.2020;The Red Jumpsuit Apparatus,8621,130037074,2000.2010.2020;Alkaline Trio,944,2901509,1990.2000.2010.2020;Embrace,1510,,1980;Conor Oberst,110791,,1990.2000.2010.2020;Anberlin,8633,16269045,2000.2010.2020;Secondhand Serenade,12247,,2000.2010.2020;The Gaslight Anthem,61463,206699235,2000.2010.2020;Hawthorne Heights,949,92149634,2000.2010.2020;Saosin,12025,28673579,2000.2010.2020;Dashboard Confessional,1349,1798548,2000.2010.2020;Sugarcult,840,5548611,1990.2000.2010.2020;Brand New,946,3630732,2000.2010.2020;The Ataris,4224,1046357,1990.2000.2010.2020;The Maine,66730,268579357,2000.2010.2020;I See Stars,210223,310523954,2000.2010.2020;The Academy Is...,2926,75024274,2000.2010;Jane Remover,170234767,1448393745,2010.2020;Icon For Hire,998248,443877750,2000.2010.2020;Something Corporate,337,67857,1990.2000.2010;Wipers,6909,,1980.1990;Scary Kids Scaring Kids,70050,,2000.2010.2020;Title Fight,389540,262589827,2000.2010.2020
thrash|Metallica,119,3996865,1980.1990.2000.2010.2020;Slayer,3048,414425,1980.1990.2000.2010;Megadeth,3487,488289,1980.1990.2000;Kirk Hammett,4422669,48917375,1980.1990.2000.2010.2020;Anthrax,3580,80417,1980.1990.2000.2010.2020;Kerry King,4420135,,1980.1990.2000.2010.2020;Testament,13193,157139,1980.1990.2000.2010.2020;Machine Head,536,16638695,1990.2000.2010.2020;Soulfly,537,15772893,1990.2000.2010.2020;Trivium,1245,47123955,2000.2010.2020;Iced Earth,5797,18030030,1980.1990.2000.2010.2020;Exodus,16737,209763908,1980.1990.2000.2010.2020;Overkill,5584,,1980.1990.2000.2010.2020;George Fisher,1316535,,1980.1990.2000.2010.2020;Nevermore,6580,18030088,1990.2000.2010.2020;Chris Broderick,4786418,,1980.1990.2000.2010.2020;Ministry,677,,1980.1990.2000.2010.2020;Nick Menza,4564892,,1980.1990.2000.2010.2020;Death Angel,7103,,1980.1990.2000.2010.2020;Metal Church,266681,612150,1980.1990.2000.2010.2020;Possessed,197313,213047691,1980.1990.2000.2010.2020;Gary Holt,4675150,,1980.1990.2000.2010.2020;Cavalera Conspiracy,68247,273152410,2000.2010.2020;Body Count,2987,645352,1990.2000.2010.2020;Chris Poland,1262066,,1980.1990.2000.2010.2020;Flotsam And Jetsam,122069,,1980.1990.2000.2010.2020;GWAR,13096,,1980.1990.2000.2010.2020;Municipal Waste,131940,81322810,2000.2010.2020;Shadows Fall,4504,18090585,1990.2000.2010.2020;Eric Peterson,1175451,,1980.1990.2000.2010.2020
neosoul|D'Angelo,5004,640286,1990.2000.2010.2020;Erykah Badu,2056,,1990.2000.2010.2020;Lauryn Hill,127408692,,1990.2000.2010.2020;SZA,5531258,605800394,2010.2020;Gnarls Barkley,3467,129039724,2000.2010;Kehlani,5603027,690126399,2000.2010.2020;Kelis,2514,772086,1990.2000.2010.2020;Anthony Hamilton,4654,2089624,1990.2000.2010.2020;Thundercat,546520,367322286,2000.2010.2020;Leela James,5841,3477512,2000.2010.2020;Ravyn Lenae,8973774,1044417443,2010.2020;Iyeoka,2250711,277193680,1990.2000.2010.2020;Naïka,5516666,552351691,2010.2020;UMI,372856,,2010.2020;Durand Bernarr,5374412,,2000.2010.2020;Elisabeth Withers,243551,,1990.2000.2010.2020;Liv.E,12948063,1492448432,2010.2020;JazzyFatNastees,1160,337574,1990.2000.2010.2020;The National Trust,14635033,,1990.2000.2010.2020;Dr. Dundiff,6943207,,2000.2010.2020
hyphy|E-40,5056,,2000.2010.2020;Mac Dre,464618,,2000.2010.2020;Sage The Gemini,4308309,,2000.2010.2020;Keak da Sneak,13534,7176431,2000.2010.2020;B Legit,392216,,2000.2010.2020;Traxamillion,467013,,2000.2010.2020;Andre Nickatina,15001,,2000.2010.2020;Turf Talk,15290,,2000.2010.2020;Reek Daddy,1232942,,2000.2010.2020;Sleep Dank,478726,,2000.2010.2020
exotica|Arthur Lyman,5676,,;Les Baxter,10318,,;Tak Shindo,1500625,,
minimalism|Steve Reich,15808,,;Philip Glass,4726,791154,;Terry Riley,54756,,;John Adams,64274,285089,;Harold Budd,7406,,;Nico Muhly,113084,41949561,;Michael Torke,1328605,4629207,;Julius Eastman,1340104,,;Charlemagne Palestine,88977,,;Kali Malone,12281358,998593039,;Stars of the Lid,60857,,;Yoshi Wada,6073776,1397894676,;Richard Maxfield,88975,,;Jason Falkner,4713,,;Rafael Anton Irisarri,411868,309466665,
montreal|Arcade Fire,1201,,2000.2010.2020
banda|Banda El Recodo,16319,,;Julion Alvarez.,244374802,,;La Arrolladora Banda El Limon,148586,272094455,;Remmy Valenzuela,4044277,,;Luis Angel "El Flaco",85216072,1497949275,;Gutty Quezada y Su 2zero6,12104284,1531754141,;Banda Carnaval,324415,310080082,;Charly Pérez,4596645,319761741,;Beto Peña,8411864,1016846417,;Toño Lizarraga,4482419,352482530,;Banda Tierra Mojada,7707978,,;Banda La Misma Tierra,6083242,1211809613,
tumbados|Natanael Cano,15304117,1406984792,2010.2020;Peso Pluma,80365122,1500139475,2020;Junior H,54047652,1442059565,2010.2020;Luis R Conriquez,14004075,1252271456,2010.2020;Chino Pacas,197607707,1666295765,2020;Victor Cibrian,55958512,,2020;Óscar Maydon,101282642,1524147696,2010.2020;Tito Double P,216346095,1690905306,2010.2020;Sofía Arlette,67049432,,2010.2020;Neton Vega,212949977,1686896695,2020;Kevin AMF,218766155,,2020
rockmx|Café Tacvba,74311,,1980.1990.2000.2010.2020;Maldita Vecindad,407496,,1980.1990.2000.2010.2020;Victimas Del Doctor Cerebro,215642,102247662,1990.2000.2010.2020
timba|Los Van Van,11173,,1990.2000.2010.2020;NG La Banda,12861,,1990.2000.2010.2020;Charanga Habanera,147842,,1990.2000.2010.2020;David Calzado Y Su Charanga Habanera,54819,,1990.2000.2010.2020;Maikel Blanco,1332576,,1990.2000.2010.2020;Tirso Duarte,349728,,1990.2000.2010.2020;Vernis Hernández,5875955,880521822,2000.2010.2020;Dantes Cardosa,9442502,1064995034,1990.2000.2010.2020;Bamboleo,101946,,1990.2000.2010.2020;Manolito Simonet,390875,,1990.2000.2010.2020;Fidel Morales,6137860,,1990.2000.2010.2020;Juan Carlos Formell,76983,,1990.2000.2010.2020;Alain Almeida,80123762,1490185907,1990.2000.2010.2020
trova|Silvio Rodríguez,4340,303508,1960.1970.1980.1990.2000.2010.2020;Pablo Milanés,75087,,1960.1970.1980.1990.2000.2010.2020;Carlos Varela,10733,,1980.1990.2000.2010.2020;Sara Gonzalez,83150,,1970.1980.1990.2000.2010;Los Compadres,92596,,1960.1970.1980.1990.2000.2010.2020;Grupo Manguaré,349666,,1970.1980.1990.2000.2010.2020;Moncada,353637,,1970.1980.1990.2000.2010.2020
plena|Manuel Jimenez,123808,,;Plena Libre,497652,,;Los Pleneros de la 21,301951,,
dembow|Chimbala,3674121,,2000.2010.2020;Yailin la Mas Viral,87253872,1501077681,2010.2020;Lapiz Conciente,343097,274133038,2000.2010.2020;Kiubbah Malon,8541788,,2000.2010.2020;La Insuperable,5248789,,2000.2010.2020;Rochy RD,14554749,,2010.2020;La Perversa,85418042,,2010.2020;Nino Freestyle,14534647,,2010.2020;Flow Celestial,1955831,475773677,2000.2010.2020
mento|The Jolly Boys,12560,,;Stanley Beckford,12389,,;LORD FLEA,541172,,
mpb|Chico Buarque,3543,,1960.1970.1980.1990.2000.2010.2020;Milton Nascimento,4720,10453,1960.1970.1980.1990.2000.2010.2020;Gal Costa,12038,,1960.1970.1980.1990.2000.2010.2020;Gilberto Gil,2077,,1960.1970.1980.1990.2000.2010.2020;Caetano Veloso,232,134260,1960.1970.1980.1990.2000.2010.2020;Elis Regina,15827,117940,1960.1970.1980;Claudia Leitte,144068,206193441,2000.2010.2020;Maria Bethânia,15588,82810,1960.1970.1980.1990.2000.2010.2020;Toquinho,80624,1105787,1960.1970.1980.1990.2000.2010.2020;Jorge Ben Jor,4917,274604393,1960.1970.1980.1990.2000.2010.2020;Marisa Monte,13523,,1980.1990.2000.2010.2020;Elza Soares,9727,,1960.1970.1980.1990.2000.2010.2020;Cazuza,14578,71466902,1980.1990;Os Mutantes,110459,,1960.1970.1980.1990.2000.2010.2020;Ana Carolina,7144,140705285,1990.2000.2010.2020;Cássia Eller,13576,406399,1990.2000;Maria Rita,4334,6748928,2000.2010.2020;Ivan Lins,9743,89016,1960.1970.1980.1990.2000.2010.2020;Adriana Calcanhotto,4333,1740456,1980.1990.2000.2010.2020;Clara Nunes,12524,3735743,1960.1970.1980;Tania Maria,74550,,1960.1970.1980.1990.2000.2010.2020;Vanessa da Mata,16993,6487754,2000.2010.2020;Tim Maia,13704,6931042,1960.1970.1980.1990.2000.2010.2020;Alcione,15846,1740403,1970.1980.1990.2000.2010.2020;Nelson Ned,102712,,1960.1970.1980.1990.2000.2010.2020;Djavan,14687,10416,1970.1980.1990.2000.2010.2020;Dona Ivone Lara,434727,,1970.1980.1990.2000.2010.2020;João Bosco,12727,,1970.1980.1990.2000.2010.2020;Lenine,12030,,1970.1980.1990.2000.2010.2020;Paulinho da Viola,12459,,1960.1970.1980.1990.2000.2010.2020
sertanejo|Chitãozinho & Xororó,15355,205145954,1980.1990.2000.2010.2020;Zezé Di Camargo & Luciano,269973,110027809,1990.2000.2010.2020;Marília Mendonça,7068771,723844870,2010.2020;Gusttavo Lima,1541592,444579807,1990.2000.2010.2020;Nelson Ned,102712,,1980.1990.2000.2010.2020;Amado Batista,15032,74880083,1980.1990.2000.2010.2020;Cristiano Araújo,1702206,470516194,1990.2000.2010;Roberta Miranda,65349,,1980.1990.2000.2010.2020;Alex Ferrari,2877311,382149247,2010.2020;Naiara Azevedo,4986093,,2010.2020;Zé Felipe,5576810,,2010.2020;Sula Miranda,4899735,559222627,1980.1990.2000.2010.2020;Maiara & Maraisa,6511779,,2000.2010.2020;Jorge & Mateus,3881631,503554352,2000.2010.2020;Leonardo,109903,,1980.1990.2000.2010.2020;Simone & Simaria,4542250,542315674,2000.2010.2020;Rick Sollo,6869333,464890781,1980.1990.2000.2010.2020;Israel & Rodolffo,5200697,,2000.2010.2020;Leo Rodriguez,1081962,,2000.2010.2020;Parrerito,4835213,,1980.1990.2000.2010.2020;Bruno & Marrone,15055,110028416,1980.1990.2000.2010.2020;Milionário & José Rico,1459493,,1980.1990.2000.2010.2020;Maria Cecília & Rodolfo,1264080,337210130,2000.2010.2020;Dave Maclean,1562051,,1980.1990.2000.2010.2020;Juliano Cezar,115954,,1980.1990.2000.2010.2020;Zezé Di Camargo,883367,,1980.1990.2000.2010.2020;Henrique & Juliano,4876653,589477027,2010.2020;Yasmin Santos,13515845,,2010.2020;Flay,4450323,,2010.2020;Fernando & Sorocaba,1264687,,2000.2010.2020
pagode|Zeca Pagodinho,188053,,1980.1990.2000.2010.2020;Exaltasamba,243657,,1980.1990.2000.2010.2020
brrock|Legião Urbana,15810,,1980.1990.2000.2010.2020;Titãs,17005,,1980.1990.2000.2010.2020;Os Paralamas do Sucesso,16230,,1980.1990.2000.2010.2020;Merlin,74918442,,1990.2000.2010.2020;Barão Vermelho,13946,208022832,1980.1990.2000.2010.2020;Milton Guedes,495843,,1980.1990.2000.2010.2020;Pouca Vogal,1264090,,2000.2010.2020;The Baggios,4684456,,2000.2010.2020;Maria Bacana,14221261,,1990.2000.2010.2020
clube|Milton Nascimento,4720,,1970.1980.1990.2000.2010.2020;Lô Borges,188390,,1970.1980.1990.2000.2010.2020;Beto Guedes,242661,,1970.1980.1990.2000.2010.2020
brjazz|Hermeto Pascoal,207224,,1970.1980.1990.2000.2010.2020;Egberto Gismonti,14649,,1970.1980.1990.2000.2010.2020
tecnobrega|Gang Do Eletro,1620513,,2000.2010.2020;Banda Uó,4087043,,2010.2020;Zaynara,123326172,1563707585,2010.2020
tango|Carlos Gardel,4077,,;Aníbal Troilo,15559,131977653,;Osvaldo Pugliese,100076,,;Astor Piazzolla,2899,222560,;Juan D'Arienzo,98088,,;Carlos Di Sarli,101529,,;Alfredo Le Pera,3801171,,;Enrique Cadicamo,1562206,,;Rodolfo Biagi,88327,,;Horacio Salgan,195699,1504105,;Edgardo Donato,196456,,;Agustín Magaldi,356282,,;Julio De Caro,196455,,;Gerardo Gandini,103359,,;Horacio Ferrer,3018131,,;Eladia Blazquez,243520,,;Eduardo Arolas,1289710,,;Roberto Firpo,88350,,;Leopoldo Federico,117114,,;Osvaldo Fresedo,104735,,;Homero Manzi,3437271,,;Miguel Calo,241732,,;Juan de Dios Filiberto,3003071,869655,;Juan Carlos Cobian,1617566,,;Rosita Quiroga,273194,,;Atilio Stampone,144271,,;Carlos Acuna,1024865,,;Vicente Greco,1289708,,;Lucio Demare,103720,,;Pedro Laurenz,88337,,
cumbiavillera|Damas Gratis,304435,,2000.2010.2020;Pibes Chorros,817739,,2000.2010.2020;Yerba Brava,379852,,1990.2000.2010.2020;Flor De Piedra,4318679,,1990.2000.2010.2020;Mala Fama,303047,213140636,1990.2000.2010.2020;Meta Guacha,821206,,1990.2000.2010.2020;Ilan Amores,12842953,1260974024,2010.2020
chamame|Transito Cocomarola,361663,,;Raul Barboza,101495,,;Chango Spasiuk,102721,25517520,;Alejandro Brittes,5207799,,;Cuarteto Santa Ana,458269,,;Rubén Miño,4197035,,;Blasito Martínez Riera,9555502,,;Blas Martínez Riera Grupo,5296076,,;Litoral mitá,89412772,,;Gregorio de la Vega,5531084,250022641,;Carlos Infante,102273,6141763,
argtrap|DUKI,4902904,408527217,2010.2020;Bizarrap,12487862,1239658213,2010.2020;Nicki Nicole,13299379,,2010.2020;KHEA,13028375,1271869902,2010.2020;Paulo Londra,12637039,1275513130,2010.2020;Maria Becerra,14343187,395643318,2010.2020;Tiago PZK,49364062,1418625625,2010.2020;CA7RIEL & Paco Amoroso,249999492,,2010.2020;YSY A,12991285,1270499144,2010.2020;C.R.O,13571283,1399146439,2010.2020;Big One,56903,184580107,2010.2020;Zaramay,12324494,,2010.2020;Midel,13024465,,2010.2020;Lil Troca,51470892,,2010.2020;Bhavi,13529333,,2010.2020
chilepop|Los Jaivas,245228,,1970.1980.1990.2000.2010.2020;Mon Laferte,5284515,,1970.1980.1990.2000.2010.2020
reggaetoncol|Legarda,10272878,,2010
salsave|Dimension Latina,96623,,1970.1980.1990.2000.2010.2020;Billo's Caracas Boys,98279,,1970.1980.1990.2000.2010.2020;Canelita Medina,1301687,,1970.1980.1990.2000.2010.2020;Dimension Latina,96623,,1970.1980.1990.2000.2010.2020;Servando & Florentino,1256498,,1990.2000.2010.2020;Trina Medina,4749664,,1990.2000.2010.2020;Oscarcito,463689,,1990.2000.2010.2020;Salserín,1256499,,1990.2000.2010.2020;José Alberto Mugrabi,9965740,,1970.1980.1990.2000.2010.2020
nghighlife|Rex Lawson,1267947,,;Oliver De Coque,1403651,,;Fela Kuti,9440,55088,;Victor Uwaifo,607345,,;Ayinde Bakare,575561,,;Sonny Okosun,128013,,;Dele Ojo,575581,,;Theresa Onuorah,7588686,,;Umu Obiligbo,14755151,,;Emma Ogosi,1213943,,;Chief Udoh Essiet,1430281,,
alte|Tems,13905711,,2010.2020;Ayra Starr,110616822,1536429348,2010.2020
afrohouse|Black Coffee,314870,,2000.2010.2020;Culoe De Song,320416,,2000.2010.2020;Da Capo,85267,,2000.2010.2020;Pritish S,94204372,1512613636,2020
gengetone|Ethic Entertainment,67241482,,2010.2020;Boondocks Gang,68770162,,2010.2020
singeli|Bamba Pana,50198092,,2010.2020
soukous|Kanda Bongo Man,84383,,1980.1990.2000.2010.2020;Pépé Kallé,10622,,1990.2000.2010.2020;Koffi Olomidé,84324,,1980.1990.2000.2010.2020;Abeti Masikini,457025,,1980.1990.2000.2010.2020;Sam Mangwana,9649,,1980.1990.2000.2010.2020;Tabu Ley Rochereau,103702,,1980.1990.2000.2010.2020;Ferre Gola,400124,,1990.2000.2010.2020;Madilu System,55416,,1980.1990.2000.2010.2020;Diblo Dibala,84391,,1980.1990.2000.2010.2020;Awilo Longomba,456282,,1980.1990.2000.2010.2020;Docteur Nico,84417,,1980.1990.2000.2010.2020;Wenge Musica,84330,,1980.1990.2000.2010.2020;Malage De Lugendo,84368,,1980.1990.2000.2010.2020;Lokassa Ya Mbongo,84381,,1980.1990.2000.2010.2020;Orchestre Afrisa International,11499628,,1980.1990.2000.2010.2020
ethpop|Aster Aweke,84315,,1990.2000.2010.2020;Teddy Afro,4400186,,1990.2000.2010.2020;Gigi,173711,,1990.2000.2010.2020;Tamrat Desta,5310163,,2000.2010.2020
senhiphop|Positive Black Soul,67520,,1980.1990.2000.2010.2020;Didier Awadi,83899,,1980.1990.2000.2010.2020
mandinggriot|Salif Keita,1399,,;Kandia Kouyaté,55413,,;Bassekou Kouyate,398173,,
reggaeci|Alpha Blondy,714,,1980.1990.2000.2010.2020;Tiken Jah Fakoly,430,,1980.1990.2000.2010.2020;Ismaël Isaac,55407,,1980.1990.2000.2010.2020
chaabima|Daoudia,1613725,,1970.1980.1990.2000.2010.2020;Mohamed Rouicha,2301581,,1970.1980.1990.2000.2010.2020;Fatna Bent L'Houcine,4571753,,1970.1980.1990.2000.2010.2020;Haja hamounia,183878557,,1970.1980.1990.2000.2010.2020;Noujoum Bourgogne,10211072,,1980.1990.2000.2010.2020
kizomba|Eduardo Paim,1654693,,1980.1990.2000.2010.2020;Anselmo Ralph,1271439,,1980.1990.2000.2010.2020;C4 Pedro,4243694,,1980.1990.2000.2010.2020;Celma Ribas,509079,377375845,2000.2010.2020;Yola Araujo,3130341,,1990.2000.2010.2020;PUTO PORTUGUES,253646,,2000.2010.2020;Chelsy Shantel,802676,268363143,2000.2010.2020
funana|Bulimundo,5185888,,1970.1980.1990.2000.2010.2020;Ferro Gaita,56251,,1990.2000.2010.2020;Finaçon,359402,,1970.1980.1990.2000.2010.2020
burgerhl|George Darko,4151014,,1980.1990.2000.2010.2020;Charles Amoah,10767682,,1980.1990.2000.2010.2020;Pat Thomas,300491,,1980.1990.2000.2010.2020
ozelectro|The Avalanches,2748,27524431,2000.2010.2020;Cut Copy,10848,,2000.2010.2020;Flume,1164295,,2000.2010.2020;Electric Fields,651389,385064587,2010.2020;Pnau,152789,5555346,2000.2010.2020
wellington|The Black Seeds,15962,,1990.2000.2010.2020;Mt Eden,4846010,,2000.2010.2020
albanianhiphop|The King,210963,,
zamba|Carlos Infante,102273,6141763,
cuarteto|La Mona Jimenez,65646,,;Kapanga,11074,,;Chebere,101550,,;Fabian Show,137617132,,;Banda XXI,347202,,;Los Reyes del Cuarteto,1200489,,
plunderphonics|Pogo,464185,215124992,;Carl Stone,1282630,,;4649nadeshiko,169441107,,;Dealers of God,119181162,,
australianhiphop|Hilltop Hoods,5462,83106206,1990.2000.2010.2020;Bliss N Eso,154568,,2000.2010.2020;Illy,272575,258581589,2000.2010.2020;Kerser,4434652,,2000.2010.2020;Drapht,154567,178155729,1990.2000.2010.2020;Chillinit,45419902,1379952484,2010.2020;Downsyde,323883,,1990.2000.2010.2020;Bias B,154581,,1990.2000.2010.2020;DJ Damage,13489,,1990.2000.2010.2020;Dazastah,4700990,,1990.2000.2010.2020;Optamus,5810999,,1990.2000.2010.2020;Vents,154577,,2000.2010.2020;Huskii,5352448,447159323,2010.2020;JK-47,4905781,,2010.2020;Def Wish Cast,1282469,,1980.1990.2000.2010.2020;The Herd,175291,,2000.2010.2020
deepfunk|Kylie Auldist,336487,,;Third Coast Kings,369238,,;The Transatlantics,553472,,
australianindieroc|Peach Fur,8909246,,
balkanfolkmusic|Haris Dzinovic,414575,262425543,;Zaim Imamović,4125324,,;Snezana Djurisic,1385813,,;Rizo Hamidovic,2524891,,;Ilija Ampevski,356868,,
frevo|Moraes Moreira,100769,,;EDDIE,16956,,;Alcymar Monteiro,281607,,;Capiba,3423171,,;Claudionor Germano,5521941,,
baiao|Luiz Gonzaga,54185,,;Dominguinhos,13682,,;Jackson do Pandeiro,92620,,;Joao do Vale,1365974,,;Joao Bà,4209341,,;Pinto do Acordeon,5309788,,
maracatu|Academia da Berlinda,6155102,,
brega|Nelson Ned,102712,,;Amado Batista,15032,74880083,;Reginaldo Rossi,240948,,;Priscila Senna,12759119,,;Manoel Gomes,5840132,,;Banda Calypso,16590,,;Rei da Cacimbinha,7541744,,;Altemar Dutra,121897,,;Paulo Sergio,241207,,;Gilliard,4254673,,;Roberto Muller,1562941,,;Abilio Farias,1504075,,;Adelino Nascimento,1402559,,;Barros De Alencar,1402557,,;Carlos Alexandre,3432561,,;Cesar Sampaio,4781228,,;Evaldo Braga,14302,,;Frankito Lopes,122986,,;Mauricio Reis,5623969,,;Orlando Dias,1480442,,;Silvinho,5841665,,;Tony Damito,1504070,,;Barto Galeno,242618,,;Raphaela Santos,13121157,,
carimbo|Dona Onete,4741065,,;Pinduca,1524060,151113831,;Academia da Berlinda,6155102,,
sambareggae|Banda Didá,4254657,472145139,1990.2000.2010.2020
sambarock|Jorge Ben Jor,4917,274604393,1960.1970.1980.1990.2000.2010.2020;Paula Lima,183770,,1990.2000.2010.2020;Trio Mocoto,192344,,1960.1970.1980.1990.2000.2010.2020;Os Originais Do Samba,369185,,1960.1970.1980.1990.2000.2010.2020;Bedeu,5414365,,1960.1970.1980.1990.2000.2010.2020;Bebeto,183771,,1960.1970.1980.1990.2000.2010.2020;Marco Mattoli,3642681,,1980.1990.2000.2010.2020;Hareton Salvanini,6697567,,1970.1980.1990.2000;Ultramen,16902,,1990.2000.2010.2020;Tony Hits,150462282,,1970.1980.1990.2000.2010.2020;Dhema,1528891,,1970.1980.1990.2000.2010.2020;Tonho Crocco,4272788,,1990.2000.2010.2020
funkmelody|Mc Koringa,1373374,,1990.2000.2010.2020;MC Leozinho,241813,,1990.2000.2010.2020
funkostentacao|Mc Lon,4811156,,2000.2010.2020;Mc Pikachu,7122755,,2010.2020;MC Primo,4116611,,2000.2010.2020;ZAAC,8403196,,2010.2020
braziliangauchomus|Renato Borghetti,115982,60832562,;Vitor Ramil,1383442,,;Telmo de Lima Freitas,3343501,,;Berenice Azambuja,4884259,,;Mano Lima,4538903,,;Baitaca,4516224,,;Chiquito & Bordoneio,1414559,,;César Oliveira & Rogério Melo,1430482,,;Eco do Minuano & Bonitinho,9179096,,;Garotos de Ouro,1261649,,;Os Fagundes,5431390,,;Os Mirins,5794371,,;Os Serranos,156375,,;Os Monarcas,1430481,,;César Passarinho,4397717,,;Edson Dutra,4901110,,;Ernesto Fagundes,4125916,,;Gildo De Freitas,1592531,,;Joca Martins,4735587,,;João de Almeida Neto,4538900,,;Leopoldo Rassier,5337641,,;Mario Barbara,3427141,,;Neto Fagundes,4125918,,;Pedro Ortaça,4735619,,;Rui Biriva,4125920,,;Valdomiro Maicá,5337646,,;Wilson Paim,4706566,,;Marco Aurelio Vasconcellos,4446593,,
sambajazz|Astrud Gilberto,1293,117128,;Manfredo Fest,198476,,;Rio 65 Trio,186417,,
arrocha|Gusttavo Lima,1541592,444579807,;Cristiano Araújo,1702206,470516194,;Priscila Senna,12759119,,;Flay,4450323,,;Pablo,5859499,,;Tayrone,8891108,,;Asas Livres,5042307,,
pagodebaiano|É O Tchan,167531,14779934,1990.2000.2010.2020;Terra Samba,134109,,1990.2000.2010.2020;Harmonia Do Samba,211084,151002990,1990.2000.2010.2020;Psirico,1116539,163342578,2000.2010.2020;Parangolé,101813,413559775,1990.2000.2010.2020
sambaenredo|Eliana de Lima,3566191,,;Mc Bola,4477462,,
sambaderoda|Dona Edith Do Prato,1295240,,
brazilianbass|Alok,1429841,324709167,2010.2020;Ezequiel Medeiros,217473055,1692030461,2010.2020;Athostvz,204553407,,2010.2020
bregafunk|Bonde das Maravilhas,4730344,643574454,2020;Anderson Neiff,95529622,1514803446,2020
brazilianhiphop|L7NNON,45663272,1383158892,
bregapop|Francis Dalva,4917977,663518804,1990.2000.2010.2020;Wanderley Andrade,100841,,1990.2000.2010.2020
jovemguarda|Deny E Dino,12272588,,;Os Iguais,9185884,,
sertanejouniversit|Michel Teló,379486,315793976,;Naiara Azevedo,4986093,,;João Bosco & Vinícius,464904,421403925,;Raffael Machado,5042282,,;Paula Mattos,4664074,,;Munhoz & Mariano,1384388,,;Bruninho & Davi,4596930,,;Henrique & Diego,3029951,450106564,;Leandro & Romário,14212439,,;Kadu Ferraz,4547278,,;Mário Júnior,4834996,,;Don & Juan,143020,,
forropedeserra|Circulado De Fulo,1504055,,;Trio Virgulino,156392,,
gauchorock|Nico Nicolaiewsky,1335061,,;Superguidis,5352058,,;Bandaliera,14478001,,;Video Hits,533412,,;Vera Loca,5429091,,
canadianhiphop|KILLY,85874,,;Smoke Dawg,1280493,,;Sweatshop Union,6080,,;Big lean,1393679,,;Jimmy Prime,9404568,,;Yung Tory,11718833,,;Get Loose Crew,252863402,,
chileancumbia|Leo Rey,1411587,,;Alexitico,259811211,,;Noche de Brujas,1267357,,
cpop|BOY STORY,13134201,1274786124,;Yanzi Sun,5463686,,;WayV,14106799,1449462311,;TEN,180402267,,;SNH48,11442584,1170352290,;F4,131257,137635396,;Fahrenheit,88596,,;Zhou Shen,81994172,1154054707,;Penny Tai,272721,,;Lollipop F,1447668,,;NINE PERCENT,54063402,,;TPE48,373851491,,;SHY48,13175295,,;Next,12053,,;Weather Girls,56129,,;INTO1,143406832,,;Sweety,1082459,,;Jefferson Qian,73297492,,;Frances & Aiko,357603182,,;Teens in Times,161528052,,;JPM,1420594,,;Grasshopper,134096,,;Tan Jing,170548,,;1931,55559472,,;Ji Minjia,338543261,,;Ring,276824,,;CIIU,320328951,,;Chinese American Bear,66300632,1465142103,;Panda Boys,1056356,,
porro|Pastor Lopez,16331,,;Pacho Galán,1438362,,
musicapopularcolom|Yeison Jimenez,8642854,957975178,;Darío Gómez,1220662,,
trova2|Compay Segundo,809,763444,;Maria Teresa Vera,250506,,;Ñico Saquito,115835,777652,;Enrique Gonzalez,1278047,,;Dúo Karma,348922,,
trance|Markus Schulz,6234,43419072,1990.2000.2010.2020;Groove Coverage,139,7669989,1990.2000.2010.2020;Sven Väth,6567,,1980.1990.2000.2010.2020;Cosmic Gate,3712,15029635,1990.2000.2010.2020;Boris Brejcha,133863,202970860,2000.2010.2020;E Nomine,5699,,1990.2000.2010.2020;Blank & Jones,3717,5353342,1990.2000.2010.2020;DJ Quicksilver,3067,,1990.2000.2010.2020;Tomcraft,8222,14390056,1990.2000.2010.2020;Jam & Spoon,137,13432262,1990.2000.2010.2020;X-Perience,3642,,1990.2000.2010.2020;Dance 2 Trance,174294,,1990.2000.2010.2020;Zhi-Vago,15935,,1990.2000.2010.2020;Alex M.O.R.P.H.,132583,145747170,1990.2000.2010.2020;Paffendorf,142,,1990.2000.2010.2020;Ronski Speed,13251,44162464,1990.2000.2010.2020;Cosmic Baby,16683,,1980.1990.2000.2010.2020;Matthias Menck,4457374,,1980.1990.2000.2010.2020;Torsten Stenzel,4485890,,1990.2000.2010.2020;Energy 52,3068,,1990.2000.2010.2020;Nalin & Kane,5617,,1990.2000.2010.2020;Mijk van Dijk,131011,,1990.2000.2010.2020;DJ Sakin,130669,,1990.2000.2010.2020;Nic Chagall,436098,,1990.2000.2010.2020;Kyau & Albert,6536,,1990.2000.2010.2020;DuMonde,7943,,1990.2000.2010.2020;Marc Et Claude,451071,,1990.2000.2010.2020;Commander Tom,165615,,1980.1990.2000.2010.2020;Mike Koglin,246116,,2010.2020;Siria,6651,,2000.2010.2020
folkmetal|Arkona,122901,,2000.2010.2020;Orphaned Land,3078,18243552,1990.2000.2010.2020;In Extremo,4201,13081290,1990.2000.2010.2020;Equilibrium,113493,,2000.2010.2020;Alestorm,125436,272280214,2000.2010.2020;Falkenbach,107118,,1990.2000.2010.2020;Suidakra,161189,,1990.2000.2010.2020;Midnattsol,98276,47458962,2000.2010.2020;Finsterforst,470575,,2000.2010.2020;Lyriel,369724,,2000.2010.2020;Black Messiah,556374,,1990.2000.2010.2020;Empyrium,10445,,1990.2000.2010.2020;Orden Ogan,179904,271815617,1990.2000.2010.2020;Feuerschwanz,327953,211261102,2000.2010.2020;Kauan,283715,,2000.2010.2020;Adorned Brood,132659,,1990.2000.2010.2020;ALKONOST,1147970,283744195,1990.2000.2010.2020;Khalas,309776,,1990.2000.2010.2020;Storm Seeker,10201188,,2010.2020;Fjoergyn,415063,,2000.2010.2020;Thanateros,332663,,1990.2000.2010.2020;Satarial,4487313,,1990.2000.2010.2020;Svartby,1653660,504566586,2000.2010.2020;NORTHERN OAK,1147974,,2000.2010.2020;Anabioz,6701227,,2000.2010.2020;Grai,4045336,569705781,2000.2010.2020;Pagan Reign,6515091,,1990.2000.2010.2020;Master of Persia,168102697,1621111949,2000.2010.2020;Bosparans Fall,172924887,,2020
neuedeutscheharte|Rammstein,464,408932,1990.2000.2010.2020;Christoph Schneider,5175696,,1990.2000.2010.2020;OOMPH!,7957,19608482,1990.2000.2010.2020;Eisbrecher,5579,120379659,2000.2010.2020;Lindemann,4770475,19561015,2010.2020;Unheilig,8055,,2000.2010.2020;Megaherz,7658,,1990.2000.2010.2020;Tanzwut,8171,14649909,1990.2000.2010.2020;ASP,9586050,,1990.2000.2010.2020;Knorkator,7097,84630084,1990.2000.2010.2020;Stahlmann,339660,334713823,2000.2010.2020;Hämatom,393876,154066010,2000.2010.2020;Ost+Front,3649311,,2000.2010.2020;Janus,10689,,1990.2000.2010.2020;Heldmaschine,4852590,,2010.2020;Maerzfeld,1666096,,2000.2010.2020;TREIBHAUS,112348,,2000.2010.2020;Böse Fuchs,175195257,1632652617,2010.2020;[DIE!],132576,,1990.2000.2010.2020;Schweisser,151583,,1990.2000.2010.2020
hardcore|Marc Acardipane,4457343,,1980.1990.2000.2010.2020;Cobra Killer,6857,,1990.2000.2010.2020;Patric Catani,63314,,1990.2000.2010.2020
minnesang|Ioculatores,2192341,,;Benno Bulitta,4526981,611190960,
breakcore|Christoph De Babalon,1184076,,1990.2000.2010.2020;Goreshit,50223522,1428680412,2000.2010.2020
minimaltechno|Jeff Mills,8290,,1990.2000.2010.2020;Boris Brejcha,133863,202970860,2000.2010.2020;Ricardo Villalobos,13763,,1990.2000.2010.2020;Jan Jelinek,178412,4210767,1990.2000.2010.2020;Stephan Bodzin,15417,110835036,1990.2000.2010.2020;Basic Channel,180051,,1990.2000.2010.2020;Thomas Brinkmann,63421,,1990.2000.2010.2020;Kollektiv Turmstrasse,179328,,1990.2000.2010.2020;Marek Hemmann,277650,,1990.2000.2010.2020;Steve Bug,250522,,2010.2020;Kate Simko,63772,,2000.2010.2020
hardtrance|Brooklyn Bounce,8373,,1990.2000.2010.2020;Hardfloor,10152,,1990.2000.2010.2020;Scot Project,189425,,1990.2000.2010.2020;Bassraiders,4065044,,2000.2010.2020
electroindustrial|Skinny Puppy,1996,,1980.1990.2000.2010.2020;Front Line Assembly,8085,6516319,1980.1990.2000.2010.2020;Funker Vogt,8044,,1990.2000.2010.2020;Diary of Dreams,4744,58239987,1980.1990.2000.2010.2020;:wumpscut:,871,,1990.2000.2010.2020;Suicide Commando,8067,21327758,1980.1990.2000.2010.2020;Project Pitchfork,5594,,1980.1990.2000.2010.2020;Tyske Ludder,398077,,1980.1990.2000.2010.2020;In Strict Confidence,8068,56091819,1980.1990.2000.2010.2020;Agonoize,13315,,2000.2010.2020;Abortive Gasp,287582741,,1980.1990.2000.2010.2020;Bruno Kramm,4620028,211825977,1980.1990.2000.2010.2020;Grausame Töchter,776925,,2000.2010.2020;Sara Noxx,176740,,1990.2000.2010.2020;KiEw,6132,,1990.2000.2010.2020;NUMB.,277868,,1980.1990.2000.2010.2020;Zombie Girl,1262159,138091791,2000.2010.2020;Unit:187,826052,,1990.2000.2010.2020;Virtual Embrace,1301873,,2000.2010.2020
digitalhardcore|Cobra Killer,6857,,1990.2000.2010.2020;Carl Crack,4338119,,1990.2000.2010.2020
aggrotech|Centhron,319836,168612083,2000.2010.2020;Erk Aicrag,4611176,,1990.2000.2010.2020;Nachtmahr,354627,,1990.2000.2010.2020
handsup|Jan Wayne,150,,2000.2010.2020;Rob Mayth,770,77881797,2000.2010.2020;Flashrider,134028,,2000.2010.2020;Bangbros,14251,,2000.2010.2020;Axel Konrad,4408495,,2000.2010.2020;Verano,559767,60232252,2000.2010.2020
berlinschoolofelec|Ramp,12355,,1990.2000.2010.2020
germanrock|Fehlfarben,67148,,1970.1980.1990.2000.2010.2020;Geier Sturzflug,16591,42273445,1970.1980.1990.2000.2010.2020;Trümmer,3536441,758293884,2010.2020;Goitzsche Front,9145008,1053407490,2000.2010.2020;Willkuer,120482742,,2000.2010.2020;ErnstFall,58853712,,2000.2010.2020;Die Crackers,1016142,,1970.1980.1990.2000.2010.2020;Fahrlässig,252522,,2000.2010.2020
medievalfolkrock|Schandmaul,8852,41617793,1990.2000.2010.2020;Cultus Ferox,4319461,,2000.2010.2020;Fuchsteufelswild,5930049,886987538,2010.2020;Draco Faucium,121454412,,2010.2020
neuedeutschetodesk|Sopor Aeternus & The Ensemble of Shadows,2976,,;Das Ich,4751,,;Goethes Erben,7083455,,;Endraum,205815,,;Relatives Menschsein,328964,,
germanpunk|Terrorgruppe,66157,,1990.2000.2010.2020;Dritte Wahl,8914,,1980.1990.2000.2010.2020;Feine Sahne Fischfilet,4033296,566587098,2000.2010.2020;Broilers,14771,,1990.2000.2010.2020;Drei Flaschen,3609741,,1990.2000.2010.2020;HASS,331719,,1970.1980.1990.2000.2010.2020;Toxoplasma,277050,,1980.1990.2000.2010.2020;Normahl,331963,,1970.1980.1990.2000.2010.2020;The Bottrops,275387,,2000.2010.2020;Muff Potter,80537,,1990.2000.2010.2020;OHL,97126,,1980.1990.2000.2010.2020;Popperklopper,332115,,1980.1990.2000.2010.2020;The Idiots,1180213,,1970.1980.1990.2000.2010.2020;Kotzreiz,471337,,2000.2010.2020;Milliarden,7634286,974759885,2010.2020;Eisenpimmel,286607,,1990.2000.2010.2020;Canalterror,332577,,1980.1990.2000.2010.2020;Der Fluch,1262409,,1980.1990.2000.2010.2020;Dödelhaie,274422,,1980.1990.2000.2010.2020;Freibeuter AG,252524,,2000.2010.2020;Tut Das Not,252506,,1990.2000.2010.2020;Knochenfabrik,277444,,1990.2000.2010.2020;Outsiders Joy,331972,,1990.2000.2010.2020;Schweisser,151583,,1980.1990.2000.2010.2020;Alarmsignal,252514,,2000.2010.2020;ABFUKK,1655952,,2000.2010.2020;Fucking Angry,153509102,1620400486,2010.2020;Pestpocken,334932,,1990.2000.2010.2020;Chefdenker,334881,,2000.2010.2020;Fahnenflucht,276899,,1990.2000.2010.2020
hardtechno|Nicolas Julian,62323732,,;Cannibal Cooking Club,180595,281084558,
volkstumlichemusik|Die Amigos,132603,1471307561,1970.1980.1990.2000.2010.2020;Henry Arland,110565,14452550,1970.1980.1990.2000.2010.2020;Edith Prock,146642,,1970.1980.1990.2000.2010.2020;De Randfichten,181477,,1990.2000.2010.2020;Astrid Harzbecker,110648,,1980.1990.2000.2010.2020;Sepp Viellechner,380275,,1970.1980.1990.2000.2010.2020;Die Bergkameraden,291973,,2000.2010.2020;Die Bayrische 7,272843,,1980.1990.2000.2010.2020
darkrock|Lord Of The Lost,309541,327165319,;Flowing Tears,13755,41977059,;Reflexion,178458,,;ShamRain,10432,,;Enemy Inside,3232291,,;Evereve,65426,,;Unzucht,471398,,;Darkhaus,5306068,,;Vlad in Tears,179597,,;erdLing,7173478,,;Schöngeist,1616074,,;My Favorite Scar,370980,,;GGGOLDDD,148672632,,;Secret Discovery,447764,,;Icon & The Black Roses,168754,,;The Eternal,112876,,;Fallen Angel's Symphony,206109547,,;Felsenreich,371537,,;Golden Apes,367355,,;Havayoth,68787932,,;Soon,146650,,;My Insanity,56167,,;Roterfeld,1674488,,;The Abbey,652260,938182846,;Satyrian,1096971,,;Anna Lux,14225699,,;Beyond the Void,11699545,,;Masters of Dark Fire,372056,,;Mainpoint,278720,,;Mystigma,100655,,
bubblegumdance|Cartoons,7106,74168662,1990.2000;Daze,64585952,1122227072,1990.2000.2010.2020;Hit'n'Hide,6935367,,1990.2000.2010.2020
algerianhiphop|Enima,10988666,1152705939,2010.2020
techhouse|Hex Hector,1265278,,1990.2000.2010.2020;Albert Neve,2669041,,2000.2010.2020;Dennis Cruz,4571706,165062758,2000.2010.2020;Marcelo Demarco,605633,,1990.2000.2010.2020;An Der Beat,114496,,1990.2000.2010.2020
sevillanas|Chiquetete,77420,28177750,;Cantores de Hispalis,149589,,;Los del Guadalquivir,153519,,
balearicbeat|César de Melero,3767371,,1980.1990.2000.2010.2020
copla|Martirio,250899,,;Clara Montes,78904,14626825,;Gracia De Triana,80813,,;Carmen Jara,1295994,,;Manuel Gordillo,5495897,,;Carmen Florido,348259,,;La Tania,269472502,,
makina|Pastis & Buenri,3753801,,1990.2000.2010.2020;Xavi Metralla,253820,,1990.2000.2010.2020;Newton,6438,,1990.2000.2010.2020;Gerard Requena,361388,,1990.2000.2010.2020;Ex-3,6192912,,1990.2000.2010.2020
novacanco|Joan Manuel Serrat,3289,6604936,;Maria Del Mar Bonet,77943,,;Raimon,116111,,;Jordi Sabatés,94771,,;Pere Figueres,1290112,,
catalanrock|Munlogs,100664,,
spanishhiphop|Kidd Keo,11237527,1167312936,;MVRK,7378270,,;995,4937748,,;JC Reyes,12488196,,;El Jincho,12800291,,;Skinny Flex,59356462,1451101059,;Ricky Hombre Libre,10216842,,
flamencorock|Smash,79351,,;El Barrio,4471,,;Goma,266479,,;Fernando Caro,812888,397713412,
spanishrock|Paco Seren,8560326,,
cancionmelodica|José Velez,101648,,;García Guirao,343061,,
basquerock|Ruper Ordorika,94757,,
humppa|Eläkeläiset,3544,47362187,;Antero Raimo & Ovet,4545633,,;Humppa-Veikot,4378113,,
rautalanka|Viikate,186150,134743740,;Agents,242219,63779226,;The Sounds,88591152,,;The Boys,183230,,;The Quiets,266070,,;The Esquires,172631,,;The Scaffolds,1492352,,;The Avengers,207179,,;The Mustangs,81314,,;The Youngers,1138035,,
blackgaze|Amesoeurs,209990,,2000.2010.2020;Gates Of Bethulia,371524611,1874890516,2020
frenchopera|Georges Bizet,8762,,
frenchcore|Radium,57582,,1990.2000.2010.2020
zeuhl|Magma,11111,,1970.1980.1990.2000.2010.2020;Christian Vander,56224,,1970.1980.1990.2000.2010.2020;Stella Vander,56071,158326893,1970.1980.1990.2000.2010.2020;Dun,355682,,1970.1980.1990.2000.2010.2020;Aluk Todolo,361544,,2000.2010.2020;Yochk'o Seffer,55193,,1970.1980.1990.2000.2010.2020;Bernard Paganotti,370313,,1970.1980.1990.2000.2010.2020
nouvellechanson|Zaho de Sagazan,112645512,1539232146,;Feu! Chatterton,5623138,876503395,;Tibz,5645111,975894127,;Vendeurs d'enclumes,202755,,;Batlik,17150,,
frenchrock|Téléphone,1029,,;Louise Attaque,633,6150975,;Saez,463,209884462,;Mademoiselle K,281500,,;Luke,842,53092268,;Dolly,1749,14763390,;Eric John Kaiser,256233,203059195,;Gill DOUGHERTY,391312251,,;Valentin Marceau,3217061,,;Kebous,270414,,;Claude Puterflam,1217606,,;Pascal Mono,88395,,
rockidentitairefra|In Memoriam,3057621,,;Brixia,78727092,,;Vae Victis,1389773,,
popurbaine|Aya Nakamura,8909272,1042004371,;Ninho,5542343,320366644,;Wejdene,80681022,1490478770,;Imen Es,49569672,1420761903,;Nej,9687690,678132142,;Lynda,13330,1458545085,;Naps,4842061,132720094,;Eva,53345732,754415310,;Lyna Mahyem,7995536,,;Oria,266429332,1743376526,
greekrock|Vasilis Papakonstadinou,215315,63690102,
greekhiphop|Bloody Hawk,12580230,1246126096,;Dani Gambino,56425182,,;Lektikos Epexergastis,88164112,,
neokyma|Kostas Chatzis,112264,270669503,1960.1970.1980.1990.2000.2010.2020;Rena Koumioti,583701,,1960.1970.1980.1990.2000;Linos Kokotos,4517134,,1960.1970.1980.1990.2000.2010.2020;Popi Asteriadi,584109,,1960.1970.1980.1990.2000.2010.2020
nisiotika|Giannis Parios,374993,,;Giorgos Konitopoulos,584897,,;Stella Konitopoulou,70117,,;Nikos Nomikos,241449,808240609,;Paris Diamantopoulos,199875097,1525596978,
puntarock|Banda Blanca,333698,,1970.1980.1990.2000.2010.2020
twoubadou|Manno Charlemagne,862957,,;Emeline Michel,12605,,;Ansy Derose,9731792,,
campursari|Didi Kempot,243341,,;Sundari Soekotjo,2407701,160200160,;Sindy Purbawati,49053761,,
popkreatif|Wijaya 80,277544701,,
koplo|Aftershine,5501950,,;Arlida Putri,13105751,,;Yeni Inka,86778432,1580343671,;Vita Alvia,9985584,1091307613,;Feel Koplo,106819072,,
celticmetal|Mael Mórdha,1240815,,1990.2000.2010.2020;Geasa,3793,,1990.2000.2010.2020
seannossinging|Joe Heaney,108476,78444582,;Caitlín Maude,357650,,;Séamus Begley,1851351,,;Iarla Ó Lionáird,211033,,;Sean Garvey,5040658,,;Treasa Ni Mhiollain,175999,1496574482,;Brian O'Rourke,1198728,,;Celia Ní Fhátharta,4450644,306727757,;Noeleen Ní Cholla,160317992,1609713344,;Maire Aine Ni Dhonnchadha,7060547,,;Síle Ní Fhlaithearta,5756714,,;Eilís Ní Shúilleabháin,159966812,,
countryandirish|Derek Ryan,1200846,,;Larry Cunningham,191308,,;Declan Nerney,4096410,,;Mike Denver,985513,,;John Hogan,1038777,,
psychedelictrance|The Infinity Project,463054,110909583,1990.2000.2010.2020;Vibe Tribe,177162,,2000.2010.2020
israelihiphop|וייב איש,86679682,1500177494,;Shekel,1243855,,;Produx,1527590,,;הלם תרבות,44001652,1454117035,
bhajan|Hemlata,368057,,;Hirabai Barodekar,121102,,;Akbar Khan,4615984,,;Amrik Singh Arora,1056141,,;Vishnu Mishra,5349302,,;My Geet AI Beats,285144281,1772169946,;Maaruti Mohataa,175215467,,
khyal|Hirabai Barodekar,121102,,;Kesarbai Kerkar,106373,,
christiancountrymu|Marty Raybon,249256,,;The Chuck Wagon Gang,551746,,;Norlins,4232139,,;Rody Za Lien Sing,14012383,,;Mary Vaiphei,113979632,,;Nengboi Mate,424127031,,;Esther Sitlhou,340943181,,;Pensy B Lalthangliani,139155952,,;Lhingneichong Haokip,255176352,,;Bethsy Lalrinsangi,136630082,,;T. Pumkhothang,102630052,1525859704,
desihiphop|Fateh,1605890,,2000.2010.2020;Krsna,5283224,,2000.2010.2020
indianrock|Euphoria,3511,,1980.1990.2000.2010.2020
iranianpop|Mehdi Yarrahi,5294619,728171308,;Sohrab Pakzad,5303930,730697470,;Reza Bahram,53548222,,
eurobeat|Dave Rodgers,8160,,1980.1990.2000.2010.2020;Ken Laszlo,82998,,1980.1990.2000.2010.2020;Radiorama,83036,,1980.1990.2000.2010.2020;Bratt Sinclaire,56308112,,1980.1990.2000.2010.2020;Elena Ferretti,15305591,,1980.1990.2000.2010.2020;King Kong & D'Jungle Girls,269537,,1980.1990.2000.2010.2020;Michaël Fortunati,260231,,1980.1990.2000.2010.2020;Roberto Tiranti,4241530,,1990.2000.2010.2020
dreamtrance|Nylon Moon,1484575,,1990.2000.2010.2020
rootsreggae|Burning Spear,2325,1587884,1960.1970.1980.1990.2000.2010.2020;Julian Marley,288296,,1980.1990.2000.2010.2020;Culture,7079,,1970.1980.1990.2000.2010.2020;The Congos,9126,,1970.1980.1990.2000.2010.2020;Super Cat,11677,485563,1980.1990.2000.2010.2020;Prince Alla,80685,,1960.1970.1980.1990.2000.2010.2020;Chezidek,85671,41618277,2000.2010.2020;Denroy Morgan,449400,,1960.1970.1980.1990.2000.2010.2020;Knowledge,206754787,,1970.1980.1990.2000.2010.2020;Junior Toots,1026720,,2000.2010.2020;Autarchii,5505282,808240986,2010.2020
reggaefusion|Damian Marley,254,26252771,1990.2000.2010.2020;Inner Circle,5344,,1980.1990.2000.2010.2020;Vybz Kartel,100675,79371544,2000.2010.2020;Serani,156221,,2000.2010.2020;Alkaline,1654286,,2000.2010.2020
earlyreggae|Symarip,8422,,1960.1970.1980.1990.2000.2010.2020
gospelreggae|Chevelle Franklyn,61335,,1990.2000.2010.2020
chiptune|Takayuki Nakamura,1707330,,1980.1990.2000.2010.2020;Motohiro Kawashima,4921595,,1990.2000.2010.2020;Plus-Tech Squeeze Box,4918402,,1990.2000.2010.2020
kawaiimetal|BABYMETAL,7805012,477101776,2010.2020;NECRONOMIDOL,5887709,,2010.2020
kayokyoku|Shinichi Mori,5845959,275368573,;Shinji Tanimura,1678755,74577463,;Pink Lady,4060288,207003566,;The Peanuts,990274,201532879,;Fuyumi Sakamoto,243812,335459363,;Ichimaru,1913671,,;Chiyako Sato,137481262,,;Junko Ohashi,12084606,76117684,;Hiroki Moriuchi,115879032,,;Junko Akimoto,208719907,,;Saori Minami,96445432,576301448,;Naomi Sagara,198319487,,;Teruko Akatsuki,4036503,,;Tatsuo Kamon,74743102,,;Daisuke Inoue,4779000,77834404,;Cindy,87312,996419112,;Katsuko Kanai,96447782,,;Reiko Kato,183346887,,;Yoshio Kimura,4897367,193510659,;Utako Matsushima,4944621,,;Shigeo Kusunoki,13647045,,;Hanko Kagurazaka,13647041,,;Nozomi Aoki,4897147,,;Koichi Miura,198317587,,;Mirei Kitahara,13793039,299854702,;Pumpkin,124837,,;Daisuke Kawakami,13691323,595193401,;Akari Machi,57084132,,;Rie Iwanami,289360981,,;Miki Hirayama,96453042,1213670710,
denpasong|Sumire Uesaka,7242988,631094874,2000.2010.2020;KOTOKO,3694,130784824,2000.2010.2020;Mosaic.wav,1311879,,2000.2010.2020;Dempagumi.Inc,8407242,475290252,2000.2010.2020
jcore|Redalice,1534226,,;DJ Shimamura,1343712,,;Laur,7306846,1476214461,
ryukoka|SHOW-WA,278917061,,;Matsuri,4685822,,
japanesemetal|KIRYU,303121,,
japanesehardcore|NUMB.,277868,,
japaneseska|Charan-Po-Rantan & Cancanbalkan,1312869,386755091,
koreanrock|DAY6 ,9069680,1037939997,;Xdinary Heroes,152856922,1594215221,
modernrock|All Time Low,13191,167375968,;Ana Johnsson,2278,15063236,;Monni,7360426,,;Forever Still,5826439,,;Every Single Day,121837,,;Tearliner,1521742,,;No Reply,78344,,;dear cloud,54471362,,;Julia Hart,98900,,;Misoni,293381611,,;Cranfield,14321343,,
ranchera|José Alfredo Jiménez,343074,332254,;Pepe Aguilar,8793,,;Majo Aguilar,10555623,,;Dora Maria,304345,,;La Arrolladora Banda El Limon,148586,272094455,;Calibre 50,1530946,,;El Coyote,114808,,;Las Jilguerillas,575534,,;El Fantasma,5230088,,;Grupo Arranke,11690581,1194855234,;Charly Pérez,4596645,319761741,;El Flaco Elizalde,1819261,220236718,;Toño Lizarraga,4482419,352482530,;Rigoberto Alfaro,4629453,,;Los Rancheritos Del Topo Chico,539405,568518,
corrido|Calibre 50,1530946,,;Victor Cibrian,55958512,,;El Fantasma,5230088,,;Grupo Arranke,11690581,1194855234,;Charly Pérez,4596645,319761741,;El Flaco Elizalde,1819261,220236718,;Toño Lizarraga,4482419,352482530,
grupera|Los Mismos,245223,,1990.2000.2010.2020
mexicanhiphop|Babo,275567,,
sierrena|Los Alegres De La Sierra,4992468,22626246,;Los Alameños De La Sierra,2462501,384236193,;Calle 24,120626712,,;Los 2 Plebes Y Su Tuba De Oro,51908942,1438694430,
technobanda|Banda Machos,185486,,;Banda Zeta,66640,,
nasheed|Hijjaz,3751731,,;Akhil Hayy,242234,177374997,;Suhaimi Saad,5071770,,;Munif Ahmad,4703589,,;Nazrey Johani,4814201,,;Shoutul Harokah,60558832,1357966660,;Fatih,1793571,,;Firdaus,3751611,,;Inteam,1447050,158168038,;Snada,4996606,,;Saujana,4044708,,;The Zikr,11325268,,;Wildan,4867720,,;Alif,1406126,,;Soutul Amal,7979476,998363539,
upliftingtrance|Richard Durand,295935,209775796,2000.2010.2020;Jorn Van Deynhoven,470519,,2000.2010.2020
levenslied|Sieneke,864354,,;André Hazes,16353,,;Vader Abraham,450084,,;Zangeres Zonder Naam,370886,34805777,;Koos Alberts,1486507,,;Marianne Weber,70321,,;Corry Konings,988947,151119833,;Paula Dennis,7842348,,;Arie Passchier,2622901,,;Wimmie Bouma,4123013,,;Wesley Ponsen,4114052,,;Gerson Main,4688482,,;Don Melody Club,126233922,,;Jan & Zwaan,2538761,,
dutchhiphop|Joost,5356581,552802540,;S10,12772367,1257709669,;Ronnie Flex,987373,316027033,;Brainpower,242767,2782314,;Jebroer,4854506,440767158,;Sevn Alias,8791702,,;Frenna,5912409,,;Donnie,7419,,;Dio,9354396,272979323,;Brunzyn,13831739,1329259987,;Big2,160853,,;Nnelg,14753995,,;Jordymone9,14405575,1322691302,;Eves Laurent,12073264,,;Yurmaine,105876722,,;Reanny,158059572,,;Machario,85512422,,;Vic Crezée,5919009,395745765,;Sluwe Ollie,13954371,1416869425,;Kaya Imani,188539157,,;Architrackz,9871134,,;Glades,8780586,,
blackmetal2|Mayhem,6696,48820563,1980.1990.2000.2010.2020;Burzum,1095,,1990.2000.2010;Bathory,11054,,1980.1990.2000;Darkthrone,7641,112417640,1980.1990.2000.2010.2020;Emperor,5175,78923932,1990.2000.2010.2020;Gorgoroth,11030,16339946,1990.2000.2010.2020;Marduk,7390,79550945,1990.2000.2010.2020;Satyricon,4805,6401430,1990.2000.2010.2020;Enslaved,3266,1448391023,1990.2000.2010.2020;Moonsorrow,7781,209255933,1990.2000.2010.2020;Quorthon,1795971,,1980.1990.2000;Abbath,7683228,,1980.1990.2000.2010.2020;Dark Funeral,7714,256917288,1990.2000.2010.2020;Carpathian Forest,4023,,1990.2000.2010.2020;Windir,16150,,1990.2000;Taake,323505,,1990.2000.2010.2020;Nocturno Culto,116566,,1980.1990.2000.2010.2020;1349,10673,,1990.2000.2010.2020;Arcturus,8337,78495012,1990.2000.2010.2020;Shining,6060,,1990.2000.2010.2020;The Kovenant,3186,6842529,1990.2000.2010.2020;Kvelertak,418420,374023191,2000.2010.2020;Samoth,6444798,,1990.2000.2010.2020;Månegarm,101440,,1990.2000.2010.2020;Ancient,122,,1990.2000.2010.2020;Keep of Kalessin,6896,,1990.2000.2010.2020;ICS Vortex,1401031,,1990.2000.2010.2020;Limbonic Art,62754,,1990.2000.2010.2020;Thorns,1021338,,1990.2000.2010.2020;Vintersorg,6476,,1990.2000.2010.2020
joik|Jon Henrik Fjällgren,5858261,877582144,;Jiella,1675846,272535014,;Inga Juuso,1675852,,;Adjagas,1351841,204708445,;Isak,452755,,;Gájanas,14011409,1538008734,;VILDA,63978912,1457392820,;Moenje,61466182,1456154172,;Barut,4902662,,;Ulla Pirttijärvi & Ulda,10904814,640451615,;Tundra Electro,81149162,1491686686,;Maret,6446516,910608028,
symphonicblackmeta|Dimmu Borgir,123,15621683,1990.2000.2010.2020;Ihsahn,414300,152674496,1990.2000.2010.2020;Troll,271390,,1990.2000.2010.2020;Dismal Euphony,3217,,1990.2000.2010.2020;Apostasy,1570274,,2000.2010.2020;Grief Of Emerald,57484,,1990.2000.2010.2020;PARACRONA,211964607,,2010.2020
nightcore|Nightcore,5054289,,2000.2010.2020
russmusic|Tix,4683639,958163457,;The Bausa,241615471,1695590836,;Roc Boyz,90787652,1483188355,;Golfklubb,187638637,1651204098,
huayno|Delfín Quishpe,1213510,,;Carmencita Lara,1337409,,;Muñequita Milly,13026131,1272318273,;Muñequita Sally,10539873,,;Diosdado Gaitán Castro,7390518,,;Haydee Raymundo,11378218,,;Mac Salvador,6730073,1533456757,;Cholo Berrocal,4355029,,;Marisol Cavero,14019207,1328589402,;Fresialinda,9391610,1063131163,;Doris Ferrer,5838647,1622471950,;Robert Pacheco,11549475,,;Raúl Arquínigo,12121690,1215276702,;Porfirio Ayvar,11631693,1191518699,;Sosimo Sacramento,13254005,1566729969,;milder ore,10936142,1456032678,;Susan del Perú,14749985,1545239266,;Los Campesinos!,13649,,;Esther Suarez,13416935,,;Tomás Pacheco Claros,84589922,1518893823,
marinera|Carmencita Lara,1337409,,
musicacriolla|Chabuca Granda,242914,,;Eva Ayllón,373234,,;Augusto Polo Campos,4186141,,;Alicia Maguiña,4689962,,;Los Troveros Criollos,1337400,,;Maritza Rodriguez,4377302,,;Los Embajadores Criollos,1531107,,;Peru Negro,896899,,;Los Kipus,1337408,,;Guajaja,8271238,,;Victoria Villalobos,5638993,,;Pepe Torres,152624,33992781,;Los Hijos del Sol,574163,258228402,;Carlos Hayre,4687494,,;Marco Romero,4186127,,;Armando Masse,8883948,,;Ramon Aviles,5536824,215837031,;Eduardo Montes,1211083,,
peruviancumbia|Tongo,1335090,,1980.1990.2000.2010.2020;Agua Bella,1337397,,1990.2000.2010.2020;Los Mirlos,83786,77792926,1970.1980.1990.2000.2010.2020;Grupo 5,1335085,,1970.1980.1990.2000.2010.2020;Los Destellos,815912,,1960.1970.1980.1990.2000.2010.2020;Dengue Dengue Dengue,4784352,,2010.2020;Agua Marina,1336047,,1970.1980.1990.2000.2010.2020;Grupo Néctar,4539166,,1990.2000.2010.2020;Ada Chura,59696922,1477742839,1990.2000.2010.2020;Tony Rosado,351860,444032987,1970.1980.1990.2000.2010.2020;Mauricio Mesones,13214773,1227534572,1990.2000.2010.2020;Pedro Loli,50514192,1433971148,2000.2010.2020;Diosdado Gaitán Castro,7390518,,1980.1990.2000.2010.2020;Tommy Portugal,458295,341275299,1990.2000.2010.2020;Marisol,77199,,1990.2000.2010.2020;Bryan Arambulo,123711972,,2010.2020;Pamela Franco,168017737,1621176322,2010.2020;John Kelvin,1366273,284744033,2000.2010.2020;Marco Antonio Guerrero,9004192,,2000.2010.2020;Leonard León,14127051,1605650059,2000.2010.2020;Karla Sofía,55550522,1445355511,2000.2010.2020;Luis Manuel,115715,,2000.2010.2020;Cuarteto Continental de Alberto Maraví,7232214,951761493,1980.1990.2000.2010.2020;Joven Sensación,7196706,,1990.2000.2010.2020;Los Chapillacs,1438371,,2000.2010.2020;La Única Tropical,8234242,1021905021,1990.2000.2010.2020;La bella luz,14107527,1515521377,1990.2000.2010.2020;Pascualillo Coronado,7016599,592539323,1970.1980.1990.2000.2010.2020;Chechito,96187032,1751030418,2010.2020;Carlos Miguel,1516034,,1990.2000.2010.2020
peruvianrock|Rio,50221912,1140103464,;La Sarita,8229846,,;Campo De Almas,4774795,,
manilasound|Rico J. Puno,1380809,,1970.1980.1990.2000.2010;APO Hiking Society,453534,,1970.1980.1990.2000.2010.2020;REY VALERA,1177340,,1970.1980.1990.2000.2010.2020;Cinderella,83965382,,1970.1980.1990.2000.2010.2020;VST & COMPANY,1190695,1458341206,1970.1980.1990.2000.2010.2020;Pat Castillo,4190146,,1970.1980.1990.2000.2010.2020
pinoyrock|Kamikazee,3591,,;Imago,10899,,
kundiman|Pilita Corrales,1177344,,;Ric Manrique Jr.,1417816,,;The New Minstrels,1111596,300308016,
pakistanirock|Nusrat Hussain,112887,,
seashanty|Santiano,1593024,253168896,;Banana Boat,1565585,,;The Longest Johns,5380710,651499845,;Dave Rowe,1172816,,;Jerzy Porębski,76986692,,;Cré Tonnerre,363725,,;EKT Gdynia,4467448,,;Cztery Refy,262300661,,;Orkiestra Dni Naszych,1605905,,;Prawdziwe Perły,11355784,,;Stare Dzwony,4095830,,;Zejman & Garkumpel,4095831,,;Salty Walt & The Rattlin' Ratlines,1502535,,;Drake,246791,,;Ryczące Dwudziestki,5592302,,;Shantymen,4095712,,;Spinakery,4095673,,;Sasiedzi,6607290,,;Trzy Majtki,4999630,,;Orkiestra Samanta,77478602,,;Poszedłem Na Dziób,6168690,,;Przejazdem,5531829,,;Roc'hann,6355718,,;Sean Dagher,3295211,207123934,;The Jovial Crew,132995852,,;The Rusty Tubs,295979891,1787804919,
sungpoetry|Marek Grechuta,4053344,55232341,;Agnieszka Osiecka,3020851,,;Jacek Kaczmarski,244409,,;Grzegorz Turnau,244005,,;Edyta Geppert,1064968,,;Włodzimierz Korcz,5293325,,;Paulina Bisztyga,5616193,,;Pod Budą,4328840,,;Tadeusz Wozniak,4466295,,;Marek Dyjak,904082,,;Wolna Grupa Bukowina,1008658,,;Anna Szałapak,5315569,,;Elzbieta Wojnowska,4466297,,;Robert Kasprzycki,240823,,;Bez Jacka,5845004,,;Czerwony Tulipan,4095249,571345508,;U Studni,5851296,,;Cztery Pory Miłowania,67060082,,;Łukasz Majewski,5281776,,;Dom O Zielonych Progach,111678592,,;Krzysztof Myszkowski,7835756,,;Anna Treter,4803568,,;Andrius Kulikauskas,14527857,,;Kazimieras Jakutis,10870510,,;Trzy Dni Później,4095628,,;Mikroklimat,9024890,,;Nasza Basia Kochana,4466354,,;Przejście,7122703,,;Liūdni Slibinai,5547083,,;Moora,4739992,1137129061,
polishhiphop|Jwp,4609467,,
cantealentejano|Buba Espinho,10190348,,;Janita Salomé,112510,,
hiphoptuga|Valete,97063,,1990.2000.2010.2020;Lon3r Johny,51085722,,2010.2020
paraguayanpolka|Mimados,112648302,1540345518,
manele|Adrian Minune,94937,,1990.2000.2010.2020;Florin Salam,95107,,1990.2000.2010.2020;Nicolae Guta,4101262,,1990.2000.2010.2020;Tzanca Uraganu,8951156,,2010.2020;Dani Mocanu,7694944,977768946,2010.2020;Nicu Paleru,4107630,,1990.2000.2010.2020;Adi De La Valcea,95102,,1990.2000.2010.2020;Vladuta Lupau,72541322,,1990.2000.2010.2020;Culita Sterp,49298562,,2010.2020;Liviu Guta,446441,,1990.2000.2010.2020
romanianfolkmusic|Gheorghe Zamfir,3672,344945,;Sandu Ciorba,354786,,;Benone Sinulescu,1001406,,;Măriuca Verdeș,286379261,1774491827,;Dragan Muntean,5533017,,;Gheorghe Rosoga,446431,,;Ionut Fulea,5533026,,;Maria Cârneci,12166110,,;Nineta Popa,9567958,,;Tita Barbulescu,8835000,,;Vladuta Lupau,72541322,,;Anton Achitei,1583167,,;Constantin Enceanu,4534325,,;CORNEL BORZA,71469022,,;Bogdan Toma,94944842,,;Viorica Macovei,5368394,,;Nina Predescu,49304082,,;Irina Somesan,5493125,,;Leontin Ciucur,9141556,,;Mariana Ionescu Capitanescu,4534326,,;Marcela Fota,7998916,,
popcornmusic|Alex Mica,1673960,,2010.2020
romanianhiphop|Tussin,72701552,,
balkanbrass|Fanfare Ciocarlia,169931,25511223,;Boban Markovic,182309,,;Fejat Sejdic,4308896,,
russianromance|Izabella Yurieva,2795981,,;Валерий Ободзинский,5410275,,
vikingmetal|Bathory,11054,,1980.1990.2000;Ensiferum,3435,71457774,1990.2000.2010.2020;Quorthon,1795971,,1980.1990.2000;Abbath,7683228,,1980.1990.2000.2010.2020;Turisas,15670,73654764,1990.2000.2010.2020;Månegarm,101440,,1990.2000.2010.2020;Einherjer,108220,54687228,1990.2000.2010.2020;Thyrfing,13192,,1990.2000.2010.2020;King of Asgard,647161,,2000.2010.2020;Sworn,97556,,2000.2010.2020;Arvinger,12454754,,2000.2010.2020
martialindustrial|Puissance,12166,,1990.2000.2010.2020;Karjalan Sissit,1245802,,2000.2010.2020;Dead Man's Hill,278064,,1990.2000.2010.2020
progg|Mikael Wiehe,280313,71553347,1960.1970.1980.1990.2000.2010.2020;Ulf Dageby,1048183,,1970.1980.1990.2000.2010.2020;Nationalteatern,554418,79435914,1960.1970.1980.1990.2000.2010.2020;Kebnekajse,252470,,1970.1980.1990.2000.2010.2020;Hoola Bandoola Band,491741,,1970.1980.1990.2000.2010.2020;Blå Tåget,577220,,1960.1970.1980.1990.2000.2010.2020;Euskefeurat,902909,,1970.1980.1990.2000.2010.2020;Fläsket brinner,145943,,1970.1980.1990.2000.2010.2020;Johan Zachrisson,1461423,,1970.1980.1990.2000.2010.2020;Jan Hammarlund,807908,,1970.1980.1990.2000.2010.2020;Norrbottens Järn,1420989,,1970.1980.1990.2000.2010.2020;Ragnar Borgedahl,767390,,1970.1980.1990.2000.2010.2020;Love Explosion,611264,,1960.1970.1980.1990.2000.2010.2020
swedishpunk|Björnarna,1522308,,
kaseko|Lieve Hugo,4856529,,;Aptijt,3636311,,;Naks Kaseko Loco,9795494,,;The Exmo Stars,5879003,,;Conjunto Latinos,5879013,,;Master Blaster,71896,,
baithakgana|Rampersad Ramkhelawan,65160782,,1960.1970.1980.1990.2000.2010.2020;Harry Sewbalak,294308471,,1960.1970.1980.1990.2000.2010.2020
thaipop|BNK48,12806207,,;MILLI,4875201,1527648726,;Palmy,252119,,;NEKO JUMP,3209981,,;K-otic,1126518,,;วงดิอิมพอสซิเบิ้ล,6943483,,;Girly Berry,3166391,,;Getsunova,4295772,,;Hijack,300318,,;XYZ,307095,,;C-Quint,4534387,,;XIS,3916351,,;3.2.1,3209351,,;Last Idol Thailand,153271302,,;The Glass Girls,79952882,,;RedSpin,163664447,,
ottomanclassicalmu|Muazzez Ersoy,101809,,;Nesrin Sipahi,1012044,209706498,;Muazzez Abacı,1692772,263632527,;Sadettin Kaynak,4107341,,;Gönül Yazar,115912,,;Deniz Kızı Eftalya,54321432,,;Hüner Coskuner,125754,,;Melihat Gülses,304690,,;Handan Kara,4132326,,;Incesaz,102698,,;Sabite Tur Gülerman,4139866,,;Mustafa Sağyaşar,326256,,;Dilek Türkan,1580288,,;Derya Türkan,4196499,,;Yasar Özel,96355,,;Yıldırım Gürses,4483531,,;Alaeddin Yavasca,69878,,;Pınar Dilşeker,304910,,;Necdet Varol,5400431,,;Eda Karaytuğ,359309,,;Münip Utandı,1392883,,;Esra İçöz,5370150,,;Selahattin Pınar,812808,,;Zekai Tunca,299732,,;Tuğçe Pala,5987450,,;Suat Sayın,323743,,;Murat Aydemir,1389584,,;Umut Akyürek,115718,,;Ahmet Üstün,6648470,1008364363,;Amir Ates,4338399,,
turkishhiphop|Norm Ender,11818971,,
ukrainianpop|KAZKA,6486539,1211269775,
popmusic|Carpenters,3102,,;Ringo Starr,77974,52017,;Coldplay,892,471744,;R. Kelly,185,140083,;The Beach Boys,2179,562555,;Marvin Gaye,1154,,;Spice Girls,785,646793,;ZAYN,9761322,973181994,;Rod Stewart,1440,57471,;Maroon 5,1188,1798556,;Backstreet Boys,330,217039,;Black Eyed Peas,1020109,360391,;Bonnie Tyler,220,549450,;Yusuf / Cat Stevens,282417,1481662786,;Annie Lennox,1148,14000,;Jonas Brothers,15888,114342891,;Liam Payne,4794268,366710817,;Jessie J,985109,405360400,;Sam Smith,1097709,156488786,;Tom Jones,903,85054,;Dido,143,20646,;The Pussycat Dolls,83,23331509,;Serj Tankian,16998,82647909,;Take That,9153,13653352,;Bebe Rexha,4492087,466059563,;Charlie Puth,1362735,336249253,;Louis Tomlinson,4794265,471260295,;Meghan Trainor,1181430,348580754,;will.i.am,10226,3495273,;Vanessa Mae,211335,,
progressiverock|Deep Purple,864,135532,1960.1970.1980.1990.2000.2010.2020;Dire Straits,176,648427,1970.1980.1990;Roger Waters,10597,542658,1960.1970.1980.1990.2000.2010.2020;Roger Taylor,9447,,1960.1970.1980.1990.2000.2010.2020;Genesis Band,82809422,95966,1960.1970.1980.1990.2000.2010.2020;Yes,2711,154011,1960.1970.1980.1990.2000.2010.2020;Uriah Heep,7709,139775,1960.1970.1980.1990.2000.2010.2020;Jon Lord,244678,29437055,1960.1970.1980.1990.2000.2010.2020;Matt Bellamy,5726418,,1990.2000.2010.2020;King Crimson,1994,627204,1960.1970.1980.1990.2000.2010.2020;The Moody Blues,4212,133520,1960.1970.1980.1990.2000.2010.2020;Procol Harum,2053,389213,1960.1970.1980.1990.2000.2010.2020;Keith Emerson,11076,,1960.1970.1980.1990.2000.2010;Roger Glover,818,,1960.1970.1980.1990.2000.2010.2020;Supertramp,3128,43246,1960.1970.1980.1990.2000;Anathema,1433,428003344,1990.2000.2010.2020;Steven Wilson,254940,428011728,1980.1990.2000.2010.2020;Porcupine Tree,4069,155097,1980.1990.2000.2010.2020;Greg Lake,182961,,1960.1970.1980.1990.2000.2010;Ken Hensley,555034,,1960.1970.1980.1990.2000.2010.2020;The Alan Parsons Project,3702,13525,1970.1980.1990;Marillion,2893,3197100,1970.1980.1990.2000.2010.2020;Traffic,6126,,1960.1970;Don Airey,455075,,1960.1970.1980.1990.2000.2010.2020;Jon Anderson,16251,,1960.1970.1980.1990.2000.2010.2020;Steve Hackett,3406,14551412,1960.1970.1980.1990.2000.2010.2020;Camel,12826,2584590,1970.1980.1990.2000.2010.2020;Van der Graaf Generator,5154,13743816,1960.1970.1980.1990.2000.2010.2020;Gentle Giant,1679,84494,1970.1980;Steve Howe,15451,,1960.1970.1980.1990.2000.2010.2020
newwave|Rod Stewart,1440,57471,1970.1980.1990.2000.2010.2020;The Clash,2,522000,1970.1980;The Cure,381,566519,1970.1980.1990.2000.2010.2020;Annie Lennox,1148,14000,1970.1980.1990.2000.2010.2020;The Police,1981,93818,1970.1980.1990.2000;Blondie,425,1012882,1970.1980.1990.2000.2010.2020;The Smiths,1297,829538,1980;Imagine Dragons,416239,358714030,2000.2010.2020;Erasure,2456,153089,1980.1990.2000.2010.2020;Talking Heads,181,155546,1970.1980.1990;Elvis Costello,2733,497911,1970.1980.1990.2000.2010.2020;The Strokes,569,560289,1990.2000.2010.2020;Billy Idol,2111,550949,1970.1980.1990.2000.2010.2020;Robert Smith,358735,,1970.1980.1990.2000.2010.2020;Robin Gibb,14266,,1970.1980.1990.2000.2010;New Order,2016,176722,1980.1990.2000.2010.2020;Eurythmics,175,395777,1980.1990;Siouxsie and The Banshees,1719,92623,1970.1980.1990;Tears for Fears,1192,45218,1980.1990.2000.2010.2020;Belinda Carlisle,6328,98871,1970.1980.1990.2000.2010.2020;Wham!,216,548421,1980;Marina,14220789,306359292,2000.2010.2020;Dave Gahan,5164,1488484,1980.1990.2000.2010.2020;Bananarama,13658,720991,1980.1990.2000.2010.2020;Andrew Fletcher,5154934,,1970.1980.1990.2000.2010.2020;Katrina and the Waves,3256,15878468,1980.1990;Roxy Music,1157,650587,1970.1980.1990.2000.2010;Echo and the Bunnymen,166763,829532,1970.1980.1990.2000.2010.2020;Gary Numan,2706,,1970.1980.1990.2000.2010.2020;Spandau Ballet,3334,14456889,1970.1980.1990.2000.2010
bluesrock|The Doors,847,1248588,;Jimi Hendrix,849,62852,;Dire Straits,176,648427,;Roger Waters,10597,542658,;Ronnie James Dio,1381283,909368,;Robert Plant,7258,,;Slash,10336,115556,;Stevie Ray Vaughan,12297,484957,;Lynyrd Skynyrd,816,97262,;Jeff Beck,3084,476310,;David Coverdale,13663,13563857,;Bon Scott,417540,,;Whitesnake,9053,107115,;The Yardbirds,5494,,;Peter Green,101115,,;Joe Perry,70186,,;Christine McVie,158697,186919,;Jack Bruce,15293,,;John Mayall,10375,44649,;Duane Allman,133105,,;Cliff Williams,4643600,,;Beth Hart,16052,155294,;Johnny Winter,4191,474961,;Canned Heat,2105,492408,;Mick Taylor,78011,,;Ben Harper,249,644708,;Joe Bonamassa,4781,878402,;Freddie King,8569,,;Myles Kennedy,489858,471321,;Bad Company,3613,,
doommetal|Black Sabbath,647,165907,1980.1990.2000.2010.2020;My Dying Bride,2019,,1990.2000.2010.2020;Paradise Lost,3021,6967607,1980.1990.2000.2010.2020;Electric Wizard,7278,,1990.2000.2010.2020;Cathedral,7271,,1980.1990.2000.2010.2020;Witchfinder General,2644311,129201774,1980.1990.2000.2010.2020;Uncle Acid & The Deadbeats,4073029,,2000.2010.2020;Martin Powell,5275566,,1990.2000.2010.2020;Pagan Altar,470782,,1980.1990.2000.2010.2020;Pigs Pigs Pigs Pigs Pigs Pigs Pigs,8002788,,2010.2020;Dan Mullins,48128732,,1990.2000.2010.2020;Capricorns,1222330,,2000.2010.2020;Moss,11225,,2000.2010.2020;DRAGGED INTO SUNLIGHT,402773,,2000.2010.2020;Necromandus,5203880,,1980.1990.2000.2010.2020;Conan,807641,273980716,2000.2010.2020;With the Dead,8846454,,2010.2020;My Silent Wake,488702,,2000.2010.2020;Ramesses,814041,,2000.2010.2020;Snowblood,6700051,,2000.2010.2020
gothicmetal|Cradle of Filth,121,3738030,1990.2000.2010.2020;Anathema,1433,428003344,1990.2000.2010.2020;Paradise Lost,3021,6967607,1990.2000.2010.2020;Carl McCoy,5030824,,1990.2000.2010.2020;Devilment,6513775,913655238,2010.2020;Zetra,13410937,,2010.2020
ambientmusic|Brian Eno,2042,38124,1970.1980.1990.2000.2010.2020;Kitaro,10712,2382005,1970.1980.1990.2000.2010.2020;Strange Cargo,4900922,,1970.1980.1990.2000.2010.2020;Burial,6281,468355684,2000.2010.2020;Zero 7,608,2509752,1990.2000.2010.2020;Shpongle,3419,,1990.2000.2010.2020;Alison Goldfrapp,4420965,,1980.1990.2000.2010.2020;Elizabeth Fraser,309159,5543096,1970.1980.1990.2000.2010.2020;John Foxx,110731,,1970.1980.1990.2000.2010.2020;The Fireman,211013,14635424,1990.2000.2010.2020;Scorn,4268,,1990.2000.2010.2020;David Toop,83430,,1970.1980.1990.2000.2010.2020;Alex Lee,4642710,,1980.1990.2000.2010.2020;Junya Nakano,5700317,346151594,1990.2000.2010.2020;Susumu Yokota,4466,,1990.2000.2010.2020;Bass Communion,1338214,,1990.2000.2010.2020;Global Communication,11847,,1990.2000.2010.2020;Corrupted,5231871,,1990.2000.2010.2020;World's End Girlfriend,1300239,79538101,2000.2010.2020;Higher Intelligence Agency,995488,,1990.2000.2010.2020;Mark Pritchard,270772,367547,1990.2000.2010.2020;Keith Kenniff,1601569,,2000.2010.2020;Max Cooper,181041,77685145,2000.2010.2020;Rapoon,60613,,1990.2000.2010.2020;Hang Massive,4086197,,2010.2020;Message To Bears,291491,,2000.2010.2020;The Advisory Circle,1182887,,2000.2010.2020;Charles Uzzell Edwards,12995255,,1990.2000.2010.2020;The Hope Blister,75804,,1990.2000.2010.2020;Marconi Union,1242386,,2000.2010.2020
glamrock|Roxy Music,1157,650587,1970.1980.1990.2000.2010;The Darkness,6147,2417388,2000.2010.2020;Mott the Hoople,2699,496660,1960.1970.1980;Gary Glitter,3790,286747,1960.1970.1980.1990.2000;Roy Wood,156031,,1960.1970.1980.1990.2000.2010.2020;Paul Day,4510273,,1970.1980.1990.2000.2010.2020;Mud,93230,,1960.1970.1980.1990.2000.2010.2020;Andy Mackay,4424694,,1970.1980.1990.2000.2010.2020;Steve Harley,214802,14561756,1970.1980.1990.2000.2010.2020;Brian Connolly,666033,,1960.1970.1980.1990.2000.2010.2020;Jim Lea,4540800,,1960.1970.1980.1990.2000.2010.2020;Wizzard,7475,,1970.1980.1990.2000.2010.2020;The Struts,429683,419398308,2010.2020;Phil Lewis,187004,,1970.1980.1990.2000.2010.2020;Sohodolls,152044,159936174,2000.2010.2020;Luke Spiller,4858966,,2000.2010.2020;British Lions,307190,,1970.1980.1990.2000.2010.2020;Alan Silson,153120,,1970.1980.1990.2000.2010.2020;Jim McGinlay,10287610,,1960.1970.1980.1990.2000.2010.2020;Mickey Finn's T-Rex,123771,,1990.2000.2010.2020;Buzzard Buzzard Buzzard,52511682,,2010.2020
gothicrock|The Cure,381,566519,1970.1980.1990.2000.2010.2020;Ian Curtis,4424845,,1970.1980;Robert Smith,358735,,1970.1980.1990.2000.2010.2020;Siouxsie and The Banshees,1719,92623,1970.1980.1990;Bauhaus,3657,93888,1970.1980.1990.2000.2010.2020;Echo and the Bunnymen,166763,829532,1970.1980.1990.2000.2010.2020;Cocteau Twins,1041,3029779,1970.1980.1990.2000.2010.2020;The Cult,2492,,1980.1990.2000.2010.2020;The Damned,6415,3184019,1970.1980.1990.2000.2010.2020;Killing Joke,3916,14548963,1970.1980.1990.2000.2010.2020;The Horrors,12924,,2000.2010.2020;Fields of the Nephilim,7121,3022271,1980.1990.2000.2010.2020;Rozz Williams,1306929,,1970.1980.1990.2000.2010.2020;Christian Death,15536,6550137,1970.1980.1990.2000.2010.2020;The Mission,6810,,1980.1990.2000.2010.2020;The Legendary Pink Dots,1827,6562709,1980.1990.2000.2010.2020;Alien Sex Fiend,14867,,1980.1990.2000.2010.2020;She Wants Revenge,708,73991301,2000.2010.2020;Inkubus Sukkubus,1964,,1980.1990.2000.2010.2020;The Glove,75097,,1980.1990.2000.2010.2020;Antimatter,8952,5282371,1990.2000.2010.2020;Cranes,2041,,1980.1990.2000.2010.2020;Pale Waves,11940941,1204484734,2010.2020;London After Midnight,8659,,1990.2000.2010.2020;The Crüxshadows,7168,,1990.2000.2010.2020;Faith and the Muse,8181,,1990.2000.2010.2020;Love and Rockets,9106,3023070,1980.1990.2000.2010.2020;Miranda Sex Garden,3391,,1990.2000.2010.2020;Rasputina,2163,506852,1990.2000.2010.2020;Angelfish,13200,,1990.2000.2010.2020
synthpop|Erasure,2456,153089,1980.1990.2000.2010.2020;New Order,2016,176722,1980.1990.2000.2010.2020;Marina,14220789,306359292,2000.2010.2020;Alphaville,2580,4157274,1980.1990.2000.2010.2020;Gary Numan,2706,,1970.1980.1990.2000.2010.2020;Hurts,372635,364607851,2000.2010.2020;The Human League,172,14138758,1970.1980.1990.2000.2010.2020;Bastille,1352097,420203509,2010.2020;Ladytron,2786,,1990.2000.2010.2020;Ultravox,123684,,1970.1980.1990.2000.2010;Neil Tennant,4422668,,1970.1980.1990.2000.2010.2020;Perfume,515029,351343399,2000.2010.2020;Orchestral Manoeuvres in the Dark,966,74157865,1970.1980.1990.2000.2010.2020;Jimmy Somerville,3554,,1980.1990.2000.2010.2020;CHVRCHES,4052518,566867492,2010.2020;The Saturdays,110714,175565997,2000.2010;Hot Chip,4032,24375409,2000.2010.2020;Yazoo,2422,713818,1980;Bronski Beat,15772,15250294,1980.1990.2000.2010;La Roux,152788,292533375,2000.2010.2020;Marian Gold,328939,,1980.1990.2000.2010.2020;Little Boots,153739,291346210,2000.2010.2020;Blue System,13547,,1980.1990.2000.2010.2020;A Flock of Seagulls,2747,2323031,1980.1990.2000.2010.2020;VNV Nation,3821,49251259,1990.2000.2010.2020;Kajagoogoo,5821,18410708,1970.1980.1990.2000.2010;Foxes,411803,476901652,2010.2020;The Communards,10891,,1980.1990.2000.2010.2020;Shakespears Sister,64173,41262167,1980.1990.2000.2010.2020;Curt Smith,173652,,1970.1980.1990.2000.2010.2020
artrock|Roger Waters,10597,542658,1960.1970.1980.1990.2000.2010.2020;Genesis Band,82809422,95966,1960.1970.1980.1990.2000.2010.2020;Brian Eno,2042,38124,1970.1980.1990.2000.2010.2020;Yes,2711,154011,1960.1970.1980.1990.2000.2010.2020;Florence + The Machine,183716,281070699,2000.2010.2020;King Crimson,1994,627204,1960.1970.1980.1990.2000.2010.2020;The Moody Blues,4212,133520,1960.1970.1980.1990.2000.2010.2020;Procol Harum,2053,389213,1960.1970.1980.1990.2000.2010.2020;Roxy Music,1157,650587,1970.1980.1990.2000.2010;John Entwistle,366698,,1960.1970.1980.1990.2000;Greg Lake,182961,,1960.1970.1980.1990.2000.2010;Talk Talk,8215,85321,1980.1990;Ed O'Brien,4621963,,1980.1990.2000.2010.2020;The Alan Parsons Project,3702,13525,1970.1980.1990;Marillion,2893,3197100,1970.1980.1990.2000.2010.2020;Crass,948,,1970.1980;10cc,6111,405340,1970.1980.1990.2000.2010.2020;alt-J,1606315,1063350762,2000.2010.2020;David Byron,1205989,,1960.1970.1980.1990.2000.2010.2020;Roy Wood,156031,,1960.1970.1980.1990.2000.2010.2020;Lee Kerslake,4432333,,1960.1970.1980.1990.2000.2010.2020;Eddie Jobson,4600965,,1970.1980.1990.2000.2010.2020;Blackfield,2886,45319653,2000.2010.2020;Andy Mackay,4424694,,1970.1980.1990.2000.2010.2020;Everything Everything,157701,298596950,2000.2010.2020;The Durutti Column,11109,6558311,1970.1980.1990.2000.2010.2020;Henry Cow,339348,,1960.1970.1980.1990.2000.2010.2020;Bark Psychosis,9599,,1980.1990.2000.2010.2020;China Crisis,1618,14139910,1970.1980.1990.2000.2010.2020;No-Man,101751,452143170,1980.1990.2000.2010.2020
grindcore|Napalm Death,5110,,1980.1990.2000.2010.2020;Carcass,4502,42159435,1980.1990.2000.2010.2020;Cavalera Conspiracy,68247,273152410,2000.2010.2020;Anal Cunt,14002,,1980.1990.2000.2010.2020;Brujería,14964,,1980.1990.2000.2010.2020;Extreme Noise Terror,156130,49569054,1980.1990.2000.2010.2020;Terrorizer,161232,45445107,1980.1990.2000.2010.2020;Brutal Truth,6457,,1990.2000.2010.2020;Cephalic Carnage,3395,,1990.2000.2010.2020;Macabre,65436,1489215972,1980.1990.2000.2010.2020;Lock Up,65433,,1990.2000.2010.2020;Agoraphobic Nosebleed,3421,,1990.2000.2010.2020;Nails,1336421,,2000.2010.2020;Pig Destroyer,14518,20384813,1990.2000.2010.2020;Soilent Green,62782,,1980.1990.2000.2010.2020;Assück,125497482,,1980.1990.2000.2010.2020;Discordance Axis,1422384,,1990.2000.2010.2020;Nicholas Bullen,1288144,,1980.1990.2000.2010.2020;Full Of Hell,1410927,461570858,2000.2010.2020;Benumb,197586,,1990.2000.2010.2020;Trap Them,469601,,2000.2010.2020;Impetigo,283320,280819760,1980.1990.2000.2010.2020;Magrudergrind,150890,,2000.2010.2020;Reversal Of Man,11851169,,1990.2000.2010.2020;Flattbush,1267369,,1990.2000.2010.2020;Gridlink,1408337,,2000.2010.2020;Some Girls,254257,,2000.2010.2020;Sockweb,14959739,,2010.2020;Murder Construct,544357,,2000.2010.2020;Party Cannon,6896519,,2010.2020
speedmetal|Motörhead,2996,539605,1970.1980.1990.2000.2010;Venom,15775,,1970.1980.1990.2000.2010.2020;DragonForce,4421,3261249,1990.2000.2010.2020;Jeffrey Dunn,4434864,,1970.1980.1990.2000.2010.2020;Raven,59914,3222135,1970.1980.1990.2000.2010.2020;Atomkraft,1595756,,1970.1980.1990.2000.2010.2020;Venom Inc.,12582714,,2010.2020
britishinvasion|The Spencer Davis Group,2920,,
industrialmusic|Throbbing Gristle,4278,15113311,1970.1980.1990.2000.2010.2020;VNV Nation,3821,49251259,1990.2000.2010.2020;Cosey Fanni Tutti,4614343,139193022,1970.1980.1990.2000.2010.2020;The Cassandra Complex,258301,,1980.1990.2000.2010.2020;Nicholas Bullen,1288144,,1980.1990.2000.2010.2020;Nocturnal Emissions,63523,,1980.1990.2000.2010.2020;Attrition,61292,,1980.1990.2000.2010.2020;Chris & Cosey,803791,,1980.1990.2000.2010.2020;Come,75771,,1970.1980.1990.2000.2010.2020;Thomas Leer,71179,,1970.1980.1990.2000.2010.2020;Robert Rental,1503780,,1970.1980.1990.2000.2010.2020;Chakk,9699448,,1980.1990.2000.2010.2020;History Of Guns,1152078,,1990.2000.2010.2020;Hoodlum Priest,540365,,1980.1990.2000.2010.2020;Sonic Violence,119296412,,1980.1990.2000.2010.2020
electronicrock|Placebo,8,649817,1990.2000.2010.2020;Gary Numan,2706,,1970.1980.1990.2000.2010.2020;Klaxons,5912,156248050,2000.2010.2020;Sohodolls,152044,159936174,2000.2010.2020;Alpinestars,15715,2824271,1990.2000.2010.2020;Host,187391497,1646601085,2020;Neon Plastix,1242224,,2000.2010.2020
oi|Cockney Rejects,8317,,1970.1980.1990.2000.2010.2020;Angelic Upstarts,4242,,1970.1980.1990.2000.2010.2020;Oi Polloi,5590,,1980.1990.2000.2010.2020;The Business,3928,,1970.1980.1990.2000.2010.2020;Blitz,84330232,,1980.1990.2000.2010.2020;Abrasive Wheels,405009,,1970.1980.1990.2000.2010.2020;Combat 84,8179,,1980.1990.2000.2010.2020;Grade 2,8287736,1434862753,2010.2020
electropop|Louis Tomlinson,4794265,471260295,2010.2020;Sugababes,544,5414192,1990.2000.2010;Girls Aloud,571,13131662,2000.2010.2020;Clean Bandit,1000956,463049461,2000.2010.2020;James Newman,1005111,1391930151,2010.2020;Little Boots,153739,291346210,2000.2010.2020;Gwenno,1183232,,2000.2010.2020;LSD,14720447,1377413450,2010.2020;Uffie,5317,203685305,2000.2010.2020;Neon Hitch,417064,418805335,2000.2010.2020;James Ellis Ford,5824077,497442901,2000.2010.2020;Kaleida,453060,,2010.2020;The Ready Set,372870,276040362,2000.2010.2020;Rachel Chinouriri,8763546,1033202344,2010.2020;piri & tommy,177343197,,2020;Richard X,1424674,,2000.2010.2020;Bright Light Bright Light,469483,,2010.2020;Fenech-soler,305584,335760378,2000.2010.2020;Chikinki,8012,,1990.2000.2010.2020;Billie Godfrey,1343706,,2000.2010.2020;Stealing Sheep,524789,352576484,2010.2020;Chinchilla,4815,1455266242,2010.2020
breakbeat|Funki Porcini,7395,,1980.1990.2000.2010.2020;Grooverider,2150,,1980.1990.2000.2010.2020;Freeland,428494,,1990.2000.2010.2020;Freestylers,3499,3295881,1990.2000.2010.2020;Hyper,118071,,1990.2000.2010.2020
newromantic|Roxy Music,1157,650587,1970.1980.1990.2000.2010;A Flock of Seagulls,2747,2323031,1980.1990.2000.2010.2020;RPM,61883,,1980.1990.2000.2010.2020
spacerock|The Verve,869,528110,1990.2000;Camel,12826,2584590,1970.1980.1990.2000.2010.2020;UFO,94332,,1960.1970.1980.1990.2000.2010.2020;Hawkwind,9920,,1960.1970.1980.1990.2000.2010.2020;Spiritualized,71879,459702,1990.2000.2010.2020;Babylon Zoo,3200,,1990.2000.2010.2020;Spacemen 3,9595,63093367,1980.1990.2000.2010.2020;Tom Meighan,4482231,,1990.2000.2010.2020;Dave Brock,509245,,1960.1970.1980.1990.2000.2010.2020;Nik Turner,603706,,1960.1970.1980.1990.2000.2010.2020;Alan Davey,509246,,1980.1990.2000.2010.2020;Hawklords,3807101,,1970.1980.1990.2000.2010.2020;The Darkside,56181,,1980.1990.2000.2010.2020;Inner City Unit,3935151,,1970.1980.1990.2000.2010.2020;Synaesthesia,99525,,2010.2020;The Future Kings of England,4372568,,2000.2010;Space Ritual,407668,,2000.2010.2020;Terminal Cheesecake,1158800,,1980.1990.2000.2010.2020;Water Knot,4614260,,2010.2020
anarchopunk|Crass,948,,1970.1980;Oi Polloi,5590,,1980.1990.2000.2010.2020;Subhumans,60572,,1980.1990.2000.2010.2020;Rudimentary Peni,12815869,,1980.1990.2000.2010.2020;Antisect,13176021,,1980.1990.2000.2010.2020;Eve Libertine,6221212,,1970.1980.1990.2000.2010.2020;Pat The Bunny,6668196,,2000.2010.2020;Poison Girls,1442306,,1970.1980.1990.2000.2010.2020;Anthrax,3580,,1980.1990.2000.2010.2020;Rubella Ballet,409081,,1970.1980.1990.2000.2010.2020;Zounds,413308,,1970.1980.1990.2000.2010.2020;Spitboy,4306504,,1990.2000.2010.2020;Omega Tribe,1107931,,1980.1990.2000.2010.2020;Phil Free,7257592,,1970.1980.1990.2000.2010.2020;Dunstan Bruce,6729699,,1980.1990.2000.2010.2020;The Proletariat,816910,,1980.1990.2000.2010.2020;The Menstrual Cramps,11917791,1251333796,2010.2020;Dirt,4206,,1980.1990.2000.2010.2020
djent|Meshuggah,2175,17304969,1990.2000.2010.2020;Loathe,10431724,377883434,2010.2020;Vildhjarta,471299,,2000.2010.2020;Daniel Tompkins,5048076,,2000.2010.2020
industrialrock|Killing Joke,3916,14548963,1970.1980.1990.2000.2010.2020;Pop Will Eat Itself,10988,1017574,1980.1990.2000.2010.2020;Nick Holywell-Walker,11091816,,1970.1980.1990.2000.2010.2020
jungle|A Guy Called Gerald,582263,3822509,1980.1990.2000.2010.2020;Shy FX,12186,104840452,1990.2000.2010.2020;M-Beat,3146,,1990.2000.2010.2020;Ragga Twins,262590,,1980.1990.2000.2010.2020;MC Conrad,407923,,1990.2000.2010.2020;Newham Generals,261104,277728732,2000.2010.2020;Kenny Ken,405332,,1980.1990.2000.2010.2020;Grafix,1401462,,2000.2010.2020
synthwave|Gunship,7856702,988231070,2010.2020;OLLIE WRIDE,471688,,2010.2020
deathdoom|Anathema,1433,428003344,1990.2000.2010.2020;My Dying Bride,2019,,1990.2000.2010.2020;Paradise Lost,3021,6967607,1990.2000.2010.2020;Duncan Patterson,6013976,,1990.2000.2010.2020;Serenity,92242,,1990.2000.2010.2020
canterburyscene|Soft Machine,11114,,1960.1970.1980;Henry Cow,339348,,1960.1970.1980.1990.2000.2010.2020;Gilli Smyth,4490512,,1960.1970.1980.1990.2000.2010.2020;The Wilde Flowers,347442,,1960.1970.1980.1990.2000.2010.2020;Brian Hopper,4050043,,1960.1970.1980.1990.2000.2010.2020
folkpunk|The King Blues,75107,,2000.2010.2020;Patrik Fitzgerald,1597152,,1980.1990.2000.2010.2020;The Men They Couldn't Hang,332538,,1980.1990.2000.2010.2020;Crowns,439336,,2010.2020;Ferocious Dog,5013737,,1980.1990.2000.2010.2020;The Bad Shepherds,390925,,2000.2010.2020;The Tansads,1743921,,1990.2000.2010.2020;Blyth Power,796138,,1980.1990.2000.2010.2020;Los Salvadores,172933577,,2000.2010.2020;Nyah Fearties,5973076,,1980.1990.2000.2010.2020
happyhardcore|Mark Breeze,4630172,,1990.2000.2010.2020
celticpunk|Neck,274445,,1990.2000.2010.2020;Ferocious Dog,5013737,,1980.1990.2000.2010.2020
hinrg|Jimmy Somerville,3554,,1980.1990.2000.2010.2020;Pete Burns,4643650,,1970.1980.1990.2000.2010.2020;Bronski Beat,15772,15250294,1980.1990.2000.2010;Sylvester,7179,266221530,1970.1980;Hazell Dean,123302,,1970.1980.1990.2000.2010.2020;The Flirts,147159,,1980.1990.2000.2010.2020;Angie Gold,123540,,1980.1990.2000.2010.2020;Shades of love,4139853,,1970.1980.1990.2000.2010.2020
progressivehouse|Gareth Emery,97123,78422058,2000.2010.2020;Timo Maas,2923,2148591,1990.2000.2010.2020;Grum,169423,305693322,2000.2010.2020;Nathan Fake,8197,136697307,2000.2010.2020;Christian Burns,1486750,251771868,2000.2010.2020;Fuck Buttons,397088,,2000.2010;Third Party,902665,,2010.2020;Danny Howells,10055,,1990.2000.2010.2020;Melih Kor,6006864,,2010.2020;Gat Decor,256424,,2010.2020;Tilt,15162,,1990.2000.2010.2020;D.O.D,162668,,2000.2010.2020;Paolo Mojo,149772,,2000.2010.2020;Lexicon Avenue,263815,,1990.2000.2010.2020;3x3cute,169352037,1623268389,2010.2020
pubrock|Dire Straits,176,648427,1970.1980.1990;Wilko Johnson,215487,15822290,1970.1980.1990.2000.2010.2020;Dr. Feelgood,10549,14580271,1970.1980.1990.2000.2010.2020;Graham Parker,16070,13487,1970.1980.1990.2000.2010.2020;The Motors,211438,,1970.1980.1990.2000.2010.2020;Geraint Watkins,1225814,,1970.1980.1990.2000.2010.2020;Chilli Willi and the Red Hot Peppers,11702015,,1970.1980.1990.2000.2010.2020;The Winkies,4704719,,1970.1980.1990.2000.2010.2020;The Movies,330025,,1970.1980.1990.2000.2010.2020;The Derelicts,14404281,,1970.1980.1990.2000.2010.2020;Burlesque,1154624,,1970.1980.1990.2000.2010.2020
bigbeat|Groove Armada,2048,1727137,1990.2000.2010.2020;Adam F,6647,,1990.2000.2010.2020;Propellerheads,845,,1990.2000.2010.2020;Dub Pistols,13418,,1990.2000.2010.2020;Mint Royale,3441,,1990.2000.2010.2020;Lunatic Calm,3644,,1990.2000;Jon Carter,11740,,1990.2000.2010.2020;Midfield General,13329,,1990.2000.2010.2020
folktronica|alt-J,1606315,1063350762,2000.2010.2020;Beth Orton,4102,187060,1990.2000.2010.2020;Momus,202401,6428135,1990.2000.2010.2020;Tunng,11705,,2000.2010.2020;Bibio,298968,41467056,2000.2010.2020;Adem Ilhan,4477988,,2000.2010.2020;Ben Christophers,472196,,1990.2000.2010.2020;Matt Harding,1184557,,2000.2010.2020;Minute Taker,5435905,,2000.2010.2020;Bongshang,5244833,,1990.2000.2010.2020;It's Jo And Danny,3906901,,1990.2000.2010.2020;LUMP,143860,,2010.2020
goregrind|Carcass,4502,42159435,1980.1990.2000.2010.2020;Gorerotted,248803,,1990.2000.2010.2020
alternativedance|New Order,2016,176722,1980.1990.2000.2010.2020;Johnny Marr,573304,,1980.1990.2000.2010.2020;Olly Alexander (Years & Years),4023815,910604189,2010.2020;Happy Mondays,1310,5523053,1980.1990.2000.2010.2020;EMF,8433,,1980.1990.2000.2010.2020;Electronic,2841,496921,1980.1990.2000.2010.2020;Black Grape,110524,61399,1990.2000.2010.2020;The Other Two,173565,,1990.2000.2010.2020;Two Lone Swordsmen,13406,,1990.2000.2010.2020
sophistipop|Level 42,2424,,1980.1990.2000.2010.2020;Swing Out Sister,7048,50675,1980.1990.2000.2010.2020;Deacon Blue,6170,14482673,1980.1990.2000.2010.2020;Danny Wilson,242113,5414625,1980.1990.2000.2010.2020
artpop|Brian Eno,2042,38124,;10cc,6111,405340,;The The,4131,,;Let's Eat Grandma,9816210,,;Pumarosa,8887596,,;LUMP,143860,,;Audiobooks,7760576,212911790,;Sapling,49730432,1422470299,
britishblues|John Mayall,10375,44649,;Killing Floor,319490,,;Brian Knight,3169621,3194501,
etherealwave|Cocteau Twins,1041,3029779,1980.1990.2000.2010.2020;Brendan Perry,6474,3031456,1980.1990.2000.2010.2020;Elizabeth Fraser,309159,5543096,1980.1990.2000.2010.2020;The Eden House,486816,312003297,2000.2010.2020;This Burning Effigy,1242021,,1990.2000.2010.2020
liquiddrumandbass|High Contrast,1562,15578286,2000.2010.2020
boogierock|Status Quo,694,92175,1960.1970.1980.1990.2000.2010.2020;Elf,77971,,1960.1970.1980.1990.2000.2010.2020;Raging Slab,269756,,1980.1990.2000.2010.2020;Spider,366098,,1970.1980.1990.2000.2010.2020
funkyhouse|Uniting Nations,2258,,2000.2010.2020;Madison Avenue,481,894093,1990.2000;Lil Silva,400902,320747756,2000.2010.2020
streetpunk|GBH,8252,,1980.1990.2000.2010.2020;Blitz,84330232,,1980.1990.2000.2010.2020;Grade 2,8287736,1434862753,2010.2020
hardhouse|Hannah Laing,6749981,,2010.2020
newrave|Klaxons,5912,156248050,2000.2010.2020;Shitdisco,16467,,2000.2010.2020
powerelectronics|Consumer Electronics,7211610,,1980.1990.2000.2010.2020
tweepop|Talulah Gosh,1202408,,1980.1990.2000.2010.2020;Heavenly,10864328,,1980.1990.2000.2010.2020
bassline|T2,78810,,2000.2010.2020;DJ Q,367754,,2000.2010.2020
modrevival|The Jam,3944,92673,1970.1980;Secret Affair,77888,,1970.1980.1990.2000.2010.2020;The Lambrettas,412713,,1970.1980.1990.2000.2010.2020
raggajungle|Congo Natty,395949,,1990.2000.2010.2020
alternativepop|Artemas,13425147,1300620186,2010.2020;Jazmin Bean,70710222,,2020;Girli,8404150,1017101818,2010.2020;December 10,369601992,1414032285,2020;Chinchilla,4815,1455266242,2010.2020;GRACEY,4114432,1454549634,2010.2020;Gia Ford,69979412,1473540167,2010.2020;The Howl & The Hum,12191856,,2010.2020;Sapling,49730432,1422470299,2010.2020
brokenbeat|4hero,81102,412275,1990.2000.2010.2020;Zed Bias,75995,7059061,1990.2000.2010.2020
freakbeat|The Herd,175291,,1960.1970.1980.1990.2000.2010.2020
nuskoolbreaks|Chase & Status,15617,121546679,2000.2010.2020
ukrap|Example,65761,203908522,2000.2010.2020;Skepta,432022,167376669,2000.2010.2020;Rizzle Kicks,1272468,,2000.2010.2020;slowthai,9905738,1086928748,2010.2020;Lady Leshurr,869538,455574969,2000.2010.2020;J Hus,8657430,967784356,2010.2020;Tion Wayne,8686994,,2010.2020;Aitch,507896,280038430,2010.2020;Russ Millions,87033922,1502089380,2010.2020;ArrDee,14342837,,2020;Kojey Radical,8433588,,2010.2020;Dutchavelli,11350632,1172552379,2010.2020;Giggs,166190,,2000.2010.2020;Scrufizzer,1845151,,2000.2010.2020;Yxng Bane,8550304,1017327173,2010.2020;Fredo,74545,,2010.2020;Blak Twang,80648,,1990.2000.2010.2020;Dot Rotten,94780,283903158,2000.2010.2020;K Koke,1405489,,2000.2010.2020;Potter Payper,7087293,,2010.2020;Jordan Adetunji,12632339,1182288916,2010.2020;Scorcher,378425,,2000.2010.2020;BLADE BROWN,795725,,2000.2010.2020;K-Trap,12269520,,2010.2020;Black Radical MK II,254901792,,1980.1990.2000.2010.2020;M24,6920465,,2010.2020;Meekz,5560648,,2010.2020;Virus Syndicate,80898,,2000.2010.2020;Sneakbo,1443516,,2010.2020;Franko Fraize,4888115,620068383,2000.2010.2020
futuregarage|Disclosure,409796,520848228,2010.2020;Burial,6281,468355684,2000.2010.2020;Clubroot,1264103,,2000.2010.2020;Bondax,1667395,442455944,2010.2020
ukfunky|Mz Bratt,272358,,2000.2010.2020;Donae'o,174344,,2000.2010.2020;Syron,2543831,,2010.2020;Tazer,5238939,,2010.2020
scottishfolkmusic|Anne Lorne GIllies,4668525,,;Adam Sutherland,7690906,,;Off The Boat,50046502,1573165049,;Rod Paterson,541497,,
britishsoul|Jay Sean,15507,23172423,
rockandroll|Chuck Berry,2833,343170,;Fats Domino,7204,,;John Fogerty,2140,147445,;Dick Dale,16895,,;Duane Allman,133105,,;Link Wray,10461,,;Elmore James,9522,,;Duane Eddy,9047,216289,;The Big Bopper,183022,,;Social Distortion,2129,543473,;The Crickets,152095,,;Albert Collins,5020,,;Ian McLagan,581871,,;Roy Bittan,7077865,,;The Champs,84879,,;Larry Williams,81027,,;Billy Boy Arnold,93541,,;The Trashmen,2641,,;Johnnie Johnson,265696,,;Palaye Royale,4029489,508487574,;Sha Na Na,7907,7063692,;Mitch Ryder,97876,,;Bobby Day,142938,,;Barry Goldberg,122180,,;Billy Lee Riley,90860,,;Buddy Knox,6074,,;Harvey Mandel,309944,,;Sandy Nelson,133780,27758400,;Peter Wolf,266397,183722,;Wicked Lester,195752,,
rhythmandblues|B.B. King,3614,75207,;Fats Domino,7204,,;John Lee Hooker,1159,97536,;Indila,4437965,365001429,;The Moody Blues,4212,133520,;The Yardbirds,5494,,;Burna Boy,4338602,591899010,;Tito Jackson,308709,,;Taj Mahal,4418,10735,;Johnny Winter,4191,474961,;Sister Rosetta Tharpe,57107,83567,;Arilena Ara,9381666,1062883501,;Small Faces,66991,,;Elmore James,9522,,;Koko Taylor,8992,34085,;Al Kooper,71842,477578,;Martha Reeves & The Vandellas,81078,13431501,;The Shirelles,90451,,;The Drifters & Friends,8011354,,;Memphis Slim,54983,118925,;Donald Fagen,3703,,;Johnny "Guitar" Watson,300,64362016,;James Cotton,60994,46445,;Graham Bonnet,183571,16323596,;Andrae Crouch,157589,160991,;Eddie Hazel,194675,,;Siedah Garrett,159208,,;Ian McLagan,581871,,;Ronnie Lane,110675,,;The Pretty Things,97317,,
hardrock|Motörhead,2996,539605,1970.1980.1990.2000.2010;Jimi Hendrix,849,62852,1960.1970;Guns N' Roses,663,106621,1980.1990.2000.2010.2020;Black Sabbath,647,165907,1960.1970.1980.1990.2000.2010.2020;Deep Purple,864,135532,1960.1970.1980.1990.2000.2010.2020;Bon Jovi,637,122782,1980.1990.2000.2010.2020;KISS,67,118108,1970.1980.1990.2000.2010.2020;System of a Down,458,462715,1990.2000.2010.2020;Pearl Jam,1319,467464,1990.2000.2010.2020;Robert Plant,7258,,1960.1970.1980.1990.2000.2010.2020;Ronnie James Dio,1381283,909368,1960.1970.1980.1990.2000.2010;Roger Taylor,9447,,1960.1970.1980.1990.2000.2010.2020;Foo Fighters,566,6906197,1990.2000.2010.2020;Slash,10336,115556,1980.1990.2000.2010.2020;Uriah Heep,7709,139775,1960.1970.1980.1990.2000.2010.2020;Lynyrd Skynyrd,816,97262,1960.1970.1980.1990.2000.2010.2020;Chris Cornell,8547,106336,1980.1990.2000.2010;Van Halen,1168,166529,1970.1980.1990.2000.2010.2020;Jon Lord,244678,29437055,1960.1970.1980.1990.2000.2010.2020;Def Leppard,2557,117554,1970.1980.1990.2000.2010.2020;Matt Bellamy,5726418,,1990.2000.2010.2020;Billy Idol,2111,550949,1970.1980.1990.2000.2010.2020;Disturbed,2127,156807,1990.2000.2010.2020;Mötley Crüe,531,284113,1980.1990.2000.2010;Steve Vai,1902,465118,1970.1980.1990.2000.2010.2020;Bon Scott,417540,,1960.1970.1980;Queens of the Stone Age,1177,857919,1990.2000.2010.2020;Whitesnake,9053,107115,1970.1980.1990.2000.2010.2020;Foreigner,2310,564219,1970.1980.1990.2000.2010.2020;Status Quo,694,92175,1960.1970.1980.1990.2000.2010.2020
alternativerock|Paramore,10977,75950796,2000.2010.2020;Nirvana,415,112018,1980.1990;Coldplay,892,471744,1990.2000.2010.2020;Thirty Seconds to Mars,390183,2307416,1990.2000.2010.2020;Green Day,52,954266,1980.1990.2000.2010.2020;The Cure,381,566519,1970.1980.1990.2000.2010.2020;blink-182,409,116851,1990.2000.2010.2020;R.E.M.,129,311145,1980.1990.2000.2010;The Killers,897,6483093,2000.2010.2020;Tori Amos,283722791,163916,1970.1980.1990.2000.2010.2020;Alice in Chains,691,462221,1980.1990.2000.2010.2020;Foo Fighters,566,6906197,1990.2000.2010.2020;Morrissey,1305,383968,1970.1980.1990.2000.2010.2020;The White Stripes,636,2456318,1990.2000.2010;Imagine Dragons,416239,358714030,2000.2010.2020;Anthony Kiedis,4419421,,1980.1990.2000.2010.2020;Chris Cornell,8547,106336,1980.1990.2000.2010;The Smashing Pumpkins,193331,1646302,1980.1990.2000;The Offspring,882,2820865,1980.1990.2000.2010.2020;Sonic Youth,1302,36034,1980.1990.2000.2010;Placebo,8,649817,1990.2000.2010.2020;Liam Gallagher,1127992,1391189,1990.2000.2010.2020;Eddie Vedder,17030,267320,1970.1980.1990.2000.2010.2020;Garbage,485,109997,1990.2000.2010.2020;Fall Out Boy,404,28673423,2000;Matt Bellamy,5726418,,1990.2000.2010.2020;John Frusciante,1200,,1980.1990.2000.2010.2020;Jeff Buckley,664,872190,1990;PJ Harvey,1544,252623,1990.2000.2010.2020;Alex Turner,1195633,,2000.2010.2020
numetal|System of a Down,458,462715,1990.2000.2010.2020;Slipknot,117,6907568,1990.2000.2010.2020;KoЯn,1327,466532,1990.2000.2010.2020;Limp Bizkit,93,105544,1990.2000;Deftones,535,1092903,1990.2000.2010.2020;Disturbed,2127,156807,1990.2000.2010.2020;Papa Roach,89,3445763,1990.2000.2010.2020;Joe Hahn,5863386,,1990.2000.2010.2020;Godsmack,534,250737,1990.2000.2010.2020;Breaking Benjamin,5286,3299379,1990.2000.2010.2020;Tommy Lee,386,68696,1990.2000.2010.2020;Staind,373,613161,1990.2000.2010.2020;Mudvayne,1205,468521,1990.2000.2010;Drowning Pool,935,95701594,1990.2000.2010.2020;Hollywood Undead,17000,,2000.2010.2020;Sevendust,3118,13125174,1990.2000.2010.2020;Ill Niño,2183,,1990.2000.2010.2020;Damageplan,4808,,2000.2010.2020;Chevelle,1328,519486,1990.2000.2010.2020;Otep,118,,2000.2010.2020;DOPE,3087,465019,1990.2000.2010.2020;Coal Chamber,3025,16638767,1990.2000.2010.2020;Ross Robinson,826668,,1990.2000.2010.2020;Chimaira,2998,,1990.2000.2010.2020;Snot,3041,116200,1990;Spineshank,3020,15772823,1990.2000.2010.2020;SOiL,3056,1116779,1990.2000.2010.2020;Dave Williams,4437940,,1990.2000.2010.2020;Sonny Sandoval,4833737,,1990.2000.2010.2020;Saliva,3117,391630,1990.2000.2010.2020
housemusic|Scatman John,446,41785189,1980.1990;Nadia Ali,382905,75660765,2000.2010.2020;Frankie Knuckles,531679,4325666,1980.1990.2000.2010.2020;Melanie Thornton,1457,18013747,1990.2000;Armand van Helden,1079,7431216,1990.2000.2010.2020;Krewella,1707587,492328395,2000.2010.2020;Diana Gordon,4190701,130318917,2000.2010.2020;Crystal Waters,3444,,1980.1990.2000.2010.2020;Duck Sauce,305579,335319790,2000.2010.2020;Jody Watley,11505,328371,1980.1990.2000.2010.2020;Deee-Lite,1014,158336,1980.1990.2000.2010.2020;Roger Sanchez,3852,295630,1990.2000.2010.2020;Erick Morillo,7190,4834979,1980.1990.2000.2010.2020;Martha Wash,449154,,1980.1990.2000.2010.2020;Chris Willis,243009,,1980.1990.2000.2010.2020;Kaskade,4576,2827464,1980.1990.2000.2010.2020;Ultra Naté,9099,3692442,1980.1990.2000.2010.2020;David Morales,11600,2860081,1980.1990.2000.2010.2020;La India,487555,248953,1980.1990.2000.2010.2020;Sofi Tukker,7988922,998656537,2010.2020;Robin S,9121,,1990.2000.2010.2020;Zhu,351586,261545033,2010.2020;iiO,149,,2000.2010.2020;Marshall Jefferson,411542,14132268,1980.1990.2000.2010.2020;Jocelyn Brown,13686,7117384,1980.1990.2000.2010.2020;Cazwell,380919,129511824,2000.2010.2020;Ian Carey,73867,48611785,1990.2000.2010.2020;Larry Levan,5201125,,1980.1990.2000.2010.2020;Evelyn Thomas,17057,86497253,1980.1990.2000.2010.2020;Green Velvet,9777,4638965,1990.2000.2010.2020
deathmetal|Cannibal Corpse,2999,28692971,1980.1990.2000.2010.2020;Death,6254,,1990.2000;Napalm Death,5110,,1980.1990.2000.2010.2020;Morbid Angel,5604,40582828,1980.1990.2000.2010.2020;Obituary,10679,16645051,1980.1990.2000.2010.2020;Deicide,6459,,1980.1990.2000.2010.2020;Fear Factory,2985,15773169,1980.1990.2000.2010.2020;Six Feet Under,2995,,1990.2000.2010.2020;Nile,6461,65885099,1990.2000.2010.2020;George Fisher,1316535,,1980.1990.2000.2010.2020;Possessed,197313,213047691,1980.1990.2000.2010.2020;Cavalera Conspiracy,68247,273152410,2000.2010.2020;Suffocation,65989,73638605,1980.1990.2000.2010.2020;Whitechapel,123972,,2000.2010.2020;Dying Fetus,5513,,1990.2000.2010.2020;Bolt Thrower,5601,,1980.1990.2000.2010.2020;Immolation,10677,64874488,1980.1990.2000.2010.2020;Autopsy,13978,427889075,1980.1990.2000.2010.2020;Derrick Green,4811073,,1980.1990.2000.2010.2020;Benediction,65424,,1980.1990.2000.2010.2020;Brujería,14964,,1980.1990.2000.2010.2020;Karl Sanders,1335965,,1980.1990.2000.2010.2020;Vital Remains,9268,28448368,1980.1990.2000.2010.2020;Shane Embury,4601860,,1980.1990.2000.2010.2020;Malevolent Creation,64112,,1980.1990.2000.2010.2020;Hate Eternal,10678,,1990.2000.2010.2020;Necrophagia,14514,,1980.1990.2000.2010.2020;Terry Butler,445218,,1980.1990.2000.2010.2020;James Murphy,327876,,1980.1990.2000.2010.2020;Incantation,54866,,1980.1990.2000.2010.2020
hardcorepunk|Dead Kennedys,683,,1970.1980;The Misfits,67275,116250,1970.1980.1990.2000.2010.2020;Black Flag,6408,6451942,1970.1980.1990.2000.2010.2020;Frank Iero,4498851,335060934,1990.2000.2010.2020;Minor Threat,2950,,1980.1990.2000.2010.2020;Anti-Flag,3036,6927028,1980.1990.2000.2010.2020;Hüsker Dü,9526,,1970.1980.1990.2000.2010.2020;Hatebreed,6021,90291,1990.2000.2010.2020;Suicidal Tendencies,1776,484609,1980.1990.2000.2010.2020;George Fisher,1316535,,1980.1990.2000.2010.2020;GG Allin,15503,,1970.1980.1990.2000.2010.2020;Bad Brains,8302,6562656,1970.1980.1990.2000.2010.2020;A Day to Remember,17003,59925710,2000.2010.2020;Descendents,7384,,1970.1980.1990.2000.2010.2020;The Lemonheads,8016,312507,1980.1990.2000.2010.2020;Biohazard,7282,192082,1980.1990.2000.2010.2020;Lagwagon,1485,,1990.2000.2010.2020;The Distillers,1072,,1990.2000.2010.2020;Embrace,1510,,1980;Neurosis,2981,,1980.1990.2000.2010.2020;Rites of Spring,1021335,,1980.1990.2000.2010.2020;Fat Mike,5860602,,1980.1990.2000.2010.2020;Snot,3041,116200,1990;Thursday,1204,,1990.2000.2010.2020;Scream,111330,,1980.1990.2000.2010.2020;Circle Jerks,8255,6549988,1970.1980.1990.2000.2010.2020;Earth Crisis,1322,,1980.1990.2000.2010.2020;Sick of It All,675,730832,1980.1990.2000.2010.2020;Mike D,389210251,1646443127,1970.1980.1990.2000.2010.2020;Cro-Mags,8917,4110585,1980.1990.2000.2010.2020
techno|Juan Atkins,210806,,1980.1990.2000.2010.2020;Jeff Mills,8290,,1980.1990.2000.2010.2020;Kevin Saunderson,15771,,1980.1990.2000.2010.2020;Derrick May,394099,,1980.1990.2000.2010.2020;Laurel Halo,890721,401222415,2000.2010.2020;Green Velvet,9777,4638965,1990.2000.2010.2020;Joey Beltram,165306,5429154,1990.2000.2010.2020;Inner City,11349,14570295,1980.1990.2000.2010.2020;Chris Korda,991240,,1980.1990.2000.2010.2020;Winx,64663,4938428,1990.2000.2010.2020;Moodymann,10234,,1990.2000.2010.2020;Robert Hood,182613,,1990.2000.2010.2020;Theo Parrish,5961,,1990.2000.2010.2020;Matthew Dear,13143,6947989,1990.2000.2010.2020;Blake Baxter,327765,,1980.1990.2000.2010.2020;DJ Rush,16427,,1990.2000.2010.2020;Drexciya,1321092,,1990.2000.2010.2020;Dubfire,162013,13678084,1990.2000.2010.2020;Kenny Larkin,797489,42004411,1990.2000.2010.2020;Chris Brann,1674255,,1990.2000.2010.2020;Daniel Bell,183476,,1990.2000.2010.2020;Eddie Fowlkes,4384212,,1980.1990.2000.2010.2020;Dopplereffekt,3540,,1990.2000.2010.2020;Jimmy Edgar,2724,64858222,1990.2000.2010.2020;ADULT.,7371,3432062,1990.2000.2010.2020;Proyecto Uno,194029,,1980.1990.2000.2010.2020;DJ Pierre,66208,,1980.1990.2000.2010.2020;Frankie Bones,189470,,1980.1990.2000.2010.2020;Steve Stoll,176172,,1980.1990.2000.2010.2020;Fred Giannelli,10177,,1980.1990.2000.2010.2020
poprock|Paramore,10977,75950796,2000.2010.2020;Ringo Starr,77974,52017,1960.1970.1980.1990.2000.2010.2020;Bon Jovi,637,122782,1980.1990.2000.2010.2020;Roger Taylor,9447,,1960.1970.1980.1990.2000.2010.2020;Imagine Dragons,416239,358714030,2000.2010.2020;Stevie Nicks,209,147875,1960.1970.1980.1990.2000.2010.2020;Fall Out Boy,404,28673423,2000;Linda McCartney,211407,,1970.1980.1990;Tenacious D,445,1166315,1990.2000.2010.2020;Lewis Capaldi,12088868,1213405916,2010.2020;Travis,1295,475835,1990.2000.2010.2020;Jack Johnson,896,909253,1990.2000.2010.2020;Christine McVie,158697,186919,1960.1970.1980.1990.2000.2010.2020;Katrina & The Waves,183587,15878468,1980.1990;Phoebe Bridgers,1058631,697833299,2010.2020;LP,112259,516169807,2000.2010.2020;Wings,2709,,1970.1980;OK Go,1279,564656,1990.2000.2010.2020;All Time Low,13191,167375968,2000.2010.2020;Survivor,39,3713599,1970.1980.1990.2000.2010.2020;HAIM,93674,164483115,2000.2010.2020;Kris Allen,247378,,2000.2010.2020;Lucinda Williams,6981,267658,1970.1980.1990.2000;Steve Lukather,13055,,1970.1980.1990.2000.2010.2020;Counting Crows,321,35719,1990.2000.2010.2020;Laura Marling,211392,267087057,2000.2010.2020;Sixpence None the Richer,3240,22683,1990.2000.2010.2020;Daughtry,6120,748174,2000.2010.2020;Steve Porcaro,1294597,,1970.1980.1990.2000.2010.2020;Liz Phair,2280,,1990.2000.2010.2020
ragtime|Scott Joplin,9140,178430,;Jelly Roll Morton,57544,,;Mississippi John Hurt,54188,,;James P. Johnson,82035,,;Scott Bradlee's Postmodern Jukebox,7799524,,;Zez Confrey,93058,,;Dorothy Donegan,73246,,;Felix Arndt,93060,,;Tom Brier,1075838,211056631,;Roy Bargy,302720,,;Abe Holzmann,1260527,,;Artie Matthews,1639035,,;Arthur Marshall,1356844,,;Max Morath,241832,,;Charles Thompson,1639106,,;Marvin Ash,2771361,,;Mike Bernard,1238615,,;Fred Van Eps,82372,,;Pete Hampton,5293483,,;Terry Waldo,3392771,,;Jay Roberts,3359891,,;Nat Johnson,1045329,,;Robert Hampton,88265,,;Harry Kelly,5808782,,
folkrock|Robert Plant,7258,,;R.E.M.,129,311145,;Simon & Garfunkel,2707,,;Jeff Buckley,664,872190,;PJ Harvey,1544,252623,;Crosby  Stills  Nash & Young,5367,,;Bonnie Raitt,199,22677,;Mumford & Sons,288092,307699986,;The Byrds,2939,462274,;Ani Difranco,291047,3627568,;T. Rex,1206,5132974,;The Traveling Wilburys,449941,,;Greg Lake,182961,,;Rodriguez,151551,410655634,;Melissa Etheridge,3142,117519,;Buffalo Springfield,905,612440,;Phil Ochs,65799,35636,;Ben Harper,249,644708,;Jim Croce,686,19523393,;Richie Havens,6193,345378,;Country Joe McDonald,10366,,;Bright Eyes,947,6547614,;Devendra Banhart,2689,,;Ann Wilson,12964,1153926,;Nancy Wilson,131048032,,;Warren Zevon,2560,,;Greta Van Fleet,5674606,646178956,;Ben Howard,401577,432957499,;Fleet Foxes,74444,275727569,;Fairport Convention,74254,,
progressivemetal|Dream Theater,828,730091,1980.1990.2000.2010.2020;Avenged Sevenfold,406,6766228,1990.2000.2010.2020;TOOL,689,140870416,1990.2000.2010.2020;John Petrucci,5580,6910560,1980.1990.2000.2010.2020;Mike Portnoy,1255743,,1980.1990.2000.2010.2020;Mastodon,9267,65922937,2000.2010.2020;Trivium,1245,47123955,2000.2010.2020;Symphony X,3797,181601973,1990.2000.2010.2020;Mudvayne,1205,468521,1990.2000.2010;Jordan Rudess,823745,,1980.1990.2000.2010.2020;Queensrÿche,6016,165176,1980.1990.2000.2010.2020;Nevermore,6580,18030088,1990.2000.2010.2020;Liquid Tension Experiment,2090,149011322,1990.2000.2010.2020;Savatage,3708,154040,1980.1990.2000.2010.2020;Russell Allen,619191,,1990.2000.2010.2020;Michael Romeo,5469385,,1990.2000.2010.2020;Fates Warning,13134,56820038,1980.1990.2000.2010.2020;Atheist,14474,,1980.1990.2000.2010.2020;Bumblefoot,1991,,1980.1990.2000.2010.2020;Animals as Leaders,419615,311508570,2000.2010.2020;Spock's Beard,1229,,1990.2000.2010.2020;Between the Buried and Me,9493,107404782,2000.2010.2020;Polyphia,6241820,,2010.2020;Charlie Dominici,4492705,,1980.1990.2000.2010.2020;Kip Winger,275667,,1980.1990.2000.2010.2020;Warrel Dane,161294,,1980.1990.2000.2010.2020;Cynic,148026,,1980.1990.2000.2010.2020;Baroness,390039,260990514,2000.2010.2020;Michael Pinnella,619189,,1990.2000.2010.2020;Jim Matheos,5171066,,1980.1990.2000.2010.2020
alternativemetal|System of a Down,458,462715,1990.2000.2010.2020;Slipknot,117,6907568,1990.2000.2010.2020;KoЯn,1327,466532,1990.2000.2010.2020;Rage Against the Machine,113,899409,1990.2000;Alice in Chains,691,462221,1980.1990.2000.2010.2020;Deftones,535,1092903,1980.1990.2000.2010.2020;TOOL,689,140870416,1990.2000.2010.2020;Disturbed,2127,156807,1990.2000.2010.2020;Anthrax,3580,80417,1980.1990.2000.2010.2020;Taylor Hawkins,389982,211475537,1990.2000.2010.2020;John Dolmayan,4501946,1491251578,1990.2000.2010.2020;Godsmack,534,250737,1990.2000.2010.2020;Breaking Benjamin,5286,3299379,1990.2000.2010.2020;Black Veil Brides,443035,276789923,2000.2010.2020;Machine Head,536,16638695,1990.2000.2010.2020;Alter Bridge,2092,73789273,2000.2010.2020;Five Finger Death Punch,158710,258875116,2000.2010.2020;Billy Corgan,1600,,1980.1990.2000.2010.2020;Mudvayne,1205,468521,1990.2000.2010;Stone Sour,3701,16643509,1990.2000.2010.2020;Staind,373,613161,1990.2000.2010.2020;Jerry Cantrell,3122,462225,1980.1990.2000.2010.2020;Daron Malakian and Scars On Broadway,14449347,,2000.2010.2020;Flyleaf,5304,27653104,2000.2010.2020;Myles Kennedy,489858,471321,1980.1990.2000.2010.2020;Sevendust,3118,13125174,1990.2000.2010.2020;Shinedown,6691,1883858,1990.2000.2010.2020;Daughtry,6120,748174,2000.2010.2020;Halestorm,108493,3969358,1990.2000.2010.2020;Alien Ant Farm,420,3446405,1990.2000.2010.2020
industrialmetal|Rammstein,464,408932,1990.2000.2010.2020;Marilyn Manson,482,,1980.1990.2000.2010.2020;Christoph Schneider,5175696,,1990.2000.2010.2020;OOMPH!,7957,19608482,1980.1990.2000.2010.2020;Fear Factory,2985,15773169,1980.1990.2000.2010.2020;Killing Joke,3916,14548963,1980.1990.2000.2010.2020;Ministry,677,,1980.1990.2000.2010.2020;In This Moment,13623,204641943,2000.2010.2020;In Extremo,4201,13081290,1990.2000.2010.2020;Emigrate,15964,261362717,2000.2010.2020;DOPE,3087,465019,1990.2000.2010.2020;White Zombie,3006,115954,1980.1990;Eisbrecher,5579,120379659,2000.2010.2020;Godflesh,16614,,1980.1990.2000.2010.2020;Lindemann,4770475,19561015,2010.2020;Prong,12970,484949,1980.1990.2000.2010.2020;Nailbomb,16484,,1990.2000.2010.2020;Spineshank,3020,15772823,1990.2000.2010.2020;Mushroomhead,3178,89455,1990.2000.2010.2020;Shane Embury,4601860,,1980.1990.2000.2010.2020;Megaherz,7658,,1990.2000.2010.2020;Powerman 5000,3825,1093515,1990.2000.2010.2020;Pitchshifter,8028,,1980.1990.2000.2010.2020;American Head Charge,3044,414890,1990.2000.2010.2020;Hanzel und Gretyl,3116,,1990.2000.2010.2020;Pigface,13082,44134173,1990.2000.2010.2020;Device,145298,,2010.2020;Genitorturers,5213,,1990.2000.2010.2020;Terminal Choice,15786,,1990.2000.2010.2020;Lucia Cifarelli,146186,,1980.1990.2000.2010.2020
swing|Duke Ellington,57504,39525,;Glenn Miller,1831,75190508,;Dexter Gordon,133534,,;Benny Carter,15286,,;Roy Eldridge,57547,,;The Andrews Sisters,10625,25745,;Gene Krupa,57503,,;Clark Terry,56926,,;Stan Kenton,55673,,;Jamie Cullum,1654,6934831,;Roland Kirk,56924,723069,;Zoot Sims,5354,,;Cedar Walton,13028,,;Bucky Pizzarelli,442195,,;Louie Bellson,74580,,;Billy Higgins,344261,,;Bobby Hutcherson,11940,58090,;Charlie Barnet,57518,,;Scott Bradlee's Postmodern Jukebox,7799524,,;Frank Foster,56925,,;Les Brown,77544,,;Jimmy Scott,64739,,;Helen Forrest,86373,25702,;Mundell Lowe,303398,,;John Surman,80908,,;Don Byas,57559,,;Illinois Jacquet,58321,,;Pete Rugolo,1231612,,;Jaroslav Ježek,123127,,;Norman Brown,13030,152203,
metalcore|Avenged Sevenfold,406,6766228,1990.2000.2010.2020;Lamb of God,2216,18758452,1990.2000.2010.2020;Alissa White-Gluz,4601876,,2000.2010.2020;As I Lay Dying,3823,54266496,2000.2010.2020;Hatebreed,6021,90291,1990.2000.2010.2020;Escape the Fate,12882,145719026,2000.2010.2020;Converge,2986,15405383,1990.2000.2010.2020;Falling In Reverse,1346116,439592053,2000.2010.2020;Blessthefall,13114,202971163,2000.2010.2020;In This Moment,13623,204641943,2000.2010.2020;Underoath,4338,1750355,1990.2000.2010.2020;The Agonist,168263,259346705,2000.2010.2020;Alesana,12809,120993966,2000.2010.2020;Motionless In White,131886,266666216,2000.2010.2020;The Devil Wears Prada,68213,189224243,2000.2010.2020;August Burns Red,14046,47796394,2000.2010.2020;Shadows Fall,4504,18090585,1990.2000.2010.2020;We Came As Romans,356815,314821088,2000.2010.2020;Chimaira,2998,,1990.2000.2010.2020;Darkest Hour,8254,15366902,1990.2000.2010.2020;36 Crazyfists,3054,6338556,1990.2000.2010.2020;Between the Buried and Me,9493,107404782,2000.2010.2020;D.R.I.,94969,15151171,1980.1990.2000.2010.2020;Earth Crisis,1322,,1980.1990.2000.2010.2020;Born Of Osiris,67792,,2000.2010.2020;Miss May I,261989,253411523,2000.2010.2020;Norma Jean,2174,1154303017,1990.2000.2010.2020;Bad Omens,9700940,467610583,2010.2020;Demon Hunter,3692,,2000.2010.2020;Eyes Set To Kill,383459,271973862,2000.2010.2020
glammetal|Bon Jovi,637,122782,1980.1990.2000.2010.2020;Slash,10336,115556,1980.1990.2000.2010.2020;David Coverdale,13663,13563857,1970.1980.1990.2000.2010.2020;Mötley Crüe,531,284113,1980.1990.2000.2010;Black Veil Brides,443035,276789923,2000.2010.2020;Tommy Lee,386,68696,1980.1990.2000.2010.2020;Twisted Sister,3004,149786,1970.1980.1990.2000.2010;Skid Row,3019,,1980.1990.2000.2010.2020;W.A.S.P.,3016,3202725,1980.1990.2000.2010.2020;Poison,5733,490189,1980.1990.2000.2010.2020;Vince Neil,15924,25328202,1980.1990.2000.2010.2020;Cinderella,8397,32317,1980.1990.2000.2010.2020;Rick Allen,4658437,,1970.1980.1990.2000.2010.2020;Extreme,527,106804,1980.1990.2000.2010.2020;Bruce Kulick,246430,5297280,1970.1980.1990.2000.2010.2020;Dokken,5294,578830,1970.1980.1990.2000.2010.2020;Quiet Riot,5732,548598,1970.1980.1990.2000.2010.2020;L.A. Guns,94963,,1980.1990.2000.2010.2020;Ratt,7738,562965,1970.1980.1990.2000.2010.2020;Phil Collen,250824,,1970.1980.1990.2000.2010.2020;Gorky Park,145996,14447889,1980.1990.2000;Winger,3427,555800,1980.1990.2000.2010.2020;White Lion,5290,555580,1980.1990.2000.2010.2020;Butch Walker,8232,,1980.1990.2000.2010.2020;Tesla,7117,113592,1980.1990.2000.2010.2020;Warrant,8202,1263236412,1980.1990.2000.2010.2020;Steel Panther,288251,302709189,2000.2010.2020;Reb Beach,246429,,1980.1990.2000.2010.2020;Murderdolls,3219,,2000.2010.2020;Faster Pussycat,64513,,1980.1990.2000.2010.2020
garagerock|The White Stripes,636,2456318,;The Strokes,569,560289,;The Black Keys,2483,5893059,;Yeah Yeah Yeahs,964,1265171,;Julian Casablancas,295821,560395,;Eagles of Death Metal,5508,55046883,;The Kills,1068,5543013,;Dan Auerbach,167562,187520244,;Albert Hammond Jr.,9293,3128863,;Alison Mosshart,1202417,128766788,;The Shaggs,2347,240233,;Crazy Horse,64747,108324,;Kim Fowley,55177,,;The Sonics,2956,,;The Modern Lovers,7527,,;Jerry Harrison,64517,,;Arthur Lee,83735,,;The Kingsmen,2201,,;Palaye Royale,4029489,508487574,;Jack Lawrence,555081,,;Count Five,293438,,;? and the Mysterians,5400,,;Dengue Fever,6572,2952250,;The Standells,4243,,;The Music Machine,4258,,;Death,57032252,,;Jay Reatard,94386,195342334,;The Greenhornes,2018,,;The Detroit Cobras,4428,13830404,;The Flock,71546,,
newagemusic|Jack DeJohnette,78606,125516,;Bradley Joseph,96416,,;George Winston,5693,12814,;Gary Wright,16592,168133,;Paul Horn,98767,,;David Darling,14658,,;Michael Hedges,1546,368947,;Jim Brickman,13525,11955,;Kevin Kern,6030,,;John Tesh,376472,,;Will Ackerman,76205,11825,;David Arkenstone,7481,12906,;Jon Schmidt,985372,,;Omar Akram,1270185,55330606,;Tina Guo,486549,307712210,;Ray Lynch,448822,,;Armik,6570,,;Mike Marshall,343924,,;Darol Anger,76106,2548124,;Sharon Gannon,1277467,,;Scott D. Davis,1095165,,;Constance Demby,1301845,,;David Lanz,7305,,;Diane Arkenstone,17332,,;Bob Alcivar,129002,,;Liz Story,69968,,;2002,60601,,;Eric Tingstad,243602,,;Hans Christian,655185,,;Paul Adams,344585,,
groovemetal|Slipknot,117,6907568,1990.2000.2010.2020;Pantera,2969,1503192830,1990.2000;Anthrax,3580,80417,1990.2000.2010.2020;Lamb of God,2216,18758452,1990.2000.2010.2020;Machine Head,536,16638695,1990.2000.2010.2020;Soulfly,537,15772893,1990.2000.2010.2020;Five Finger Death Punch,158710,258875116,2000.2010.2020;Fear Factory,2985,15773169,1990.2000.2010.2020;Six Feet Under,2995,,1990.2000.2010.2020;Black Label Society,822,2778807,1990.2000.2010.2020;DevilDriver,2997,17407176,2000.2010.2020;Damageplan,4808,,2000.2010.2020;Cavalera Conspiracy,68247,273152410,2000.2010.2020;Rex Brown,5105294,30468285,1990.2000.2010.2020;White Zombie,3006,115954,1990;Biohazard,7282,192082,1990.2000.2010.2020;Chimaira,2998,,1990.2000.2010.2020;Prong,12970,484949,1990.2000.2010.2020;Derrick Green,4811073,,1990.2000.2010.2020;Brujería,14964,,1990.2000.2010.2020;Hellyeah,11991,215827435,2000.2010.2020;Fight,65923,504021,1990.2000.2010.2020;Demon Hunter,3692,,2000.2010.2020;Mark Morton,1117874,,1990.2000.2010.2020;Grip Inc.,2970,,1990.2000.2010.2020;Exhorder,16377,,1990.2000.2010.2020;Divine Heresy,16997,,2000.2010.2020;Bad Wolves,8156852,1005229146,2010.2020;D.D. Verni,4596025,,1990.2000.2010.2020;Vision of Disorder,6996,,1990.2000.2010.2020
poppunk|Green Day,52,954266,1980.1990.2000.2010.2020;Ramones,1725,60715,1970.1980.1990.2000.2010.2020;blink-182,409,116851,1990.2000.2010.2020;Sum 41,459,249591,1990.2000.2010.2020;The Offspring,882,2820865,1980.1990.2000.2010.2020;Fall Out Boy,404,28673423,2000;Gerard Way,4408508,312362350,2000.2010.2020;Good Charlotte,703,468788,1990.2000.2010.2020;Lostprophets,704,473514,1990.2000.2010;+44,9141,,2000;All Time Low,13191,167375968,2000.2010.2020;Anti-Flag,3036,6927028,1980.1990.2000.2010.2020;Jimmy Eat World,346,,1990.2000.2010.2020;Yellowcard,1184,2307230,1990.2000.2010.2020;New Found Glory,5700,65551,1990.2000.2010.2020;Falling In Reverse,1346116,439592053,2000.2010.2020;The Presidents of the United States of America,2096,,1990.2000.2010.2020;Cobra Starship,12108,174835391,2000.2010.2020;The Red Jumpsuit Apparatus,8621,130037074,2000.2010.2020;We The Kings,215430,264468838,2000.2010.2020;Mayday Parade,13170,192466619,2000.2010.2020;Alkaline Trio,944,2901509,1990.2000.2010.2020;Skye Sweetnam,3136,,2000.2010.2020;Hawthorne Heights,949,92149634,2000.2010.2020;Anberlin,8633,16269045,2000.2010.2020;Pete Shelley,74681,40704860,1970.1980.1990.2000.2010;Hey Monday,390115,,2000.2010.2020;Spencer Smith,4596427,,2000.2010.2020;Goldfinger,2128,2089079,1990.2000.2010.2020;The Ataris,4224,1046357,1990.2000.2010.2020
countryrock|The Traveling Wilburys,449941,,1980.1990;Rascal Flatts,315,,1990.2000.2010.2020;Clarence White,15640,,1960.1970.1980.1990.2000.2010.2020;Jerry Jeff Walker,64401,,1960.1970.1980.1990.2000.2010;Nitty Gritty Dirt Band,131702,166718,1960.1970.1980.1990.2000.2010.2020;Billy Swan,1933,,1960.1970.1980.1990.2000.2010.2020;Cody Johnson,883421,,2000.2010.2020;John Dawson,3494711,,1960.1970.1980.1990.2000.2010.2020;Pure Prairie League,76264,,1970.1980.1990.2000.2010.2020;Dave Cobb,4596440,,2000.2010.2020;Chris Ethridge,4429149,,1960.1970.1980.1990.2000.2010.2020;Brantley Gilbert,392220,307320442,2000.2010.2020;Paul Cotton,812913,,1960.1970.1980.1990.2000.2010.2020;Michael Bacon,402035,,1960.1970.1980.1990.2000.2010.2020;Rusty Young,1541722,,1960.1970.1980.1990.2000.2010.2020;Lone Justice,110627,,1980.1990.2000.2010.2020;Dillard & Clark,152102,13497811,1960.1970.1980.1990.2000.2010.2020;Jason Ringenberg,424070,,1980.1990.2000.2010.2020;Jason Meadows,393385,,2000.2010.2020;Stephen Wilson Jr.,61868102,,1990.2000.2010.2020;Rachele Lynae,2045961,,2010.2020;Treaty Oak Revival,82716032,,2010.2020;The Rowans,64731,,1970.1980.1990.2000.2010.2020;The Defibulators,100121,,2000.2010.2020;Area Code 615,1413224,,1960.1970.1980.1990.2000.2010.2020;Illinois Speed Press,127719172,,1960.1970.1980.1990.2000.2010.2020;LOCASH,7641820,,2000.2010.2020;Christian Parker,4569158,306161735,1980.1990.2000.2010.2020;Athens Creek,13702225,,2010.2020;Florry,4522234,1437190377,2010.2020
spirituals|Mahalia Jackson,71446,26168,;Marion Williams,103537,,;Zeal & Ardor,11337058,1130919616,;Calvin Earl,4968611,,
trapmusic|BLACKPINK,10803980,1141774019,2010.2020;Lil Pump,10668131,1129587661,2010.2020;Young Thug,1590752,81886939,2010.2020;21 Savage,6853403,894820464,2010.2020;Future,165930,128050210,2000.2010.2020;Migos,4962010,569925101,2000.2010.2020;DaBaby,11363014,1175595427,2010.2020;Central Cee,12096038,1085149646,2010.2020;Yeat,13639985,1318094493,2010.2020;Tommy Cash,178856,1032114578,2010.2020;Lil Baby,398521,1276656483,2010.2020;Takeoff,1622596,398509267,2000.2010.2020;Don Toliver,13631667,1237012992,2010.2020;YoungBoy Never Broke Again,11279454,1168822104,2010.2020;Bhad Bhabie,13063447,1273328403,2010.2020;Metro Boomin,4968870,670534462,2000.2010.2020;Booba,390,26485617,1990.2000.2010.2020;Desiigner,9551192,,2010.2020;Offset,68334,3973268,2000.2010.2020;Bryson Tiller,7004075,642591128,2010.2020;Fetty Wap,7200950,872900424,2010.2020;Gunna,4344192,1236267297,2010.2020;Paulo Londra,12637039,1275513130,2010.2020;Swae Lee,7627172,922547500,2010.2020;Rae Sremmurd,5575762,829356035,2010.2020;Mike Will Made-It,5147523,511333957,2010.2020;Ski Mask the Slump God,11347866,1174308445,2010.2020;Latto,9551216,419799506,2010.2020;Lil Tecca,14492701,1366503504,2010.2020;Ken Carson,2568121,1434801023,2010.2020
dancepop|Backstreet Boys,330,217039,1990.2000.2010.2020;Ava Max,12948083,1265164818,2010.2020;The Pussycat Dolls,83,23331509,2000.2010.2020;Gloria Gaynor,303,136869,1980.1990.2000.2010.2020;Meghan Trainor,1181430,348580754,2000.2010.2020;*NSYNC,520,,1990.2000.2010.2020;Austin Mahone,3899911,426978015,2010.2020;Little Eva,6179,,1980.1990.2000;Danity Kane,4603,178426569,2000.2010.2020;Uffie,5317,203685305,2000.2010.2020;Olivia O'Brien,8589578,1023538468,2010.2020;salem ilese,96613542,1516431117,2010.2020;Sub Urban,7815200,429426385,2010.2020;Was (Not Was),81241,,1980.1990.2000.2010.2020;6arelyhuman,104184072,1527936639,2010.2020;David Cole,193857,,1980.1990.2000.2010.2020;Debbie Deb,366556,,1980.1990.2000.2010.2020;Dino,71922,,1980.1990.2000.2010.2020;Maria Vidal,1121730,,1980.1990.2000.2010.2020;Company B,253416,,1980.1990.2000.2010.2020;Gioia Bruno,1160563,,1980.1990.2000.2010.2020
deathcore|Suicide Silence,170672,181915332,2000.2010.2020;Whitechapel,123972,,2000.2010.2020;Despised Icon,161182,64636070,2000.2010.2020;All Shall Perish,3271,64942610,2000.2010.2020;Born Of Osiris,67792,,2000.2010.2020;Slaughter to Prevail,8011234,,2010.2020;Lorna Shore,482260,385220213,2010.2020;Chelsea Grin,389545,,2000.2010.2020;Carnifex,73453,,2000.2010.2020;The Acacia Strain,398498,253042890,2000.2010.2020;Veil Of Maya,68900,189950439,2000.2010.2020;As Blood Runs Black,9392,,2000.2010.2020;Impending Doom,389544,,2000.2010.2020;Rings Of Saturn,587155,,2000.2010.2020;Oceans Ate Alaska,402540,,2010.2020;The Red Chord,128050,,1990.2000.2010.2020;Upon A Burning Body,392408,,2000.2010.2020;Infant Annihilator,4935542,,2010.2020;Animosity,81580,,2000.2010.2020;The Browning,1041170,400730252,2000.2010.2020;Arsonists Get All The Girls,161330,,2000.2010.2020;I Declare War,396686,,2000.2010.2020;Dance Club Massacre,4991914,,2000.2010.2020;Within The Ruins,167725,,2000.2010.2020;Shadow of Intent,9521234,,2010.2020;Blind Witness,163247,,2000.2010.2020;The Crimson Armada,392749,,2000.2010.2020;Killwhitneydead,81490,,2000.2010.2020;Glass Casket,2987021,,2000.2010.2020;Salt the Wound,864991,,2000.2010.2020
noiserock|Sonic Youth,1302,36034,1980.1990.2000.2010;Steve Albini,1085969,,1980.1990.2000.2010.2020;Therapy?,3586,13128523,1980.1990.2000.2010.2020;White Zombie,3006,115954,1980.1990;Helmet,2872,105500,1980.1990.2000.2010.2020;Boris,11507431,,1990.2000.2010.2020;Butthole Surfers,858,396656,1980.1990.2000.2010.2020;Nothing But Thieves,2210161,524830875,2010.2020;Big Black,10754,,1980.1990.2000.2010.2020;Health,116123,317478211,2000.2010.2020;Lightning Bolt,1715,,1990.2000.2010.2020;The Pains Of Being Pure At Heart,173600,,2000.2010.2020;A Place to Bury Strangers,17275,,2000.2010.2020;Acid Mothers Temple,301690,,1990.2000.2010.2020;Zach Hill,94496,,1990.2000.2010.2020;Future Of The Left,75836,,2000.2010.2020;Les Rallizes Denudes,6973369,,1970.1980.1990;Osees,80652472,,1990.2000.2010.2020;TODAY IS THE DAY,106043,,1990.2000.2010.2020;Unwound,2863,,1990.2000.2010.2020;Hella,10380,,2000.2010.2020;Unsane,9421,,1980.1990.2000.2010.2020;Zeni Geva,367350,,1980.1990.2000.2010.2020;Pissed Jeans,66261,157792759,2000.2010.2020;Killdozer,1134602,,1980.1990.2000.2010.2020;Fudge Tunnel,2913501,,1980.1990.2000.2010.2020;Bitch Magnet,4234165,,1980.1990.2000.2010.2020;Ground Zero,88988,,1990.2000.2010.2020;Made Out of Babies,1713,,2000.2010.2020;Oxbow,15950,,1980.1990.2000.2010.2020
posthardcore|Gerard Way,4408508,312362350,2000.2010.2020;Black Flag,6408,6451942,1980.1990.2000.2010.2020;Frank Iero,4498851,335060934,1990.2000.2010.2020;Hüsker Dü,9526,,1980.1990.2000.2010.2020;Steve Albini,1085969,,1980.1990.2000.2010.2020;At the Drive-In,1868,41990355,1990.2000.2010;Ronnie Radke,4647378,,1990.2000.2010.2020;All That Remains,12054,57844144,1990.2000.2010.2020;Escape the Fate,12882,145719026,2000.2010.2020;Falling In Reverse,1346116,439592053,2000.2010.2020;Blessthefall,13114,202971163,2000.2010.2020;Underoath,4338,1750355,1990.2000.2010.2020;Alesana,12809,120993966,2000.2010.2020;The Red Jumpsuit Apparatus,8621,130037074,2000.2010.2020;Helmet,2872,105500,1980.1990.2000.2010.2020;Embrace,1510,,1980;Rites of Spring,1021335,,1980.1990.2000.2010.2020;We Came As Romans,356815,314821088,2000.2010.2020;Hawthorne Heights,949,92149634,2000.2010.2020;Big Black,10754,,1980.1990.2000.2010.2020;Saosin,12025,28673579,2000.2010.2020;Dashboard Confessional,1349,1798548,2000.2010.2020;Bob Mould,75834,524371,1980.1990.2000.2010.2020;Brand New,946,3630732,2000.2010.2020;Miss May I,261989,253411523,2000.2010.2020;Sunny Day Real Estate,3547,3248555,1990.2000.2010.2020;Thrice,316,1663706,1990.2000.2010.2020;From First to Last,5793,28673455,2010.2020;I See Stars,210223,310523954,2000.2010.2020;Eyes Set To Kill,383459,271973862,2000.2010.2020
raprock|Beastie Boys,194746,1971863,1980.1990.2000.2010;Run-DMC,79236,15973,1980.1990.2000;Travie McCoy,390479,357963571,1990.2000.2010.2020;Insane Clown Posse,3804,266434,1980.1990.2000.2010.2020;Angel Haze,4026002,538165031,2010.2020;Prophets Of Rage,10726405,1137215876,2010.2020;Mike D,389210251,1646443127,1980.1990.2000.2010.2020;Flipsyde,3840,,2000.2010.2020;Cage,11587,,1990.2000.2010.2020;Lil Gnar,14274653,548373501,2010.2020;One Day As A Lion,76543,,2000.2010.2020;Shop Boyz,13281,,2000.2010.2020;Upchurch,4537842,,2010.2020;Chronic Future,7750,13331857,1990.2000.2010.2020;Kenny Mason,3774781,,2010.2020;Shootyz Groove,367725,,1990.2000.2010.2020;Trik Turner,76277,,1990.2000.2010.2020;Crucial Conflict,1266764,,1990.2000.2010.2020;Plush Sanches,14997901,1396564096,2010.2020
softrock|Simon & Garfunkel,2707,,;Stevie Nicks,209,147875,;Karen Carpenter,146035,,;Crosby  Stills  Nash & Young,5367,,;Jack Johnson,896,909253,;HAIM,93674,164483115,;Jim Croce,686,19523393,;The Doobie Brothers,1144,117992093,;Jefferson Starship,13871,200247,;Donald Fagen,3703,,;Jimmy Messina,298897,,;Casting Crowns,4000,3501817,;Jay Ferguson,66078,,;Rebekah Del Rio,8345,131427440,;Hamilton  Joe Frank & Reynolds,123450,,;Classics IV,16645,529355,;Airplay,163443,,;Lenny LeBlanc,153345,,;The Pleasure Fair,12636865,,;Droxity,10699163,1109969876,
experimentalrock|Sonic Youth,1302,36034,1980.1990.2000.2010;Dave Lombardo,997705,,1970.1980.1990.2000.2010.2020;Atoms For Peace,3629661,547192558,2000.2010.2020;Battles,1198,33568718,2000.2010.2020;Tuxedomoon,15673,,1970.1980.1990.2000.2010.2020;Liars,3174,,2000.2010.2020;Rhys Chatham,64718,,1970.1980.1990.2000.2010.2020;Thrice,316,1663706,1990.2000.2010.2020;Puscifer,8030,48261730,1990.2000.2010.2020;Tomahawk,5181,,1990.2000.2010.2020;Michael Gira,8146,,1970.1980.1990.2000.2010.2020;The United States Of America,1399755,,1960;VersaEmerge,166665,,2000.2010.2020;The Voidz,4947254,,2010.2020;Avey Tare,661593,120580084,1990.2000.2010.2020;No Age,17338,252470919,2000.2010.2020;Zoot Horn Rollo,2965881,,1960.1970.1980.1990.2000.2010.2020;Man Man,69755,1320165235,2000.2010.2020;Cloud Cult,1346,4681383,1990.2000.2010.2020;Chrome,12841,,1970.1980.1990.2000.2010.2020;Yawning Man,417746,,1980.1990.2000.2010.2020;Jarboe,1580,,1980.1990.2000.2010.2020;Anton Fier,794416,,1970.1980.1990.2000.2010.2020;Comets on Fire,8930,,1990.2000.2010.2020;Dustin Kensrue,270361,,1990.2000.2010.2020;Carla Bozulich,389809,,1980.1990.2000.2010.2020;Praxis,105687,,1990.2000.2010.2020;Marnie Stern,468793,,2000.2010.2020;Dave Riley,1250221,,1970.1980.1990.2000.2010.2020;Ted Parsons,4431030,,1980.1990.2000.2010.2020
funkmetal|Rage Against the Machine,113,899409,1990.2000;Extreme,527,106804,1980.1990.2000.2010.2020;Chuck Mosley,4448056,,1980.1990.2000.2010;24-7 Spyz,159518,,1980.1990.2000.2010.2020;mordred,260801,,1980.1990.2000.2010.2020
postgrunge|Foo Fighters,566,6906197,1990.2000.2010.2020;Taylor Hawkins,389982,211475537,1990.2000.2010.2020;Creed,1783,2861519,1990.2000.2010;3 Doors Down,340,101604,1990.2000.2010.2020;Godsmack,534,250737,1990.2000.2010.2020;Breaking Benjamin,5286,3299379,1990.2000.2010.2020;Alter Bridge,2092,73789273,2000.2010.2020;Staind,373,613161,1990.2000.2010.2020;Stone Sour,3701,16643509,1990.2000.2010.2020;Flyleaf,5304,27653104,2000.2010.2020;Dead By Sunrise,282962,,2000.2010.2020;Counting Crows,321,35719,1990.2000.2010.2020;Myles Kennedy,489858,471321,1990.2000.2010.2020;Shinedown,6691,1883858,1990.2000.2010.2020;Bush,1551,154751,1990.2000.2010.2020;Daughtry,6120,748174,2000.2010.2020;Eels,668,279049,1990.2000.2010.2020;Chevelle,1328,519486,1990.2000.2010.2020;Puddle of Mudd,1070,109754,1990.2000.2010.2020;Hinder,5762,73969905,2000.2010.2020;Live,168,61027,1990.2000.2010.2020;Lacey Sturm,4486855,404046591,2000.2010.2020;Kutless,3997,,1990.2000.2010.2020;Thrice,316,1663706,1990.2000.2010.2020;Candlebox,1985,1093119,1990.2000.2010.2020;The Subways,709,39949399,2000.2010.2020;Brian Marshall,4443032,,1990.2000.2010.2020;Crossfade,3645,5365062,1990.2000.2010.2020;TRUSTcompany,353,,1990.2000.2010.2020;Cold,318,435825401,1990.2000.2010.2020
stonerrock|Queens of the Stone Age,1177,857919,1990.2000.2010.2020;Kyuss,2982,,1980.1990;Clutch,5505,154628,1990.2000.2010.2020;Monster Magnet,3095,,1980.1990.2000.2010.2020;Red Fang,393428,263132120,2000.2010.2020;Fu Manchu,2874,3295575,1980.1990.2000.2010.2020;CKY,1824,91599,1990.2000.2010.2020;Nebula,58409,,1990.2000.2010.2020;Alabama Thunderpussy,5506,,1990.2000.2010.2020;Slo Burn,300091,,1990.2000.2010.2020;Acid King,478207,,1990.2000.2010.2020;Karma to Burn,10379,,1990.2000.2010.2020;Yawning Man,417746,,1980.1990.2000.2010.2020;Alfredo Hernandez,4629353,,1980.1990.2000.2010.2020;The Atomic Bitchwax,276464,,1990.2000.2010.2020;Masters of Reality,98908,,1980.1990.2000.2010.2020;Torche,60086,,2000.2010.2020;Vista Chino,4973097,,2010.2020;Mind Funk,257781,,1980.1990.2000.2010.2020;Al Cisneros,4420166,,1980.1990.2000.2010.2020;Dead Meadow,1685,,1990.2000.2010.2020;Spirit Caravan,275725,,1990.2000.2010.2020;Agents Of Oblivion,1576139,,1990.2000.2010.2020;Thin White Rope,81461,,1980.1990.2000.2010.2020;Earthlings?,328005,,1990.2000.2010.2020;ASG,3082,,2000.2010.2020;The Atlas Moth,415399,,2000.2010.2020;Crobot,5422995,,2010.2020;Bloodhorse,1263815,,2000.2010.2020;Orquesta Del Desierto,208484,,2000.2010.2020
vaporwave|Vektroid,12071490,,2000.2010.2020;Skylar Spence,7501124,,2010.2020
boogiewoogie|Fats Domino,7204,,;Albert Ammons,82030,,;Meade Lux Lewis,82847,,;Pete Johnson,82846,,;Jay McShann,66079,,;Dorothy Donegan,73246,,;Ivory Joe Hunter,57541,,;Hadda Brooks,82857,,;Cow Cow Davenport,126981,,;Hardrock Gunter,104327,,;Mitch Woods,125852,,;Jo Ann Castle,1198048,,;Bob Seeley,1305027,,;Deacon Jones,1280337,,;Mose Vinson,1037270,,;Carl Sonny Leyland,1187332,,
christianmetal|Underoath,4338,1750355,1990.2000.2010.2020;Demon Hunter,3692,,2000.2010.2020;Pillar,5724,,1990.2000.2010.2020;King's X,15704,157250,1980.1990.2000.2010.2020;Theocracy,807594,,2000.2010.2020;Narnia,97898,,1990.2000.2010.2020;Fit For A King,522946,279581764,2000.2010.2020;Haste the Day,8336,45865761,2010.2020;Disciple,70384,,1990.2000.2010.2020;Robert Sweet,4526153,,1980.1990.2000.2010.2020;Living Sacrifice,210647,,1980.1990.2000.2010.2020;Whitecross,215453,,1980.1990.2000.2010.2020;Saviour Machine,15007,,1980.1990.2000.2010.2020;Love And Death,4072448,517704185,2010.2020;Eric Clayton,5733583,,1980.1990.2000.2010.2020;Silent Civilian,391633,,2000.2010.2020;Deliverance,303157,,1980.1990.2000.2010.2020;Guardian,64362,,1980.1990.2000.2010.2020;Project 86,1258,154950,1990.2000.2010.2020;Wolves At The Gate,1456218,,2000.2010.2020;Bloodgood,614499,,1980.1990.2000.2010.2020;Christian Liljegren,8063639,,1980.1990.2000.2010.2020;Admonish,4838239,,1990.2000.2010.2020;Soul Embraced,240347,,1990.2000.2010.2020;The Showdown,242100,,1990.2000.2010.2020;Mattie Montgomery,4782294,,2000.2010.2020;Death Therapy,11645407,1188450221,2010.2020;Sacred Warrior,483279,,1980.1990.2000.2010.2020;Since October,240528,,2000.2010.2020;The Ascendicate,233442,,1990.2000.2010.2020
riotgrrrl|Bikini Kill,2013,2893586,1990.2000.2010.2020;Jack Off Jill,9266,,1990.2000.2010.2020;Team Dresch,1227215,2818938,1990.2000.2010.2020;Skating Polly,4506777,433876026,2000.2010.2020;War on Women,1702990,,2010.2020;Erin Smith,1089340,,1990.2000.2010.2020;The Shondes,380400,274853861,2000.2010.2020;Elizabeth Davis,1194115,,1990.2000.2010.2020;Partyline,63457,,2000.2010.2020;The Lippies,9652372,,2010;Agatha,111913,,2000.2010.2020
christianrock|Neal Morse,16730,80743841,1980.1990.2000.2010.2020;Lacey Sturm,4486855,404046591,2000.2010.2020;Third Day,4001,3847140,1990.2000.2010.2020;Kutless,3997,,1990.2000.2010.2020;Chris Tomlin,5520,569510,1990.2000.2010.2020;Casting Crowns,4000,3501817,1990.2000.2010.2020;Pillar,5724,,1990.2000.2010.2020;King's X,15704,157250,1970.1980.1990.2000.2010.2020;Mutemath,66022,310532354,2000.2010.2020;Fireflight,291118,49618793,1990.2000.2010.2020;Colton Dixon,4023125,508624868,2010.2020;Kevin Max,113244,635469,1980.1990.2000.2010.2020;BarlowGirl,3995,,2000.2010.2020;NEEDTOBREATHE,64337,113247214,2000.2010.2020;The Letter Black,291839,,2000.2010.2020;Jars of Clay,3096,1500683,1990.2000.2010.2020;Decyfer Down,151221,,1990.2000.2010.2020;The Almost,14286,171357442,2000.2010.2020;The Afters,5303,41625193,1990.2000.2010.2020;As Cities Burn,211371,66329417,2000.2010.2020;Tauren Wells,4832422,433402803,2000.2010.2020;Audio Adrenaline,4005,633328,1980.1990.2000.2010.2020;Bride,242765,,1980.1990.2000.2010.2020;Guardian,64362,,1980.1990.2000.2010.2020;Resurrection Band,1297030,,1970.1980.1990.2000.2010.2020;Project 86,1258,154950,1990.2000.2010.2020;Brandon Lake,10143716,1050382282,2010.2020;Geoff Moore,265355,,1980.1990.2000.2010.2020;Margaret Becker,241969,824727,1980.1990.2000.2010.2020;Noah Henson,4501929,,1990.2000.2010.2020
cooljazz|Thelonious Monk,5136,45058,;Dave Brubeck,4080,545242,;Bill Evans,2060,117975,;Sarah Vaughan,2393,79995,;Joe Zawinul,64415,,;Gerry Mulligan,57557,117287,;Jim Hall,15520,,;Steve Gadd,151046,4054304,;Modern Jazz Quartet,57597,489297,;Bob James,4757,,;Dorothy Ashby,7966,2778672,;Bud Shank,88397,,;Mundell Lowe,303398,,;Bob Cooper,187318,,;Larry Bunker,4268105,,;Chuck Loeb,7565,875074,;Steve Grossman,54895,,;Hal McKusick,156302,,;Pete Jolly,173799,,;Bill Perkins,86782,,;Monty Budwig,4018894,,
easylistening|Carpenters,3102,,;Burt Bacharach,7175,39042,;Kenny G,523,17026,;Johnny Mathis,6299,462599,;Chris Botti,6321,38341,;Percy Faith,14232,910010,;Billy Vaughn,95390,,;Captain & Tennille,5735,1346028,;Patrick Williams,14079,,;The Sandpipers,145982,,;George Greeley,1233658,,;Billy Childs,127514,,;Charles Magnante,303826,,;Catherine Porter,1297869,,;David Carroll,150020,,;Nick Palance,5537829,,;David Young,1119990,,;Carmen Harra,5107936,,;Droxity,10699163,1109969876,;Karen Wyman,143061182,,
gangstarap|The Notorious B.I.G.,2519,5499810,1990;N.W.A,1004,569363,1980.1990.2000;Wu-Tang Clan,273,200986,1990.2000.2010.2020;D12,417645,,1990.2000.2010;G-Unit,2544,,1990.2000.2010.2020;Mobb Deep,2513,30828476,1990.2000.2010;Lloyd Banks,737,5499815,1990.2000.2010.2020;Big L,8839,855039,1990;Ghostface Killah,2528,462455,1990.2000.2010.2020;French Montana,367387,475816358,2000.2010.2020;YoungBoy Never Broke Again,11279454,1168822104,2010.2020;Fabolous,74,204891,1990.2000.2010.2020;Schoolboy Q,1057597,333097675,2000.2010.2020;Tony Yayo,2533,,1990.2000.2010.2020;Masta Killa,15340,877178,1990.2000.2010.2020;Ace Hood,154055,278942211,2000.2010.2020;Onyx,4157,,1980.1990.2000.2010.2020;Twista,298,745519,1990.2000.2010.2020;Jadakiss,4512,109572,1990.2000.2010.2020;The D.O.C.,9782,,1980.1990.2000.2010.2020;Outlawz,11767,,1990.2000.2010.2020;Prodigy,12000,,1990.2000.2010;Westside Connection,9139,,1990.2000;Daz Dillinger,11708,,1990.2000.2010.2020;Clipse,6840,627567,1990.2000.2010;213,783,,1990.2000.2010;Ill Bill,6490,,1980.1990.2000.2010.2020;Slim Thug,11133,927827,1990.2000.2010.2020;Tha Dogg Pound,13385,3451086,1990.2000.2010.2020;Trick Trick,379,,1990.2000.2010.2020
experimentalmusic|Young Thug,1590752,81886939,;Morton Feldman,1330459,,;Scott Walker,7526,13432236,;Crystal Castles,9222,,;Diamanda Galás,1833,,;Mr. Bungle,2193,161620,;Butthole Surfers,858,396656,;Panda Bear,13456,24281998,;Marc Ribot,10431,,;Jim O'Rourke,5548,,;E.S. Posthumus,2427,,;Coil,8356,,;Deerhoof,6051,,;Christian Wolff,880037,,;Yeasayer,17135,,;Ikue Mori,877434,,;David Tudor,264706,5558308,;Son Lux,1256645,272690127,;Napoleon Murphy Brock,893696,,;Earle Brown,1084743,,;Dirty Projectors,16935,42056970,;Earth,64705,3251807,;Boyd Rice,60612,,;100 gecs,57379042,1449519176,;Bill Nelson,80941,,;Arthur Russell,4725,,;Danielle Dax,6877,,;Richard H. Kirk,998547,,;Nurse With Wound,72213,,;Buck 65,1223,,
sludgemetal|Mastodon,9267,65922937,2000.2010.2020;DOWN,7274,,1990.2000.2010.2020;Dale Crover,5239950,,1990.2000.2010.2020;Corrosion of Conformity,2484,485858,1990.2000.2010.2020;Neurosis,2981,,1990.2000.2010.2020;Acid Bath,7279,,1990;EyeHateGod,3046,21479131,1990.2000.2010.2020;Crowbar,7261,,1990.2000.2010.2020;High On Fire,60087,,1990.2000.2010.2020;Baroness,390039,260990514,2000.2010.2020;Superjoint,10950984,,1990.2000.2010.2020;Code Orange,10094266,,2000.2010.2020;Kylesa,418421,,2000.2010.2020;Kirk Windstein,984753,,1990.2000.2010.2020;Soilent Green,62782,,1990.2000.2010.2020;Scott Kelly,666762,,1990.2000.2010.2020;Burning Witch,1604650,,1990.2000.2010.2020;Torche,60086,,2000.2010.2020;Will Haven,6922,,1990.2000.2010.2020;Made Out of Babies,1713,,2000.2010.2020;Black Cobra,390188,,2000.2010.2020;Weedeater,127766,,1990.2000.2010.2020;16,403075,,1990.2000.2010.2020;Kingdom of Sorrow,422154,,2000.2010.2020;Black Tusk,393267,,2000.2010.2020;Battle Of Mice,1258518,,2000.2010.2020;Mouth of the Architect,390446,,2000.2010.2020;Primitive Man,5010448,,2010.2020;Thou,262934,,2000.2010.2020;Big Business,60083,,2000.2010.2020
crustpunk|Amebix,421698,,1980.1990.2000.2010.2020;Tragedy,118113,,1990.2000.2010.2020;Choking Victim,3679,,1990.2000.2010.2020;His Hero Is Gone,534289,,1990;Dropdead,390777,,1990.2000.2010.2020;Antisect,13176021,,1980.1990.2000.2010.2020;Fall Of Efrafa,9265402,,2000.2010.2020;Black Breath,391404,,2000.2010.2020;Behind Enemy Lines,67248062,,2000.2010.2020;Young And In The Way,1589235,,2000.2010.2020;Scissorfight,1300971,,1990.2000.2010.2020;Early Graves,434029,,2000.2010.2020;Moral Pollution,193395797,1659682424,2020;Trappist,4268588,585398335,2010.2020
neoclassicalmetal|Symphony X,3797,181601973,1990.2000.2010.2020;Jason Becker,1901,,1980.1990.2000.2010.2020;Michael Angelo Batio,12102,,1980.1990.2000.2010.2020;Tony MacAlpine,647862,,1980.1990.2000.2010.2020;The Great Kat,6800607,,1980.1990.2000.2010.2020;Angel Vivaldi,469119,276223670,2000.2010.2020;Ring of Fire,394527,,2000.2010.2020
postmetal|deafheaven,522414,,2010.2020;Neurosis,2981,,1990.2000.2010.2020;Scott Kelly,666762,,1990.2000.2010.2020;Red Sparowes,2869,,2000.2010.2020;If These Trees Could Talk,466684,,2000.2010.2020;Julie Christmas,8540376,,2000.2010.2020;Svalbard,4174400,,2010.2020;Made Out of Babies,1713,,2000.2010.2020;A Storm of Light,424515,,2000.2010.2020;Fall Of Efrafa,9265402,,2000.2010.2020;Panopticon,565916,,2000.2010.2020;Primitive Man,5010448,,2010.2020;Infant Island,48981551,,2010.2020;Bossk,1332991,,2000.2010.2020;Giant Squid,416091,,2000.2010.2020;JUNIUS,178545,,2000.2010.2020;King Woman,5054626,,2000.2010.2020;Underdark,5025725,,2010.2020;Rinoa,392134,,2000.2010.2020;Dvne,8289498,,2010.2020;Baron Grod,310732511,,2000.2010.2020;Gigantic Brain,5571708,,2000.2010.2020;Zozobra,1422381,,2000.2010.2020;Eight Bells,5203541,,2010.2020;Spotlights,4174661,,2010.2020;Spylacopa,7537386,,2000.2010.2020;Corridoré,70987352,1475116328,2010.2020;Shockpowder,12734703,1254349731,2010.2020
powerpop|Paramore,10977,75950796,;Blondie,425,1012882,;The Bangles,994,3932789,;Kaiser Chiefs,285,39362944,;Eric Carmen,3166,20534,;John Entwistle,366698,,;OK Go,1279,564656,;The 1975,3583591,542640016,;Jimmy Eat World,346,,;Rivers Cuomo,75215,24938402,;Badfinger,8257,20404639,;The Go-Go's,5255,43033,;R5,1103947,360515060,;Big Star,2411,2351764,;The Rembrandts,1338,158524,;The Lemonheads,8016,312507,;The Osmonds,72430,250075,;Cassadee Pope,2471031,292026236,;The Knack,4660,6545169,;Adam Schlesinger,561849,,;XTC,2158,,;Pete Shelley,74681,40704860,;Hey Monday,390115,,;The Click Five,3835,,;Andrew W.K.,3688,2400799,;Bob Mould,75834,524371,;Sugarcult,840,5548611,;hellogoodbye,950,,;Cute Is What We Aim For,14464,159378970,;Tom Evans,1046154,,
bubblegummusic|The Osmonds,72430,250075,;The Archies,5378,,;The Cowsills,134466,409774,;1910 Fruitgum Company,76301,,;Ohio Express,94621,,;Sir Babygirl,48454472,1408789408,;Box Elders,398899,,
nowave|Sonic Youth,1302,36034,1980.1990.2000.2010;Arto Lindsay,4954,,1970.1980.1990.2000.2010.2020;James Chance,390833,,1970.1980.1990.2000.2010;Cristina,160865432,,1970.1980.1990.2000.2010.2020;Material,17245,,1970.1980.1990.2000.2010.2020;Robin Crutchfield,1101499,,1970.1980.1990.2000.2010.2020;Konk,1132785,,1980.1990.2000.2010.2020;Stick Men,398097,,1980.1990.2000.2010.2020;The Scissor Girls,96850,,1990.2000.2010.2020;Jeff and Jane Hudson,4424785,,1980.1990.2000.2010.2020
rapmetal|Insane Clown Posse,3804,266434,1980.1990.2000.2010.2020;Sonny Sandoval,4833737,,1990.2000.2010.2020;3rd Strike,453550,,1990.2000.2010.2020;Shuvel,395432,,1990.2000.2010.2020;Sutter Kain,1501204,,1990.2000.2010.2020
baroquepop|Tori Amos,283722791,163916,1970.1980.1990.2000.2010.2020;Nick Drake,2062,,1960.1970.1980.1990.2000.2010.2020;Barry Gibb,15500,81312551,1960.1970.1980.1990.2000.2010.2020;Procol Harum,2053,389213,1960.1970.1980.1990.2000.2010.2020;fun.,380832,138226712,2000.2010.2020;St. Vincent,14630,198271209,2000.2010.2020;Phil Ochs,65799,35636,1960.1970.1980.1990.2000.2010.2020;Gary Brooker,171036,,1960.1970.1980.1990.2000.2010.2020;Arthur Lee,83735,,1960.1970.1980.1990.2000;The Divine Comedy,1298,4421309,1980.1990.2000.2010.2020;Colin Blunstone,9860,,1960.1970.1980.1990.2000.2010.2020;The Left Banke,352365,19806816,1960.1970.1980.1990.2000.2010.2020;Margo Guryan,430871,,1960.1970.1980.1990.2000.2010.2020;Cloud Cult,1346,4681383,1990.2000.2010.2020;Evelyn Evelyn,344510,,2010.2020;Loch Lomond,275862,,2000.2010.2020;Michael,113700,,2010.2020;Kaitlyn Ni Donovan,2336271,,1990.2000.2010.2020;POLINA,70095,1467813261,2000.2010.2020;Jesse Jo Stark,11818859,,2000.2010.2020;Parenthetical Girls,16561,,2000.2010.2020;The Cake,453076,,1960.1970.1980.1990.2000.2010.2020;Some By Sea,1303363,,2000.2010.2020
dreampop|Mazzy Star,1306,532997,1980.1990.2000.2010.2020;Beach House,75055,,2000.2010.2020;Belly,14889,,1990.2000.2010.2020;LANY,5406755,867853783,2010.2020;Au Revoir Simone,4518,,2000.2010.2020;PHANTOGRAM,390000,313208491,2000.2010.2020;Wild Nothing,420514,344834600,2000.2010.2020;Vivian Girls,148442,,2000.2010.2020;Alexandra Savior,8671110,1005913385,2010.2020;Wisp,60989,1681331842,2020;Armor for Sleep,945,29404808,2000.2010.2020;Azure Ray,6364,,2000.2010.2020;Tennis,127257,,2010.2020;The Depreciation Guild,365789,,2000.2010.2020;Devics,4408,,1990.2000.2010.2020;Widowspeak,1034951,,2010.2020;Love Spirals Downwards,3735,,1990.2000.2010.2020;The Ocean Blue,264223,,1980.1990.2000.2010.2020;The Honey Trees,1043511,,2010.2020;Tamaryn,316026,,2000.2010.2020;Kraus,4610048,,2010.2020;Forget Cassettes,4062013,,2000.2010.2020;Bipolar Explorer,5431875,,2000.2010.2020;Pretty Bitter,143059242,1582259570,2020;Kim Boekbinder,582396,349414666,2000.2010.2020;BOBBY,78701,,2010.2020;Magic Wands,1707747,,2000.2010.2020;Orcas,1662573,,2010.2020;The Ropes,410835,,2000.2010.2020;Wonderful,712735,,1990.2000.2010.2020
skapunk|Fat Mike,5860602,,1980.1990.2000.2010.2020;El Bananero,71135632,,1990.2000.2010.2020;Choking Victim,3679,,1990.2000.2010.2020;The Dead 60s,2000,,2000.2010.2020;Kaleo Wassman,4725023,,1990.2000.2010.2020;Ryland Steen,9976932,,1990.2000.2010.2020;Suburban Legends,484366,,1990.2000.2010.2020;Have Nots,405965,,2000.2010.2020;Bret Bollinger,4776332,,1990.2000.2010.2020;Mealticket,1293831,,1990.2000.2010.2020;My Superhero,428557,,1990.2000.2010.2020;Rude Squad,5340675,,1990.2000.2010.2020;Tip the Van,393383,,2000.2010.2020
screamo|Escape the Fate,12882,145719026,2000.2010.2020;Alesana,12809,120993966,2000.2010.2020;Hawthorne Heights,949,92149634,2000.2010.2020;Saosin,12025,28673579,2000.2010.2020;Eyes Set To Kill,383459,271973862,2000.2010.2020;Scary Kids Scaring Kids,70050,,2000.2010.2020;A Static Lullaby,8841,,2000.2010.2020;Finch,701,1107341125,1990.2000.2010.2020;Saetia,13616,,1990.2000.2010.2020;A Skylit Drive,65581,,2000.2010.2020;Circle Takes the Square,9162,,2000.2010.2020;I Set My Friends On Fire,135241,,2000.2010.2020;City of Caterpillar,7434568,,2000.2010.2020;The Color Morale,282935,,2000.2010.2020;Pianos Become The Teeth,470306,,2000.2010.2020;The Icarus Line,99196,,1990.2000.2010.2020;Too Close To Touch,6714959,919356674,2010.2020;Dead Poetic,3058,,1990.2000.2010.2020;Reversal Of Man,11851169,,1990.2000.2010.2020;KINGDOM OF GIANTS,808338,416846306,2010.2020;On The Last Day,67908,,2000.2010.2020;Loma Prieta,816672,,2000.2010.2020;Infant Island,48981551,,2010.2020;Majority Rule,1355107,,1990.2000.2010.2020;A Thorn for Every Heart,8816,,2000.2010.2020;Swing Kids,777796,,1990.2000.2010.2020;Usurp Synapse,209161,,1990.2000.2010.2020;Hidden in Plain View,8600,,2000.2010.2020;Four Letter Lie,67259,,2000.2010.2020;The Color Of Violence,316002,,2000.2010.2020
acidrock|Jimi Hendrix,849,62852,1960.1970;Paul Kantner,79395,254315,1960.1970.1980.1990.2000.2010;13th Floor Elevators,100555,,1960;After All,146842,,1960
funkrock|Anthony Kiedis,4419421,,1980.1990.2000.2010.2020;Phish,2549,153159,1980.1990.2000;Fishbone,250,334337,1970.1980.1990.2000.2010.2020;311,2481,1504658,1980.1990.2000.2010.2020;D.H. Peligro,304380,,1980.1990.2000.2010.2020;Rare Earth,10377,103986,1970.1980.1990.2000.2010.2020;Wild Cherry,2729,617806,1970;Hot Action Cop,14459,,2000.2010.2020;Street Sweeper Social Club,415642,,2000.2010.2020;Ian Svenonius,4478031,,1980.1990.2000.2010.2020;100 Monkeys,429615,306744517,2000.2010;Dan Reed Network,198515,13120709,1980.1990.2000.2010.2020;Bang Tango,111999,111587347,1980.1990.2000.2010.2020;Cherry Poppin' Daddies,15140,,1980.1990.2000.2010.2020;Dan Reed,405696,,1980.1990.2000.2010.2020;Black Merda,301745,,1970.1980.1990.2000.2010.2020;St. Paul Peterson,745670,,1980.1990.2000.2010.2020;Mazarati,8066315,,1980.1990.2000.2010.2020;Mathien,411236,,2000.2010.2020;Sausage,11969,,1990.2000.2010.2020;8th Day,1016430,,2000.2010.2020;Lucy Brown,14969295,,1980.1990.2000.2010.2020;World Entertainment War,274728281,,1980.1990.2000.2010.2020;Electric Love Hogs,4344262,,1990.2000.2010.2020
mathrock|Steve Albini,1085969,,1980.1990.2000.2010.2020;Slint,4760,18280238,1980.1990;Polyphia,6241820,,2010.2020;American Football,988403,27560658,1990.2000.2010.2020;toe,96838,120959326,2000.2010.2020;Drive Like Jehu,1250287,,1990.2000.2010.2020;Minus the Bear,7154,,2000.2010.2020;Tricot,1693096,335136542,2010.2020;Hail The Sun,1045278,,2000.2010.2020;Chon,5523798,6967071,2000.2010.2020;JYOCHO,13157201,,2010.2020;Gay For Johnny Depp,310747,,2000.2010.2020;Autoclave,1021343,,1990.2000.2010.2020;We Versus The Shark,1284168,,2000.2010.2020;Frodus,152466,,1990.2000.2010.2020;Ghosts and Vodka,63781,,1990.2000.2010.2020;Oxes,55837,,1990.2000.2010.2020;Pool Kids,15332511,,2010.2020;Ahleuchatistas,582985,,2000.2010.2020;Ativin,65108,,1990.2000.2010.2020;The Cancer Conspiracy,160223,5612076,1990.2000.2010.2020;The Player Piano,1176184,,2000.2010.2020;Roadside Monument,240832,,1990.2000.2010.2020;Dads,1591977,,2010.2020;The Mantra Discord,130072792,,2020;Uchu Conbini,244715682,,2010.2020;Eternity Forever,11860329,,2010.2020
southernrock|Lynyrd Skynyrd,816,97262,1960.1970.1980.1990.2000.2010.2020;The Allman Brothers Band,6471,127835,1960.1970.1980.1990.2000.2010;Duane Allman,133105,,1960.1970;Zakk Wylde,246423,476269,1980.1990.2000.2010.2020;Tom Petty and the Heartbreakers,2110,,1970.1980.1990.2000.2010;Dickey Betts,77520,469818,1960.1970.1980.1990.2000.2010.2020;Johnny Van Zandt,266578,,1970.1980.1990.2000.2010.2020;Little Feat,65998,166601,1960.1970.1980.1990.2000.2010.2020;Artimus Pyle,417012,,1970.1980.1990.2000.2010.2020;Molly Hatchet,73502,544350,1970.1980.1990.2000.2010.2020;Gov't Mule,9319,,1990.2000.2010.2020;Nashville Pussy,5868,385962,1990.2000.2010.2020;Warren Haynes,59915,,1980.1990.2000.2010.2020;38 Special,110724,94156,1970.1980.1990.2000.2010.2020;Blackfoot,14314,776563,1960.1970.1980.1990.2000.2010.2020;The Marshall Tucker Band,7235,,1970.1980.1990.2000.2010.2020;Maylene and the Sons of Disaster,9399,,2000.2010.2020;Black Oak Arkansas,10305,,1960.1970.1980.1990.2000.2010.2020;Alabama Thunderpussy,5506,,1990.2000.2010.2020;Larkin Poe,389902,360929055,2010.2020;Damon Johnson,390466,,1980.1990.2000.2010.2020;Pride & Glory,13897,,1990.2000.2010.2020;Widespread Panic,76221,2226112,1980.1990.2000.2010.2020;North Mississippi Allstars,399156,5116593,1990.2000.2010.2020;Mudcrutch,69758,,1970.1980.1990.2000.2010.2020;Ozark Mountain Daredevils,111686,108366,1970.1980.1990.2000.2010.2020;Jackyl,14641,,1990.2000.2010.2020;Wet Willie,317244,130844,1970.1980.1990.2000.2010.2020;Classics IV,16645,529355,1960.1970.1980.1990.2000.2010.2020;Oteil Burbridge,5313722,,1980.1990.2000.2010.2020
acidhouse|Romanthony,135217,7007178,1990.2000.2010;Phuture,15115,,1980.1990.2000.2010.2020;DJ Pierre,66208,,1980.1990.2000.2010.2020;Bad Boy Bill,7611,,1980.1990.2000.2010.2020
alternativehiphop|Beastie Boys,194746,1971863,1980.1990.2000.2010;Macklemore,152291,283347662,2000.2010.2020;MAC MILLER,632926,419944559,2000.2010;Flavor Flav,188258,,1980.1990.2000.2010.2020;Lupe Fiasco,5047,2851441,2000.2010.2020;A Tribe Called Quest,1862,1587965,1980.1990.2000.2010;Fort Minor,72,,2000;Talib Kweli,5090,69378,1990.2000.2010.2020;Pusha T,1371731,682277,1990.2000.2010.2020;cupcakKe,9056910,1048655899,2010.2020;De La Soul,1312,3496517,1980.1990.2000.2010.2020;Travie McCoy,390479,357963571,1990.2000.2010.2020;Masta Killa,15340,877178,1990.2000.2010.2020;J Dilla,4064,1453916030,1990.2000;Odd Future,984385,468152555,2000.2010.2020;U-God,13057,31967835,1990.2000.2010.2020;BROCKHAMPTON,7406332,960102996,2010.2020;Digital Underground,10139,,1980.1990.2000;Angel Haze,4026002,538165031,2010.2020;Jurassic 5,2952,107156,1990.2000.2010.2020;Mike D,389210251,1646443127,1980.1990.2000.2010.2020;Jungle Brothers,10184,199887,1980.1990.2000.2010.2020;Brother Ali,11716,21890079,1990.2000.2010.2020;Madvillain,3228,,2000.2010.2020;Del the Funky Homosapien,100039,,1980.1990.2000.2010.2020;Isaiah Rashad,5515551,605391263,2000.2010.2020;Aminé,10792606,1097595072,2010.2020;Sage Francis,1995,5520187,1990.2000.2010.2020;Atmosphere,4655,,1980.1990.2000.2010.2020;GoldLink,6043158,894731178,2010.2020
contemporaryfolkmu|2nd South Carolina String Band,4691605,,;Daniel Tashian,1956501,,;Gentle Soul,50262712,,
hardbop|Thelonious Monk,5136,45058,;Dexter Gordon,133534,,;Cannonball Adderley,5622,120183,;Wes Montgomery,75104,,;Ray Brown,75656,121207,;Horace Silver,3963,27820,;Benny Golson,16831,58317,;Eric Dolphy,10603,,;Clark Terry,56926,,;J.J. Johnson,73517,,;John Lewis,64422,,;Roy Haynes,79367,,;Milt Jackson,57555,50103,;Wynton Kelly,76022,,;Roland Kirk,56924,723069,;Hank Mobley,5129,,;Percy Heath,435315,,;Oliver Nelson,5117,,;Nat Adderley,66051,,;Kenny Drew,75571,,;Connie Kay,4249642,,;Sonny Clark,215708,,;Kenny Barron,74096,51443,;Andrew Hill,5137,,;Billy Hart,893567,,;Dorothy Ashby,7966,2778672,;Jaki Byard,70906,,;Ted Curson,74658,,;Duke Pearson,66073,,;Buster Williams,378062,,
horrorpunk|The Misfits,67275,116250,1970.1980.1990.2000.2010.2020;Murderdolls,3219,,2000.2010.2020;Wednesday 13,12832,56158737,1990.2000.2010.2020;T.S.O.L.,113499,7233514,1970.1980.1990.2000.2010.2020;Jerry Only,4552914,,1970.1980.1990.2000.2010.2020;Schoolyard Heroes,72256,,1990.2000.2010.2020;Doyle,58639,,2010.2020;Suicide City,1084152,,2000.2010.2020;The Independents,210125,,1990.2000.2010.2020;Nightmare Sonata,6217296,,2000.2010.2020
teenpop|Backstreet Boys,330,217039,;*NSYNC,520,,;78violet,1477099,33989931,;Stacie Orrico,3934,,;MKTO,4214491,582221677,;Eden'S Crush,6628654,,;Jump5,214793,656537,;B3,71189,,;DEVO 2.0,4402394,,;2gether,16813,,;ZOEgirl,15524,,;JJ DOOM,1649464,,;Slumber Party Girls,347672,,;Daphne & Celeste,7186,,;The Rubyz,72426,,
technicaldeathmeta|Nile,6461,65885099,1990.2000.2010.2020;Cryptopsy,10290,41977108,1990.2000.2010.2020;Atheist,14474,,1980.1990.2000.2010.2020;The Faceless,67788,218291847,2000.2010.2020;Gorguts,64114,109309091,1980.1990.2000.2010.2020;Sean Reinert,5427590,,1980.1990.2000.2010.2020;Archspire,416348,,2000.2010.2020;Divine Heresy,16997,,2000.2010.2020;Rings Of Saturn,587155,,2000.2010.2020;Brain Drill,131902,,2000.2010;Fallujah,398334,,2000.2010.2020;Rivers Of Nihil,806174,,2000.2010.2020;Capharnaum,4245398,,1990.2000.2010.2020;Abiotic,559224,,2010.2020;Oppressor,127760,,1990.2000.2010.2020;Pyrrhon,1247588,290348186,2000.2010.2020;Tim Roth,4451442,,1990.2000.2010.2020;Nader Sadek,1347348,,2010.2020;Conquering Dystopia,6398530,,2010.2020;Foreign Objects,15358,,1990.2000.2010.2020;With Passion,2987411,,2000.2010.2020;Fleshwrought,647313,,2000.2010.2020;Crown Magnetar,13855831,,2010.2020;Those Who Lie Beneath,297113,,2000.2010
deltablues|Robert Johnson,3120,1222685588,;Son House,9524,,;Charley Patton,9287,,;Mississippi John Hurt,54188,,;Skip James,8424,,;Bukka White,57520,,;Fred McDowell,93203,2245844,;Big Joe Williams,5429,,;Willie Brown,88540,,;Lucille Bogan,57095,,;Robert Belfour,194292,,;Willie Love,4235998,,;Dege Legg,5000367,,;Cedell Davis,207318,,;Henry Sims,1593227,,;Erin Harpe & The Delta Swingers,7034329,,;Robert Lowery,108011,,
dronemetal|Boris,11507431,,1990.2000.2010.2020;Earth,64705,3251807,1990.2000.2010.2020;Dylan Carlson,10965560,,1990.2000.2010.2020;Khanate,8419,110735563,2000.2010.2020;Khlyst,1418006,,2000.2010.2020;Monarch!,412325,,2000.2010.2020;Locrian,485957,,2000.2010.2020;James Plotkin,817556,,1990.2000.2010.2020;House of Low Culture,208115,,2000.2010.2020
indiefolk|Eddie Vedder,17030,267320,1990.2000.2010.2020;Birdy,107666,416879038,2000.2010.2020;Elliott Smith,1023,2893902,1990.2000;Phoebe Bridgers,1058631,697833299,2010.2020;Neutral Milk Hotel,2189,5611466,1990;Bon Iver,78668,273428126,2000.2010.2020;Passenger,16398,396255033,2000.2010.2020;Bright Eyes,947,6547614,1990.2000.2010.2020;Laura Marling,211392,267087057,2000.2010.2020;Julien Baker,8741264,1033453223,2010.2020;Maggie Rogers,5617341,536790978,2010.2020;Lucy Dacus,9325272,1060812309,2010.2020;Conor Oberst,110791,,1990.2000.2010.2020;Calexico,1596,14351970,1990.2000.2010.2020;Marcus Mumford,4407918,,2000.2010.2020;Lord Huron,887565,393068687,2010.2020;Gnash,8589576,299209053,2010.2020;Dead Man's Bones,437882,330020197,2000.2010.2020;M. Ward,214765,1209107,1990.2000.2010.2020;Anais Mitchell,384146,,2000.2010.2020;The Mountain Goats,6116,4978336,1990.2000.2010.2020;The Pierces,67689,878496,2000.2010.2020;Jade Bird,11244366,1167712148,2010.2020;Lizzy McAlpine,14157839,1350245112,2010.2020;Fink,8094,,1990.2000.2010.2020;Lucy Rose,412099,451448445,2000.2010.2020;Mount Eerie,61583,14836623,1990.2000.2010.2020;Frightened Rabbit,261058,262745862,2000.2010.2020;Gigi Perez,95858302,1553802745,2010.2020;Alexi Murdoch,6467,6337831,2000.2010.2020
surfmusic|The Beach Boys,2179,562555,;Dick Dale,16895,,;Duane Eddy,9047,216289,;The Ventures,14156,,;David Lee Marks,10036610,,;The Surfaris,11039,,;The Chantays,272409,,;Swmrs,8788522,1034506545,;The Tornadoes,6986,,;The Lively Ones,1428,,;Ronny & The Daytonas,1400495,,;The Challengers,66274,,;The Belairs,1297398,,;Vundabar,5682721,,;The Sentinals,266870,,;Merrell Fankhauser,310100,,;The Original Surfaris,4345319,,;The Ziggens,97693,,;Novacaine,5521518,,;Surf Punks,77976,,;The Blue Hawaiians,248130,,;The Reigning Monarchs,5123883,,;The Sandals,202268,,;Satan's Pilgrims,109000,,;L.A. Exes,117688832,,
darkambient|Matthew Schultz,5839391,,1980.1990.2000.2010.2020;Faith Coloccia,14877675,,2000.2010.2020;Schloss Tegal,178437,,1980.1990.2000.2010.2020;Life Toward Twilight,5222614,,1990.2000.2010.2020;Apocryphos,7330026,955548080,2010.2020
protopunk|Patti Smith,3307,13762,1970.1980.1990.2000.2010.2020;Iggy And The Stooges,244311,3855407,1960.1970.1980.1990.2000.2010.2020;Roxy Music,1157,650587,1970.1980.1990.2000.2010;Television,8213,14596532,1970.1980.1990.2000.2010.2020;Tom Verlaine,66392,,1960.1970.1980.1990.2000.2010.2020;Jonathan Richman,11026,161374,1970.1980.1990.2000.2010.2020;The Shaggs,2347,240233,1960.1970;The Modern Lovers,7527,,1970.1980.1990.2000.2010.2020;Arthur Lee,83735,,1960.1970.1980.1990.2000;Jerry Harrison,64517,,1970.1980.1990.2000.2010.2020;James Williamson,894000,,1960.1970.1980.1990.2000.2010.2020;Death,57032252,,1970.1980.1990.2000.2010.2020;Willie Alexander,83711,,1960.1970.1980.1990.2000.2010.2020;Gary Burger,1269407,,1960.1970.1980.1990.2000.2010.2020;The New Order,171567,,1970;Crushed Butler,1220232,,1960.1970.1980.1990.2000.2010.2020;Figures of Light,251679,,1970.1980.1990.2000.2010.2020;The Gizmos,1333177,,1970.1980.1990.2000.2010.2020;The Nervebreakers,159053102,,1970.1980.1990.2000.2010.2020
crunk|Jeffree Star,156042,217512513,2000.2010.2020;GloRilla,59691632,1441017729,2010.2020;Rasheeda,7183,100714,1990.2000.2010.2020;Hurricane Chris,15047,,2000.2010.2020;YoungBloodZ,7970,291418,1990.2000.2010.2020;Gangsta Blac,1332019,,1990.2000.2010.2020;Lord T & Eloise,1280283,,2000.2010.2020;K Carbon,68788002,,2010.2020
eastcoasthiphop|The Notorious B.I.G.,2519,5499810,1990;Public Enemy,3233,36954,1980.1990.2000.2010.2020;Wu-Tang Clan,273,200986,1990.2000.2010.2020;MAC MILLER,632926,419944559,2000.2010;Ice Spice,102426952,1552372505,2020;Run-DMC,79236,15973,1980.1990.2000;G-Unit,2544,,1990.2000.2010.2020;A Tribe Called Quest,1862,1587965,1980.1990.2000.2010;Mobb Deep,2513,30828476,1990.2000.2010;Ol' Dirty Bastard,2512,365877,1990.2000.2010.2020;Lloyd Banks,737,5499815,1990.2000.2010.2020;Big L,8839,855039,1990;Ghostface Killah,2528,462455,1990.2000.2010.2020;French Montana,367387,475816358,2000.2010.2020;Gang Starr,3807,112111,1980.1990.2000;Talib Kweli,5090,69378,1990.2000.2010.2020;Fabolous,74,204891,1990.2000.2010.2020;Immortal Technique,3525,,2000.2010.2020;Desiigner,9551192,,2010.2020;De La Soul,1312,3496517,1980.1990.2000.2010.2020;Tony Yayo,2533,,1990.2000.2010.2020;Masta Killa,15340,877178,1990.2000.2010.2020;Onyx,4157,,1980.1990.2000.2010.2020;Mase,5814,1413499,1990.2000.2010.2020;Dj Premier,290503,1209631,1980.1990.2000.2010.2020;Jadakiss,4512,109572,1990.2000.2010.2020;U-God,13057,31967835,1990.2000.2010.2020;Remy Ma,155312,74925230,2000.2010.2020;Prodigy,12000,,1990.2000.2010;Clipse,6840,627567,1990.2000.2010
mashup|3LAU,4886703,519374658,2010.2020;Steve Porter,271403,,1990.2000.2010.2020
chicagoblues|Freddie King,8569,,;Koko Taylor,8992,34085,;Hubert Sumlin,74189,,;Lurrie Bell,107650,,;Sam Lay,1268284,,;Eddie C. Campbell,667684,,;A.C. Reed,1177720,,;Jazz Gillum,5427,,;Mighty Joe Young,74178,,;Luther Tucker,86786,,;Linsey Alexander,396513,,;Nick Moss,390775,,;Ronnie Baker Brooks,398064,,;Nora Jean Bruso,4480861,,;Little Mack Simmons,74197,,;Otis 'Big Smokey' Smothers,307538201,,;Buster Benton,74176,,;Detroit Junior,1177723,,;Aron Burton,127421,,;Bonnie Lee,1276684,,;Chico Banks,134313772,,;Hip Linkchain,1279152,,;Mike Ledbetter,12093986,406318561,;Barrelhouse Chuck,4801352,,;Chicago Bob Nelson,1332785,,;Freddie Roulette,161471,,;Gerry Hundt,1161166,,;Little Arthur Duncan,1268286,,;Little Smokey Smothers,853242,,;Marty Sammon,795228,,
crossoverthrash|Suicidal Tendencies,1776,484609,1980.1990.2000.2010.2020;Agnostic Front,3272,,1980.1990.2000.2010.2020;GWAR,13096,,1980.1990.2000.2010.2020;Municipal Waste,131940,81322810,2000.2010.2020;D.R.I.,94969,15151171,1980.1990.2000.2010.2020;Cro-Mags,8917,4110585,1980.1990.2000.2010.2020;Austrian Death Machine,428462,,2000.2010.2020;Power Trip,805252,58120250,2000.2010.2020;Gang Green,65999,,1980.1990.2000.2010.2020;Harley Flanagan,2369151,,1980.1990.2000.2010.2020;Iron Reagan,4524600,615483523,2010.2020;The Accüsed,65417,,1980.1990.2000.2010.2020;Dead Cross,12323258,,2010.2020;Leeway,248588,,1980.1990.2000.2010.2020;Sheer Terror,131859,,1980.1990.2000.2010.2020;Angkor Wat,1443780,,1980.1990.2000.2010.2020;Shaun Ross,8489140,,1980.1990.2000.2010.2020;Spike Cassidy,4981985,,1980.1990.2000.2010.2020;Ludichrist,5902309,,1980.1990.2000.2010.2020;Zombie Apocalypse,1340640,,1990.2000.2010.2020;Kurt Brecht,4677804,,1980.1990.2000.2010.2020;The Crucified,215717,,1980.1990.2000.2010.2020;The Icemen,4469538,,1980.1990.2000.2010.2020;Death Ray Vision,4573684,,2010.2020;Spazztic Blurr,2962821,45123003,1980.1990.2000.2010.2020;Genetic Error,5800822,428651921,1980.1990.2000.2010.2020;Forced Order,5888098,882976544,2010;The Mongoloids,390722,74379028,2000.2010;Combust,14140965,,2010.2020;SECTION H8,59698962,1569347762,2010.2020
gfunk|The Notorious B.I.G.,2519,5499810,1990;Outlawz,11767,,1990.2000.2010.2020;The D.O.C.,9782,,1980.1990.2000.2010.2020;Westside Connection,9139,,1990.2000;213,783,,1990.2000.2010;Daz Dillinger,11708,,1990.2000.2010.2020;Tha Dogg Pound,13385,3451086,1990.2000.2010.2020;Thug Life,10138,,1990;DJ Quik,6658,184839847,1980.1990.2000.2010.2020;Compton's Most Wanted,11517,277622845,1980.1990.2000.2010.2020;Soopafly,13041,,1990.2000.2010.2020;Keak da Sneak,13534,7176431,1990.2000.2010.2020;South Central Cartel,15557,,1990.2000.2010.2020;C-Murder,243067,,1980.1990.2000.2010.2020;Spice 1,13685,1619591,1980.1990.2000.2010.2020;MC Breed,94763,,1980.1990.2000.2010.2020;Ant Banks,342916,,1980.1990.2000.2010.2020;Celly Cel,461576,,2010.2020;Kam,147032,,1980.1990.2000.2010.2020;Ganksta Nip,4042620,,1980.1990.2000.2010.2020;Butch Cassidy,272259,,1990.2000.2010.2020;X-Raided,376461,,1990.2000.2010.2020;3X Krazy,1226524,,1990.2000.2010.2020;Bone Brothers,4585788,,2000.2010.2020;Sicx,1330434,,1980.1990.2000.2010.2020
countryblues|Robert Johnson,3120,1222685588,;Charley Patton,9287,,;Mississippi John Hurt,54188,,;Skip James,8424,,;Lightnin' Hopkins,9521,179321,;Blind Boy Fuller,81789,,;Bukka White,57520,,;Willie Brown,88540,,;Rory Block,326394,2475208,;Bo Carter,81793,,;Billy Lee Riley,90860,,;Robert Wilkins,88357,,;Hammie Nixon,168622,,;Howard Armstrong,1256241,,;Jaybird Coleman,352774,,;Little Buddy Doyle,83645,,;Son Bonds,1319677,,;Alec Seward,154314,,;Sidney Maiden,74645,,;Backwards Sam Firk,12456746,,
hardcorehiphop|The Notorious B.I.G.,2519,5499810,1990;N.W.A,1004,569363,1980.1990.2000;Public Enemy,3233,36954,1980.1990.2000.2010.2020;Wu-Tang Clan,273,200986,1990.2000.2010.2020;D12,417645,,1990.2000.2010;Run-DMC,79236,15973,1980.1990.2000;Mobb Deep,2513,30828476,1990.2000.2010;Ol' Dirty Bastard,2512,365877,1990.2000.2010.2020;Lloyd Banks,737,5499815,1990.2000.2010.2020;French Montana,367387,475816358,2000.2010.2020;Big L,8839,855039,1990;Ghostface Killah,2528,462455,1990.2000.2010.2020;Schoolboy Q,1057597,333097675,2000.2010.2020;Immortal Technique,3525,,2000.2010.2020;Desiigner,9551192,,2010.2020;Tony Yayo,2533,,1990.2000.2010.2020;Masta Killa,15340,877178,1990.2000.2010.2020;Royce da 5'9",3802,77878647,1990.2000.2010.2020;House of Pain,2542,5166342,1990.2000.2010.2020;Onyx,4157,,1980.1990.2000.2010.2020;Dj Premier,290503,1209631,1980.1990.2000.2010.2020;Twista,298,745519,1990.2000.2010.2020;Jadakiss,4512,109572,1990.2000.2010.2020;U-God,13057,31967835,1990.2000.2010.2020;Outlawz,11767,,1990.2000.2010.2020;Jelly Roll,613934,,2000.2010.2020;The D.O.C.,9782,,1980.1990.2000.2010.2020;Westside Connection,9139,,1990.2000;Prodigy,12000,,1990.2000.2010;Clipse,6840,627567,1990.2000.2010
janglepop|R.E.M.,129,311145,1980.1990.2000.2010;Morrissey,1305,383968,1970.1980.1990.2000.2010.2020;The Smiths,1297,829538,1980;Johnny Marr,573304,,1970.1980.1990.2000.2010.2020;The Rembrandts,1338,158524,1980.1990.2000.2010.2020;Belly,14889,,1990.2000.2010.2020;The Dream Syndicate,64171,44940400,1980.1990.2000.2010.2020;Girls,280302,,2000.2010.2020;Camper Van Beethoven,242846,4213621,1980.1990.2000.2010.2020;Vundabar,5682721,,2010.2020;The Tubs,2201511,,2010.2020;Chris Stamey,1279457,4034250,1970.1980.1990.2000.2010.2020;Hurrah!,874371,,1990.2000.2010.2020;Salem 66,104151102,,1980
jazzrap|Plush Sanches,14997901,1396564096,2010.2020
mathcore|The Dillinger Escape Plan,1784,2987400,1990.2000.2010.2020;Iwrestledabearonce,285870,,2000.2010.2020;Oceans Ate Alaska,402540,,2010.2020;Botch,9419,,1990.2000.2010.2020;Blood Has Been Shed,8256,,1990.2000.2010.2020;Greg Puciato,4708167,,2000.2010.2020;The Number Twelve Looks Like You,64807,,2000.2010.2020;Car Bomb,1255817,,2000.2010.2020;Deadguy,12994,,1990.2000.2010.2020;The Tony Danza Tapdance Extravaganza,493282,,2000.2010.2020;Heavy Heavy Low Low,16790,,2000.2010.2020;Brian Cook,1584962,,1990.2000.2010.2020;Swing Kids,777796,,1990.2000.2010.2020;Drowningman,16288,,1990.2000.2010.2020;Into the Moat,16167,,2000.2010.2020;Lye By Mistake,131904,,2000.2010.2020;Narrows,389779,,2000.2010.2020;Wrench In The Works,454652,284001059,1990.2000.2010.2020;Matthew Putman,4642245,,1990.2000.2010.2020;Eso Charis,243618,,1990.2000.2010.2020;Exotic Animal Petting Zoo,561980,,2000.2010.2020;Keelhaul,3681,,1990.2000.2010.2020;The Crinn,160303,,2000.2010.2020;The Handshake Murders,1269327,,2000.2010.2020;Thoughts Of Ionesco,1078091,,1990.2000.2010.2020
smoothjazz|Kenny G,523,17026,1980.1990.2000.2010.2020;Marcus Miller,3705,23450,1980.1990.2000.2010.2020;Chuck Mangione,110730,,1980.1990.2000.2010.2020;Harvey Mason,71167,,1980.1990.2000.2010.2020;Spyro Gyra,14567,75445,1980.1990.2000.2010.2020;Chuck Loeb,7565,875074,2010.2020;Jay Beckenstein,1399459,,1980.1990.2000.2010.2020;Euge Groove,7562,152289,2000.2010.2020;Boney James,14744,148602,1980.1990.2000.2010.2020;Gregg Karukas,143176,,1980.1990.2000.2010.2020;Ray Brown Jr.,1102296,,1980.1990.2000.2010.2020;Ken Navarro,7556,,1980.1990.2000.2010.2020;Sheldon Reynolds,4344911,,1980.1990.2000.2010.2020;Hiroshima,7558,,1980.1990.2000.2010.2020;Cindy Bradley,295312,,2000.2010.2020;Vincent Ingala,5188834,,2010.2020;Brian Simpson,394684,,1990.2000.2010.2020;Blake Aaron,4016340,,1980.1990.2000.2010.2020;Joyce Cooling,152167,409594,1980.1990.2000.2010.2020;Pamela Williams,100421,,1990.2000.2010.2020;Gregory Holland,5709240,1476862456,1980.1990.2000.2010.2020;Tim Bowman,194135,,1990.2000.2010.2020
turntablism|DJ QBert,1989,,1990.2000.2010.2020;Mike Relm,563017,,1990.2000.2010.2020
avantgardejazz|Chick Corea,8568,117338,;John Zorn,2338,995599,;Charlie Haden,15424,,;Eric Dolphy,10603,,;Gary Peacock,14709,,;Andrew Hill,5137,,;Ted Curson,74658,,;Andrew Cyrille,441801,,;Leroy Jenkins,109217,,;Burton Greene,109142,,;Ethan Iverson,555017,,;Arthur Doyle,1165088,,;Jayne Cortez,152082,,;Jim Black,402322,,;Joe Maneri,79715,,;Tom Rainey,4433861,,;The Jazz Composer's Orchestra,81130,,;Tim Dahl,3404351,,;Abbey Rader,5362808,,;Michael Janisch,5106544,,;Dennis González,991353,,;Dary John Mizelle,3402841,,;Liberation Music Orchestra,11188176,,;Lance Carter,5153722,,;Myles Boisen,1140485,,;Jim French,86105832,,
dancepunk|Yeah Yeah Yeahs,964,1265171,2000.2010.2020;!!!,2824,213181158,1990.2000.2010.2020;Liars,3174,,2000.2010.2020;James Murphy,327876,,1980.1990.2000.2010.2020;James Chance,390833,,1970.1980.1990.2000.2010;Radio 4,1304,5641617,1990.2000.2010.2020;The Summer Obsession,13870,,2000.2010.2020;Crush Fund,190052797,,2020
countrypop|Maren Morris,393541,262260873,2000.2010.2020;Martina McBride,3242,215278,1980.1990.2000.2010.2020;Morgan Wallen,7188840,829142092,2010.2020;Kelsea Ballerini,6004814,382270241,2010.2020;Rascal Flatts,315,,1990.2000.2010.2020;Vince Gill,12904,27175,1970.1980.1990.2000.2010.2020;Cassadee Pope,2471031,292026236,2000.2010.2020;Ella Langley,14867123,,2010.2020;Hunter Hayes,802470,,1990.2000.2010.2020;Hillary Scott,460998,,2000.2010.2020;Gabby Barrett,4554677,623856508,2010.2020;Dasha,427388,1462663731,2010.2020;Linda Davis,186491,,1980.1990.2000.2010.2020;Jordan Davis,1140313,1240921740,2010.2020;Janie Fricke,70977,,1970.1980.1990.2000.2010.2020;Maddie & Tae,6047468,895526551,2010.2020;Billy Dean,8957,,1980.1990.2000.2010.2020;Old Dominion,2018491,495761008,2000.2010.2020;Aaron Kelly,1673122,,2000.2010.2020;Ashley Cooke,5575534,,2020;Aubrie Sellers,8980008,,2010.2020;Stephanie Quayle,4315430,,1990.2000.2010.2020;RMR,11189750,,2010.2020;LOCASH,7641820,,2000.2010.2020;Renee Blair,15222945,,2000.2010.2020;Grace Tyler,8984230,1045093225,2010.2020
drill|Lil Loaded,11163952,1475172586,2010.2020;Spotemgottem,58922902,1450569463,2010.2020;Young Chop,1378319,,2010.2020;CJ,113625,1040760101,2010.2020;Big Scarr,85031292,1497604506,2010.2020;Sasha Go Hard,5248979,652364454,2010.2020;22Gz,12539116,1242916000,2010.2020;Katie Got Bandz,3931171,,2010.2020;Sheff G,12778971,1256680782,2010.2020;Yungeen Ace,14132953,,2010.2020;Casanova,70013572,,2010.2020;Ron SUNO,69205932,,2010.2020;Bandmanrill,85955692,,2020;Sha Ek,97547272,,2010.2020;ScarLip,75358842,,2010.2020;B-Lovee,91819492,,2010.2020;SleazyWorld Go,88987002,,2010.2020;Rah Swish,15243739,,2010.2020;YOVNGCHIMI,126465352,1558257759,2020;Yeruza,89290502,,2010.2020;Young Pappy,1255675,,2010.2020;Cdot Honcho,9394418,,2010.2020;Hades66,111372302,1537462379,2020;Slim Jesus,8890118,1039723513,2010.2020;PGF Nuk,86339612,,2010.2020;BBG Steppaa,121057112,,2020;tata,562503,,2020;Jay Hound,72848662,,2020;Dudeylo,177207467,,2020;Lil Speedy,61341832,,2020
deathrock|Rozz Williams,1306929,,1970.1980.1990.2000.2010.2020;Christian Death,15536,6550137,1970.1980.1990.2000.2010.2020;Cinema Strange,4209469,,1990.2000.2010.2020;Eva O,254547,,1980.1990.2000.2010.2020;Rikk Agnew,131917,,1970.1980.1990.2000.2010.2020;SHADOW PROJECT,328962,,1980.1990.2000.2010.2020;Tragic Black,150560,,2000.2010.2020;Burning Image,1255590,,1980.1990.2000.2010.2020;Kommunity FK,194691,,1970.1980.1990.2000.2010.2020;Super Heroines,98498,,1980.1990.2000.2010.2020
horrorcore|D12,417645,,1990.2000.2010;Big L,8839,855039,1990;Insane Clown Posse,3804,266434,1990.2000.2010.2020;Odd Future,984385,468152555,2000.2010.2020;Vinnie Paz,380285,,1990.2000.2010.2020;Army of the Pharaohs,5093,,1990.2000.2010.2020;Cage,11587,,1990.2000.2010.2020;Esham,469065,,1990.2000.2010.2020;Gravediggaz,3843,,1990.2000.2010.2020;R.A. The Rugged Man,233,,1990.2000.2010.2020;Soulja Slim,12299,,1990.2000.2010.2020;Anybody Killa,1575820,,1990.2000.2010.2020;Spice 1,13685,1619591,1990.2000.2010.2020;Kuniva,541193,,1990.2000.2010.2020;Dizzy Wright,1687726,,2000.2010.2020;Blaze Ya Dead Homie,377355,,1990.2000.2010.2020;Big Lurch,1267477,,1990.2000.2010.2020;Ganksta Nip,4042620,,1990.2000.2010.2020;Jarren Benton,519941,414412140,2000.2010.2020;Flatlinerz,4854977,,1990.2000.2010.2020;Stitches,1155157,74582349,2010.2020;X-Raided,376461,,1990.2000.2010.2020;SwizZz,2454081,,2000.2010.2020;Insane Poetry,655237,,1990.2000.2010.2020;2 Sins,1153326,,1990.2000.2010.2020;Evil Pimp,1167818,,1990.2000.2010.2020;The Dayton Family,667634,,1990.2000.2010.2020;Myzery,384639,,1990.2000.2010.2020;Sutter Kain,1501204,,1990.2000.2010.2020;Sicx,1330434,,1990.2000.2010.2020
psychobilly|The Reverend Horton Heat,1376747,,1980.1990.2000.2010.2020;Demented Are Go,161621,161939202,1980.1990.2000.2010.2020;Ghoultown,469394,,1990.2000.2010.2020;7 Shot Screamers,1277726,,1990.2000.2010.2020;The Phenomenauts,8598,,2000.2010.2020;Nick Falcon,174834197,,2000.2010.2020;The Sharks,259184,,1980.1990.2000.2010.2020;Serpenteens,1074522,,1990.2000.2010.2020;The Limit Club,400565,,2000.2010.2020;Viva Hate,816528,,2000.2010.2020
skatepunk|Sum 41,459,249591,1990.2000.2010.2020;The Offspring,882,2820865,1980.1990.2000.2010.2020;Pennywise,2238,,1980.1990.2000.2010.2020;Fat Mike,5860602,,1980.1990.2000.2010.2020;Strung Out,3567,,1990.2000.2010.2020;Rikk Agnew,131917,,1980.1990.2000.2010.2020;Autopilot Off,9446,,2010.2020;The Bombpops,1150916,,2000.2010.2020;Such Gold,399417,,2000.2010.2020;No Pressure,4746319,284483071,2020;The Faction,1271125,,1980.1990.2000.2010.2020;Stalag 13,81539,,1980.1990.2000.2010.2020;Stoke Signals,277072771,,2020
heartlandrock|The Traveling Wilburys,449941,,1980.1990;Tom Petty and the Heartbreakers,2110,,1970.1980.1990.2000.2010;The Gaslight Anthem,61463,206699235,2000.2010.2020;Michael Stanley,415977,,1970.1980.1990.2000.2010.2020;Iron City Houserockers,4553692,,1970.1980.1990.2000.2010.2020;Rip Gerber,292383831,1782802251,1980.1990.2000.2010.2020
instrumentalrock|Dick Dale,16895,,;Eric Johnson,12995,,;Duane Eddy,9047,216289,;The Ventures,14156,,;Mahavishnu,5899305,462020,;Khruangbin,5328540,478520598,;Reb Beach,246429,,;Andy Timmons,13551,,;Polyphia,6241820,,;Jennifer Batten,526095,1190679,;Shawn Lane,1093249,,;Greg Howe,8570,,;Neil Zaza,524945,,;Yawning Man,417746,,;Caspian,277616,,;Tim Reynolds,16842,,;Johnny A.,386719,,;Bryan Beller,99435,,;Earthless,96530,,;Los Straitjackets,420591,,;Angel Vivaldi,469119,276223670,;The Belairs,1297398,,;Grails,6504,,;Sleeping People,98193,,;Thanatopsis,5303349,,;Mike Campese,1145475,,;Sylvia Juncosa,864226,,;Bobby Keyes,4418872,,;Lateduster,6391172,,;OHMphrey,1261957,,
melodichardcore|The Offspring,882,2820865,1980.1990.2000.2010.2020;Bad Religion,936,150160,1980.1990.2000.2010.2020;Rise Against,3566,16252655,1990.2000.2010.2020;Pennywise,2238,,1980.1990.2000.2010.2020;Greg Graffin,254258,27971875,1980.1990.2000.2010.2020;Fat Mike,5860602,,1980.1990.2000.2010.2020;Thrice,316,1663706,1990.2000.2010.2020;Brian Baker,4572235,,1980.1990.2000.2010.2020;Ignite,10919,19303538,1990.2000.2010.2020;Title Fight,389540,262589827,2000.2010.2020;Dag Nasty,64202,,1980.1990.2000.2010.2020;Shelter,81341,,1990.2000.2010.2020;Strung Out,3567,,1990.2000.2010.2020;Strike Anywhere,8603,,1990.2000.2010.2020;Lifetime,7335,,1990.2000.2010.2020;Modern Life Is War,1332535,,2010.2020;Bane,8931,,2010.2020;Autopilot Off,9446,,2010.2020;Avail,14271,,1980.1990.2000.2010.2020;Flatfoot 56,7322,160992594,2000.2010.2020;The Swellers,81476,,2000.2010.2020;The Movielife,9188,,1990.2000.2010.2020;As Friends Rust,131882,15366862,1990.2000.2010.2020;Crime in Stereo,81454,,2000.2010.2020;BBS Paranoicos,348552,195608975,1990.2000.2010.2020;Chris Wollard,471592,,1990.2000.2010.2020;The Killing Tree,64790,,1990.2000.2010.2020;Close to Home,408104,,2000.2010.2020;Such Gold,399417,,2000.2010.2020;Crown of Thornz,1578043,,1990.2000.2010.2020
oldschoolhiphop|N.W.A,1004,569363,1980.1990.2000;The Sugarhill Gang,299,,1970.1980.1990.2000.2010.2020;Boogie Down Productions,8618,2088978,1980.1990;Whodini,71935,2626930,1980.1990.2000.2010.2020;T La Rock,167508,,1980.1990.2000.2010.2020;The Cold Crush Brothers,94730,,1970.1980.1990.2000.2010.2020;The Sequence,261795,,1970.1980.1990.2000.2010.2020;Trouble Funk,261802,,1970.1980.1990.2000.2010.2020;West Street Mob,261801,24178752,1980.1990.2000.2010.2020;Divine Sounds,205320,,1980.1990.2000.2010.2020
nintendocore|HORSE the band,5515,,2000.2010.2020;The Advantage,644883,,2000.2010.2020
chillwave|Neon Indian,305453,334782437,2000.2010.2020;ooooo,1005407,,2000.2010.2020;Mr Twin Sister,5895053,813866439,2000.2010.2020;Memory Tapes,308870,,2000.2010.2020;NoMBe,5549496,,2010.2020;Ark Patrol,5638804,,2010.2020
emorap|Lil Skies,12835615,,2010.2020;$uicideboy$,10159994,1493364599,2010.2020;Pouya,106096,,2010.2020;Arizona Zervas,8650540,1026196272,2010.2020;Xavier Wulf,10957770,,2010.2020;Dave Blunts,66781362,1466209822,2010.2020;midwxst,70047472,1473678677,2020;Wifisfuneral,10427460,,2010.2020;ssgkobe,56438362,1447818783,2010.2020;OmenXiii,11420466,,2010.2020
electricblues|Jimi Hendrix,849,62852,;John Mayall,10375,44649,;Lightnin' Hopkins,9521,179321,;Hubert Sumlin,74189,,;Shemekia Copeland,402705,,;Carol Fran,123252,,;Melvin Taylor,1001378,,;Katie Webster,205773,,;Kid Ramos,469697,,;Little Freddie King,155929,,;Michael Burks,398114,,;Willie Johnson,266488,,;John Nemeth,390809,,;Cedric Burnside,394661,,;Trudy Lynn,193670,,;Little Charlie & the Nightcats,1177714,,;Sugar Ray Norcia,1407134,,;Rusty Zinn,123251,,;Fabio Treves,6389156,,;Carl Weathersby,319691,,;Chris Beard,107580,,;Jimmy D. Lane,360212,,;Johnny Dyer,1228920,,;Johnny Heartsman,1177737,,;Lovie Lee,126788,,;Ron Thompson,124325,,;Sugaray Rayford,5193283,,;SISTA MONICA PARKER,403424,,;Albert Castiglia,395034,152157966,;Johnny Sansone,1097549,,
glitch|The Glitch Mob,390001,314913876,2000.2010.2020;Machinedrum,284217,168328220,2000.2010.2020;Samiyam,485461,,2000.2010.2020;Mono/Poly,252964,,2000.2010.2020;Levit∆te,10374282,,2010.2020
poprap|Missy Elliott,91,162802,1980.1990.2000.2010.2020;Macklemore,152291,283347662,2000.2010.2020;MAC MILLER,632926,419944559,2000.2010;Ice Spice,102426952,1552372505,2020;DaBaby,11363014,1175595427,2010.2020;Logic,72660,30865945,2000.2010.2020;Travie McCoy,390479,357963571,1990.2000.2010.2020;Fetty Wap,7200950,872900424,2010.2020;Rae Sremmurd,5575762,829356035,2010.2020;Latto,9551216,419799506,2010.2020;Lil Mosey,13719947,1367299533,2010.2020;BROCKHAMPTON,7406332,960102996,2010.2020;Kid Ink,1154611,432461273,2000.2010.2020;Lil Skies,12835615,,2000.2010.2020;Lil Dicky,4907422,667590649,2010.2020;PnB Rock,8274374,943088005,2010.2020;BIA,67613892,1112309486,2010.2020;MattyB,2829611,418957214,2010.2020;Sky Blu,550347,,2000.2010.2020;Marky Mark And The Funky Bunch,1685662,,1990.2000.2010.2020;Mann,392436,198101,2000.2010.2020;Arizona Zervas,8650540,1026196272,2010.2020;Jidenna,7488552,963872688,2010.2020;Lil Gnar,14274653,548373501,2010.2020;Ron Browz,167261,,1990.2000.2010.2020;Queen Pen,450477,,1990.2000.2010.2020;Armani White,11669089,,2010.2020;Babyxsosa,79864142,,2010.2020;Molly Santana,49095831,1589625158,2020;Tay Money,1571521,1442617156,2010.2020
jazzfunk|Jaco Pastorius,10702,205965,1970.1980;Weather Report,2569,499809,1970.1980;Victor Wooten,10516,,1980.1990.2000.2010.2020;Randy Jackson,78470,,1980.1990.2000.2010.2020;Chuck Mangione,110730,,1970.1980.1990.2000.2010.2020;Roy Hargrove,5890,124148,1980.1990.2000.2010.2020;Roy Ayers,4933,1373769335,1970.1980.1990.2000.2010.2020;Ramsey Lewis,13032,541011,1970.1980.1990.2000.2010.2020;Marilyn Mazur,75503,,1970.1980.1990.2000.2010.2020;Fred Wesley,93393,,1970.1980.1990.2000.2010.2020;Willie Bobo,75663,,1970.1980.1990.2000.2010.2020;David Benoit,7563,,1970.1980.1990.2000.2010.2020;Bobby Byrd,8588,,1970.1980.1990.2000.2010.2020;Ray Anderson,492815,,1970.1980.1990.2000.2010.2020;Paul Jackson  Jr.,156000,1097998,1970.1980.1990.2000.2010.2020;Wilton Felder,93401,503718,1970.1980.1990.2000.2010.2020;Charlie Hunter,116864,,1990.2000.2010.2020;Eldar Djangirov,70085,,1990.2000.2010.2020;Robert Irving III,556043,,1970.1980.1990.2000.2010.2020;Larry Willis,1034557,,1970.1980.1990.2000.2010.2020;Cory Henry,2795241,,2000.2010.2020;Alvin Batiste,80846,,1970.1980.1990.2000.2010.2020;Mike Clark,811339,,1970.1980.1990.2000.2010.2020;Rick Margitza,63636,,1970.1980.1990.2000.2010.2020;Matthew Garrison,648900,,1990.2000.2010.2020;George Howard,7560,29398,1990.2000.2010.2020;Peter Madsen,1175537,,1970.1980.1990.2000.2010.2020;Barry Finnerty,666862,,1970.1980.1990.2000.2010.2020;Mark Helias,1046936,,1970.1980.1990.2000.2010.2020;Steve Tavaglione,2093381,,1970.1980.1990.2000.2010.2020
latinrock|Santana,553,,;Malo,66098,,;Diestra,2531271,,
postdisco|B. B. & Q. Band,7214390,,1970.1980.1990.2000.2010.2020;Unlimited Touch,451316,,1980.1990.2000.2010.2020;Unique,13675,,1980.1990.2000.2010.2020;Dayton,366704,,1980.1990.2000.2010.2020;Komiko,1343633,,1980.1990.2000.2010.2020
westernswing|Slim Richey,8894188,,;Bob Dunn,893996,,;Merl Lindsay,1386783,,;Jim Owen,365413,,;Arkie Shibley,1037430,,;Billy Hughes,323040,,;Jimmie Dolan,2123861,,;Red Murrell,1379286,,;Wade Ray,1039721,,
alternativecountry|Zach Bryan,71855892,1436413980,2010.2020;Shaboozey,6853437,914125510,2010.2020;The Handsome Family,13098,4671022,1990.2000.2010.2020;16 Horsepower,1414,,1990.2000.2010.2020;Old Crow Medicine Show,6000,5253595,1990.2000.2010.2020;Rick Roberts,1290370,,1980.1990.2000.2010.2020;Mike Mogis,5628897,,1990.2000.2010.2020;Malcolm Holcombe,625457,,1980.1990.2000.2010.2020;The Mavericks,81232,71033,1980.1990.2000.2010.2020;Willy Vlautin,1064431,,1980.1990.2000.2010.2020;The Little Willies,7588,,2000.2010.2020;Kelly Hogan,1001184,3647419,1990.2000.2010.2020;Brennan Gilmore,5841630,,1990.2000.2010.2020;Cross Canadian Ragweed,8509,,1990.2000.2010.2020;Reckless Kelly,240938,,1990.2000.2010.2020;William Elliott Whitmore,441726,103176388,1990.2000.2010.2020;Emily Grove,6462993,,1990.2000.2010.2020;The Bottle Rockets,8102,,1990.2000.2010.2020;Weinland,432944,,2000.2010.2020;The Wood Brothers,143000,,2000.2010.2020;Johnny Dowd,397626,,1980.1990.2000.2010.2020;ben chasny,409590,,1990.2000.2010.2020;Jim Campilongo,411898,,1980.1990.2000.2010.2020;Aubrie Sellers,8980008,,2010.2020;Richmond Fontaine,432161,,1990.2000.2010.2020;Freakwater,309243,,1980.1990.2000.2010.2020;The Knitters,66939,,1980.1990.2000.2010.2020;Robbie Fulks,202357,,1980.1990.2000.2010.2020;Sarah Borges,392964,,2000.2010.2020;Shelly Colvin,516524,,1990.2000.2010.2020
psychedelicfolk|Simon & Garfunkel,2707,,1960.1970.1980.1990.2000.2010;Neutral Milk Hotel,2189,5611466,1980.1990;Rodriguez,151551,410655634,1960.1970.1980.1990.2000.2010.2020;CocoRosie,1096,14945387,2000.2010.2020;Weyes Blood,1354368,434780384,2010.2020;Linda Perhacs,561296,,1960.1970.1980.1990.2000.2010.2020;The Holy Modal Rounders,66938,,1960.1970.1980.1990.2000.2010.2020;Julian Koster,1658612,,1980.1990.2000.2010.2020;Espers,1832,,2000.2010.2020;Jessica Pratt,497139,362166083,2000.2010.2020;Faun Fables,401537,,1990.2000.2010.2020;Castanets,1588,,2000.2010.2020;Merrell Fankhauser,310100,,1960.1970.1980.1990.2000.2010.2020;Arborea,350766,,2000.2010.2020;Big Blood,1261199,320450672,2000.2010.2020;Bobb Trimble,67343,,1980.1990.2000.2010.2020;Backworld,4995214,,1990.2000.2010.2020;The Valerie Project,14460491,,2000.2010.2020
jumpblues|Roy Brown,57521,252073,
melodicmetalcore|Black Veil Brides,443035,276789923,2000.2010.2020;Trivium,1245,47123955,2000.2010.2020;Killswitch Engage,2124,14268438,1990.2000.2010.2020;All That Remains,12054,57844144,1990.2000.2010.2020;Miss May I,261989,253411523,2000.2010.2020;Unearth,1244,,1990.2000.2010.2020;The Raven Age,5987728,,2000.2010.2020;Wovenwar,5840360,,2010.2020;Destroy The Runner,211119,,2000.2010.2020;Until I Wake,82632802,,2010.2020;Balmora,50655742,1684659661,2020
neopsychedelia|MGMT,69627,251553551,2000.2010.2020;Echo and the Bunnymen,166763,829532,1970.1980.1990.2000.2010.2020;Scott Weiland,13446,469946,1980.1990.2000.2010;Beach House,75055,,2000.2010.2020;Super Furry Animals,5921,,1990.2000.2010.2020;Screaming Trees,16535,484823,2000;The Dream Syndicate,64171,44940400,1980.1990.2000.2010.2020;The Green Pajamas,1158081,,1980.1990.2000.2010.2020;Zabrinski,1331220,,2000.2010.2020;Red Vox,10067532,1095443062,2010.2020;M Ross Perkins,10807692,,2000.2010.2020;Brutal Juice,406967,,1990.2000.2010.2020;De Novo Dahl,73440,,2000.2010.2020;Pete International Airport,466411,,1990.2000.2010.2020;The Black Hollies,98290,,2000.2010.2020;Innaway,499196,,2000.2010.2020
noisepop|Bob Mould,75834,524371,1980.1990.2000.2010.2020;Kero Kero Bonito,4673985,631279261,2010.2020;Vivian Girls,148442,,2000.2010.2020;Mary Timony,75967,,1990.2000.2010.2020;Colleen Green,903333,,2010.2020;Joanna Gruesome,2818861,,2010.2020;Speedy Ortiz,4742521,,2010.2020;Nerdkween,4888827,,2000.2010.2020;Crystal Stilts,173592,,2000.2010.2020;henry's dress,409745372,,1990.2000.2010.2020;Kraus,4610048,,2010.2020;Bats & Mice,13837575,,2000.2010.2020;Depth & Current,4588775,,2000.2010.2020;Gauntlet Hair,812505,,2000.2010.2020;Lenola,1246925,,1990.2000.2010.2020;Thee Heavenly Music Association,5032228,,2000.2010.2020;Morella's Forest,241624,,1990.2000.2010.2020;MUNNYCAT,12337746,,2010.2020;Black Ends,93472382,,2010.2020
stridepiano|Thelonious Monk,5136,45058,;Art Tatum,57510,127987,;James P. Johnson,82035,,;Una Mae Carlisle,157734,,;Louis Mazetier,1341699,,
artpunk|Yeah Yeah Yeahs,964,1265171,2000.2010.2020;Wire,8461,3184306,1970.1980.1990.2000.2010.2020;Tom Verlaine,66392,,1970.1980.1990.2000.2010.2020;Butthole Surfers,858,396656,1980.1990.2000.2010.2020;Richard Hell & The Voidoids,195033,,1970.1980.1990.2000.2010.2020;The Garden,278021,,2010.2020;Rock Kills Kid,8467,,2000.2010.2020;Upper Wilds,14635043,,2010.2020;Chinas Comidas,5516105,,1970.1980.1990.2000.2010.2020;The Beakers,60787,,1980.1990.2000.2010.2020;Erasers,339413,,1970.1980.1990.2000.2010.2020;Drakulas,8443832,,2010.2020;Echocast,1171687,,1990.2000.2010.2020
contemporarychrist|John Michael Talbot,211114,,1960.1970.1980.1990.2000.2010.2020;Amy Grant,616,,1970.1980.1990.2000.2010.2020;Jeremy Camp,4003,574264,2000.2010.2020;Lauren Daigle,5265504,722177758,2010.2020;Edwin Hawkins,16717,,1960.1970.1980.1990;Keith Green,211349,,1960.1970.1980.1990.2000.2010.2020;Natalie Grant,16652,6596710,1990.2000.2010.2020;Casting Crowns,4000,3501817,1990.2000.2010.2020;Rich Mullins,14553,1504452,1980.1990.2000.2010.2020;MercyMe,4004,5360449,1990.2000.2010.2020;Israel Houghton,134128,15204357,1990.2000.2010.2020;Phil Keaggy,64357,,1960.1970.1980.1990.2000.2010.2020;Matthew West,3998,3847175,1990.2000.2010.2020;Danny Gokey,329730,,2000.2010.2020;Carman,65984,,1980.1990.2000.2010.2020;John Elefante,66143,,1980.1990.2000.2010.2020;Joy Williams,5239,1504248,2000.2010.2020;Bob Carlisle,16224,,1980.1990.2000.2010.2020;Marcos Witt,390251,6557918,1980.1990.2000.2010.2020;Sandi Patty,64367,3944981,1970.1980.1990.2000.2010.2020;Kari Jobe,166854,136770805,2000.2010.2020;Don Moen,70735,1854118,1980.1990.2000.2010.2020;Jenn Bostic,776726,,2000.2010.2020;Michael Tait,241767,,1980.1990.2000.2010.2020;Jump5,214793,656537,1990.2000.2010.2020;Susan Ashton,237582,,1990.2000.2010.2020;Sara Groves,15631,,1990.2000.2010.2020;Dustin Kensrue,270361,,1990.2000.2010.2020;Bob Hartman,1285903,,1970.1980.1990.2000.2010.2020;Ron Kenoly,245943,,1960.1970.1980.1990.2000.2010.2020
dancerock|Roger Taylor,9447,,1980.1990.2000.2010.2020;Blondie,425,1012882,1980.1990.2000.2010.2020;Billy Idol,2111,550949,1980.1990.2000.2010.2020;Walk The Moon,525307,451783136,2000.2010.2020;Dan Bull,1527875,152711613,2000.2010.2020;Ima Robot,210832,,2000.2010.2020;Times Two,482217,,1980.1990.2000.2010.2020;mouse fire,403919,,2000.2010.2020
dronemusic|Brian Eno,2042,38124,;Spacemen 3,9595,63093367,;Bass Communion,1338214,,;Kali Malone,12281358,998593039,;Stars of the Lid,60857,,;Jon Gibson,129733,,;Labradford,60848,,;Yoshi Wada,6073776,1397894676,;Mark McGuire,1210702,5556332,;Faith Coloccia,14877675,,;Wreck and Reference,2255801,,;Bull of Heaven,78040612,1483982173,;Cousin Silas,1269783,,;Andrew Weathers,402961,,;If Thousands,1245627,,;Pelt,1330972,,;Warning Light,4888810,,;Heavy Winged,1264100,,;Lotus Eaters,67567,,;Mountains,432711,,;Belong,67348,,;Darren Tate,9286,,;Midwife,48474432,,;Sister Grotto,11148038,,;Still North,333956631,,
hiphouse|Far East Movement,152218,159256095,2000.2010.2020;The Outhere Brothers,3190,13315395,1980.1990.2000.2010.2020
glampunk|The Heart Attacks,152520,,2000.2010.2020;We Are The Fury,16498,,1990.2000.2010.2020;All the Pretty Horses,5849710,,1990.2000.2010.2020
garagepunk|The Donnas,928,154906,1990.2000.2010.2020;The Cramps,3918,,1970.1980.1990.2000.2010.2020;Viagra Boys,9652812,,2010.2020;Billy Childish,403117,,1970.1980.1990.2000.2010.2020;Cloud Nothings,415809,,2000.2010.2020;New Bomb Turks,4235,,1990.2000.2010.2020;The Fuzztones,14875,,1980;Coachwhips,5215852,,2000.2010;Nick Rock'n'Roll,5571085,,1970.1980.1990.2000.2010.2020;The Mummies,498519,,1980.1990.2000.2010.2020;The Orwells,4042928,530305900,2000.2010;Destroy Boys,14494131,,2010.2020;Mick Collins,197378,,1980.1990.2000.2010.2020;The Turbo A.C.'s,155466,,1990.2000.2010.2020;Scared Of Chaka,79520,,1990.2000.2010.2020;The Devil Dogs,157599,,1980.1990.2000.2010.2020;PWR BTTM,8433362,,2010.2020;Terbutalina,9336158,,2010.2020;Bad Nerves,12119174,,2010.2020;Demons,1005851,,1990.2000.2010.2020;The Defectors,131617,,1990.2000.2010.2020;Private Function,12057294,,2010.2020;Tyvek,470744,,2000.2010.2020;King Louie Bankston,223716665,,1980.1990.2000.2010.2020;Reigning Sound,108343,5638062,2000.2010.2020;The Flaming Stars,816504,,1990.2000.2010.2020;The Hentchmen,11015,,1990.2000.2010.2020;The People's Temple,1252513,,2000.2010.2020;The Rats,374121,,1980.1990.2000.2010.2020;The Scarred,418017,,2000.2010.2020
moombahton|Danny Ocean,11443084,1248515752,2010.2020
texasblues|Lightnin' Hopkins,9521,179321,;Black Ace,88539,,;Denny Freeman,441957,,;Ramblin' Thomas,376639,,;Guy Forsyth,383288,,;Diunna Greenleaf,395759,,;Andrew "Jr Boy" Jones,1166825,,;Pete Mayes,2659621,,;Robert Ealey,81985,,;Bob Kirkpatrick,129082,,
gypsypunk|Gogol Bordello,5361,,1990.2000.2010.2020;Motherhead Bug,1304048,,1990.2000.2010.2020;Boiled In Lead,376715,,1990.2000.2010.2020;Juana Ghani,5390161,,2000.2010.2020
psychedelicpop|MGMT,69627,251553551,2000.2010.2020;The Damned,6415,3184019,1970.1980.1990.2000.2010.2020;The Turtles,4194,41690586,1960.1970;Ian McLagan,581871,,1960.1970.1980.1990.2000.2010.2020;LSD,14720447,1377413450,2010.2020;Bonzo Dog Doo Dah Band,1233089,,1960.1970.1980.1990.2000.2010.2020;The Polyphonic Spree,1520,3647816,2000.2010.2020;Episode Six,1384202,,1960.1970.1980.1990.2000.2010.2020;Let's Eat Grandma,9816210,,2010.2020;Cardiacs,15297685,,1970.1980.1990.2000;The Apples in Stereo,5281,2729853,1990.2000.2010.2020;The Lemon Pipers,78221,,1960.1970.1980.1990.2000.2010.2020;Beachwood Sparks,617450,,1990.2000.2010.2020;Mild High Club,7319006,,2010.2020;The Dukes Of Stratosphear,211348,,1980.1990.2000.2010.2020;Chris Cohen,4424783,,1990.2000.2010.2020;Midnight Movies,67932,,2000.2010.2020;Bobby Bones,9594802,,1980.1990.2000.2010.2020;Sons of Raphael,13239623,,2010.2020;Fixers,820126,,2000.2010.2020;Orange Hat,1107527,,1980.1990.2000.2010.2020;Sore Eros,401587,,2000.2010.2020;The Cherry People,4612316,,1960.1970.1980.1990.2000.2010.2020;The Mirage,3934891,,1960;The Nova Local,146705792,,1960.1970.1980.1990.2000.2010.2020;The Pillbugs,2337161,,1990.2000.2010.2020;The Story,264744,,2000.2010.2020;The Tuneful Trolley,215027,,1960.1970.1980.1990.2000.2010.2020
queercore|Pansy Division,5883,,1990.2000.2010.2020;Lesbians on Ecstasy,1733,,2000.2010.2020;Team Dresch,1227215,2818938,1990.2000.2010.2020;Limp Wrist,9845878,,1990.2000.2010.2020;God Is My Co-Pilot,111617,,1990.2000.2010.2020;Excuse 17,2343381,,1990.2000.2010.2020;Tribe 8,1073597,,1990.2000.2010.2020;GO!,327481,,1980.1990.2000.2010;Larva,278811,,1990.2000.2010.2020;PWR BTTM,8433362,,2010.2020;THUS LOVE,159638122,,2010.2020;The Hirs Collective,12597231,,2010.2020;Sister George,174531577,,1990.2000.2010.2020;The Dead Betties,6604344,,2000.2010.2020;The Need,420160,,1990.2000.2010.2020;The Third Sex,4148261,,1990.2000.2010.2020;Fagatron,6387520,,1990.2000.2010.2020;Proper.,12507832,,2010.2020;FaulenzA,10880768,1038925703,2000.2010.2020;Aye Nako,1443092,,2010.2020;Sarah and the Safe Word,9124022,,2010.2020;Yu,214011017,1554841797,2020;Your Heart Breaks,427134,,1990.2000.2010.2020;ASSACRE,5301670,,2000.2010.2020;GRLwood,12833659,,2010.2020;Mint Green,11477244,,2010.2020;Cutting Room Floor,1179012,,2010.2020;L.A. Exes,117688832,,2020;The Oozes,98698242,,2010.2020;Agatha,111913,,2000.2010.2020
rootsrock|The Traveling Wilburys,449941,,1980.1990;Calexico,1596,14351970,1990.2000.2010.2020;The Wallflowers,3459,107946,1980.1990.2000.2010.2020;The Marshall Tucker Band,7235,,1970.1980.1990.2000.2010.2020;Grace Potter And The Nocturnals,358737,,2000.2010.2020;The Brandos,378323,,1980.1990.2000.2010.2020;Bronze Radio Return,465865,,2000.2010.2020;The Paladins,391726,,2010.2020;The Blue Velvets,1702236,,1960.1970.1980.1990.2000.2010.2020;Hugh Pool,4980395,,1980.1990.2000.2010.2020;Freddy Jones Band,1575668,282852369,1990.2000.2010.2020;Sweet Japonic,513134,,2000.2010.2020;Swinging Steaks,364681,,1980.1990.2000.2010.2020;Truth & Salvage Co.,389659,,2000.2010.2020;Scruffy the Cat,1033073,,1980.1990.2000.2010.2020;Kate and Corey,5662510,,2010.2020;Whiskey N' Rye,6399404,,2010.2020;Bob Walkenhorst,810692,,1970.1980.1990.2000.2010.2020;Fivewise,1165114,,2000.2010.2020
antifolk|Regina Spektor,1568,20006408,2000.2010.2020;The Moldy Peaches,2034,,1990.2000.2010.2020;Jeffrey Lewis,5408,,1990.2000.2010.2020;AJJ,9869368,,2000.2010.2020;Diane Cluck,309185,,2000.2010.2020;Mirah,6974,,1990.2000.2010.2020;Jenn Lindsay,1144009,,1990.2000.2010.2020;Kirk Kelly,4199167,,1980.1990.2000.2010.2020;Dufus,125336,,1990.2000.2010.2020;Ching Chong Song,469443,,2000.2010.2020;Elastic No-No Band,1171358,,2000.2010.2020;The Debutante Hour,430092,,2000.2010.2020;The Uncluded,4394017,,2000.2010.2020;Kettle Rebellion,5642388,849437481,2010.2020
boombap|Dj Premier,290503,1209631,1980.1990.2000.2010.2020
deathgrind|Cattle Decapitation,14471,,1990.2000.2010.2020;Shane Embury,4601860,,1980.1990.2000.2010.2020;Terrorizer,161232,45445107,1980.1990.2000.2010.2020;Cephalic Carnage,3395,,1990.2000.2010.2020;Mortician,14704,,1980.1990.2000.2010.2020;Misery Index,65396,,2000.2010.2020;Exhumed,57487,74420429,1990.2000.2010.2020;Animosity,81580,,2000.2010.2020;Circle of Dead Children,190207,,1990.2000.2010.2020;Defecation,66732,,1980.1990.2000.2010.2020;Travis Ryan,1074896,,1990.2000.2010.2020
outlawcountry|The Highwaymen,112328,1490284,;Colter Wall,7652482,975397569,;Terry Allen,414907,1326893,;Whitey Morgan and the 78's,1025828,285344167,;Sherry Winger,348180981,,;Creed Fisher,10244050,955266272,;Dallas Moore,397290,5954158,
piedmontblues|Reverend Gary Davis,114225,,;Irene Scruggs,279157,,;The suitcase Brothers,112508,1707397523,
southernhiphop|Lil Pump,10668131,1129587661,2010.2020;Young Thug,1590752,81886939,2010.2020;Future,165930,128050210,2000.2010.2020;Migos,4962010,569925101,2000.2010.2020;DaBaby,11363014,1175595427,2010.2020;Lil Baby,398521,1276656483,2010.2020;YoungBoy Never Broke Again,11279454,1168822104,2010.2020;Offset,68334,3973268,2000.2010.2020;Gunna,4344192,1236267297,2010.2020;Ace Hood,154055,278942211,2000.2010.2020;Ken Carson,2568121,1434801023,2010.2020;BROCKHAMPTON,7406332,960102996,2010.2020;Jelly Roll,613934,,2000.2010.2020;Slim Thug,11133,927827,1990.2000.2010.2020;Rich The Kid,4989034,561444659,2010.2020;GloRilla,59691632,1441017729,2010.2020;Z-Ro,5481,42030420,1990.2000.2010.2020;Lil' Flip,4985,1903801,1990.2000.2010.2020;Big K.R.I.T.,493082,159204910,2000.2010.2020;Jazze Pha,1411914,,1980.1990.2000.2010.2020;Curren$y,402158,,2000.2010.2020;Rasheeda,7183,100714,1990.2000.2010.2020;Rich Homie Quan,4312845,572481429,2010.2020;Isaiah Rashad,5515551,605391263,2000.2010.2020;Moneybagg Yo,7889792,991187319,2010.2020;Hurricane Chris,15047,,2000.2010.2020;Shawty Lo,1210408,,2000.2010.2020;Drumma Boy,2068151,,2000.2010.2020;Pouya,106096,,2010.2020;Spotemgottem,58922902,1450569463,2010.2020
comedyrock|Tenacious D,445,1166315,;Bloodhound Gang,421,861350,;John Konesky,8104929,,;Beatallica,1780,,;Spinal Tap,78374,328242,;El Bananero,71135632,,;Dread Zeppelin,6491,,;Green Jellÿ,3110,396623,;The Dan Band,403617,,;The Jimi Homeless Experience,1142824,,;Fragile Rock,7202412,,;Raymond and Scum,982150,,;Mike Bray,4761054,,
undergroundhiphop|Big L,8839,855039,1990;Immortal Technique,3525,,2000.2010.2020;Lord Finesse,290505,,1980.1990.2000.2010.2020;Army of the Pharaohs,5093,,1990.2000.2010.2020;Esham,469065,,1980.1990.2000.2010.2020;R.A. The Rugged Man,233,,1990.2000.2010.2020;Joell Ortiz,384995,,1990.2000.2010.2020;Westside Gunn,8323782,,2010.2020;O.C.,436035,,1990.2000.2010.2020;Crooked I,365201,,1990.2000.2010.2020;Buckshot,60450,,1990.2000.2010.2020;Styles of Beyond,1394,,1990.2000.2010.2020;Anybody Killa,1575820,,1990.2000.2010.2020;MC Breed,94763,,1980.1990.2000.2010.2020;Rapsody,186408,6283845,2000.2010.2020;Kam,147032,,1980.1990.2000.2010.2020;Domo Genesis,4808909,433387781,2000.2010.2020;Tha Alkaholiks,4071,200367,1990.2000.2010.2020;Boot Camp Clik,9614,,1990.2000.2010.2020;Greydon Square,4049368,,2000.2010.2020;Blaze Ya Dead Homie,377355,,1990.2000.2010.2020;Big Pooh,1107255,,1990.2000.2010.2020;Open Mike Eagle,390193,368967416,2000.2010.2020;Cannibal Ox,5578,,1990.2000.2010.2020;Ka,125491162,,1990.2000.2010.2020;OuterSpace,12790,,1990.2000.2010.2020;The Foreign Exchange,2775,,2000.2010.2020;Ali Vegas,92169,,1990.2000.2010.2020;Abstract Rude,258866,,1990.2000.2010.2020;Reef the Lost Cauze,373956,,1990.2000.2010.2020
comedyhiphop|Macklemore,152291,283347662,2000.2010.2020;D12,417645,,1990.2000.2010;Ski Mask the Slump God,11347866,1174308445,2010.2020;Lil Dicky,4907422,667590649,2010.2020;Three Loco,4121796,,2010.2020
cowpunk|Beat Farmers,5589116,,1980.1990.2000.2010.2020;Mary Prankster,1115598,,1990.2000.2010.2020;Skid Roper,1090280,,1980.1990.2000.2010.2020;500 Miles to Memphis,394115,,2000.2010.2020;Goober & The Peas,4309104,,1990.2000.2010.2020;Guns Of Nevada,401234,,2000.2010.2020;Green Corn Revival,804053,,2000.2010.2020
politicalhiphop|N.W.A,1004,569363,1980.1990.2000;Public Enemy,3233,36954,1980.1990.2000.2010.2020;Immortal Technique,3525,,2000.2010.2020;dead prez,5593,,1990.2000.2010.2020;Non Phixion,6489,,1990.2000.2010.2020;7L & Esoteric,14597,,1990.2000.2010.2020;NYOIL,117467,,1990.2000.2010.2020
powerviolence|Nails,1336421,,2000.2010.2020;Man Is The Bastard,159189,,1990.2000.2010.2020;Dropdead,390777,,1990.2000.2010.2020;Infest,404310,,1980.1990.2000.2010.2020;Full Of Hell,1410927,461570858,2000.2010.2020;Charles Bronson,4207,,1990;Reversal Of Man,11851169,,1990.2000.2010.2020;Bastard Noise,409111,,1990.2000.2010.2020;Neon Christ,201813,,1980.1990.2000.2010.2020;Black Army Jacket,385511,,1990.2000.2010.2020;Suffering Luna,1689254,,1990.2000.2010.2020;Swallowing Shit,1330593,,1990.2000.2010.2020;Regional Justice Center,13142017,1274690273,2010.2020;Ingrown,4406687,599992857,2010.2020;World of Pleasure,107629732,1532502479,2020
psychedelicsoul|Rare Earth,10377,103986,1960.1970.1980.1990.2000.2010.2020;Rotary Connection,110555,1967771,1960.1970.1980.1990.2000.2010.2020;Black Merda,301745,,1960.1970.1980.1990.2000.2010.2020;The Stepkids,542093,,2000.2010.2020
souljazz|Pat Martino,66102,,;Lou Donaldson,14902,394680,;Nat Adderley,66051,,;Albert Heath,4462339,,;Les Mccann,66011,56601,;Gene Harris,2450,,;Lonnie Smith,215691,1372184937,;Jimmy McGriff,11304,,;Johnny "Hammond" Smith,205413,,;Gene Ludwig,1328434,,;Calvin Keys,4337583,,;Delvon Lamarr Organ Trio,13616405,,
boogaloo|Pete Rodriguez,112170,,
christianpunk|The Wedding,65936,,2000.2010.2020;Hangnail,104013,,1990.2000.2010.2020;One Bad Pig,66127,,1980.1990.2000.2010.2020;Pocket Change,415555,,1990.2000.2010.2020;No Lost Cause,5074040,,2010.2020;Lust Control,1123778,,1980.1990.2000.2010.2020;The Lonely Revolts,4065717,,2010.2020
countryrap|Morgan Wallen,7188840,829142092,2010.2020;Blanco Brown,64568682,,2010.2020;Cowboy Troy,14999,,1990.2000.2010.2020;Big Smo,2691491,,1990.2000.2010.2020;RMR,11189750,,2010.2020
freestylemusic|La India,487555,248953,1980.1990.2000.2010.2020;Information Society,66096,166459,1980.1990.2000.2010.2020;Lisa Lisa & Cult Jam,133527,1389386,1980.1990;Lil Suzy,1221007,2902100,1980.1990.2000.2010.2020;Tony Moran,416705,440523272,1980.1990.2000.2010.2020;Sa-Fire,1303753,4312224,1980.1990.2000.2010.2020;Exposé,5640,132600463,1980.1990.2000.2010.2020;George LaMond,508571,,1980.1990.2000.2010.2020;Lisette Melendez,565719,7197434,1980.1990.2000.2010.2020;Angelina,58160,,1990.2000.2010.2020;Rockers Revenge,1487198,,1980.1990.2000.2010.2020;Corina,76242662,,1980.1990.2000.2010.2020;TKA,265511,,1980.1990.2000.2010.2020;The Cover Girls,508384,13305914,1980.1990.2000.2010.2020;Tussle,61398,,2000.2010.2020;Pajama Party,79755,,1990.2000.2010.2020;Sandee,269906,,1980.1990.2000.2010.2020;Sequal,2573041,,1980.1990.2000.2010.2020;Tiger Moon,7326900,,1980.1990.2000.2010.2020;LIL' JOHANNA,1577885,276606873,2000.2010.2020
miamibass|Quad City DJ's,9120,,1980.1990.2000.2010.2020;Kilo Ali,317365,,1990.2000.2010.2020;DJ Magic Mike,209429,,1980.1990.2000.2010.2020
oldtimemusic|Ralph Stanley,7177,,;Rhiannon Giddens,4625888,271874135,;Abigail Washburn,524283,23597657,;Mike Seeger,274575,2753037,;Old Crow Medicine Show,6000,5253595,;Carolina Chocolate Drops,394655,159978044,;Gid Tanner,3069071,,;Fiddlin' John Carson,376699,,;Clayton McMichen,375935,,;Riley Puckett,135342,,;Henry Whitter,376185,,;Dock Boggs,251962,,;Roy Harvey,278734,,;New Lost City Ramblers,1441778,,;Asa Martin,376067,,;Charlie Monroe,61745,,;Allen Brothers,375933,,;Kristin Andreassen,469589,,;Riley Baugus,5161602,,;Tommy Jarrell,3893191,,;Uncle Earl,288081,,;Cousin Emmy,304486,,;Dillard Chandler,302144,,;Ketch Secor,1108919,,;Stripling Brothers,107253,,;Clark Kessinger,302134,,;James Leva,1128381,,;Dykes Magic City Trio,191249,,;Mississippi Possum Hunters,4459382,,;The Carolina Tar Heels,376508,,
operaticpop|Alan Menken,2912,393023,;Micheal Castaldo,1129444,,;Romina Arena,1926151,,
urbancontemporary|Iyaz,324002,326644025,2000.2010.2020;Danity Kane,4603,178426569,2000.2010.2020;Wisin,15898,49252346,1990.2000.2010.2020;Residente,1539580,,2000.2010.2020;Black Sheep,7543,,1980.1990.2000.2010.2020;Adassa,75484,,2000.2010.2020;Sergio George,4066641,,1970.1980.1990.2000.2010.2020;Yarbrough & Peoples,143027,,1980.1990.2000.2010.2020;Guelo Star,361257,,1990.2000.2010.2020;Bone Brothers,4585788,,2000.2010.2020;Frankie Cutlass,448768,,1980.1990.2000.2010.2020;Red-I,10119234,,2010.2020;Nikki & Rich,296990,,2000.2010.2020;Serabee,317376,,2000.2010.2020;EGB,1291772,,2010.2020;C.Nichole,6808383,,2010.2020;Lito Kirino,9412092,,2000.2010.2020
bitpop|Anamanaguchi,427466,265024913,2000.2010.2020;Trash80,8022,,1990.2000.2010.2020
classicfemaleblues|Lucille Bogan,57095,,;Lucille Hegamin,110096,,;Lena Wilson,125799,,
christianhiphop|Mase,5814,1413499,1990.2000.2010.2020;tobyMac,2447,635550,1980.1990.2000.2010.2020;dc Talk,15543,633206,1980.1990.2000.2010.2020;Funky,102865,80960663,1990.2000.2010.2020;Tedashii,483706,162790874,2000.2010.2020;KB,322144,,2000.2010.2020;Trip Lee,393328,130043076,2000.2010.2020;Sevin,520568,,1990.2000.2010.2020;Da' T.R.U.T.H.,419914,,2000.2010.2020;Alex Zurdo,391993,154146719,2000.2010.2020;Sho Baraka,466130,260213661,2000.2010.2020;Propaganda,7141043,,1990.2000.2010.2020;Canon,152521,,2000.2010.2020;Eshon Burgundy,4048653,252223643,2000.2010.2020;Almighty,123685,,2010.2020;DJ Maj,2337981,,1990.2000.2010.2020;The Ambassador,317531,,1990.2000.2010.2020;Swoope,1675290,448774415,2010.2020;K-Drama,244832,,2000.2010.2020;Stephen the Levite,441052,,2000.2010.2020;JAI,1025262,,2000.2010.2020;George Moss,463448,,2000.2010.2020;Je'kob,4084283,,2010.2020;Joey The Jerk,6189086,,1990.2000.2010.2020;Datin,4727597,,2000.2010.2020;Freddie Bruno,243794,,1990.2000.2010.2020;Soup The Chemist,7739860,,1980.1990.2000.2010.2020;Sintax the Terrific,122246,,1990.2000.2010.2020;Japhia Life,1673454,,2000.2010.2020;Bizzle,1915011,333702793,2000.2010.2020
slowcore|Duster,77142812,,1990.2000.2010.2020;Midwife,48474432,,2010.2020
sunshinepop|The Mamas & The Papas,539,62313,1960.1970;The Turtles,4194,41690586,1960.1970;The 5th Dimension,1139,,1960.1970.1980.1990.2000.2010.2020;The Buckinghams,78015,827926,1960.1970.1980.1990.2000.2010.2020;Harpers Bizarre,9876,192904,1960.1970.1980.1990.2000.2010.2020;The Free Design,332001,,1960.1970.1980.1990.2000.2010.2020;The Friends Of Distinction,137257,,1960.1970;The Yellow Balloon,297215,,1960.1970.1980.1990.2000.2010.2020;Magic Kids,356533,,2000.2010.2020
tribalhouse|Chris Cox,103364,,1980.1990.2000.2010.2020
swamprock|John Fogerty,2140,147445,1960.1970.1980.1990.2000.2010.2020;Tommy McLain,1343496,,1960.1970.1980.1990.2000.2010.2020;The Radiators,78175,,1970.1980.1990.2000.2010.2020
wizardrock|Harry and the Potters,16363,,2000.2010.2020;Draco and the Malfoys,874901,,2000.2010.2020;The Parselmouths,415951,,2000.2010.2020
geekrock|OK Go,1279,564656,1990.2000.2010.2020;Nerf Herder,72880,,1990.2000.2010.2020;Time Crash,6830395,,2010.2020
louisianablues|Tuts Washington,371141,,;Smoky Babe,1256112,,
jerseyclub|Ice Spice,102426952,1552372505,2020;Bandmanrill,85955692,,2020
memphisrap|GloRilla,59691632,1441017729,2010.2020;Moneybagg Yo,7889792,991187319,2010.2020;Key Glock,11816945,,2010.2020;Big Scarr,85031292,1497604506,2010.2020;Gloss Up,14472763,,2010.2020;Gangsta Blac,1332019,,1980.1990.2000.2010.2020;Finesse2Tymes,15200001,,2010.2020;K Carbon,68788002,,2010.2020
pianorock|The Fray,4527,31239777,;The Dresden Dolls,965,5964840,;Augustana,326,62450480,;Quiet Company,121508,,
swampblues|Lazy Lester,210077,,
soulblues|Koko Taylor,8992,34085,1960.1970.1980.1990.2000.2010.2020;Carol Fran,123252,,2020;Barbara Carr,195335,,1960.1970.1980.1990.2000.2010.2020;Ted Hawkins,365251,,1960.1970.1980.1990.2000.2010.2020;Trudy Lynn,193670,,1960.1970.1980.1990.2000.2010.2020;Joey Gilmore,1062322,,1960.1970.1980.1990.2000.2010.2020;David Brinston,383637,,1970.1980.1990.2000.2010.2020
chicanorap|Akwid,13966,34829565,1990.2000.2010.2020;Mr. Capone-E,478241,157217832,2000.2010.2020;A.L.T.,890478,,1990.2000.2010.2020;that mexican ot,140293892,,2020;SERIO,390989,,2000.2010.2020
choppedandscrewed|DJ Screw,97514,,;OG Ron C,99523,154213322,;C.Nichole,6808383,,
midwestemo|American Football,988403,27560658,;Title Fight,389540,262589827,;Say Anything,12177,19547707,;Minus the Bear,7154,,;Texas Is The Reason,1319654,,;The Swellers,81476,,;The Honorary Title,10392,,;The Front Bottoms,2349961,322458359,;Hot Mulligan,7087965,,;The Appleseed Cast,15931,,;Nightmare of You,3738,,;Steel Train,427638,,;Danger Radio,74884,,;Punchline,8130,,;The Hotelier,5534960,,;Mom Jeans.,13336375,,;The Myriad,4585563,,;Kind of Like Spitting,107802,,;Say No More,263255,,;Head Of Femur,2347771,,;P.S. Eliot,443085,,;Macseal,10877408,,;saturdays at your place,145906502,,;hoodkeem,284745411,,;Too Snoozed,298984481,1545313652,;Oakwood,199669477,1492393705,
paisleyunderground|The Bangles,994,3932789,1980.1990.2000.2010.2020;The Dream Syndicate,64171,44940400,1980.1990.2000.2010.2020;The Three O'Clock,131918,,1980.1990.2000.2010.2020
nerdcore|Porta,13561,,2000.2010.2020;MC Frontalot,15763,,1990.2000.2010.2020;Mega Ran,4665964,,2000.2010.2020;Optimus Rhyme,1107476,,2000.2010.2020;Starbomb,5427107,,2010.2020;Sammus,3506431,553358747,2010.2020;Adam WarRock,5289688,382586569,2010.2020;Dual Core,475527,258166756,2000.2010.2020;Beefy,4760993,,2000.2010.2020;ytcracker,16400,,1990.2000.2010.2020;Richie Branson,1213203,,2010.2020;Schaffer the Darklord,818487,,1990.2000.2010.2020
southernsoul|St. Paul & The Broken Bones,5462432,795004362,;Vick Allen,1068187,,
swingrevival|Big Bad Voodoo Daddy,3495,106219,1990.2000.2010.2020;Hipster Daddy-O And The Handgrenades,6216366,,1990.2000.2010.2020
christianhardcore|No Innocent Victim,67215,,1990.2000.2010.2020;A Bullet for Pretty Boy,394800,,2010.2020;The Great Commission,405744,,2000.2010.2020;Debtor,1360809,,2000.2010.2020;XDisciplex A.D.,1292659,,1990.2000.2010.2020;A COMMON GOAL,415445,,2000.2010.2020;Jump Ship Quick,5405495,,2000.2010.2020;Few Left Standing,243736,,1990.2000.2010.2020;See the Rise,4602519,,2010.2020
conscioushiphop|Big K.R.I.T.,493082,159204910,;Army of the Pharaohs,5093,,;Lakim Shabazz,94784,,;Ramaj Eroc,4808803,441178274,;Damián Martinez,7527284,1669624999,;Uncommon Nasa,5015991,676865624,
latinhouse|Erick Morillo,7190,4834979,1980.1990.2000.2010.2020
reggaerock|Pepper,151,,;Passafire,394928,,;The Expendables,390234,,;Raggadeath,10441,,;The Movement,175345,,;Too Rude,982933,,;Common Kings,3789311,,
footwork|Dj Rashad,338432,,1990.2000.2010.2020;JLin,1142342,,2000.2010.2020
melodicblackmetal|Uada,10166380,,2010.2020;The Funeral Pyre,434030,,2000.2010.2020
palmdesertscene|Desert Sessions,144451,17060423,;Scott Reeder,174110,,;Alexandra Savior,8671110,1005913385,;Molly McGuire,5411165,,
pluggmusic|Rich The Kid,4989034,561444659,2010.2020;Rich Amiri,79197392,1488752057,2010.2020;LAZER DIM 700,159929712,,2010.2020;Autumn!,58709932,,2010.2020;Bktherula,77246362,,2010.2020
bouncemusic|Magnolia Shorty,1094179,,1990.2000.2010.2020;Sissy Nobby,1094184,,2000.2010.2020
christianalternati|Sixpence None the Richer,3240,22683,1990.2000.2010.2020;Aryn Michelle,1421853,,2000.2010.2020
glitchhop|Dheusta,14729395,1380020343,2010.2020
emopop|Fall Out Boy,404,28673423,2000;Jimmy Eat World,346,,1990.2000.2010.2020;Hey Monday,390115,,2000.2010.2020;The Ataris,4224,1046357,1990.2000.2010.2020;The Maine,66730,268579357,2000.2010.2020;Cute Is What We Aim For,14464,159378970,2000.2010.2020;Quietdrive,6007,,2000.2010.2020;We Are the In Crowd,415841,336842464,2000.2010.2020;Amber Pacific,3013,,2000.2010.2020;Citizen,313452,,2000.2010.2020;State Champs,668226,388451690,2010.2020;The Juliana Theory,2769,521457,1990.2000.2010.2020;Real Friends,4710496,431965176,2010.2020;Autopilot Off,9446,,2010.2020;The Matches,7777,,1990.2000.2010.2020;The Movielife,9188,,1990.2000.2010.2020;Ari Abdul,158510042,1606828852,2020;House of Heroes,209689,,1990.2000.2010.2020;Sing It Loud,71039,,2000.2010.2020;Knuckle Puck,5550977,577133451,2010.2020;Halifax,5720,,2000.2010.2020;The Downtown Fiction,403254,,2000.2010.2020;Runner Runner,402454,,2000.2010.2020;A Loss for Words,396309,,1990.2000.2010.2020;Go Radio,371319,292176044,2000.2010.2020;Fight Fair,394922,,2000.2010.2020;Daphne Loves Derby,1359,,2000.2010.2020;Pollen,144260822,,1990.2000.2010.2020;City Lights,394563,,2000.2010.2020;Classic Case,66726,,2000.2010.2020
industrialhiphop|Strange Parcels,1448929,,1990.2000.2010.2020
honkytonk|Hank Williams,8493,,;Loretta Lynn,5098,59398,;Johnny Bush,140898,,;Whitey Morgan and the 78's,1025828,285344167,;Leaf Rapids,7576492,1454075440,;Bobby Dove,11228980,1166744916,
slackerrock|Sebadoh,4302,,1980.1990.2000.2010.2020;Asian Glow,120684652,,2010.2020;Jawny,81089512,,2010.2020
newyorkhardcore|Agnostic Front,3272,,1980.1990.2000.2010.2020;Biohazard,7282,192082,1980.1990.2000.2010.2020;Sick of It All,675,730832,1980.1990.2000.2010.2020;Madball,7748,7255611,1980.1990.2000.2010.2020;Gorilla Biscuits,1319656,,1980.1990.2000.2010.2020;25 Ta Life,167201,33584875,1990.2000.2010.2020;Cause For Alarm,65554,,1980.1990.2000.2010.2020;No Redeeming Social Value,9187,,1980.1990.2000.2010.2020;Pain of Truth,8401726,1016853381,2020;Yuppicide,486491,,1980.1990.2000.2010.2020;Sons Of Abraham,507587,,1990.2000.2010.2020;Combust,14140965,,2010.2020;Crush Your Soul,251826222,1727418179,2020
sleazerock|Mötley Crüe,531,284113,;L.A. Guns,94963,,;Faster Pussycat,64513,,;Circus Of Power,2390161,,;The scream,13671315,,;Alleycat Scratch,1252342,,;The Throbs,1078377,,;Shok L' Amour,418169732,6812942640,
baltimoreclub|K-Swift,12185536,,1990.2000.2010.2020;DJ Class,185869,,1990.2000.2010.2020
chicagosoul|The Five Stairsteps,93381,2322190,
jazzpop|Spyro Gyra,14567,75445,1970.1980.1990.2000.2010.2020;Gretchen Parlato,425196,,2000.2010.2020;Hiroshima,7558,,1970.1980.1990.2000.2010.2020
minneapolissound|The Time,3389,,1980.1990.2000.2010.2020
postblackmetal|Castevet,296759,,2000.2010;Ashdautas,407535,,2000.2010.2020;Isenordal,73204552,,2010.2020
trapmetal|Ghostemane,7150049,,2010.2020;Lil Gnar,14274653,548373501,2010.2020;Craig Xen,10305638,,2010.2020;OmenXiii,11420466,,2010.2020
reddirt|Lata Gouveia,2338531,,;Jake Flint,10528977,,;Mike McClure Band,399132,,
southerngospel|Jake Hess,244443,,;Kenny Bishop,1091781,,;Triumphant Quartet,1046683,,
experimentalhiphop|Yeat,13639985,1318094493,;Tierra Whack,12041350,1209032442,;clipping.,5542775,,;Cannibal Ox,5578,,;cLOUDDEAD,1709,,;Antwon,4911748,,;Vritra,10447264,,;Oldirtyspryte,252105482,1727475220,;Uncommon Nasa,5015991,676865624,;Alpha the Wolf,137362932,1752610402,;Pop Hitchcock,390563071,1896599358,
easycore|New Found Glory,5700,65551,2000.2010.2020;The Wonder Years,358940,,2000.2010.2020;A Loss for Words,396309,,2000.2010.2020;Fight Fair,394922,,2000.2010.2020;City Lights,394563,,2000.2010.2020;Why Everyone Left,7681092,,2010.2020;Halfway Down,14119271,,2020
latinhiphop|Kinto Sol,403956,,1990.2000.2010.2020;Wisin,15898,49252346,1990.2000.2010.2020;Delinquent Habits,2537,,1990.2000.2010.2020;Cosculluela,746471,76538401,2000.2010.2020;Villano Antillano,53825042,1441570441,2010.2020;Mellow Man Ace,93994,,1990.2000.2010.2020;Funky,102865,80960663,1990.2000.2010.2020;Ñengo Flow,326042,416121212,2000.2010.2020;A.L.T.,890478,,1990.2000.2010.2020;Benny Benni,6549099,,2010.2020;Anubiis,108956472,,2010.2020
riddim|Excision,398333,287726822,2010.2020;Svdden Death,12428974,1236984166,2010.2020;Wooli,11488498,,2010.2020;Ace Aura,11811065,1155127277,2010.2020
bedroompop|Gracie Abrams,64874492,1450554836,;sombr,145468192,1589842503,;girl in red,14226477,1349818950,;Rex Orange County,11361878,1171059232,;chloe moriondo,49351172,1418610698,;Underscores,11926479,1204838812,;Bella Kay,338703121,1706434165,;Tiffany Day,14582191,1125468067,;wave to earth,72302562,,;Mia Wray,6004138,,;Claud,94919,1379788306,;Dora Jar,107434742,,;Jimena Amarillo,73108432,,;Adult Mom,5963978,,;Davaidasha,125739242,1556818514,;Sarah Kinsley,51586882,1436737349,;The Scary Jokes,14793359,,;Jaune Emma,91854242,1643962384,;Urika's Bedroom,209219627,,;Ayleen Valentine,56680852,1448180706,;The Curfew,1271611,,;Cyberbully Mom Club,7019341,,;X-Cetra,189263467,,;feelings club,49403832,,;Chris Laurent,4681340,,;Julie Ragbeer,200667817,,;Patrick Moon Bird,51841492,1437455469,;Raccoon Lagoon,14597921,1373213144,;Coolhandtrew,14899879,,;Lizzy Price,280944051,,
digicore|Jane Remover,170234767,1448393745,2010.2020;glaive,7411938,1465672438,2020;SLAYR,121652122,,2020;Lucy Bedroque,257057412,1734729660,2020
nativeamericanhiph|Anybody Killa,1575820,,2000.2010.2020
vocaljazz|Helen Merrill,71266,1451079536,;Diane Schuur,8445,75211,;Cecile McLorin Salvant,4537778,618794432,;Cheryl Bentyne,423366,1222837,;Lorez Alexandria,133116,,;Buddy Stewart,316534,,;Janis Siegel,2595,18066614,;Jackie Allen,244430,,;Rebecca Kilgore,486761,,;Sachal Vasandani,459709,,;Mary Stallings,185950,,;Amy London,1263518,,;Lisa Sokolov,425149,,
atlantahiphop|YoungBloodZ,7970,291418,1990.2000.2010.2020;Shawty Lo,1210408,,2000.2010.2020;Drumma Boy,2068151,,2000.2010.2020;Rich Amiri,79197392,1488752057,2010.2020;Young Scooter,4076730,418519650,2000.2010.2020;Big Gipp,283582,,1990.2000.2010.2020;I-20,16196,,1990.2000.2010.2020;Shop Boyz,13281,,2000.2010.2020;Kilo Ali,317365,,1990.2000.2010.2020;Anycia,183174697,,2010.2020;KarrahBooo,221649105,,2010.2020;Hunxho,12955815,,2010.2020;Belly Gang Kushington,196349247,,2000.2010.2020;21 Lil Harold,49208912,,2010.2020
brooklyndrill|Lola Brooke,13090889,,;22Gz,12539116,1242916000,;Sheff G,12778971,1256680782,;Casanova,70013572,,;J.I the Prince of N.Y,12366010,1230121001,;Rah Swish,15243739,,;Bizzy Banks,74393902,1480643933,;Eli Fross,59640152,,
chicanopunk|Cruzados,456842,,
chicagohiphop|Young Chop,1378319,,;Lil Speedy,61341832,,
dmvhiphop|Logic,72660,30865945,;Wale,281561,129335935,;Brent Faiyaz,7397124,,;Shy Glizzy,4312707,284167607,;Fat Trel,1040448,,
livetronica|Zilla,90271,,2000.2010.2020
newmexicomusic|Al Hurricane,407569,,;Freddie Brown,126599,,
pluggnb|Summrs,13807305,,2010.2020;Tana,1445910,1477540355,2010.2020
sass|The Color Of Violence,316002,,2000.2010.2020;The Stiletto Formal,15930,,2000.2010.2020;Hetta,12943811,,2010.2020
chicagodrill|Young Chop,1378319,,2010.2020
collegiateacappell|Northwestern Undertones,1109601,,;The Hangovers,13991,,
crackrocksteady|Leftöver Crack,6956,,1990.2000.2010.2020;Choking Victim,3679,,1990.2000.2010.2020
christianrb|Erica Campbell,4471646,,;Tina Campbell,4703187,,;21:03,129615,,
nerdfolk|The Doubleclicks,1707006,459749363,2010.2020
neonpoppunk|Forever The Sickest Kids,74379,,2000.2010.2020;Runner Runner,402454,,2000.2010.2020
scamrap|BabyTron,68856692,1473692829,;Punchmade Dev,137535552,1574140592,;Teejayx6,13820889,,
gaitazuliana|Betulio Medina,1277639,,;Maracaibo 15,1268644,,;Ricardo Cepeda,1277638,,;Nelson Romero,7404550,,;Barrio Obrero de Cabimas,4100886,,;Santo Ruidos,393112741,6822546044,
maskandi|Okmalumkoolkat,5009299,398365698,;Imithente,65849,212904927,
zimbabweanhiphop|Tryt,173978887,1630648656,`.split(`
`).filter(Boolean).map(e=>{let[t,n]=e.split(`|`);return[t,n.split(`;`).map(e=>{let[t,n,r,i]=e.split(`,`);return{n:t,dz:+n,am:r?+r:null,dec:i?i.split(`.`).map(Number):[]}})]})),Qn=`
tallava|Tallava|AL|Albanie|20.05,41.13|roots|—||||
albanianhiphop|Hip-hop albanais|AL|Albanie|20.54,41.42|hiphop|—||||
zamba|Zamba|AR|Argentine|-60.95,-34.58|roots|—||||
cuarteto|Cuarteto|AR|Córdoba|-64,-32|pop|1940–||||
argentineheavymeta|Heavy metal argentin|AR|Argentine|-58.92,-35|rock|—||||
argentinepunk|Punk argentin|AR|Argentine|-64.35,-33.12|rock|—||||
austrianhiphop|Hip-hop autrichien|AT|Autriche|14.11,47.59|hiphop|—||||
unblackmetal|Unblack metal|AU|Australie|144.24,-37.6|rock|1992–||||
plunderphonics|Plunderphonics|AU|Australie|151.22,-33.4|pop|—||||
australianhiphop|Rap australien|AU|Australie|150.42,-34.36|hiphop|1982–||||
melbournebounce|Melbourne bounce|AU|Melbourne|145.01,-37.35|hiphop|2011–||||
deepfunk|Deep funk|AU|Australie|116.26,-32.27|soul|—||||
australianjazz|Australian jazz|AU|Australie|145.43,-37.03|jazz|—||||
australianhardcore|Australian hardcore|AU|Australie|153.36,-29.44|rock|—||||
australianindieroc|Australian indie rock|AU|Australie|138.6,-34.93|rock|—||||
australianska|Australian ska|AU|Australie|150.72,-33.64|roots|—||||
australianthrashme|Australian thrash metal|AU|Australie|150.19,-33.53|rock|—||||
balkanfolkmusic|Musique traditionnelle des Balkans|BA|Bosnie-Herzégovine|17.77,43.83|roots|—||||
bosnianrootmusic|Bosnian root music|BA|Bosnie-Herzégovine|17.85,44.31|roots|—||||
bangladeshihiphop|Hip-hop au Bangladesh|BD|Bangladesh|90.23,23.89|hiphop|—||||
belgianjazz|Jazz belge|BE|Belgique|5.31,50.49|jazz|—||||
belgianrock|Rock belge|BE|Belgique|5.31,50.02|rock|—||||
acidcore|Acidcore|BE|Belgique|5.29,51.09|electro|1991–||||
belgianhardcoretec|Techno hardcore belge|BE|Belgique|5.97,50.31|electro|1990–||||
bulgarianhiphop|Hip-hop bulgare|BG|Bulgarie|25.21,42.77|hiphop|—||||
frevo|Frevo|BR|Brésil|-56,-28.66|pop|—||||
baiao|Baion|BR|Brésil|-46.1,-22.83|pop|—||||
maracatu|Maracatu|BR|Brésil|-35.24,-7.75|roots|—||||
brega|Brega|BR|Brésil|-60.02,-3.12|pop|—||||
carimbo|Carimbo|BR|Brésil|-47.4,-22.87|pop|—||||
sambareggae|Samba-reggae|BR|Bahia|-41.69,-12.52|latin|1987–||||
sambarock|Samba rock|BR|São Paulo|-46.9,-23.16|rock|1967–||||
sambass|Sambass|BR|Brésil|-55.96,-28.2|latin|2001–||||
funkmelody|Funk melody|BR|Rio de Janeiro|-43.34,-22.42|soul|1991–||||
funkostentacao|Funk ostentação|BR|São Paulo|-47.16,-23.6|soul|2008–||||
braziliangauchomus|Gaúcho (musique)|BR|Brésil|-51.23,-30.03|pop|—||||
sambajazz|Samba jazz|BR|Brésil|-42.94,-21.12|jazz|—||||
arrocha|Arrocha|BR|Brésil|-52.34,-31.77|pop|—||||
brazilianpunkrock|Punk brésilien|BR|Brésil|-59.9,-3.57|rock|—||||
pagodebaiano|Pagode baiano|BR|Salvador|-38.99,-13.05|latin|1995–||||
sambaenredo|Samba do enredo|BR|Brésil|-44,-22.44|latin|—||||
sambaderoda|Samba de roda|BR|Brésil|-35.33,-8.2|latin|—||||
arrochadeira|Arrochadeira|BR|Brésil|-52.82,-31.54|pop|2010–||||
brazilianbass|Brazilian bass|BR|Brésil|-43.26,-20.76|electro|2012–||||
bregafunk|Brega funk|BR|Brésil|-51.01,-29.61|soul|2011–||||
brazilianhiphop|Hip-hop au Brésil|BR|Brésil|-35.64,-7.43|hiphop|—||||
brazilianthrashmet|Brazilian thrash metal|BR|Brésil|-49.74,-16.61|rock|—||||
bregapop|Brega pop|BR|Belém|-48.76,-1.84|pop|1990–||||
coco|Coco|BR|Brésil|-52.04,-31.38|pop|—||||
jovemguarda|Jovem Guarda|BR|Brésil|-59.51,-3.35|rock|—||||
rodadesamba|Roda de samba|BR|Brésil|-43.06,-21.91|latin|—||||
sertanejouniversit|Sertanejo universitário|BR|Brésil|-43.74,-21.06|latin|—||||
forropedeserra|Forró pé de serra|BR|Brésil|-52.31,-30.98|latin|—||||
brazilianrapgeek|Brazilian rap geek|BR|Brésil|-49.47,-16.24|hiphop|—||||
gauchorock|Rock gaúcho|BR|Brésil|-50.2,-16.73|rock|—||||
canadianhiphop|Hip-hop canadien|CA|Toronto|-79.95,43.89|hiphop|—||||
canadianrock|Rock canadien|CA|Canada|-123.11,49.26|rock|—||||
canadianblues|Canadian blues|CA|Canada|-79.33,44.41|roots|—||||
swisshiphop|Hip-hop suisse|CH|Suisse|8.21,46.8|hiphop|—||||
himenetarava|Himene tarava|CK|Îles Cook|-159.79,-21.22|roots|—||||
cumbiaboliviana|Cumbia bolivienne|CL|Chili|-70.82,-33.88|latin|—||||
chileancumbia|Cumbia chilienne|CL|Chili|-71.55,-33.02|latin|—||||
chineseopera|Opéra chinois|CN|Chine|104.06,30.66|art|—||||
cpop|C-pop|CN|Chine|115.97,40.26|pop|—||||
chinesehiphop|Hip-hop chinois|CN|Chine|103.54,30.76|hiphop|1995–||||
jazzinchina|Jazz in China|CN|Chine|120.93,31.17|jazz|—||||
porro|Porro (musique)|CO|Colombie|-73.08,3.9|pop|1950–||||
colombianrock|Rock colombien|CO|Colombie|-72.85,4.3|rock|—||||
musicapopularcolom|Musique populaire colombienne|CO|Colombie|-72.47,3.87|pop|—||||
colombianhiphop|Colombian hip-hop|CO|Colombie|-72.59,3.34|hiphop|—||||
trova2|Trova|CU|Cuba|-75.73,20.48|pop|1900–||||
czechhiphop|Czech hip hop|CZ|Tchéquie|15.32,49.74|hiphop|—||||
czechrock|Rock tchèque|CZ|Tchéquie|16.02,49.86|rock|—||||
trance|Trance|DE|Allemagne|11.57,48.14|electro|1988–||||
folkmetal|Folk metal|DE|Allemagne|12.36,51.82|rock|1991–||||
neuedeutscheharte|Neue Deutsche Härte|DE|Allemagne|11.08,49.45|rock|1990–||||
hardcore|Hardcore techno|DE|Francfort-sur-le-Main|8.39,50.54|electro|1989–||||
minnesang|Minnesang|DE|Allemagne|13.51,52.04|art|—||||
breakcore|Breakcore|DE|Allemagne|10.39,49.58|electro|1994–||||
minimaltechno|Techno minimale|DE|Allemagne|14.03,51.51|electro|1991–||||
hardtrance|Hard trance|DE|Allemagne|7.64,51.12|electro|1992–||||
electroindustrial|Électro-indus|DE|Allemagne|11,49.92|electro|1985–||||
pornogrind|Pornogrind|DE|Allemagne|9.43,53.23|rock|1988–||||
digitalhardcore|Digital hardcore|DE|Allemagne|10.11,52.98|rock|1992–||||
aggrotech|Aggrotech|DE|Allemagne|7.43,52.16|electro|1993–||||
handsup|Handsup|DE|Allemagne|8.44,49.48|electro|2001–||||
berlinschoolofelec|Berlin School|DE|Berlin|12.7,52.66|electro|1974–||||
germanopera|Opéra allemand|DE|Allemagne|11.81,48.58|art|—||||
germanrock|Rock allemand|DE|Allemagne|10.09,50.04|rock|1970–||||
dubtechno|Dub techno|DE|Berlin|12.76,52.21|electro|1993–||||
teutonicthrashmeta|Thrash metal allemand|DE|Allemagne|10.85,53.12|rock|—||||
medievalfolkrock|Medieval rock|DE|Allemagne|11.08,50.63|rock|1972–||||
powernoise|Power noise|DE|Allemagne|9.13,49.58|rock|1981–||||
guggenmusik|Guggenmusik|DE|Allemagne|10.92,48.29|pop|—||||
neuedeutschetodesk|Neue Deutsche Todeskunst|DE|Allemagne|7.66,50.64|rock|—||||
germanjazz|Jazz en Allemagne|DE|Allemagne|8.28,51.32|jazz|—||||
germanpunk|Punk allemand|DE|Allemagne|9.53,49.19|rock|1975–||||
hardtechno|Hardtechno|DE|Francfort-sur-le-Main|9.4,50.16|electro|—||||
volkstumlichemusik|Volkstümliche Musik|DE|Allemagne|11.52,49|pop|1975–||||
darkrock|Dark rock|DE|Allemagne|11.64,50.1|rock|—||||
bubblegumdance|Bubblegum dance|DK|Danemark|9.35,56.23|pop|1995–||||
danishrock|Rock danois|DK|Danemark|10,56.52|rock|—||||
bouyon|Bouyon|DM|Roseau|-61.38,15.3|pop|1988–||||
dominicanrock|Rock dominicain|DO|République dominicaine|-70.51,18.9|rock|—||||
algerianhiphop|Hip-hop algérien|DZ|Algérie|8.12,35.4|hiphop|1988–||||
estonianrock|Rock estonien|EE|Estonie|25.84,58.68|rock|—||||
egyptianhiphop|Egyptian hip-hop|EG|Égypte|29.88,26.46|hiphop|—||||
techhouse|Tech house|ES|Ibiza|1.43,38.98|electro|1993–||||
sevillanas|Sevillanas|ES|Espagne|1.7,41.71|roots|—||||
balearicbeat|Balearic beat|ES|Ibiza|0.92,39.22|electro|1987–||||
copla|Copla|ES|Espagne|1.84,41|roots|—||||
makina|Makina|ES|Valence|-0.38,39.47|electro|1995–||||
novacanco|Nova Cançó|ES|Espagne|1.27,41.32|pop|—||||
catalanrock|Catalan rock|ES|Espagne|-0.48,38.35|rock|—||||
spanishhiphop|Hip-hop espagnol|ES|Espagne|0.77,41.59|hiphop|—||||
flamencorock|Rock andalou|ES|Andalousie|-6.25,37.79|rock|—||||
spanishjazz|Jazz espagnol|ES|Espagne|2.65,39.57|jazz|—||||
spanishrock|Rock espagnol|ES|Espagne|2.54,40.02|rock|—||||
cancionmelodica|Chanson mélodique|ES|Espagne|1.91,40.55|pop|1930–||||
basquerock|Rock basque|ES|Espagne|2.05,39.49|rock|—||||
spanishprogressive|Rock progressif en Espagne|ES|Espagne|1.19,40.87|rock|—||||
humppa|Humppa|FI|Finlande|25.17,60.62|pop|—||||
rautalanka|Rautalanka|FI|Finlande|24.15,60.42|rock|—||||
finnishhiphop|Hip-hop finlandais|FI|Finlande|26.09,60.7|hiphop|—||||
finnishjazz|Finnish jazz|FI|Finlande|26.69,60.35|jazz|—||||
blackgaze|Blackgaze|FR|France|1.82,48.49|rock|2003–||||
frenchopera|Opéra français|FR|France|1.58,48.06|art|—||||
frenchcore|Frenchcore|FR|France|0.98,48.36|electro|1997–||||
zeuhl|Zeuhl|FR|France|-0.58,44.84|pop|1970–||||
nouvellechanson|Nouvelle scène française|FR|France|-0.68,45.3|latin|—||||
frenchrock|Rock français|FR|France|4.83,45.77|rock|1955–||||
frenchjazz|Jazz français|FR|France|3.1,47.78|jazz|—||||
rockidentitairefra|Rock identitaire français|FR|France|3.41,48.31|rock|—||||
popurbaine|Pop urbaine|FR|France|3.84,47.85|pop|—||||
frenchpunk|Punk français|FR|France|1.44,43.6|rock|—||||
kaneka|Kaneka|FR|France|2.04,47.3|pop|1984–||||
azonto|Azonto|GH|Ghana|-1.22,7.95|pop|2000–||||
greekrock|Rock grec|GR|Grèce|21.41,38.63|rock|—||||
greekhiphop|Hip-hop grec|GR|Grèce|23.16,38.27|hiphop|—||||
neokyma|Neo kyma|GR|Grèce|23.18,38.72|pop|1965–||||
greekpunk|Greek punk|GR|Grèce|24.08,38.53|rock|—||||
nisiotika|Nisiotika|GR|Grèce|23.47,39.11|roots|—||||
guatemalanrock|Rock guatémaltèque|GT|Guatemala|-90.37,15.69|rock|—||||
hongkonghiphop|Hip-hop de Hong-Kong|HK|R.A.S. chinoise de Hong Kong|114.67,22.3|hiphop|1990–||||
puntarock|Punta rock|HN|Honduras|-88.03,15.51|rock|1978–||||
croatianrock|Rock croate|HR|Croatie|16.42,45.16|rock|—||||
croatianhiphop|Croatian hip hop|HR|Croatie|16.98,44.92|hiphop|—||||
twoubadou|Twoubadou|HT|Haïti|-72.69,19.45|pop|—||||
haitianhiphop|Hip-hop haïtien|HT|Haïti|-72.45,19|hiphop|—||||
haitiangospel|Haitian Gospel|HT|Haïti|-73.37,18.47|soul|—||||
budapestindiemusic|Budapest indie music scene|HU|Hongrie|20.01,47.07|rock|—||||
hungarianhiphop|Hungarian hip hop|HU|Hongrie|19.88,47.67|hiphop|—||||
hungarianmetal|Hungarian metal|HU|Hongrie|20.39,46.64|rock|—||||
hungarianpop|Hungarian pop|HU|Hongrie|20.56,47.5|pop|—||||
campursari|Campursari|ID|Indonésie|106.74,-5.72|pop|—||||
funkot|Funkot|ID|Indonésie|106.24,-6.33|soul|1999–||||
popkreatif|Pop kreatif|ID|Indonésie|106.03,-5.83|pop|—||||
koplo|Koplo|ID|Java oriental|112.5,-7.7|pop|—||||
indonesianrock|Indonesian rock|ID|Indonésie|106.87,-5.2|rock|—||||
indonesianhiphop|Hip-hop indonésien|ID|Indonésie|110.43,-7.3|hiphop|—||||
celticmetal|Metal celtique|IE|Irlande|-8.24,55.05|rock|1994–||||
seannossinging|Chant sean-nós|IE|Irlande|-10.22,51.95|roots|—||||
irishrebelsong|Musique rebelle irlandaise|IE|Irlande|-7.67,54.72|roots|—||||
countryandirish|Country and Irish|IE|Irlande|-8.84,53.73|roots|1964–||||
irishfiddle|Irish fiddle|IE|Irlande|-8.22,53.09|pop|—||||
irishhiphop|Irish hip hop|IE|Irlande|-8.79,52.73|hiphop|—||||
psychedelictrance|Trance psychédélique|IL|Israël|34.57,31.61|electro|1992–||||
nitzhonot|Nitzhonot|IL|Israël|35.17,31.1|electro|1998–||||
israelihiphop|Israeli hip hop|IL|Israël|35.28,30.64|hiphop|—||||
bhajan|Bhajan|IN|Inde|73.2,22.3|pop|—||||
khyal|Khyal|IN|Inde|81.85,25.45|art|—||||
christiancountrymu|Musique country chrétienne|IN|Inde|88.04,22.22|soul|—||||
desihiphop|Desi hip hop|IN|Sous-continent indien|76.97,22.21|hiphop|2002–||||
indianrock|Indian rock|IN|Inde|78.47,17.36|rock|1965–||||
iraqihiphop|Hip-hop irakien|IQ|Irak|43.77,33.01|hiphop|—||||
iranianpop|Iranian pop|IR|Iran|51.9,35.48|pop|—||||
iranianrock|Iranian rock|IR|Iran|48.68,31.32|rock|—||||
icelandicrockmusic|Rock islandais|IS|Islande|-18.58,65|rock|—||||
icelandichiphop|Hip-hop islandais|IS|Islande|-17.48,64.96|hiphop|—||||
oratorio|Oratorio|IT|Italie|9.43,45.03|art|1700–||||
eurobeat|Eurobeat|IT|Italie|11.25,43.77|electro|1988–||||
dreamtrance|Dream house|IT|Italie|9.86,44.61|electro|1994–||||
italianopera|Opéra italien|IT|Italie|8.9,43.8|art|—||||
italianjazz|Jazz italien|IT|Italie|11.66,44.14|jazz|—||||
trallalero|Trallalero|IT|Italie|10.48,45.09|roots|—||||
italianhardcorepun|Punk hardcore italien|IT|Italie|10.8,45.74|rock|—||||
italianoccultpsych|Italian occult psychedelia|IT|Italie|11.09,45.24|rock|—||||
rootsreggae|Roots reggae|JM|Jamaïque|-77.15,18.35|roots|1968–||||
reggaefusion|Reggae fusion|JM|Jamaïque|-77.25,17.81|roots|1985–||||
dubpoetry|Poésie dub|JM|Jamaïque|-77.59,18.16|roots|1975–||||
earlyreggae|Early reggae|JM|Jamaïque|-78.07,18.15|roots|1965–||||
gospelreggae|Reggae gospel|JM|Jamaïque|-77.54,18.63|soul|1968–||||
chiptune|Chiptune|JP|Japon|139.25,35.3|electro|1978–||||
kawaiimetal|Kawaii metal|JP|Japon|141.35,43.06|rock|2010–||||
kayokyoku|Kayōkyoku|JP|Japon|139.67,36.33|pop|1950–||||
denpasong|Denpa|JP|Tokyo|139.26,36.02|pop|1992–||||
jcore|J-core|JP|Japon|135.21,35.25|electro|—||||
osharekei|Oshare kei|JP|Japon|137.38,34.83|rock|2001–||||
ryukoka|Ryūkōka|JP|Japon|138.77,36.31|pop|—||||
japanesereggae|Japanese reggae|JP|Japon|136.91,35.18|roots|—||||
japanesemetal|Japanese metal|JP|Japon|138.57,35.66|rock|—||||
japanesehardcore|Punk hardcore japonais|JP|Japon|137.97,36.24|rock|—||||
japaneseska|Japanese ska|JP|Japon|139.47,36.95|roots|—||||
japanesepunkrock|J-punk|JP|Japon|138.02,35.53|rock|—||||
kenyanhiphop|Hip-hop kényan|KE|Nairobi|36.57,-0.89|hiphop|1990–||||
cambodianrock|Cambodian rock|KH|Phnom Penh|104.9,12.01|rock|—||||
koreanrock|Korean rock|KR|Corée du Sud|126.6,37.16|rock|—||||
modernrock|Modern rock|KR|Corée du Sud|127.57,37.52|rock|—||||
laopop|L-pop|LA|Laos|103.78,18.49|pop|—||||
slaphouse|Slap House|LT|Lituanie|23.9,55.32|electro|2017–||||
lithuanianrock|Rock lituanien|LT|Lituanie|24.72,55.3|rock|—||||
latvianrock|Latvian rock|LV|Lettonie|24.92,56.86|rock|—||||
macedonianhiphop|Macedonian hip hop|MK|Macédoine du Nord|22.04,41.95|hiphop|—||||
burmesehiphop|Burmese hip hop|MM|Myanmar (Birmanie)|96.49,21.15|hiphop|—||||
mongolianhiphop|Rap mongol|MN|Mongolie|103.12,46.96|hiphop|—||||
ranchera|Ranchera|MX|Mexique|-105.22,20.64|latin|1930–||||
corrido|Corrido|MX|Mexique|-116.03,32.69|roots|—||||
huapango|Huapango|MX|Mexique|-109,25.79|pop|—||||
grupera|Grupera|MX|Mexique|-100.93,21.16|pop|1970–||||
duranguense|Pasito duranguense|MX|Durango|-104.91,24.93|pop|—||||
quebradita|Quebradita|MX|Mexique|-104.76,20.48|latin|—||||
nortenosax|Norteño-sax|MX|Mexique|-101.43,21.12|latin|—||||
mexicanhiphop|Hip-hop mexicain|MX|Mexique|-116.81,31.78|hiphop|—||||
mexicanpop|Mexican pop|MX|Mexique|-101.25,21.68|pop|—||||
sierrena|Musique sierreña mexicaine|MX|Mexique|-108.62,26.42|latin|—||||
technobanda|Technobanda|MX|Mexique|-108.22,26.71|electro|—||||
tamborazo|Músique de tambora|MX|Mexique|-100.73,21.73|roots|—||||
nasheed|Nachîd|MY|Malaisie|102.16,2.76|pop|—||||
rockkapak|Rock kapak|MY|Malaisie|102.59,3.38|rock|1987–||||
malaysianhiphop|Malaysian hip hop|MY|Kuala Lumpur|102.15,3.26|hiphop|—||||
upliftingtrance|Uplifting trance|NL|Pays-Bas|5.63,52.28|electro|1996–||||
dutchjazz|Jazz néerlandais|NL|Pays-Bas|6.2,51.97|jazz|—||||
levenslied|Levenslied|NL|Pays-Bas|6.49,52.58|electro|1908–||||
dutchhiphop|Hip hop néerlandais|NL|Pays-Bas|6.41,53.06|hiphop|—||||
dutchrock|Rock néerlandais|NL|Pays-Bas|6.2,51.51|rock|—||||
dutchpunk|Punk néerlandais|NL|Pays-Bas|7.24,52.61|rock|—||||
blackmetal2|Black metal|NO|Norvège|11.18,60.34|rock|1985–||||
joik|Joik|NO|Norvège|12.01,60.54|pop|—||||
symphonicblackmeta|Black metal symphonique|NO|Norvège|10.52,60.66|rock|1990–||||
nightcore|Nightcore|NO|Norvège|5.2,60.85|electro|2002–||||
cybermetal|Cyber Metal|NO|Norvège|10.4,63.44|rock|1995–||||
norwegianrock|Rock norvégien|NO|Norvège|11.44,63.48|rock|—||||
russmusic|Russemusikk|NO|Norvège méridionale|9,61|electro|—||||
tromstechnoscene|Tromsø techno scene|NO|Norvège|6.55,60.38|electro|—||||
dohori|Dohori|NP|Népal|83.95,28.26|roots|—||||
kapahaka|Kapa haka|NZ|Nouvelle-Zélande|170.61,-43.95|pop|—||||
newzealandrockmusi|Rock néo-zélandais|NZ|Nouvelle-Zélande|171.1,-44.25|rock|—||||
huayno|Huayno|PE|Pérou|-77.1,-11.6|roots|—||||
marinera|Marinera|PE|Pérou|-76.97,-6.03|pop|—||||
musicacriolla|Música criolla|PE|Pérou|-76.61,-11.86|pop|—||||
peruviancumbia|Cumbia péruvienne|PE|Pérou|-77.87,-6.23|latin|1968–||||
peruvianrock|Rock péruvien|PE|Pérou|-79.87,-6.88|rock|—||||
manilasound|Manila sound|PH|Manille|120.82,15.04|rock|1975–||||
pinoyrock|Pinoy rock|PH|Grand Manille|121.47,14.66|rock|—||||
kundiman|Kundiman|PH|Philippines|121,13.83|roots|—||||
bangladeshirock|Bangladeshi rock|PK|Pakistan|69.17,29.88|rock|—||||
pakistanirock|Pakistani rock|PK|Pakistan|69.53,29.53|rock|—||||
pakistanihiphop|Pakistani hip hop|PK|Pakistan|69.74,30.44|hiphop|—||||
seashanty|Chant de marins|PL|Pologne|17.02,52.09|pop|—||||
sungpoetry|Poésie chantée|PL|Pologne|16.01,53.53|pop|—||||
polishhiphop|Hip-hop polonais|PL|Pologne|22.7,51.23|hiphop|—||||
polishrockmusic|Polish rock music|PL|Pologne|19.47,51.75|rock|—||||
polishreggae|Polish reggae|PL|Pologne|22.42,51.67|roots|—||||
cantealentejano|Cante alentejano|PT|Portugal|-9.43,39.27|roots|—||||
portugueserock|Rock portugais|PT|Portugal|-8.23,39.01|rock|—||||
hiphoptuga|Hip hop Tuga|PT|Almada|-8.57,38.63|hiphop|1992–||||
coimbrafado|Fado de Coimbra|PT|Portugal|-9.11,39.89|roots|1925–||||
paraguayanpolka|Polka paraguayenne|PY|Paraguay|-58.44,-23.21|roots|—||||
manele|Manele|RO|Roumanie|26.02,44.94|roots|1995–||||
romanianfolkmusic|Romanian folk music|RO|Transylvanie|23.58,46.77|roots|—||||
popcornmusic|Popcorn music|RO|Roumanie|23.33,45.38|electro|2007–||||
romanianhiphop|Rap et hip-hop roumain|RO|Roumanie|25.38,44.85|hiphop|—||||
romanianrock|Muzică rock românească|RO|Roumanie|25.57,45.31|rock|—||||
balkanbrass|Balkan brass|RS|Serbie|21.73,43.01|roots|—||||
hardbass|Hardbass|RU|Saint-Pétersbourg|30.57,60.4|electro|2001–||||
russianromance|Russian romance|RU|Russie|39.71,47.22|pop|1900–||||
russianjazz|Russian jazz|RU|Russie|39.63,47.69|jazz|—||||
vikingmetal|Viking metal|SE|Suède|18.82,59.63|rock|1980–||||
martialindustrial|Martial industrial|SE|Suède|11.93,58.17|electro|1980–||||
swedishdeathmetal|Swedish death metal|SE|Suède|17.31,60.14|rock|—||||
skweee|Skweee|SE|Suède|13.21,56.01|electro|2005–||||
progg|Progg|SE|Suède|17.5,59.69|rock|1968–||||
epadunk|Epadunk|SE|Suède|18.05,60.4|electro|—||||
swedishhiphop|Hip-hop suédois|SE|Suède|16.38,60.1|hiphop|—||||
swedishpunk|Punk suédois|SE|Suède|13.26,57.99|rock|—||||
slovenianhiphop|Hip-hop slovène|SI|Slovénie|14.99,45.7|hiphop|—||||
slovakhiphop|Slovak hip hop|SK|Slovaquie|19.47,48.71|hiphop|—||||
kaseko|Kaseko|SR|Paramaribo|-55.17,5.87|pop|—||||
baithakgana|Baithak gana|SR|Suriname|-55.44,5.49|pop|1965–||||
cumbiasalvadorena|Cumbia salvadorienne|SV|Salvador|-88.87,13.74|latin|—||||
thaipop|Musique string|TH|Thaïlande|100.52,13.75|pop|1960–||||
thairock|Rock thaïlandais|TH|Thaïlande|100.41,14.2|rock|—||||
thaihiphop|Thai hip hop|TH|Thaïlande|101.08,14.02|hiphop|—||||
ottomanclassicalmu|Ottoman classical music|TR|Turquie|29.17,40.57|art|—||||
turkishhiphop|Hip-hop turc|TR|Turquie|35.33,36.99|hiphop|—||||
bozlak|Bozlak|TR|Turquie|32.84,39.94|pop|—||||
taiwaneserock|Taiwanese rock|TW|Taïwan|120.96,23.75|rock|—||||
tanzanianhiphop|Tanzanian hip hop|TZ|Tanzanie|34.79,-6.27|hiphop|—||||
ukrainianrock|Rock ukrainien|UA|Ukraine|31.32,49.2|rock|—||||
ukrainianhiphop|Ukrainian hip hop|UA|Ukraine|31.83,49.52|hiphop|—||||
ukrainianpop|Ukrainian pop|UA|Ukraine|31.61,48.77|pop|—||||
ukrainianmetal|Heavy metal ukrainien|UA|Ukraine|32.31,48.62|rock|—||||
popmusic|Pop|UK|Royaume-Uni|-4.39,55.4|pop|1950–||||
progressiverock|Rock progressif|UK|Royaume-Uni|-2.37,54.05|rock|1967–||||
newwave|New wave|UK|Royaume-Uni|-3.2,50.99|rock|1976–||||
bluesrock|Blues rock|UK|Royaume-Uni|-0.21,53.13|rock|1960–||||
doommetal|Doom metal|UK|Royaume-Uni|-2.22,54.51|rock|1980–||||
gothicmetal|Metal gothique|UK|Royaume-Uni|-3.63,53.65|rock|1990–||||
ambientmusic|Ambient|UK|Royaume-Uni|-3.59,54.1|electro|1967–||||
glamrock|Glam rock|UK|Royaume-Uni|-2.71,52.39|rock|1969–||||
gothicrock|Rock gothique|UK|Royaume-Uni|-0.86,54.4|rock|1979–||||
synthpop|Synth-pop|UK|Royaume-Uni|-0.7,52.43|electro|1972–||||
artrock|Art rock|UK|Royaume-Uni|-2.99,54.59|rock|1968–||||
grindcore|Grindcore|UK|Royaume-Uni|-3.22,52.81|rock|1985–||||
speedmetal|Speed metal|UK|Royaume-Uni|-1.61,54.98|rock|1978–||||
britishinvasion|British Invasion|UK|Royaume-Uni|-3.77,54.88|pop|—||||
industrialmusic|Musique industrielle|UK|Royaume-Uni|-4.7,54.88|electro|1975–||||
electronicrock|Rock électronique|UK|Royaume-Uni|-3.82,51.24|electro|1965–||||
oi|Oi!|UK|East London|-0.59,51.98|pop|1977–||||
electropop|Electropop|UK|Royaume-Uni|0.98,52.34|electro|1978–||||
breakbeat|Breakbeat|UK|Royaume-Uni|-4.18,53.29|electro|1987–||||
newromantic|Nouveaux Romantiques|UK|Royaume-Uni|-0.65,53.58|art|1979–||||
spacerock|Space rock|UK|Royaume-Uni|-2.77,55.05|rock|1968–||||
anarchopunk|Anarcho-punk|UK|Royaume-Uni|1.57,52.66|rock|1976–||||
djent|Djent|UK|Royaume-Uni|-2.26,55.4|rock|1995–||||
industrialrock|Rock industriel|UK|Royaume-Uni|-4.02,52.8|electro|1976–||||
jungle|Jungle|UK|Royaume-Uni|-4.82,53.01|electro|1987–||||
synthwave|Synthwave|UK|Royaume-Uni|-4.41,53.92|electro|2005–||||
deathdoom|Death-doom|UK|Royaume-Uni|-3.57,55.43|rock|1992–||||
canterburyscene|École de Canterbury|UK|Canterbury|1.08,51.28|rock|1968–||||
folkpunk|Punk folk|UK|Royaume-Uni|-2.89,51.95|rock|1985–||||
happyhardcore|Happy hardcore|UK|Royaume-Uni|-1.94,51.95|rock|1992–||||
celticpunk|Punk celtique|UK|Londres|0.16,51.98|rock|1984–||||
hinrg|Hi-NRG|UK|Royaume-Uni|0.13,53.82|soul|1978–||||
musichall|Music-hall|UK|Royaume-Uni|-3.8,51.72|pop|—||||
progressivehouse|House progressive|UK|Royaume-Uni|0.43,53.4|electro|1990–||||
pubrock|Pub rock|UK|Londres|-1.81,51.46|rock|1972–||||
bigbeat|Big beat|UK|Londres|-0.06,52.69|electro|1992–||||
folktronica|Folktronica|UK|Royaume-Uni|1.2,53.45|roots|1993–||||
goregrind|Goregrind|UK|Royaume-Uni|-5.05,53.65|rock|1988–||||
alternativedance|Indie dance|UK|Royaume-Uni|-5.56,51.6|rock|1985–||||
dbeat|D-beat|UK|Royaume-Uni|-0.11,54.29|rock|1980–||||
loungemusic|Lounge|UK|Royaume-Uni|-1.14,55.39|pop|1950–||||
electronicore|Electronicore|UK|Royaume-Uni|-5.59,53.04|electro|2000–||||
ragarock|Raga rock|UK|Royaume-Uni|-4.44,54.43|rock|1965–||||
sophistipop|Sophisti-pop|UK|Royaume-Uni|-5.2,55.42|pop|1985–||||
artpop|Art pop|UK|Royaume-Uni|-2.45,52.81|pop|1955–||||
britishblues|British blues boom|UK|Royaume-Uni|-5.73,54.06|roots|1958–||||
etherealwave|Heavenly voices|UK|Royaume-Uni|-5.32,54.52|rock|1982–||||
liquiddrumandbass|Drum and bass liquide|UK|Royaume-Uni|-2.89,55.71|soul|1998–||||
ambienthouse|Ambient house|UK|Royaume-Uni|1.72,53.12|electro|1988–||||
boogierock|Boogie rock|UK|Royaume-Uni|-1.79,55.93|rock|1968–||||
funkyhouse|Funky house|UK|Royaume-Uni|-5.93,52.62|soul|1993–||||
streetpunk|Street punk|UK|Royaume-Uni|-0.34,54.76|rock|1982–||||
futurehouse|Future house|UK|Royaume-Uni|1.22,54.55|electro|2013–||||
hardhouse|Hard house|UK|Royaume-Uni|-4.81,52.51|electro|1992–||||
newrave|New rave|UK|Royaume-Uni|-5.1,52.01|rock|2003–||||
powerelectronics|Power electronics|UK|Royaume-Uni|-5.89,52.17|electro|1980–||||
tweepop|Twee pop|UK|Royaume-Uni|-5.49,54.98|pop|1985–||||
darkstep|Darkstep|UK|Royaume-Uni|-0.29,55.25|electro|1997–||||
bassline|Bassline|UK|Birmingham|-1.34,52.85|electro|1999–||||
speedgarage|Speed garage|UK|Royaume-Uni|1.66,53.93|electro|1994–||||
modrevival|Mod revival|UK|Royaume-Uni|-6.57,52.86|rock|1977–||||
raggajungle|Ragga Jungle|UK|Royaume-Uni|1.98,54.39|electro|1989–||||
alternativepop|Pop alternative|UK|Royaume-Uni|-6.47,54.25|pop|1985–||||
brokenbeat|Broken beat|UK|Londres|0.94,52.9|electro|1993–||||
freakbeat|Freakbeat|UK|Royaume-Uni|-6.27,54.9|electro|1965–||||
nuskoolbreaks|Nu skool breaks|UK|Royaume-Uni|0.5,55.1|electro|1995–||||
ukrap|Hip hop britannique|UK|Royaume-Uni|-5.01,51.17|hiphop|1985–||||
freeformhardcore|Freeform hardcore|UK|Royaume-Uni|0.64,54.18|rock|1995–||||
futuregarage|Future garage|UK|Royaume-Uni|2.03,52.3|electro|2005–||||
industrialtechno|Techno industrielle|UK|Royaume-Uni|-7.27,52.63|electro|1990–||||
jazzstep|Jazzstep|UK|Royaume-Uni|2.3,53.62|jazz|1994–||||
ukfunky|UK funky|UK|Royaume-Uni|-7.21,53.24|soul|2006–||||
britishjazz|Jazz britannique|UK|Royaume-Uni|-4.32,56.38|jazz|—||||
ukbass|Musique BASS|UK|Royaume-Uni|-0.83,56.22|electro|2006–||||
puirtabeul|Puirt à beul|UK|Royaume-Uni|-1.26,51.75|pop|—||||
bleeptechno|Bleep techno|UK|Yorkshire|-1.08,53.96|electro|1988–||||
britishdanceband|British dance band|UK|Royaume-Uni|1.28,55.46|jazz|1921–||||
bothyballad|Bothy ballad|UK|Royaume-Uni|1.36,55.01|pop|—||||
punknroll|Punk 'n' roll|UK|Royaume-Uni|2.71,54.03|rock|1987–||||
scottishhiphop|Scottish hip-hop|UK|Royaume-Uni|1.09,51.84|hiphop|—||||
scottishfolkmusic|Scottish folk music|UK|Royaume-Uni|-1.61,54.98|roots|—||||
welshhiphop|Welsh hip hop|UK|Pays de Galles|-3.63,52.35|hiphop|—||||
britishsoul|British soul|UK|Royaume-Uni|-1.61,54.98|soul|—||||
rockandroll|Rock 'n' roll|US|États-Unis|-121.74,47.37|rock|1949–||||
rhythmandblues|Rhythm and blues|US|États-Unis|-75.45,42.76|soul|1938–||||
hardrock|Hard rock|US|États-Unis|-121.71,47.82|rock|1967–||||
alternativerock|Rock alternatif|US|États-Unis|-77.87,38.25|rock|1978–||||
numetal|Nu metal|US|États-Unis|-89.68,31.21|rock|1995–||||
housemusic|House|US|Chicago|-87.9,41.44|electro|1982–||||
deathmetal|Death metal|US|Floride|-81.63,28.13|rock|1985–||||
hardcorepunk|Punk hardcore|US|Knoxville|-83.92,35.96|rock|1978–||||
techno|Techno|US|Détroit|-83.39,41.94|electro|1984–||||
poprock|Pop rock|US|États-Unis|-71.68,42.32|rock|1965–||||
ragtime|Ragtime|US|Midwest|-90,41|jazz|1890–||||
folkrock|Folk rock|US|États-Unis|-87.76,40.17|rock|1964–||||
progressivemetal|Metal progressif|US|États-Unis|-74.86,42.58|rock|1984–||||
alternativemetal|Metal alternatif|US|États-Unis|-84.44,42.78|rock|1985–||||
industrialmetal|Metal industriel|US|États-Unis|-78.29,38.81|electro|1988–||||
swing|Swing|US|États-Unis|-77.54,37.87|jazz|1930–||||
metalcore|Metalcore|US|États-Unis|-91.5,29.63|rock|1988–||||
glammetal|Glam metal|US|New York|-74.62,40.75|rock|1979–||||
garagerock|Garage rock|US|États-Unis|-71.33,41.79|electro|1960–||||
newagemusic|New age|US|États-Unis|-121.23,47.08|pop|1960–||||
groovemetal|Groove metal|US|La Nouvelle-Orléans|-90.26,30.39|rock|1990–||||
poppunk|Pop-punk|US|États-Unis|-85.53,33.52|rock|1977–||||
countryrock|Country rock|US|Sud des États-Unis|-89.5,33.9|rock|1965–||||
spirituals|Negro spiritual|US|États-Unis|-78.54,39.23|afro|1790–||||
trapmusic|Trap|US|Atlanta|-84.95,33.73|hiphop|1990–||||
dancepop|Dance-pop|US|États-Unis|-121.07,47.97|pop|1980–||||
deathcore|Deathcore|US|États-Unis|-89.54,42.2|rock|1986–||||
noiserock|Noise rock|US|New York|-74.3,41.19|rock|1977–||||
posthardcore|Post-hardcore|US|États-Unis|-84.77,43.17|rock|1980–||||
raprock|Rap rock|US|États-Unis|-121.03,46.64|hiphop|1982–||||
softrock|Soft rock|US|Californie du Sud|-117,34|rock|1960–||||
experimentalrock|Rock expérimental|US|États-Unis|-88.95,41.27|rock|1966–||||
funkmetal|Funk metal|US|Californie|-120,37|soul|1985–||||
postgrunge|Post-grunge|US|États-Unis|-76.17,39.66|rock|1994–||||
stonerrock|Stoner rock|US|États-Unis|-83.9,41.36|rock|1988–||||
vaporwave|Vaporwave|US|États-Unis|-122.19,47.04|electro|2009–||||
boogiewoogie|Boogie-woogie|US|Piney Woods|-94,32|roots|1900–||||
christianmetal|Metal chrétien|US|États-Unis|-91.48,30.08|rock|1985–||||
riotgrrrl|Riot grrrl|US|Olympia|-122.89,47.04|pop|1990–||||
christianrock|Rock chrétien|US|États-Unis|-71.91,41.65|rock|1968–||||
cooljazz|Cool jazz|US|États-Unis|-83.28,41.16|jazz|1948–||||
easylistening|Easy listening|US|États-Unis|-76.68,41.32|pop|1948–||||
gangstarap|Gangsta rap|US|Oakland|-121.69,37.76|hiphop|1985–||||
experimentalmusic|Musique expérimentale|US|États-Unis|-91.16,35.03|pop|1960–||||
sludgemetal|Sludge metal|US|Californie|-119.54,37.29|rock|1992–||||
crustpunk|Crust punk|US|États-Unis|-85.17,34.14|rock|1986–||||
neoclassicalmetal|Metal néo-classique|US|États-Unis|-77.31,40.96|rock|1978–||||
postmetal|Post-metal|US|États-Unis|-77.94,39.44|rock|1996–||||
powerpop|Power pop|US|États-Unis|-88.89,40.79|pop|1960–||||
bubblegummusic|Bubblegum pop|US|États-Unis|-116.54,32.18|pop|1960–||||
nowave|No wave|US|New York|-74.5,41.62|rock|1977–||||
rapmetal|Rap metal|US|États-Unis|-78.35,39.77|hiphop|1985–||||
baroquepop|Pop baroque|US|États-Unis|-84.82,41.93|art|1965–||||
dreampop|Dream pop|US|États-Unis|-83.87,43.43|pop|1982–||||
skapunk|Ska punk|US|États-Unis|-120.65,48.66|rock|1977–||||
screamo|Screamo|US|San Diego|-117.16,32.72|rock|1995–||||
acidrock|Acid rock|US|États-Unis|-90.43,31.23|rock|1965–||||
funkrock|Funk rock|US|États-Unis|-84.19,42.35|soul|1970–||||
mathrock|Math rock|US|États-Unis|-89.27,30.9|rock|1986–||||
skiffle|Skiffle|US|Sud des États-Unis|-89.95,34.18|roots|1920–||||
southernrock|Rock sudiste|US|Sud des États-Unis|-89.61,34.56|rock|1968–||||
acidhouse|Acid house|US|Chicago|-88.27,41.97|electro|1987–||||
alternativehiphop|Hip-hop alternatif|US|États-Unis|-122.16,46.43|hiphop|1988–||||
contemporaryfolkmu|Musique folk|US|États-Unis|-119.96,48.37|roots|1920–||||
hardbop|Hard bop|US|New York|-74.5,40.07|jazz|1955–||||
horrorpunk|Horror punk|US|New Jersey|-75.47,39.55|rock|1978–||||
teenpop|Teen pop|US|États-Unis|-91.26,30.88|pop|—||||
technicaldeathmeta|Death metal technique|US|États-Unis|-85.31,42.22|rock|1988–||||
deltablues|Delta blues|US|Mississippi|-90,33|roots|1928–||||
dronemetal|Drone doom|US|Washington|-120.5,47.5|rock|1992–||||
indiefolk|Indie folk|US|États-Unis|-84.21,43.99|rock|1990–||||
surfmusic|Surf music|US|États-Unis|-122.03,38.22|rock|1957–||||
darkambient|Dark ambient|US|États-Unis|-117.24,33.22|electro|1988–||||
protopunk|Proto-punk|US|États-Unis|-76.58,40.42|rock|1965–||||
crunk|Crunk|US|Memphis|-90.6,35.01|hiphop|1997–||||
eastcoasthiphop|Rap East Coast|US|Bronx|-75.41,41.11|hiphop|1978–||||
mashup|Mashup|US|États-Unis|-76.41,38.87|pop|1988–||||
chicagoblues|Chicago blues|US|Chicago|-88.88,42.02|roots|1920–||||
crossoverthrash|Crossover thrash|US|New York|-75.52,41.75|rock|1985–||||
gfunk|Gangsta funk|US|Grand Los Angeles|-117.76,34.39|soul|1989–||||
tinpanalley|Tin Pan Alley|US|États-Unis|-71.81,42.86|roots|1885–||||
countryblues|Blues traditionnel|US|Sud des États-Unis|-90.22,33.79|roots|1927–||||
hardcorehiphop|Rap hardcore|US|New York|-75.4,40.62|hiphop|1988–||||
janglepop|Jangle pop|US|États-Unis|-77.77,37.45|pop|1978–||||
jazzrap|Jazz rap|US|Grand New York|-75.95,41.4|hiphop|1985–||||
mathcore|Mathcore|US|États-Unis|-72.37,42.48|rock|1988–||||
smoothjazz|Smooth jazz|US|États-Unis|-120.34,47.95|jazz|1983–||||
turntablism|Turntablism|US|États-Unis|-78.82,38.04|hiphop|1990–||||
avantgardejazz|Avant-garde jazz|US|États-Unis|-89.83,35.87|jazz|1957–||||
battlerap|Battle|US|États-Unis|-116.74,33.4|hiphop|1980–||||
dancepunk|Dance-punk|US|New York|-74.98,39.29|rock|1975–||||
countrypop|Country pop|US|Nashville|-87.34,36.24|roots|1975–||||
drill|Drill|US|Chicago|-88.11,42.43|hiphop|2010–||||
deathrock|Death rock|US|États-Unis|-85.26,33.1|rock|1978–||||
horrorcore|Horrorcore|US|États-Unis|-120.57,46.97|hiphop|1990–||||
psychobilly|Psychobilly|US|États-Unis|-76.11,42.47|rock|1978–||||
skatepunk|Skate punk|US|États-Unis|-72.53,41.64|rock|1985–||||
heartlandrock|Heartland rock|US|Midwest|-90.61,41.08|rock|1975–||||
instrumentalrock|Rock instrumental|US|États-Unis|-75.36,38.48|rock|1960–||||
melodichardcore|Hardcore mélodique|US|Washington|-77.25,39.33|rock|1981–||||
oldschoolhiphop|Hip hop old school|US|Bronx|-74.26,39.59|hiphop|1978–||||
nintendocore|Nintendocore|US|États-Unis|-120.95,37.58|rock|2001–||||
chillwave|Chillwave|US|États-Unis|-122.09,37.36|electro|2008–||||
emorap|Rap emo|US|États-Unis|-116.25,33.58|hiphop|2013–||||
electricblues|Blues électrique|US|États-Unis|-90.54,31.72|roots|1945–||||
glitch|Glitch|US|États-Unis|-76.63,42.06|electro|1990–||||
poprap|Pop rap|US|États-Unis|-120.91,38.04|hiphop|1980–||||
jazzfunk|Jazz-funk|US|États-Unis|-116.01,31.89|jazz|1972–||||
latinrock|Rock latino|US|Californie du Sud|-116.44,34.06|rock|1957–||||
postdisco|Post-disco|US|États-Unis|-76.03,42|soul|1978–||||
westernswing|Western Swing|US|Sud-Ouest des États-Unis|-111.2,37|jazz|1928–||||
alternativecountry|Country alternative|US|États-Unis|-84.72,43.67|roots|1984–||||
psychedelicfolk|Folk psychédélique|US|États-Unis|-120.97,46.18|rock|1965–||||
jumpblues|Jump blues|US|États-Unis|-71.4,41.21|roots|1938–||||
melodicmetalcore|Metalcore mélodique|US|États-Unis|-74.75,38.3|rock|1996–||||
neopsychedelia|Neo-psychedelia|US|États-Unis|-89.52,42.72|rock|1978–||||
noisepop|Noise pop|US|États-Unis|-78.16,40.27|rock|1985–||||
stridepiano|Piano stride|US|États-Unis|-88.91,31.36|jazz|1920–||||
artpunk|Art punk|US|États-Unis|-90.95,34.6|rock|1979–||||
contemporarychrist|Musique chrétienne contemporaine|US|États-Unis|-84.26,34.7|pop|1968–||||
dancerock|Dance-rock|US|États-Unis|-79.1,39|rock|1983–||||
dronemusic|Drone|US|États-Unis|-104.98,39.74|pop|1958–||||
hiphouse|Hip house|US|Chicago|-87.81,40.81|electro|1988–||||
glampunk|Glam punk|US|États-Unis|-85.73,34.15|rock|1975–||||
garagepunk|Garage punk|US|États-Unis|-77.17,41.58|electro|1977–||||
moombahton|Moombahton|US|Washington|-77.5,38.6|electro|2010–||||
texasblues|Texas blues|US|Texas|-100,31|roots|1915–||||
gypsypunk|Gypsy punk|US|États-Unis|-92.33,29.84|rock|1992–||||
psychedelicpop|Pop psychédélique|US|États-Unis|-117.65,35.01|rock|1965–||||
queercore|Queercore|US|Portland|-122.68,45.52|pop|1985–||||
rootsrock|Roots rock|US|États-Unis|-84.38,35.15|rock|1966–||||
antifolk|Anti-folk|US|États-Unis|-74.75,38.85|roots|1985–||||
boombap|Boom bap|US|États-Unis|-76.71,42.56|hiphop|1987–||||
deathgrind|Deathgrind|US|États-Unis|-78.96,38.49|rock|1988–||||
outlawcountry|Outlaw Country|US|Bakersfield|-119.02,35.37|roots|—||||
piedmontblues|Piedmont blues|US|Côte Est des États-Unis|-77.37,37.02|electro|—||||
southernhiphop|Southern hip-hop|US|Sud des États-Unis|-90.87,33.58|hiphop|1980–||||
comedyrock|Comedy rock|US|États-Unis|-117.35,35.4|rock|—||||
undergroundhiphop|Hip-hop underground|US|États-Unis|-77.28,40.21|hiphop|1988–||||
comedyhiphop|Comedy hip hop|US|États-Unis|-75.91,38.62|hiphop|1988–||||
cowpunk|Cowpunk|US|États-Unis|-75.44,43.3|rock|1982–||||
politicalhiphop|Rap politique|US|États-Unis|-76.41,37.84|hiphop|1970–||||
powerviolence|Powerviolence|US|États-Unis|-77.47,39.77|rock|1987–||||
psychedelicsoul|Soul psychédélique|US|États-Unis|-85.66,32.79|soul|1967–||||
punkblues|Punk blues|US|États-Unis|-85.41,34.55|rock|1987–||||
souljazz|Soul jazz|US|États-Unis|-89.66,31.89|jazz|1950–||||
boogaloo|Boogaloo|US|États-Unis|-121.41,36.9|soul|1963–||||
christianpunk|Punk chrétien|US|États-Unis|-90.11,36.27|rock|1985–||||
countryrap|Country rap|US|Sud des États-Unis|-90.37,34.48|hiphop|1990–||||
freestylemusic|Freestyle|US|Miami|-80.19,25.77|pop|1982–||||
miamibass|Miami bass|US|Miami|-80.28,26.23|hiphop|1985–||||
oldtimemusic|Old-time music|US|États-Unis|-91.09,35.83|roots|—||||
operaticpop|Pop opératique|US|États-Unis|-84.83,41.37|art|1910–||||
urbancontemporary|Urban|US|États-Unis|-86.23,33|pop|1975–||||
bitpop|Bitpop|US|États-Unis|-76.51,43.28|pop|1990–||||
classicfemaleblues|Blues féminin|US|Sud des États-Unis|-90.76,34.16|roots|1914–||||
christianhiphop|Hip-hop chrétien|US|États-Unis|-90.16,32.05|hiphop|1985–||||
ghettotech|Ghettotech|US|Détroit|-83.61,42.55|electro|1994–||||
slowcore|Slowcore|US|États-Unis|-89.1,31.8|rock|1993–||||
sunshinepop|Sunshine pop|US|Californie|-119.72,37.72|pop|1965–||||
tribalhouse|Tribal house|US|États-Unis|-72.79,42.84|electro|1988–||||
swamprock|Swamp rock|US|Louisiane|-92,31|rock|1965–||||
wizardrock|Wizard rock|US|États-Unis|-78.15,40.86|rock|2002–||||
geekrock|Geek rock|US|États-Unis|-75.42,43.92|rock|1995–||||
illbient|Illbient|US|New York|-76.04,40.73|electro|1994–||||
louisianablues|Louisiana blues|US|La Nouvelle-Orléans|-89.81,30.64|roots|1955–||||
jerseyclub|Jersey club|US|Newark|-75.84,39.2|electro|2002–||||
memphisblues|Memphis blues|US|Memphis|-90.61,35.55|roots|—||||
memphisrap|Rap de Memphis|US|Memphis|-90.59,36.02|hiphop|1980–||||
pianorock|Piano rock|US|États-Unis|-72.22,41.25|rock|1955–||||
quietstorm|Quiet storm|US|États-Unis|-91.71,35.32|pop|1976–||||
swampblues|Swamp blues|US|Louisiane|-92.53,30.92|roots|1957–||||
soulblues|Soul blues|US|États-Unis|-89.8,36.68|soul|1968–||||
chicanorap|Chicano rap|US|États-Unis|-115.91,33.15|hiphop|1990–||||
choppedandscrewed|Chopped and screwed|US|Houston|-95.38,29.76|hiphop|—||||
midwestemo|Midwest emo|US|Midwest|-90.4,40.32|rock|—||||
lowercase|Lowercase|US|Los Angeles|-118.31,34.83|pop|1997–||||
paisleyunderground|Paisley Underground|US|Sacramento|-121.49,38.58|rock|1982–||||
nerdcore|Nerdcore|US|États-Unis|-115.29,32.31|hiphop|1995–||||
southernsoul|Southern soul|US|Sud des États-Unis|-89.17,34.83|soul|1957–||||
swingrevival|Neo-swing|US|États-Unis|-78.63,40.57|jazz|1994–||||
bakersfieldsound|Bakersfield sound|US|Bakersfield|-118.34,35.63|roots|1957–||||
christianhardcore|Christcore|US|États-Unis|-83.99,40.77|rock|1992–||||
conscioushiphop|Conscious hip-hop|US|États-Unis|-77.37,42.01|hiphop|1960–||||
latinhouse|House latine|US|New York|-74.96,41.96|electro|1987–||||
neworleansblues|New Orleans blues|US|La Nouvelle-Orléans|-90.95,30.4|roots|—||||
reggaerock|Reggae rock|US|États-Unis|-72.53,43.25|rock|—||||
divahouse|Diva house|US|États-Unis|-122.21,38.74|electro|1988–||||
footwork|Footwork|US|Chicago|-88.34,40.6|electro|1997–||||
melodicblackmetal|Melodic black metal|US|États-Unis|-91.04,31.9|rock|1992–||||
palmdesertscene|Palm Desert Scene|US|Palm Desert|-115.74,34.03|rock|—||||
pluggmusic|Plugg music|US|États-Unis|-90.64,32.3|hiphop|2013–||||
sacredharp|Sacred harp|US|États-Unis|-84.79,34.8|art|1800–||||
brostep|Brostep|US|États-Unis|-121.94,39.18|electro|2007–||||
bouncemusic|Bounce music|US|La Nouvelle-Orléans|-90.76,29.85|hiphop|1990–||||
christianalternati|Rock alternatif chrétien|US|États-Unis|-89.02,43|rock|1982–||||
glitchhop|Glitch-hop|US|États-Unis|-90.38,36.67|electro|1998–||||
pianoblues|Piano blues|US|États-Unis|-121.35,39.06|roots|1948–||||
emopop|Emo pop|US|États-Unis|-88.74,32.13|rock|1995–||||
industrialhiphop|Industrial hip-hop|US|États-Unis|-78.2,36.84|hiphop|1985–||||
honkytonk|Honky tonk|US|États-Unis|-119.63,47.95|roots|—||||
slackerrock|Slacker rock|US|États-Unis|-91.52,34.49|rock|1985–||||
newyorkhardcore|New York hardcore|US|York|-76.73,39.96|rock|1982–||||
sleazerock|Sleaze rock|US|États-Unis|-117.46,33.77|rock|—||||
baltimoreclub|Baltimore club|US|Baltimore|-76.61,39.29|electro|1988–||||
chicagosoul|Chicago soul|US|Chicago|-88.32,41.12|soul|1962–||||
jazzpop|Pop-jazz|US|États-Unis|-90.04,31.56|jazz|1975–||||
minneapolissound|Minneapolis Sound|US|Minneapolis|-93.27,44.98|soul|1978–||||
postblackmetal|Post-black metal|US|États-Unis|-85.28,42.78|rock|1998–||||
protometal|Proto-metal|US|États-Unis|-119.26,48.34|rock|1966–||||
trapmetal|Trap metal|US|États-Unis|-86.07,33.61|hiphop|2015–||||
reddirt|Red Dirt|US|Oklahoma|-98,35.5|rock|—||||
southerngospel|Southern gospel|US|Sud-Est des États-Unis|-85.3,35|soul|1890–||||
experimentalhiphop|Hip-hop expérimental|US|États-Unis|-75.09,37.91|hiphop|—||||
gospelblues|Gospel blues|US|États-Unis|-122.75,46.04|soul|1890–||||
outsiderhouse|Outsider house|US|États-Unis|-115.36,33.64|electro|2010–||||
progressivepsytran|Progressive psytrance|US|États-Unis|-121.68,46.74|electro|1998–||||
detroitrock|Scène rock de Détroit|US|Détroit|-83.8,42.98|rock|—||||
easycore|Easycore|US|États-Unis|-86.11,34.69|rock|2004–||||
floridadeathmetal|Florida death metal|US|États-Unis|-120.9,38.65|rock|1984–||||
latinhiphop|Hip-hop latino|US|Bronx|-75.36,42.31|hiphop|1990–||||
riddim|Riddim|US|États-Unis|-121.23,45.72|electro|2010–||||
smoothsoul|Smooth soul|US|États-Unis|-76.66,38.4|soul|1975–||||
bedroompop|Bedroom pop|US|États-Unis|-85.42,43.34|pop|—||||
bostonhardcore|Boston hardcore|US|Boston|-71.06,42.36|rock|—||||
chicagohardcore|Scène hardcore de Chicago|US|Chicago|-88.98,42.5|rock|1981–||||
digicore|Digicore|US|États-Unis|-84.59,40.78|electro|2018–||||
houstonhiphop|Scène hip-hop de Houston|US|Houston|-95,30.09|hiphop|—||||
nativeamericanhiph|Native American hip hop|US|États-Unis|-86.28,34.1|hiphop|2000–||||
traditionalbluegra|Bluegrass traditionnel|US|États-Unis|-72.21,42.04|roots|1948–||||
vocaljazz|Jazz vocal|US|États-Unis|-119.79,46.53|jazz|1930–||||
atlantahiphop|Scène hip-hop d'Atlanta|US|Atlanta|-84.62,34.33|hiphop|1980–||||
brooklyndrill|Brooklyn drill|US|New York|-75.81,40.03|hiphop|—||||
chicanopunk|Chicano punk|US|États-Unis|-86.04,43.38|rock|—||||
chicagohiphop|Chicago hip-hop|US|Chicago|-88.43,42.83|hiphop|—||||
dmvhiphop|DMV|US|Région métropolitaine de Washington|-77.75,39.01|hiphop|—||||
livetronica|Livetronica|US|États-Unis|-120.85,36.78|electro|1997–||||
newmexicomusic|Musique du Nouveau-Mexique|US|Santa Fe de Nuevo México|-105.97,35.67|latin|1300–||||
pluggnb|Pluggnb|US|États-Unis|-88.82,40.34|hiphop|2017–||||
sass|Sass|US|San Diego|-116.64,32.86|rock|1990–||||
beachmusic|Beach music|US|Les Carolines|-79.68,34.8|soul|1948–||||
chicagodrill|Chicago drill|US|Chicago|-89.46,41.74|hiphop|2010–||||
collegiateacappell|Collegiate a cappella|US|Nord-Est des États-Unis|-73,42|pop|—||||
crackrocksteady|Crack rock steady|US|États-Unis|-89.54,43.26|rock|1993–||||
christianrb|Christian R&B|US|États-Unis|-83.23,40.47|soul|—||||
nerdfolk|Nerd-folk|US|États-Unis|-86.3,35.13|roots|2005–||||
neonpoppunk|Neon pop-punk|US|États-Unis|-86.34,32.45|rock|2005–||||
oldtimefiddle|Old time fiddle|US|États-Unis|-86.74,32.8|roots|—||||
neworleanssoul|New Orleans soul|US|La Nouvelle-Orléans|-90.54,30.78|soul|1963–||||
scamrap|Scam rap|US|Détroit|-84.19,41.84|hiphop|—||||
uruguayanrock|Rock uruguayen|UY|Uruguay|-56.03,-32.79|rock|—||||
gaitazuliana|Gaita zuliana|VE|Venezuela|-71.63,10.63|roots|—||||
venezuelanrock|Venezuelan rock|VE|Venezuela|-71.17,10.75|rock|—||||
vinahouse|Vinahouse|VN|Viêt Nam|106.35,16.55|electro|1990–||||
vietnameserock|Rock vietnamien|VN|Viêt Nam|106.8,16.72|rock|—||||
vietnamesehiphop|Hip-hop vietnamien|VN|Viêt Nam|106.58,17.13|hiphop|—||||
maskandi|Maskandi|ZA|KwaZulu-Natal|31,-29|roots|—||||
zimdancehall|Zimdancehall|ZW|Zimbabwe|31.67,-21.08|hiphop|1988–||||
zimbabweanhiphop|Zimbabwean hip hop|ZW|Zimbabwe|31.55,-20.63|hiphop|—||||
`,$n=new Map(`jjazz|Q16821210|Jazz japonais|Japanese jazz|e
enka|Q873478|Enka|Enka|e
ymo|Q11319210||Techno-pop|e
jrock|Q1055871|Rock japonais|Japanese rock|p
noisejp|Q2456019|Japanoise|Japanoise|e
okinawa|Q869750|Musique d'Okinawa|Okinawan music|e
kpop|Q213665|K-pop|K-pop|e
trot|Q485915|Trot (genre musical)|Trot (music)|e
kpsych|Q206159|Rock psychédélique|Psychedelic rock|p
cantopop|Q853873|Cantopop|Cantopop|e
shidaiqu|Q7496127|Shidaiqu|Shidaiqu|e
chinarock|Q1064810|Rock chinois|Chinese rock|e
mandopop|Q973150|Mandopop|Mandopop|e
nhacvang|Q1499262||Yellow music|e
lukthung|Q665286|Luk thung|Luk thung|e
molam|Q1753803|Mor lam|Mor lam|e
khmerrock|Q60745864||Cambodian rock (1960s–1970s)|e
dangdut|Q1159539|Dangdut|Dangdut|e
gamelan|Q1493069||Gamelan gong kebyar|e
kroncong|Q1930107|Keroncong|Kroncong|e
opm|Q107565104||Original Pilipino music|e
malaypop|Q6742070||Malaysian popular music|p
bollywood|Q6942022|Musique de Bollywood|Hindi film music|e
hindustani|Q1770695|Musique hindoustanie|Hindustani classical music|e
carnatic|Q956883|Musique carnatique|Carnatic music|e
bhangra|Q854844|Bhangra|Bhangra (music)|e
goatrance|Q835131|Trance Goa|Goa trance|e
qawwali|Q512410|Qawwalî|Qawwali|e
pakpop|Q7125908||Pakistani popular music|p
baul|Q13058900||Baul music|p
baila|Q2879826|Baila|Baila music|e
nepali|Q55642856||Adhunik Geet|p
afghan|Q383103|Musique afghane|Music of Afghanistan|e
shashmaqam|Q3091180|Shashmaqam|Shashmaqam|e
dombra|Q4251198|Dombra kuï|Kui (music)|p
tuva|Q108757333|Khöömii|Tuvan throat singing|e
russianrock|Q2624785|Rock russe|Rock music in Russia|e
estrada|Q130572||Music of the Soviet Union|p
arabesk|Q623824||Arabesque (Turkish music)|e
turkpop|Q7855391||Turkish pop music|e
tarab|Q91841612||Tarab|e
mahraganat|Q25230739|Mahraganat|Mahraganat|e
fairuz|Q3328710|Musique libanaise|Music of Lebanon|p
dabke|Q1156570|Dabkeh|Dabke|e
iraqmaqam|Q12193614||Iraqi maqam|p
persian|Q11223087||Persian traditional music|e
iranpop|Q7170257||Iranian pop music|e
mizrahi|Q2738544|Musique mizrahi|Mizrahi music|e
palestine|Q7127417||Palestinian hip-hop|p
amman|Q3328697|Musique jordanienne|Music of Jordan|p
saudi|Q585588||Khaliji (music)|p
khaleeji|Q585588||Khaliji (music)|e
yemen|Q2681826|Sana'a (chant)||p
georgia|Q107814971|Musique traditionnelle géorgienne||p
duduk|Q4069711||Armenian folk music|p
mugham|Q1474372|Mugham|Mugham|e
chanson|Q1062400|Chanson française|Chanson|e
yeye|Q1636684|Yéyé|Yé-yé|e
rapfr|Q138020|Rap français|French hip-hop|e
manouche|Q844245|Jazz manouche|Gypsy jazz|e
musette|Q7770873|Bal musette|Bal-musette|e
coldwave|Q2343562|Cold wave|Cold wave (music)|e
zouk|Q227045|Zouk|Zouk|e
maloya|Q496929|Maloya|Maloya|e
ukrock|Q2566660|Rock britannique|British rock music|e
ukelectro|Q898709|Rave (musique)|Rave music|e
ukgarage|Q1166726|Grime|Grime music|e
britpop|Q189045|Britpop|Britpop|e
postpunk|Q598929|Post-punk|Post-punk|p
grime|Q1166726|Grime|Grime music|e
dnb|Q188994|Drum and bass|Drum and bass|e
triphop|Q205560|Trip hop|Trip hop|e
dubstep|Q20474|Dubstep|Dubstep|e
idm|Q660984|Intelligent dance music|Intelligent dance music|e
northernsoul|Q1928583|Northern soul|Northern soul|e
twotone|Q209498|2 tone (musique)|Two-tone (music genre)|e
nwobhm|Q370515|New wave of British heavy metal|New wave of British heavy metal|p
shoegaze|Q272167|Shoegaze (genre musical)|Shoegaze|e
britfolk|Q2614533||British folk rock|p
asianunder|Q1976128|Asian underground|Asian Underground|e
welsh|Q31358818||Cool Cymru|e
glasgow|Q842324|Indie pop|Indie pop|p
irishtrad|Q7482056|Musique traditionnelle irlandaise|Irish traditional music|e
technode|Q170611|Techno|Techno|p
ndw|Q646679|Neue Deutsche Welle|Neue Deutsche Welle|e
schlager|Q959583|Schlager|Schlager music|e
eurodance|Q216961|Eurodance|Eurodance|e
gabber|Q820049|Gabber (musique)|Gabber|e
trancenl|Q1136765|Uplifting trance|Uplifting trance|p
newbeat|Q1890098|New beat|New beat|e
austropop|Q700423|Austropop|Austropop|e
viennadub|Q251192|Downtempo|Downtempo|p
progit|Q725888|Rock progressif italien|Italian progressive rock|e
italodisco|Q744417|Italo disco|Italo disco|e
napoli|Q1195630|Chanson napolitaine|Canzone napoletana|e
tarantella|Q324617|Tarentelle|Tarantella|e
flamenco|Q9764|Flamenco|Flamenco|e
rumbacat|Q2707994|Rumba catalane|Catalan rumba|e
galicia|Q10334896|Musique galicienne||e
fado|Q185676|Fado|Fado|e
rebetiko|Q220528|Rébétiko|Rebetiko|e
entechno|Q53806314||Éntekhno|e
melodeath|Q253918|Death metal mélodique|Melodic death metal|e
blackmetal|Q2296521|Black metal norvégien|Early Norwegian black metal scene|e
ecmjazz|Q136537836||Nordic jazz|p
spacedisco|Q2608506|Space disco|Space disco|e
suomirock|Q2988851|Rock finlandais|Rock music in Finland|e
fintango|Q1762761|Tango finlandais|Finnish tango|e
iceland|Q209137|Post-rock|Post-rock|p
estonia|Q2164565||Holy minimalism|p
vilnius|Q211781|Free jazz|Free jazz|p
polishjazz|Q7210038|Jazz polonais|Polish jazz|e
discopolo|Q1185390|Disco polo|Disco polo|e
prague|Q11379448||Prague underground (culture)|p
hubeat|Q3437846|Rock hongrois|Rock music in Hungary|p
lautari|Q98528195||Lăutărească music|p
rominimal|Q1430587|Techno minimale|Minimal techno|p
chalga|Q870340|Tchalga|Chalga|e
turbofolk|Q786815|Turbo folk|Turbo-folk|e
guca|Q805044||Balkan brass|e
klapa|Q1428470|Klapa|Klapa|e
laibach|Q487965|Musique industrielle|Industrial music|p
sevdah|Q674684|Sevdalinka|Sevdalinka|e
skopje|Q1268283|Musique tzigane|Romani music|p
isopoly|Q47112|Iso-polyphonie albanaise|Albanian iso-polyphony|p
minsk|Q598929|Post-punk|Post-punk|p
moldova|Q2000397|Musique moldave|Music of Moldova|p
hiphop|Q11401|Hip-hop|Hip-hop|e
blues|Q9759|Blues|Blues|e
funk|Q164444|Funk|Funk|e
usrock|Q3437802|Rock américain|American rock|e
bebop|Q105513|Bebop|Bebop|e
nola|Q1982426|Jazz Nouvelle-Orléans|New Orleans jazz|p
freejazz|Q211781|Free jazz|Free jazz|e
spiritual|Q98528204||Spiritual jazz|e
memphis|Q3510161|Memphis soul|Memphis soul|p
phillysoul|Q1546028|Philadelphia soul|Philadelphia soul|e
disco|Q58339|Disco|Disco|e
gospel|Q180268|Gospel|Gospel music|e
gogo|Q2697917|Go-go|Go-go|e
doowop|Q546359|Doo-wop|Doo-wop|e
detroittechno|Q526463|Techno de Détroit|Detroit techno|e
westcoast|Q429264|Rap West Coast|West Coast hip-hop|e
southrap|Q1253172||Southern hip-hop|e
newjack|Q840065|New jack swing|New jack swing|e
grunge|Q11365|Grunge|Grunge|e
dchc|Q824948|Washington, D.C. hardcore|Washington, D.C., hardcore|p
sfpsych|Q1778129|San Francisco Sound|San Francisco sound|p
surf|Q106581470||Surf-rock|e
yacht|Q28401124|Yacht rock|Yacht rock|e
rockabilly|Q203720|Rockabilly|Rockabilly|e
country|Q83440|Musique country|Country music|e
bluegrass|Q213714|Bluegrass|Bluegrass music|e
cajun|Q245296|Zarico|Zydeco|e
tejano|Q431415||Tejano music|e
salsa|Q208239|Salsa|Salsa music|e
canfolk|Q17513988||Canadian folk music|p
quebec|Q2956164|Chanson québécoise||e
toronto|Q129312602||Toronto sound (hip-hop)|e
inuit|Q2956224|Chant de gorge inuit|Inuit throat singing|e
mariachi|Q464129|Mariachi|Mariachi|e
norteno|Q1780056|Musique norteña|Norteño (music)|e
bolero|Q15830404|Boléro cubain|Bolero|p
jarocho|Q1797650|Son jarocho|Son jarocho|e
punta|Q283405|Punta (musique)|Punta|p
nicaragua|Q6942217||Music of Nicaragua|p
panama|Q500879|Reggae en español|Reggae en Español|e
son|Q4428744|Son cubain|Son cubano|e
mambo|Q16986699|Cha-cha-cha (musique)|Cha-cha-chá (music)|e
afrocuban|Q3163340|Jazz afro-cubain|Afro-Cuban jazz|e
rumbacuba|Q388475|Rumba|Cuban rumba|p
ska|Q54365|Ska|Ska|e
rocksteady|Q573484|Rocksteady|Rocksteady|e
dancehall|Q474027|Dancehall|Dancehall|e
kompa|Q2726026|Compas (genre musical)|Compas|e
rasin|Q7295057|Musique racine|Rasin|e
merengue|Q282131|Merengue|Merengue music|e
bachata|Q40461|Bachata|Bachata (music)|e
reggaeton|Q202930|Reggaeton|Reggaeton|e
calypso|Q752785|Calypso (musique)|Calypso music|e
soca|Q1051735|Soca|Soca music|e
cumbia|Q723418|Cumbia|Cumbia (Colombia)|e
champeta|Q1061165|Champeta|Champeta|e
vallenato|Q1574985|Vallenato|Vallenato|e
joropo|Q1202208|Joropo|Joropo|e
pasillo|Q7142141|Pasillo|Pasillo|e
chicha|Q1143741|Chicha (musique)||e
afroperu|Q16993565||Afro-Peruvian music|p
andean|Q492096|Musique andine|Andean music|e
nuevacancion|Q1151259|Nueva canción|Nueva canción|e
argentina|Q646026|Rock argentin|Argentine rock|p
rockarg|Q646026|Rock argentin|Argentine rock|e
candombe|Q1033073|Candombe|Candombe|e
guarania|Q3278092|Guarania|Guarania (music)|e
tropicalia|Q1413061|Tropicalisme|Tropicália|e
samba|Q11403|Samba (musique)|Samba|e
choro|Q1076539|Choro|Choro|e
forro|Q586110|Forró|Forró|e
funkcarioca|Q1931130|Funk carioca|Funk carioca|e
axe|Q1435485|Axé|Axé|e
mangue|Q1759189|Mangue beat|Mangue bit|e
sambasoul|Q108556056|Samba soul||e
afrobeats|Q25099840|Afrobeats|Afrobeats|e
juju|Q1715700|Juju (musique)|Jùjú music|e
fuji|Q3509353|Fuji (musique)|Fuji music|e
highlife|Q963061|Highlife (musique)|Highlife|e
hiplife|Q1619932|Hiplife|Hiplife|e
mbalax|Q556959|Mbalax|Mbalax|e
baobab|Q20715191||Music of African heritage in Cuba|p
mali|Q7800608|Tichoumaren|Desert blues|p
wassoulou|Q7972788||Wassoulou music|e
guinea|Q17004507|Musique guinéenne|Music of Guinea|p
coupedecale|Q227036|Zouglou|Zouglou|e
burkina|Q6942028|Musique au Burkina Faso|Music of Burkina Faso|p
tuareg|Q7800608|Tichoumaren|Desert blues|e
benin|Q10334885|Musique béninoise|Music of Benin|p
togo|Q17069284|Musique du Togo|Music of Togo|p
makossa|Q1815364|Makossa|Makossa|e
bikutsi|Q860196|Bikutsi|Bikutsi|e
gabon|Q3328684|Musique gabonaise|Music of Gabon|e
rumbacongo|Q3453150|Rumba congolaise|Congolese rumba|e
brazza|Q3453150|Rumba congolaise|Congolese rumba|p
semba|Q1470503|Semba (musique)|Semba|e
kuduro|Q1191544|Kuduro|Kuduro|e
kwaito|Q956717|Kwaito|Kwaito|e
amapiano|Q85741139|Amapiano|Amapiano|e
gqom|Q29973057|Gqom|Gqom|e
sajazz|Q7565881||South African jazz|p
mbaqanga|Q1914924|Mbaqanga|Mbaqanga|e
chimurenga|Q5099460|Chimurenga|Chimurenga music|e
zamrock|Q145980|Rock zambien|Zamrock|e
marrabenta|Q1786724|Marrabenta|Marrabenta|e
salegy|Q3032090|Salegy|Salegy|e
sega|Q1781796|Séga|Sega (genre)|e
benga|Q6301761|Benga (musique)|Benga music|e
taarab|Q1564596|Twarab|Taarab|e
bongoflava|Q630689|Bongo Flava|Bongo Flava|e
somalia|Q6942277||Music of Somalia|p
sudan|Q4117103||Music of Sudan|p
gnawa|Q2000173|Musique gnaoua|Gnawa music|e
rai|Q839029|Raï|Raï|e
chaabi|Q2961766|Chaâbi (Algérie)|Chaabi (Algeria)|p
kabyle|Q3328694|Musique kabyle||p
oudtn|Q936552|Musique tunisienne|Music of Tunisia|p
libya|Q6942151|Musique libyenne|Music of Libya|p
mauritania|Q4119678|Musique mauritanienne|Music of Mauritania|p
morna|Q502535|Morna|Morna (music)|e
kora|Q3328711|Musique mandingue||p
gumbe|Q5618068|Gumbe|Gumbe|e
palmwine|Q5480212|Palm-wine music|Palm-wine music|e
aboriginal|Q2340395|Musique aborigène|Indigenous music of Australia|p
outback|Q3437817|Rock australien|Rock music in Australia|e
ozpsych|Q206159|Rock psychédélique|Psychedelic rock|p
dunedin|Q267287|Dunedin sound|Dunedin sound|e
maori|Q1892019|Musique maorie|Māori music|p
jpop|Q131578|J-pop|J-pop|e
jfusion|Q105527|Jazz fusion|Jazz fusion|p
jrockmain|Q1055871|Rock japonais|Japanese rock|e
visualkei|Q131425|Visual kei|Visual kei|e
anisong|Q608862|Anison|Anime song|e
vgmjp|Q1062702|Musique de jeu vidéo|Video game music|p
tsugaru|Q3541635|Tsugaru shamisen|Tsugaru-jamisen|e
jhiphop|Q1683348|J-rap|Japanese hip-hop|e
khiphop|Q6431989|Hip-hop sud-coréen|Korean hip-hop|p
pansori|Q482981|Pansori|Pansori|e
chineseclassic|Q51446080||Chinese traditional music|p
hokkien|Q278409|T-pop|Hokkien pop|p
vpop|Q5398894|V-pop|V-pop|e
indopop|Q1884689||Indo pop|e
jaipong|Q3160589|Jaipongan|Jaipongan|e
pinoyhiphop|Q7196456|Hip-hop pinoy|Pinoy hip-hop|p
indianindie|Q16056349||Indian rock|p
punjabipop|Q6942249||Music of Punjab|p
ghazal|Q281111|Ghazal|Ghazal|e
rabindra|Q3345491||Rabindra Sangeet|e
egpop|Q624081|Pop arabe|Arabic pop|p
arabpop|Q624081|Pop arabe|Arabic pop|p
israrock|Q2917227|Rock israélien|Israeli rock|e
iranrap|Q840748|Hip-hop iranien|Iranian hip-hop|p
kurdish|Q1793004|Musique kurde|Kurdish music|e
turkrap|Q2464833|Hip-hop turc|Turkish hip-hop|e
turku|Q1939197|Türkü|Türkü|e
varfr|Q7915876|Variété (musique)|Variety (radio)|p
frpop|Q1162954|Pop française|French pop music|e
jazzparis|Q5502277|Jazz français|French jazz|p
bretagne|Q910606|Musique bretonne|Music of Brittany|e
corse|Q359607|Paghjella||e
synthwavefr|Q19938910|Synthwave|Synthwave|p
belgianscene|Q815536|Rap belge|Belgian hip-hop|p
ebm|Q372103|Electronic body music|Electronic body music|e
nederpop|Q1936659|Nederpop|Nederpop|e
merseybeat|Q546264|Beat (musique)|Beat music|e
acidjazz|Q221772|Acid jazz|Acid jazz|e
madchester|Q4841596|Baggy (musique)|Baggy|e
loversrock|Q1872505|Lovers rock|Lovers rock|e
ukdrill|Q65943851|UK drill|UK drill|e
ukjazz|Q4971384|Jazz britannique|British jazz|p
ukambient|Q193207|Ambient|Ambient music|p
irishrock|Q3437850|Rock irlandais|Rock music in Ireland|e
deutschrap|Q454071|Hip-hop allemand|German hip-hop|p
hamburg|Q896513|Hamburger Schule|Hamburger Schule|e
itrap|Q470611|Hip-hop italien|Italian hip-hop|e
italohouse|Q2702280|Italo house|Italo house|e
newflamenco|Q3053954|Nouveau flamenco|New flamenco|e
intervencao|Q829147|Chant de révolte|Protest song|p
laiko|Q2087267|Laïkó|Laïko|e
swejazz|Q7655004|Jazz suédois|Swedish jazz|e
swehouse|Q915152|House progressive|Progressive house|p
russpop|Q378495|Pop russe|Russian pop|e
russrap|Q3785732|Hip-hop russe|Russian hip-hop|p
novival|Q646528|Nouvelle vague musicale yougoslave|Yugoslav new wave|p
rnbus|Q850412|RnB contemporain|Contemporary R&B|e
uspop|Q4745516||American pop|p
indieus|Q183504|Rock indépendant|Indie rock|p
emo|Q10926|Emo|Emo|e
thrash|Q483352|Thrash metal|Thrash metal|e
neosoul|Q268253|Neo soul|Neo soul|e
hyphy|Q2043175|Hyphy|Hyphy|e
exotica|Q916387|Exotica (genre musical)|Exotica|e
minimalism|Q572901|Musique minimaliste|Minimal music|p
banda|Q2812726|Banda de Sinaloa|Banda music|e
tumbados|Q108665706|Corridos tumbados|Corridos tumbados|e
rockmx|Q3437861|Rock mexicain|Rock music in Mexico|e
timba|Q371745|Timba|Timba|e
trova|Q497957|Nueva trova|Nueva trova|e
plena|Q2715398|Plena|Plena|e
dembow|Q16491869|Dembow dominicain|Dominican dembow|e
mento|Q1262697|Mento|Mento|e
mpb|Q1046768|Música popular brasileira|Música popular brasileira|e
sertanejo|Q1958273|Sertanejo|Sertanejo music|e
brrock|Q2631396|Rock brésilien|Brazilian rock|e
brjazz|Q106508649||Brazilian jazz|e
tecnobrega|Q1634085|Tecno-brega|Tecno brega|e
tango|Q14390274|Tango (musique)|Tango music|e
cumbiavillera|Q1143752|Cumbia villera|Cumbia villera|e
chamame|Q1060475|Chamamé|Chamamé|e
argtrap|Q54329757|Trap latino|Latin trap|p
reggaetoncol|Q202930|Reggaeton|Reggaeton|p
salsave|Q208239|Salsa|Salsa music|p
nghighlife|Q963061|Highlife (musique)|Highlife|p
alte|Q110592306||Alté|e
afrohouse|Q388100||Afro house|e
gengetone|Q5533135|Genge|Genge|p
singeli|Q65330805|Singeli|Singeli|e
soukous|Q1752683|Soukous|Soukous|e
ethpop|Q2917508|Musique éthiopienne|Music of Ethiopia|p
senhiphop|Q7450478|Hip-hop sénégalais|Senegalese hip-hop|p
mandinggriot|Q3328711|Musique mandingue||p
reggaeci|Q4690039||African reggae|p
chaabima|Q2961759|Chaâbi marocain|Chaabi (Morocco)|e
kizomba|Q1597549|Kizomba|Kizomba|e
funana|Q3090876|Funaná|Funaná|e
burgerhl|Q1014887||Burger-highlife|e
ozelectro|Q9778|Musique électronique|Electronic music|p
wellington|Q212688|Dub|Dub music|p
tallava|Q17153632|Tallava|Tallava|e
albanianhiphop|Q16357920|Hip-hop albanais|Albanian hip-hop|e
zamba|Q3106448|Zamba|Zamba (artform)|e
cuarteto|Q155119|Cuarteto|Cuarteto|e
argentineheavymeta|Q5893243|Heavy metal argentin|Argentine heavy metal|e
argentinepunk|Q21713208|Punk argentin||e
austrianhiphop|Q122772|Hip-hop autrichien|Austrian hip-hop|e
unblackmetal|Q970409|Unblack metal|Unblack metal|e
plunderphonics|Q7205507|Plunderphonics|Plunderphonics|e
australianhiphop|Q783243|Hip-hop australien|Australian hip-hop|e
melbournebounce|Q20047305|Melbourne bounce|Melbourne bounce|e
deepfunk|Q1182371|Deep funk|Deep funk|e
australianjazz|Q4825034||Australian jazz|e
australianhardcore|Q4825017||Australian hardcore|e
australianindieroc|Q4825029||Australian indie rock|e
australianska|Q4825221||Australian ska|e
australianthrashme|Q4825229||Australian thrash metal|e
balkanfolkmusic|Q6966089||Balkan folk music|e
bosnianrootmusic|Q4947422||Bosnian root music|e
bangladeshihiphop|Q4855476|Hip-hop au Bangladesh|Bangladeshi hip-hop|e
belgianjazz|Q2473848|Jazz belge|Belgian jazz|e
belgianrock|Q3437819|Rock belge|Rock music in Belgium|e
acidcore|Q341396|Acidcore||e
belgianhardcoretec|Q112663444|Techno hardcore belge|Belgian hardcore techno|e
bulgarianhiphop|Q4996252|Hip-hop bulgare|Bulgarian hip-hop|e
frevo|Q1455932|Frevo|Frevo|e
baiao|Q2879962|Baion|Baião (music)|e
maracatu|Q1753071|Maracatu|Maracatu|e
brega|Q2464314|Brega (musique)|Brega (music)|e
carimbo|Q1036183|Carimbo|Carimbó|e
sambareggae|Q455686|Samba-reggae|Samba reggae|e
sambarock|Q834959|Samba rock|Samba rock|e
sambass|Q3179786|Sambass|Sambass|e
funkmelody|Q10286515|Funk melody|Funk melody|e
funkostentacao|Q15893013|Funk ostentação|Funk ostentação|e
braziliangauchomus|Q1958247|Gaúcho (musique)|Brazilian gaucho music|e
sambajazz|Q13634037|Samba jazz|Samba-jazz|e
arrocha|Q2863648|Arrocha|Arrocha|e
brazilianpunkrock|Q7260407|Punk brésilien|Punk in Brazil|e
pagodebaiano|Q25448883|Pagode baiano|Pagode baiano|e
sambaenredo|Q3470692|Samba-enredo|Samba-enredo|e
sambaderoda|Q9300201|Samba de roda||e
arrochadeira|Q100139647|Arrochadeira||e
brazilianbass|Q85748774||Brazilian bass|e
bregafunk|Q97278139|Brega funk||e
brazilianhiphop|Q3135796|Hip-hop brésilien|Brazilian hip-hop|e
brazilianthrashmet|Q4958927||Brazilian thrash metal|e
bregapop|Q8251828||Brega pop|e
coco|Q502448||Coco (music)|e
jovemguarda|Q6296743|Jovem Guarda|Jovem Guarda|e
rodadesamba|Q10363654|Roda de samba||e
sertanejouniversit|Q10370558|Sertanejo universitário|Sertanejo universitário|e
forropedeserra|Q10283583|Forró pé de serra||e
brazilianrapgeek|Q106547427||Brazilian rap geek|e
gauchorock|Q25419286|Rock gaúcho||e
canadianhiphop|Q469630|Hip-hop canadien|Canadian hip-hop|e
canadianrock|Q3437821|Rock canadien|Rock music of Canada|e
canadianblues|Q5030714||Canadian blues|e
swisshiphop|Q1337973|Hip-hop suisse|Swiss hip-hop|e
himenetarava|Q5765288||Himene tarava|e
cumbiaboliviana|Q5794674|Cumbia bolivienne||e
chileancumbia|Q5794676|Cumbia chilienne||e
chineseopera|Q737994|Opéra chinois|Chinese opera|e
cpop|Q1192110|C-pop|C-pop|e
chinesehiphop|Q5100799|Hip-hop chinois|Chinese hip-hop|e
jazzinchina|Q131561911||Jazz in China|e
porro|Q3069904|Porro (musique)|Porro|e
colombianrock|Q5147976|Rock colombien|Colombian rock|e
musicapopularcolom|Q6036466||Música popular (Colombia)|e
colombianhiphop|Q131535007||Colombian hip hop|e
trova2|Q2420447|Trova|Trova|e
czechhiphop|Q3506890||Czech hip-hop|e
czechrock|Q3437882|Rock tchèque||e
trance|Q170435|Trance|Trance music|e
folkmetal|Q484179|Folk metal|Folk metal|e
neuedeutscheharte|Q213572|Neue Deutsche Härte|Neue Deutsche Härte|e
hardcore|Q388906|Techno hardcore|Hardcore (electronic dance music genre)|e
minnesang|Q830634|Minnesang|Minnesang|e
breakcore|Q903735|Breakcore|Breakcore|e
minimaltechno|Q1430587|Techno minimale|Minimal techno|e
hardtrance|Q832665|Hard trance|Hard trance|e
electroindustrial|Q1403744|Électro-industriel|Electro-industrial|e
pornogrind|Q584752|Pornogrind|Pornogrind|e
digitalhardcore|Q56580|Digital hardcore|Digital hardcore|e
aggrotech|Q1091450|Aggrotech|Aggrotech|e
handsup|Q733804|Hands up|Hands up (music genre)|e
berlinschoolofelec|Q530750|École de Berlin (musique électronique)|Berlin School of electronic music|e
germanopera|Q470610|Opéra allemand|Opera in German|e
germanrock|Q24383|Rock allemand|Rock music in Germany|e
dubtechno|Q1262781|Dub techno|Dub techno|e
teutonicthrashmeta|Q2902385|Thrash metal allemand|Teutonic thrash metal|e
medievalfolkrock|Q641318|Medieval rock|Medieval folk rock|e
powernoise|Q1913888|Power noise|Power noise|e
guggenmusik|Q1399566|Guggenmusik|Guggenmusik|e
neuedeutschetodesk|Q1362878|Neue Deutsche Todeskunst|Neue Deutsche Todeskunst|e
germanjazz|Q280955|Jazz allemand|German jazz|e
germanpunk|Q2118402|Punk allemand|German punk|e
hardtechno|Q3084222|Hardtechno|Hard techno|e
volkstumlichemusik|Q2532274|Volkstümliche Musik|Volkstümliche Musik|e
darkrock|Q1166218|Dark rock||e
bubblegumdance|Q2076779|Bubblegum dance|Bubblegum dance|e
danishrock|Q3437827|Rock danois|Rock music in Denmark|e
bouyon|Q4950496|Bouyon (musique)|Bouyon music|e
dominicanrock|Q5290881|Rock dominicain|Dominican rock|e
algerianhiphop|Q3135790|Hip-hop algérien|Algerian hip-hop|e
estonianrock|Q3437834|Rock estonien|Rock music in Estonia|e
egyptianhiphop|Q5348475||Egyptian hip-hop|e
techhouse|Q598593|Tech house|Tech house|e
sevillanas|Q976634|Sevillana|Sevillanas|e
balearicbeat|Q2866725|Balearic beat|Balearic beat|e
copla|Q15042720|Copla andalouse|Copla (music)|e
makina|Q3048168|Makina|Mákina|e
novacanco|Q254890|Nova Cançó|Nova Cançó|e
catalanrock|Q3813661||Rock català|e
spanishhiphop|Q2258450|Hip-hop espagnol|Spanish hip hop|e
flamencorock|Q6110311|Rock andalou|Flamenco rock|e
spanishjazz|Q7573410|Jazz espagnol|Spanish jazz|e
spanishrock|Q3437832|Rock espagnol|Rock music in Spain|e
cancionmelodica|Q5747258||Canción melódica|e
basquerock|Q3437814|Rock basque||e
spanishprogressive|Q2385634|Rock progressif espagnol||e
humppa|Q1051575|Humppa|Humppa|e
rautalanka|Q4390945||Rautalanka|e
finnishhiphop|Q3785730|Hip-hop finlandais|Finnish hip-hop|e
finnishjazz|Q107365602||Finnish jazz|e
blackgaze|Q16855754|Blackgaze|Blackgaze|e
frenchopera|Q662073|Opéra français|French opera|e
frenchcore|Q1455487|Frenchcore|Frenchcore|e
zeuhl|Q196999|Zeuhl|Zeuhl|e
nouvellechanson|Q2002705|Nouvelle scène française|Nouvelle Chanson|e
frenchrock|Q3437841|Rock français|Rock music in France|e
frenchjazz|Q5502277|Jazz français|French jazz|e
rockidentitairefra|Q1547998|Rock identitaire français|Rock identitaire français|e
popurbaine|Q123707590|Pop urbaine||e
frenchpunk|Q3410854|Punk français|French punk|e
kaneka|Q3192617|Kaneka||e
azonto|Q4832826|Azonto|Azonto|e
greekrock|Q3437842|Rock grec|Rock music in Greece|e
greekhiphop|Q12876996|Hip-hop grec|Greek hip-hop|e
neokyma|Q3559240||Neo kyma|e
greekpunk|Q5602044||Greek punk|e
nisiotika|Q12881722||Nisiotika|e
guatemalanrock|Q5614327|Rock guatémaltèque|Guatemalan rock|e
hongkonghiphop|Q5895294||Hong Kong hip hop|e
puntarock|Q3410876|Punta rock|Punta rock|e
croatianrock|Q3437826|Rock croate||e
croatianhiphop|Q25110284||Croatian hip-hop|e
twoubadou|Q2406900|Twoubadou|Twoubadou|e
haitianhiphop|Q5639747|Hip-hop haïtien|Haitian hip-hop|e
haitiangospel|Q17004101||Haitian gospel|e
budapestindiemusic|Q17098600||Budapest indie music scene|e
hungarianhiphop|Q3492946||Hungarian hip-hop|e
hungarianmetal|Q16253331||Hungarian metal|e
hungarianpop|Q17098563||Hungarian pop|e
campursari|Q3274667||Campursari|e
funkot|Q11332204|Funkot|Funkot|e
popkreatif|Q118640019||Pop kreatif|e
koplo|Q31174954||Koplo|e
indonesianrock|Q4200851||Indonesian rock|e
indonesianhiphop|Q6026226|Hip-hop indonésien|Indonesian hip-hop|e
celticmetal|Q2525544|Metal celtique|Celtic metal|e
seannossinging|Q771291|Chant sean-nós|Sean-nós singing|e
irishrebelsong|Q1672918|Musique rebelle irlandaise|Irish rebel song|e
countryandirish|Q5177472||Country and Irish|e
irishfiddle|Q6070734||Irish fiddle|e
irishhiphop|Q48767281||Irish hip-hop|e
psychedelictrance|Q622871|Trance psychédélique|Psychedelic trance|e
nitzhonot|Q4706203||Nitzhonot|e
israelihiphop|Q12411192||Israeli hip-hop|e
bhajan|Q854775|Bhajan|Bhajan|e
khyal|Q62128|Khyal|Khyal|e
christiancountrymu|Q5110317|Musique country chrétienne|Christian country music|e
desihiphop|Q5264196|Desi hip hop|Desi hip-hop|e
indianrock|Q16056349||Indian rock|e
iraqihiphop|Q111209369|Hip-hop irakien||e
iranianpop|Q7170257||Iranian pop music|e
iranianrock|Q4396829||Iranian rock|e
icelandicrockmusic|Q3437852|Rock islandais|Rock music in Iceland|e
icelandichiphop|Q5985805|Hip-hop islandais|Icelandic hip-hop|e
oratorio|Q85477|Oratorio|Oratorio|e
eurobeat|Q848852|Eurobeat|Eurobeat|e
dreamtrance|Q1339027|Dream trance|Dream trance|e
italianopera|Q785522|Opéra italien|Italian opera|e
italianjazz|Q6093324|Jazz italien|Italian jazz|e
trallalero|Q1432540||Trallalero|e
italianhardcorepun|Q3951797|Punk hardcore italien|Italian hardcore|e
italianoccultpsych|Q16254929||Italian occult psychedelia|e
rootsreggae|Q1299260|Roots reggae|Roots reggae|e
reggaefusion|Q1606591|Reggae fusion|Reggae fusion|e
dubpoetry|Q1113204|Dub poetry|Dub poetry|e
earlyreggae|Q1277532|Early reggae||e
gospelreggae|Q3931695|Reggae gospel|Gospel reggae|e
chiptune|Q135637|Chiptune|Chiptune|e
kawaiimetal|Q16096634|Kawaii metal|Kawaii metal|e
kayokyoku|Q1418683|Kayōkyoku|Kayōkyoku|e
denpasong|Q11660484|Denpa (musique)|Denpa (music)|e
jcore|Q3098078|J-core|J-core|e
osharekei|Q278357|Oshare kei||e
ryukoka|Q7385628|Ryūkōka|Ryūkōka|e
japanesereggae|Q6158987||Japanese reggae|e
japanesemetal|Q10312897||Japanese metal|e
japanesehardcore|Q19815286|Punk hardcore japonais|Japanese hardcore|e
japaneseska|Q1386554||Japanese ska|e
japanesepunkrock|Q11505686|J-punk||e
kenyanhiphop|Q6392890|Hip-hop kényan|Kenyan hip-hop|e
cambodianrock|Q60745864||Cambodian rock (1960s–1970s)|e
koreanrock|Q6432024||Korean rock|e
modernrock|Q1037693||Modern rock|e
laopop|Q6456152|L-pop|Lao pop|e
slaphouse|Q106493832||Slap house|e
lithuanianrock|Q3437856|Rock lituanien|Rock music in Lithuania|e
latvianrock|Q6497489||Rock music in Latvia|e
macedonianhiphop|Q6723162||Macedonian hip-hop|e
burmesehiphop|Q4999448||Burmese hip-hop|e
mongolianhiphop|Q107033631|Rap mongol|Mongolian hip-hop|e
ranchera|Q727634|Ranchera|Ranchera|e
corrido|Q869210|Corrido|Corrido|e
huapango|Q3089524|Huapango|Huapango|e
grupera|Q5612172|Grupera|Grupera|e
duranguense|Q907799|Pasito duranguense|Duranguense|e
quebradita|Q3413969|Quebradita|Quebradita|e
nortenosax|Q122818238|Norteño-sax|Norteño-sax|e
mexicanhiphop|Q85785117||Mexican hip-hop|e
mexicanpop|Q6826078||Mexican pop music|e
sierrena|Q101440473|Musique sierreña mexicaine|Sierreño|e
technobanda|Q10932272|Technobanda||e
tamborazo|Q6138490|Tamborazo||e
nasheed|Q783874|Nachid|Nasheed|e
rockkapak|Q12702016||Rock kapak|e
malaysianhiphop|Q6742056||Malaysian hip-hop|e
upliftingtrance|Q1136765|Uplifting trance|Uplifting trance|e
dutchjazz|Q2558340|Jazz néerlandais|Dutch jazz|e
levenslied|Q2138639|Levenslied|Levenslied|e
dutchhiphop|Q1973965|Nederhop|Dutch hip-hop|e
dutchrock|Q3437864|Rock néerlandais|Rock music in the Netherlands|e
dutchpunk|Q2101808|Punk néerlandais|Dutch Punk|e
blackmetal2|Q132438|Black metal|Black metal|e
joik|Q744327|Joik|Joik|e
symphonicblackmeta|Q1621467|Black metal symphonique|Symphonic black metal|e
nightcore|Q3876770|Nightcore|Nightcore|e
cybermetal|Q3008122|Cyber metal|Cyber metal|e
norwegianrock|Q3437862|Rock norvégien|Rock music in Norway|e
russmusic|Q55641646|Russemusikk|Russ music|e
tromstechnoscene|Q7845403||Tromsø techno scene|e
dohori|Q25620807||Dohori|e
kapahaka|Q3192842|Kapa haka|Kapa haka|e
newzealandrockmusi|Q3437867|Rock néo-zélandais|Rock music in New Zealand|e
huayno|Q2307786|Huayno|Huayno|e
marinera|Q222445|Marinera|Marinera|e
musicacriolla|Q6950428|Música criolla|Música criolla|e
peruviancumbia|Q7171184|Cumbia péruvienne|Peruvian cumbia|e
peruvianrock|Q3437873|Rock péruvien|Peruvian rock|e
manilasound|Q6749708||Manila sound|e
pinoyrock|Q3388814|Pinoy rock|Pinoy rock|e
kundiman|Q6444335||Kundiman|e
bangladeshirock|Q4855483||Bangladeshi rock|e
pakistanirock|Q7125918||Pakistani rock|e
pakistanihiphop|Q7125896||Pakistani hip-hop|e
seashanty|Q1195253|Chant de marins|Sea shanty|e
sungpoetry|Q1519864|Poésie chantée|Sung poetry|e
polishhiphop|Q2102553|Hip-hop polonais|Polish hip-hop|e
polishrockmusic|Q7210075||Rock music in Poland|e
polishreggae|Q7210069||Polish reggae|e
cantealentejano|Q19754215|Cante alentejano|Cante Alentejano|e
portugueserock|Q3092733|Rock portugais|Rock music in Portugal|e
hiphoptuga|Q3135807|Hip-hop tuga|Hip-hop tuga|e
coimbrafado|Q5141514|Fado de Coimbra|Coimbra fado|e
paraguayanpolka|Q7134728|Polka paraguayenne|Paraguayan polka|e
manele|Q642983|Manele|Manele|e
romanianfolkmusic|Q12736123||Romanian traditional music|e
popcornmusic|Q109378734||Popcorn (Romanian music style)|e
romanianhiphop|Q3419345|Hip-hop roumain|Romanian hip-hop|e
romanianrock|Q7362666||Rock music in Romania|e
balkanbrass|Q805044||Balkan brass|e
hardbass|Q28458027|Hardbass|Hardbass|e
russianromance|Q4400837||Russian romance|e
russianjazz|Q132200384||Russian jazz|e
vikingmetal|Q213149|Viking metal|Viking metal|e
martialindustrial|Q1078010|Martial industrial|Martial industrial|e
swedishdeathmetal|Q2682013||Swedish death metal|e
skweee|Q888137|Skweee|Skweee|e
progg|Q1775316|Progg|Progg|e
epadunk|Q115890848||Epadunk|e
swedishhiphop|Q204067|Hip-hop suédois|Swedish hip-hop|e
swedishpunk|Q7260406|Punk suédois|Punk in Sweden|e
slovenianhiphop|Q7541854|Hip-hop slovène|Slovenian hip-hop|e
slovakhiphop|Q3785733||Slovak hip-hop|e
kaseko|Q610022|Kaseko|Kaseko|e
baithakgana|Q4848738||Baithak Gana|e
cumbiasalvadorena|Q5794686|Cumbia salvadorienne||e
thaipop|Q3328764|Musique string|Thai pop music|e
thairock|Q3304143|Rock thaïlandais|Thai rock|e
thaihiphop|Q6654795||Thai hip-hop|e
ottomanclassicalmu|Q1518063||Ottoman music|e
turkishhiphop|Q2464833|Hip-hop turc|Turkish hip-hop|e
bozlak|Q2537800||Bozlak|e
taiwaneserock|Q7676623||Taiwanese rock|e
tanzanianhiphop|Q7684171||Tanzanian hip-hop|e
ukrainianrock|Q2370159|Rock ukrainien|Rock music in Ukraine|e
ukrainianhiphop|Q7878542||Ukrainian hip-hop|e
ukrainianpop|Q16152327||Pop music in Ukraine|e
ukrainianmetal|Q19901725|Heavy metal ukrainien|Ukrainian metal|e
popmusic|Q37073|Pop (musique)|Pop music|e
progressiverock|Q49451|Rock progressif|Progressive rock|e
newwave|Q187760|New wave|New wave music|e
bluesrock|Q193355|Blues rock|Blues rock|e
doommetal|Q186170|Doom metal|Doom metal|e
gothicmetal|Q178145|Metal gothique|Gothic metal|e
ambientmusic|Q193207|Ambient|Ambient music|e
glamrock|Q76092|Glam rock|Glam rock|e
gothicrock|Q485395|Rock gothique|Gothic rock|e
synthpop|Q1298934|Synthpop|Synth-pop|e
artrock|Q217467|Art rock|Art rock|e
grindcore|Q188534|Grindcore|Grindcore|e
speedmetal|Q211723|Speed metal|Speed metal|e
britishinvasion|Q211418|British Invasion|British Invasion|e
industrialmusic|Q487965|Musique industrielle|Industrial music|e
electronicrock|Q325504|Rock électronique|Electronic rock|e
oi|Q274401|Oi!|Oi!|e
electropop|Q188450|Electropop|Electropop|e
breakbeat|Q663519|Breakbeat|Breakbeat|e
newromantic|Q597240|Nouveaux Romantiques|New Romantic|e
spacerock|Q236913|Space rock|Space rock|e
anarchopunk|Q486365|Anarcho-punk|Anarcho-punk|e
djent|Q2532560|Djent|Djent|e
industrialrock|Q968730|Rock industriel|Industrial rock|e
jungle|Q1102161|Jungle (musique)|Jungle music|e
synthwave|Q19938910|Synthwave|Synthwave|e
deathdoom|Q2089511|Death-doom|Death-doom|e
canterburyscene|Q727803|École de Canterbury|Canterbury scene|e
folkpunk|Q1425661|Punk folk|Folk punk|e
happyhardcore|Q339906|Happy hardcore|Happy hardcore|e
celticpunk|Q1990122|Punk celtique|Celtic punk|e
hinrg|Q606393|Hi-NRG|Hi-NRG|e
musichall|Q940462|Music-hall|Music hall|e
progressivehouse|Q915152|House progressive|Progressive house|e
pubrock|Q1431327|Pub rock|Pub rock (United Kingdom)|e
bigbeat|Q858579|Big beat|Big beat|e
folktronica|Q1435509|Folktronica|Folktronica|e
goregrind|Q1147692|Goregrind|Goregrind|e
alternativedance|Q2187392|Indie dance|Alternative dance|e
dbeat|Q1151260|D-beat|D-beat|e
loungemusic|Q1141081|Lounge (musique)|Lounge music|e
electronicore|Q2084353|Electronicore|Electronicore|e
ragarock|Q1702909|Raga rock|Raga rock|e
sophistipop|Q264289|Sophisti-pop|Sophisti-pop|e
artpop|Q25094849|Art pop|Art pop|e
britishblues|Q918542|British blues boom|British blues|e
etherealwave|Q284543|Heavenly voices|Ethereal wave|e
liquiddrumandbass|Q2082572|Liquid funk|Liquid drum and bass|e
ambienthouse|Q2465085|Ambient house|Ambient house|e
boogierock|Q2266376|Boogie rock|Boogie rock|e
funkyhouse|Q949369|Funky house|Funky house|e
streetpunk|Q383615|Street punk|Street punk|e
futurehouse|Q20021059|Future house|Future house|e
hardhouse|Q1585015|Hard house|UK hard house|e
newrave|Q1995980|New rave|New rave|e
powerelectronics|Q2687544|Power electronics|Power electronics (music genre)|e
tweepop|Q370778|Twee pop|Twee pop|e
darkstep|Q1166321|Darkstep|Darkstep|e
bassline|Q4846346|Bassline|Bassline (music genre)|e
speedgarage|Q780517|Speed garage|Speed garage|e
modrevival|Q2280273|Mod revival|Mod revival|e
raggajungle|Q2710523|Ragga jungle|Ragga jungle|e
alternativepop|Q95469495|Pop alternative|Alternative pop|e
brokenbeat|Q2406633|Broken beat|Broken beat|e
freakbeat|Q2607836|Freakbeat|Freakbeat|e
nuskoolbreaks|Q1756101|Nu skool breaks|Nu skool breaks|e
ukrap|Q469343|Hip-hop britannique|UK rap|e
freeformhardcore|Q2181965|Freeform hardcore||e
futuregarage|Q5510816|Future garage|Future garage|e
industrialtechno|Q29480448|Techno industrielle|Industrial techno|e
jazzstep|Q9011351|Jazzstep|Jazzstep|e
ukfunky|Q9364028|UK funky|UK funky|e
britishjazz|Q4971384|Jazz britannique|British jazz|e
ukbass|Q2346991|UK bass|UK bass|e
puirtabeul|Q1540495||Puirt à beul|e
bleeptechno|Q106522080|Bleep techno|Bleep techno|e
britishdanceband|Q4971320||British dance band|e
bothyballad|Q4948714||Bothy ballad|e
punknroll|Q1307555|Punk 'n' roll||e
scottishhiphop|Q7438078||Scottish hip-hop|e
scottishfolkmusic|Q17018487||Scottish folk music|e
welshhiphop|Q112958001||Welsh hip-hop|e
britishsoul|Q4971454||British soul|e
rockandroll|Q7749|Rock 'n' roll|Rock and roll|e
rhythmandblues|Q45981|Rhythm and blues|Rhythm and blues|e
hardrock|Q83270|Hard rock|Hard rock|e
alternativerock|Q11366|Rock alternatif|Alternative rock|e
numetal|Q263734|Nu metal|Nu metal|e
housemusic|Q20502|House music|House music|e
deathmetal|Q483251|Death metal|Death metal|e
hardcorepunk|Q10922|Punk hardcore|Hardcore punk|e
techno|Q170611|Techno|Techno|e
poprock|Q484641|Pop rock|Pop rock|e
ragtime|Q185652|Ragtime|Ragtime|e
folkrock|Q186472|Folk rock|Folk rock|e
progressivemetal|Q484344|Metal progressif|Progressive metal|e
alternativemetal|Q20378|Metal alternatif|Alternative metal|e
industrialmetal|Q208494|Metal industriel|Industrial metal|e
swing|Q203775|Swing (musique)|Swing music|e
metalcore|Q183862|Metalcore|Metalcore|e
glammetal|Q188539|Glam metal|Glam metal|e
garagerock|Q211573|Garage rock|Garage rock|e
newagemusic|Q213121|New age (musique)|New-age music|e
groovemetal|Q241662|Groove metal|Groove metal|e
poppunk|Q487914|Pop punk|Pop-punk|e
countryrock|Q613408|Country rock|Country rock|e
spirituals|Q212024|Negro spiritual|Spirituals|e
trapmusic|Q2913982|Trap (musique)|Trap music|e
dancepop|Q211756|Dance-pop|Dance-pop|e
deathcore|Q475221|Deathcore|Deathcore|e
noiserock|Q181861|Noise rock|Noise rock|e
posthardcore|Q377910|Post-hardcore|Post-hardcore|e
raprock|Q877693|Rap rock|Rap rock|e
softrock|Q217191|Soft rock|Soft rock|e
experimentalrock|Q1641839|Rock expérimental|Experimental rock|e
funkmetal|Q667659|Funk metal|Funk metal|e
postgrunge|Q379671|Post-grunge|Post-grunge|e
stonerrock|Q617240|Stoner rock|Stoner rock|e
vaporwave|Q15733887|Vaporwave|Vaporwave|e
boogiewoogie|Q212952|Boogie-woogie (musique)|Boogie-woogie|e
christianmetal|Q822914|Metal chrétien|Christian metal|e
riotgrrrl|Q677542|Riot grrrl|Riot grrrl|e
christianrock|Q753520|Rock chrétien|Christian rock|e
cooljazz|Q327547|Cool jazz|Cool jazz|e
easylistening|Q848399|Easy listening|Easy listening|e
gangstarap|Q753679|Gangsta rap|Gangsta rap|e
experimentalmusic|Q1640319|Musique expérimentale|Experimental music|e
sludgemetal|Q720959|Sludge metal|Sludge metal|e
crustpunk|Q825769|Crust punk|Crust punk|e
neoclassicalmetal|Q725011|Metal néo-classique|Neoclassical metal|e
postmetal|Q41343|Post-metal|Post-metal|e
powerpop|Q837837|Power pop|Power pop|e
bubblegummusic|Q997481|Bubblegum pop|Bubblegum music|e
nowave|Q823080|No wave|No wave|e
rapmetal|Q856872|Rap metal|Rap metal|e
baroquepop|Q46046|Pop baroque|Baroque pop|e
dreampop|Q592330|Dream pop|Dream pop|e
skapunk|Q460674|Ska punk|Ska punk|e
screamo|Q11363|Screamo|Screamo|e
acidrock|Q236932|Acid rock|Acid rock|e
funkrock|Q835891|Funk rock|Funk rock|e
mathrock|Q1132152|Math rock|Math rock|e
skiffle|Q606089|Skiffle|Skiffle|e
southernrock|Q852767|Rock sudiste|Southern rock|e
acidhouse|Q341364|Acid house|Acid house|e
alternativehiphop|Q438503|Hip-hop alternatif|Alternative hip-hop|e
contemporaryfolkmu|Q106298881|Folk contemporain|Contemporary folk music|e
hardbop|Q181010|Hard bop|Hard bop|e
horrorpunk|Q830325|Horror punk|Horror punk|e
teenpop|Q739138|Teen pop|Teen pop|e
technicaldeathmeta|Q1076092|Death metal technique|Technical death metal|e
deltablues|Q1127539|Delta blues|Delta blues|e
dronemetal|Q1433387|Drone doom|Drone metal|e
indiefolk|Q1317816|Indie folk|Indie folk|e
surfmusic|Q220830|Surf music|Surf music|e
darkambient|Q756956|Dark ambient|Dark ambient|e
protopunk|Q27190|Protopunk|Proto-punk|e
crunk|Q936573|Crunk|Crunk|e
eastcoasthiphop|Q876171|Rap East Coast|East Coast hip-hop|e
mashup|Q48445|Mashup (musique)|Mashup (music)|e
chicagoblues|Q1071873|Chicago blues|Chicago blues|e
crossoverthrash|Q932977|Crossover thrash|Crossover thrash|e
gfunk|Q1045541|G-funk|G-funk|e
tinpanalley|Q1121111|Tin Pan Alley|Tin Pan Alley|e
countryblues|Q649823|Blues traditionnel|Country blues|e
hardcorehiphop|Q966564|Rap hardcore|Hardcore hip-hop|e
janglepop|Q1190565|Jangle pop|Jangle pop|e
jazzrap|Q255406|Hip-hop jazz|Jazz rap|e
mathcore|Q616679|Mathcore|Mathcore|e
smoothjazz|Q831354|Smooth jazz|Smooth jazz|e
turntablism|Q1046801|Turntablism|Turntablism|e
avantgardejazz|Q790188|Avant-garde jazz|Avant-garde jazz|e
battlerap|Q12302979|Battle (confrontation artistique)|Battle rap|e
dancepunk|Q1643549|Dance-punk|Dance-punk|e
countrypop|Q2280497|Country pop|Country pop|e
drill|Q15697534|Drill (musique)|Drill music|e
deathrock|Q1164252|Death rock|Deathrock|e
horrorcore|Q1139136|Horrorcore|Horrorcore|e
psychobilly|Q13627677|Psychobilly|Psychobilly|e
skatepunk|Q828305|Skate punk|Skate punk|e
heartlandrock|Q747717|Heartland rock|Heartland rock|e
instrumentalrock|Q1650296|Rock instrumental|Instrumental rock|e
melodichardcore|Q542703|Hardcore mélodique|Melodic hardcore|e
oldschoolhiphop|Q868855|Hip-hop old-school|Old-school hip-hop|e
nintendocore|Q2035976|Nintendocore|Nintendocore|e
chillwave|Q2626684|Chillwave|Chillwave|e
emorap|Q12362064|Rap emo|Emo rap|e
electricblues|Q640097|Blues électrique|Electric blues|e
glitch|Q1100989|Glitch (musique)|Glitch (music)|e
poprap|Q2572585|Pop-rap|Pop rap|e
jazzfunk|Q38656|Jazz-funk|Jazz-funk|e
latinrock|Q185162|Rock latino|Latin rock|e
postdisco|Q1190485|Post-disco|Post-disco|e
westernswing|Q1730388|Western swing|Western swing|e
alternativecountry|Q438476|Country alternative|Alternative country|e
psychedelicfolk|Q1500364|Folk psychédélique|Psychedelic folk|e
jumpblues|Q1515757|Jump blues|Jump blues|e
melodicmetalcore|Q4490718|Metalcore mélodique|Melodic metalcore|e
neopsychedelia|Q703778||Neo-psychedelia|e
noisepop|Q2545135|Noise pop|Noise pop|e
stridepiano|Q181897|Piano stride|Stride (music)|e
artpunk|Q659599|Art punk|Art punk|e
contemporarychrist|Q1379958|Musique chrétienne contemporaine|Contemporary Christian music|e
dancerock|Q2281409|Dance-rock|Dance-rock|e
dronemusic|Q650316|Drone (musique)|Drone music|e
hiphouse|Q601235|Hip-house|Hip house|e
glampunk|Q1123745|Glam punk|Glam punk|e
garagepunk|Q2296495|Garage punk|Garage punk (fusion genre)|e
moombahton|Q21092|Moombahton|Moombahton|e
texasblues|Q1271752|Texas blues|Texas blues|e
gypsypunk|Q2715283|Gypsy punk|Gypsy punk|e
psychedelicpop|Q383982|Pop psychédélique|Psychedelic pop|e
queercore|Q930995|Queercore|Queercore|e
rootsrock|Q1929352|Roots rock|Roots rock|e
antifolk|Q574651|Anti-folk|Anti-folk|e
boombap|Q529742|Boom bap|Boom bap|e
deathgrind|Q888612|Deathgrind|Deathgrind|e
outlawcountry|Q964658|Outlaw country|Outlaw country|e
piedmontblues|Q1109497|Piedmont blues|Piedmont blues|e
southernhiphop|Q1253172||Southern hip-hop|e
comedyrock|Q1391336|Comedy rock|Comedy rock|e
undergroundhiphop|Q965635|Hip-hop underground|Underground hip-hop|e
comedyhiphop|Q602646|Comedy hip hop|Comedy hip-hop|e
cowpunk|Q2268922|Cowpunk|Cowpunk|e
politicalhiphop|Q969663|Rap politique|Political hip-hop|e
powerviolence|Q1784106|Powerviolence|Powerviolence|e
psychedelicsoul|Q2743435|Soul psychédélique|Psychedelic soul|e
punkblues|Q2551540|Punk blues|Punk blues|e
souljazz|Q1615483|Soul jazz|Soul jazz|e
boogaloo|Q892958|Boogaloo|Boogaloo|e
christianpunk|Q63885|Punk chrétien|Christian punk|e
countryrap|Q2706919|Country rap|Country rap|e
freestylemusic|Q655514|Freestyle (genre musical)|Freestyle music|e
miamibass|Q546206|Miami bass|Miami bass|e
oldtimemusic|Q972424|Old-time music|Old-time music|e
operaticpop|Q2336819||Operatic pop|e
urbancontemporary|Q2529400|Urban|Urban contemporary music|e
bitpop|Q773880|Bitpop|Bitpop|e
classicfemaleblues|Q1309336|Blues féminin|Classic female blues|e
christianhiphop|Q2238236|Hip-hop chrétien|Christian hip-hop|e
ghettotech|Q1521688|Ghettotech|Ghettotech|e
slowcore|Q1490170|Slowcore|Slowcore|e
sunshinepop|Q2461933|Sunshine pop|Sunshine pop|e
tribalhouse|Q202925|Tribal house|Tribal house|e
swamprock|Q675553||Swamp rock|e
wizardrock|Q3296134|Wizard rock|Wizard rock|e
geekrock|Q2324411|Geek rock|Geek rock|e
illbient|Q1658757|Illbient|Illbient|e
louisianablues|Q515074|Louisiana blues|Louisiana blues|e
jerseyclub|Q4965901|Jersey club|Jersey club|e
memphisblues|Q509901|Memphis blues|Memphis blues|e
memphisrap|Q6010117|Scène hip-hop de Memphis|Memphis rap|e
pianorock|Q2090023|Piano rock||e
quietstorm|Q2746831|Quiet storm|Quiet storm|e
swampblues|Q534606|Swamp blues|Swamp blues|e
soulblues|Q2521569|Soul blues|Soul blues|e
chicanorap|Q1399695|Chicano rap|Chicano rap|e
choppedandscrewed|Q2261628|Chopped and screwed|Chopped and screwed|e
midwestemo|Q39052425||Midwest emo|e
lowercase|Q310871|Lowercase|Lowercase (music)|e
paisleyunderground|Q1432934|Paisley Underground|Paisley Underground|e
nerdcore|Q1754592|Nerdcore|Nerdcore|e
southernsoul|Q1567032|Southern soul|Southern soul|e
swingrevival|Q447962|Neo-swing|Swing revival|e
bakersfieldsound|Q804401|Bakersfield sound|Bakersfield sound|e
christianhardcore|Q2225757|Hardcore chrétien|Christian hardcore|e
conscioushiphop|Q141459||Conscious hip hop|e
latinhouse|Q3056538|Latin house|Latin house|e
neworleansblues|Q516568||New Orleans blues|e
reggaerock|Q7308175|Reggae rock|Reggae rock|e
divahouse|Q3032212|Diva house|Diva house|e
footwork|Q5466607|Footwork (musique)|Footwork (genre)|e
melodicblackmetal|Q2997058||Melodic black metal|e
palmdesertscene|Q3322869||Palm Desert Scene|e
pluggmusic|Q109382160|Plugg music|Plugg|e
sacredharp|Q7397088|Sacred Harp|Sacred Harp|e
brostep|Q20903||Brostep|e
bouncemusic|Q4949812|Bounce music|Bounce music|e
christianalternati|Q5110298|Rock alternatif chrétien|Christian alternative rock|e
glitchhop|Q3108920|Glitch-hop|Glitch hop|e
pianoblues|Q2603965|Piano blues|Piano blues|e
emopop|Q3724735|Emo pop|Emo pop|e
industrialhiphop|Q2004156|Hip-hop industriel|Industrial hip-hop|e
honkytonk|Q3140141|Honky tonk (musique)|Honky tonk music|e
slackerrock|Q108123046|Slacker rock|Slacker rock|e
newyorkhardcore|Q1983116|Scène hardcore de New York|New York hardcore|e
sleazerock|Q1785028|Sleaze rock||e
baltimoreclub|Q4852979|Baltimore club|Baltimore club|e
chicagosoul|Q1269729|Chicago soul|Chicago soul|e
jazzpop|Q2104067||Jazz pop|e
minneapolissound|Q6868046|Minneapolis sound|Minneapolis sound|e
postblackmetal|Q1878514||Post-black metal|e
protometal|Q15141477|Proto-metal||e
trapmetal|Q55644985|Trap metal|Trap metal|e
reddirt|Q3422697|Red dirt (musique)|Red dirt music|e
southerngospel|Q2022163|Southern gospel|Southern gospel|e
experimentalhiphop|Q5421158|Hip-hop expérimental||e
gospelblues|Q3111428|Gospel blues|Gospel blues|e
outsiderhouse|Q18358879|Outsider house|Outsider house|e
progressivepsytran|Q2385862|Progressive psytrance|Progressive psytrance|e
detroitrock|Q904500|Scène rock de Détroit|Detroit rock|e
easycore|Q3046632|Easycore||e
floridadeathmetal|Q1430045||Florida death metal|e
latinhiphop|Q3827483|Hip-hop latino|Latin hip-hop|e
riddim|Q65065491|Riddim (musique)|Riddim (genre)|e
smoothsoul|Q3963051||Smooth soul|e
bedroompop|Q28746819||Bedroom pop|e
bostonhardcore|Q3643031||Boston hardcore|e
chicagohardcore|Q3476584|Scène hardcore de Chicago|Chicago hardcore|e
digicore|Q107515261|Digicore|Digicore|e
houstonhiphop|Q1849006|Scène hip-hop de Houston|Houston hip-hop|e
nativeamericanhiph|Q6979961||Native American hip-hop|e
traditionalbluegra|Q7832321||Traditional bluegrass|e
vocaljazz|Q1530455|Jazz vocal||e
atlantahiphop|Q4816198|Scène hip-hop d'Atlanta|Atlanta hip-hop|e
brooklyndrill|Q104847359||Brooklyn drill|e
chicanopunk|Q17176205|Chicano punk||e
chicagohiphop|Q2963337|Scène hip-hop de Chicago|Chicago hip-hop|e
dmvhiphop|Q7293809|DMV (musique)|DMV hip-hop|e
livetronica|Q6658771|Livetronica|Livetronica|e
newmexicomusic|Q18217098|Musique du Nouveau-Mexique|New Mexico music|e
pluggnb|Q111133885||Pluggnb|e
sass|Q106594784||Sass (music)|e
beachmusic|Q4875789||Beach music|e
chicagodrill|Q115691081||Chicago drill|e
collegiateacappell|Q5146983||Collegiate a cappella|e
crackrocksteady|Q116148184||Crack rock steady|e
christianrb|Q18391540||Christian R&B|e
nerdfolk|Q19672555||Nerd-folk|e
neonpoppunk|Q25099691||Neon pop-punk|e
oldtimefiddle|Q7085499||Old time fiddle|e
neworleanssoul|Q16873176||New Orleans soul|e
scamrap|Q122143484||Scam rap|e
uruguayanrock|Q7901509|Rock uruguayen|Uruguayan rock|e
gaitazuliana|Q535328|Gaita zuliana|Gaita zuliana|e
venezuelanrock|Q7919872||Venezuelan rock|e
vinahouse|Q109538574||Vinahouse|e
vietnameserock|Q3437891|Rock vietnamien||e
vietnamesehiphop|Q111209370|Hip-hop vietnamien||e
maskandi|Q6783396||Maskandi|e
zimdancehall|Q17108017||Zimdancehall|e
zimbabweanhiphop|Q8072085||Zimbabwean hip-hop|e`.split(`
`).filter(Boolean).map(e=>{let[t,n,r,i,a]=e.split(`|`);return[t,{qid:n,fr:r||null,en:i||null,exact:a===`e`}]})),er=new Map(`jjazz|32|8|7049|wd
enka|54|30|2441|wd
ymo|25|4|18713|wd
kankyo|19||6201|d
jrock|17||4878|d
noisejp|34|8|10164|wd
okinawa|14|4|402|wd
kpop|98|93|7919803|wd
trot|54|23|11705|wd
kpsych|9||1179|d
cantopop|63|26|40378|wd
shidaiqu|27|9|135|wd
chinarock|35|13|549|wd
mandopop|64|24|80823|wd
khoomei|49||85630|d
nhacvang|26|7|2854|wd
lukthung|39|17|133|wd
molam|44|20|559|wd
khmerrock|7|2||w
dangdut|57|25|14208|wd
gamelan|40|8||w
kroncong|54|17|39211|wd
opm|23|1|118178|wd
malaypop|2||56|d
bollywood|38|8|29161|wd
hindustani|70|29|108621|wd
carnatic|65|32|29528|wd
bhangra|64|28|43411|wd
goatrance|70|22|269398|wd
qawwali|75|43|90501|wd
pakpop|54||109095|d
baul|14||3550|d
baila|8|3|0|wd
nepali|14||3809|d
afghan|48|17|9649|wd
shashmaqam|54|26|6256|wd
dombra|13||3286|d
tuva|57|26|12126|wd
russianrock|62|15|282189|wd
estrada|22||8449|d
arabesk|69|16|1020030|wd
turkpop|48|5|1057524|wd
tarab|38|4|257973|wd
mahraganat|45|7|151498|wd
fairuz|74||571511|d
dabke|61|30|16185|wd
iraqmaqam|10||1778|d
persian|42|12|13846|wd
iranpop|46|10|61337|wd
mizrahi|63|17|200994|wd
palestine|0|||-
amman|47||73126|d
saudi|4||150|d
khaleeji|41|7|82954|wd
yemen|33||23361|d
georgia|20||6737|d
duduk|39||38097|d
mugham|61|33|9221|wd
chanson|92|48|2861416|wd
yeye|70|20|397577|wd
rapfr|68|10|21471084|wd
manouche|76|30|278048|wd
musette|29|7|6362|wd
coldwave|45|14|14335|wd
zouk|76|23|1154903|wd
maloya|69|20|317234|wd
ukrock|70|12|10315133|wd
ukelectro|60|9|1520256|wd
ukgarage|84|32||w
britpop|94|47|6399788|wd
punkuk|86||1746110|d
postpunk|78||836795|d
grime|82|32|819593|wd
dnb|73|48|49593|wd
triphop|89|46|1344497|wd
dubstep|79|49|137823|wd
idm|81|30|904305|wd
northernsoul|59|15||w
twotone|69|20||w
nwobhm|96||8109898|d
shoegaze|81|48|208380|wd
britfolk|56||125456|d
asianunder|37|6|58436|wd
welsh|27|2|129799|wd
glasgow|59||152438|d
irishtrad|58|18|76356|wd
technode|81||1162747|d
ndw|67|23|149277|wd
schlager|89|41|1521108|wd
eurodance|81|45|230497|wd
gabber|69|25|145869|wd
trancenl|96||6186739|d
newbeat|42|16|2801|wd
swisselectro|46||64453|d
austropop|51|10|143238|wd
viennadub|72||489068|d
italia|78||807062|d
canzone|70||390962|d
progit|31|6||w
italodisco|69|32|64595|wd
napoli|66|24|104288|wd
tarantella|63|43|6143|wd
flamenco|88|105|426799|wd
rumbacat|48|13|34891|wd
movida|43||50411|d
galicia|21|3|17497|wd
fado|89|53|882223|wd
rebetiko|61|39|5167|wd
entechno|28|4|38409|wd
nordic|94||4582908|d
melodeath|89|53|1058086|wd
blackmetal|62|17|164135|wd
ecmjazz|40||39148|d
spacedisco|49|11||w
bergen|69||369689|d
danishindie|44||53262|d
suomirock|53|10|233916|wd
fintango|33|10|3171|wd
iceland|82||1237386|d
estonia|43||51362|d
latvia|32||19459|d
vilnius|3||96|d
polishjazz|36|11|4712|wd
discopolo|59|20|55549|wd
prague|0|||-
czpop|38||32513|d
slovpop|30||17533|d
tanchaz|19||5775|d
hubeat|0|||-
lautari|42||49172|d
rominimal|28||13538|d
bgvoices|18||5574|d
chalga|69|22|251134|wd
turbofolk|81|33|536973|wd
guca|44|8|92144|wd
klapa|72|29|160087|wd
laibach|35||26629|d
sevdah|56|26|9418|wd
skopje|55||122250|d
isopoly|10||1654|d
kyiv|61||187679|d
minsk|19||5856|d
moldova|39||37367|d
hiphop|97|123|4614563|wd
soul|96||6311054|d
blues|97|126|4550922|wd
funk|97|73|4687734|wd
usrock|54|5|5522226|wd
bebop|89|53|986970|wd
nola|87||2174883|d
freejazz|77|41|120967|wd
spiritual|33|5|49952|wd
memphis|85||1491945|d
phillysoul|62|18|149937|wd
disco|93|72|1402498|wd
gospel|86|58|399356|wd
gogo|58|10|614562|wd
doowop|79|38|206662|wd
detroittechno|64|21|107604|wd
chicagohouse|34||23821|d
westcoast|88|29|18731838|wd
southrap|77|17|9576171|wd
newjack|53|26|4814|wd
grunge|99|72|15022381|wd
nypunk|84||1417150|d
dchc|61||179953|d
sfpsych|83||1337619|d
surf|40|9|25762|wd
yacht|56|13|165864|wd
rockabilly|92|45|3483548|wd
country|96|88|3181061|wd
bluegrass|85|41|613771|wd
cajun|42|17|2220|wd
tejano|69|15|1512174|wd
salsa|89|40|1761629|wd
slackkey|19||6298|d
canfolk|79||984776|d
quebec|20|2|38168|wd
toronto|41|1|39910222|wd
inuit|37|10|8902|wd
mariachi|91|41|3521323|wd
norteno|63|9|4201383|wd
bolero|64||243101|d
jarocho|33|8|8849|wd
punta|7||873|d
nicaragua|23||8765|d
panama|25|5|7967|wd
son|78|25|980063|wd
mambo|37|8|21828|wd
afrocuban|41|10|21515|wd
rumbacuba|12||2602|d
ska|94|66|2654476|wd
rocksteady|83|32|1206182|wd
dancehall|89|40|1854604|wd
kompa|57|15|105863|wd
rasin|24|6|3646|wd
merengue|86|36|1344615|wd
bachata|92|38|7220457|wd
reggaeton|87|54|565745|wd
calypso|73|38|72135|wd
soca|65|23|103889|wd
cumbia|83|34|898755|wd
champeta|48|7|272747|wd
vallenato|87|29|5446916|wd
salsacali|82||1255361|d
joropo|54|16|57909|wd
pasillo|60|14|234739|wd
chicha|21|3|18492|wd
afroperu|27||12130|d
andean|53|14|70144|wd
nuevacancion|65|20|144359|wd
argentina|69||334878|d
folkarg|60||174455|d
rockarg|67|13|2006891|wd
candombe|57|24|18740|wd
guarania|47|13|30503|wd
tropicalia|71|21||w
samba|97|92|4570167|wd
choro|47|19|4479|wd
forro|78|21|2746516|wd
funkcarioca|77|17|10367934|wd
axe|75|18|2684621|wd
mangue|56|11|281024|wd
sambasoul|2|1||w
afrobeats|78|20|3001623|wd
juju|48|15|20150|wd
fuji|31|7|10430|wd
highlife|64|24|84427|wd
hiplife|48|7|270374|wd
mbalax|70|21|326061|wd
baobab|36||27440|d
mali|18||5727|d
wassoulou|43|9||w
guinea|28||13687|d
coupedecale|51|6|1068995|wd
burkina|34||23547|d
tuareg|33|6|27582|wd
benin|52||98488|d
togo|12||2423|d
makossa|53|13|90116|wd
bikutsi|43|12|18403|wd
gabon|30|5|28013|wd
rumbacongo|57|13|197439|wd
congotronics|13||3506|d
brazza|32||20065|d
semba|50|11|92775|wd
kuduro|59|18|81244|wd
kwaito|61|20|78111|wd
amapiano|69|18|655684|wd
gqom|40|8|43433|wd
sajazz|50||91103|d
mbaqanga|48|16|13323|wd
chimurenga|32|8|6943|wd
zamrock|34|11|2681|wd
marrabenta|38|10|11406|wd
salegy|35|9|8646|wd
sega|44|18|2708|wd
benga|40|6|104570|wd
taarab|39|16|552|wd
bongoflava|57|12|263562|wd
kampala|38||34716|d
burundi|16||4637|d
somalia|1||19|d
sudan|7||944|d
gnawa|49|17|12678|wd
ghiwane|39||36906|d
rai|87|38|1348028|wd
chaabi|47||74164|d
kabyle|64||242095|d
oudtn|47||73389|d
libya|14||3737|d
mauritania|16||4334|d
morna|77|28|485775|wd
kora|29||15329|d
gumbe|24|6|3349|wd
palmwine|35|9|7760|wd
aboriginal|14||3772|d
outback|51|4|10350637|wd
ozpsych|84||1392680|d
dunedin|28|7|5527|wd
maori|31||19228|d
jpop|88|69|547424|wd
jfusion|43||50528|d
jrockmain|71|22|402950|wd
visualkei|74|40|78730|wd
anisong|63|16|261613|wd
vgmjp|27||12283|d
tsugaru|30|7|7222|wd
jhiphop|52|11|124588|wd
khiphop|76||711979|d
krnb|54||117660|d
pansori|52|27|2077|wd
cantorock|0|||-
chineseclassic|10||1902|d
hokkien|11||2303|d
vpop|42|8|57286|wd
indopop|37|6|59727|wd
jaipong|32|12|22|wd
pinoyhiphop|38||31808|d
indianindie|26||11675|d
punjabipop|48||76039|d
ghazal|76|75|47768|wd
kollywood|69||352314|d
rabindra|34|12|823|wd
shaabieg|50||86127|d
egpop|89||2917249|d
lebindie|49||81532|d
arabpop|89||2655193|d
israrock|33|6|24280|wd
iranrap|36||28265|d
kurdish|50|11|94001|wd
turkrap|51|5|2513814|wd
turku|59|11|503921|wd
varfr|89||2674325|d
frpop|62|9|2698737|wd
jazzparis|14||3688|d
bretagne|45|7|176801|wd
corse|40|7|68393|wd
synthwavefr|75||647005|d
belgianscene|98||10466591|d
ebm|69|33|54292|wd
nederpop|45|7|167511|wd
merseybeat|91|35|8204926|wd
acidjazz|90|38||w
madchester|46|6|336161|wd
loversrock|35|11|3169|wd
ukdrill|39|5|155478|wd
ukjazz|41||46349|d
ukambient|54||118879|d
irishrock|51|4|9509760|wd
deutschrap|83||1344891|d
hamburg|31|5|30558|wd
itpop|87||2193001|d
itrap|56|9|630276|wd
italohouse|38|12|5633|wd
spanpop|86||1727318|d
newflamenco|64|12|1287972|wd
spindie|54||109158|d
intervencao|28||14021|d
laiko|59|19|76802|wd
swejazz|19|4|4847|wd
swehouse|98||10635214|d
russpop|57|11|343971|wd
russrap|77||714441|d
bards|44||55585|d
novival|42||47229|d
rnbus|94|48|4783039|wd
uspop|100||31084632|d
indieus|92||3977943|d
emo|91|59|1118966|wd
thrash|98|70|10943363|wd
neosoul|83|28|2505269|wd
hyphy|46|6|325605|wd
exotica|38|12|4791|wd
minimalism|67||281946|d
montreal|77||724761|d
banda|59|9|1150726|wd
tumbados|44|3|2439586|wd
rockmx|44|4|1051505|wd
timba|44|9|59966|wd
trova|58|12|285582|wd
plena|33|11|983|wd
dembow|38|5|123001|wd
mento|52|19|14595|wd
mpb|83|24|5907529|wd
sertanejo|78|17|37165329|wd
pagode|89||2755886|d
brrock|62|8|5817734|wd
clube|77||747308|d
brjazz|29|4|47203|wd
tecnobrega|47|10|70250|wd
tango|63|21|102471|wd
cumbiavillera|48|8|188194|wd
chamame|54|21|15921|wd
argtrap|92||3810073|d
chilepop|78||784414|d
reggaetoncol|29||15733|d
salsave|42||48808|d
nghighlife|62||209465|d
alte|34|2|516016|wd
afrohouse|48|7|308440|wd
gengetone|24||9457|d
singeli|13|4|91|wd
soukous|70|21|371624|wd
ethpop|40||38802|d
senhiphop|22||8218|d
mandinggriot|55||122714|d
reggaeci|82||1287710|d
chaabima|32|6|19743|wd
kizomba|73|29|206161|wd
funana|29|8|2695|wd
burgerhl|20|5|2371|wd
ozelectro|79||897432|d
wellington|37||29648|d
tallava|43|9||w
albanianhiphop|15|3|4189|wd
zamba|34|13|92|wd
cuarteto|46|7|180028|wd
argentineheavymeta|14|3||w
argentinepunk|7|2||w
austrianhiphop|14|3||w
unblackmetal|76|25||w
plunderphonics|38|10|12082|wd
australianhiphop|39|6|90066|wd
melbournebounce|31|6||w
deepfunk|26|5|9943|wd
australianjazz|14|3||w
australianhardcore|2|1||w
australianindieroc|3|1|289|wd
australianska|2|1||w
australianthrashme|2|1||w
balkanfolkmusic|20|3|16960|wd
bosnianrootmusic|2|1||w
bangladeshihiphop|7|2||w
belgianjazz|31|6||w
belgianrock|26|5||w
acidcore|14|3||w
belgianhardcoretec|14|3||w
bulgarianhiphop|14|3||w
frevo|62|23|63564|wd
baiao|61|12|660757|wd
maracatu|43|10|28376|wd
brega|60|9|1414098|wd
carimbo|43|9|49665|wd
sambareggae|26|8|639|wd
sambarock|53|8|571508|wd
sambass|40|8||w
funkmelody|39|6|85704|wd
funkostentacao|48|6|590744|wd
braziliangauchomus|42|6|159091|wd
sambajazz|42|6|148614|wd
arrocha|55|5|11913404|wd
brazilianpunkrock|26|5||w
pagodebaiano|48|5|1056918|wd
sambaenredo|37|5|106075|wd
sambaderoda|18|5|358|wd
arrochadeira|21|4||w
brazilianbass|50|4|4544288|wd
bregafunk|34|4|122873|wd
brazilianhiphop|45|4|1291451|wd
brazilianthrashmet|21|4||w
bregapop|25|4|19673|wd
coco|21|4||w
jovemguarda|16|4|1356|wd
rodadesamba|7|2||w
sertanejouniversit|46|3|5364064|wd
forropedeserra|21|2|45660|wd
brazilianrapgeek|7|2||w
gauchorock|15|2|11688|wd
canadianhiphop|26|5|10503|wd
canadianrock|21|4||w
canadianblues|7|2||w
swisshiphop|21|4||w
himenetarava|7|2||w
cumbiaboliviana|7|2||w
chileancumbia|20|2|33609|wd
chineseopera|86|34||w
cpop|71|23|333571|wd
chinesehiphop|35|7||w
jazzinchina|14|3||w
porro|36|5|97972|wd
colombianrock|21|4||w
musicapopularcolom|34|2|628123|wd
colombianhiphop|2|1||w
trova2|46|7|225930|wd
czechhiphop|21|4||w
czechrock|2|1||w
trance|87|58|481896|wd
folkmetal|84|51|291480|wd
neuedeutscheharte|90|38|3264400|wd
hardcore|58|35|3691|wd
minnesang|53|35|41|wd
breakcore|55|25|9312|wd
minimaltechno|69|19|434492|wd
hardtrance|52|19|16442|wd
electroindustrial|58|18|66309|wd
pornogrind|63|17||w
digitalhardcore|40|16|1375|wd
aggrotech|47|14|22349|wd
handsup|42|13|9447|wd
berlinschoolofelec|35|12|1382|wd
germanopera|47|10||w
germanrock|39|9|22748|wd
dubtechno|43|9||w
teutonicthrashmeta|43|9||w
medievalfolkrock|44|9|62350|wd
powernoise|43|9||w
guggenmusik|35|7||w
neuedeutschetodesk|38|8|27799|wd
germanjazz|35|7||w
germanpunk|45|7|158759|wd
hardtechno|31|7|9241|wd
volkstumlichemusik|33|6|26231|wd
darkrock|33|5|47031|wd
bubblegumdance|32|8|6504|wd
danishrock|21|4||w
bouyon|7|2||w
dominicanrock|21|4||w
algerianhiphop|29|5|19721|wd
estonianrock|26|5||w
egyptianhiphop|7|2||w
techhouse|51|17|20872|wd
sevillanas|44|16|5396|wd
balearicbeat|36|15|64|wd
copla|41|14|5338|wd
makina|35|11|3934|wd
novacanco|52|11|137303|wd
catalanrock|24|8|7|wd
spanishhiphop|52|8|382323|wd
flamencorock|43|7|108464|wd
spanishjazz|26|5||w
spanishrock|12|4|0|wd
cancionmelodica|15|3|4887|wd
basquerock|8|2|1169|wd
spanishprogressive|7|2||w
humppa|43|17|2382|wd
rautalanka|30|6|13117|wd
finnishhiphop|21|4||w
finnishjazz|14|3||w
blackgaze|51|21|6431|wd
frenchopera|47|15|15498|wd
frenchcore|50|14|39387|wd
zeuhl|49|14|31635|wd
nouvellechanson|49|6|642972|wd
frenchrock|51|5|2331346|wd
frenchjazz|26|5||w
rockidentitairefra|21|5|3664|wd
popurbaine|52|4|14749138|wd
frenchpunk|7|2||w
kaneka|2|1||w
azonto|40|8||w
greekrock|20|5|1903|wd
greekhiphop|14|3|3587|wd
neokyma|11|3|554|wd
greekpunk|7|2||w
nisiotika|13|2|7340|wd
guatemalanrock|14|3||w
hongkonghiphop|7|2||w
puntarock|26|5|11353|wd
croatianrock|2|1||w
croatianhiphop|2|1||w
twoubadou|21|4|7443|wd
haitianhiphop|7|2||w
haitiangospel|2|1||w
budapestindiemusic|14|3||w
hungarianhiphop|7|2||w
hungarianmetal|7|2||w
hungarianpop|7|2||w
campursari|32|8|7805|wd
funkot|21|4||w
popkreatif|13|4|85|wd
koplo|14|3|2944|wd
indonesianrock|14|3||w
indonesianhiphop|14|3||w
celticmetal|37|14|755|wd
seannossinging|34|12|813|wd
irishrebelsong|49|11||w
countryandirish|14|2|8755|wd
irishfiddle|2|1||w
irishhiphop|2|1||w
psychedelictrance|66|34|27326|wd
nitzhonot|21|4||w
israelihiphop|8|2|1355|wd
bhajan|54|35|105|wd
khyal|39|17|37|wd
christiancountrymu|18|5|299|wd
desihiphop|15|4|962|wd
indianrock|14|3|4035|wd
iraqihiphop|2|1||w
iranianpop|36|10|6716|wd
iranianrock|35|7||w
icelandicrockmusic|14|3||w
icelandichiphop|7|2||w
oratorio|98|64||w
eurobeat|61|27|23375|wd
dreamtrance|37|16|52|wd
italianopera|59|15||w
italianjazz|21|4||w
trallalero|21|4||w
italianhardcorepun|14|3||w
italianoccultpsych|14|3||w
rootsreggae|69|17|722303|wd
reggaefusion|69|13|3809160|wd
dubpoetry|43|9||w
earlyreggae|29|7|6301|wd
gospelreggae|13|3|2231|wd
chiptune|51|29|479|wd
kawaiimetal|66|20|185484|wd
kayokyoku|42|12|11764|wd
denpasong|37|11|6395|wd
jcore|34|10|4045|wd
osharekei|47|10||w
ryukoka|20|6|105|wd
japanesereggae|14|3||w
japanesemetal|12|3|1078|wd
japanesehardcore|12|3|1058|wd
japaneseska|5|2|86|wd
japanesepunkrock|7|2||w
kenyanhiphop|7|2||w
cambodianrock|7|2||w
koreanrock|51|8|286464|wd
modernrock|49|7|399155|wd
laopop|21|4||w
slaphouse|21|4||w
lithuanianrock|21|4||w
latvianrock|14|3||w
macedonianhiphop|2|1||w
burmesehiphop|7|2||w
mongolianhiphop|14|3||w
ranchera|77|19|3518718|wd
corrido|70|14|2943824|wd
huapango|40|8||w
grupera|23|6|2353|wd
duranguense|26|5||w
quebradita|21|4||w
nortenosax|14|3||w
mexicanhiphop|14|2|9706|wd
mexicanpop|7|2||w
sierrena|25|2|96197|wd
technobanda|29|2|195508|wd
tamborazo|7|2||w
nasheed|62|31|15364|wd
rockkapak|14|3||w
malaysianhiphop|2|1||w
upliftingtrance|50|14|39766|wd
dutchjazz|26|5||w
levenslied|41|6|131446|wd
dutchhiphop|41|4|457589|wd
dutchrock|21|4||w
dutchpunk|14|3||w
blackmetal2|86|70|292820|wd
joik|55|29|5091|wd
symphonicblackmeta|73|28|216730|wd
nightcore|67|23|133729|wd
cybermetal|26|5||w
norwegianrock|26|5||w
russmusic|22|4|9456|wd
tromstechnoscene|2|1||w
dohori|26|5||w
kapahaka|35|7||w
newzealandrockmusi|7|2||w
huayno|48|14|27387|wd
marinera|37|13|2635|wd
musicacriolla|31|6|16380|wd
peruviancumbia|38|5|123767|wd
peruvianrock|23|4|12956|wd
manilasound|26|5|11822|wd
pinoyrock|31|4|73254|wd
kundiman|14|4|279|wd
bangladeshirock|7|2||w
pakistanirock|5|2|33|wd
pakistanihiphop|2|1||w
seashanty|87|27|24316404|wd
sungpoetry|43|9|44580|wd
polishhiphop|19|4|4213|wd
polishrockmusic|14|3||w
polishreggae|2|1||w
cantealentejano|38|14|1645|wd
portugueserock|26|5||w
hiphoptuga|27|4|28202|wd
coimbrafado|14|3||w
paraguayanpolka|16|5|0|wd
manele|63|20|113664|wd
romanianfolkmusic|25|4|20001|wd
popcornmusic|22|3|24090|wd
romanianhiphop|10|3|198|wd
romanianrock|14|3||w
balkanbrass|36|8|18228|wd
hardbass|75|24||w
russianromance|27|8|1050|wd
russianjazz|7|2||w
vikingmetal|81|43|246161|wd
martialindustrial|41|17|1129|wd
swedishdeathmetal|54|13||w
skweee|47|10||w
progg|30|8|3891|wd
epadunk|26|5||w
swedishhiphop|26|5||w
swedishpunk|17|5|78|wd
slovenianhiphop|26|5||w
slovakhiphop|14|3||w
kaseko|35|9|8084|wd
baithakgana|16|5|1|wd
cumbiasalvadorena|7|2||w
thaipop|45|7|159379|wd
thairock|21|4||w
thaihiphop|7|2||w
ottomanclassicalmu|52|15|43297|wd
turkishhiphop|44|5|445361|wd
bozlak|14|3||w
taiwaneserock|14|3||w
tanzanianhiphop|21|4||w
ukrainianrock|43|9||w
ukrainianhiphop|14|3||w
ukrainianpop|24|3|37864|wd
ukrainianmetal|14|3||w
popmusic|100|124|36086972|wd
progressiverock|97|64|5659007|wd
newwave|97|55|15493258|wd
bluesrock|97|55|10421385|wd
doommetal|94|54|3189834|wd
gothicmetal|86|55|455806|wd
ambientmusic|87|53|610688|wd
glamrock|83|52|251698|wd
gothicrock|93|53|3006014|wd
synthpop|94|53|3819884|wd
artrock|92|50|2821421|wd
grindcore|84|49|294796|wd
speedmetal|90|47|1551747|wd
britishinvasion|68|42|21236|wd
industrialmusic|73|41|59997|wd
electronicrock|87|37|1434445|wd
oi|67|37|27398|wd
electropop|91|36|5281359|wd
breakbeat|68|33|43315|wd
newromantic|81|32|676235|wd
spacerock|85|32|1844224|wd
anarchopunk|79|30|531870|wd
djent|74|31|162510|wd
industrialrock|67|30|53657|wd
jungle|66|30|49190|wd
synthwave|66|31|38139|wd
deathdoom|73|28|214656|wd
canterburyscene|61|27|25327|wd
folkpunk|57|26|11188|wd
happyhardcore|52|26|2668|wd
celticpunk|52|25|3972|wd
hinrg|73|25|297330|wd
musichall|76|25||w
progressivehouse|71|25|204040|wd
pubrock|81|25|2338502|wd
bigbeat|69|23|214234|wd
folktronica|74|23|684863|wd
goregrind|65|23|99053|wd
alternativedance|76|20|1968059|wd
dbeat|69|20||w
loungemusic|69|20||w
electronicore|67|19||w
ragarock|67|19||w
sophistipop|63|19|145563|wd
artpop|61|17|150529|wd
britishblues|56|17|63498|wd
etherealwave|61|17|150423|wd
liquiddrumandbass|55|17|50203|wd
ambienthouse|61|16||w
boogierock|61|16|167171|wd
funkyhouse|45|16|6520|wd
streetpunk|48|16|14992|wd
futurehouse|59|15||w
hardhouse|44|15|7205|wd
newrave|56|15|104794|wd
powerelectronics|37|15|235|wd
tweepop|40|15|2237|wd
darkstep|57|14||w
bassline|37|11|5320|wd
speedgarage|49|11||w
modrevival|54|10|243526|wd
raggajungle|33|9|5251|wd
alternativepop|44|8|98981|wd
brokenbeat|32|8|7442|wd
freakbeat|28|8|1678|wd
nuskoolbreaks|51|8|304216|wd
ukrap|57|8|1270216|wd
freeformhardcore|35|7||w
futuregarage|54|7|1111152|wd
industrialtechno|35|7||w
jazzstep|35|7||w
ukfunky|30|7|8123|wd
britishjazz|26|5||w
ukbass|21|4||w
puirtabeul|21|4||w
bleeptechno|14|3||w
britishdanceband|14|3||w
bothyballad|7|2||w
punknroll|7|2||w
scottishhiphop|7|2||w
scottishfolkmusic|6|2|146|wd
welshhiphop|7|2||w
britishsoul|30|1|504391|wd
rockandroll|91|94|955204|wd
rhythmandblues|97|84|4678523|wd
hardrock|99|76|19791667|wd
alternativerock|99|71|38202763|wd
numetal|98|67|12635369|wd
housemusic|92|66|1267179|wd
deathmetal|89|64|672435|wd
hardcorepunk|90|62|842417|wd
techno|83|62|187474|wd
poprock|98|62|18051521|wd
ragtime|80|58|126807|wd
folkrock|96|56|4922061|wd
progressivemetal|94|55|3082867|wd
alternativemetal|97|54|12635369|wd
industrialmetal|95|54|4674737|wd
swing|87|48|730733|wd
metalcore|93|49|2973307|wd
glammetal|95|49|7411557|wd
garagerock|93|46|4190537|wd
newagemusic|75|47|75262|wd
groovemetal|94|46|6921263|wd
poppunk|94|45|10236502|wd
countryrock|84|43|503134|wd
spirituals|71|44|36251|wd
trapmusic|95|42|13251347|wd
dancepop|92|41|4112810|wd
deathcore|83|38|518007|wd
noiserock|85|39|728865|wd
posthardcore|87|39|1094181|wd
raprock|86|38|1130277|wd
softrock|90|39|2651236|wd
experimentalrock|82|38|472484|wd
funkmetal|89|38|2093406|wd
postgrunge|92|38|7428218|wd
stonerrock|88|38|1506260|wd
vaporwave|61|38|4945|wd
boogiewoogie|74|36|105393|wd
christianmetal|78|37|201044|wd
riotgrrrl|70|37|47021|wd
christianrock|84|36|740753|wd
cooljazz|84|35|899757|wd
easylistening|83|36|703295|wd
gangstarap|89|35|4427814|wd
experimentalmusic|87|34|2066078|wd
sludgemetal|80|36|321120|wd
crustpunk|64|35|13982|wd
neoclassicalmetal|75|35|135168|wd
postmetal|72|35|78478|wd
powerpop|90|35|4609845|wd
bubblegummusic|64|34|16705|wd
nowave|79|34|350025|wd
rapmetal|71|33|85980|wd
baroquepop|84|33|1126815|wd
dreampop|80|33|516007|wd
skapunk|61|33|10655|wd
screamo|81|32|640231|wd
acidrock|88|32|4285013|wd
funkrock|73|32|137446|wd
mathrock|72|32|115787|wd
skiffle|84|32||w
southernrock|84|32|1432981|wd
acidhouse|59|30|11234|wd
alternativehiphop|85|30|2986095|wd
contemporaryfolkmu|50|27|909|wd
hardbop|79|31|504501|wd
horrorpunk|69|31|76181|wd
teenpop|84|31|1743851|wd
technicaldeathmeta|71|30|122732|wd
deltablues|78|30|445995|wd
dronemetal|61|30|16681|wd
indiefolk|86|30|3297771|wd
surfmusic|80|30|762927|wd
darkambient|52|28|1302|wd
protopunk|77|29|443762|wd
crunk|74|28|245224|wd
eastcoasthiphop|85|27|4533370|wd
mashup|71|28|140832|wd
chicagoblues|72|27|172319|wd
crossoverthrash|73|27|232937|wd
gfunk|82|27|2231378|wd
tinpanalley|78|26||w
countryblues|76|25|625466|wd
hardcorehiphop|83|25|4427814|wd
janglepop|84|26|4466912|wd
jazzrap|47|26|5|wd
mathcore|66|25|97848|wd
smoothjazz|76|26|604244|wd
turntablism|54|25|7145|wd
avantgardejazz|73|24|454503|wd
battlerap|73|23||w
dancepunk|74|25|391226|wd
countrypop|76|25|654423|wd
drill|67|24|130696|wd
deathrock|60|25|24525|wd
horrorcore|75|24|660180|wd
psychobilly|58|25|17893|wd
skatepunk|81|24|3572188|wd
heartlandrock|72|24|319438|wd
instrumentalrock|71|24|249835|wd
melodichardcore|81|24|3316455|wd
oldschoolhiphop|75|23|757031|wd
nintendocore|52|23|6362|wd
chillwave|61|22|52018|wd
emorap|76|22|1180931|wd
electricblues|81|22|4581273|wd
glitch|64|21|115199|wd
poprap|80|22|4405771|wd
jazzfunk|68|21|242337|wd
latinrock|76|21|1339753|wd
postdisco|52|21|8539|wd
westernswing|43|20|91|wd
alternativecountry|67|20|230628|wd
psychedelicfolk|75|20|1406799|wd
jumpblues|46|20|2267|wd
melodicmetalcore|73|19|1221829|wd
neopsychedelia|76|20|1720574|wd
noisepop|56|19|34622|wd
stridepiano|68|20|278703|wd
artpunk|68|19|394703|wd
contemporarychrist|74|19|1350889|wd
dancerock|75|19|1765458|wd
dronemusic|61|19|96692|wd
hiphouse|67|19|281081|wd
glampunk|42|19|236|wd
garagepunk|62|19|123265|wd
moombahton|71|19|814763|wd
texasblues|66|19|242046|wd
gypsypunk|60|18|103241|wd
psychedelicpop|73|18|1489751|wd
queercore|54|18|29481|wd
rootsrock|62|18|142195|wd
antifolk|63|17|232797|wd
boombap|58|17|96203|wd
deathgrind|56|17|63061|wd
outlawcountry|58|17|91803|wd
piedmontblues|42|17|2291|wd
southernhiphop|77|17|8497870|wd
comedyrock|66|16|568367|wd
undergroundhiphop|62|16|245489|wd
comedyhiphop|70|15|1801458|wd
cowpunk|38|15|455|wd
politicalhiphop|67|15|1054033|wd
powerviolence|48|15|19924|wd
psychedelicsoul|46|15|12202|wd
punkblues|59|15||w
souljazz|52|15|40563|wd
boogaloo|41|14|5569|wd
christianpunk|37|14|1111|wd
countryrap|61|14|326638|wd
freestylemusic|58|14|158209|wd
miamibass|40|14|4069|wd
oldtimemusic|49|14|35407|wd
operaticpop|52|14|61623|wd
urbancontemporary|69|14|2648013|wd
bitpop|46|13|24640|wd
classicfemaleblues|37|13|1837|wd
christianhiphop|64|13|908690|wd
ghettotech|54|13||w
slowcore|48|13|30879|wd
sunshinepop|60|13|301448|wd
tribalhouse|36|13|997|wd
swamprock|50|13|53305|wd
wizardrock|39|13|4171|wd
geekrock|51|12|88614|wd
illbient|52|12||w
louisianablues|32|12|57|wd
jerseyclub|56|12|230274|wd
memphisblues|52|12||w
memphisrap|60|12|542311|wd
pianorock|62|12|693928|wd
quietstorm|52|12||w
swampblues|35|12|2140|wd
soulblues|49|12|60036|wd
chicanorap|54|11|197175|wd
choppedandscrewed|44|11|29378|wd
midwestemo|47|10|80942|wd
lowercase|49|11||w
paisleyunderground|51|11|121636|wd
nerdcore|61|10|1181775|wd
southernsoul|43|11|21663|wd
swingrevival|39|10|12889|wd
bakersfieldsound|43|9||w
christianhardcore|36|10|6310|wd
conscioushiphop|47|10|71255|wd
latinhouse|45|10|51192|wd
neworleansblues|47|10||w
reggaerock|44|10|42481|wd
divahouse|43|9||w
footwork|33|9|5700|wd
melodicblackmetal|35|9|8354|wd
palmdesertscene|40|9|23938|wd
pluggmusic|54|9|425815|wd
sacredharp|43|9||w
brostep|40|8||w
bouncemusic|26|8|718|wd
christianalternati|45|8|108288|wd
glitchhop|33|7|14916|wd
pianoblues|40|8||w
emopop|60|8|2919202|wd
industrialhiphop|22|7|18|wd
honkytonk|40|6|103039|wd
slackerrock|36|7|27553|wd
newyorkhardcore|45|7|169687|wd
sleazerock|53|7|872137|wd
baltimoreclub|21|6|411|wd
chicagosoul|25|6|4261|wd
jazzpop|34|6|35981|wd
minneapolissound|28|6|9099|wd
postblackmetal|21|6|664|wd
protometal|31|6||w
trapmetal|47|6|459670|wd
reddirt|21|6|285|wd
southerngospel|22|6|1124|wd
experimentalhiphop|42|5|264602|wd
gospelblues|26|5||w
outsiderhouse|26|5||w
progressivepsytran|26|5||w
detroitrock|21|4||w
easycore|35|4|131638|wd
floridadeathmetal|14|3||w
latinhiphop|50|4|4543497|wd
riddim|37|4|200427|wd
smoothsoul|21|4||w
bedroompop|42|3|1510956|wd
bostonhardcore|14|3||w
chicagohardcore|14|3||w
digicore|21|3|20505|wd
houstonhiphop|14|3||w
nativeamericanhiph|11|3|762|wd
traditionalbluegra|14|3||w
vocaljazz|26|3|54051|wd
atlantahiphop|25|2|92831|wd
brooklyndrill|24|2|79393|wd
chicanopunk|3|1|440|wd
chicagohiphop|14|2|8659|wd
dmvhiphop|38|2|1445905|wd
livetronica|6|2|173|wd
newmexicomusic|6|2|124|wd
pluggnb|16|2|14428|wd
sass|6|2|316|wd
beachmusic|2|1||w
chicagodrill|10|1|7375|wd
collegiateacappell|5|1|1416|wd
crackrocksteady|12|1|12741|wd
christianrb|16|1|27691|wd
nerdfolk|3|1|324|wd
neonpoppunk|16|1|32860|wd
oldtimefiddle|2|1||w
neworleanssoul|2|1||w
scamrap|13|1|18132|wd
uruguayanrock|31|6||w
gaitazuliana|29|7|5765|wd
venezuelanrock|14|3||w
vinahouse|14|3||w
vietnameserock|7|2||w
vietnamesehiphop|2|1||w
maskandi|32|6|23960|wd
zimdancehall|21|4||w
zimbabweanhiphop|1|1|1|wd`.split(`
`).filter(Boolean).map(e=>{let[t,n,r,i,a]=e.split(`|`);return[t,{pop:+n,langs:r?+r:null,fans:i?+i:null,src:a}]})),tr=e=>er.get(e)?.pop??0;export{Xn as a,ft as c,Gn as d,Yn as f,Zn as i,xn as l,$n as n,Te as o,Qn as r,xt as s,tr as t,St as u};