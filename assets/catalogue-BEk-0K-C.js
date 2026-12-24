function e(e,t){return e==null||t==null?NaN:e<t?-1:e>t?1:e>=t?0:NaN}function t(e,t){return e==null||t==null?NaN:t<e?-1:t>e?1:t>=e?0:NaN}function n(n){let i,a,o;n.length===2?(i=n===e||n===t?n:r,a=n,o=n):(i=e,a=(t,r)=>e(n(t),r),o=(e,t)=>n(e)-t);function s(e,t,n=0,r=e.length){if(n<r){if(i(t,t)!==0)return r;do{let i=n+r>>>1;a(e[i],t)<0?n=i+1:r=i}while(n<r)}return n}function c(e,t,n=0,r=e.length){if(n<r){if(i(t,t)!==0)return r;do{let i=n+r>>>1;a(e[i],t)<=0?n=i+1:r=i}while(n<r)}return n}function l(e,t,n=0,r=e.length){let i=s(e,t,n,r-1);return i>n&&o(e[i-1],t)>-o(e[i],t)?i-1:i}return{left:s,center:l,right:c}}function r(){return 0}function i(e){return e===null?NaN:+e}var a=n(e);a.right,a.left,n(i).center;var o=class{constructor(){this._partials=new Float64Array(32),this._n=0}add(e){let t=this._partials,n=0;for(let r=0;r<this._n&&r<32;r++){let i=t[r],a=e+i,o=Math.abs(e)<Math.abs(i)?e-(a-i):i-(a-e);o&&(t[n++]=o),e=a}return t[n]=e,this._n=n+1,this}valueOf(){let e=this._partials,t=this._n,n,r,i,a=0;if(t>0){for(a=e[--t];t>0&&(n=a,r=e[--t],a=n+r,i=r-(a-n),!i););t>0&&(i<0&&e[t-1]<0||i>0&&e[t-1]>0)&&(r=i*2,n=a+r,r==n-a&&(a=n))}return a}};Array.prototype.slice;function*s(e){for(let t of e)yield*t}function c(e){return Array.from(s(e))}var l=1e-6,u=1e-12,d=Math.PI,f=d/2,p=d/4,m=d*2,h=180/d,g=d/180,_=Math.abs,v=Math.atan,y=Math.atan2,b=Math.cos,x=Math.exp,S=Math.hypot,C=Math.log,w=Math.sin,T=Math.sign||function(e){return e>0?1:e<0?-1:0},E=Math.sqrt,D=Math.tan;function O(e){return e>1?0:e<-1?d:Math.acos(e)}function k(e){return e>1?f:e<-1?-f:Math.asin(e)}function A(e){return(e=w(e/2))*e}function j(){}function M(e,t){e&&P.hasOwnProperty(e.type)&&P[e.type](e,t)}var N={Feature:function(e,t){M(e.geometry,t)},FeatureCollection:function(e,t){for(var n=e.features,r=-1,i=n.length;++r<i;)M(n[r].geometry,t)}},P={Sphere:function(e,t){t.sphere()},Point:function(e,t){e=e.coordinates,t.point(e[0],e[1],e[2])},MultiPoint:function(e,t){for(var n=e.coordinates,r=-1,i=n.length;++r<i;)e=n[r],t.point(e[0],e[1],e[2])},LineString:function(e,t){F(e.coordinates,t,0)},MultiLineString:function(e,t){for(var n=e.coordinates,r=-1,i=n.length;++r<i;)F(n[r],t,0)},Polygon:function(e,t){I(e.coordinates,t)},MultiPolygon:function(e,t){for(var n=e.coordinates,r=-1,i=n.length;++r<i;)I(n[r],t)},GeometryCollection:function(e,t){for(var n=e.geometries,r=-1,i=n.length;++r<i;)M(n[r],t)}};function F(e,t,n){var r=-1,i=e.length-n,a;for(t.lineStart();++r<i;)a=e[r],t.point(a[0],a[1],a[2]);t.lineEnd()}function I(e,t){var n=-1,r=e.length;for(t.polygonStart();++n<r;)F(e[n],t,1);t.polygonEnd()}function L(e,t){e&&N.hasOwnProperty(e.type)?N[e.type](e,t):M(e,t)}new o,new o;function R(e){return[y(e[1],e[0]),k(e[2])]}function ee(e){var t=e[0],n=e[1],r=b(n);return[r*b(t),r*w(t),w(n)]}function z(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]}function te(e,t){return[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]]}function B(e,t){e[0]+=t[0],e[1]+=t[1],e[2]+=t[2]}function V(e,t){return[e[0]*t,e[1]*t,e[2]*t]}function ne(e){var t=E(e[0]*e[0]+e[1]*e[1]+e[2]*e[2]);e[0]/=t,e[1]/=t,e[2]/=t}var H,re,ie,ae,oe,se,ce,le,ue,de,fe,pe,me,U,W,G,K={sphere:j,point:he,lineStart:_e,lineEnd:be,polygonStart:function(){K.lineStart=xe,K.lineEnd=Se},polygonEnd:function(){K.lineStart=_e,K.lineEnd=be}};function he(e,t){e*=g,t*=g;var n=b(t);ge(n*b(e),n*w(e),w(t))}function ge(e,t,n){++H,ie+=(e-ie)/H,ae+=(t-ae)/H,oe+=(n-oe)/H}function _e(){K.point=ve}function ve(e,t){e*=g,t*=g;var n=b(t);U=n*b(e),W=n*w(e),G=w(t),K.point=ye,ge(U,W,G)}function ye(e,t){e*=g,t*=g;var n=b(t),r=n*b(e),i=n*w(e),a=w(t),o=y(E((o=W*a-G*i)*o+(o=G*r-U*a)*o+(o=U*i-W*r)*o),U*r+W*i+G*a);re+=o,se+=o*(U+(U=r)),ce+=o*(W+(W=i)),le+=o*(G+(G=a)),ge(U,W,G)}function be(){K.point=he}function xe(){K.point=Ce}function Se(){we(pe,me),K.point=he}function Ce(e,t){pe=e,me=t,e*=g,t*=g,K.point=we;var n=b(t);U=n*b(e),W=n*w(e),G=w(t),ge(U,W,G)}function we(e,t){e*=g,t*=g;var n=b(t),r=n*b(e),i=n*w(e),a=w(t),o=W*a-G*i,s=G*r-U*a,c=U*i-W*r,l=S(o,s,c),u=k(l),d=l&&-u/l;ue.add(d*o),de.add(d*s),fe.add(d*c),re+=u,se+=u*(U+(U=r)),ce+=u*(W+(W=i)),le+=u*(G+(G=a)),ge(U,W,G)}function Te(e){H=re=ie=ae=oe=se=ce=le=0,ue=new o,de=new o,fe=new o,L(e,K);var t=+ue,n=+de,r=+fe,i=S(t,n,r);return i<u&&(t=se,n=ce,r=le,re<l&&(t=ie,n=ae,r=oe),i=S(t,n,r),i<u)?[NaN,NaN]:[y(n,t)*h,k(r/i)*h]}function Ee(e,t){function n(n,r){return n=e(n,r),t(n[0],n[1])}return e.invert&&t.invert&&(n.invert=function(n,r){return n=t.invert(n,r),n&&e.invert(n[0],n[1])}),n}function De(e,t){return _(e)>d&&(e-=Math.round(e/m)*m),[e,t]}De.invert=De;function Oe(e,t,n){return(e%=m)?t||n?Ee(Ae(e),je(t,n)):Ae(e):t||n?je(t,n):De}function ke(e){return function(t,n){return t+=e,_(t)>d&&(t-=Math.round(t/m)*m),[t,n]}}function Ae(e){var t=ke(e);return t.invert=ke(-e),t}function je(e,t){var n=b(e),r=w(e),i=b(t),a=w(t);function o(e,t){var o=b(t),s=b(e)*o,c=w(e)*o,l=w(t),u=l*n+s*r;return[y(c*i-u*a,s*n-l*r),k(u*i+c*a)]}return o.invert=function(e,t){var o=b(t),s=b(e)*o,c=w(e)*o,l=w(t),u=l*i-c*a;return[y(c*i+l*a,s*n+u*r),k(u*n-s*r)]},o}function Me(e){e=Oe(e[0]*g,e[1]*g,e.length>2?e[2]*g:0);function t(t){return t=e(t[0]*g,t[1]*g),t[0]*=h,t[1]*=h,t}return t.invert=function(t){return t=e.invert(t[0]*g,t[1]*g),t[0]*=h,t[1]*=h,t},t}function Ne(e,t,n,r,i,a){if(n){var o=b(t),s=w(t),c=r*n;i==null?(i=t+r*m,a=t-c/2):(i=Pe(o,i),a=Pe(o,a),(r>0?i<a:i>a)&&(i+=r*m));for(var l,u=i;r>0?u>a:u<a;u-=c)l=R([o,-s*b(u),-s*w(u)]),e.point(l[0],l[1])}}function Pe(e,t){t=ee(t),t[0]-=e,ne(t);var n=O(-t[1]);return((-t[2]<0?-n:n)+m-l)%m}function Fe(){var e=[],t;return{point:function(e,n,r){t.push([e,n,r])},lineStart:function(){e.push(t=[])},lineEnd:j,rejoin:function(){e.length>1&&e.push(e.pop().concat(e.shift()))},result:function(){var n=e;return e=[],t=null,n}}}function Ie(e,t){return _(e[0]-t[0])<l&&_(e[1]-t[1])<l}function Le(e,t,n,r){this.x=e,this.z=t,this.o=n,this.e=r,this.v=!1,this.n=this.p=null}function Re(e,t,n,r,i){var a=[],o=[],s,c;if(e.forEach(function(e){if(!((t=e.length-1)<=0)){var t,n=e[0],r=e[t],c;if(Ie(n,r)){if(!n[2]&&!r[2]){for(i.lineStart(),s=0;s<t;++s)i.point((n=e[s])[0],n[1]);i.lineEnd();return}r[0]+=2*l}a.push(c=new Le(n,e,null,!0)),o.push(c.o=new Le(n,null,c,!1)),a.push(c=new Le(r,e,null,!1)),o.push(c.o=new Le(r,null,c,!0))}}),a.length){for(o.sort(t),ze(a),ze(o),s=0,c=o.length;s<c;++s)o[s].e=n=!n;for(var u=a[0],d,f;;){for(var p=u,m=!0;p.v;)if((p=p.n)===u)return;d=p.z,i.lineStart();do{if(p.v=p.o.v=!0,p.e){if(m)for(s=0,c=d.length;s<c;++s)i.point((f=d[s])[0],f[1]);else r(p.x,p.n.x,1,i);p=p.n}else{if(m)for(d=p.p.z,s=d.length-1;s>=0;--s)i.point((f=d[s])[0],f[1]);else r(p.x,p.p.x,-1,i);p=p.p}p=p.o,d=p.z,m=!m}while(!p.v);i.lineEnd()}}}function ze(e){if(t=e.length){for(var t,n=0,r=e[0],i;++n<t;)r.n=i=e[n],i.p=r,r=i;r.n=i=e[0],i.p=r}}function Be(e){return _(e[0])<=d?e[0]:T(e[0])*((_(e[0])+d)%m-d)}function Ve(e,t){var n=Be(t),r=t[1],i=w(r),a=[w(n),-b(n),0],s=0,c=0,h=new o;i===1?r=f+l:i===-1&&(r=-f-l);for(var g=0,_=e.length;g<_;++g)if(x=(v=e[g]).length)for(var v,x,S=v[x-1],C=Be(S),T=S[1]/2+p,E=w(T),D=b(T),O=0;O<x;++O,C=j,E=N,D=P,S=A){var A=v[O],j=Be(A),M=A[1]/2+p,N=w(M),P=b(M),F=j-C,I=F>=0?1:-1,L=I*F,R=L>d,z=E*N;if(h.add(y(z*I*w(L),D*P+z*b(L))),s+=R?F+I*m:F,R^C>=n^j>=n){var B=te(ee(S),ee(A));ne(B);var V=te(a,B);ne(V);var H=(R^F>=0?-1:1)*k(V[2]);(r>H||r===H&&(B[0]||B[1]))&&(c+=R^F>=0?1:-1)}}return(s<-l||s<l&&h<-u)^c&1}function He(e,t,n,r){return function(i){var a=t(i),o=Fe(),s=t(o),l=!1,u,d,f,p={point:m,lineStart:g,lineEnd:_,polygonStart:function(){p.point=v,p.lineStart=y,p.lineEnd=b,d=[],u=[]},polygonEnd:function(){p.point=m,p.lineStart=g,p.lineEnd=_,d=c(d);var e=Ve(u,r);d.length?(l||(i.polygonStart(),l=!0),Re(d,We,e,n,i)):e&&(l||(i.polygonStart(),l=!0),i.lineStart(),n(null,null,1,i),i.lineEnd()),l&&(i.polygonEnd(),l=!1),d=u=null},sphere:function(){i.polygonStart(),i.lineStart(),n(null,null,1,i),i.lineEnd(),i.polygonEnd()}};function m(t,n){e(t,n)&&i.point(t,n)}function h(e,t){a.point(e,t)}function g(){p.point=h,a.lineStart()}function _(){p.point=m,a.lineEnd()}function v(e,t){f.push([e,t]),s.point(e,t)}function y(){s.lineStart(),f=[]}function b(){v(f[0][0],f[0][1]),s.lineEnd();var e=s.clean(),t=o.result(),n,r=t.length,a,c,p;if(f.pop(),u.push(f),f=null,r){if(e&1){if(c=t[0],(a=c.length-1)>0){for(l||(i.polygonStart(),l=!0),i.lineStart(),n=0;n<a;++n)i.point((p=c[n])[0],p[1]);i.lineEnd()}}else r>1&&e&2&&t.push(t.pop().concat(t.shift())),d.push(t.filter(Ue))}}return p}}function Ue(e){return e.length>1}function We(e,t){return((e=e.x)[0]<0?e[1]-f-l:f-e[1])-((t=t.x)[0]<0?t[1]-f-l:f-t[1])}var Ge=He(function(){return!0},Ke,Je,[-d,-f]);function Ke(e){var t=NaN,n=NaN,r=NaN,i;return{lineStart:function(){e.lineStart(),i=1},point:function(a,o){var s=a>0?d:-d,c=_(a-t);_(c-d)<l?(e.point(t,n=(n+o)/2>0?f:-f),e.point(r,n),e.lineEnd(),e.lineStart(),e.point(s,n),e.point(a,n),i=0):r!==s&&c>=d&&(_(t-r)<l&&(t-=r*l),_(a-s)<l&&(a-=s*l),n=qe(t,n,a,o),e.point(r,n),e.lineEnd(),e.lineStart(),e.point(s,n),i=0),e.point(t=a,n=o),r=s},lineEnd:function(){e.lineEnd(),t=n=NaN},clean:function(){return 2-i}}}function qe(e,t,n,r){var i,a,o=w(e-n);return _(o)>l?v((w(t)*(a=b(r))*w(n)-w(r)*(i=b(t))*w(e))/(i*a*o)):(t+r)/2}function Je(e,t,n,r){var i;if(e==null)i=n*f,r.point(-d,i),r.point(0,i),r.point(d,i),r.point(d,0),r.point(d,-i),r.point(0,-i),r.point(-d,-i),r.point(-d,0),r.point(-d,i);else if(_(e[0]-t[0])>l){var a=e[0]<t[0]?d:-d;i=n*a/2,r.point(-a,i),r.point(0,i),r.point(a,i)}else r.point(t[0],t[1])}function Ye(e){var t=b(e),n=2*g,r=t>0,i=_(t)>l;function a(t,r,i,a){Ne(a,e,n,i,t,r)}function o(e,n){return b(e)*b(n)>t}function s(e){var t,n,a,s,l;return{lineStart:function(){s=a=!1,l=1},point:function(f,p){var m=[f,p],h,g=o(f,p),_=r?g?0:u(f,p):g?u(f+(f<0?d:-d),p):0;if(!t&&(s=a=g)&&e.lineStart(),g!==a&&(h=c(t,m),(!h||Ie(t,h)||Ie(m,h))&&(m[2]=1)),g!==a)l=0,g?(e.lineStart(),h=c(m,t),e.point(h[0],h[1])):(h=c(t,m),e.point(h[0],h[1],2),e.lineEnd()),t=h;else if(i&&t&&r^g){var v;!(_&n)&&(v=c(m,t,!0))&&(l=0,r?(e.lineStart(),e.point(v[0][0],v[0][1]),e.point(v[1][0],v[1][1]),e.lineEnd()):(e.point(v[1][0],v[1][1]),e.lineEnd(),e.lineStart(),e.point(v[0][0],v[0][1],3)))}!g||t&&Ie(t,m)||e.point(m[0],m[1]),t=m,a=g,n=_},lineEnd:function(){a&&e.lineEnd(),t=null},clean:function(){return l|(s&&a)<<1}}}function c(e,n,r){var i=ee(e),a=ee(n),o=[1,0,0],s=te(i,a),c=z(s,s),u=s[0],f=c-u*u;if(!f)return!r&&e;var p=t*c/f,m=-t*u/f,h=te(o,s),g=V(o,p);B(g,V(s,m));var v=h,y=z(g,v),b=z(v,v),x=y*y-b*(z(g,g)-1);if(!(x<0)){var S=E(x),C=V(v,(-y-S)/b);if(B(C,g),C=R(C),!r)return C;var w=e[0],T=n[0],D=e[1],O=n[1],k;T<w&&(k=w,w=T,T=k);var A=T-w,j=_(A-d)<l,M=j||A<l;if(!j&&O<D&&(k=D,D=O,O=k),M?j?D+O>0^C[1]<(_(C[0]-w)<l?D:O):D<=C[1]&&C[1]<=O:A>d^(w<=C[0]&&C[0]<=T)){var N=V(v,(-y+S)/b);return B(N,g),[C,R(N)]}}}function u(t,n){var i=r?e:d-e,a=0;return t<-i?a|=1:t>i&&(a|=2),n<-i?a|=4:n>i&&(a|=8),a}return He(o,s,a,r?[0,-e]:[-d,e-d])}function Xe(e,t,n,r,i,a){var o=e[0],s=e[1],c=t[0],l=t[1],u=0,d=1,f=c-o,p=l-s,m=n-o;if(!(!f&&m>0)){if(m/=f,f<0){if(m<u)return;m<d&&(d=m)}else if(f>0){if(m>d)return;m>u&&(u=m)}if(m=i-o,!(!f&&m<0)){if(m/=f,f<0){if(m>d)return;m>u&&(u=m)}else if(f>0){if(m<u)return;m<d&&(d=m)}if(m=r-s,!(!p&&m>0)){if(m/=p,p<0){if(m<u)return;m<d&&(d=m)}else if(p>0){if(m>d)return;m>u&&(u=m)}if(m=a-s,!(!p&&m<0)){if(m/=p,p<0){if(m>d)return;m>u&&(u=m)}else if(p>0){if(m<u)return;m<d&&(d=m)}return u>0&&(e[0]=o+u*f,e[1]=s+u*p),d<1&&(t[0]=o+d*f,t[1]=s+d*p),!0}}}}}var Ze=1e9,Qe=-Ze;function $e(e,t,n,r){function i(i,a){return e<=i&&i<=n&&t<=a&&a<=r}function a(i,a,s,c){var l=0,d=0;if(i==null||(l=o(i,s))!==(d=o(a,s))||u(i,a)<0^s>0)do c.point(l===0||l===3?e:n,l>1?r:t);while((l=(l+s+4)%4)!==d);else c.point(a[0],a[1])}function o(r,i){return _(r[0]-e)<l?i>0?0:3:_(r[0]-n)<l?i>0?2:1:_(r[1]-t)<l?+(i>0):i>0?3:2}function s(e,t){return u(e.x,t.x)}function u(e,t){var n=o(e,1),r=o(t,1);return n===r?n===0?t[1]-e[1]:n===1?e[0]-t[0]:n===2?e[1]-t[1]:t[0]-e[0]:n-r}return function(o){var l=o,u=Fe(),d,f,p,m,h,g,_,v,y,b,x,S={point:C,lineStart:D,lineEnd:O,polygonStart:T,polygonEnd:E};function C(e,t){i(e,t)&&l.point(e,t)}function w(){for(var t=0,n=0,i=f.length;n<i;++n)for(var a=f[n],o=1,s=a.length,c=a[0],l,u,d=c[0],p=c[1];o<s;++o)l=d,u=p,c=a[o],d=c[0],p=c[1],u<=r?p>r&&(d-l)*(r-u)>(p-u)*(e-l)&&++t:p<=r&&(d-l)*(r-u)<(p-u)*(e-l)&&--t;return t}function T(){l=u,d=[],f=[],x=!0}function E(){var e=w(),t=x&&e,n=(d=c(d)).length;(t||n)&&(o.polygonStart(),t&&(o.lineStart(),a(null,null,1,o),o.lineEnd()),n&&Re(d,s,e,a,o),o.polygonEnd()),l=o,d=f=p=null}function D(){S.point=k,f&&f.push(p=[]),b=!0,y=!1,_=v=NaN}function O(){d&&(k(m,h),g&&y&&u.rejoin(),d.push(u.result())),S.point=C,y&&l.lineEnd()}function k(a,o){var s=i(a,o);if(f&&p.push([a,o]),b)m=a,h=o,g=s,b=!1,s&&(l.lineStart(),l.point(a,o));else if(s&&y)l.point(a,o);else{var c=[_=Math.max(Qe,Math.min(Ze,_)),v=Math.max(Qe,Math.min(Ze,v))],u=[a=Math.max(Qe,Math.min(Ze,a)),o=Math.max(Qe,Math.min(Ze,o))];Xe(c,u,e,t,n,r)?(y||(l.lineStart(),l.point(c[0],c[1])),l.point(u[0],u[1]),s||l.lineEnd(),x=!1):s&&(l.lineStart(),l.point(a,o),x=!1)}_=a,v=o,y=s}return S}}var et,tt,nt,rt,q={sphere:j,point:j,lineStart:it,lineEnd:j,polygonStart:j,polygonEnd:j};function it(){q.point=ot,q.lineEnd=at}function at(){q.point=q.lineEnd=j}function ot(e,t){e*=g,t*=g,tt=e,nt=w(t),rt=b(t),q.point=st}function st(e,t){e*=g,t*=g;var n=w(t),r=b(t),i=_(e-tt),a=b(i),o=r*w(i),s=rt*n-nt*r*a,c=nt*n+rt*r*a;et.add(y(E(o*o+s*s),c)),tt=e,nt=n,rt=r}function ct(e){return et=new o,L(e,q),+et}var lt=[null,null],ut={type:`LineString`,coordinates:lt};function dt(e,t){return lt[0]=e,lt[1]=t,ct(ut)}var ft={Feature:function(e,t){return mt(e.geometry,t)},FeatureCollection:function(e,t){for(var n=e.features,r=-1,i=n.length;++r<i;)if(mt(n[r].geometry,t))return!0;return!1}},pt={Sphere:function(){return!0},Point:function(e,t){return ht(e.coordinates,t)},MultiPoint:function(e,t){for(var n=e.coordinates,r=-1,i=n.length;++r<i;)if(ht(n[r],t))return!0;return!1},LineString:function(e,t){return gt(e.coordinates,t)},MultiLineString:function(e,t){for(var n=e.coordinates,r=-1,i=n.length;++r<i;)if(gt(n[r],t))return!0;return!1},Polygon:function(e,t){return _t(e.coordinates,t)},MultiPolygon:function(e,t){for(var n=e.coordinates,r=-1,i=n.length;++r<i;)if(_t(n[r],t))return!0;return!1},GeometryCollection:function(e,t){for(var n=e.geometries,r=-1,i=n.length;++r<i;)if(mt(n[r],t))return!0;return!1}};function mt(e,t){return e&&pt.hasOwnProperty(e.type)?pt[e.type](e,t):!1}function ht(e,t){return dt(e,t)===0}function gt(e,t){for(var n,r,i,a=0,o=e.length;a<o;a++){if(r=dt(e[a],t),r===0||a>0&&(i=dt(e[a],e[a-1]),i>0&&n<=i&&r<=i&&(n+r-i)*(1-((n-r)/i)**2)<u*i))return!0;n=r}return!1}function _t(e,t){return!!Ve(e.map(vt),yt(t))}function vt(e){return e=e.map(yt),e.pop(),e}function yt(e){return[e[0]*g,e[1]*g]}function bt(e,t){return(e&&ft.hasOwnProperty(e.type)?ft[e.type]:mt)(e,t)}function xt(e,t){var n=e[0]*g,r=e[1]*g,i=t[0]*g,a=t[1]*g,o=b(r),s=w(r),c=b(a),l=w(a),u=o*b(n),d=o*w(n),f=c*b(i),p=c*w(i),m=2*k(E(A(a-r)+o*c*A(i-n))),_=w(m),v=m?function(e){var t=w(e*=m)/_,n=w(m-e)/_,r=n*u+t*f,i=n*d+t*p,a=n*s+t*l;return[y(i,r)*h,y(a,E(r*r+i*i))*h]}:function(){return[n*h,r*h]};return v.distance=m,v}var St=e=>e,Ct=new o,wt=new o,Tt,Et,Dt,Ot,J={point:j,lineStart:j,lineEnd:j,polygonStart:function(){J.lineStart=kt,J.lineEnd=Mt},polygonEnd:function(){J.lineStart=J.lineEnd=J.point=j,Ct.add(_(wt)),wt=new o},result:function(){var e=Ct/2;return Ct=new o,e}};function kt(){J.point=At}function At(e,t){J.point=jt,Tt=Dt=e,Et=Ot=t}function jt(e,t){wt.add(Ot*e-Dt*t),Dt=e,Ot=t}function Mt(){jt(Tt,Et)}var Y=1/0,Nt=Y,Pt=-Y,Ft=Pt,It={point:Lt,lineStart:j,lineEnd:j,polygonStart:j,polygonEnd:j,result:function(){var e=[[Y,Nt],[Pt,Ft]];return Pt=Ft=-(Nt=Y=1/0),e}};function Lt(e,t){e<Y&&(Y=e),e>Pt&&(Pt=e),t<Nt&&(Nt=t),t>Ft&&(Ft=t)}var Rt=0,zt=0,Bt=0,Vt=0,Ht=0,Ut=0,Wt=0,Gt=0,Kt=0,qt,Jt,X,Z,Q={point:$,lineStart:Yt,lineEnd:Qt,polygonStart:function(){Q.lineStart=$t,Q.lineEnd=en},polygonEnd:function(){Q.point=$,Q.lineStart=Yt,Q.lineEnd=Qt},result:function(){var e=Kt?[Wt/Kt,Gt/Kt]:Ut?[Vt/Ut,Ht/Ut]:Bt?[Rt/Bt,zt/Bt]:[NaN,NaN];return Rt=zt=Bt=Vt=Ht=Ut=Wt=Gt=Kt=0,e}};function $(e,t){Rt+=e,zt+=t,++Bt}function Yt(){Q.point=Xt}function Xt(e,t){Q.point=Zt,$(X=e,Z=t)}function Zt(e,t){var n=e-X,r=t-Z,i=E(n*n+r*r);Vt+=i*(X+e)/2,Ht+=i*(Z+t)/2,Ut+=i,$(X=e,Z=t)}function Qt(){Q.point=$}function $t(){Q.point=tn}function en(){nn(qt,Jt)}function tn(e,t){Q.point=nn,$(qt=X=e,Jt=Z=t)}function nn(e,t){var n=e-X,r=t-Z,i=E(n*n+r*r);Vt+=i*(X+e)/2,Ht+=i*(Z+t)/2,Ut+=i,i=Z*e-X*t,Wt+=i*(X+e),Gt+=i*(Z+t),Kt+=i*3,$(X=e,Z=t)}function rn(e){this._context=e}rn.prototype={_radius:4.5,pointRadius:function(e){return this._radius=e,this},polygonStart:function(){this._line=0},polygonEnd:function(){this._line=NaN},lineStart:function(){this._point=0},lineEnd:function(){this._line===0&&this._context.closePath(),this._point=NaN},point:function(e,t){switch(this._point){case 0:this._context.moveTo(e,t),this._point=1;break;case 1:this._context.lineTo(e,t);break;default:this._context.moveTo(e+this._radius,t),this._context.arc(e,t,this._radius,0,m)}},result:j};var an=new o,on,sn,cn,ln,un,dn={point:j,lineStart:function(){dn.point=fn},lineEnd:function(){on&&pn(sn,cn),dn.point=j},polygonStart:function(){on=!0},polygonEnd:function(){on=null},result:function(){var e=+an;return an=new o,e}};function fn(e,t){dn.point=pn,sn=ln=e,cn=un=t}function pn(e,t){ln-=e,un-=t,an.add(E(ln*ln+un*un)),ln=e,un=t}var mn,hn,gn,_n,vn=class{constructor(e){this._append=e==null?yn:bn(e),this._radius=4.5,this._=``}pointRadius(e){return this._radius=+e,this}polygonStart(){this._line=0}polygonEnd(){this._line=NaN}lineStart(){this._point=0}lineEnd(){this._line===0&&(this._+=`Z`),this._point=NaN}point(e,t){switch(this._point){case 0:this._append`M${e},${t}`,this._point=1;break;case 1:this._append`L${e},${t}`;break;default:if(this._append`M${e},${t}`,this._radius!==gn||this._append!==hn){let e=this._radius,t=this._;this._=``,this._append`m0,${e}a${e},${e} 0 1,1 0,${-2*e}a${e},${e} 0 1,1 0,${2*e}z`,gn=e,hn=this._append,_n=this._,this._=t}this._+=_n}}result(){let e=this._;return this._=``,e.length?e:null}};function yn(e){let t=1;this._+=e[0];for(let n=e.length;t<n;++t)this._+=arguments[t]+e[t]}function bn(e){let t=Math.floor(e);if(!(t>=0))throw RangeError(`invalid digits: ${e}`);if(t>15)return yn;if(t!==mn){let e=10**t;mn=t,hn=function(t){let n=1;this._+=t[0];for(let r=t.length;n<r;++n)this._+=Math.round(arguments[n]*e)/e+t[n]}}return hn}function xn(e,t){let n=3,r=4.5,i,a;function o(e){return e&&(typeof r==`function`&&a.pointRadius(+r.apply(this,arguments)),L(e,i(a))),a.result()}return o.area=function(e){return L(e,i(J)),J.result()},o.measure=function(e){return L(e,i(dn)),dn.result()},o.bounds=function(e){return L(e,i(It)),It.result()},o.centroid=function(e){return L(e,i(Q)),Q.result()},o.projection=function(t){return arguments.length?(i=t==null?(e=null,St):(e=t).stream,o):e},o.context=function(e){return arguments.length?(a=e==null?(t=null,new vn(n)):new rn(t=e),typeof r!=`function`&&a.pointRadius(r),o):t},o.pointRadius=function(e){return arguments.length?(r=typeof e==`function`?e:(a.pointRadius(+e),+e),o):r},o.digits=function(e){if(!arguments.length)return n;if(e==null)n=null;else{let t=Math.floor(e);if(!(t>=0))throw RangeError(`invalid digits: ${e}`);n=t}return t===null&&(a=new vn(n)),o},o.projection(e).digits(n).context(t)}function Sn(e){return function(t){var n=new Cn;for(var r in e)n[r]=e[r];return n.stream=t,n}}function Cn(){}Cn.prototype={constructor:Cn,point:function(e,t){this.stream.point(e,t)},sphere:function(){this.stream.sphere()},lineStart:function(){this.stream.lineStart()},lineEnd:function(){this.stream.lineEnd()},polygonStart:function(){this.stream.polygonStart()},polygonEnd:function(){this.stream.polygonEnd()}};function wn(e,t,n){var r=e.clipExtent&&e.clipExtent();return e.scale(150).translate([0,0]),r!=null&&e.clipExtent(null),L(n,e.stream(It)),t(It.result()),r!=null&&e.clipExtent(r),e}function Tn(e,t,n){return wn(e,function(n){var r=t[1][0]-t[0][0],i=t[1][1]-t[0][1],a=Math.min(r/(n[1][0]-n[0][0]),i/(n[1][1]-n[0][1])),o=+t[0][0]+(r-a*(n[1][0]+n[0][0]))/2,s=+t[0][1]+(i-a*(n[1][1]+n[0][1]))/2;e.scale(150*a).translate([o,s])},n)}function En(e,t,n){return Tn(e,[[0,0],t],n)}function Dn(e,t,n){return wn(e,function(n){var r=+t,i=r/(n[1][0]-n[0][0]),a=(r-i*(n[1][0]+n[0][0]))/2,o=-i*n[0][1];e.scale(150*i).translate([a,o])},n)}function On(e,t,n){return wn(e,function(n){var r=+t,i=r/(n[1][1]-n[0][1]),a=-i*n[0][0],o=(r-i*(n[1][1]+n[0][1]))/2;e.scale(150*i).translate([a,o])},n)}var kn=16,An=b(30*g);function jn(e,t){return+t?Nn(e,t):Mn(e)}function Mn(e){return Sn({point:function(t,n){t=e(t,n),this.stream.point(t[0],t[1])}})}function Nn(e,t){function n(r,i,a,o,s,c,u,d,f,p,m,h,g,v){var b=u-r,x=d-i,S=b*b+x*x;if(S>4*t&&g--){var C=o+p,w=s+m,T=c+h,D=E(C*C+w*w+T*T),O=k(T/=D),A=_(_(T)-1)<l||_(a-f)<l?(a+f)/2:y(w,C),j=e(A,O),M=j[0],N=j[1],P=M-r,F=N-i,I=x*P-b*F;(I*I/S>t||_((b*P+x*F)/S-.5)>.3||o*p+s*m+c*h<An)&&(n(r,i,a,o,s,c,M,N,A,C/=D,w/=D,T,g,v),v.point(M,N),n(M,N,A,C,w,T,u,d,f,p,m,h,g,v))}}return function(t){var r,i,a,o,s,c,l,u,d,f,p,m,h={point:g,lineStart:_,lineEnd:y,polygonStart:function(){t.polygonStart(),h.lineStart=b},polygonEnd:function(){t.polygonEnd(),h.lineStart=_}};function g(n,r){n=e(n,r),t.point(n[0],n[1])}function _(){u=NaN,h.point=v,t.lineStart()}function v(r,i){var a=ee([r,i]),o=e(r,i);n(u,d,l,f,p,m,u=o[0],d=o[1],l=r,f=a[0],p=a[1],m=a[2],kn,t),t.point(u,d)}function y(){h.point=g,t.lineEnd()}function b(){_(),h.point=x,h.lineEnd=S}function x(e,t){v(r=e,t),i=u,a=d,o=f,s=p,c=m,h.point=v}function S(){n(u,d,l,f,p,m,i,a,r,o,s,c,kn,t),h.lineEnd=y,y()}return h}}var Pn=Sn({point:function(e,t){this.stream.point(e*g,t*g)}});function Fn(e){return Sn({point:function(t,n){var r=e(t,n);return this.stream.point(r[0],r[1])}})}function In(e,t,n,r,i){function a(a,o){return a*=r,o*=i,[t+e*a,n-e*o]}return a.invert=function(a,o){return[(a-t)/e*r,(n-o)/e*i]},a}function Ln(e,t,n,r,i,a){if(!a)return In(e,t,n,r,i);var o=b(a),s=w(a),c=o*e,l=s*e,u=o/e,d=s/e,f=(s*n-o*t)/e,p=(s*t+o*n)/e;function m(e,a){return e*=r,a*=i,[c*e-l*a+t,n-l*e-c*a]}return m.invert=function(e,t){return[r*(u*e-d*t+f),i*(p-d*e-u*t)]},m}function Rn(e){return zn(function(){return e})()}function zn(e){var t,n=150,r=480,i=250,a=0,o=0,s=0,c=0,l=0,u,d=0,f=1,p=1,m=null,_=Ge,v=null,y,b,x,S=St,C=.5,w,T,D,O,k;function A(e){return D(e[0]*g,e[1]*g)}function j(e){return e=D.invert(e[0],e[1]),e&&[e[0]*h,e[1]*h]}A.stream=function(e){return O&&k===e?O:O=Pn(Fn(u)(_(w(S(k=e)))))},A.preclip=function(e){return arguments.length?(_=e,m=void 0,N()):_},A.postclip=function(e){return arguments.length?(S=e,v=y=b=x=null,N()):S},A.clipAngle=function(e){return arguments.length?(_=+e?Ye(m=e*g):(m=null,Ge),N()):m*h},A.clipExtent=function(e){return arguments.length?(S=e==null?(v=y=b=x=null,St):$e(v=+e[0][0],y=+e[0][1],b=+e[1][0],x=+e[1][1]),N()):v==null?null:[[v,y],[b,x]]},A.scale=function(e){return arguments.length?(n=+e,M()):n},A.translate=function(e){return arguments.length?(r=+e[0],i=+e[1],M()):[r,i]},A.center=function(e){return arguments.length?(a=e[0]%360*g,o=e[1]%360*g,M()):[a*h,o*h]},A.rotate=function(e){return arguments.length?(s=e[0]%360*g,c=e[1]%360*g,l=e.length>2?e[2]%360*g:0,M()):[s*h,c*h,l*h]},A.angle=function(e){return arguments.length?(d=e%360*g,M()):d*h},A.reflectX=function(e){return arguments.length?(f=e?-1:1,M()):f<0},A.reflectY=function(e){return arguments.length?(p=e?-1:1,M()):p<0},A.precision=function(e){return arguments.length?(w=jn(T,C=e*e),N()):E(C)},A.fitExtent=function(e,t){return Tn(A,e,t)},A.fitSize=function(e,t){return En(A,e,t)},A.fitWidth=function(e,t){return Dn(A,e,t)},A.fitHeight=function(e,t){return On(A,e,t)};function M(){var e=Ln(n,0,0,f,p,d).apply(null,t(a,o)),m=Ln(n,r-e[0],i-e[1],f,p,d);return u=Oe(s,c,l),T=Ee(t,m),D=Ee(u,T),w=jn(T,C),N()}function N(){return O=k=null,A}return function(){return t=e.apply(this,arguments),A.invert=t.invert&&j,M()}}function Bn(e){return function(t,n){var r=b(t),i=b(n),a=e(r*i);return a===1/0?[2,0]:[a*i*w(t),a*w(n)]}}function Vn(e){return function(t,n){var r=E(t*t+n*n),i=e(r),a=w(i),o=b(i);return[y(t*a,r*o),k(r&&n*a/r)]}}var Hn=Bn(function(e){return E(2/(1+e))});Hn.invert=Vn(function(e){return 2*k(e/2)});var Un=Bn(function(e){return(e=O(e))&&e/w(e)});Un.invert=Vn(function(e){return e});function Wn(e,t){return[e,C(D((f+t)/2))]}Wn.invert=function(e,t){return[e,2*v(x(t))-f]};function Gn(){return Kn(Wn).scale(961/m)}function Kn(e){var t=Rn(e),n=t.center,r=t.scale,i=t.translate,a=t.clipExtent,o=null,s,c,l;t.scale=function(e){return arguments.length?(r(e),u()):r()},t.translate=function(e){return arguments.length?(i(e),u()):i()},t.center=function(e){return arguments.length?(n(e),u()):n()},t.clipExtent=function(e){return arguments.length?(e==null?o=s=c=l=null:(o=+e[0][0],s=+e[0][1],c=+e[1][0],l=+e[1][1]),u()):o==null?null:[[o,s],[c,l]]};function u(){var n=d*r(),i=t(Me(t.rotate()).invert([0,0]));return a(o==null?[[i[0]-n,i[1]-n],[i[0]+n,i[1]+n]]:e===Wn?[[Math.max(i[0]-n,o),s],[Math.min(i[0]+n,c),l]]:[[o,Math.max(i[1]-n,s)],[c,Math.min(i[1]+n,l)]])}return u()}function qn(e,t){return[e,t]}qn.invert=qn,E(3)/2;function Jn(e,t){return[b(t)*w(e),w(t)]}Jn.invert=Vn(k);function Yn(){return Rn(Jn).scale(249.5).clipAngle(90+l)}var Xn=[{c:`AF`,n:4,name:`Afghanistan`,r:`Asie`,ll:[65.93,33.82],k:7.5},{c:`ZA`,n:710,name:`Afrique du Sud`,r:`Afrique`,ll:[25.19,-28.97],k:6.3},{c:`AL`,n:8,name:`Albanie`,r:`Europe`,ll:[20.05,41.13],k:28},{c:`DZ`,n:12,name:`Algérie`,r:`Afrique`,ll:[2.63,28.06],k:4.9},{c:`DE`,n:276,name:`Allemagne`,r:`Europe`,ll:[10.35,51.03],k:11.8},{c:`AD`,n:20,name:`Andorre`,r:`Europe`,ll:[1.56,42.54],k:28},{c:`AO`,n:24,name:`Angola`,r:`Afrique`,ll:[17.56,-12.31],k:7.4},{c:`AI`,n:660,name:`Anguilla`,r:`Amérique du Nord`,ll:[-63.07,18.22],k:28},{c:`AG`,n:28,name:`Antigua-et-Barbuda`,r:`Amérique du Nord`,ll:[-61.79,17.08],k:28},{c:`SA`,n:682,name:`Arabie saoudite`,r:`Moyen-Orient`,ll:[44.67,24.09],k:4.7},{c:`AR`,n:32,name:`Argentine`,r:`Amérique du Sud`,ll:[-64.75,-34.54],k:2.9},{c:`AM`,n:51,name:`Arménie`,r:`Europe`,ll:[44.94,40.29],k:28},{c:`AW`,n:533,name:`Aruba`,r:`Amérique du Nord`,ll:[-69.98,12.52],k:28},{c:`AU`,n:36,name:`Australie`,r:`Océanie`,ll:[134.21,-25.63],k:2.5},{c:`AT`,n:40,name:`Autriche`,r:`Europe`,ll:[14.11,47.59],k:17.5},{c:`AZ`,n:31,name:`Azerbaïdjan`,r:`Europe`,ll:[47.67,40.34],k:22},{c:`BS`,n:44,name:`Bahamas`,r:`Amérique du Nord`,ll:[-77.28,26.42],k:28},{c:`BH`,n:48,name:`Bahreïn`,r:`Moyen-Orient`,ll:[50.54,26.04],k:28},{c:`BD`,n:50,name:`Bangladesh`,r:`Asie`,ll:[90.23,23.89],k:15.6},{c:`BB`,n:52,name:`Barbade`,r:`Amérique du Nord`,ll:[-59.56,13.18],k:28},{c:`BE`,n:56,name:`Belgique`,r:`Europe`,ll:[4.65,50.64],k:28},{c:`BZ`,n:84,name:`Belize`,r:`Amérique du Nord`,ll:[-88.72,17.19],k:28},{c:`BJ`,n:204,name:`Bénin`,r:`Afrique`,ll:[2.33,9.64],k:14.6},{c:`BM`,n:60,name:`Bermudes`,r:`Amérique du Nord`,ll:[-64.76,32.31],k:28},{c:`BT`,n:64,name:`Bhoutan`,r:`Asie`,ll:[90.4,27.41],k:28},{c:`BY`,n:112,name:`Biélorussie`,r:`Europe`,ll:[28.02,53.52],k:15.9},{c:`BO`,n:68,name:`Bolivie`,r:`Amérique du Sud`,ll:[-64.7,-16.68],k:6.8},{c:`BA`,n:70,name:`Bosnie-Herzégovine`,r:`Europe`,ll:[17.77,44.17],k:28},{c:`BW`,n:72,name:`Botswana`,r:`Afrique`,ll:[23.81,-22.17],k:9.9},{c:`BR`,n:76,name:`Brésil`,r:`Amérique du Sud`,ll:[-53.24,-10.69],k:2.3},{c:`BN`,n:96,name:`Brunei`,r:`Asie`,ll:[114.59,4.49],k:28},{c:`BG`,n:100,name:`Bulgarie`,r:`Europe`,ll:[25.21,42.77],k:19.6},{c:`BF`,n:854,name:`Burkina Faso`,r:`Afrique`,ll:[-1.76,12.27],k:11.6},{c:`BI`,n:108,name:`Burundi`,r:`Afrique`,ll:[29.88,-3.36],k:28},{c:`KH`,n:116,name:`Cambodge`,r:`Asie`,ll:[104.91,12.72],k:17.4},{c:`CM`,n:120,name:`Cameroun`,r:`Afrique`,ll:[12.73,5.68],k:7.9},{c:`CA`,n:124,name:`Canada`,r:`Amérique du Nord`,ll:[-99,58.59],k:2},{c:`CV`,n:132,name:`Cap-Vert`,r:`Afrique`,ll:[-23.64,15.08],k:28},{c:`CL`,n:152,name:`Chili`,r:`Amérique du Sud`,ll:[-70.95,-34.36],k:2.5},{c:`CN`,n:156,name:`Chine`,r:`Asie`,ll:[103.35,36.76],k:1.8},{c:`CY`,n:196,name:`Chypre`,r:`Europe`,ll:[33.01,34.92],k:28},{c:`CO`,n:170,name:`Colombie`,r:`Amérique du Sud`,ll:[-73.08,3.9],k:5.4},{c:`KM`,n:174,name:`Comores`,r:`Afrique`,ll:[43.34,-11.65],k:28},{c:`CG`,n:178,name:`Congo-Brazzaville`,r:`Afrique`,ll:[15.22,-.84],k:10.4},{c:`CD`,n:180,name:`Congo-Kinshasa`,r:`Afrique`,ll:[23.64,-2.87],k:4.7},{c:`KP`,n:408,name:`Corée du Nord`,r:`Asie`,ll:[127.16,40.14],k:17},{c:`KR`,n:410,name:`Corée du Sud`,r:`Asie`,ll:[127.87,36.45],k:20.9},{c:`CR`,n:188,name:`Costa Rica`,r:`Amérique du Nord`,ll:[-84.19,9.98],k:27.3},{c:`CI`,n:384,name:`Côte d’Ivoire`,r:`Afrique`,ll:[-5.57,7.63],k:14.1},{c:`HR`,n:191,name:`Croatie`,r:`Europe`,ll:[16.42,45.16],k:21.7},{c:`CU`,n:192,name:`Cuba`,r:`Amérique du Nord`,ll:[-78.91,21.63],k:9},{c:`CW`,n:531,name:`Curaçao`,r:`Amérique du Nord`,ll:[-68.97,12.2],k:28},{c:`DK`,n:208,name:`Danemark`,r:`Europe`,ll:[9.35,56.23],k:28},{c:`DJ`,n:262,name:`Djibouti`,r:`Afrique`,ll:[42.56,11.75],k:28},{c:`DM`,n:212,name:`Dominique`,r:`Amérique du Nord`,ll:[-61.36,15.44],k:28},{c:`EG`,n:818,name:`Égypte`,r:`Afrique`,ll:[29.88,26.46],k:8.3},{c:`AE`,n:784,name:`Émirats arabes unis`,r:`Moyen-Orient`,ll:[54.3,23.9],k:20.4},{c:`EC`,n:218,name:`Équateur`,r:`Amérique du Sud`,ll:[-78.39,-1.44],k:14},{c:`ER`,n:232,name:`Érythrée`,r:`Afrique`,ll:[38.85,15.36],k:14},{c:`ES`,n:724,name:`Espagne`,r:`Europe`,ll:[-3.57,40.37],k:9.4},{c:`EE`,n:233,name:`Estonie`,r:`Europe`,ll:[25.84,58.68],k:28},{c:`SZ`,n:748,name:`Eswatini`,r:`Afrique`,ll:[31.48,-26.56],k:28},{c:`VA`,n:336,name:`État de la Cité du Vatican`,r:`Europe`,ll:[12.43,41.9],k:28},{c:`US`,n:840,name:`États-Unis`,r:`Amérique du Nord`,ll:[-98.82,39.89],k:2},{c:`ET`,n:231,name:`Éthiopie`,r:`Afrique`,ll:[39.61,8.61],k:6.1},{c:`FJ`,n:242,name:`Fidji`,r:`Océanie`,ll:[-179.96,-16.49],k:1.8},{c:`FI`,n:246,name:`Finlande`,r:`Europe`,ll:[26.21,64.26],k:8.8},{c:`FR`,n:250,name:`France`,r:`Europe`,ll:[2.46,46.57],k:10.1},{c:`GA`,n:266,name:`Gabon`,r:`Afrique`,ll:[11.79,-.59],k:14.5},{c:`GM`,n:270,name:`Gambie`,r:`Afrique`,ll:[-15.4,13.45],k:28},{c:`GE`,n:268,name:`Géorgie`,r:`Europe`,ll:[43.52,42.17],k:18.1},{c:`GH`,n:288,name:`Ghana`,r:`Afrique`,ll:[-1.22,7.95],k:14.1},{c:`GR`,n:300,name:`Grèce`,r:`Europe`,ll:[22.57,39.46],k:17},{c:`GD`,n:308,name:`Grenade`,r:`Amérique du Nord`,ll:[-61.68,12.12],k:28},{c:`GL`,n:304,name:`Groenland`,r:`Amérique du Nord`,ll:[-41.8,73.08],k:3.8},{c:`GU`,n:316,name:`Guam`,r:`Océanie`,ll:[144.77,13.44],k:28},{c:`GT`,n:320,name:`Guatemala`,r:`Amérique du Nord`,ll:[-90.37,15.69],k:22.1},{c:`GG`,n:831,name:`Guernesey`,r:`Europe`,ll:[-2.57,49.47],k:28},{c:`GN`,n:324,name:`Guinée`,r:`Afrique`,ll:[-10.93,10.44],k:12.4},{c:`GQ`,n:226,name:`Guinée équatoriale`,r:`Afrique`,ll:[10.47,1.57],k:28},{c:`GW`,n:624,name:`Guinée-Bissau`,r:`Afrique`,ll:[-14.92,12.06],k:28},{c:`GY`,n:328,name:`Guyana`,r:`Amérique du Sud`,ll:[-58.98,4.79],k:12.3},{c:`HT`,n:332,name:`Haïti`,r:`Amérique du Nord`,ll:[-72.68,18.93],k:28},{c:`HN`,n:340,name:`Honduras`,r:`Amérique du Nord`,ll:[-86.62,14.83],k:15},{c:`HU`,n:348,name:`Hongrie`,r:`Europe`,ll:[19.38,47.17],k:19.5},{c:`IM`,n:833,name:`Île de Man`,r:`Europe`,ll:[-4.54,54.22],k:28},{c:`NF`,n:574,name:`Île Norfolk`,r:`Océanie`,ll:[167.95,-29.05],k:28},{c:`AX`,n:248,name:`Îles Åland`,r:`Europe`,ll:[19.94,60.23],k:28},{c:`KY`,n:136,name:`Îles Caïmans`,r:`Amérique du Nord`,ll:[-81.29,19.32],k:28},{c:`CK`,n:184,name:`Îles Cook`,r:`Océanie`,ll:[-159.79,-21.22],k:28},{c:`FO`,n:234,name:`Îles Féroé`,r:`Europe`,ll:[-6.88,62.17],k:28},{c:`FK`,n:238,name:`Îles Malouines`,r:`Amérique du Sud`,ll:[-58.76,-51.74],k:28},{c:`MP`,n:580,name:`Îles Mariannes du Nord`,r:`Océanie`,ll:[145.74,15.18],k:28},{c:`MH`,n:584,name:`Îles Marshall`,r:`Océanie`,ll:[171.19,7.11],k:28},{c:`PN`,n:612,name:`Îles Pitcairn`,r:`Amérique du Sud`,ll:[-128.32,-24.36],k:28},{c:`SB`,n:90,name:`Îles Salomon`,r:`Océanie`,ll:[159.19,-8.03],k:28},{c:`TC`,n:796,name:`Îles Turques-et-Caïques`,r:`Amérique du Nord`,ll:[-71.74,21.81],k:28},{c:`VG`,n:92,name:`Îles Vierges britanniques`,r:`Amérique du Nord`,ll:[-64.4,18.49],k:28},{c:`VI`,n:850,name:`Îles Vierges des États-Unis`,r:`Amérique du Nord`,ll:[-64.77,17.74],k:28},{c:`IN`,n:356,name:`Inde`,r:`Asie`,ll:[79.53,22.8],k:3.3},{c:`ID`,n:360,name:`Indonésie`,r:`Asie`,ll:[101.52,-.45],k:7.8},{c:`IQ`,n:368,name:`Irak`,r:`Moyen-Orient`,ll:[43.77,33.01],k:10.8},{c:`IR`,n:364,name:`Iran`,r:`Moyen-Orient`,ll:[54.44,32.53],k:5.5},{c:`IE`,n:372,name:`Irlande`,r:`Europe`,ll:[-8.14,53.16],k:23.1},{c:`IS`,n:352,name:`Islande`,r:`Europe`,ll:[-18.58,65],k:19.5},{c:`IL`,n:376,name:`Israël`,r:`Moyen-Orient`,ll:[35,31.45],k:22.8},{c:`IT`,n:380,name:`Italie`,r:`Europe`,ll:[12.3,43.49],k:9.8},{c:`JM`,n:388,name:`Jamaïque`,r:`Amérique du Nord`,ll:[-77.31,18.16],k:28},{c:`JP`,n:392,name:`Japon`,r:`Asie`,ll:[137.88,36.63],k:10.1},{c:`JE`,n:832,name:`Jersey`,r:`Europe`,ll:[-2.13,49.22],k:28},{c:`JO`,n:400,name:`Jordanie`,r:`Moyen-Orient`,ll:[36.76,31.24],k:21.5},{c:`KZ`,n:398,name:`Kazakhstan`,r:`Asie`,ll:[67.25,48.36],k:3.3},{c:`KE`,n:404,name:`Kenya`,r:`Afrique`,ll:[37.8,.6],k:8.8},{c:`KG`,n:417,name:`Kirghizstan`,r:`Asie`,ll:[74.51,41.47],k:10.9},{c:`KI`,n:296,name:`Kiribati`,r:`Océanie`,ll:[-157.37,1.85],k:28},{c:`KW`,n:414,name:`Koweït`,r:`Moyen-Orient`,ll:[47.56,29.32],k:28},{c:`LA`,n:418,name:`Laos`,r:`Asie`,ll:[103.78,18.49],k:10.5},{c:`LS`,n:426,name:`Lesotho`,r:`Afrique`,ll:[28.23,-29.58],k:28},{c:`LV`,n:428,name:`Lettonie`,r:`Europe`,ll:[24.92,56.86],k:22.9},{c:`LB`,n:422,name:`Liban`,r:`Moyen-Orient`,ll:[35.88,33.92],k:28},{c:`LR`,n:430,name:`Liberia`,r:`Afrique`,ll:[-9.32,6.45],k:21.5},{c:`LY`,n:434,name:`Libye`,r:`Afrique`,ll:[18.07,27.02],k:6.4},{c:`LI`,n:438,name:`Liechtenstein`,r:`Europe`,ll:[9.54,47.14],k:28},{c:`LT`,n:440,name:`Lituanie`,r:`Europe`,ll:[23.9,55.32],k:27.6},{c:`LU`,n:442,name:`Luxembourg`,r:`Europe`,ll:[6.07,49.77],k:28},{c:`MK`,n:807,name:`Macédoine du Nord`,r:`Europe`,ll:[21.68,41.6],k:28},{c:`MG`,n:450,name:`Madagascar`,r:`Afrique`,ll:[46.74,-19.32],k:6.7},{c:`MY`,n:458,name:`Malaisie`,r:`Asie`,ll:[114.72,3.62],k:9.3},{c:`MW`,n:454,name:`Malawi`,r:`Afrique`,ll:[34.28,-13.21],k:11.6},{c:`MV`,n:462,name:`Maldives`,r:`Asie`,ll:[73.5,4.2],k:28},{c:`ML`,n:466,name:`Mali`,r:`Afrique`,ll:[-3.59,17.32],k:5.7},{c:`MT`,n:470,name:`Malte`,r:`Europe`,ll:[14.44,35.89],k:28},{c:`MA`,n:504,name:`Maroc`,r:`Afrique`,ll:[-8.73,29.77],k:6.2},{c:`MU`,n:480,name:`Maurice`,r:`Afrique`,ll:[57.57,-20.28],k:28},{c:`MR`,n:478,name:`Mauritanie`,r:`Afrique`,ll:[-10.37,20.22],k:7.2},{c:`MX`,n:484,name:`Mexique`,r:`Amérique du Nord`,ll:[-102.15,23.92],k:3.2},{c:`FM`,n:583,name:`Micronésie`,r:`Océanie`,ll:[158.23,6.89],k:28},{c:`MD`,n:498,name:`Moldavie`,r:`Europe`,ll:[28.47,47.19],k:28},{c:`MC`,n:492,name:`Monaco`,r:`Europe`,ll:[7.41,43.75],k:28},{c:`MN`,n:496,name:`Mongolie`,r:`Asie`,ll:[103.12,46.96],k:4.1},{c:`ME`,n:499,name:`Monténégro`,r:`Europe`,ll:[19.24,42.79],k:28},{c:`MS`,n:500,name:`Montserrat`,r:`Amérique du Nord`,ll:[-62.19,16.74],k:28},{c:`MZ`,n:508,name:`Mozambique`,r:`Afrique`,ll:[35.6,-17.2],k:5.5},{c:`MM`,n:104,name:`Myanmar (Birmanie)`,r:`Asie`,ll:[96.49,21.15],k:4.9},{c:`NA`,n:516,name:`Namibie`,r:`Afrique`,ll:[17.2,-22.07],k:7.2},{c:`NR`,n:520,name:`Nauru`,r:`Océanie`,ll:[166.93,-.52],k:28},{c:`NP`,n:524,name:`Népal`,r:`Asie`,ll:[83.95,28.26],k:12.6},{c:`NI`,n:558,name:`Nicaragua`,r:`Amérique du Nord`,ll:[-85.03,12.85],k:20.5},{c:`NE`,n:562,name:`Niger`,r:`Afrique`,ll:[9.33,17.41],k:6},{c:`NG`,n:566,name:`Nigeria`,r:`Afrique`,ll:[8.08,9.59],k:7.6},{c:`NU`,n:570,name:`Niue`,r:`Océanie`,ll:[-169.87,-19.05],k:28},{c:`NO`,n:578,name:`Norvège`,r:`Europe`,ll:[12.16,63.79],k:6.9},{c:`NC`,n:540,name:`Nouvelle-Calédonie`,r:`Océanie`,ll:[165.48,-21.32],k:28},{c:`NZ`,n:554,name:`Nouvelle-Zélande`,r:`Océanie`,ll:[170.61,-43.95],k:14.7},{c:`OM`,n:512,name:`Oman`,r:`Moyen-Orient`,ll:[56.06,20.56],k:10.8},{c:`UG`,n:800,name:`Ouganda`,r:`Afrique`,ll:[32.37,1.27],k:15.8},{c:`UZ`,n:860,name:`Ouzbékistan`,r:`Asie`,ll:[63.29,41.78],k:7},{c:`PK`,n:586,name:`Pakistan`,r:`Asie`,ll:[69.17,29.88],k:6.4},{c:`PW`,n:585,name:`Palaos`,r:`Asie`,ll:[134.58,7.51],k:28},{c:`PA`,n:591,name:`Panama`,r:`Amérique du Nord`,ll:[-80.11,8.53],k:15.6},{c:`PG`,n:598,name:`Papouasie-Nouvelle-Guinée`,r:`Océanie`,ll:[144.23,-6.6],k:9.1},{c:`PY`,n:600,name:`Paraguay`,r:`Amérique du Sud`,ll:[-58.44,-23.21],k:10.9},{c:`NL`,n:528,name:`Pays-Bas`,r:`Europe`,ll:[5.63,52.28],k:28},{c:`PE`,n:604,name:`Pérou`,r:`Amérique du Sud`,ll:[-74.42,-9.11],k:4.9},{c:`PH`,n:608,name:`Philippines`,r:`Asie`,ll:[121.42,15.95],k:14.9},{c:`PL`,n:616,name:`Pologne`,r:`Europe`,ll:[19.42,52.11],k:14.7},{c:`PF`,n:258,name:`Polynésie française`,r:`Océanie`,ll:[-149.42,-17.66],k:28},{c:`PR`,n:630,name:`Porto Rico`,r:`Amérique du Nord`,ll:[-66.48,18.23],k:28},{c:`PT`,n:620,name:`Portugal`,r:`Europe`,ll:[-7.98,39.65],k:17.5},{c:`QA`,n:634,name:`Qatar`,r:`Moyen-Orient`,ll:[51.18,25.3],k:28},{c:`HK`,n:344,name:`R.A.S. chinoise de Hong Kong`,r:`Asie`,ll:[114.14,22.44],k:28},{c:`MO`,n:446,name:`R.A.S. chinoise de Macao`,r:`Asie`,ll:[113.51,22.22],k:28},{c:`CF`,n:140,name:`République centrafricaine`,r:`Afrique`,ll:[20.46,6.57],k:7},{c:`DO`,n:214,name:`République dominicaine`,r:`Amérique du Nord`,ll:[-70.51,18.9],k:26},{c:`RO`,n:642,name:`Roumanie`,r:`Europe`,ll:[24.98,45.85],k:13.7},{c:`UK`,n:826,name:`Royaume-Uni`,r:`Europe`,ll:[-2.41,53.83],k:10.4},{c:`RU`,n:643,name:`Russie`,r:`Europe`,ll:[95.53,65.89],k:1.8},{c:`RW`,n:646,name:`Rwanda`,r:`Afrique`,ll:[29.92,-1.99],k:28},{c:`EH`,n:732,name:`Sahara occidental`,r:`Afrique`,ll:[-12.27,24.21],k:11.7},{c:`BL`,n:652,name:`Saint-Barthélemy`,r:`Amérique du Nord`,ll:[-62.84,17.9],k:28},{c:`KN`,n:659,name:`Saint-Christophe-et-Niévès`,r:`Amérique du Nord`,ll:[-62.75,17.33],k:28},{c:`SM`,n:674,name:`Saint-Marin`,r:`Europe`,ll:[12.46,43.94],k:28},{c:`MF`,n:663,name:`Saint-Martin`,r:`Amérique du Nord`,ll:[-63.06,18.09],k:28},{c:`SX`,n:534,name:`Saint-Martin (partie néerlandaise)`,r:`Amérique du Nord`,ll:[-63.06,18.05],k:28},{c:`PM`,n:666,name:`Saint-Pierre-et-Miquelon`,r:`Amérique du Nord`,ll:[-56.33,46.94],k:28},{c:`VC`,n:670,name:`Saint-Vincent-et-les Grenadines`,r:`Amérique du Nord`,ll:[-61.2,13.25],k:28},{c:`SH`,n:654,name:`Sainte-Hélène`,r:`Afrique`,ll:[-5.72,-15.96],k:28},{c:`LC`,n:662,name:`Sainte-Lucie`,r:`Amérique du Nord`,ll:[-60.97,13.89],k:28},{c:`SV`,n:222,name:`Salvador`,r:`Amérique du Nord`,ll:[-88.87,13.74],k:28},{c:`WS`,n:882,name:`Samoa`,r:`Océanie`,ll:[-172.44,-13.63],k:28},{c:`AS`,n:16,name:`Samoa américaines`,r:`Océanie`,ll:[-170.72,-14.3],k:28},{c:`ST`,n:678,name:`Sao Tomé-et-Principe`,r:`Afrique`,ll:[6.61,.24],k:28},{c:`SN`,n:686,name:`Sénégal`,r:`Afrique`,ll:[-14.47,14.36],k:15.1},{c:`RS`,n:688,name:`Serbie`,r:`Europe`,ll:[20.81,44.21],k:22.9},{c:`SC`,n:690,name:`Seychelles`,r:`Afrique`,ll:[55.48,-4.66],k:28},{c:`SL`,n:694,name:`Sierra Leone`,r:`Afrique`,ll:[-11.79,8.57],k:28},{c:`SG`,n:702,name:`Singapour`,r:`Asie`,ll:[103.82,1.36],k:28},{c:`SK`,n:703,name:`Slovaquie`,r:`Europe`,ll:[19.47,48.71],k:24},{c:`SI`,n:705,name:`Slovénie`,r:`Europe`,ll:[14.8,46.12],k:28},{c:`SO`,n:706,name:`Somalie`,r:`Afrique`,ll:[45.68,4.74],k:6.6},{c:`SD`,n:729,name:`Soudan`,r:`Afrique`,ll:[29.91,15.97],k:5.6},{c:`SS`,n:728,name:`Soudan du Sud`,r:`Afrique`,ll:[30.25,7.31],k:8.2},{c:`LK`,n:144,name:`Sri Lanka`,r:`Asie`,ll:[80.7,7.61],k:23.3},{c:`SE`,n:752,name:`Suède`,r:`Europe`,ll:[16.25,62.43],k:6.6},{c:`CH`,n:756,name:`Suisse`,r:`Europe`,ll:[8.21,46.8],k:28},{c:`SR`,n:740,name:`Suriname`,r:`Amérique du Sud`,ll:[-55.91,4.13],k:21.7},{c:`SY`,n:760,name:`Syrie`,r:`Moyen-Orient`,ll:[38.49,35.02],k:16.7},{c:`TJ`,n:762,name:`Tadjikistan`,r:`Asie`,ll:[71.03,38.53],k:14.8},{c:`TW`,n:158,name:`Taïwan`,r:`Asie`,ll:[120.96,23.75],k:26.8},{c:`TZ`,n:834,name:`Tanzanie`,r:`Afrique`,ll:[34.79,-6.27],k:8.1},{c:`TD`,n:148,name:`Tchad`,r:`Afrique`,ll:[18.64,15.28],k:5.6},{c:`CZ`,n:203,name:`Tchéquie`,r:`Europe`,ll:[15.32,49.74],k:20.7},{c:`PS`,n:275,name:`Territoires palestiniens`,r:`Moyen-Orient`,ll:[35.25,31.95],k:28},{c:`TH`,n:764,name:`Thaïlande`,r:`Asie`,ll:[101,15.1],k:6.1},{c:`TL`,n:626,name:`Timor oriental`,r:`Asie`,ll:[125.92,-8.81],k:28},{c:`TG`,n:768,name:`Togo`,r:`Afrique`,ll:[.96,8.52],k:17.9},{c:`TO`,n:776,name:`Tonga`,r:`Océanie`,ll:[-175.22,-21.17],k:28},{c:`TT`,n:780,name:`Trinité-et-Tobago`,r:`Amérique du Nord`,ll:[-61.29,10.42],k:28},{c:`TN`,n:788,name:`Tunisie`,r:`Afrique`,ll:[9.55,34.09],k:12.7},{c:`TM`,n:795,name:`Turkménistan`,r:`Asie`,ll:[59.45,39.13],k:8.2},{c:`TR`,n:792,name:`Turquie`,r:`Moyen-Orient`,ll:[35.41,39.06],k:6.2},{c:`UA`,n:804,name:`Ukraine`,r:`Europe`,ll:[31.32,49.2],k:7.7},{c:`UY`,n:858,name:`Uruguay`,r:`Amérique du Sud`,ll:[-56.03,-32.79],k:18.6},{c:`VU`,n:548,name:`Vanuatu`,r:`Océanie`,ll:[166.85,-15.23],k:28},{c:`VE`,n:862,name:`Venezuela`,r:`Amérique du Sud`,ll:[-66.18,7.12],k:6.7},{c:`VN`,n:704,name:`Viêt Nam`,r:`Asie`,ll:[106.35,16.55],k:6.1},{c:`WF`,n:876,name:`Wallis-et-Futuna`,r:`Océanie`,ll:[-178.13,-14.29],k:28},{c:`YE`,n:887,name:`Yémen`,r:`Moyen-Orient`,ll:[47.52,15.94],k:9},{c:`ZM`,n:894,name:`Zambie`,r:`Afrique`,ll:[27.81,-13.46],k:7.9},{c:`ZW`,n:716,name:`Zimbabwe`,r:`Afrique`,ll:[29.85,-19],k:12.2}],Zn=`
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
`;export{dt as a,Gn as c,bt as i,Yn as l,Xn as n,xn as o,Te as r,xt as s,Zn as t};