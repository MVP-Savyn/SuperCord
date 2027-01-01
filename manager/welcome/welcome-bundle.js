(()=>{function kn(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function ql(s,t){s.prototype=Object.create(t.prototype),s.prototype.constructor=s,s.__proto__=t}var en={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},_s={duration:.5,overwrite:!1,delay:0},Xa,Pe,de,gn=1e8,le=1/gn,Na=Math.PI*2,Xf=Na/4,Kf=0,$l=Math.sqrt,jf=Math.cos,Zf=Math.sin,ve=function(t){return typeof t=="string"},_e=function(t){return typeof t=="function"},Yn=function(t){return typeof t=="number"},co=function(t){return typeof t>"u"},Dn=function(t){return typeof t=="object"},tn=function(t){return t!==!1},Ka=function(){return typeof window<"u"},to=function(t){return _e(t)||ve(t)},th=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Ne=Array.isArray,La=/(?:-?\.?\d|\.)+/gi,ja=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Vi=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,ba=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Za=/[+-]=-?[.\d]+/,eh=/[^,'"\[\]\s]+/gi,qf=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,ge,bn,Ga,qa,An={},so={},nh,ih=function(t){return(so=Hi(t,An))&&Le},lo=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},fr=function(t,e){return!e&&console.warn(t)},sh=function(t,e){return t&&(An[t]=e)&&so&&(so[t]=e)||An},dr=function(){return 0},$f={suppressEvents:!0,isStart:!0,kill:!1},eo={suppressEvents:!0,kill:!1},td={suppressEvents:!0},$a={},li=[],Oa={},rh,qe={},Ra={},Vl=30,no=[],tA="",eA=function(t){var e=t[0],n,i;if(Dn(e)||_e(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=no.length;i--&&!no[i].targetTest(e););n=no[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new sA(t[i],n)))||t.splice(i,1);return t},hi=function(t){return t._gsap||eA(mn(t))[0]._gsap},nA=function(t,e,n){return(n=t[e])&&_e(n)?t[e]():co(n)&&t.getAttribute&&t.getAttribute(e)||n},We=function(t,e){return(t=t.split(",")).forEach(e)||t},xe=function(t){return Math.round(t*1e5)/1e5||0},Te=function(t){return Math.round(t*1e7)/1e7||0},Wi=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},ed=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},ro=function(){var t=li.length,e=li.slice(0),n,i;for(Oa={},li.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},oh=function(t,e,n,i){li.length&&!Pe&&ro(),t.render(e,n,i||Pe&&e<0&&(t._initted||t._startAt)),li.length&&!Pe&&ro()},ah=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(eh).length<2?e:ve(t)?t.trim():t},Ah=function(t){return t},En=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},nd=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},Hi=function(t,e){for(var n in e)t[n]=e[n];return t},Wl=function s(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=Dn(e[n])?s(t[n]||(t[n]={}),e[n]):e[n]);return t},oo=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},lr=function(t){var e=t.parent||ge,n=t.keyframes?nd(Ne(t.keyframes)):En;if(tn(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},id=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},ch=function(t,e,n,i,r){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=t[i],a;if(r)for(a=e[r];o&&o[r]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=o,e.parent=e._dp=t,e},ho=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var r=e._prev,o=e._next;r?r._next=o:t[n]===e&&(t[n]=o),o?o._prev=r:t[i]===e&&(t[i]=r),e._next=e._prev=e.parent=null},ui=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},ki=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},sd=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},ka=function(t,e,n,i){return t._startAt&&(Pe?t._startAt.revert(eo):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},rd=function s(t){return!t||t._ts&&s(t.parent)},Jl=function(t){return t._repeat?xs(t._tTime,t=t.duration()+t._rDelay)*t:0},xs=function(t,e){var n=Math.floor(t/=e);return t&&n===t?n-1:n},ao=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},uo=function(t){return t._end=Te(t._start+(t._tDur/Math.abs(t._ts||t._rts||le)||0))},fo=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=Te(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),uo(t),n._dirty||ki(n,t)),t},lh=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=ao(t.rawTime(),e),(!e._dur||mr(0,e.totalDuration(),n)-e._tTime>le)&&e.render(n,!0)),ki(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-le}},Rn=function(t,e,n,i){return e.parent&&ui(e),e._start=Te((Yn(n)?n:n||t!==ge?pn(t,n,e):t._time)+e._delay),e._end=Te(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),ch(t,e,"_first","_last",t._sort?"_start":0),za(e)||(t._recent=e),i||lh(t,e),t._ts<0&&fo(t,t._tTime),t},hh=function(t,e){return(An.ScrollTrigger||lo("scrollTrigger",e))&&An.ScrollTrigger.create(e,t)},uh=function(t,e,n,i,r){if(aA(t,e,r),!t._initted)return 1;if(!n&&t._pt&&!Pe&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&rh!==$e.frame)return li.push(t),t._lazy=[r,i],1},od=function s(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||s(e))},za=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},ad=function(t,e,n,i){var r=t.ratio,o=e<0||!e&&(!t._start&&od(t)&&!(!t._initted&&za(t))||(t._ts<0||t._dp._ts<0)&&!za(t))?0:1,a=t._rDelay,A=0,c,l,h;if(a&&t._repeat&&(A=mr(0,t._tDur,e),l=xs(A,a),t._yoyo&&l&1&&(o=1-o),l!==xs(t._tTime,a)&&(r=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==r||Pe||i||t._zTime===le||!e&&t._zTime){if(!t._initted&&uh(t,e,i,n,A))return;for(h=t._zTime,t._zTime=e||(n?le:0),n||(n=e&&!h),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=A,c=t._pt;c;)c.r(o,c.d),c=c._next;e<0&&ka(t,e,n,!0),t._onUpdate&&!n&&an(t,"onUpdate"),A&&t._repeat&&!n&&t.parent&&an(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&ui(t,1),!n&&!Pe&&(an(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},Ad=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},Ms=function(t,e,n,i){var r=t._repeat,o=Te(e)||0,a=t._tTime/t._tDur;return a&&!i&&(t._time*=o/t._dur),t._dur=o,t._tDur=r?r<0?1e10:Te(o*(r+1)+t._rDelay*r):o,a>0&&!i&&fo(t,t._tTime=t._tDur*a),t.parent&&uo(t),n||ki(t.parent,t),t},Xl=function(t){return t instanceof Qe?ki(t):Ms(t,t._dur)},cd={_start:0,endTime:dr,totalDuration:dr},pn=function s(t,e,n){var i=t.labels,r=t._recent||cd,o=t.duration()>=gn?r.endTime(!1):t._dur,a,A,c;return ve(e)&&(isNaN(e)||e in i)?(A=e.charAt(0),c=e.substr(-1)==="%",a=e.indexOf("="),A==="<"||A===">"?(a>=0&&(e=e.replace(/=/,"")),(A==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(a<0?r:n).totalDuration()/100:1)):a<0?(e in i||(i[e]=o),i[e]):(A=parseFloat(e.charAt(a-1)+e.substr(a+1)),c&&n&&(A=A/100*(Ne(n)?n[0]:n).totalDuration()),a>1?s(t,e.substr(0,a-1),n)+A:o+A)):e==null?o:+e},hr=function(t,e,n){var i=Yn(e[1]),r=(i?2:1)+(t<2?0:1),o=e[r],a,A;if(i&&(o.duration=e[1]),o.parent=n,t){for(a=o,A=n;A&&!("immediateRender"in a);)a=A.vars.defaults||{},A=tn(A.vars.inherit)&&A.parent;o.immediateRender=tn(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[r-1]}return new ye(e[0],o,e[r+1])},fi=function(t,e){return t||t===0?e(t):e},mr=function(t,e,n){return n<t?t:n>e?e:n},Fe=function(t,e){return!ve(t)||!(e=qf.exec(t))?"":e[1]},ld=function(t,e,n){return fi(n,function(i){return mr(t,e,i)})},Ya=[].slice,fh=function(t,e){return t&&Dn(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&Dn(t[0]))&&!t.nodeType&&t!==bn},hd=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var r;return ve(i)&&!e||fh(i,1)?(r=n).push.apply(r,mn(i)):n.push(i)})||n},mn=function(t,e,n){return de&&!e&&de.selector?de.selector(t):ve(t)&&!n&&(Ga||!ys())?Ya.call((e||qa).querySelectorAll(t),0):Ne(t)?hd(t,n):fh(t)?Ya.call(t,0):t?[t]:[]},Ha=function(t){return t=mn(t)[0]||fr("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return mn(e,n.querySelectorAll?n:n===t?fr("Invalid scope")||qa.createElement("div"):t)}},dh=function(t){return t.sort(function(){return .5-Math.random()})},ph=function(t){if(_e(t))return t;var e=Dn(t)?t:{each:t},n=zi(e.ease),i=e.from||0,r=parseFloat(e.base)||0,o={},a=i>0&&i<1,A=isNaN(i)||a,c=e.axis,l=i,h=i;return ve(i)?l=h={center:.5,edges:.5,end:1}[i]||0:!a&&A&&(l=i[0],h=i[1]),function(u,d,m){var g=(m||e).length,p=o[g],f,B,_,E,b,S,I,D,x;if(!p){if(x=e.grid==="auto"?0:(e.grid||[1,gn])[1],!x){for(I=-gn;I<(I=m[x++].getBoundingClientRect().left)&&x<g;);x<g&&x--}for(p=o[g]=[],f=A?Math.min(x,g)*l-.5:i%x,B=x===gn?0:A?g*h/x-.5:i/x|0,I=0,D=gn,S=0;S<g;S++)_=S%x-f,E=B-(S/x|0),p[S]=b=c?Math.abs(c==="y"?E:_):$l(_*_+E*E),b>I&&(I=b),b<D&&(D=b);i==="random"&&dh(p),p.max=I-D,p.min=D,p.v=g=(parseFloat(e.amount)||parseFloat(e.each)*(x>g?g-1:c?c==="y"?g/x:x:Math.max(x,g/x))||0)*(i==="edges"?-1:1),p.b=g<0?r-g:r,p.u=Fe(e.amount||e.each)||0,n=n&&g<0?wh(n):n}return g=(p[u]-p.min)/p.max||0,Te(p.b+(n?n(g):g)*p.v)+p.u}},Va=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=Te(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(Yn(n)?0:Fe(n))}},gh=function(t,e){var n=Ne(t),i,r;return!n&&Dn(t)&&(i=n=t.radius||gn,t.values?(t=mn(t.values),(r=!Yn(t[0]))&&(i*=i)):t=Va(t.increment)),fi(e,n?_e(t)?function(o){return r=t(o),Math.abs(r-o)<=i?r:o}:function(o){for(var a=parseFloat(r?o.x:o),A=parseFloat(r?o.y:0),c=gn,l=0,h=t.length,u,d;h--;)r?(u=t[h].x-a,d=t[h].y-A,u=u*u+d*d):u=Math.abs(t[h]-a),u<c&&(c=u,l=h);return l=!i||c<=i?t[l]:o,r||l===o||Yn(o)?l:l+Fe(o)}:Va(t))},mh=function(t,e,n,i){return fi(Ne(t)?!e:n===!0?!!(n=0):!i,function(){return Ne(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},ud=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(r,o){return o(r)},i)}},fd=function(t,e){return function(n){return t(parseFloat(n))+(e||Fe(n))}},dd=function(t,e,n){return _h(t,e,0,1,n)},Eh=function(t,e,n){return fi(n,function(i){return t[~~e(i)]})},pd=function s(t,e,n){var i=e-t;return Ne(t)?Eh(t,s(0,t.length),e):fi(n,function(r){return(i+(r-t)%i)%i+t})},gd=function s(t,e,n){var i=e-t,r=i*2;return Ne(t)?Eh(t,s(0,t.length-1),e):fi(n,function(o){return o=(r+(o-t)%r)%r||0,t+(o>i?r-o:o)})},Bs=function(t){for(var e=0,n="",i,r,o,a;~(i=t.indexOf("random(",e));)o=t.indexOf(")",i),a=t.charAt(i+7)==="[",r=t.substr(i+7,o-i-7).match(a?eh:La),n+=t.substr(e,i-e)+mh(a?r:+r[0],a?0:+r[1],+r[2]||1e-5),e=o+1;return n+t.substr(e,t.length-e)},_h=function(t,e,n,i,r){var o=e-t,a=i-n;return fi(r,function(A){return n+((A-t)/o*a||0)})},md=function s(t,e,n,i){var r=isNaN(t+e)?0:function(d){return(1-d)*t+d*e};if(!r){var o=ve(t),a={},A,c,l,h,u;if(n===!0&&(i=1)&&(n=null),o)t={p:t},e={p:e};else if(Ne(t)&&!Ne(e)){for(l=[],h=t.length,u=h-2,c=1;c<h;c++)l.push(s(t[c-1],t[c]));h--,r=function(m){m*=h;var g=Math.min(u,~~m);return l[g](m-g)},n=e}else i||(t=Hi(Ne(t)?[]:{},t));if(!l){for(A in e)rA.call(a,t,A,"get",e[A]);r=function(m){return lA(m,a)||(o?t.p:t)}}}return fi(n,r)},Kl=function(t,e,n){var i=t.labels,r=gn,o,a,A;for(o in i)a=i[o]-e,a<0==!!n&&a&&r>(a=Math.abs(a))&&(A=o,r=a);return A},an=function(t,e,n){var i=t.vars,r=i[e],o=de,a=t._ctx,A,c,l;if(r)return A=i[e+"Params"],c=i.callbackScope||t,n&&li.length&&ro(),a&&(de=a),l=A?r.apply(c,A):r.call(c),de=o,l},Ar=function(t){return ui(t),t.scrollTrigger&&t.scrollTrigger.kill(!!Pe),t.progress()<1&&an(t,"onInterrupt"),t},Es,xh=[],Mh=function(t){if(t)if(t=!t.name&&t.default||t,Ka()||t.headless){var e=t.name,n=_e(t),i=e&&!n&&t.init?function(){this._props=[]}:t,r={init:dr,render:lA,add:rA,kill:Qd,modifier:Dd,rawVars:0},o={targetTest:0,get:0,getSetter:po,aliases:{},register:0};if(ys(),t!==i){if(qe[e])return;En(i,En(oo(t,r),o)),Hi(i.prototype,Hi(r,oo(t,o))),qe[i.prop=e]=i,t.targetTest&&(no.push(i),$a[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}sh(e,i),t.register&&t.register(Le,i,Je)}else xh.push(t)},Ae=255,cr={aqua:[0,Ae,Ae],lime:[0,Ae,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Ae],navy:[0,0,128],white:[Ae,Ae,Ae],olive:[128,128,0],yellow:[Ae,Ae,0],orange:[Ae,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Ae,0,0],pink:[Ae,192,203],cyan:[0,Ae,Ae],transparent:[Ae,Ae,Ae,0]},Da=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*Ae+.5|0},yh=function(t,e,n){var i=t?Yn(t)?[t>>16,t>>8&Ae,t&Ae]:0:cr.black,r,o,a,A,c,l,h,u,d,m;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),cr[t])i=cr[t];else if(t.charAt(0)==="#"){if(t.length<6&&(r=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+r+r+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&Ae,i&Ae,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&Ae,t&Ae]}else if(t.substr(0,3)==="hsl"){if(i=m=t.match(La),!e)A=+i[0]%360/360,c=+i[1]/100,l=+i[2]/100,o=l<=.5?l*(c+1):l+c-l*c,r=l*2-o,i.length>3&&(i[3]*=1),i[0]=Da(A+1/3,r,o),i[1]=Da(A,r,o),i[2]=Da(A-1/3,r,o);else if(~t.indexOf("="))return i=t.match(ja),n&&i.length<4&&(i[3]=1),i}else i=t.match(La)||cr.transparent;i=i.map(Number)}return e&&!m&&(r=i[0]/Ae,o=i[1]/Ae,a=i[2]/Ae,h=Math.max(r,o,a),u=Math.min(r,o,a),l=(h+u)/2,h===u?A=c=0:(d=h-u,c=l>.5?d/(2-h-u):d/(h+u),A=h===r?(o-a)/d+(o<a?6:0):h===o?(a-r)/d+2:(r-o)/d+4,A*=60),i[0]=~~(A+.5),i[1]=~~(c*100+.5),i[2]=~~(l*100+.5)),n&&i.length<4&&(i[3]=1),i},Bh=function(t){var e=[],n=[],i=-1;return t.split(zn).forEach(function(r){var o=r.match(Vi)||[];e.push.apply(e,o),n.push(i+=o.length+1)}),e.c=n,e},jl=function(t,e,n){var i="",r=(t+i).match(zn),o=e?"hsla(":"rgba(",a=0,A,c,l,h;if(!r)return t;if(r=r.map(function(u){return(u=yh(u,e,1))&&o+(e?u[0]+","+u[1]+"%,"+u[2]+"%,"+u[3]:u.join(","))+")"}),n&&(l=Bh(t),A=n.c,A.join(i)!==l.c.join(i)))for(c=t.replace(zn,"1").split(Vi),h=c.length-1;a<h;a++)i+=c[a]+(~A.indexOf(a)?r.shift()||o+"0,0,0,0)":(l.length?l:r.length?r:n).shift());if(!c)for(c=t.split(zn),h=c.length-1;a<h;a++)i+=c[a]+r[a];return i+c[h]},zn=function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in cr)s+="|"+t+"\\b";return new RegExp(s+")","gi")}(),Ed=/hsl[a]?\(/,iA=function(t){var e=t.join(" "),n;if(zn.lastIndex=0,zn.test(e))return n=Ed.test(e),t[1]=jl(t[1],n),t[0]=jl(t[0],n,Bh(t[1])),!0},pr,$e=function(){var s=Date.now,t=500,e=33,n=s(),i=n,r=1e3/240,o=r,a=[],A,c,l,h,u,d,m=function g(p){var f=s()-i,B=p===!0,_,E,b,S;if((f>t||f<0)&&(n+=f-e),i+=f,b=i-n,_=b-o,(_>0||B)&&(S=++h.frame,u=b-h.time*1e3,h.time=b=b/1e3,o+=_+(_>=r?4:r-_),E=1),B||(A=c(g)),E)for(d=0;d<a.length;d++)a[d](b,u,S,p)};return h={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(p){return u/(1e3/(p||60))},wake:function(){nh&&(!Ga&&Ka()&&(bn=Ga=window,qa=bn.document||{},An.gsap=Le,(bn.gsapVersions||(bn.gsapVersions=[])).push(Le.version),ih(so||bn.GreenSockGlobals||!bn.gsap&&bn||{}),xh.forEach(Mh)),l=typeof requestAnimationFrame<"u"&&requestAnimationFrame,A&&h.sleep(),c=l||function(p){return setTimeout(p,o-h.time*1e3+1|0)},pr=1,m(2))},sleep:function(){(l?cancelAnimationFrame:clearTimeout)(A),pr=0,c=dr},lagSmoothing:function(p,f){t=p||1/0,e=Math.min(f||33,t)},fps:function(p){r=1e3/(p||240),o=h.time*1e3+r},add:function(p,f,B){var _=f?function(E,b,S,I){p(E,b,S,I),h.remove(_)}:p;return h.remove(p),a[B?"unshift":"push"](_),ys(),_},remove:function(p,f){~(f=a.indexOf(p))&&a.splice(f,1)&&d>=f&&d--},_listeners:a},h}(),ys=function(){return!pr&&$e.wake()},qt={},_d=/^[\d.\-M][\d.\-,\s]/,xd=/["']/g,Md=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],r=1,o=n.length,a,A,c;r<o;r++)A=n[r],a=r!==o-1?A.lastIndexOf(","):A.length,c=A.substr(0,a),e[i]=isNaN(c)?c.replace(xd,"").trim():+c,i=A.substr(a+1).trim();return e},yd=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},Bd=function(t){var e=(t+"").split("("),n=qt[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[Md(e[1])]:yd(t).split(",").map(ah)):qt._CE&&_d.test(t)?qt._CE("",t):n},wh=function(t){return function(e){return 1-t(1-e)}},vh=function s(t,e){for(var n=t._first,i;n;)n instanceof Qe?s(n,e):n.vars.yoyoEase&&(!n._yoyo||!n._repeat)&&n._yoyo!==e&&(n.timeline?s(n.timeline,e):(i=n._ease,n._ease=n._yEase,n._yEase=i,n._yoyo=e)),n=n._next},zi=function(t,e){return t&&(_e(t)?t:qt[t]||Bd(t))||e},Ji=function(t,e,n,i){n===void 0&&(n=function(A){return 1-e(1-A)}),i===void 0&&(i=function(A){return A<.5?e(A*2)/2:1-e((1-A)*2)/2});var r={easeIn:e,easeOut:n,easeInOut:i},o;return We(t,function(a){qt[a]=An[a]=r,qt[o=a.toLowerCase()]=n;for(var A in r)qt[o+(A==="easeIn"?".in":A==="easeOut"?".out":".inOut")]=qt[a+"."+A]=r[A]}),r},Ch=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},Qa=function s(t,e,n){var i=e>=1?e:1,r=(n||(t?.3:.45))/(e<1?e:1),o=r/Na*(Math.asin(1/i)||0),a=function(l){return l===1?1:i*Math.pow(2,-10*l)*Zf((l-o)*r)+1},A=t==="out"?a:t==="in"?function(c){return 1-a(1-c)}:Ch(a);return r=Na/r,A.config=function(c,l){return s(t,c,l)},A},Fa=function s(t,e){e===void 0&&(e=1.70158);var n=function(o){return o?--o*o*((e+1)*o+e)+1:0},i=t==="out"?n:t==="in"?function(r){return 1-n(1-r)}:Ch(n);return i.config=function(r){return s(t,r)},i};We("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,t){var e=t<5?t+1:t;Ji(s+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});qt.Linear.easeNone=qt.none=qt.Linear.easeIn;Ji("Elastic",Qa("in"),Qa("out"),Qa());(function(s,t){var e=1/t,n=2*e,i=2.5*e,r=function(a){return a<e?s*a*a:a<n?s*Math.pow(a-1.5/t,2)+.75:a<i?s*(a-=2.25/t)*a+.9375:s*Math.pow(a-2.625/t,2)+.984375};Ji("Bounce",function(o){return 1-r(1-o)},r)})(7.5625,2.75);Ji("Expo",function(s){return s?Math.pow(2,10*(s-1)):0});Ji("Circ",function(s){return-($l(1-s*s)-1)});Ji("Sine",function(s){return s===1?1:-jf(s*Xf)+1});Ji("Back",Fa("in"),Fa("out"),Fa());qt.SteppedEase=qt.steps=An.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),r=e?1:0,o=1-le;return function(a){return((i*mr(0,o,a)|0)+r)*n}}};_s.ease=qt["quad.out"];We("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return tA+=s+","+s+"Params,"});var sA=function(t,e){this.id=Kf++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:nA,this.set=e?e.getSetter:po},gr=function(){function s(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,Ms(this,+e.duration,1,1),this.data=e.data,de&&(this._ctx=de,de.data.push(this)),pr||$e.wake()}var t=s.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,Ms(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(ys(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(fo(this,n),!r._dp||r.parent||lh(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Rn(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===le||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),oh(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Jl(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>0?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Jl(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,i):this._repeat?xs(this._tTime,r)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-le?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?ao(this.parent._time,this):this._tTime;return this._rts=+n||0,this._ts=this._ps||n===-le?0:this._rts,this.totalTime(mr(-Math.abs(this._delay),this._tDur,r),i!==!1),uo(this),sd(this)},t.paused=function(n){return arguments.length?(this._ps!==n&&(this._ps=n,n?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(ys(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==le&&(this._tTime-=le)))),this):this._ps},t.startTime=function(n){if(arguments.length){this._start=n;var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Rn(i,this,n-this._delay),this}return this._start},t.endTime=function(n){return this._start+(tn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?ao(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=td);var i=Pe;return Pe=n,(this._initted||this._startAt)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),Pe=i,this},t.globalTime=function(n){for(var i=this,r=arguments.length?n:i.rawTime();i;)r=i._start+r/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Xl(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,Xl(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(pn(this,n),tn(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,tn(i))},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-le:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-le,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=i&&r<this.endTime(!0)-le)},t.eventCallback=function(n,i,r){var o=this.vars;return arguments.length>1?(i?(o[n]=i,r&&(o[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},t.then=function(n){var i=this;return new Promise(function(r){var o=_e(n)?n:Ah,a=function(){var c=i.then;i.then=null,_e(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=c),r(o),i.then=c};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?a():i._prom=a})},t.kill=function(){Ar(this)},s}();En(gr.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-le,_prom:0,_ps:!1,_rts:1});var Qe=function(s){ql(t,s);function t(n,i){var r;return n===void 0&&(n={}),r=s.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=tn(n.sortChildren),ge&&Rn(n.parent||ge,kn(r),i),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&hh(kn(r),n.scrollTrigger),r}var e=t.prototype;return e.to=function(i,r,o){return hr(0,arguments,this),this},e.from=function(i,r,o){return hr(1,arguments,this),this},e.fromTo=function(i,r,o,a){return hr(2,arguments,this),this},e.set=function(i,r,o){return r.duration=0,r.parent=this,lr(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new ye(i,r,pn(this,o),1),this},e.call=function(i,r,o){return Rn(this,ye.delayedCall(0,i,r),o)},e.staggerTo=function(i,r,o,a,A,c,l){return o.duration=r,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=l,o.parent=this,new ye(i,o,pn(this,A)),this},e.staggerFrom=function(i,r,o,a,A,c,l){return o.runBackwards=1,lr(o).immediateRender=tn(o.immediateRender),this.staggerTo(i,r,o,a,A,c,l)},e.staggerFromTo=function(i,r,o,a,A,c,l,h){return a.startAt=o,lr(a).immediateRender=tn(a.immediateRender),this.staggerTo(i,r,a,A,c,l,h)},e.render=function(i,r,o){var a=this._time,A=this._dirty?this.totalDuration():this._tDur,c=this._dur,l=i<=0?0:Te(i),h=this._zTime<0!=i<0&&(this._initted||!c),u,d,m,g,p,f,B,_,E,b,S,I;if(this!==ge&&l>A&&i>=0&&(l=A),l!==this._tTime||o||h){if(a!==this._time&&c&&(l+=this._time-a,i+=this._time-a),u=l,E=this._start,_=this._ts,f=!_,h&&(c||(a=this._zTime),(i||!r)&&(this._zTime=i)),this._repeat){if(S=this._yoyo,p=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(p*100+i,r,o);if(u=Te(l%p),l===A?(g=this._repeat,u=c):(g=~~(l/p),g&&g===l/p&&(u=c,g--),u>c&&(u=c)),b=xs(this._tTime,p),!a&&this._tTime&&b!==g&&this._tTime-b*p-this._dur<=0&&(b=g),S&&g&1&&(u=c-u,I=1),g!==b&&!this._lock){var D=S&&b&1,x=D===(S&&g&1);if(g<b&&(D=!D),a=D?0:l%c?c:l,this._lock=1,this.render(a||(I?0:Te(g*p)),r,!c)._lock=0,this._tTime=l,!r&&this.parent&&an(this,"onRepeat"),this.vars.repeatRefresh&&!I&&(this.invalidate()._lock=1),a&&a!==this._time||f!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,A=this._tDur,x&&(this._lock=2,a=D?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!I&&this.invalidate()),this._lock=0,!this._ts&&!f)return this;vh(this,I)}}if(this._hasPause&&!this._forcing&&this._lock<2&&(B=Ad(this,Te(a),Te(u)),B&&(l-=u-(u=B._start))),this._tTime=l,this._time=u,this._act=!_,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&u&&!r&&!g&&(an(this,"onStart"),this._tTime!==l))return this;if(u>=a&&i>=0)for(d=this._first;d;){if(m=d._next,(d._act||u>=d._start)&&d._ts&&B!==d){if(d.parent!==this)return this.render(i,r,o);if(d.render(d._ts>0?(u-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(u-d._start)*d._ts,r,o),u!==this._time||!this._ts&&!f){B=0,m&&(l+=this._zTime=-le);break}}d=m}else{d=this._last;for(var M=i<0?i:u;d;){if(m=d._prev,(d._act||M<=d._end)&&d._ts&&B!==d){if(d.parent!==this)return this.render(i,r,o);if(d.render(d._ts>0?(M-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(M-d._start)*d._ts,r,o||Pe&&(d._initted||d._startAt)),u!==this._time||!this._ts&&!f){B=0,m&&(l+=this._zTime=M?-le:le);break}}d=m}}if(B&&!r&&(this.pause(),B.render(u>=a?0:-le)._zTime=u>=a?1:-1,this._ts))return this._start=E,uo(this),this.render(i,r,o);this._onUpdate&&!r&&an(this,"onUpdate",!0),(l===A&&this._tTime>=this.totalDuration()||!l&&a)&&(E===this._start||Math.abs(_)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(l===A&&this._ts>0||!l&&this._ts<0)&&ui(this,1),!r&&!(i<0&&!a)&&(l||a||!A)&&(an(this,l===A&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(l<A&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,r){var o=this;if(Yn(r)||(r=pn(this,r,i)),!(i instanceof gr)){if(Ne(i))return i.forEach(function(a){return o.add(a,r)}),this;if(ve(i))return this.addLabel(i,r);if(_e(i))i=ye.delayedCall(0,i);else return this}return this!==i?Rn(this,i,r):this},e.getChildren=function(i,r,o,a){i===void 0&&(i=!0),r===void 0&&(r=!0),o===void 0&&(o=!0),a===void 0&&(a=-gn);for(var A=[],c=this._first;c;)c._start>=a&&(c instanceof ye?r&&A.push(c):(o&&A.push(c),i&&A.push.apply(A,c.getChildren(!0,r,o)))),c=c._next;return A},e.getById=function(i){for(var r=this.getChildren(1,1,1),o=r.length;o--;)if(r[o].vars.id===i)return r[o]},e.remove=function(i){return ve(i)?this.removeLabel(i):_e(i)?this.killTweensOf(i):(ho(this,i),i===this._recent&&(this._recent=this._last),ki(this))},e.totalTime=function(i,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Te($e.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),s.prototype.totalTime.call(this,i,r),this._forcing=0,this):this._tTime},e.addLabel=function(i,r){return this.labels[i]=pn(this,r),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,r,o){var a=ye.delayedCall(0,r||dr,o);return a.data="isPause",this._hasPause=1,Rn(this,a,pn(this,i))},e.removePause=function(i){var r=this._first;for(i=pn(this,i);r;)r._start===i&&r.data==="isPause"&&ui(r),r=r._next},e.killTweensOf=function(i,r,o){for(var a=this.getTweensOf(i,o),A=a.length;A--;)ci!==a[A]&&a[A].kill(i,r);return this},e.getTweensOf=function(i,r){for(var o=[],a=mn(i),A=this._first,c=Yn(r),l;A;)A instanceof ye?ed(A._targets,a)&&(c?(!ci||A._initted&&A._ts)&&A.globalTime(0)<=r&&A.globalTime(A.totalDuration())>r:!r||A.isActive())&&o.push(A):(l=A.getTweensOf(a,r)).length&&o.push.apply(o,l),A=A._next;return o},e.tweenTo=function(i,r){r=r||{};var o=this,a=pn(o,i),A=r,c=A.startAt,l=A.onStart,h=A.onStartParams,u=A.immediateRender,d,m=ye.to(o,En({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||le,onStart:function(){if(o.pause(),!d){var p=r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());m._dur!==p&&Ms(m,p,0,1).render(m._time,!0,!0),d=1}l&&l.apply(m,h||[])}},r));return u?m.render(0):m},e.tweenFromTo=function(i,r,o){return this.tweenTo(r,En({startAt:{time:pn(this,i)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),Kl(this,pn(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),Kl(this,pn(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+le)},e.shiftChildren=function(i,r,o){o===void 0&&(o=0);for(var a=this._first,A=this.labels,c;a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(r)for(c in A)A[c]>=o&&(A[c]+=i);return ki(this)},e.invalidate=function(i){var r=this._first;for(this._lock=0;r;)r.invalidate(i),r=r._next;return s.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var r=this._first,o;r;)o=r._next,this.remove(r),r=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),ki(this)},e.totalDuration=function(i){var r=0,o=this,a=o._last,A=gn,c,l,h;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(h=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),l=a._start,l>A&&o._sort&&a._ts&&!o._lock?(o._lock=1,Rn(o,a,l-a._delay,1)._lock=0):A=l,l<0&&a._ts&&(r-=l,(!h&&!o._dp||h&&h.smoothChildTiming)&&(o._start+=l/o._ts,o._time-=l,o._tTime-=l),o.shiftChildren(-l,!1,-1/0),A=0),a._end>r&&a._ts&&(r=a._end),a=c;Ms(o,o===ge&&o._time>r?o._time:r,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(i){if(ge._ts&&(oh(ge,ao(i,ge)),rh=$e.frame),$e.frame>=Vl){Vl+=en.autoSleep||120;var r=ge._first;if((!r||!r._ts)&&en.autoSleep&&$e._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||$e.sleep()}}},t}(gr);En(Qe.prototype,{_lock:0,_hasPause:0,_forcing:0});var wd=function(t,e,n,i,r,o,a){var A=new Je(this._pt,t,e,0,1,cA,null,r),c=0,l=0,h,u,d,m,g,p,f,B;for(A.b=n,A.e=i,n+="",i+="",(f=~i.indexOf("random("))&&(i=Bs(i)),o&&(B=[n,i],o(B,t,e),n=B[0],i=B[1]),u=n.match(ba)||[];h=ba.exec(i);)m=h[0],g=i.substring(c,h.index),d?d=(d+1)%5:g.substr(-5)==="rgba("&&(d=1),m!==u[l++]&&(p=parseFloat(u[l-1])||0,A._pt={_next:A._pt,p:g||l===1?g:",",s:p,c:m.charAt(1)==="="?Wi(p,m)-p:parseFloat(m)-p,m:d&&d<4?Math.round:0},c=ba.lastIndex);return A.c=c<i.length?i.substring(c,i.length):"",A.fp=a,(Za.test(i)||f)&&(A.e=0),this._pt=A,A},rA=function(t,e,n,i,r,o,a,A,c,l){_e(i)&&(i=i(r||0,t,o));var h=t[e],u=n!=="get"?n:_e(h)?c?t[e.indexOf("set")||!_e(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():h,d=_e(h)?c?Td:Th:AA,m;if(ve(i)&&(~i.indexOf("random(")&&(i=Bs(i)),i.charAt(1)==="="&&(m=Wi(u,i)+(Fe(u)||0),(m||m===0)&&(i=m))),!l||u!==i||Wa)return!isNaN(u*i)&&i!==""?(m=new Je(this._pt,t,e,+u||0,i-(u||0),typeof h=="boolean"?Rd:bh,0,d),c&&(m.fp=c),a&&m.modifier(a,this,t),this._pt=m):(!h&&!(e in t)&&lo(e,i),wd.call(this,t,e,u,i,d,A||en.stringFilter,c))},vd=function(t,e,n,i,r){if(_e(t)&&(t=ur(t,r,e,n,i)),!Dn(t)||t.style&&t.nodeType||Ne(t)||th(t))return ve(t)?ur(t,r,e,n,i):t;var o={},a;for(a in t)o[a]=ur(t[a],r,e,n,i);return o},oA=function(t,e,n,i,r,o){var a,A,c,l;if(qe[t]&&(a=new qe[t]).init(r,a.rawVars?e[t]:vd(e[t],i,r,o,n),n,i,o)!==!1&&(n._pt=A=new Je(n._pt,r,t,0,1,a.render,a,0,a.priority),n!==Es))for(c=n._ptLookup[n._targets.indexOf(r)],l=a._props.length;l--;)c[a._props[l]]=A;return a},ci,Wa,aA=function s(t,e,n){var i=t.vars,r=i.ease,o=i.startAt,a=i.immediateRender,A=i.lazy,c=i.onUpdate,l=i.runBackwards,h=i.yoyoEase,u=i.keyframes,d=i.autoRevert,m=t._dur,g=t._startAt,p=t._targets,f=t.parent,B=f&&f.data==="nested"?f.vars.targets:p,_=t._overwrite==="auto"&&!Xa,E=t.timeline,b,S,I,D,x,M,P,z,H,X,it,W,tt;if(E&&(!u||!r)&&(r="none"),t._ease=zi(r,_s.ease),t._yEase=h?wh(zi(h===!0?r:h,_s.ease)):0,h&&t._yoyo&&!t._repeat&&(h=t._yEase,t._yEase=t._ease,t._ease=h),t._from=!E&&!!i.runBackwards,!E||u&&!i.stagger){if(z=p[0]?hi(p[0]).harness:0,W=z&&i[z.prop],b=oo(i,$a),g&&(g._zTime<0&&g.progress(1),e<0&&l&&a&&!d?g.render(-1,!0):g.revert(l&&m?eo:$f),g._lazy=0),o){if(ui(t._startAt=ye.set(p,En({data:"isStart",overwrite:!1,parent:f,immediateRender:!0,lazy:!g&&tn(A),startAt:null,delay:0,onUpdate:c&&function(){return an(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Pe||!a&&!d)&&t._startAt.revert(eo),a&&m&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(l&&m&&!g){if(e&&(a=!1),I=En({overwrite:!1,data:"isFromStart",lazy:a&&!g&&tn(A),immediateRender:a,stagger:0,parent:f},b),W&&(I[z.prop]=W),ui(t._startAt=ye.set(p,I)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Pe?t._startAt.revert(eo):t._startAt.render(-1,!0)),t._zTime=e,!a)s(t._startAt,le,le);else if(!e)return}for(t._pt=t._ptCache=0,A=m&&tn(A)||A&&!m,S=0;S<p.length;S++){if(x=p[S],P=x._gsap||eA(p)[S]._gsap,t._ptLookup[S]=X={},Oa[P.id]&&li.length&&ro(),it=B===p?S:B.indexOf(x),z&&(H=new z).init(x,W||b,t,it,B)!==!1&&(t._pt=D=new Je(t._pt,x,H.name,0,1,H.render,H,0,H.priority),H._props.forEach(function(L){X[L]=D}),H.priority&&(M=1)),!z||W)for(I in b)qe[I]&&(H=oA(I,b,t,it,x,B))?H.priority&&(M=1):X[I]=D=rA.call(t,x,I,"get",b[I],it,B,0,i.stringFilter);t._op&&t._op[S]&&t.kill(x,t._op[S]),_&&t._pt&&(ci=t,ge.killTweensOf(x,X,t.globalTime(e)),tt=!t.parent,ci=0),t._pt&&A&&(Oa[P.id]=1)}M&&hA(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!tt,u&&e<=0&&E.render(gn,!0,!0)},Cd=function(t,e,n,i,r,o,a,A){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],l,h,u,d;if(!c)for(c=t._ptCache[e]=[],u=t._ptLookup,d=t._targets.length;d--;){if(l=u[d][e],l&&l.d&&l.d._pt)for(l=l.d._pt;l&&l.p!==e&&l.fp!==e;)l=l._next;if(!l)return Wa=1,t.vars[e]="+=0",aA(t,a),Wa=0,A?fr(e+" not eligible for reset"):1;c.push(l)}for(d=c.length;d--;)h=c[d],l=h._pt||h,l.s=(i||i===0)&&!r?i:l.s+(i||0)+o*l.c,l.c=n-l.s,h.e&&(h.e=xe(n)+Fe(h.e)),h.b&&(h.b=l.s+Fe(h.b))},Sd=function(t,e){var n=t[0]?hi(t[0]).harness:0,i=n&&n.aliases,r,o,a,A;if(!i)return e;r=Hi({},e);for(o in i)if(o in r)for(A=i[o].split(","),a=A.length;a--;)r[A[a]]=r[o];return r},Id=function(t,e,n,i){var r=e.ease||i||"power1.inOut",o,a;if(Ne(e))a=n[t]||(n[t]=[]),e.forEach(function(A,c){return a.push({t:c/(e.length-1)*100,v:A,e:r})});else for(o in e)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:r})},ur=function(t,e,n,i,r){return _e(t)?t.call(e,n,i,r):ve(t)&&~t.indexOf("random(")?Bs(t):t},Sh=tA+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",Ih={};We(Sh+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return Ih[s]=1});var ye=function(s){ql(t,s);function t(n,i,r,o){var a;typeof i=="number"&&(r.duration=i,i=r,r=null),a=s.call(this,o?i:lr(i))||this;var A=a.vars,c=A.duration,l=A.delay,h=A.immediateRender,u=A.stagger,d=A.overwrite,m=A.keyframes,g=A.defaults,p=A.scrollTrigger,f=A.yoyoEase,B=i.parent||ge,_=(Ne(n)||th(n)?Yn(n[0]):"length"in i)?[n]:mn(n),E,b,S,I,D,x,M,P;if(a._targets=_.length?eA(_):fr("GSAP target "+n+" not found. https://gsap.com",!en.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,m||u||to(c)||to(l)){if(i=a.vars,E=a.timeline=new Qe({data:"nested",defaults:g||{},targets:B&&B.data==="nested"?B.vars.targets:_}),E.kill(),E.parent=E._dp=kn(a),E._start=0,u||to(c)||to(l)){if(I=_.length,M=u&&ph(u),Dn(u))for(D in u)~Sh.indexOf(D)&&(P||(P={}),P[D]=u[D]);for(b=0;b<I;b++)S=oo(i,Ih),S.stagger=0,f&&(S.yoyoEase=f),P&&Hi(S,P),x=_[b],S.duration=+ur(c,kn(a),b,x,_),S.delay=(+ur(l,kn(a),b,x,_)||0)-a._delay,!u&&I===1&&S.delay&&(a._delay=l=S.delay,a._start+=l,S.delay=0),E.to(x,S,M?M(b,x,_):0),E._ease=qt.none;E.duration()?c=l=0:a.timeline=0}else if(m){lr(En(E.vars.defaults,{ease:"none"})),E._ease=zi(m.ease||i.ease||"none");var z=0,H,X,it;if(Ne(m))m.forEach(function(W){return E.to(_,W,">")}),E.duration();else{S={};for(D in m)D==="ease"||D==="easeEach"||Id(D,m[D],S,m.easeEach);for(D in S)for(H=S[D].sort(function(W,tt){return W.t-tt.t}),z=0,b=0;b<H.length;b++)X=H[b],it={ease:X.e,duration:(X.t-(b?H[b-1].t:0))/100*c},it[D]=X.v,E.to(_,it,z),z+=it.duration;E.duration()<c&&E.to({},{duration:c-E.duration()})}}c||a.duration(c=E.duration())}else a.timeline=0;return d===!0&&!Xa&&(ci=kn(a),ge.killTweensOf(_),ci=0),Rn(B,kn(a),r),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(h||!c&&!m&&a._start===Te(B._time)&&tn(h)&&rd(kn(a))&&B.data!=="nested")&&(a._tTime=-le,a.render(Math.max(0,-l)||0)),p&&hh(kn(a),p),a}var e=t.prototype;return e.render=function(i,r,o){var a=this._time,A=this._tDur,c=this._dur,l=i<0,h=i>A-le&&!l?A:i<le?0:i,u,d,m,g,p,f,B,_,E;if(!c)ad(this,i,r,o);else if(h!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==l){if(u=h,_=this.timeline,this._repeat){if(g=c+this._rDelay,this._repeat<-1&&l)return this.totalTime(g*100+i,r,o);if(u=Te(h%g),h===A?(m=this._repeat,u=c):(m=~~(h/g),m&&m===Te(h/g)&&(u=c,m--),u>c&&(u=c)),f=this._yoyo&&m&1,f&&(E=this._yEase,u=c-u),p=xs(this._tTime,g),u===a&&!o&&this._initted&&m===p)return this._tTime=h,this;m!==p&&(_&&this._yEase&&vh(_,f),this.vars.repeatRefresh&&!f&&!this._lock&&this._time!==g&&this._initted&&(this._lock=o=1,this.render(Te(g*m),!0).invalidate()._lock=0))}if(!this._initted){if(uh(this,l?i:u,o,r,h))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&m!==p))return this;if(c!==this._dur)return this.render(i,r,o)}if(this._tTime=h,this._time=u,!this._act&&this._ts&&(this._act=1,this._lazy=0),this.ratio=B=(E||this._ease)(u/c),this._from&&(this.ratio=B=1-B),u&&!a&&!r&&!m&&(an(this,"onStart"),this._tTime!==h))return this;for(d=this._pt;d;)d.r(B,d.d),d=d._next;_&&_.render(i<0?i:_._dur*_._ease(u/this._dur),r,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!r&&(l&&ka(this,i,r,o),an(this,"onUpdate")),this._repeat&&m!==p&&this.vars.onRepeat&&!r&&this.parent&&an(this,"onRepeat"),(h===this._tDur||!h)&&this._tTime===h&&(l&&!this._onUpdate&&ka(this,i,!0,!0),(i||!c)&&(h===this._tDur&&this._ts>0||!h&&this._ts<0)&&ui(this,1),!r&&!(l&&!a)&&(h||a||f)&&(an(this,h===A?"onComplete":"onReverseComplete",!0),this._prom&&!(h<A&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),s.prototype.invalidate.call(this,i)},e.resetTo=function(i,r,o,a,A){pr||$e.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),l;return this._initted||aA(this,c),l=this._ease(c/this._dur),Cd(this,i,r,o,a,l,c,A)?this.resetTo(i,r,o,a,1):(fo(this,0),this.parent||ch(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,r){if(r===void 0&&(r="all"),!i&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?Ar(this):this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,r,ci&&ci.vars.overwrite!==!0)._first||Ar(this),this.parent&&o!==this.timeline.totalDuration()&&Ms(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,A=i?mn(i):a,c=this._ptLookup,l=this._pt,h,u,d,m,g,p,f;if((!r||r==="all")&&id(a,A))return r==="all"&&(this._pt=0),Ar(this);for(h=this._op=this._op||[],r!=="all"&&(ve(r)&&(g={},We(r,function(B){return g[B]=1}),r=g),r=Sd(a,r)),f=a.length;f--;)if(~A.indexOf(a[f])){u=c[f],r==="all"?(h[f]=r,m=u,d={}):(d=h[f]=h[f]||{},m=r);for(g in m)p=u&&u[g],p&&((!("kill"in p.d)||p.d.kill(g)===!0)&&ho(this,p,"_pt"),delete u[g]),d!=="all"&&(d[g]=1)}return this._initted&&!this._pt&&l&&Ar(this),this},t.to=function(i,r){return new t(i,r,arguments[2])},t.from=function(i,r){return hr(1,arguments)},t.delayedCall=function(i,r,o,a){return new t(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:r,onReverseComplete:r,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(i,r,o){return hr(2,arguments)},t.set=function(i,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new t(i,r)},t.killTweensOf=function(i,r,o){return ge.killTweensOf(i,r,o)},t}(gr);En(ye.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});We("staggerTo,staggerFrom,staggerFromTo",function(s){ye[s]=function(){var t=new Qe,e=Ya.call(arguments,0);return e.splice(s==="staggerFromTo"?5:4,0,0),t[s].apply(t,e)}});var AA=function(t,e,n){return t[e]=n},Th=function(t,e,n){return t[e](n)},Td=function(t,e,n,i){return t[e](i.fp,n)},bd=function(t,e,n){return t.setAttribute(e,n)},po=function(t,e){return _e(t[e])?Th:co(t[e])&&t.setAttribute?bd:AA},bh=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},Rd=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},cA=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},lA=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},Dd=function(t,e,n,i){for(var r=this._pt,o;r;)o=r._next,r.p===i&&r.modifier(t,e,n),r=o},Qd=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?ho(this,e,"_pt"):e.dep||(n=1),e=i;return!n},Fd=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},hA=function(t){for(var e=t._pt,n,i,r,o;e;){for(n=e._next,i=r;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:o)?e._prev._next=e:r=e,(e._next=i)?i._prev=e:o=e,e=n}t._pt=r},Je=function(){function s(e,n,i,r,o,a,A,c,l){this.t=n,this.s=r,this.c=o,this.p=i,this.r=a||bh,this.d=A||this,this.set=c||AA,this.pr=l||0,this._next=e,e&&(e._prev=this)}var t=s.prototype;return t.modifier=function(n,i,r){this.mSet=this.mSet||this.set,this.set=Fd,this.m=n,this.mt=r,this.tween=i},s}();We(tA+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",function(s){return $a[s]=1});An.TweenMax=An.TweenLite=ye;An.TimelineLite=An.TimelineMax=Qe;ge=new Qe({sortChildren:!1,defaults:_s,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});en.stringFilter=iA;var Yi=[],io={},Ud=[],Zl=0,Pd=0,Ua=function(t){return(io[t]||Ud).map(function(e){return e()})},Ja=function(){var t=Date.now(),e=[];t-Zl>2&&(Ua("matchMediaInit"),Yi.forEach(function(n){var i=n.queries,r=n.conditions,o,a,A,c;for(a in i)o=bn.matchMedia(i[a]).matches,o&&(A=1),o!==r[a]&&(r[a]=o,c=1);c&&(n.revert(),A&&e.push(n))}),Ua("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),Zl=t,Ua("matchMedia"))},Rh=function(){function s(e,n){this.selector=n&&Ha(n),this.data=[],this._r=[],this.isReverted=!1,this.id=Pd++,e&&this.add(e)}var t=s.prototype;return t.add=function(n,i,r){_e(n)&&(r=i,i=n,n=_e);var o=this,a=function(){var c=de,l=o.selector,h;return c&&c!==o&&c.data.push(o),r&&(o.selector=Ha(r)),de=o,h=i.apply(o,arguments),_e(h)&&o._r.push(h),de=c,o.selector=l,o.isReverted=!1,h};return o.last=a,n===_e?a(o,function(A){return o.add(null,A)}):n?o[n]=a:a},t.ignore=function(n){var i=de;de=null,n(this),de=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof s?n.push.apply(n,i.getTweens()):i instanceof ye&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var r=this;if(n?function(){for(var a=r.getTweens(),A=r.data.length,c;A--;)c=r.data[A],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(l){return a.splice(a.indexOf(l),1)}));for(a.map(function(l){return{g:l._dur||l._delay||l._sat&&!l._sat.vars.immediateRender?l.globalTime(0):-1/0,t:l}}).sort(function(l,h){return h.g-l.g||-1/0}).forEach(function(l){return l.t.revert(n)}),A=r.data.length;A--;)c=r.data[A],c instanceof Qe?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof ye)&&c.revert&&c.revert(n);r._r.forEach(function(l){return l(n,r)}),r.isReverted=!0}():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i)for(var o=Yi.length;o--;)Yi[o].id===this.id&&Yi.splice(o,1)},t.revert=function(n){this.kill(n||{})},s}(),Nd=function(){function s(e){this.contexts=[],this.scope=e,de&&de.data.push(this)}var t=s.prototype;return t.add=function(n,i,r){Dn(n)||(n={matches:n});var o=new Rh(0,r||this.scope),a=o.conditions={},A,c,l;de&&!o.selector&&(o.selector=de.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?l=1:(A=bn.matchMedia(n[c]),A&&(Yi.indexOf(o)<0&&Yi.push(o),(a[c]=A.matches)&&(l=1),A.addListener?A.addListener(Ja):A.addEventListener("change",Ja)));return l&&i(o,function(h){return o.add(null,h)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},s}(),Ao={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return Mh(i)})},timeline:function(t){return new Qe(t)},getTweensOf:function(t,e){return ge.getTweensOf(t,e)},getProperty:function(t,e,n,i){ve(t)&&(t=mn(t)[0]);var r=hi(t||{}).get,o=n?Ah:ah;return n==="native"&&(n=""),t&&(e?o((qe[e]&&qe[e].get||r)(t,e,n,i)):function(a,A,c){return o((qe[a]&&qe[a].get||r)(t,a,A,c))})},quickSetter:function(t,e,n){if(t=mn(t),t.length>1){var i=t.map(function(l){return Le.quickSetter(l,e,n)}),r=i.length;return function(l){for(var h=r;h--;)i[h](l)}}t=t[0]||{};var o=qe[e],a=hi(t),A=a.harness&&(a.harness.aliases||{})[e]||e,c=o?function(l){var h=new o;Es._pt=0,h.init(t,n?l+n:l,Es,0,[t]),h.render(1,h),Es._pt&&lA(1,Es)}:a.set(t,A);return o?c:function(l){return c(t,A,n?l+n:l,a,1)}},quickTo:function(t,e,n){var i,r=Le.to(t,Hi((i={},i[e]="+=0.1",i.paused=!0,i),n||{})),o=function(A,c,l){return r.resetTo(e,A,c,l)};return o.tween=r,o},isTweening:function(t){return ge.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=zi(t.ease,_s.ease)),Wl(_s,t||{})},config:function(t){return Wl(en,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,r=t.defaults,o=t.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!qe[a]&&!An[a]&&fr(e+" effect requires "+a+" plugin.")}),Ra[e]=function(a,A,c){return n(mn(a),En(A||{},r),c)},o&&(Qe.prototype[e]=function(a,A,c){return this.add(Ra[e](a,Dn(A)?A:(c=A)&&{},this),c)})},registerEase:function(t,e){qt[t]=zi(e)},parseEase:function(t,e){return arguments.length?zi(t,e):qt},getById:function(t){return ge.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new Qe(t),i,r;for(n.smoothChildTiming=tn(t.smoothChildTiming),ge.remove(n),n._dp=0,n._time=n._tTime=ge._time,i=ge._first;i;)r=i._next,(e||!(!i._dur&&i instanceof ye&&i.vars.onComplete===i._targets[0]))&&Rn(n,i,i._start-i._delay),i=r;return Rn(ge,n,0),n},context:function(t,e){return t?new Rh(t,e):de},matchMedia:function(t){return new Nd(t)},matchMediaRefresh:function(){return Yi.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||Ja()},addEventListener:function(t,e){var n=io[t]||(io[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=io[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:pd,wrapYoyo:gd,distribute:ph,random:mh,snap:gh,normalize:dd,getUnit:Fe,clamp:ld,splitColor:yh,toArray:mn,selector:Ha,mapRange:_h,pipe:ud,unitize:fd,interpolate:md,shuffle:dh},install:ih,effects:Ra,ticker:$e,updateRoot:Qe.updateRoot,plugins:qe,globalTimeline:ge,core:{PropTween:Je,globals:sh,Tween:ye,Timeline:Qe,Animation:gr,getCache:hi,_removeLinkedListItem:ho,reverting:function(){return Pe},context:function(t){return t&&de&&(de.data.push(t),t._ctx=de),de},suppressOverwrites:function(t){return Xa=t}}};We("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return Ao[s]=ye[s]});$e.add(Qe.updateRoot);Es=Ao.to({},{duration:0});var Ld=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},Gd=function(t,e){var n=t._targets,i,r,o;for(i in e)for(r=n.length;r--;)o=t._ptLookup[r][i],o&&(o=o.d)&&(o._pt&&(o=Ld(o,i)),o&&o.modifier&&o.modifier(e[i],t,n[r],i))},Pa=function(t,e){return{name:t,rawVars:1,init:function(i,r,o){o._onInit=function(a){var A,c;if(ve(r)&&(A={},We(r,function(l){return A[l]=1}),r=A),e){A={};for(c in r)A[c]=e(r[c]);r=A}Gd(a,r)}}}},Le=Ao.registerPlugin({name:"attr",init:function(t,e,n,i,r){var o,a,A;this.tween=n;for(o in e)A=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(A||0)+"",e[o],i,r,0,0,o),a.op=o,a.b=A,this._props.push(o)},render:function(t,e){for(var n=e._pt;n;)Pe?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},Pa("roundProps",Va),Pa("modifiers"),Pa("snap",gh))||Ao;ye.version=Qe.version=Le.version="3.12.5";nh=1;Ka()&&ys();var Od=qt.Power0,kd=qt.Power1,zd=qt.Power2,Yd=qt.Power3,Hd=qt.Power4,Vd=qt.Linear,Wd=qt.Quad,Jd=qt.Cubic,Xd=qt.Quart,Kd=qt.Quint,jd=qt.Strong,Zd=qt.Elastic,qd=qt.Back,$d=qt.SteppedEase,tp=qt.Bounce,ep=qt.Sine,np=qt.Expo,ip=qt.Circ;var Dh,di,vs,EA,Zi,sp,Qh,_A,rp=function(){return typeof window<"u"},Vn={},ji=180/Math.PI,Cs=Math.PI/180,ws=Math.atan2,Fh=1e8,xA=/([A-Z])/g,op=/(left|right|width|margin|padding|x)/i,ap=/[\s,\(]\S/,Qn={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},dA=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},Ap=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},cp=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},lp=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},kh=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},zh=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},hp=function(t,e,n){return t.style[e]=n},up=function(t,e,n){return t.style.setProperty(e,n)},fp=function(t,e,n){return t._gsap[e]=n},dp=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},pp=function(t,e,n,i,r){var o=t._gsap;o.scaleX=o.scaleY=n,o.renderTransform(r,o)},gp=function(t,e,n,i,r){var o=t._gsap;o[e]=n,o.renderTransform(r,o)},me="transform",nn=me+"Origin",mp=function s(t,e){var n=this,i=this.target,r=i.style,o=i._gsap;if(t in Vn&&r){if(this.tfm=this.tfm||{},t!=="transform")t=Qn[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return n.tfm[a]=Hn(i,a)}):this.tfm[t]=o.x?o[t]:Hn(i,t),t===nn&&(this.tfm.zOrigin=o.zOrigin);else return Qn.transform.split(",").forEach(function(a){return s.call(n,a,e)});if(this.props.indexOf(me)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(nn,e,"")),t=me}(r||e)&&this.props.push(t,e,r[t])},Yh=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},Ep=function(){var t=this.props,e=this.target,n=e.style,i=e._gsap,r,o;for(r=0;r<t.length;r+=3)t[r+1]?e[t[r]]=t[r+2]:t[r+2]?n[t[r]]=t[r+2]:n.removeProperty(t[r].substr(0,2)==="--"?t[r]:t[r].replace(xA,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),r=_A(),(!r||!r.isStart)&&!n[me]&&(Yh(n),i.zOrigin&&n[nn]&&(n[nn]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},Hh=function(t,e){var n={target:t,props:[],revert:Ep,save:mp};return t._gsap||Le.core.getCache(t),e&&e.split(",").forEach(function(i){return n.save(i)}),n},Vh,pA=function(t,e){var n=di.createElementNS?di.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):di.createElement(t);return n&&n.style?n:di.createElement(t)},Fn=function s(t,e,n){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(xA,"-$1").toLowerCase())||i.getPropertyValue(e)||!n&&s(t,Ss(e)||e,1)||""},Uh="O,Moz,ms,Ms,Webkit".split(","),Ss=function(t,e,n){var i=e||Zi,r=i.style,o=5;if(t in r&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(Uh[o]+t in r););return o<0?null:(o===3?"ms":o>=0?Uh[o]:"")+t},gA=function(){rp()&&window.document&&(Dh=window,di=Dh.document,vs=di.documentElement,Zi=pA("div")||{style:{}},sp=pA("div"),me=Ss(me),nn=me+"Origin",Zi.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Vh=!!Ss("perspective"),_A=Le.core.reverting,EA=1)},uA=function s(t){var e=pA("svg",this.ownerSVGElement&&this.ownerSVGElement.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),n=this.parentNode,i=this.nextSibling,r=this.style.cssText,o;if(vs.appendChild(e),e.appendChild(this),this.style.display="block",t)try{o=this.getBBox(),this._gsapBBox=this.getBBox,this.getBBox=s}catch{}else this._gsapBBox&&(o=this._gsapBBox());return n&&(i?n.insertBefore(this,i):n.appendChild(this)),vs.removeChild(e),this.style.cssText=r,o},Ph=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},Wh=function(t){var e;try{e=t.getBBox()}catch{e=uA.call(t,!0)}return e&&(e.width||e.height)||t.getBBox===uA||(e=uA.call(t,!0)),e&&!e.width&&!e.x&&!e.y?{x:+Ph(t,["x","cx","x1"])||0,y:+Ph(t,["y","cy","y1"])||0,width:0,height:0}:e},Jh=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&Wh(t))},qi=function(t,e){if(e){var n=t.style,i;e in Vn&&e!==nn&&(e=me),n.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(i==="--"?e:e.replace(xA,"-$1").toLowerCase())):n.removeAttribute(e)}},pi=function(t,e,n,i,r,o){var a=new Je(t._pt,e,n,0,1,o?zh:kh);return t._pt=a,a.b=i,a.e=r,t._props.push(n),a},Nh={deg:1,rad:1,turn:1},_p={grid:1,flex:1},gi=function s(t,e,n,i){var r=parseFloat(n)||0,o=(n+"").trim().substr((r+"").length)||"px",a=Zi.style,A=op.test(e),c=t.tagName.toLowerCase()==="svg",l=(c?"client":"offset")+(A?"Width":"Height"),h=100,u=i==="px",d=i==="%",m,g,p,f;if(i===o||!r||Nh[i]||Nh[o])return r;if(o!=="px"&&!u&&(r=s(t,e,n,"px")),f=t.getCTM&&Jh(t),(d||o==="%")&&(Vn[e]||~e.indexOf("adius")))return m=f?t.getBBox()[A?"width":"height"]:t[l],xe(d?r/m*h:r/100*m);if(a[A?"width":"height"]=h+(u?o:i),g=~e.indexOf("adius")||i==="em"&&t.appendChild&&!c?t:t.parentNode,f&&(g=(t.ownerSVGElement||{}).parentNode),(!g||g===di||!g.appendChild)&&(g=di.body),p=g._gsap,p&&d&&p.width&&A&&p.time===$e.time&&!p.uncache)return xe(r/p.width*h);if(d&&(e==="height"||e==="width")){var B=t.style[e];t.style[e]=h+i,m=t[l],B?t.style[e]=B:qi(t,e)}else(d||o==="%")&&!_p[Fn(g,"display")]&&(a.position=Fn(t,"position")),g===t&&(a.position="static"),g.appendChild(Zi),m=Zi[l],g.removeChild(Zi),a.position="absolute";return A&&d&&(p=hi(g),p.time=$e.time,p.width=g[l]),xe(u?m*r/h:m&&r?h/m*r:0)},Hn=function(t,e,n,i){var r;return EA||gA(),e in Qn&&e!=="transform"&&(e=Qn[e],~e.indexOf(",")&&(e=e.split(",")[0])),Vn[e]&&e!=="transform"?(r=xr(t,i),r=e!=="transformOrigin"?r[e]:r.svg?r.origin:mo(Fn(t,nn))+" "+r.zOrigin+"px"):(r=t.style[e],(!r||r==="auto"||i||~(r+"").indexOf("calc("))&&(r=go[e]&&go[e](t,e,n)||Fn(t,e)||nA(t,e)||(e==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?gi(t,e,r,n)+n:r},xp=function(t,e,n,i){if(!n||n==="none"){var r=Ss(e,t,1),o=r&&Fn(t,r,1);o&&o!==n?(e=r,n=o):e==="borderColor"&&(n=Fn(t,"borderTopColor"))}var a=new Je(this._pt,t.style,e,0,1,cA),A=0,c=0,l,h,u,d,m,g,p,f,B,_,E,b;if(a.b=n,a.e=i,n+="",i+="",i==="auto"&&(g=t.style[e],t.style[e]=i,i=Fn(t,e)||i,g?t.style[e]=g:qi(t,e)),l=[n,i],iA(l),n=l[0],i=l[1],u=n.match(Vi)||[],b=i.match(Vi)||[],b.length){for(;h=Vi.exec(i);)p=h[0],B=i.substring(A,h.index),m?m=(m+1)%5:(B.substr(-5)==="rgba("||B.substr(-5)==="hsla(")&&(m=1),p!==(g=u[c++]||"")&&(d=parseFloat(g)||0,E=g.substr((d+"").length),p.charAt(1)==="="&&(p=Wi(d,p)+E),f=parseFloat(p),_=p.substr((f+"").length),A=Vi.lastIndex-_.length,_||(_=_||en.units[e]||E,A===i.length&&(i+=_,a.e+=_)),E!==_&&(d=gi(t,e,g,_)||0),a._pt={_next:a._pt,p:B||c===1?B:",",s:d,c:f-d,m:m&&m<4||e==="zIndex"?Math.round:0});a.c=A<i.length?i.substring(A,i.length):""}else a.r=e==="display"&&i==="none"?zh:kh;return Za.test(i)&&(a.e=0),this._pt=a,a},Lh={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},Mp=function(t){var e=t.split(" "),n=e[0],i=e[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(t=n,n=i,i=t),e[0]=Lh[n]||n,e[1]=Lh[i]||i,e.join(" ")},yp=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,i=n.style,r=e.u,o=n._gsap,a,A,c;if(r==="all"||r===!0)i.cssText="",A=1;else for(r=r.split(","),c=r.length;--c>-1;)a=r[c],Vn[a]&&(A=1,a=a==="transformOrigin"?nn:me),qi(n,a);A&&(qi(n,me),o&&(o.svg&&n.removeAttribute("transform"),xr(n,1),o.uncache=1,Yh(i)))}},go={clearProps:function(t,e,n,i,r){if(r.data!=="isFromStart"){var o=t._pt=new Je(t._pt,e,n,0,0,yp);return o.u=i,o.pr=-10,o.tween=r,t._props.push(n),1}}},_r=[1,0,0,1,0,0],Xh={},Kh=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},Gh=function(t){var e=Fn(t,me);return Kh(e)?_r:e.substr(7).match(ja).map(xe)},MA=function(t,e){var n=t._gsap||hi(t),i=t.style,r=Gh(t),o,a,A,c;return n.svg&&t.getAttribute("transform")?(A=t.transform.baseVal.consolidate().matrix,r=[A.a,A.b,A.c,A.d,A.e,A.f],r.join(",")==="1,0,0,1,0,0"?_r:r):(r===_r&&!t.offsetParent&&t!==vs&&!n.svg&&(A=i.display,i.display="block",o=t.parentNode,(!o||!t.offsetParent)&&(c=1,a=t.nextElementSibling,vs.appendChild(t)),r=Gh(t),A?i.display=A:qi(t,"display"),c&&(a?o.insertBefore(t,a):o?o.appendChild(t):vs.removeChild(t))),e&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},mA=function(t,e,n,i,r,o){var a=t._gsap,A=r||MA(t,!0),c=a.xOrigin||0,l=a.yOrigin||0,h=a.xOffset||0,u=a.yOffset||0,d=A[0],m=A[1],g=A[2],p=A[3],f=A[4],B=A[5],_=e.split(" "),E=parseFloat(_[0])||0,b=parseFloat(_[1])||0,S,I,D,x;n?A!==_r&&(I=d*p-m*g)&&(D=E*(p/I)+b*(-g/I)+(g*B-p*f)/I,x=E*(-m/I)+b*(d/I)-(d*B-m*f)/I,E=D,b=x):(S=Wh(t),E=S.x+(~_[0].indexOf("%")?E/100*S.width:E),b=S.y+(~(_[1]||_[0]).indexOf("%")?b/100*S.height:b)),i||i!==!1&&a.smooth?(f=E-c,B=b-l,a.xOffset=h+(f*d+B*g)-f,a.yOffset=u+(f*m+B*p)-B):a.xOffset=a.yOffset=0,a.xOrigin=E,a.yOrigin=b,a.smooth=!!i,a.origin=e,a.originIsAbsolute=!!n,t.style[nn]="0px 0px",o&&(pi(o,a,"xOrigin",c,E),pi(o,a,"yOrigin",l,b),pi(o,a,"xOffset",h,a.xOffset),pi(o,a,"yOffset",u,a.yOffset)),t.setAttribute("data-svg-origin",E+" "+b)},xr=function(t,e){var n=t._gsap||new sA(t);if("x"in n&&!e&&!n.uncache)return n;var i=t.style,r=n.scaleX<0,o="px",a="deg",A=getComputedStyle(t),c=Fn(t,nn)||"0",l,h,u,d,m,g,p,f,B,_,E,b,S,I,D,x,M,P,z,H,X,it,W,tt,L,gt,dt,_t,Rt,Kt,U,Q;return l=h=u=g=p=f=B=_=E=0,d=m=1,n.svg=!!(t.getCTM&&Jh(t)),A.translate&&((A.translate!=="none"||A.scale!=="none"||A.rotate!=="none")&&(i[me]=(A.translate!=="none"?"translate3d("+(A.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(A.rotate!=="none"?"rotate("+A.rotate+") ":"")+(A.scale!=="none"?"scale("+A.scale.split(" ").join(",")+") ":"")+(A[me]!=="none"?A[me]:"")),i.scale=i.rotate=i.translate="none"),I=MA(t,n.svg),n.svg&&(n.uncache?(L=t.getBBox(),c=n.xOrigin-L.x+"px "+(n.yOrigin-L.y)+"px",tt=""):tt=!e&&t.getAttribute("data-svg-origin"),mA(t,tt||c,!!tt||n.originIsAbsolute,n.smooth!==!1,I)),b=n.xOrigin||0,S=n.yOrigin||0,I!==_r&&(P=I[0],z=I[1],H=I[2],X=I[3],l=it=I[4],h=W=I[5],I.length===6?(d=Math.sqrt(P*P+z*z),m=Math.sqrt(X*X+H*H),g=P||z?ws(z,P)*ji:0,B=H||X?ws(H,X)*ji+g:0,B&&(m*=Math.abs(Math.cos(B*Cs))),n.svg&&(l-=b-(b*P+S*H),h-=S-(b*z+S*X))):(Q=I[6],Kt=I[7],dt=I[8],_t=I[9],Rt=I[10],U=I[11],l=I[12],h=I[13],u=I[14],D=ws(Q,Rt),p=D*ji,D&&(x=Math.cos(-D),M=Math.sin(-D),tt=it*x+dt*M,L=W*x+_t*M,gt=Q*x+Rt*M,dt=it*-M+dt*x,_t=W*-M+_t*x,Rt=Q*-M+Rt*x,U=Kt*-M+U*x,it=tt,W=L,Q=gt),D=ws(-H,Rt),f=D*ji,D&&(x=Math.cos(-D),M=Math.sin(-D),tt=P*x-dt*M,L=z*x-_t*M,gt=H*x-Rt*M,U=X*M+U*x,P=tt,z=L,H=gt),D=ws(z,P),g=D*ji,D&&(x=Math.cos(D),M=Math.sin(D),tt=P*x+z*M,L=it*x+W*M,z=z*x-P*M,W=W*x-it*M,P=tt,it=L),p&&Math.abs(p)+Math.abs(g)>359.9&&(p=g=0,f=180-f),d=xe(Math.sqrt(P*P+z*z+H*H)),m=xe(Math.sqrt(W*W+Q*Q)),D=ws(it,W),B=Math.abs(D)>2e-4?D*ji:0,E=U?1/(U<0?-U:U):0),n.svg&&(tt=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!Kh(Fn(t,me)),tt&&t.setAttribute("transform",tt))),Math.abs(B)>90&&Math.abs(B)<270&&(r?(d*=-1,B+=g<=0?180:-180,g+=g<=0?180:-180):(m*=-1,B+=B<=0?180:-180)),e=e||n.uncache,n.x=l-((n.xPercent=l&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-l)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+o,n.y=h-((n.yPercent=h&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-h)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+o,n.z=u+o,n.scaleX=xe(d),n.scaleY=xe(m),n.rotation=xe(g)+a,n.rotationX=xe(p)+a,n.rotationY=xe(f)+a,n.skewX=B+a,n.skewY=_+a,n.transformPerspective=E+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(i[nn]=mo(c)),n.xOffset=n.yOffset=0,n.force3D=en.force3D,n.renderTransform=n.svg?wp:Vh?jh:Bp,n.uncache=0,n},mo=function(t){return(t=t.split(" "))[0]+" "+t[1]},fA=function(t,e,n){var i=Fe(e);return xe(parseFloat(e)+parseFloat(gi(t,"x",n+"px",i)))+i},Bp=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,jh(t,e)},Xi="0deg",Er="0px",Ki=") ",jh=function(t,e){var n=e||this,i=n.xPercent,r=n.yPercent,o=n.x,a=n.y,A=n.z,c=n.rotation,l=n.rotationY,h=n.rotationX,u=n.skewX,d=n.skewY,m=n.scaleX,g=n.scaleY,p=n.transformPerspective,f=n.force3D,B=n.target,_=n.zOrigin,E="",b=f==="auto"&&t&&t!==1||f===!0;if(_&&(h!==Xi||l!==Xi)){var S=parseFloat(l)*Cs,I=Math.sin(S),D=Math.cos(S),x;S=parseFloat(h)*Cs,x=Math.cos(S),o=fA(B,o,I*x*-_),a=fA(B,a,-Math.sin(S)*-_),A=fA(B,A,D*x*-_+_)}p!==Er&&(E+="perspective("+p+Ki),(i||r)&&(E+="translate("+i+"%, "+r+"%) "),(b||o!==Er||a!==Er||A!==Er)&&(E+=A!==Er||b?"translate3d("+o+", "+a+", "+A+") ":"translate("+o+", "+a+Ki),c!==Xi&&(E+="rotate("+c+Ki),l!==Xi&&(E+="rotateY("+l+Ki),h!==Xi&&(E+="rotateX("+h+Ki),(u!==Xi||d!==Xi)&&(E+="skew("+u+", "+d+Ki),(m!==1||g!==1)&&(E+="scale("+m+", "+g+Ki),B.style[me]=E||"translate(0, 0)"},wp=function(t,e){var n=e||this,i=n.xPercent,r=n.yPercent,o=n.x,a=n.y,A=n.rotation,c=n.skewX,l=n.skewY,h=n.scaleX,u=n.scaleY,d=n.target,m=n.xOrigin,g=n.yOrigin,p=n.xOffset,f=n.yOffset,B=n.forceCSS,_=parseFloat(o),E=parseFloat(a),b,S,I,D,x;A=parseFloat(A),c=parseFloat(c),l=parseFloat(l),l&&(l=parseFloat(l),c+=l,A+=l),A||c?(A*=Cs,c*=Cs,b=Math.cos(A)*h,S=Math.sin(A)*h,I=Math.sin(A-c)*-u,D=Math.cos(A-c)*u,c&&(l*=Cs,x=Math.tan(c-l),x=Math.sqrt(1+x*x),I*=x,D*=x,l&&(x=Math.tan(l),x=Math.sqrt(1+x*x),b*=x,S*=x)),b=xe(b),S=xe(S),I=xe(I),D=xe(D)):(b=h,D=u,S=I=0),(_&&!~(o+"").indexOf("px")||E&&!~(a+"").indexOf("px"))&&(_=gi(d,"x",o,"px"),E=gi(d,"y",a,"px")),(m||g||p||f)&&(_=xe(_+m-(m*b+g*I)+p),E=xe(E+g-(m*S+g*D)+f)),(i||r)&&(x=d.getBBox(),_=xe(_+i/100*x.width),E=xe(E+r/100*x.height)),x="matrix("+b+","+S+","+I+","+D+","+_+","+E+")",d.setAttribute("transform",x),B&&(d.style[me]=x)},vp=function(t,e,n,i,r){var o=360,a=ve(r),A=parseFloat(r)*(a&&~r.indexOf("rad")?ji:1),c=A-i,l=i+c+"deg",h,u;return a&&(h=r.split("_")[1],h==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),h==="cw"&&c<0?c=(c+o*Fh)%o-~~(c/o)*o:h==="ccw"&&c>0&&(c=(c-o*Fh)%o-~~(c/o)*o)),t._pt=u=new Je(t._pt,e,n,i,c,Ap),u.e=l,u.u="deg",t._props.push(n),u},Oh=function(t,e){for(var n in e)t[n]=e[n];return t},Cp=function(t,e,n){var i=Oh({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,A,c,l,h,u,d,m;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[me]=e,a=xr(n,1),qi(n,me),n.setAttribute("transform",c)):(c=getComputedStyle(n)[me],o[me]=e,a=xr(n,1),o[me]=c);for(A in Vn)c=i[A],l=a[A],c!==l&&r.indexOf(A)<0&&(d=Fe(c),m=Fe(l),h=d!==m?gi(n,A,c,m):parseFloat(c),u=parseFloat(l),t._pt=new Je(t._pt,a,A,h,u-h,dA),t._pt.u=m||0,t._props.push(A));Oh(a,i)};We("padding,margin,Width,Radius",function(s,t){var e="Top",n="Right",i="Bottom",r="Left",o=(t<3?[e,n,i,r]:[e+r,e+n,i+n,i+r]).map(function(a){return t<2?s+a:"border"+a+s});go[t>1?"border"+s:s]=function(a,A,c,l,h){var u,d;if(arguments.length<4)return u=o.map(function(m){return Hn(a,m,c)}),d=u.join(" "),d.split(u[0]).length===5?u[0]:d;u=(l+"").split(" "),d={},o.forEach(function(m,g){return d[m]=u[g]=u[g]||u[(g-1)/2|0]}),a.init(A,d,h)}});var yA={name:"css",register:gA,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,i,r){var o=this._props,a=t.style,A=n.vars.startAt,c,l,h,u,d,m,g,p,f,B,_,E,b,S,I,D;EA||gA(),this.styles=this.styles||Hh(t),D=this.styles.props,this.tween=n;for(g in e)if(g!=="autoRound"&&(l=e[g],!(qe[g]&&oA(g,e,n,i,t,r)))){if(d=typeof l,m=go[g],d==="function"&&(l=l.call(n,i,t,r),d=typeof l),d==="string"&&~l.indexOf("random(")&&(l=Bs(l)),m)m(this,t,g,l,n)&&(I=1);else if(g.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(g)+"").trim(),l+="",zn.lastIndex=0,zn.test(c)||(p=Fe(c),f=Fe(l)),f?p!==f&&(c=gi(t,g,c,f)+f):p&&(l+=p),this.add(a,"setProperty",c,l,i,r,0,0,g),o.push(g),D.push(g,0,a[g]);else if(d!=="undefined"){if(A&&g in A?(c=typeof A[g]=="function"?A[g].call(n,i,t,r):A[g],ve(c)&&~c.indexOf("random(")&&(c=Bs(c)),Fe(c+"")||c==="auto"||(c+=en.units[g]||Fe(Hn(t,g))||""),(c+"").charAt(1)==="="&&(c=Hn(t,g))):c=Hn(t,g),u=parseFloat(c),B=d==="string"&&l.charAt(1)==="="&&l.substr(0,2),B&&(l=l.substr(2)),h=parseFloat(l),g in Qn&&(g==="autoAlpha"&&(u===1&&Hn(t,"visibility")==="hidden"&&h&&(u=0),D.push("visibility",0,a.visibility),pi(this,a,"visibility",u?"inherit":"hidden",h?"inherit":"hidden",!h)),g!=="scale"&&g!=="transform"&&(g=Qn[g],~g.indexOf(",")&&(g=g.split(",")[0]))),_=g in Vn,_){if(this.styles.save(g),E||(b=t._gsap,b.renderTransform&&!e.parseTransform||xr(t,e.parseTransform),S=e.smoothOrigin!==!1&&b.smooth,E=this._pt=new Je(this._pt,a,me,0,1,b.renderTransform,b,0,-1),E.dep=1),g==="scale")this._pt=new Je(this._pt,b,"scaleY",b.scaleY,(B?Wi(b.scaleY,B+h):h)-b.scaleY||0,dA),this._pt.u=0,o.push("scaleY",g),g+="X";else if(g==="transformOrigin"){D.push(nn,0,a[nn]),l=Mp(l),b.svg?mA(t,l,0,S,0,this):(f=parseFloat(l.split(" ")[2])||0,f!==b.zOrigin&&pi(this,b,"zOrigin",b.zOrigin,f),pi(this,a,g,mo(c),mo(l)));continue}else if(g==="svgOrigin"){mA(t,l,1,S,0,this);continue}else if(g in Xh){vp(this,b,g,u,B?Wi(u,B+l):l);continue}else if(g==="smoothOrigin"){pi(this,b,"smooth",b.smooth,l);continue}else if(g==="force3D"){b[g]=l;continue}else if(g==="transform"){Cp(this,l,t);continue}}else g in a||(g=Ss(g)||g);if(_||(h||h===0)&&(u||u===0)&&!ap.test(l)&&g in a)p=(c+"").substr((u+"").length),h||(h=0),f=Fe(l)||(g in en.units?en.units[g]:p),p!==f&&(u=gi(t,g,c,f)),this._pt=new Je(this._pt,_?b:a,g,u,(B?Wi(u,B+h):h)-u,!_&&(f==="px"||g==="zIndex")&&e.autoRound!==!1?lp:dA),this._pt.u=f||0,p!==f&&f!=="%"&&(this._pt.b=c,this._pt.r=cp);else if(g in a)xp.call(this,t,g,c,B?B+l:l);else if(g in t)this.add(t,g,c||t[g],B?B+l:l,i,r);else if(g!=="parseTransform"){lo(g,l);continue}_||(g in a?D.push(g,0,a[g]):D.push(g,1,c||t[g])),o.push(g)}}I&&hA(this)},render:function(t,e){if(e.tween._time||!_A())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:Hn,aliases:Qn,getSetter:function(t,e,n){var i=Qn[e];return i&&i.indexOf(",")<0&&(e=i),e in Vn&&e!==nn&&(t._gsap.x||Hn(t,"x"))?n&&Qh===n?e==="scale"?dp:fp:(Qh=n||{})&&(e==="scale"?pp:gp):t.style&&!co(t.style[e])?hp:~e.indexOf("-")?up:po(t,e)},core:{_removeProperty:qi,_getMatrix:MA}};Le.utils.checkPrefix=Ss;Le.core.getStyleSaver=Hh;(function(s,t,e,n){var i=We(s+","+t+","+e,function(r){Vn[r]=1});We(t,function(r){en.units[r]="deg",Xh[r]=1}),Qn[i[13]]=s+","+t,We(n,function(r){var o=r.split(":");Qn[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");We("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){en.units[s]="px"});Le.registerPlugin(yA);var BA=Le.registerPlugin(yA)||Le,bM=BA.core.Tween;var Tl="170";var Sp=0,Zh=1,Ip=2;var uf=1,Tp=2,qn=3,Ii=0,ze=1,ti=2,wi=0,vi=1,Zo=2,qh=3,$h=4,bp=5,os=100,Rp=101,Dp=102,Qp=103,Fp=104,Up=200,Pp=201,Np=202,Lp=203,ic=204,sc=205,Gp=206,Op=207,kp=208,zp=209,Yp=210,Hp=211,Vp=212,Wp=213,Jp=214,rc=0,oc=1,ac=2,Ks=3,Ac=4,cc=5,lc=6,hc=7,ff=0,Xp=1,Kp=2,Ci=0,jp=1,Zp=2,qp=3,bl=4,$p=5,tg=6,eg=7;var df=300,js=301,Zs=302,uc=303,fc=304,va=306,dc=1e3,cs=1001,pc=1002,hn=1003,ng=1004;var Eo=1005;var Pn=1006,wA=1007;var ls=1008;var si=1009,pf=1010,gf=1011,Ur=1012,Rl=1013,hs=1014,Nn=1015,Zr=1016,Dl=1017,Ql=1018,qs=1020,mf=35902,Ef=1021,_f=1022,Sn=1023,xf=1024,Mf=1025,Ws=1026,$s=1027,Fl=1028,Ul=1029,yf=1030,Pl=1031;var Nl=1033,Wo=33776,Jo=33777,Xo=33778,Ko=33779,gc=35840,mc=35841,Ec=35842,_c=35843,xc=36196,Mc=37492,yc=37496,Bc=37808,wc=37809,vc=37810,Cc=37811,Sc=37812,Ic=37813,Tc=37814,bc=37815,Rc=37816,Dc=37817,Qc=37818,Fc=37819,Uc=37820,Pc=37821,jo=36492,Nc=36494,Lc=36495,Bf=36283,Gc=36284,Oc=36285,kc=36286;var qo=2300,zc=2301,vA=2302,tu=2400,eu=2401,nu=2402;var ig=3200,sg=3201;var wf=0,rg=1,Bi="",sn="srgb",sr="srgb-linear",Ca="linear",oe="srgb";var Is=7680;var iu=519,og=512,ag=513,Ag=514,vf=515,cg=516,lg=517,hg=518,ug=519,su=35044,Cf=35048;var ru="300 es",ei=2e3,$o=2001,Ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ou=1234567,br=Math.PI/180,Pr=180/Math.PI;function ps(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ge[s&255]+Ge[s>>8&255]+Ge[s>>16&255]+Ge[s>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[n&255]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]).toLowerCase()}function Re(s,t,e){return Math.max(t,Math.min(e,s))}function Ll(s,t){return(s%t+t)%t}function fg(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function dg(s,t,e){return s!==t?(e-s)/(t-s):0}function Rr(s,t,e){return(1-e)*s+e*t}function pg(s,t,e,n){return Rr(s,t,1-Math.exp(-e*n))}function gg(s,t=1){return t-Math.abs(Ll(s,t*2)-t)}function mg(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Eg(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function _g(s,t){return s+Math.floor(Math.random()*(t-s+1))}function xg(s,t){return s+Math.random()*(t-s)}function Mg(s){return s*(.5-Math.random())}function yg(s){s!==void 0&&(ou=s);let t=ou+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Bg(s){return s*br}function wg(s){return s*Pr}function vg(s){return(s&s-1)===0&&s!==0}function Cg(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Sg(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Ig(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),A=o(e/2),c=r((t+n)/2),l=o((t+n)/2),h=r((t-n)/2),u=o((t-n)/2),d=r((n-t)/2),m=o((n-t)/2);switch(i){case"XYX":s.set(a*l,A*h,A*u,a*c);break;case"YZY":s.set(A*u,a*l,A*h,a*c);break;case"ZXZ":s.set(A*h,A*u,a*l,a*c);break;case"XZX":s.set(a*l,A*m,A*d,a*c);break;case"YXY":s.set(A*d,a*l,A*m,a*c);break;case"ZYZ":s.set(A*m,A*d,a*l,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ys(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Xe(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var yn={DEG2RAD:br,RAD2DEG:Pr,generateUUID:ps,clamp:Re,euclideanModulo:Ll,mapLinear:fg,inverseLerp:dg,lerp:Rr,damp:pg,pingpong:gg,smoothstep:mg,smootherstep:Eg,randInt:_g,randFloat:xg,randFloatSpread:Mg,seededRandom:yg,degToRad:Bg,radToDeg:wg,isPowerOfTwo:vg,ceilPowerOfTwo:Cg,floorPowerOfTwo:Sg,setQuaternionFromProperEuler:Ig,normalize:Xe,denormalize:Ys},ut=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yt=class s{constructor(t,e,n,i,r,o,a,A,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,A,c)}set(t,e,n,i,r,o,a,A,c){let l=this.elements;return l[0]=t,l[1]=i,l[2]=a,l[3]=e,l[4]=r,l[5]=A,l[6]=n,l[7]=o,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],A=n[6],c=n[1],l=n[4],h=n[7],u=n[2],d=n[5],m=n[8],g=i[0],p=i[3],f=i[6],B=i[1],_=i[4],E=i[7],b=i[2],S=i[5],I=i[8];return r[0]=o*g+a*B+A*b,r[3]=o*p+a*_+A*S,r[6]=o*f+a*E+A*I,r[1]=c*g+l*B+h*b,r[4]=c*p+l*_+h*S,r[7]=c*f+l*E+h*I,r[2]=u*g+d*B+m*b,r[5]=u*p+d*_+m*S,r[8]=u*f+d*E+m*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],A=t[6],c=t[7],l=t[8];return e*o*l-e*a*c-n*r*l+n*a*A+i*r*c-i*o*A}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],A=t[6],c=t[7],l=t[8],h=l*o-a*c,u=a*A-l*r,d=c*r-o*A,m=e*h+n*u+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return t[0]=h*g,t[1]=(i*c-l*n)*g,t[2]=(a*n-i*o)*g,t[3]=u*g,t[4]=(l*e-i*A)*g,t[5]=(i*r-a*e)*g,t[6]=d*g,t[7]=(n*A-c*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let A=Math.cos(r),c=Math.sin(r);return this.set(n*A,n*c,-n*(A*o+c*a)+o+t,-i*c,i*A,-i*(-c*o+A*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(CA.makeScale(t,e)),this}rotate(t){return this.premultiply(CA.makeRotation(-t)),this}translate(t,e){return this.premultiply(CA.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},CA=new Yt;function Sf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function ta(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Tg(){let s=ta("canvas");return s.style.display="block",s}var au={};function Ir(s){s in au||(au[s]=!0,console.warn(s))}function bg(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Rg(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Dg(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ee={enabled:!0,workingColorSpace:sr,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===oe&&(s.r=ii(s.r),s.g=ii(s.g),s.b=ii(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===oe&&(s.r=Js(s.r),s.g=Js(s.g),s.b=Js(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bi?Ca:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function ii(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Js(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Au=[.64,.33,.3,.6,.15,.06],cu=[.2126,.7152,.0722],lu=[.3127,.329],hu=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uu=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ee.define({[sr]:{primaries:Au,whitePoint:lu,transfer:Ca,toXYZ:hu,fromXYZ:uu,luminanceCoefficients:cu,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:Au,whitePoint:lu,transfer:oe,toXYZ:hu,fromXYZ:uu,luminanceCoefficients:cu,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}});var Ts,Yc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ts===void 0&&(Ts=ta("canvas")),Ts.width=t.width,Ts.height=t.height;let n=Ts.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ts}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ta("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ii(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ii(e[n]/255)*255):e[n]=ii(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Qg=0,ea=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qg++}),this.uuid=ps(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(SA(i[o].image)):r.push(SA(i[o]))}else r=SA(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function SA(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Yc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Fg=0,un=class s extends Ti{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=cs,i=cs,r=Pn,o=ls,a=Sn,A=si,c=s.DEFAULT_ANISOTROPY,l=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=ps(),this.name="",this.source=new ea(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=A,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==df)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case dc:t.x=t.x-Math.floor(t.x);break;case cs:t.x=t.x<0?0:1;break;case pc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case dc:t.y=t.y-Math.floor(t.y);break;case cs:t.y=t.y<0?0:1;break;case pc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=df;un.DEFAULT_ANISOTROPY=1;var ae=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,A=t.elements,c=A[0],l=A[4],h=A[8],u=A[1],d=A[5],m=A[9],g=A[2],p=A[6],f=A[10];if(Math.abs(l-u)<.01&&Math.abs(h-g)<.01&&Math.abs(m-p)<.01){if(Math.abs(l+u)<.1&&Math.abs(h+g)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,E=(d+1)/2,b=(f+1)/2,S=(l+u)/4,I=(h+g)/4,D=(m+p)/4;return _>E&&_>b?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=S/n,r=I/n):E>b?E<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(E),n=S/i,r=D/i):b<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),n=I/r,i=D/r),this.set(n,i,r,e),this}let B=Math.sqrt((p-m)*(p-m)+(h-g)*(h-g)+(u-l)*(u-l));return Math.abs(B)<.001&&(B=1),this.x=(p-m)/B,this.y=(h-g)/B,this.z=(u-l)/B,this.w=Math.acos((c+d+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Hc=class extends Ti{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new un(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ea(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ri=class extends Hc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},na=class extends un{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=hn,this.minFilter=hn,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vc=class extends un{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=hn,this.minFilter=hn,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bi=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let A=n[i+0],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o+0],d=r[o+1],m=r[o+2],g=r[o+3];if(a===0){t[e+0]=A,t[e+1]=c,t[e+2]=l,t[e+3]=h;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=m,t[e+3]=g;return}if(h!==g||A!==u||c!==d||l!==m){let p=1-a,f=A*u+c*d+l*m+h*g,B=f>=0?1:-1,_=1-f*f;if(_>Number.EPSILON){let b=Math.sqrt(_),S=Math.atan2(b,f*B);p=Math.sin(p*S)/b,a=Math.sin(a*S)/b}let E=a*B;if(A=A*p+u*E,c=c*p+d*E,l=l*p+m*E,h=h*p+g*E,p===1-a){let b=1/Math.sqrt(A*A+c*c+l*l+h*h);A*=b,c*=b,l*=b,h*=b}}t[e]=A,t[e+1]=c,t[e+2]=l,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],A=n[i+1],c=n[i+2],l=n[i+3],h=r[o],u=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+l*h+A*d-c*u,t[e+1]=A*m+l*u+c*h-a*d,t[e+2]=c*m+l*d+a*u-A*h,t[e+3]=l*m-a*h-A*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,A=Math.sin,c=a(n/2),l=a(i/2),h=a(r/2),u=A(n/2),d=A(i/2),m=A(r/2);switch(o){case"XYZ":this._x=u*l*h+c*d*m,this._y=c*d*h-u*l*m,this._z=c*l*m+u*d*h,this._w=c*l*h-u*d*m;break;case"YXZ":this._x=u*l*h+c*d*m,this._y=c*d*h-u*l*m,this._z=c*l*m-u*d*h,this._w=c*l*h+u*d*m;break;case"ZXY":this._x=u*l*h-c*d*m,this._y=c*d*h+u*l*m,this._z=c*l*m+u*d*h,this._w=c*l*h-u*d*m;break;case"ZYX":this._x=u*l*h-c*d*m,this._y=c*d*h+u*l*m,this._z=c*l*m-u*d*h,this._w=c*l*h+u*d*m;break;case"YZX":this._x=u*l*h+c*d*m,this._y=c*d*h+u*l*m,this._z=c*l*m-u*d*h,this._w=c*l*h-u*d*m;break;case"XZY":this._x=u*l*h-c*d*m,this._y=c*d*h-u*l*m,this._z=c*l*m+u*d*h,this._w=c*l*h+u*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],A=e[9],c=e[2],l=e[6],h=e[10],u=n+a+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(l-A)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(l-A)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(A+l)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(A+l)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,A=e._y,c=e._z,l=e._w;return this._x=n*l+o*a+i*c-r*A,this._y=i*l+o*A+r*a-n*c,this._z=r*l+o*c+n*A-i*a,this._w=o*l-n*a-i*A-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let A=1-a*a;if(A<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(A),l=Math.atan2(c,a),h=Math.sin((1-e)*l)/c,u=Math.sin(e*l)/c;return this._w=o*h+this._w*u,this._x=n*h+this._x*u,this._y=i*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,A=t.w,c=2*(o*i-a*n),l=2*(a*e-r*i),h=2*(r*n-o*e);return this.x=e+A*c+o*h-a*l,this.y=n+A*l+a*c-r*h,this.z=i+A*h+r*l-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,A=e.z;return this.x=i*A-r*a,this.y=r*o-n*A,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return IA.copy(this).projectOnVector(t),this.sub(IA)}reflect(t){return this.sub(IA.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},IA=new k,fu=new bi,oi=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,wn):wn.fromBufferAttribute(r,o),wn.applyMatrix4(t.matrixWorld),this.expandByPoint(wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_o.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_o.copy(n.boundingBox)),_o.applyMatrix4(t.matrixWorld),this.union(_o)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,wn),wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Mr),xo.subVectors(this.max,Mr),bs.subVectors(t.a,Mr),Rs.subVectors(t.b,Mr),Ds.subVectors(t.c,Mr),mi.subVectors(Rs,bs),Ei.subVectors(Ds,Rs),$i.subVectors(bs,Ds);let e=[0,-mi.z,mi.y,0,-Ei.z,Ei.y,0,-$i.z,$i.y,mi.z,0,-mi.x,Ei.z,0,-Ei.x,$i.z,0,-$i.x,-mi.y,mi.x,0,-Ei.y,Ei.x,0,-$i.y,$i.x,0];return!TA(e,bs,Rs,Ds,xo)||(e=[1,0,0,0,1,0,0,0,1],!TA(e,bs,Rs,Ds,xo))?!1:(Mo.crossVectors(mi,Ei),e=[Mo.x,Mo.y,Mo.z],TA(e,bs,Rs,Ds,xo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Wn=[new k,new k,new k,new k,new k,new k,new k,new k],wn=new k,_o=new oi,bs=new k,Rs=new k,Ds=new k,mi=new k,Ei=new k,$i=new k,Mr=new k,xo=new k,Mo=new k,ts=new k;function TA(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ts.fromArray(s,r);let a=i.x*Math.abs(ts.x)+i.y*Math.abs(ts.y)+i.z*Math.abs(ts.z),A=t.dot(ts),c=e.dot(ts),l=n.dot(ts);if(Math.max(-Math.max(A,c,l),Math.min(A,c,l))>a)return!1}return!0}var Ug=new oi,yr=new k,bA=new k,Ri=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ug.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yr.subVectors(t,this.center);let e=yr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(yr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bA.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yr.copy(t.center).add(bA)),this.expandByPoint(yr.copy(t.center).sub(bA))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Jn=new k,RA=new k,yo=new k,_i=new k,DA=new k,Bo=new k,QA=new k,ia=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Jn.copy(this.origin).addScaledVector(this.direction,e),Jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){RA.copy(t).add(e).multiplyScalar(.5),yo.copy(e).sub(t).normalize(),_i.copy(this.origin).sub(RA);let r=t.distanceTo(e)*.5,o=-this.direction.dot(yo),a=_i.dot(this.direction),A=-_i.dot(yo),c=_i.lengthSq(),l=Math.abs(1-o*o),h,u,d,m;if(l>0)if(h=o*A-a,u=o*a-A,m=r*l,h>=0)if(u>=-m)if(u<=m){let g=1/l;h*=g,u*=g,d=h*(h+o*u+2*a)+u*(o*h+u+2*A)+c}else u=r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*A)+c;else u=-r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*A)+c;else u<=-m?(h=Math.max(0,-(-o*r+a)),u=h>0?-r:Math.min(Math.max(-r,-A),r),d=-h*h+u*(u+2*A)+c):u<=m?(h=0,u=Math.min(Math.max(-r,-A),r),d=u*(u+2*A)+c):(h=Math.max(0,-(o*r+a)),u=h>0?r:Math.min(Math.max(-r,-A),r),d=-h*h+u*(u+2*A)+c);else u=o>0?-r:r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*A)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(RA).addScaledVector(yo,u),d}intersectSphere(t,e){Jn.subVectors(t.center,this.origin);let n=Jn.dot(this.direction),i=Jn.dot(Jn)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,A=n+o;return A<0?null:a<0?this.at(A,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,A,c=1/this.direction.x,l=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),l>=0?(r=(t.min.y-u.y)*l,o=(t.max.y-u.y)*l):(r=(t.max.y-u.y)*l,o=(t.min.y-u.y)*l),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(t.min.z-u.z)*h,A=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,A=(t.min.z-u.z)*h),n>A||a>i)||((a>n||n!==n)&&(n=a),(A<i||i!==i)&&(i=A),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Jn)!==null}intersectTriangle(t,e,n,i,r){DA.subVectors(e,t),Bo.subVectors(n,t),QA.crossVectors(DA,Bo);let o=this.direction.dot(QA),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;_i.subVectors(this.origin,t);let A=a*this.direction.dot(Bo.crossVectors(_i,Bo));if(A<0)return null;let c=a*this.direction.dot(DA.cross(_i));if(c<0||A+c>o)return null;let l=-a*_i.dot(QA);return l<0?null:this.at(l/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ce=class s{constructor(t,e,n,i,r,o,a,A,c,l,h,u,d,m,g,p){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,A,c,l,h,u,d,m,g,p)}set(t,e,n,i,r,o,a,A,c,l,h,u,d,m,g,p){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=i,f[1]=r,f[5]=o,f[9]=a,f[13]=A,f[2]=c,f[6]=l,f[10]=h,f[14]=u,f[3]=d,f[7]=m,f[11]=g,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Qs.setFromMatrixColumn(t,0).length(),r=1/Qs.setFromMatrixColumn(t,1).length(),o=1/Qs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),A=Math.cos(i),c=Math.sin(i),l=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let u=o*l,d=o*h,m=a*l,g=a*h;e[0]=A*l,e[4]=-A*h,e[8]=c,e[1]=d+m*c,e[5]=u-g*c,e[9]=-a*A,e[2]=g-u*c,e[6]=m+d*c,e[10]=o*A}else if(t.order==="YXZ"){let u=A*l,d=A*h,m=c*l,g=c*h;e[0]=u+g*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*h,e[5]=o*l,e[9]=-a,e[2]=d*a-m,e[6]=g+u*a,e[10]=o*A}else if(t.order==="ZXY"){let u=A*l,d=A*h,m=c*l,g=c*h;e[0]=u-g*a,e[4]=-o*h,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*l,e[9]=g-u*a,e[2]=-o*c,e[6]=a,e[10]=o*A}else if(t.order==="ZYX"){let u=o*l,d=o*h,m=a*l,g=a*h;e[0]=A*l,e[4]=m*c-d,e[8]=u*c+g,e[1]=A*h,e[5]=g*c+u,e[9]=d*c-m,e[2]=-c,e[6]=a*A,e[10]=o*A}else if(t.order==="YZX"){let u=o*A,d=o*c,m=a*A,g=a*c;e[0]=A*l,e[4]=g-u*h,e[8]=m*h+d,e[1]=h,e[5]=o*l,e[9]=-a*l,e[2]=-c*l,e[6]=d*h+m,e[10]=u-g*h}else if(t.order==="XZY"){let u=o*A,d=o*c,m=a*A,g=a*c;e[0]=A*l,e[4]=-h,e[8]=c*l,e[1]=u*h+g,e[5]=o*l,e[9]=d*h-m,e[2]=m*h-d,e[6]=a*l,e[10]=g*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Pg,t,Ng)}lookAt(t,e,n){let i=this.elements;return cn.subVectors(t,e),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),xi.crossVectors(n,cn),xi.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),xi.crossVectors(n,cn)),xi.normalize(),wo.crossVectors(cn,xi),i[0]=xi.x,i[4]=wo.x,i[8]=cn.x,i[1]=xi.y,i[5]=wo.y,i[9]=cn.y,i[2]=xi.z,i[6]=wo.z,i[10]=cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],A=n[8],c=n[12],l=n[1],h=n[5],u=n[9],d=n[13],m=n[2],g=n[6],p=n[10],f=n[14],B=n[3],_=n[7],E=n[11],b=n[15],S=i[0],I=i[4],D=i[8],x=i[12],M=i[1],P=i[5],z=i[9],H=i[13],X=i[2],it=i[6],W=i[10],tt=i[14],L=i[3],gt=i[7],dt=i[11],_t=i[15];return r[0]=o*S+a*M+A*X+c*L,r[4]=o*I+a*P+A*it+c*gt,r[8]=o*D+a*z+A*W+c*dt,r[12]=o*x+a*H+A*tt+c*_t,r[1]=l*S+h*M+u*X+d*L,r[5]=l*I+h*P+u*it+d*gt,r[9]=l*D+h*z+u*W+d*dt,r[13]=l*x+h*H+u*tt+d*_t,r[2]=m*S+g*M+p*X+f*L,r[6]=m*I+g*P+p*it+f*gt,r[10]=m*D+g*z+p*W+f*dt,r[14]=m*x+g*H+p*tt+f*_t,r[3]=B*S+_*M+E*X+b*L,r[7]=B*I+_*P+E*it+b*gt,r[11]=B*D+_*z+E*W+b*dt,r[15]=B*x+_*H+E*tt+b*_t,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],A=t[9],c=t[13],l=t[2],h=t[6],u=t[10],d=t[14],m=t[3],g=t[7],p=t[11],f=t[15];return m*(+r*A*h-i*c*h-r*a*u+n*c*u+i*a*d-n*A*d)+g*(+e*A*d-e*c*u+r*o*u-i*o*d+i*c*l-r*A*l)+p*(+e*c*h-e*a*d-r*o*h+n*o*d+r*a*l-n*c*l)+f*(-i*a*l-e*A*h+e*a*u+i*o*h-n*o*u+n*A*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],A=t[6],c=t[7],l=t[8],h=t[9],u=t[10],d=t[11],m=t[12],g=t[13],p=t[14],f=t[15],B=h*p*c-g*u*c+g*A*d-a*p*d-h*A*f+a*u*f,_=m*u*c-l*p*c-m*A*d+o*p*d+l*A*f-o*u*f,E=l*g*c-m*h*c+m*a*d-o*g*d-l*a*f+o*h*f,b=m*h*A-l*g*A-m*a*u+o*g*u+l*a*p-o*h*p,S=e*B+n*_+i*E+r*b;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/S;return t[0]=B*I,t[1]=(g*u*r-h*p*r-g*i*d+n*p*d+h*i*f-n*u*f)*I,t[2]=(a*p*r-g*A*r+g*i*c-n*p*c-a*i*f+n*A*f)*I,t[3]=(h*A*r-a*u*r-h*i*c+n*u*c+a*i*d-n*A*d)*I,t[4]=_*I,t[5]=(l*p*r-m*u*r+m*i*d-e*p*d-l*i*f+e*u*f)*I,t[6]=(m*A*r-o*p*r-m*i*c+e*p*c+o*i*f-e*A*f)*I,t[7]=(o*u*r-l*A*r+l*i*c-e*u*c-o*i*d+e*A*d)*I,t[8]=E*I,t[9]=(m*h*r-l*g*r-m*n*d+e*g*d+l*n*f-e*h*f)*I,t[10]=(o*g*r-m*a*r+m*n*c-e*g*c-o*n*f+e*a*f)*I,t[11]=(l*a*r-o*h*r-l*n*c+e*h*c+o*n*d-e*a*d)*I,t[12]=b*I,t[13]=(l*g*i-m*h*i+m*n*u-e*g*u-l*n*p+e*h*p)*I,t[14]=(m*a*i-o*g*i-m*n*A+e*g*A+o*n*p-e*a*p)*I,t[15]=(o*h*i-l*a*i+l*n*A-e*h*A-o*n*u+e*a*u)*I,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,A=t.z,c=r*o,l=r*a;return this.set(c*o+n,c*a-i*A,c*A+i*a,0,c*a+i*A,l*a+n,l*A-i*o,0,c*A-i*a,l*A+i*o,r*A*A+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,A=e._w,c=r+r,l=o+o,h=a+a,u=r*c,d=r*l,m=r*h,g=o*l,p=o*h,f=a*h,B=A*c,_=A*l,E=A*h,b=n.x,S=n.y,I=n.z;return i[0]=(1-(g+f))*b,i[1]=(d+E)*b,i[2]=(m-_)*b,i[3]=0,i[4]=(d-E)*S,i[5]=(1-(u+f))*S,i[6]=(p+B)*S,i[7]=0,i[8]=(m+_)*I,i[9]=(p-B)*I,i[10]=(1-(u+g))*I,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=Qs.set(i[0],i[1],i[2]).length(),o=Qs.set(i[4],i[5],i[6]).length(),a=Qs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],vn.copy(this);let c=1/r,l=1/o,h=1/a;return vn.elements[0]*=c,vn.elements[1]*=c,vn.elements[2]*=c,vn.elements[4]*=l,vn.elements[5]*=l,vn.elements[6]*=l,vn.elements[8]*=h,vn.elements[9]*=h,vn.elements[10]*=h,e.setFromRotationMatrix(vn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=ei){let A=this.elements,c=2*r/(e-t),l=2*r/(n-i),h=(e+t)/(e-t),u=(n+i)/(n-i),d,m;if(a===ei)d=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===$o)d=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return A[0]=c,A[4]=0,A[8]=h,A[12]=0,A[1]=0,A[5]=l,A[9]=u,A[13]=0,A[2]=0,A[6]=0,A[10]=d,A[14]=m,A[3]=0,A[7]=0,A[11]=-1,A[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=ei){let A=this.elements,c=1/(e-t),l=1/(n-i),h=1/(o-r),u=(e+t)*c,d=(n+i)*l,m,g;if(a===ei)m=(o+r)*h,g=-2*h;else if(a===$o)m=r*h,g=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return A[0]=2*c,A[4]=0,A[8]=0,A[12]=-u,A[1]=0,A[5]=2*l,A[9]=0,A[13]=-d,A[2]=0,A[6]=0,A[10]=g,A[14]=-m,A[3]=0,A[7]=0,A[11]=0,A[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Qs=new k,vn=new ce,Pg=new k(0,0,0),Ng=new k(1,1,1),xi=new k,wo=new k,cn=new k,du=new ce,pu=new bi,Gn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],A=i[1],c=i[5],l=i[9],h=i[2],u=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(A,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(A,r));break;case"ZYX":this._y=Math.asin(-Re(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(A,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Re(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return du.makeRotationFromQuaternion(t),this.setFromRotationMatrix(du,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pu.setFromEuler(this),this.setFromQuaternion(pu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var sa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Lg=0,gu=new k,Fs=new bi,Xn=new ce,vo=new k,Br=new k,Gg=new k,Og=new bi,mu=new k(1,0,0),Eu=new k(0,1,0),_u=new k(0,0,1),xu={type:"added"},kg={type:"removed"},Us={type:"childadded",child:null},FA={type:"childremoved",child:null},Ue=class s extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new k,e=new Gn,n=new bi,i=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ce},normalMatrix:{value:new Yt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fs.setFromAxisAngle(t,e),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(t,e){return Fs.setFromAxisAngle(t,e),this.quaternion.premultiply(Fs),this}rotateX(t){return this.rotateOnAxis(mu,t)}rotateY(t){return this.rotateOnAxis(Eu,t)}rotateZ(t){return this.rotateOnAxis(_u,t)}translateOnAxis(t,e){return gu.copy(t).applyQuaternion(this.quaternion),this.position.add(gu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(mu,t)}translateY(t){return this.translateOnAxis(Eu,t)}translateZ(t){return this.translateOnAxis(_u,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?vo.copy(t):vo.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(Br,vo,this.up):Xn.lookAt(vo,Br,this.up),this.quaternion.setFromRotationMatrix(Xn),i&&(Xn.extractRotation(i.matrixWorld),Fs.setFromRotationMatrix(Xn),this.quaternion.premultiply(Fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xu),Us.child=t,this.dispatchEvent(Us),Us.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(kg),FA.child=t,this.dispatchEvent(FA),FA.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xu),Us.child=t,this.dispatchEvent(Us),Us.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,t,Gg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,Og,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,A){return a[A.uuid]===void 0&&(a[A.uuid]=A.toJSON(t)),A.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let A=a.shapes;if(Array.isArray(A))for(let c=0,l=A.length;c<l;c++){let h=A[c];r(t.shapes,h)}else r(t.shapes,A)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let A=0,c=this.material.length;A<c;A++)a.push(r(t.materials,this.material[A]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let A=this.animations[a];i.animations.push(r(t.animations,A))}}if(e){let a=o(t.geometries),A=o(t.materials),c=o(t.textures),l=o(t.images),h=o(t.shapes),u=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),A.length>0&&(n.materials=A),c.length>0&&(n.textures=c),l.length>0&&(n.images=l),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let A=[];for(let c in a){let l=a[c];delete l.metadata,A.push(l)}return A}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Ue.DEFAULT_UP=new k(0,1,0);Ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Cn=new k,Kn=new k,UA=new k,jn=new k,Ps=new k,Ns=new k,Mu=new k,PA=new k,NA=new k,LA=new k,GA=new ae,OA=new ae,kA=new ae,as=class s{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Cn.subVectors(t,e),i.cross(Cn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Cn.subVectors(i,e),Kn.subVectors(n,e),UA.subVectors(t,e);let o=Cn.dot(Cn),a=Cn.dot(Kn),A=Cn.dot(UA),c=Kn.dot(Kn),l=Kn.dot(UA),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let u=1/h,d=(c*A-a*l)*u,m=(o*l-a*A)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(t,e,n,i,r,o,a,A){return this.getBarycoord(t,e,n,i,jn)===null?(A.x=0,A.y=0,"z"in A&&(A.z=0),"w"in A&&(A.w=0),null):(A.setScalar(0),A.addScaledVector(r,jn.x),A.addScaledVector(o,jn.y),A.addScaledVector(a,jn.z),A)}static getInterpolatedAttribute(t,e,n,i,r,o){return GA.setScalar(0),OA.setScalar(0),kA.setScalar(0),GA.fromBufferAttribute(t,e),OA.fromBufferAttribute(t,n),kA.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(GA,r.x),o.addScaledVector(OA,r.y),o.addScaledVector(kA,r.z),o}static isFrontFacing(t,e,n,i){return Cn.subVectors(n,e),Kn.subVectors(t,e),Cn.cross(Kn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Cn.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),Cn.cross(Kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Ps.subVectors(i,n),Ns.subVectors(r,n),PA.subVectors(t,n);let A=Ps.dot(PA),c=Ns.dot(PA);if(A<=0&&c<=0)return e.copy(n);NA.subVectors(t,i);let l=Ps.dot(NA),h=Ns.dot(NA);if(l>=0&&h<=l)return e.copy(i);let u=A*h-l*c;if(u<=0&&A>=0&&l<=0)return o=A/(A-l),e.copy(n).addScaledVector(Ps,o);LA.subVectors(t,r);let d=Ps.dot(LA),m=Ns.dot(LA);if(m>=0&&d<=m)return e.copy(r);let g=d*c-A*m;if(g<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Ns,a);let p=l*m-d*h;if(p<=0&&h-l>=0&&d-m>=0)return Mu.subVectors(r,i),a=(h-l)/(h-l+(d-m)),e.copy(i).addScaledVector(Mu,a);let f=1/(p+g+u);return o=g*f,a=u*f,e.copy(n).addScaledVector(Ps,o).addScaledVector(Ns,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},If={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},Co={h:0,s:0,l:0};function zA(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Ot=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ee.workingColorSpace){if(t=Ll(t,1),e=Re(e,0,1),n=Re(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=zA(o,r,t+1/3),this.g=zA(o,r,t),this.b=zA(o,r,t-1/3)}return ee.toWorkingColorSpace(this,i),this}setStyle(t,e=sn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=sn){let n=If[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ii(t.r),this.g=ii(t.g),this.b=ii(t.b),this}copyLinearToSRGB(t){return this.r=Js(t.r),this.g=Js(t.g),this.b=Js(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=sn){return ee.fromWorkingColorSpace(Oe.copy(this),t),Math.round(Re(Oe.r*255,0,255))*65536+Math.round(Re(Oe.g*255,0,255))*256+Math.round(Re(Oe.b*255,0,255))}getHexString(t=sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.fromWorkingColorSpace(Oe.copy(this),e);let n=Oe.r,i=Oe.g,r=Oe.b,o=Math.max(n,i,r),a=Math.min(n,i,r),A,c,l=(a+o)/2;if(a===o)A=0,c=0;else{let h=o-a;switch(c=l<=.5?h/(o+a):h/(2-o-a),o){case n:A=(i-r)/h+(i<r?6:0);break;case i:A=(r-n)/h+2;break;case r:A=(n-i)/h+4;break}A/=6}return t.h=A,t.s=c,t.l=l,t}getRGB(t,e=ee.workingColorSpace){return ee.fromWorkingColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=sn){ee.fromWorkingColorSpace(Oe.copy(this),t);let e=Oe.r,n=Oe.g,i=Oe.b;return t!==sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Mi),this.setHSL(Mi.h+t,Mi.s+e,Mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Mi),t.getHSL(Co);let n=Rr(Mi.h,Co.h,e),i=Rr(Mi.s,Co.s,e),r=Rr(Mi.l,Co.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Oe=new Ot;Ot.NAMES=If;var zg=0,Di=class extends Ti{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=ps(),this.name="",this.blending=vi,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ic,this.blendDst=sc,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=iu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Is,this.stencilZFail=Is,this.stencilZPass=Is,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==vi&&(n.blending=this.blending),this.side!==Ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ic&&(n.blendSrc=this.blendSrc),this.blendDst!==sc&&(n.blendDst=this.blendDst),this.blendEquation!==os&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ks&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==iu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Is&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Is&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Is&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let A=r[a];delete A.metadata,o.push(A)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Qi=class extends Di{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=ff,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var we=new k,So=new ut,Me=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=su,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)So.fromBufferAttribute(this,e),So.applyMatrix3(t),this.setXY(e,So.x,So.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ys(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Xe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ys(e,this.array)),e}setX(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ys(e,this.array)),e}setY(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ys(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ys(e,this.array)),e}setW(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),n=Xe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),n=Xe(n,this.array),i=Xe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),n=Xe(n,this.array),i=Xe(i,this.array),r=Xe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==su&&(t.usage=this.usage),t}};var ra=class extends Me{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var oa=class extends Me{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Be=class extends Me{constructor(t,e,n){super(new Float32Array(t),e,n)}},Yg=0,_n=new ce,YA=new Ue,Ls=new k,ln=new oi,wr=new oi,be=new k,Ye=class s extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yg++}),this.uuid=ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Sf(t)?oa:ra)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return _n.makeRotationFromQuaternion(t),this.applyMatrix4(_n),this}rotateX(t){return _n.makeRotationX(t),this.applyMatrix4(_n),this}rotateY(t){return _n.makeRotationY(t),this.applyMatrix4(_n),this}rotateZ(t){return _n.makeRotationZ(t),this.applyMatrix4(_n),this}translate(t,e,n){return _n.makeTranslation(t,e,n),this.applyMatrix4(_n),this}scale(t,e,n){return _n.makeScale(t,e,n),this.applyMatrix4(_n),this}lookAt(t){return YA.lookAt(t),YA.updateMatrix(),this.applyMatrix4(YA.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ls).negate(),this.translate(Ls.x,Ls.y,Ls.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Be(n,3))}else{for(let n=0,i=e.count;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(be.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(be),be.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(be)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(ln.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];wr.setFromBufferAttribute(a),this.morphTargetsRelative?(be.addVectors(ln.min,wr.min),ln.expandByPoint(be),be.addVectors(ln.max,wr.max),ln.expandByPoint(be)):(ln.expandByPoint(wr.min),ln.expandByPoint(wr.max))}ln.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)be.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(be));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],A=this.morphTargetsRelative;for(let c=0,l=a.count;c<l;c++)be.fromBufferAttribute(a,c),A&&(Ls.fromBufferAttribute(t,c),be.add(Ls)),i=Math.max(i,n.distanceToSquared(be))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Me(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],A=[];for(let D=0;D<n.count;D++)a[D]=new k,A[D]=new k;let c=new k,l=new k,h=new k,u=new ut,d=new ut,m=new ut,g=new k,p=new k;function f(D,x,M){c.fromBufferAttribute(n,D),l.fromBufferAttribute(n,x),h.fromBufferAttribute(n,M),u.fromBufferAttribute(r,D),d.fromBufferAttribute(r,x),m.fromBufferAttribute(r,M),l.sub(c),h.sub(c),d.sub(u),m.sub(u);let P=1/(d.x*m.y-m.x*d.y);isFinite(P)&&(g.copy(l).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(P),p.copy(h).multiplyScalar(d.x).addScaledVector(l,-m.x).multiplyScalar(P),a[D].add(g),a[x].add(g),a[M].add(g),A[D].add(p),A[x].add(p),A[M].add(p))}let B=this.groups;B.length===0&&(B=[{start:0,count:t.count}]);for(let D=0,x=B.length;D<x;++D){let M=B[D],P=M.start,z=M.count;for(let H=P,X=P+z;H<X;H+=3)f(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let _=new k,E=new k,b=new k,S=new k;function I(D){b.fromBufferAttribute(i,D),S.copy(b);let x=a[D];_.copy(x),_.sub(b.multiplyScalar(b.dot(x))).normalize(),E.crossVectors(S,x);let P=E.dot(A[D])<0?-1:1;o.setXYZW(D,_.x,_.y,_.z,P)}for(let D=0,x=B.length;D<x;++D){let M=B[D],P=M.start,z=M.count;for(let H=P,X=P+z;H<X;H+=3)I(t.getX(H+0)),I(t.getX(H+1)),I(t.getX(H+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Me(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new k,r=new k,o=new k,a=new k,A=new k,c=new k,l=new k,h=new k;if(t)for(let u=0,d=t.count;u<d;u+=3){let m=t.getX(u+0),g=t.getX(u+1),p=t.getX(u+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,p),l.subVectors(o,r),h.subVectors(i,r),l.cross(h),a.fromBufferAttribute(n,m),A.fromBufferAttribute(n,g),c.fromBufferAttribute(n,p),a.add(l),A.add(l),c.add(l),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(g,A.x,A.y,A.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),l.subVectors(o,r),h.subVectors(i,r),l.cross(h),n.setXYZ(u+0,l.x,l.y,l.z),n.setXYZ(u+1,l.x,l.y,l.z),n.setXYZ(u+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)be.fromBufferAttribute(t,e),be.normalize(),t.setXYZ(e,be.x,be.y,be.z)}toNonIndexed(){function t(a,A){let c=a.array,l=a.itemSize,h=a.normalized,u=new c.constructor(A.length*l),d=0,m=0;for(let g=0,p=A.length;g<p;g++){a.isInterleavedBufferAttribute?d=A[g]*a.data.stride+a.offset:d=A[g]*l;for(let f=0;f<l;f++)u[m++]=c[d++]}return new Me(u,l,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let A=i[a],c=t(A,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let A=[],c=r[a];for(let l=0,h=c.length;l<h;l++){let u=c[l],d=t(u,n);A.push(d)}e.morphAttributes[a]=A}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,A=o.length;a<A;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let A=this.parameters;for(let c in A)A[c]!==void 0&&(t[c]=A[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let A in n){let c=n[A];t.data.attributes[A]=c.toJSON(t.data)}let i={},r=!1;for(let A in this.morphAttributes){let c=this.morphAttributes[A],l=[];for(let h=0,u=c.length;h<u;h++){let d=c[h];l.push(d.toJSON(t.data))}l.length>0&&(i[A]=l,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let l=i[c];this.setAttribute(c,l.clone(e))}let r=t.morphAttributes;for(let c in r){let l=[],h=r[c];for(let u=0,d=h.length;u<d;u++)l.push(h[u].clone(e));this.morphAttributes[c]=l}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,l=o.length;c<l;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let A=t.boundingSphere;return A!==null&&(this.boundingSphere=A.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},yu=new ce,es=new ia,Io=new Ri,Bu=new k,To=new k,bo=new k,Ro=new k,HA=new k,Do=new k,wu=new k,Qo=new k,he=class extends Ue{constructor(t=new Ye,e=new Qi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){Do.set(0,0,0);for(let A=0,c=r.length;A<c;A++){let l=a[A],h=r[A];l!==0&&(HA.fromBufferAttribute(h,t),o?Do.addScaledVector(HA,l):Do.addScaledVector(HA.sub(e),l))}e.add(Do)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(r),es.copy(t.ray).recast(t.near),!(Io.containsPoint(es.origin)===!1&&(es.intersectSphere(Io,Bu)===null||es.origin.distanceToSquared(Bu)>(t.far-t.near)**2))&&(yu.copy(r).invert(),es.copy(t.ray).applyMatrix4(yu),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,es)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,A=r.attributes.position,c=r.attributes.uv,l=r.attributes.uv1,h=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,g=u.length;m<g;m++){let p=u[m],f=o[p.materialIndex],B=Math.max(p.start,d.start),_=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let E=B,b=_;E<b;E+=3){let S=a.getX(E),I=a.getX(E+1),D=a.getX(E+2);i=Fo(this,f,t,n,c,l,h,S,I,D),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let m=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let p=m,f=g;p<f;p+=3){let B=a.getX(p),_=a.getX(p+1),E=a.getX(p+2);i=Fo(this,o,t,n,c,l,h,B,_,E),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(A!==void 0)if(Array.isArray(o))for(let m=0,g=u.length;m<g;m++){let p=u[m],f=o[p.materialIndex],B=Math.max(p.start,d.start),_=Math.min(A.count,Math.min(p.start+p.count,d.start+d.count));for(let E=B,b=_;E<b;E+=3){let S=E,I=E+1,D=E+2;i=Fo(this,f,t,n,c,l,h,S,I,D),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let m=Math.max(0,d.start),g=Math.min(A.count,d.start+d.count);for(let p=m,f=g;p<f;p+=3){let B=p,_=p+1,E=p+2;i=Fo(this,o,t,n,c,l,h,B,_,E),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}};function Hg(s,t,e,n,i,r,o,a){let A;if(t.side===ze?A=n.intersectTriangle(o,r,i,!0,a):A=n.intersectTriangle(i,r,o,t.side===Ii,a),A===null)return null;Qo.copy(a),Qo.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Qo);return c<e.near||c>e.far?null:{distance:c,point:Qo.clone(),object:s}}function Fo(s,t,e,n,i,r,o,a,A,c){s.getVertexPosition(a,To),s.getVertexPosition(A,bo),s.getVertexPosition(c,Ro);let l=Hg(s,t,e,n,To,bo,Ro,wu);if(l){let h=new k;as.getBarycoord(wu,To,bo,Ro,h),i&&(l.uv=as.getInterpolatedAttribute(i,a,A,c,h,new ut)),r&&(l.uv1=as.getInterpolatedAttribute(r,a,A,c,h,new ut)),o&&(l.normal=as.getInterpolatedAttribute(o,a,A,c,h,new k),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let u={a,b:A,c,normal:new k,materialIndex:0};as.getNormal(To,bo,Ro,u.normal),l.face=u,l.barycoord=h}return l}var Nr=class s extends Ye{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let A=[],c=[],l=[],h=[],u=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,i,o,2),m("x","z","y",1,-1,t,n,-e,i,o,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(A),this.setAttribute("position",new Be(c,3)),this.setAttribute("normal",new Be(l,3)),this.setAttribute("uv",new Be(h,2));function m(g,p,f,B,_,E,b,S,I,D,x){let M=E/I,P=b/D,z=E/2,H=b/2,X=S/2,it=I+1,W=D+1,tt=0,L=0,gt=new k;for(let dt=0;dt<W;dt++){let _t=dt*P-H;for(let Rt=0;Rt<it;Rt++){let Kt=Rt*M-z;gt[g]=Kt*B,gt[p]=_t*_,gt[f]=X,c.push(gt.x,gt.y,gt.z),gt[g]=0,gt[p]=0,gt[f]=S>0?1:-1,l.push(gt.x,gt.y,gt.z),h.push(Rt/I),h.push(1-dt/D),tt+=1}}for(let dt=0;dt<D;dt++)for(let _t=0;_t<I;_t++){let Rt=u+_t+it*dt,Kt=u+_t+it*(dt+1),U=u+(_t+1)+it*(dt+1),Q=u+(_t+1)+it*dt;A.push(Rt,Kt,Q),A.push(Kt,U,Q),L+=6}a.addGroup(d,L,x),d+=L,u+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function tr(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ke(s){let t={};for(let e=0;e<s.length;e++){let n=tr(s[e]);for(let i in n)t[i]=n[i]}return t}function Vg(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Tf(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var Wg={clone:tr,merge:Ke},Jg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,He=class extends Di{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jg,this.fragmentShader=Xg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=tr(t.uniforms),this.uniformsGroups=Vg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},aa=class extends Ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=ei}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},yi=new k,vu=new ut,Cu=new ut,ke=class extends aa{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Pr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(br*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Pr*2*Math.atan(Math.tan(br*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(yi.x,yi.y).multiplyScalar(-t/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yi.x,yi.y).multiplyScalar(-t/yi.z)}getViewSize(t,e){return this.getViewBounds(t,vu,Cu),e.subVectors(Cu,vu)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(br*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let A=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/A,e-=o.offsetY*n/c,i*=o.width/A,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Gs=-90,Os=1,Wc=class extends Ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new ke(Gs,Os,t,e);i.layers=this.layers,this.add(i);let r=new ke(Gs,Os,t,e);r.layers=this.layers,this.add(r);let o=new ke(Gs,Os,t,e);o.layers=this.layers,this.add(o);let a=new ke(Gs,Os,t,e);a.layers=this.layers,this.add(a);let A=new ke(Gs,Os,t,e);A.layers=this.layers,this.add(A);let c=new ke(Gs,Os,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,A]=e;for(let c of e)this.remove(c);if(t===ei)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),A.up.set(0,1,0),A.lookAt(0,0,-1);else if(t===$o)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),A.up.set(0,-1,0),A.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,A,c,l]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,A),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,i),t.render(e,l),t.setRenderTarget(h,u,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Aa=class extends un{constructor(t,e,n,i,r,o,a,A,c,l){t=t!==void 0?t:[],e=e!==void 0?e:js,super(t,e,n,i,r,o,a,A,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Jc=class extends ri{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Aa(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Pn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Nr(5,5,5),r=new He({name:"CubemapFromEquirect",uniforms:tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ze,blending:wi});r.uniforms.tEquirect.value=e;let o=new he(i,r),a=e.minFilter;return e.minFilter===ls&&(e.minFilter=Pn),new Wc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},VA=new k,Kg=new k,jg=new Yt,$n=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=VA.subVectors(n,e).cross(Kg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(VA),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||jg.getNormalMatrix(t),i=this.coplanarPoint(VA).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ns=new Ri,Uo=new k,Lr=class{constructor(t=new $n,e=new $n,n=new $n,i=new $n,r=new $n,o=new $n){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ei){let n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],A=i[3],c=i[4],l=i[5],h=i[6],u=i[7],d=i[8],m=i[9],g=i[10],p=i[11],f=i[12],B=i[13],_=i[14],E=i[15];if(n[0].setComponents(A-r,u-c,p-d,E-f).normalize(),n[1].setComponents(A+r,u+c,p+d,E+f).normalize(),n[2].setComponents(A+o,u+l,p+m,E+B).normalize(),n[3].setComponents(A-o,u-l,p-m,E-B).normalize(),n[4].setComponents(A-a,u-h,p-g,E-_).normalize(),e===ei)n[5].setComponents(A+a,u+h,p+g,E+_).normalize();else if(e===$o)n[5].setComponents(a,h,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(t){return ns.center.set(0,0,0),ns.radius=.7071067811865476,ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Uo.x=i.normal.x>0?t.max.x:t.min.x,Uo.y=i.normal.y>0?t.max.y:t.min.y,Uo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Uo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function bf(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Zg(s){let t=new WeakMap;function e(a,A){let c=a.array,l=a.usage,h=c.byteLength,u=s.createBuffer();s.bindBuffer(A,u),s.bufferData(A,c,l),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,A,c){let l=A.array,h=A.updateRanges;if(s.bindBuffer(c,a),h.length===0)s.bufferSubData(c,0,l);else{h.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<h.length;d++){let m=h[u],g=h[d];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++u,h[u]=g)}h.length=u+1;for(let d=0,m=h.length;d<m;d++){let g=h[d];s.bufferSubData(c,g.start*l.BYTES_PER_ELEMENT,l,g.start,g.count)}A.clearUpdateRanges()}A.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let A=t.get(a);A&&(s.deleteBuffer(A.buffer),t.delete(a))}function o(a,A){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let l=t.get(a);(!l||l.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,A));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,A),c.version=a.version}}return{get:i,remove:r,update:o}}var On=class s extends Ye{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),A=Math.floor(i),c=a+1,l=A+1,h=t/a,u=e/A,d=[],m=[],g=[],p=[];for(let f=0;f<l;f++){let B=f*u-o;for(let _=0;_<c;_++){let E=_*h-r;m.push(E,-B,0),g.push(0,0,1),p.push(_/a),p.push(1-f/A)}}for(let f=0;f<A;f++)for(let B=0;B<a;B++){let _=B+c*f,E=B+c*(f+1),b=B+1+c*(f+1),S=B+1+c*f;d.push(_,E,S),d.push(E,b,S)}this.setIndex(d),this.setAttribute("position",new Be(m,3)),this.setAttribute("normal",new Be(g,3)),this.setAttribute("uv",new Be(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},qg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$g=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,tm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,em=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,im=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,rm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,om=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,am=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Am=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,hm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,um=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Em=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_m=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,xm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Mm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,ym=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Bm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,wm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Im="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Rm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Dm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Qm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Um=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Om=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,km=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ym=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Hm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Vm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Km=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,jm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Zm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,qm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,$m=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,e0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,s0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,r0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,o0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,a0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,A0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,c0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,l0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,h0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,u0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,d0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,g0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,m0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,x0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,M0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,y0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,B0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,w0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,v0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,C0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,S0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,I0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,T0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,b0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,R0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,D0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Q0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,F0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,U0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,P0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,N0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,L0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,G0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,O0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,k0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,z0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Y0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,H0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,V0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,W0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,J0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,X0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,j0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Z0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,q0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tE=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iE=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,sE=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,rE=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,oE=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,aE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,AE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cE=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,lE=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,hE=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,uE=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fE=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,dE=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pE=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,gE=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mE=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,EE=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,_E=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xE=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ME=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,yE=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,BE=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wE=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vE=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,CE=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,SE=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,IE=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,TE=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,bE=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Xt={alphahash_fragment:qg,alphahash_pars_fragment:$g,alphamap_fragment:tm,alphamap_pars_fragment:em,alphatest_fragment:nm,alphatest_pars_fragment:im,aomap_fragment:sm,aomap_pars_fragment:rm,batching_pars_vertex:om,batching_vertex:am,begin_vertex:Am,beginnormal_vertex:cm,bsdfs:lm,iridescence_fragment:hm,bumpmap_pars_fragment:um,clipping_planes_fragment:fm,clipping_planes_pars_fragment:dm,clipping_planes_pars_vertex:pm,clipping_planes_vertex:gm,color_fragment:mm,color_pars_fragment:Em,color_pars_vertex:_m,color_vertex:xm,common:Mm,cube_uv_reflection_fragment:ym,defaultnormal_vertex:Bm,displacementmap_pars_vertex:wm,displacementmap_vertex:vm,emissivemap_fragment:Cm,emissivemap_pars_fragment:Sm,colorspace_fragment:Im,colorspace_pars_fragment:Tm,envmap_fragment:bm,envmap_common_pars_fragment:Rm,envmap_pars_fragment:Dm,envmap_pars_vertex:Qm,envmap_physical_pars_fragment:Hm,envmap_vertex:Fm,fog_vertex:Um,fog_pars_vertex:Pm,fog_fragment:Nm,fog_pars_fragment:Lm,gradientmap_pars_fragment:Gm,lightmap_pars_fragment:Om,lights_lambert_fragment:km,lights_lambert_pars_fragment:zm,lights_pars_begin:Ym,lights_toon_fragment:Vm,lights_toon_pars_fragment:Wm,lights_phong_fragment:Jm,lights_phong_pars_fragment:Xm,lights_physical_fragment:Km,lights_physical_pars_fragment:jm,lights_fragment_begin:Zm,lights_fragment_maps:qm,lights_fragment_end:$m,logdepthbuf_fragment:t0,logdepthbuf_pars_fragment:e0,logdepthbuf_pars_vertex:n0,logdepthbuf_vertex:i0,map_fragment:s0,map_pars_fragment:r0,map_particle_fragment:o0,map_particle_pars_fragment:a0,metalnessmap_fragment:A0,metalnessmap_pars_fragment:c0,morphinstance_vertex:l0,morphcolor_vertex:h0,morphnormal_vertex:u0,morphtarget_pars_vertex:f0,morphtarget_vertex:d0,normal_fragment_begin:p0,normal_fragment_maps:g0,normal_pars_fragment:m0,normal_pars_vertex:E0,normal_vertex:_0,normalmap_pars_fragment:x0,clearcoat_normal_fragment_begin:M0,clearcoat_normal_fragment_maps:y0,clearcoat_pars_fragment:B0,iridescence_pars_fragment:w0,opaque_fragment:v0,packing:C0,premultiplied_alpha_fragment:S0,project_vertex:I0,dithering_fragment:T0,dithering_pars_fragment:b0,roughnessmap_fragment:R0,roughnessmap_pars_fragment:D0,shadowmap_pars_fragment:Q0,shadowmap_pars_vertex:F0,shadowmap_vertex:U0,shadowmask_pars_fragment:P0,skinbase_vertex:N0,skinning_pars_vertex:L0,skinning_vertex:G0,skinnormal_vertex:O0,specularmap_fragment:k0,specularmap_pars_fragment:z0,tonemapping_fragment:Y0,tonemapping_pars_fragment:H0,transmission_fragment:V0,transmission_pars_fragment:W0,uv_pars_fragment:J0,uv_pars_vertex:X0,uv_vertex:K0,worldpos_vertex:j0,background_vert:Z0,background_frag:q0,backgroundCube_vert:$0,backgroundCube_frag:tE,cube_vert:eE,cube_frag:nE,depth_vert:iE,depth_frag:sE,distanceRGBA_vert:rE,distanceRGBA_frag:oE,equirect_vert:aE,equirect_frag:AE,linedashed_vert:cE,linedashed_frag:lE,meshbasic_vert:hE,meshbasic_frag:uE,meshlambert_vert:fE,meshlambert_frag:dE,meshmatcap_vert:pE,meshmatcap_frag:gE,meshnormal_vert:mE,meshnormal_frag:EE,meshphong_vert:_E,meshphong_frag:xE,meshphysical_vert:ME,meshphysical_frag:yE,meshtoon_vert:BE,meshtoon_frag:wE,points_vert:vE,points_frag:CE,shadow_vert:SE,shadow_frag:IE,sprite_vert:TE,sprite_frag:bE},wt={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Un={basic:{uniforms:Ke([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:Ke([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:Ke([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:Ke([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:Ke([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:Ke([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:Ke([wt.points,wt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:Ke([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:Ke([wt.common,wt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:Ke([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:Ke([wt.sprite,wt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:Ke([wt.common,wt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:Ke([wt.lights,wt.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};Un.physical={uniforms:Ke([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var Po={r:0,b:0,g:0},is=new Gn,RE=new ce;function DE(s,t,e,n,i,r,o){let a=new Ot(0),A=r===!0?0:1,c,l,h=null,u=0,d=null;function m(B){let _=B.isScene===!0?B.background:null;return _&&_.isTexture&&(_=(B.backgroundBlurriness>0?e:t).get(_)),_}function g(B){let _=!1,E=m(B);E===null?f(a,A):E&&E.isColor&&(f(E,1),_=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(B,_){let E=m(_);E&&(E.isCubeTexture||E.mapping===va)?(l===void 0&&(l=new he(new Nr(1,1,1),new He({name:"BackgroundCubeMaterial",uniforms:tr(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,S,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),is.copy(_.backgroundRotation),is.x*=-1,is.y*=-1,is.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),l.material.uniforms.envMap.value=E,l.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(RE.makeRotationFromEuler(is)),l.material.toneMapped=ee.getTransfer(E.colorSpace)!==oe,(h!==E||u!==E.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=E,u=E.version,d=s.toneMapping),l.layers.enableAll(),B.unshift(l,l.geometry,l.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new he(new On(2,2),new He({name:"BackgroundMaterial",uniforms:tr(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ee.getTransfer(E.colorSpace)!==oe,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||u!==E.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=E,u=E.version,d=s.toneMapping),c.layers.enableAll(),B.unshift(c,c.geometry,c.material,0,0,null))}function f(B,_){B.getRGB(Po,Tf(s)),n.buffers.color.setClear(Po.r,Po.g,Po.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(B,_=1){a.set(B),A=_,f(a,A)},getClearAlpha:function(){return A},setClearAlpha:function(B){A=B,f(a,A)},render:g,addToRenderList:p}}function QE(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,o=!1;function a(M,P,z,H,X){let it=!1,W=h(H,z,P);r!==W&&(r=W,c(r.object)),it=d(M,H,z,X),it&&m(M,H,z,X),X!==null&&t.update(X,s.ELEMENT_ARRAY_BUFFER),(it||o)&&(o=!1,E(M,P,z,H),X!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function A(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function l(M){return s.deleteVertexArray(M)}function h(M,P,z){let H=z.wireframe===!0,X=n[M.id];X===void 0&&(X={},n[M.id]=X);let it=X[P.id];it===void 0&&(it={},X[P.id]=it);let W=it[H];return W===void 0&&(W=u(A()),it[H]=W),W}function u(M){let P=[],z=[],H=[];for(let X=0;X<e;X++)P[X]=0,z[X]=0,H[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:z,attributeDivisors:H,object:M,attributes:{},index:null}}function d(M,P,z,H){let X=r.attributes,it=P.attributes,W=0,tt=z.getAttributes();for(let L in tt)if(tt[L].location>=0){let dt=X[L],_t=it[L];if(_t===void 0&&(L==="instanceMatrix"&&M.instanceMatrix&&(_t=M.instanceMatrix),L==="instanceColor"&&M.instanceColor&&(_t=M.instanceColor)),dt===void 0||dt.attribute!==_t||_t&&dt.data!==_t.data)return!0;W++}return r.attributesNum!==W||r.index!==H}function m(M,P,z,H){let X={},it=P.attributes,W=0,tt=z.getAttributes();for(let L in tt)if(tt[L].location>=0){let dt=it[L];dt===void 0&&(L==="instanceMatrix"&&M.instanceMatrix&&(dt=M.instanceMatrix),L==="instanceColor"&&M.instanceColor&&(dt=M.instanceColor));let _t={};_t.attribute=dt,dt&&dt.data&&(_t.data=dt.data),X[L]=_t,W++}r.attributes=X,r.attributesNum=W,r.index=H}function g(){let M=r.newAttributes;for(let P=0,z=M.length;P<z;P++)M[P]=0}function p(M){f(M,0)}function f(M,P){let z=r.newAttributes,H=r.enabledAttributes,X=r.attributeDivisors;z[M]=1,H[M]===0&&(s.enableVertexAttribArray(M),H[M]=1),X[M]!==P&&(s.vertexAttribDivisor(M,P),X[M]=P)}function B(){let M=r.newAttributes,P=r.enabledAttributes;for(let z=0,H=P.length;z<H;z++)P[z]!==M[z]&&(s.disableVertexAttribArray(z),P[z]=0)}function _(M,P,z,H,X,it,W){W===!0?s.vertexAttribIPointer(M,P,z,X,it):s.vertexAttribPointer(M,P,z,H,X,it)}function E(M,P,z,H){g();let X=H.attributes,it=z.getAttributes(),W=P.defaultAttributeValues;for(let tt in it){let L=it[tt];if(L.location>=0){let gt=X[tt];if(gt===void 0&&(tt==="instanceMatrix"&&M.instanceMatrix&&(gt=M.instanceMatrix),tt==="instanceColor"&&M.instanceColor&&(gt=M.instanceColor)),gt!==void 0){let dt=gt.normalized,_t=gt.itemSize,Rt=t.get(gt);if(Rt===void 0)continue;let Kt=Rt.buffer,U=Rt.type,Q=Rt.bytesPerElement,R=U===s.INT||U===s.UNSIGNED_INT||gt.gpuType===Rl;if(gt.isInterleavedBufferAttribute){let C=gt.data,q=C.stride,ct=gt.offset;if(C.isInstancedInterleavedBuffer){for(let J=0;J<L.locationSize;J++)f(L.location+J,C.meshPerAttribute);M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let J=0;J<L.locationSize;J++)p(L.location+J);s.bindBuffer(s.ARRAY_BUFFER,Kt);for(let J=0;J<L.locationSize;J++)_(L.location+J,_t/L.locationSize,U,dt,q*Q,(ct+_t/L.locationSize*J)*Q,R)}else{if(gt.isInstancedBufferAttribute){for(let C=0;C<L.locationSize;C++)f(L.location+C,gt.meshPerAttribute);M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let C=0;C<L.locationSize;C++)p(L.location+C);s.bindBuffer(s.ARRAY_BUFFER,Kt);for(let C=0;C<L.locationSize;C++)_(L.location+C,_t/L.locationSize,U,dt,_t*Q,_t/L.locationSize*C*Q,R)}}else if(W!==void 0){let dt=W[tt];if(dt!==void 0)switch(dt.length){case 2:s.vertexAttrib2fv(L.location,dt);break;case 3:s.vertexAttrib3fv(L.location,dt);break;case 4:s.vertexAttrib4fv(L.location,dt);break;default:s.vertexAttrib1fv(L.location,dt)}}}}B()}function b(){D();for(let M in n){let P=n[M];for(let z in P){let H=P[z];for(let X in H)l(H[X].object),delete H[X];delete P[z]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;let P=n[M.id];for(let z in P){let H=P[z];for(let X in H)l(H[X].object),delete H[X];delete P[z]}delete n[M.id]}function I(M){for(let P in n){let z=n[P];if(z[M.id]===void 0)continue;let H=z[M.id];for(let X in H)l(H[X].object),delete H[X];delete z[M.id]}}function D(){x(),o=!0,r!==i&&(r=i,c(r.object))}function x(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:D,resetDefaultState:x,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfProgram:I,initAttributes:g,enableAttribute:p,disableUnusedAttributes:B}}function FE(s,t,e){let n;function i(c){n=c}function r(c,l){s.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(s.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let m=0;m<h;m++)d+=l[m];e.update(d,n,1)}function A(c,l,h,u){if(h===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],l[m],u[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,l,0,u,0,h);let m=0;for(let g=0;g<h;g++)m+=l[g]*u[g];e.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=A}function UE(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(I){return!(I!==Sn&&n.convert(I)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let D=I===Zr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==si&&n.convert(I)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Nn&&!D)}function A(I){if(I==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",l=A(c);l!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",l,"instead."),c=l);let h=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),B=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),E=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=m>0,S=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:A,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:B,maxVaryings:_,maxFragmentUniforms:E,vertexTextures:b,maxSamples:S}}function PE(s){let t=this,e=null,n=0,i=!1,r=!1,o=new $n,a=new Yt,A={value:null,needsUpdate:!1};this.uniform=A,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||i;return i=u,n=h.length,d},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=l(h,u,0)},this.setState=function(h,u,d){let m=h.clippingPlanes,g=h.clipIntersection,p=h.clipShadows,f=s.get(h);if(!i||m===null||m.length===0||r&&!p)r?l(null):c();else{let B=r?0:n,_=B*4,E=f.clippingState||null;A.value=E,E=l(m,u,_,d);for(let b=0;b!==_;++b)E[b]=e[b];f.clippingState=E,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=B}};function c(){A.value!==e&&(A.value=e,A.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function l(h,u,d,m){let g=h!==null?h.length:0,p=null;if(g!==0){if(p=A.value,m!==!0||p===null){let f=d+g*4,B=u.matrixWorldInverse;a.getNormalMatrix(B),(p===null||p.length<f)&&(p=new Float32Array(f));for(let _=0,E=d;_!==g;++_,E+=4)o.copy(h[_]).applyMatrix4(B,a),o.normal.toArray(p,E),p[E+3]=o.constant}A.value=p,A.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,p}}function NE(s){let t=new WeakMap;function e(o,a){return a===uc?o.mapping=js:a===fc&&(o.mapping=Zs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===uc||a===fc)if(t.has(o)){let A=t.get(o).texture;return e(A,o.mapping)}else{let A=o.image;if(A&&A.height>0){let c=new Jc(A.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let A=t.get(a);A!==void 0&&(t.delete(a),A.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ca=class extends aa{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,A=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=l*this.view.offsetY,A=a-l*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,A,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Hs=4,Su=[.125,.215,.35,.446,.526,.582],As=20,WA=new ca,Iu=new Ot,JA=null,XA=0,KA=0,jA=!1,rs=(1+Math.sqrt(5))/2,ks=1/rs,Tu=[new k(-rs,ks,0),new k(rs,ks,0),new k(-ks,0,rs),new k(ks,0,rs),new k(0,rs,-ks),new k(0,rs,ks),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],er=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){JA=this._renderer.getRenderTarget(),XA=this._renderer.getActiveCubeFace(),KA=this._renderer.getActiveMipmapLevel(),jA=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Du(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ru(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(JA,XA,KA),this._renderer.xr.enabled=jA,t.scissorTest=!1,No(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===js||t.mapping===Zs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),JA=this._renderer.getRenderTarget(),XA=this._renderer.getActiveCubeFace(),KA=this._renderer.getActiveMipmapLevel(),jA=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Pn,minFilter:Pn,generateMipmaps:!1,type:Zr,format:Sn,colorSpace:sr,depthBuffer:!1},i=bu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=LE(r)),this._blurMaterial=GE(r,t,e)}return i}_compileMaterial(t){let e=new he(this._lodPlanes[0],t);this._renderer.compile(e,WA)}_sceneToCubeUV(t,e,n,i){let a=new ke(90,1,e,n),A=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],l=this._renderer,h=l.autoClear,u=l.toneMapping;l.getClearColor(Iu),l.toneMapping=Ci,l.autoClear=!1;let d=new Qi({name:"PMREM.Background",side:ze,depthWrite:!1,depthTest:!1}),m=new he(new Nr,d),g=!1,p=t.background;p?p.isColor&&(d.color.copy(p),t.background=null,g=!0):(d.color.copy(Iu),g=!0);for(let f=0;f<6;f++){let B=f%3;B===0?(a.up.set(0,A[f],0),a.lookAt(c[f],0,0)):B===1?(a.up.set(0,0,A[f]),a.lookAt(0,c[f],0)):(a.up.set(0,A[f],0),a.lookAt(0,0,c[f]));let _=this._cubeSize;No(i,B*_,f>2?_:0,_,_),l.setRenderTarget(i),g&&l.render(m,a),l.render(t,a)}m.geometry.dispose(),m.material.dispose(),l.toneMapping=u,l.autoClear=h,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===js||t.mapping===Zs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Du()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ru());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new he(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let A=this._cubeSize;No(e,0,0,3*A,2*A),n.setRenderTarget(e),n.render(o,WA)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Tu[(i-r-1)%Tu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let A=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let l=3,h=new he(this._lodPlanes[i],c),u=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*As-1),g=r/m,p=isFinite(r)?1+Math.floor(l*g):As;p>As&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${As}`);let f=[],B=0;for(let I=0;I<As;++I){let D=I/g,x=Math.exp(-D*D/2);f.push(x),I===0?B+=x:I<p&&(B+=2*x)}for(let I=0;I<f.length;I++)f[I]=f[I]/B;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=f,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:_}=this;u.dTheta.value=m,u.mipInt.value=_-n;let E=this._sizeLods[i],b=3*E*(i>_-Hs?i-_+Hs:0),S=4*(this._cubeSize-E);No(e,b,S,3*E,2*E),A.setRenderTarget(e),A.render(h,WA)}};function LE(s){let t=[],e=[],n=[],i=s,r=s-Hs+1+Su.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let A=1/a;o>s-Hs?A=Su[o-s+Hs-1]:o===0&&(A=0),n.push(A);let c=1/(a-2),l=-c,h=1+c,u=[l,l,h,l,h,h,l,l,h,h,l,h],d=6,m=6,g=3,p=2,f=1,B=new Float32Array(g*m*d),_=new Float32Array(p*m*d),E=new Float32Array(f*m*d);for(let S=0;S<d;S++){let I=S%3*2/3-1,D=S>2?0:-1,x=[I,D,0,I+2/3,D,0,I+2/3,D+1,0,I,D,0,I+2/3,D+1,0,I,D+1,0];B.set(x,g*m*S),_.set(u,p*m*S);let M=[S,S,S,S,S,S];E.set(M,f*m*S)}let b=new Ye;b.setAttribute("position",new Me(B,g)),b.setAttribute("uv",new Me(_,p)),b.setAttribute("faceIndex",new Me(E,f)),t.push(b),i>Hs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function bu(s,t,e){let n=new ri(s,t,e);return n.texture.mapping=va,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function No(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function GE(s,t,e){let n=new Float32Array(As),i=new k(0,1,0);return new He({name:"SphericalGaussianBlur",defines:{n:As,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:wi,depthTest:!1,depthWrite:!1})}function Ru(){return new He({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:wi,depthTest:!1,depthWrite:!1})}function Du(){return new He({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wi,depthTest:!1,depthWrite:!1})}function Gl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function OE(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let A=a.mapping,c=A===uc||A===fc,l=A===js||A===Zs;if(c||l){let h=t.get(a),u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new er(s)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||l&&d&&i(d)?(e===null&&(e=new er(s)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function i(a){let A=0,c=6;for(let l=0;l<c;l++)a[l]!==void 0&&A++;return A===c}function r(a){let A=a.target;A.removeEventListener("dispose",r);let c=t.get(A);c!==void 0&&(t.delete(A),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function kE(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Ir("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function zE(s,t,e,n){let i={},r=new WeakMap;function o(h){let u=h.target;u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);for(let m in u.morphAttributes){let g=u.morphAttributes[m];for(let p=0,f=g.length;p<f;p++)t.remove(g[p])}u.removeEventListener("dispose",o),delete i[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(h,u){return i[u.id]===!0||(u.addEventListener("dispose",o),i[u.id]=!0,e.memory.geometries++),u}function A(h){let u=h.attributes;for(let m in u)t.update(u[m],s.ARRAY_BUFFER);let d=h.morphAttributes;for(let m in d){let g=d[m];for(let p=0,f=g.length;p<f;p++)t.update(g[p],s.ARRAY_BUFFER)}}function c(h){let u=[],d=h.index,m=h.attributes.position,g=0;if(d!==null){let B=d.array;g=d.version;for(let _=0,E=B.length;_<E;_+=3){let b=B[_+0],S=B[_+1],I=B[_+2];u.push(b,S,S,I,I,b)}}else if(m!==void 0){let B=m.array;g=m.version;for(let _=0,E=B.length/3-1;_<E;_+=3){let b=_+0,S=_+1,I=_+2;u.push(b,S,S,I,I,b)}}else return;let p=new(Sf(u)?oa:ra)(u,1);p.version=g;let f=r.get(h);f&&t.remove(f),r.set(h,p)}function l(h){let u=r.get(h);if(u){let d=h.index;d!==null&&u.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:A,getWireframeAttribute:l}}function YE(s,t,e){let n;function i(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function A(u,d){s.drawElements(n,d,r,u*o),e.update(d,n,1)}function c(u,d,m){m!==0&&(s.drawElementsInstanced(n,d,r,u*o,m),e.update(d,n,m))}function l(u,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,m);let p=0;for(let f=0;f<m;f++)p+=d[f];e.update(p,n,1)}function h(u,d,m,g){if(m===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<u.length;f++)c(u[f]/o,d[f],g[f]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,g,0,m);let f=0;for(let B=0;B<m;B++)f+=d[B]*g[B];e.update(f,n,1)}}this.setMode=i,this.setIndex=a,this.render=A,this.renderInstances=c,this.renderMultiDraw=l,this.renderMultiDrawInstances=h}function HE(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function VE(s,t,e){let n=new WeakMap,i=new ae;function r(o,a,A){let c=o.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=l!==void 0?l.length:0,u=n.get(a);if(u===void 0||u.count!==h){let x=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",x)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],B=a.morphAttributes.color||[],_=0;d===!0&&(_=1),m===!0&&(_=2),g===!0&&(_=3);let E=a.attributes.position.count*_,b=1;E>t.maxTextureSize&&(b=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let S=new Float32Array(E*b*4*h),I=new na(S,E,b,h);I.type=Nn,I.needsUpdate=!0;let D=_*4;for(let M=0;M<h;M++){let P=p[M],z=f[M],H=B[M],X=E*b*4*M;for(let it=0;it<P.count;it++){let W=it*D;d===!0&&(i.fromBufferAttribute(P,it),S[X+W+0]=i.x,S[X+W+1]=i.y,S[X+W+2]=i.z,S[X+W+3]=0),m===!0&&(i.fromBufferAttribute(z,it),S[X+W+4]=i.x,S[X+W+5]=i.y,S[X+W+6]=i.z,S[X+W+7]=0),g===!0&&(i.fromBufferAttribute(H,it),S[X+W+8]=i.x,S[X+W+9]=i.y,S[X+W+10]=i.z,S[X+W+11]=H.itemSize===4?i.w:1)}}u={count:h,texture:I,size:new ut(E,b)},n.set(a,u),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)A.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let m=a.morphTargetsRelative?1:1-d;A.getUniforms().setValue(s,"morphTargetBaseInfluence",m),A.getUniforms().setValue(s,"morphTargetInfluences",c)}A.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),A.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function WE(s,t,e,n){let i=new WeakMap;function r(A){let c=n.render.frame,l=A.geometry,h=t.get(A,l);if(i.get(h)!==c&&(t.update(h),i.set(h,c)),A.isInstancedMesh&&(A.hasEventListener("dispose",a)===!1&&A.addEventListener("dispose",a),i.get(A)!==c&&(e.update(A.instanceMatrix,s.ARRAY_BUFFER),A.instanceColor!==null&&e.update(A.instanceColor,s.ARRAY_BUFFER),i.set(A,c))),A.isSkinnedMesh){let u=A.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return h}function o(){i=new WeakMap}function a(A){let c=A.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var la=class extends un{constructor(t,e,n,i,r,o,a,A,c,l=Ws){if(l!==Ws&&l!==$s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&l===Ws&&(n=hs),n===void 0&&l===$s&&(n=qs),super(null,i,r,o,a,A,l,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:hn,this.minFilter=A!==void 0?A:hn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Rf=new un,Qu=new la(1,1),Df=new na,Qf=new Vc,Ff=new Aa,Fu=[],Uu=[],Pu=new Float32Array(16),Nu=new Float32Array(9),Lu=new Float32Array(4);function rr(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Fu[i];if(r===void 0&&(r=new Float32Array(i),Fu[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ce(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Se(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Sa(s,t){let e=Uu[t];e===void 0&&(e=new Int32Array(t),Uu[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function JE(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function XE(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;s.uniform2fv(this.addr,t),Se(e,t)}}function KE(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;s.uniform3fv(this.addr,t),Se(e,t)}}function jE(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;s.uniform4fv(this.addr,t),Se(e,t)}}function ZE(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Se(e,t)}else{if(Ce(e,n))return;Lu.set(n),s.uniformMatrix2fv(this.addr,!1,Lu),Se(e,n)}}function qE(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Se(e,t)}else{if(Ce(e,n))return;Nu.set(n),s.uniformMatrix3fv(this.addr,!1,Nu),Se(e,n)}}function $E(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Se(e,t)}else{if(Ce(e,n))return;Pu.set(n),s.uniformMatrix4fv(this.addr,!1,Pu),Se(e,n)}}function t_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function e_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;s.uniform2iv(this.addr,t),Se(e,t)}}function n_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;s.uniform3iv(this.addr,t),Se(e,t)}}function i_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;s.uniform4iv(this.addr,t),Se(e,t)}}function s_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function r_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;s.uniform2uiv(this.addr,t),Se(e,t)}}function o_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;s.uniform3uiv(this.addr,t),Se(e,t)}}function a_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;s.uniform4uiv(this.addr,t),Se(e,t)}}function A_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Qu.compareFunction=vf,r=Qu):r=Rf,e.setTexture2D(t||r,i)}function c_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Qf,i)}function l_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Ff,i)}function h_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Df,i)}function u_(s){switch(s){case 5126:return JE;case 35664:return XE;case 35665:return KE;case 35666:return jE;case 35674:return ZE;case 35675:return qE;case 35676:return $E;case 5124:case 35670:return t_;case 35667:case 35671:return e_;case 35668:case 35672:return n_;case 35669:case 35673:return i_;case 5125:return s_;case 36294:return r_;case 36295:return o_;case 36296:return a_;case 35678:case 36198:case 36298:case 36306:case 35682:return A_;case 35679:case 36299:case 36307:return c_;case 35680:case 36300:case 36308:case 36293:return l_;case 36289:case 36303:case 36311:case 36292:return h_}}function f_(s,t){s.uniform1fv(this.addr,t)}function d_(s,t){let e=rr(t,this.size,2);s.uniform2fv(this.addr,e)}function p_(s,t){let e=rr(t,this.size,3);s.uniform3fv(this.addr,e)}function g_(s,t){let e=rr(t,this.size,4);s.uniform4fv(this.addr,e)}function m_(s,t){let e=rr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function E_(s,t){let e=rr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function __(s,t){let e=rr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function x_(s,t){s.uniform1iv(this.addr,t)}function M_(s,t){s.uniform2iv(this.addr,t)}function y_(s,t){s.uniform3iv(this.addr,t)}function B_(s,t){s.uniform4iv(this.addr,t)}function w_(s,t){s.uniform1uiv(this.addr,t)}function v_(s,t){s.uniform2uiv(this.addr,t)}function C_(s,t){s.uniform3uiv(this.addr,t)}function S_(s,t){s.uniform4uiv(this.addr,t)}function I_(s,t,e){let n=this.cache,i=t.length,r=Sa(e,i);Ce(n,r)||(s.uniform1iv(this.addr,r),Se(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Rf,r[o])}function T_(s,t,e){let n=this.cache,i=t.length,r=Sa(e,i);Ce(n,r)||(s.uniform1iv(this.addr,r),Se(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Qf,r[o])}function b_(s,t,e){let n=this.cache,i=t.length,r=Sa(e,i);Ce(n,r)||(s.uniform1iv(this.addr,r),Se(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Ff,r[o])}function R_(s,t,e){let n=this.cache,i=t.length,r=Sa(e,i);Ce(n,r)||(s.uniform1iv(this.addr,r),Se(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Df,r[o])}function D_(s){switch(s){case 5126:return f_;case 35664:return d_;case 35665:return p_;case 35666:return g_;case 35674:return m_;case 35675:return E_;case 35676:return __;case 5124:case 35670:return x_;case 35667:case 35671:return M_;case 35668:case 35672:return y_;case 35669:case 35673:return B_;case 5125:return w_;case 36294:return v_;case 36295:return C_;case 36296:return S_;case 35678:case 36198:case 36298:case 36306:case 35682:return I_;case 35679:case 36299:case 36307:return T_;case 35680:case 36300:case 36308:case 36293:return b_;case 36289:case 36303:case 36311:case 36292:return R_}}var Xc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=u_(e.type)}},Kc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=D_(e.type)}},jc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},ZA=/(\w+)(\])?(\[|\.)?/g;function Gu(s,t){s.seq.push(t),s.map[t.id]=t}function Q_(s,t,e){let n=s.name,i=n.length;for(ZA.lastIndex=0;;){let r=ZA.exec(n),o=ZA.lastIndex,a=r[1],A=r[2]==="]",c=r[3];if(A&&(a=a|0),c===void 0||c==="["&&o+2===i){Gu(e,c===void 0?new Xc(a,s,t):new Kc(a,s,t));break}else{let h=e.map[a];h===void 0&&(h=new jc(a),Gu(e,h)),e=h}}}var Xs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);Q_(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],A=n[a.id];A.needsUpdate!==!1&&a.setValue(t,A.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Ou(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var F_=37297,U_=0;function P_(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var ku=new Yt;function N_(s){ee._getMatrix(ku,ee.workingColorSpace,s);let t=`mat3( ${ku.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(s)){case Ca:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function zu(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+P_(s.getShaderSource(t),o)}else return i}function L_(s,t){let e=N_(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function G_(s,t){let e;switch(t){case jp:e="Linear";break;case Zp:e="Reinhard";break;case qp:e="Cineon";break;case bl:e="ACESFilmic";break;case tg:e="AgX";break;case eg:e="Neutral";break;case $p:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Lo=new k;function O_(){ee.getLuminanceCoefficients(Lo);let s=Lo.x.toFixed(4),t=Lo.y.toFixed(4),e=Lo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function k_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Tr).join(`
`)}function z_(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Y_(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Tr(s){return s!==""}function Yu(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Hu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var H_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zc(s){return s.replace(H_,W_)}var V_=new Map;function W_(s,t){let e=Xt[t];if(e===void 0){let n=V_.get(t);if(n!==void 0)e=Xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Zc(e)}var J_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vu(s){return s.replace(J_,X_)}function X_(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Wu(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function K_(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===uf?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Tp?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===qn&&(t="SHADOWMAP_TYPE_VSM"),t}function j_(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case js:case Zs:t="ENVMAP_TYPE_CUBE";break;case va:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Z_(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Zs:t="ENVMAP_MODE_REFRACTION";break}return t}function q_(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ff:t="ENVMAP_BLENDING_MULTIPLY";break;case Xp:t="ENVMAP_BLENDING_MIX";break;case Kp:t="ENVMAP_BLENDING_ADD";break}return t}function $_(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function tx(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,A=K_(e),c=j_(e),l=Z_(e),h=q_(e),u=$_(e),d=k_(e),m=z_(r),g=i.createProgram(),p,f,B=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Tr).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Tr).join(`
`),f.length>0&&(f+=`
`)):(p=[Wu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+A:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Tr).join(`
`),f=[Wu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+A:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ci?"#define TONE_MAPPING":"",e.toneMapping!==Ci?Xt.tonemapping_pars_fragment:"",e.toneMapping!==Ci?G_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,L_("linearToOutputTexel",e.outputColorSpace),O_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Tr).join(`
`)),o=Zc(o),o=Yu(o,e),o=Hu(o,e),a=Zc(a),a=Yu(a,e),a=Hu(a,e),o=Vu(o),a=Vu(a),e.isRawShaderMaterial!==!0&&(B=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",e.glslVersion===ru?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ru?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let _=B+p+o,E=B+f+a,b=Ou(i,i.VERTEX_SHADER,_),S=Ou(i,i.FRAGMENT_SHADER,E);i.attachShader(g,b),i.attachShader(g,S),e.index0AttributeName!==void 0?i.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function I(P){if(s.debug.checkShaderErrors){let z=i.getProgramInfoLog(g).trim(),H=i.getShaderInfoLog(b).trim(),X=i.getShaderInfoLog(S).trim(),it=!0,W=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(it=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,b,S);else{let tt=zu(i,b,"vertex"),L=zu(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+z+`
`+tt+`
`+L)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(H===""||X==="")&&(W=!1);W&&(P.diagnostics={runnable:it,programLog:z,vertexShader:{log:H,prefix:p},fragmentShader:{log:X,prefix:f}})}i.deleteShader(b),i.deleteShader(S),D=new Xs(i,g),x=Y_(i,g)}let D;this.getUniforms=function(){return D===void 0&&I(this),D};let x;this.getAttributes=function(){return x===void 0&&I(this),x};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(g,F_)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=U_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=S,this}var ex=0,qc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new $c(t),e.set(t,n)),n}},$c=class{constructor(t){this.id=ex++,this.code=t,this.usedTimes=0}};function nx(s,t,e,n,i,r,o){let a=new sa,A=new qc,c=new Set,l=[],h=i.logarithmicDepthBuffer,u=i.vertexTextures,d=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,M,P,z,H){let X=z.fog,it=H.geometry,W=x.isMeshStandardMaterial?z.environment:null,tt=(x.isMeshStandardMaterial?e:t).get(x.envMap||W),L=tt&&tt.mapping===va?tt.image.height:null,gt=m[x.type];x.precision!==null&&(d=i.getMaxPrecision(x.precision),d!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));let dt=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,_t=dt!==void 0?dt.length:0,Rt=0;it.morphAttributes.position!==void 0&&(Rt=1),it.morphAttributes.normal!==void 0&&(Rt=2),it.morphAttributes.color!==void 0&&(Rt=3);let Kt,U,Q,R;if(gt){let ne=Un[gt];Kt=ne.vertexShader,U=ne.fragmentShader}else Kt=x.vertexShader,U=x.fragmentShader,A.update(x),Q=A.getVertexShaderID(x),R=A.getFragmentShaderID(x);let C=s.getRenderTarget(),q=s.state.buffers.depth.getReversed(),ct=H.isInstancedMesh===!0,J=H.isBatchedMesh===!0,ft=!!x.map,K=!!x.matcap,et=!!tt,v=!!x.aoMap,nt=!!x.lightMap,Z=!!x.bumpMap,ot=!!x.normalMap,N=!!x.displacementMap,F=!!x.emissiveMap,at=!!x.metalnessMap,T=!!x.roughnessMap,y=x.anisotropy>0,V=x.clearcoat>0,st=x.dispersion>0,ht=x.iridescence>0,At=x.sheen>0,Dt=x.transmission>0,xt=y&&!!x.anisotropyMap,yt=V&&!!x.clearcoatMap,Ht=V&&!!x.clearcoatNormalMap,mt=V&&!!x.clearcoatRoughnessMap,Tt=ht&&!!x.iridescenceMap,Nt=ht&&!!x.iridescenceThicknessMap,Pt=At&&!!x.sheenColorMap,bt=At&&!!x.sheenRoughnessMap,Zt=!!x.specularMap,Jt=!!x.specularColorMap,se=!!x.specularIntensityMap,G=Dt&&!!x.transmissionMap,Bt=Dt&&!!x.thicknessMap,rt=!!x.gradientMap,lt=!!x.alphaMap,vt=x.alphaTest>0,Ct=!!x.alphaHash,Vt=!!x.extensions,fe=Ci;x.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(fe=s.toneMapping);let ue={shaderID:gt,shaderType:x.type,shaderName:x.name,vertexShader:Kt,fragmentShader:U,defines:x.defines,customVertexShaderID:Q,customFragmentShaderID:R,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:J,batchingColor:J&&H._colorsTexture!==null,instancing:ct,instancingColor:ct&&H.instanceColor!==null,instancingMorph:ct&&H.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:C===null?s.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:sr,alphaToCoverage:!!x.alphaToCoverage,map:ft,matcap:K,envMap:et,envMapMode:et&&tt.mapping,envMapCubeUVHeight:L,aoMap:v,lightMap:nt,bumpMap:Z,normalMap:ot,displacementMap:u&&N,emissiveMap:F,normalMapObjectSpace:ot&&x.normalMapType===rg,normalMapTangentSpace:ot&&x.normalMapType===wf,metalnessMap:at,roughnessMap:T,anisotropy:y,anisotropyMap:xt,clearcoat:V,clearcoatMap:yt,clearcoatNormalMap:Ht,clearcoatRoughnessMap:mt,dispersion:st,iridescence:ht,iridescenceMap:Tt,iridescenceThicknessMap:Nt,sheen:At,sheenColorMap:Pt,sheenRoughnessMap:bt,specularMap:Zt,specularColorMap:Jt,specularIntensityMap:se,transmission:Dt,transmissionMap:G,thicknessMap:Bt,gradientMap:rt,opaque:x.transparent===!1&&x.blending===vi&&x.alphaToCoverage===!1,alphaMap:lt,alphaTest:vt,alphaHash:Ct,combine:x.combine,mapUv:ft&&g(x.map.channel),aoMapUv:v&&g(x.aoMap.channel),lightMapUv:nt&&g(x.lightMap.channel),bumpMapUv:Z&&g(x.bumpMap.channel),normalMapUv:ot&&g(x.normalMap.channel),displacementMapUv:N&&g(x.displacementMap.channel),emissiveMapUv:F&&g(x.emissiveMap.channel),metalnessMapUv:at&&g(x.metalnessMap.channel),roughnessMapUv:T&&g(x.roughnessMap.channel),anisotropyMapUv:xt&&g(x.anisotropyMap.channel),clearcoatMapUv:yt&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:Ht&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:mt&&g(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:bt&&g(x.sheenRoughnessMap.channel),specularMapUv:Zt&&g(x.specularMap.channel),specularColorMapUv:Jt&&g(x.specularColorMap.channel),specularIntensityMapUv:se&&g(x.specularIntensityMap.channel),transmissionMapUv:G&&g(x.transmissionMap.channel),thicknessMapUv:Bt&&g(x.thicknessMap.channel),alphaMapUv:lt&&g(x.alphaMap.channel),vertexTangents:!!it.attributes.tangent&&(ot||y),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!it.attributes.uv&&(ft||lt),fog:!!X,useFog:x.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:q,skinning:H.isSkinnedMesh===!0,morphTargets:it.morphAttributes.position!==void 0,morphNormals:it.morphAttributes.normal!==void 0,morphColors:it.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Rt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:fe,decodeVideoTexture:ft&&x.map.isVideoTexture===!0&&ee.getTransfer(x.map.colorSpace)===oe,decodeVideoTextureEmissive:F&&x.emissiveMap.isVideoTexture===!0&&ee.getTransfer(x.emissiveMap.colorSpace)===oe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ti,flipSided:x.side===ze,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Vt&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&x.extensions.multiDraw===!0||J)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ue.vertexUv1s=c.has(1),ue.vertexUv2s=c.has(2),ue.vertexUv3s=c.has(3),c.clear(),ue}function f(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)M.push(P),M.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(B(M,x),_(M,x),M.push(s.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function B(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapCubeUVHeight),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.morphAttributeCount),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function _(x,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),x.push(a.mask)}function E(x){let M=m[x.type],P;if(M){let z=Un[M];P=Wg.clone(z.uniforms)}else P=x.uniforms;return P}function b(x,M){let P;for(let z=0,H=l.length;z<H;z++){let X=l[z];if(X.cacheKey===M){P=X,++P.usedTimes;break}}return P===void 0&&(P=new tx(s,M,x,r),l.push(P)),P}function S(x){if(--x.usedTimes===0){let M=l.indexOf(x);l[M]=l[l.length-1],l.pop(),x.destroy()}}function I(x){A.remove(x)}function D(){A.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:E,acquireProgram:b,releaseProgram:S,releaseShaderCache:I,programs:l,dispose:D}}function ix(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,A){s.get(o)[a]=A}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function sx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Ju(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Xu(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(h,u,d,m,g,p){let f=s[t];return f===void 0?(f={id:h.id,object:h,geometry:u,material:d,groupOrder:m,renderOrder:h.renderOrder,z:g,group:p},s[t]=f):(f.id=h.id,f.object=h,f.geometry=u,f.material=d,f.groupOrder=m,f.renderOrder=h.renderOrder,f.z=g,f.group=p),t++,f}function a(h,u,d,m,g,p){let f=o(h,u,d,m,g,p);d.transmission>0?n.push(f):d.transparent===!0?i.push(f):e.push(f)}function A(h,u,d,m,g,p){let f=o(h,u,d,m,g,p);d.transmission>0?n.unshift(f):d.transparent===!0?i.unshift(f):e.unshift(f)}function c(h,u){e.length>1&&e.sort(h||sx),n.length>1&&n.sort(u||Ju),i.length>1&&i.sort(u||Ju)}function l(){for(let h=t,u=s.length;h<u;h++){let d=s[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:A,finish:l,sort:c}}function rx(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new Xu,s.set(n,[o])):i>=r.length?(o=new Xu,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function ox(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new Ot};break;case"SpotLight":e={position:new k,direction:new k,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new k,halfWidth:new k,halfHeight:new k};break}return s[t.id]=e,e}}}function ax(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Ax=0;function cx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function lx(s){let t=new ox,e=ax(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let i=new k,r=new ce,o=new ce;function a(c){let l=0,h=0,u=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let d=0,m=0,g=0,p=0,f=0,B=0,_=0,E=0,b=0,S=0,I=0;c.sort(cx);for(let x=0,M=c.length;x<M;x++){let P=c[x],z=P.color,H=P.intensity,X=P.distance,it=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)l+=z.r*H,h+=z.g*H,u+=z.b*H;else if(P.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(P.sh.coefficients[W],H);I++}else if(P.isDirectionalLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let tt=P.shadow,L=e.get(P);L.shadowIntensity=tt.intensity,L.shadowBias=tt.bias,L.shadowNormalBias=tt.normalBias,L.shadowRadius=tt.radius,L.shadowMapSize=tt.mapSize,n.directionalShadow[d]=L,n.directionalShadowMap[d]=it,n.directionalShadowMatrix[d]=P.shadow.matrix,B++}n.directional[d]=W,d++}else if(P.isSpotLight){let W=t.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(z).multiplyScalar(H),W.distance=X,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,n.spot[g]=W;let tt=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,tt.updateMatrices(P),P.castShadow&&S++),n.spotLightMatrix[g]=tt.matrix,P.castShadow){let L=e.get(P);L.shadowIntensity=tt.intensity,L.shadowBias=tt.bias,L.shadowNormalBias=tt.normalBias,L.shadowRadius=tt.radius,L.shadowMapSize=tt.mapSize,n.spotShadow[g]=L,n.spotShadowMap[g]=it,E++}g++}else if(P.isRectAreaLight){let W=t.get(P);W.color.copy(z).multiplyScalar(H),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),n.rectArea[p]=W,p++}else if(P.isPointLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){let tt=P.shadow,L=e.get(P);L.shadowIntensity=tt.intensity,L.shadowBias=tt.bias,L.shadowNormalBias=tt.normalBias,L.shadowRadius=tt.radius,L.shadowMapSize=tt.mapSize,L.shadowCameraNear=tt.camera.near,L.shadowCameraFar=tt.camera.far,n.pointShadow[m]=L,n.pointShadowMap[m]=it,n.pointShadowMatrix[m]=P.shadow.matrix,_++}n.point[m]=W,m++}else if(P.isHemisphereLight){let W=t.get(P);W.skyColor.copy(P.color).multiplyScalar(H),W.groundColor.copy(P.groundColor).multiplyScalar(H),n.hemi[f]=W,f++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=h,n.ambient[2]=u;let D=n.hash;(D.directionalLength!==d||D.pointLength!==m||D.spotLength!==g||D.rectAreaLength!==p||D.hemiLength!==f||D.numDirectionalShadows!==B||D.numPointShadows!==_||D.numSpotShadows!==E||D.numSpotMaps!==b||D.numLightProbes!==I)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=p,n.point.length=m,n.hemi.length=f,n.directionalShadow.length=B,n.directionalShadowMap.length=B,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=B,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=E+b-S,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=I,D.directionalLength=d,D.pointLength=m,D.spotLength=g,D.rectAreaLength=p,D.hemiLength=f,D.numDirectionalShadows=B,D.numPointShadows=_,D.numSpotShadows=E,D.numSpotMaps=b,D.numLightProbes=I,n.version=Ax++)}function A(c,l){let h=0,u=0,d=0,m=0,g=0,p=l.matrixWorldInverse;for(let f=0,B=c.length;f<B;f++){let _=c[f];if(_.isDirectionalLight){let E=n.directional[h];E.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(p),h++}else if(_.isSpotLight){let E=n.spot[d];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(p),d++}else if(_.isRectAreaLight){let E=n.rectArea[m];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(p),o.identity(),r.copy(_.matrixWorld),r.premultiply(p),o.extractRotation(r),E.halfWidth.set(_.width*.5,0,0),E.halfHeight.set(0,_.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),m++}else if(_.isPointLight){let E=n.point[u];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(p),u++}else if(_.isHemisphereLight){let E=n.hemi[g];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(p),g++}}}return{setup:a,setupView:A,state:n}}function Ku(s){let t=new lx(s),e=[],n=[];function i(l){c.camera=l,e.length=0,n.length=0}function r(l){e.push(l)}function o(l){n.push(l)}function a(){t.setup(e)}function A(l){t.setupView(e,l)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:A,pushLight:r,pushShadow:o}}function hx(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new Ku(s),t.set(i,[a])):r>=o.length?(a=new Ku(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var tl=class extends Di{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ig,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},el=class extends Di{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},ux=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function dx(s,t,e){let n=new Lr,i=new ut,r=new ut,o=new ae,a=new tl({depthPacking:sg}),A=new el,c={},l=e.maxTextureSize,h={[Ii]:ze,[ze]:Ii,[ti]:ti},u=new He({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:ux,fragmentShader:fx}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new Ye;m.setAttribute("position",new Me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new he(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uf;let f=this.type;this.render=function(S,I,D){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;let x=s.getRenderTarget(),M=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),z=s.state;z.setBlending(wi),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let H=f!==qn&&this.type===qn,X=f===qn&&this.type!==qn;for(let it=0,W=S.length;it<W;it++){let tt=S[it],L=tt.shadow;if(L===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;i.copy(L.mapSize);let gt=L.getFrameExtents();if(i.multiply(gt),r.copy(L.mapSize),(i.x>l||i.y>l)&&(i.x>l&&(r.x=Math.floor(l/gt.x),i.x=r.x*gt.x,L.mapSize.x=r.x),i.y>l&&(r.y=Math.floor(l/gt.y),i.y=r.y*gt.y,L.mapSize.y=r.y)),L.map===null||H===!0||X===!0){let _t=this.type!==qn?{minFilter:hn,magFilter:hn}:{};L.map!==null&&L.map.dispose(),L.map=new ri(i.x,i.y,_t),L.map.texture.name=tt.name+".shadowMap",L.camera.updateProjectionMatrix()}s.setRenderTarget(L.map),s.clear();let dt=L.getViewportCount();for(let _t=0;_t<dt;_t++){let Rt=L.getViewport(_t);o.set(r.x*Rt.x,r.y*Rt.y,r.x*Rt.z,r.y*Rt.w),z.viewport(o),L.updateMatrices(tt,_t),n=L.getFrustum(),E(I,D,L.camera,tt,this.type)}L.isPointLightShadow!==!0&&this.type===qn&&B(L,D),L.needsUpdate=!1}f=this.type,p.needsUpdate=!1,s.setRenderTarget(x,M,P)};function B(S,I){let D=t.update(g);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new ri(i.x,i.y)),u.uniforms.shadow_pass.value=S.map.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(I,null,D,u,g,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(I,null,D,d,g,null)}function _(S,I,D,x){let M=null,P=D.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)M=P;else if(M=D.isPointLight===!0?A:a,s.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let z=M.uuid,H=I.uuid,X=c[z];X===void 0&&(X={},c[z]=X);let it=X[H];it===void 0&&(it=M.clone(),X[H]=it,I.addEventListener("dispose",b)),M=it}if(M.visible=I.visible,M.wireframe=I.wireframe,x===qn?M.side=I.shadowSide!==null?I.shadowSide:I.side:M.side=I.shadowSide!==null?I.shadowSide:h[I.side],M.alphaMap=I.alphaMap,M.alphaTest=I.alphaTest,M.map=I.map,M.clipShadows=I.clipShadows,M.clippingPlanes=I.clippingPlanes,M.clipIntersection=I.clipIntersection,M.displacementMap=I.displacementMap,M.displacementScale=I.displacementScale,M.displacementBias=I.displacementBias,M.wireframeLinewidth=I.wireframeLinewidth,M.linewidth=I.linewidth,D.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let z=s.properties.get(M);z.light=D}return M}function E(S,I,D,x,M){if(S.visible===!1)return;if(S.layers.test(I.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===qn)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,S.matrixWorld);let H=t.update(S),X=S.material;if(Array.isArray(X)){let it=H.groups;for(let W=0,tt=it.length;W<tt;W++){let L=it[W],gt=X[L.materialIndex];if(gt&&gt.visible){let dt=_(S,gt,x,M);S.onBeforeShadow(s,S,I,D,H,dt,L),s.renderBufferDirect(D,null,H,dt,S,L),S.onAfterShadow(s,S,I,D,H,dt,L)}}}else if(X.visible){let it=_(S,X,x,M);S.onBeforeShadow(s,S,I,D,H,it,null),s.renderBufferDirect(D,null,H,it,S,null),S.onAfterShadow(s,S,I,D,H,it,null)}}let z=S.children;for(let H=0,X=z.length;H<X;H++)E(z[H],I,D,x,M)}function b(S){S.target.removeEventListener("dispose",b);for(let D in c){let x=c[D],M=S.target.uuid;M in x&&(x[M].dispose(),delete x[M])}}}var px={[rc]:oc,[ac]:lc,[Ac]:hc,[Ks]:cc,[oc]:rc,[lc]:ac,[hc]:Ac,[cc]:Ks};function gx(s,t){function e(){let G=!1,Bt=new ae,rt=null,lt=new ae(0,0,0,0);return{setMask:function(vt){rt!==vt&&!G&&(s.colorMask(vt,vt,vt,vt),rt=vt)},setLocked:function(vt){G=vt},setClear:function(vt,Ct,Vt,fe,ue){ue===!0&&(vt*=fe,Ct*=fe,Vt*=fe),Bt.set(vt,Ct,Vt,fe),lt.equals(Bt)===!1&&(s.clearColor(vt,Ct,Vt,fe),lt.copy(Bt))},reset:function(){G=!1,rt=null,lt.set(-1,0,0,0)}}}function n(){let G=!1,Bt=!1,rt=null,lt=null,vt=null;return{setReversed:function(Ct){if(Bt!==Ct){let Vt=t.get("EXT_clip_control");Bt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT);let fe=vt;vt=null,this.setClear(fe)}Bt=Ct},getReversed:function(){return Bt},setTest:function(Ct){Ct?C(s.DEPTH_TEST):q(s.DEPTH_TEST)},setMask:function(Ct){rt!==Ct&&!G&&(s.depthMask(Ct),rt=Ct)},setFunc:function(Ct){if(Bt&&(Ct=px[Ct]),lt!==Ct){switch(Ct){case rc:s.depthFunc(s.NEVER);break;case oc:s.depthFunc(s.ALWAYS);break;case ac:s.depthFunc(s.LESS);break;case Ks:s.depthFunc(s.LEQUAL);break;case Ac:s.depthFunc(s.EQUAL);break;case cc:s.depthFunc(s.GEQUAL);break;case lc:s.depthFunc(s.GREATER);break;case hc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}lt=Ct}},setLocked:function(Ct){G=Ct},setClear:function(Ct){vt!==Ct&&(Bt&&(Ct=1-Ct),s.clearDepth(Ct),vt=Ct)},reset:function(){G=!1,rt=null,lt=null,vt=null,Bt=!1}}}function i(){let G=!1,Bt=null,rt=null,lt=null,vt=null,Ct=null,Vt=null,fe=null,ue=null;return{setTest:function(ne){G||(ne?C(s.STENCIL_TEST):q(s.STENCIL_TEST))},setMask:function(ne){Bt!==ne&&!G&&(s.stencilMask(ne),Bt=ne)},setFunc:function(ne,Ve,rn){(rt!==ne||lt!==Ve||vt!==rn)&&(s.stencilFunc(ne,Ve,rn),rt=ne,lt=Ve,vt=rn)},setOp:function(ne,Ve,rn){(Ct!==ne||Vt!==Ve||fe!==rn)&&(s.stencilOp(ne,Ve,rn),Ct=ne,Vt=Ve,fe=rn)},setLocked:function(ne){G=ne},setClear:function(ne){ue!==ne&&(s.clearStencil(ne),ue=ne)},reset:function(){G=!1,Bt=null,rt=null,lt=null,vt=null,Ct=null,Vt=null,fe=null,ue=null}}}let r=new e,o=new n,a=new i,A=new WeakMap,c=new WeakMap,l={},h={},u=new WeakMap,d=[],m=null,g=!1,p=null,f=null,B=null,_=null,E=null,b=null,S=null,I=new Ot(0,0,0),D=0,x=!1,M=null,P=null,z=null,H=null,X=null,it=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,tt=0,L=s.getParameter(s.VERSION);L.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(L)[1]),W=tt>=1):L.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),W=tt>=2);let gt=null,dt={},_t=s.getParameter(s.SCISSOR_BOX),Rt=s.getParameter(s.VIEWPORT),Kt=new ae().fromArray(_t),U=new ae().fromArray(Rt);function Q(G,Bt,rt,lt){let vt=new Uint8Array(4),Ct=s.createTexture();s.bindTexture(G,Ct),s.texParameteri(G,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(G,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Vt=0;Vt<rt;Vt++)G===s.TEXTURE_3D||G===s.TEXTURE_2D_ARRAY?s.texImage3D(Bt,0,s.RGBA,1,1,lt,0,s.RGBA,s.UNSIGNED_BYTE,vt):s.texImage2D(Bt+Vt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,vt);return Ct}let R={};R[s.TEXTURE_2D]=Q(s.TEXTURE_2D,s.TEXTURE_2D,1),R[s.TEXTURE_CUBE_MAP]=Q(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),R[s.TEXTURE_2D_ARRAY]=Q(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),R[s.TEXTURE_3D]=Q(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),C(s.DEPTH_TEST),o.setFunc(Ks),Z(!1),ot(Zh),C(s.CULL_FACE),v(wi);function C(G){l[G]!==!0&&(s.enable(G),l[G]=!0)}function q(G){l[G]!==!1&&(s.disable(G),l[G]=!1)}function ct(G,Bt){return h[G]!==Bt?(s.bindFramebuffer(G,Bt),h[G]=Bt,G===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=Bt),G===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=Bt),!0):!1}function J(G,Bt){let rt=d,lt=!1;if(G){rt=u.get(Bt),rt===void 0&&(rt=[],u.set(Bt,rt));let vt=G.textures;if(rt.length!==vt.length||rt[0]!==s.COLOR_ATTACHMENT0){for(let Ct=0,Vt=vt.length;Ct<Vt;Ct++)rt[Ct]=s.COLOR_ATTACHMENT0+Ct;rt.length=vt.length,lt=!0}}else rt[0]!==s.BACK&&(rt[0]=s.BACK,lt=!0);lt&&s.drawBuffers(rt)}function ft(G){return m!==G?(s.useProgram(G),m=G,!0):!1}let K={[os]:s.FUNC_ADD,[Rp]:s.FUNC_SUBTRACT,[Dp]:s.FUNC_REVERSE_SUBTRACT};K[Qp]=s.MIN,K[Fp]=s.MAX;let et={[Up]:s.ZERO,[Pp]:s.ONE,[Np]:s.SRC_COLOR,[ic]:s.SRC_ALPHA,[Yp]:s.SRC_ALPHA_SATURATE,[kp]:s.DST_COLOR,[Gp]:s.DST_ALPHA,[Lp]:s.ONE_MINUS_SRC_COLOR,[sc]:s.ONE_MINUS_SRC_ALPHA,[zp]:s.ONE_MINUS_DST_COLOR,[Op]:s.ONE_MINUS_DST_ALPHA,[Hp]:s.CONSTANT_COLOR,[Vp]:s.ONE_MINUS_CONSTANT_COLOR,[Wp]:s.CONSTANT_ALPHA,[Jp]:s.ONE_MINUS_CONSTANT_ALPHA};function v(G,Bt,rt,lt,vt,Ct,Vt,fe,ue,ne){if(G===wi){g===!0&&(q(s.BLEND),g=!1);return}if(g===!1&&(C(s.BLEND),g=!0),G!==bp){if(G!==p||ne!==x){if((f!==os||E!==os)&&(s.blendEquation(s.FUNC_ADD),f=os,E=os),ne)switch(G){case vi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Zo:s.blendFunc(s.ONE,s.ONE);break;case qh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case $h:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case vi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Zo:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case qh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case $h:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}B=null,_=null,b=null,S=null,I.set(0,0,0),D=0,p=G,x=ne}return}vt=vt||Bt,Ct=Ct||rt,Vt=Vt||lt,(Bt!==f||vt!==E)&&(s.blendEquationSeparate(K[Bt],K[vt]),f=Bt,E=vt),(rt!==B||lt!==_||Ct!==b||Vt!==S)&&(s.blendFuncSeparate(et[rt],et[lt],et[Ct],et[Vt]),B=rt,_=lt,b=Ct,S=Vt),(fe.equals(I)===!1||ue!==D)&&(s.blendColor(fe.r,fe.g,fe.b,ue),I.copy(fe),D=ue),p=G,x=!1}function nt(G,Bt){G.side===ti?q(s.CULL_FACE):C(s.CULL_FACE);let rt=G.side===ze;Bt&&(rt=!rt),Z(rt),G.blending===vi&&G.transparent===!1?v(wi):v(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let lt=G.stencilWrite;a.setTest(lt),lt&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),F(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?C(s.SAMPLE_ALPHA_TO_COVERAGE):q(s.SAMPLE_ALPHA_TO_COVERAGE)}function Z(G){M!==G&&(G?s.frontFace(s.CW):s.frontFace(s.CCW),M=G)}function ot(G){G!==Sp?(C(s.CULL_FACE),G!==P&&(G===Zh?s.cullFace(s.BACK):G===Ip?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):q(s.CULL_FACE),P=G}function N(G){G!==z&&(W&&s.lineWidth(G),z=G)}function F(G,Bt,rt){G?(C(s.POLYGON_OFFSET_FILL),(H!==Bt||X!==rt)&&(s.polygonOffset(Bt,rt),H=Bt,X=rt)):q(s.POLYGON_OFFSET_FILL)}function at(G){G?C(s.SCISSOR_TEST):q(s.SCISSOR_TEST)}function T(G){G===void 0&&(G=s.TEXTURE0+it-1),gt!==G&&(s.activeTexture(G),gt=G)}function y(G,Bt,rt){rt===void 0&&(gt===null?rt=s.TEXTURE0+it-1:rt=gt);let lt=dt[rt];lt===void 0&&(lt={type:void 0,texture:void 0},dt[rt]=lt),(lt.type!==G||lt.texture!==Bt)&&(gt!==rt&&(s.activeTexture(rt),gt=rt),s.bindTexture(G,Bt||R[G]),lt.type=G,lt.texture=Bt)}function V(){let G=dt[gt];G!==void 0&&G.type!==void 0&&(s.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function st(){try{s.compressedTexImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ht(){try{s.compressedTexImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function At(){try{s.texSubImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Dt(){try{s.texSubImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function xt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function yt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ht(){try{s.texStorage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function mt(){try{s.texStorage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Tt(){try{s.texImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Nt(){try{s.texImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Pt(G){Kt.equals(G)===!1&&(s.scissor(G.x,G.y,G.z,G.w),Kt.copy(G))}function bt(G){U.equals(G)===!1&&(s.viewport(G.x,G.y,G.z,G.w),U.copy(G))}function Zt(G,Bt){let rt=c.get(Bt);rt===void 0&&(rt=new WeakMap,c.set(Bt,rt));let lt=rt.get(G);lt===void 0&&(lt=s.getUniformBlockIndex(Bt,G.name),rt.set(G,lt))}function Jt(G,Bt){let lt=c.get(Bt).get(G);A.get(Bt)!==lt&&(s.uniformBlockBinding(Bt,lt,G.__bindingPointIndex),A.set(Bt,lt))}function se(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),l={},gt=null,dt={},h={},u=new WeakMap,d=[],m=null,g=!1,p=null,f=null,B=null,_=null,E=null,b=null,S=null,I=new Ot(0,0,0),D=0,x=!1,M=null,P=null,z=null,H=null,X=null,Kt.set(0,0,s.canvas.width,s.canvas.height),U.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:C,disable:q,bindFramebuffer:ct,drawBuffers:J,useProgram:ft,setBlending:v,setMaterial:nt,setFlipSided:Z,setCullFace:ot,setLineWidth:N,setPolygonOffset:F,setScissorTest:at,activeTexture:T,bindTexture:y,unbindTexture:V,compressedTexImage2D:st,compressedTexImage3D:ht,texImage2D:Tt,texImage3D:Nt,updateUBOMapping:Zt,uniformBlockBinding:Jt,texStorage2D:Ht,texStorage3D:mt,texSubImage2D:At,texSubImage3D:Dt,compressedTexSubImage2D:xt,compressedTexSubImage3D:yt,scissor:Pt,viewport:bt,reset:se}}function ju(s,t,e,n){let i=mx(n);switch(e){case Ef:return s*t;case xf:return s*t;case Mf:return s*t*2;case Fl:return s*t/i.components*i.byteLength;case Ul:return s*t/i.components*i.byteLength;case yf:return s*t*2/i.components*i.byteLength;case Pl:return s*t*2/i.components*i.byteLength;case _f:return s*t*3/i.components*i.byteLength;case Sn:return s*t*4/i.components*i.byteLength;case Nl:return s*t*4/i.components*i.byteLength;case Wo:case Jo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Xo:case Ko:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case mc:case _c:return Math.max(s,16)*Math.max(t,8)/4;case gc:case Ec:return Math.max(s,8)*Math.max(t,8)/2;case xc:case Mc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case yc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Bc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case wc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case vc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case bc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Rc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Qc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Fc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Uc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Pc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case jo:case Nc:case Lc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Bf:case Gc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Oc:case kc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function mx(s){switch(s){case si:case pf:return{byteLength:1,components:1};case Ur:case gf:case Zr:return{byteLength:2,components:1};case Dl:case Ql:return{byteLength:2,components:4};case hs:case Rl:case Nn:return{byteLength:4,components:1};case mf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Ex(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,A=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,l=new WeakMap,h,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,y){return d?new OffscreenCanvas(T,y):ta("canvas")}function g(T,y,V){let st=1,ht=at(T);if((ht.width>V||ht.height>V)&&(st=V/Math.max(ht.width,ht.height)),st<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let At=Math.floor(st*ht.width),Dt=Math.floor(st*ht.height);h===void 0&&(h=m(At,Dt));let xt=y?m(At,Dt):h;return xt.width=At,xt.height=Dt,xt.getContext("2d").drawImage(T,0,0,At,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+At+"x"+Dt+")."),xt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),T;return T}function p(T){return T.generateMipmaps}function f(T){s.generateMipmap(T)}function B(T){return T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?s.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(T,y,V,st,ht=!1){if(T!==null){if(s[T]!==void 0)return s[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let At=y;if(y===s.RED&&(V===s.FLOAT&&(At=s.R32F),V===s.HALF_FLOAT&&(At=s.R16F),V===s.UNSIGNED_BYTE&&(At=s.R8)),y===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(At=s.R8UI),V===s.UNSIGNED_SHORT&&(At=s.R16UI),V===s.UNSIGNED_INT&&(At=s.R32UI),V===s.BYTE&&(At=s.R8I),V===s.SHORT&&(At=s.R16I),V===s.INT&&(At=s.R32I)),y===s.RG&&(V===s.FLOAT&&(At=s.RG32F),V===s.HALF_FLOAT&&(At=s.RG16F),V===s.UNSIGNED_BYTE&&(At=s.RG8)),y===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(At=s.RG8UI),V===s.UNSIGNED_SHORT&&(At=s.RG16UI),V===s.UNSIGNED_INT&&(At=s.RG32UI),V===s.BYTE&&(At=s.RG8I),V===s.SHORT&&(At=s.RG16I),V===s.INT&&(At=s.RG32I)),y===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(At=s.RGB8UI),V===s.UNSIGNED_SHORT&&(At=s.RGB16UI),V===s.UNSIGNED_INT&&(At=s.RGB32UI),V===s.BYTE&&(At=s.RGB8I),V===s.SHORT&&(At=s.RGB16I),V===s.INT&&(At=s.RGB32I)),y===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(At=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(At=s.RGBA16UI),V===s.UNSIGNED_INT&&(At=s.RGBA32UI),V===s.BYTE&&(At=s.RGBA8I),V===s.SHORT&&(At=s.RGBA16I),V===s.INT&&(At=s.RGBA32I)),y===s.RGB&&V===s.UNSIGNED_INT_5_9_9_9_REV&&(At=s.RGB9_E5),y===s.RGBA){let Dt=ht?Ca:ee.getTransfer(st);V===s.FLOAT&&(At=s.RGBA32F),V===s.HALF_FLOAT&&(At=s.RGBA16F),V===s.UNSIGNED_BYTE&&(At=Dt===oe?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT_4_4_4_4&&(At=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(At=s.RGB5_A1)}return(At===s.R16F||At===s.R32F||At===s.RG16F||At===s.RG32F||At===s.RGBA16F||At===s.RGBA32F)&&t.get("EXT_color_buffer_float"),At}function E(T,y){let V;return T?y===null||y===hs||y===qs?V=s.DEPTH24_STENCIL8:y===Nn?V=s.DEPTH32F_STENCIL8:y===Ur&&(V=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===hs||y===qs?V=s.DEPTH_COMPONENT24:y===Nn?V=s.DEPTH_COMPONENT32F:y===Ur&&(V=s.DEPTH_COMPONENT16),V}function b(T,y){return p(T)===!0||T.isFramebufferTexture&&T.minFilter!==hn&&T.minFilter!==Pn?Math.log2(Math.max(y.width,y.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?y.mipmaps.length:1}function S(T){let y=T.target;y.removeEventListener("dispose",S),D(y),y.isVideoTexture&&l.delete(y)}function I(T){let y=T.target;y.removeEventListener("dispose",I),M(y)}function D(T){let y=n.get(T);if(y.__webglInit===void 0)return;let V=T.source,st=u.get(V);if(st){let ht=st[y.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&x(T),Object.keys(st).length===0&&u.delete(V)}n.remove(T)}function x(T){let y=n.get(T);s.deleteTexture(y.__webglTexture);let V=T.source,st=u.get(V);delete st[y.__cacheKey],o.memory.textures--}function M(T){let y=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(y.__webglFramebuffer[st]))for(let ht=0;ht<y.__webglFramebuffer[st].length;ht++)s.deleteFramebuffer(y.__webglFramebuffer[st][ht]);else s.deleteFramebuffer(y.__webglFramebuffer[st]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[st])}else{if(Array.isArray(y.__webglFramebuffer))for(let st=0;st<y.__webglFramebuffer.length;st++)s.deleteFramebuffer(y.__webglFramebuffer[st]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let st=0;st<y.__webglColorRenderbuffer.length;st++)y.__webglColorRenderbuffer[st]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[st]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let V=T.textures;for(let st=0,ht=V.length;st<ht;st++){let At=n.get(V[st]);At.__webglTexture&&(s.deleteTexture(At.__webglTexture),o.memory.textures--),n.remove(V[st])}n.remove(T)}let P=0;function z(){P=0}function H(){let T=P;return T>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+i.maxTextures),P+=1,T}function X(T){let y=[];return y.push(T.wrapS),y.push(T.wrapT),y.push(T.wrapR||0),y.push(T.magFilter),y.push(T.minFilter),y.push(T.anisotropy),y.push(T.internalFormat),y.push(T.format),y.push(T.type),y.push(T.generateMipmaps),y.push(T.premultiplyAlpha),y.push(T.flipY),y.push(T.unpackAlignment),y.push(T.colorSpace),y.join()}function it(T,y){let V=n.get(T);if(T.isVideoTexture&&N(T),T.isRenderTargetTexture===!1&&T.version>0&&V.__version!==T.version){let st=T.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{U(V,T,y);return}}e.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+y)}function W(T,y){let V=n.get(T);if(T.version>0&&V.__version!==T.version){U(V,T,y);return}e.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+y)}function tt(T,y){let V=n.get(T);if(T.version>0&&V.__version!==T.version){U(V,T,y);return}e.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+y)}function L(T,y){let V=n.get(T);if(T.version>0&&V.__version!==T.version){Q(V,T,y);return}e.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+y)}let gt={[dc]:s.REPEAT,[cs]:s.CLAMP_TO_EDGE,[pc]:s.MIRRORED_REPEAT},dt={[hn]:s.NEAREST,[ng]:s.NEAREST_MIPMAP_NEAREST,[Eo]:s.NEAREST_MIPMAP_LINEAR,[Pn]:s.LINEAR,[wA]:s.LINEAR_MIPMAP_NEAREST,[ls]:s.LINEAR_MIPMAP_LINEAR},_t={[og]:s.NEVER,[ug]:s.ALWAYS,[ag]:s.LESS,[vf]:s.LEQUAL,[Ag]:s.EQUAL,[hg]:s.GEQUAL,[cg]:s.GREATER,[lg]:s.NOTEQUAL};function Rt(T,y){if(y.type===Nn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===Pn||y.magFilter===wA||y.magFilter===Eo||y.magFilter===ls||y.minFilter===Pn||y.minFilter===wA||y.minFilter===Eo||y.minFilter===ls)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(T,s.TEXTURE_WRAP_S,gt[y.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,gt[y.wrapT]),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,gt[y.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,dt[y.magFilter]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,dt[y.minFilter]),y.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,_t[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===hn||y.minFilter!==Eo&&y.minFilter!==ls||y.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");s.texParameterf(T,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Kt(T,y){let V=!1;T.__webglInit===void 0&&(T.__webglInit=!0,y.addEventListener("dispose",S));let st=y.source,ht=u.get(st);ht===void 0&&(ht={},u.set(st,ht));let At=X(y);if(At!==T.__cacheKey){ht[At]===void 0&&(ht[At]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,V=!0),ht[At].usedTimes++;let Dt=ht[T.__cacheKey];Dt!==void 0&&(ht[T.__cacheKey].usedTimes--,Dt.usedTimes===0&&x(y)),T.__cacheKey=At,T.__webglTexture=ht[At].texture}return V}function U(T,y,V){let st=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(st=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(st=s.TEXTURE_3D);let ht=Kt(T,y),At=y.source;e.bindTexture(st,T.__webglTexture,s.TEXTURE0+V);let Dt=n.get(At);if(At.version!==Dt.__version||ht===!0){e.activeTexture(s.TEXTURE0+V);let xt=ee.getPrimaries(ee.workingColorSpace),yt=y.colorSpace===Bi?null:ee.getPrimaries(y.colorSpace),Ht=y.colorSpace===Bi||xt===yt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht);let mt=g(y.image,!1,i.maxTextureSize);mt=F(y,mt);let Tt=r.convert(y.format,y.colorSpace),Nt=r.convert(y.type),Pt=_(y.internalFormat,Tt,Nt,y.colorSpace,y.isVideoTexture);Rt(st,y);let bt,Zt=y.mipmaps,Jt=y.isVideoTexture!==!0,se=Dt.__version===void 0||ht===!0,G=At.dataReady,Bt=b(y,mt);if(y.isDepthTexture)Pt=E(y.format===$s,y.type),se&&(Jt?e.texStorage2D(s.TEXTURE_2D,1,Pt,mt.width,mt.height):e.texImage2D(s.TEXTURE_2D,0,Pt,mt.width,mt.height,0,Tt,Nt,null));else if(y.isDataTexture)if(Zt.length>0){Jt&&se&&e.texStorage2D(s.TEXTURE_2D,Bt,Pt,Zt[0].width,Zt[0].height);for(let rt=0,lt=Zt.length;rt<lt;rt++)bt=Zt[rt],Jt?G&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,bt.width,bt.height,Tt,Nt,bt.data):e.texImage2D(s.TEXTURE_2D,rt,Pt,bt.width,bt.height,0,Tt,Nt,bt.data);y.generateMipmaps=!1}else Jt?(se&&e.texStorage2D(s.TEXTURE_2D,Bt,Pt,mt.width,mt.height),G&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,mt.width,mt.height,Tt,Nt,mt.data)):e.texImage2D(s.TEXTURE_2D,0,Pt,mt.width,mt.height,0,Tt,Nt,mt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Jt&&se&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Bt,Pt,Zt[0].width,Zt[0].height,mt.depth);for(let rt=0,lt=Zt.length;rt<lt;rt++)if(bt=Zt[rt],y.format!==Sn)if(Tt!==null)if(Jt){if(G)if(y.layerUpdates.size>0){let vt=ju(bt.width,bt.height,y.format,y.type);for(let Ct of y.layerUpdates){let Vt=bt.data.subarray(Ct*vt/bt.data.BYTES_PER_ELEMENT,(Ct+1)*vt/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,Ct,bt.width,bt.height,1,Tt,Vt)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,0,bt.width,bt.height,mt.depth,Tt,bt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,rt,Pt,bt.width,bt.height,mt.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Jt?G&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,0,bt.width,bt.height,mt.depth,Tt,Nt,bt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,rt,Pt,bt.width,bt.height,mt.depth,0,Tt,Nt,bt.data)}else{Jt&&se&&e.texStorage2D(s.TEXTURE_2D,Bt,Pt,Zt[0].width,Zt[0].height);for(let rt=0,lt=Zt.length;rt<lt;rt++)bt=Zt[rt],y.format!==Sn?Tt!==null?Jt?G&&e.compressedTexSubImage2D(s.TEXTURE_2D,rt,0,0,bt.width,bt.height,Tt,bt.data):e.compressedTexImage2D(s.TEXTURE_2D,rt,Pt,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Jt?G&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,bt.width,bt.height,Tt,Nt,bt.data):e.texImage2D(s.TEXTURE_2D,rt,Pt,bt.width,bt.height,0,Tt,Nt,bt.data)}else if(y.isDataArrayTexture)if(Jt){if(se&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Bt,Pt,mt.width,mt.height,mt.depth),G)if(y.layerUpdates.size>0){let rt=ju(mt.width,mt.height,y.format,y.type);for(let lt of y.layerUpdates){let vt=mt.data.subarray(lt*rt/mt.data.BYTES_PER_ELEMENT,(lt+1)*rt/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,lt,mt.width,mt.height,1,Tt,Nt,vt)}y.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Tt,Nt,mt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Pt,mt.width,mt.height,mt.depth,0,Tt,Nt,mt.data);else if(y.isData3DTexture)Jt?(se&&e.texStorage3D(s.TEXTURE_3D,Bt,Pt,mt.width,mt.height,mt.depth),G&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Tt,Nt,mt.data)):e.texImage3D(s.TEXTURE_3D,0,Pt,mt.width,mt.height,mt.depth,0,Tt,Nt,mt.data);else if(y.isFramebufferTexture){if(se)if(Jt)e.texStorage2D(s.TEXTURE_2D,Bt,Pt,mt.width,mt.height);else{let rt=mt.width,lt=mt.height;for(let vt=0;vt<Bt;vt++)e.texImage2D(s.TEXTURE_2D,vt,Pt,rt,lt,0,Tt,Nt,null),rt>>=1,lt>>=1}}else if(Zt.length>0){if(Jt&&se){let rt=at(Zt[0]);e.texStorage2D(s.TEXTURE_2D,Bt,Pt,rt.width,rt.height)}for(let rt=0,lt=Zt.length;rt<lt;rt++)bt=Zt[rt],Jt?G&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,Tt,Nt,bt):e.texImage2D(s.TEXTURE_2D,rt,Pt,Tt,Nt,bt);y.generateMipmaps=!1}else if(Jt){if(se){let rt=at(mt);e.texStorage2D(s.TEXTURE_2D,Bt,Pt,rt.width,rt.height)}G&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Tt,Nt,mt)}else e.texImage2D(s.TEXTURE_2D,0,Pt,Tt,Nt,mt);p(y)&&f(st),Dt.__version=At.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function Q(T,y,V){if(y.image.length!==6)return;let st=Kt(T,y),ht=y.source;e.bindTexture(s.TEXTURE_CUBE_MAP,T.__webglTexture,s.TEXTURE0+V);let At=n.get(ht);if(ht.version!==At.__version||st===!0){e.activeTexture(s.TEXTURE0+V);let Dt=ee.getPrimaries(ee.workingColorSpace),xt=y.colorSpace===Bi?null:ee.getPrimaries(y.colorSpace),yt=y.colorSpace===Bi||Dt===xt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let Ht=y.isCompressedTexture||y.image[0].isCompressedTexture,mt=y.image[0]&&y.image[0].isDataTexture,Tt=[];for(let lt=0;lt<6;lt++)!Ht&&!mt?Tt[lt]=g(y.image[lt],!0,i.maxCubemapSize):Tt[lt]=mt?y.image[lt].image:y.image[lt],Tt[lt]=F(y,Tt[lt]);let Nt=Tt[0],Pt=r.convert(y.format,y.colorSpace),bt=r.convert(y.type),Zt=_(y.internalFormat,Pt,bt,y.colorSpace),Jt=y.isVideoTexture!==!0,se=At.__version===void 0||st===!0,G=ht.dataReady,Bt=b(y,Nt);Rt(s.TEXTURE_CUBE_MAP,y);let rt;if(Ht){Jt&&se&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Bt,Zt,Nt.width,Nt.height);for(let lt=0;lt<6;lt++){rt=Tt[lt].mipmaps;for(let vt=0;vt<rt.length;vt++){let Ct=rt[vt];y.format!==Sn?Pt!==null?Jt?G&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,vt,0,0,Ct.width,Ct.height,Pt,Ct.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,vt,Zt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Jt?G&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,vt,0,0,Ct.width,Ct.height,Pt,bt,Ct.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,vt,Zt,Ct.width,Ct.height,0,Pt,bt,Ct.data)}}}else{if(rt=y.mipmaps,Jt&&se){rt.length>0&&Bt++;let lt=at(Tt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Bt,Zt,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(mt){Jt?G&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Tt[lt].width,Tt[lt].height,Pt,bt,Tt[lt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Zt,Tt[lt].width,Tt[lt].height,0,Pt,bt,Tt[lt].data);for(let vt=0;vt<rt.length;vt++){let Vt=rt[vt].image[lt].image;Jt?G&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,vt+1,0,0,Vt.width,Vt.height,Pt,bt,Vt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,vt+1,Zt,Vt.width,Vt.height,0,Pt,bt,Vt.data)}}else{Jt?G&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Pt,bt,Tt[lt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Zt,Pt,bt,Tt[lt]);for(let vt=0;vt<rt.length;vt++){let Ct=rt[vt];Jt?G&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,vt+1,0,0,Pt,bt,Ct.image[lt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,vt+1,Zt,Pt,bt,Ct.image[lt])}}}p(y)&&f(s.TEXTURE_CUBE_MAP),At.__version=ht.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function R(T,y,V,st,ht,At){let Dt=r.convert(V.format,V.colorSpace),xt=r.convert(V.type),yt=_(V.internalFormat,Dt,xt,V.colorSpace),Ht=n.get(y),mt=n.get(V);if(mt.__renderTarget=y,!Ht.__hasExternalTextures){let Tt=Math.max(1,y.width>>At),Nt=Math.max(1,y.height>>At);ht===s.TEXTURE_3D||ht===s.TEXTURE_2D_ARRAY?e.texImage3D(ht,At,yt,Tt,Nt,y.depth,0,Dt,xt,null):e.texImage2D(ht,At,yt,Tt,Nt,0,Dt,xt,null)}e.bindFramebuffer(s.FRAMEBUFFER,T),ot(y)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,st,ht,mt.__webglTexture,0,Z(y)):(ht===s.TEXTURE_2D||ht>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,st,ht,mt.__webglTexture,At),e.bindFramebuffer(s.FRAMEBUFFER,null)}function C(T,y,V){if(s.bindRenderbuffer(s.RENDERBUFFER,T),y.depthBuffer){let st=y.depthTexture,ht=st&&st.isDepthTexture?st.type:null,At=E(y.stencilBuffer,ht),Dt=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=Z(y);ot(y)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xt,At,y.width,y.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,xt,At,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,At,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Dt,s.RENDERBUFFER,T)}else{let st=y.textures;for(let ht=0;ht<st.length;ht++){let At=st[ht],Dt=r.convert(At.format,At.colorSpace),xt=r.convert(At.type),yt=_(At.internalFormat,Dt,xt,At.colorSpace),Ht=Z(y);V&&ot(y)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ht,yt,y.width,y.height):ot(y)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ht,yt,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,yt,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function q(T,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,T),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let st=n.get(y.depthTexture);st.__renderTarget=y,(!st.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),it(y.depthTexture,0);let ht=st.__webglTexture,At=Z(y);if(y.depthTexture.format===Ws)ot(y)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ht,0,At):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ht,0);else if(y.depthTexture.format===$s)ot(y)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ht,0,At):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ht,0);else throw new Error("Unknown depthTexture format")}function ct(T){let y=n.get(T),V=T.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==T.depthTexture){let st=T.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),st){let ht=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,st.removeEventListener("dispose",ht)};st.addEventListener("dispose",ht),y.__depthDisposeCallback=ht}y.__boundDepthTexture=st}if(T.depthTexture&&!y.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");q(y.__webglFramebuffer,T)}else if(V){y.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[st]),y.__webglDepthbuffer[st]===void 0)y.__webglDepthbuffer[st]=s.createRenderbuffer(),C(y.__webglDepthbuffer[st],T,!1);else{let ht=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,At=y.__webglDepthbuffer[st];s.bindRenderbuffer(s.RENDERBUFFER,At),s.framebufferRenderbuffer(s.FRAMEBUFFER,ht,s.RENDERBUFFER,At)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),C(y.__webglDepthbuffer,T,!1);else{let st=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ht),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,ht)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function J(T,y,V){let st=n.get(T);y!==void 0&&R(st.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&ct(T)}function ft(T){let y=T.texture,V=n.get(T),st=n.get(y);T.addEventListener("dispose",I);let ht=T.textures,At=T.isWebGLCubeRenderTarget===!0,Dt=ht.length>1;if(Dt||(st.__webglTexture===void 0&&(st.__webglTexture=s.createTexture()),st.__version=y.version,o.memory.textures++),At){V.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(y.mipmaps&&y.mipmaps.length>0){V.__webglFramebuffer[xt]=[];for(let yt=0;yt<y.mipmaps.length;yt++)V.__webglFramebuffer[xt][yt]=s.createFramebuffer()}else V.__webglFramebuffer[xt]=s.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){V.__webglFramebuffer=[];for(let xt=0;xt<y.mipmaps.length;xt++)V.__webglFramebuffer[xt]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(Dt)for(let xt=0,yt=ht.length;xt<yt;xt++){let Ht=n.get(ht[xt]);Ht.__webglTexture===void 0&&(Ht.__webglTexture=s.createTexture(),o.memory.textures++)}if(T.samples>0&&ot(T)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let xt=0;xt<ht.length;xt++){let yt=ht[xt];V.__webglColorRenderbuffer[xt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[xt]);let Ht=r.convert(yt.format,yt.colorSpace),mt=r.convert(yt.type),Tt=_(yt.internalFormat,Ht,mt,yt.colorSpace,T.isXRRenderTarget===!0),Nt=Z(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,Nt,Tt,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,V.__webglColorRenderbuffer[xt])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),C(V.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(At){e.bindTexture(s.TEXTURE_CUBE_MAP,st.__webglTexture),Rt(s.TEXTURE_CUBE_MAP,y);for(let xt=0;xt<6;xt++)if(y.mipmaps&&y.mipmaps.length>0)for(let yt=0;yt<y.mipmaps.length;yt++)R(V.__webglFramebuffer[xt][yt],T,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,yt);else R(V.__webglFramebuffer[xt],T,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);p(y)&&f(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let xt=0,yt=ht.length;xt<yt;xt++){let Ht=ht[xt],mt=n.get(Ht);e.bindTexture(s.TEXTURE_2D,mt.__webglTexture),Rt(s.TEXTURE_2D,Ht),R(V.__webglFramebuffer,T,Ht,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,0),p(Ht)&&f(s.TEXTURE_2D)}e.unbindTexture()}else{let xt=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(xt=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(xt,st.__webglTexture),Rt(xt,y),y.mipmaps&&y.mipmaps.length>0)for(let yt=0;yt<y.mipmaps.length;yt++)R(V.__webglFramebuffer[yt],T,y,s.COLOR_ATTACHMENT0,xt,yt);else R(V.__webglFramebuffer,T,y,s.COLOR_ATTACHMENT0,xt,0);p(y)&&f(xt),e.unbindTexture()}T.depthBuffer&&ct(T)}function K(T){let y=T.textures;for(let V=0,st=y.length;V<st;V++){let ht=y[V];if(p(ht)){let At=B(T),Dt=n.get(ht).__webglTexture;e.bindTexture(At,Dt),f(At),e.unbindTexture()}}}let et=[],v=[];function nt(T){if(T.samples>0){if(ot(T)===!1){let y=T.textures,V=T.width,st=T.height,ht=s.COLOR_BUFFER_BIT,At=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Dt=n.get(T),xt=y.length>1;if(xt)for(let yt=0;yt<y.length;yt++)e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let yt=0;yt<y.length;yt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ht|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ht|=s.STENCIL_BUFFER_BIT)),xt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Dt.__webglColorRenderbuffer[yt]);let Ht=n.get(y[yt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ht,0)}s.blitFramebuffer(0,0,V,st,0,0,V,st,ht,s.NEAREST),A===!0&&(et.length=0,v.length=0,et.push(s.COLOR_ATTACHMENT0+yt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(et.push(At),v.push(At),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,v)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,et))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),xt)for(let yt=0;yt<y.length;yt++){e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.RENDERBUFFER,Dt.__webglColorRenderbuffer[yt]);let Ht=n.get(y[yt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.TEXTURE_2D,Ht,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&A){let y=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function Z(T){return Math.min(i.maxSamples,T.samples)}function ot(T){let y=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function N(T){let y=o.render.frame;l.get(T)!==y&&(l.set(T,y),T.update())}function F(T,y){let V=T.colorSpace,st=T.format,ht=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||V!==sr&&V!==Bi&&(ee.getTransfer(V)===oe?(st!==Sn||ht!==si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),y}function at(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=z,this.setTexture2D=it,this.setTexture2DArray=W,this.setTexture3D=tt,this.setTextureCube=L,this.rebindTextures=J,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=ct,this.setupFrameBufferTexture=R,this.useMultisampledRTT=ot}function _x(s,t){function e(n,i=Bi){let r,o=ee.getTransfer(i);if(n===si)return s.UNSIGNED_BYTE;if(n===Dl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ql)return s.UNSIGNED_SHORT_5_5_5_1;if(n===mf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===pf)return s.BYTE;if(n===gf)return s.SHORT;if(n===Ur)return s.UNSIGNED_SHORT;if(n===Rl)return s.INT;if(n===hs)return s.UNSIGNED_INT;if(n===Nn)return s.FLOAT;if(n===Zr)return s.HALF_FLOAT;if(n===Ef)return s.ALPHA;if(n===_f)return s.RGB;if(n===Sn)return s.RGBA;if(n===xf)return s.LUMINANCE;if(n===Mf)return s.LUMINANCE_ALPHA;if(n===Ws)return s.DEPTH_COMPONENT;if(n===$s)return s.DEPTH_STENCIL;if(n===Fl)return s.RED;if(n===Ul)return s.RED_INTEGER;if(n===yf)return s.RG;if(n===Pl)return s.RG_INTEGER;if(n===Nl)return s.RGBA_INTEGER;if(n===Wo||n===Jo||n===Xo||n===Ko)if(o===oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Jo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ko)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gc||n===mc||n===Ec||n===_c)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===gc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===mc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ec)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_c)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xc||n===Mc||n===yc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===xc||n===Mc)return o===oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===yc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Bc||n===wc||n===vc||n===Cc||n===Sc||n===Ic||n===Tc||n===bc||n===Rc||n===Dc||n===Qc||n===Fc||n===Uc||n===Pc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Bc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ic)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Tc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Rc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Dc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Qc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Uc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Pc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===jo||n===Nc||n===Lc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===jo)return o===oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bf||n===Gc||n===Oc||n===kc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===jo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Gc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Oc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var nl=class extends ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ni=class extends Ue{constructor(){super(),this.isGroup=!0,this.type="Group"}},xx={type:"move"},Dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ni,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ni,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ni,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,A=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let p=e.getJointPose(g,n),f=this._getHandJoint(c,g);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let l=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=l.position.distanceTo(h.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else A!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(A.matrix.fromArray(r.transform.matrix),A.matrix.decompose(A.position,A.rotation,A.scale),A.matrixWorldNeedsUpdate=!0,r.linearVelocity?(A.hasLinearVelocity=!0,A.linearVelocity.copy(r.linearVelocity)):A.hasLinearVelocity=!1,r.angularVelocity?(A.hasAngularVelocity=!0,A.angularVelocity.copy(r.angularVelocity)):A.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(xx)))}return a!==null&&(a.visible=i!==null),A!==null&&(A.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ni;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Mx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,il=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new un,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new He({vertexShader:Mx,fragmentShader:yx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new he(new On(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sl=class extends Ti{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",A=1,c=null,l=null,h=null,u=null,d=null,m=null,g=new il,p=e.getContextAttributes(),f=null,B=null,_=[],E=[],b=new ut,S=null,I=new ke;I.viewport=new ae;let D=new ke;D.viewport=new ae;let x=[I,D],M=new nl,P=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let Q=_[U];return Q===void 0&&(Q=new Dr,_[U]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(U){let Q=_[U];return Q===void 0&&(Q=new Dr,_[U]=Q),Q.getGripSpace()},this.getHand=function(U){let Q=_[U];return Q===void 0&&(Q=new Dr,_[U]=Q),Q.getHandSpace()};function H(U){let Q=E.indexOf(U.inputSource);if(Q===-1)return;let R=_[Q];R!==void 0&&(R.update(U.inputSource,U.frame,c||o),R.dispatchEvent({type:U.type,data:U.inputSource}))}function X(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",X),i.removeEventListener("inputsourceschange",it);for(let U=0;U<_.length;U++){let Q=E[U];Q!==null&&(E[U]=null,_[U].disconnect(Q))}P=null,z=null,g.reset(),t.setRenderTarget(f),d=null,u=null,h=null,i=null,B=null,Kt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){a=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(U){c=U},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(U){if(i=U,i!==null){if(f=t.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",X),i.addEventListener("inputsourceschange",it),p.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(b),i.renderState.layers===void 0){let Q={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,Q),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),B=new ri(d.framebufferWidth,d.framebufferHeight,{format:Sn,type:si,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let Q=null,R=null,C=null;p.depth&&(C=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=p.stencil?$s:Ws,R=p.stencil?qs:hs);let q={colorFormat:e.RGBA8,depthFormat:C,scaleFactor:r};h=new XRWebGLBinding(i,e),u=h.createProjectionLayer(q),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),B=new ri(u.textureWidth,u.textureHeight,{format:Sn,type:si,depthTexture:new la(u.textureWidth,u.textureHeight,R,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}B.isXRRenderTarget=!0,this.setFoveation(A),c=null,o=await i.requestReferenceSpace(a),Kt.setContext(i),Kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function it(U){for(let Q=0;Q<U.removed.length;Q++){let R=U.removed[Q],C=E.indexOf(R);C>=0&&(E[C]=null,_[C].disconnect(R))}for(let Q=0;Q<U.added.length;Q++){let R=U.added[Q],C=E.indexOf(R);if(C===-1){for(let ct=0;ct<_.length;ct++)if(ct>=E.length){E.push(R),C=ct;break}else if(E[ct]===null){E[ct]=R,C=ct;break}if(C===-1)break}let q=_[C];q&&q.connect(R)}}let W=new k,tt=new k;function L(U,Q,R){W.setFromMatrixPosition(Q.matrixWorld),tt.setFromMatrixPosition(R.matrixWorld);let C=W.distanceTo(tt),q=Q.projectionMatrix.elements,ct=R.projectionMatrix.elements,J=q[14]/(q[10]-1),ft=q[14]/(q[10]+1),K=(q[9]+1)/q[5],et=(q[9]-1)/q[5],v=(q[8]-1)/q[0],nt=(ct[8]+1)/ct[0],Z=J*v,ot=J*nt,N=C/(-v+nt),F=N*-v;if(Q.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(F),U.translateZ(N),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert(),q[10]===-1)U.projectionMatrix.copy(Q.projectionMatrix),U.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let at=J+N,T=ft+N,y=Z-F,V=ot+(C-F),st=K*ft/T*at,ht=et*ft/T*at;U.projectionMatrix.makePerspective(y,V,st,ht,at,T),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}}function gt(U,Q){Q===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(Q.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(i===null)return;let Q=U.near,R=U.far;g.texture!==null&&(g.depthNear>0&&(Q=g.depthNear),g.depthFar>0&&(R=g.depthFar)),M.near=D.near=I.near=Q,M.far=D.far=I.far=R,(P!==M.near||z!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,z=M.far),I.layers.mask=U.layers.mask|2,D.layers.mask=U.layers.mask|4,M.layers.mask=I.layers.mask|D.layers.mask;let C=U.parent,q=M.cameras;gt(M,C);for(let ct=0;ct<q.length;ct++)gt(q[ct],C);q.length===2?L(M,I,D):M.projectionMatrix.copy(I.projectionMatrix),dt(U,M,C)};function dt(U,Q,R){R===null?U.matrix.copy(Q.matrixWorld):(U.matrix.copy(R.matrixWorld),U.matrix.invert(),U.matrix.multiply(Q.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(Q.projectionMatrix),U.projectionMatrixInverse.copy(Q.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=Pr*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&d===null))return A},this.setFoveation=function(U){A=U,u!==null&&(u.fixedFoveation=U),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=U)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(M)};let _t=null;function Rt(U,Q){if(l=Q.getViewerPose(c||o),m=Q,l!==null){let R=l.views;d!==null&&(t.setRenderTargetFramebuffer(B,d.framebuffer),t.setRenderTarget(B));let C=!1;R.length!==M.cameras.length&&(M.cameras.length=0,C=!0);for(let ct=0;ct<R.length;ct++){let J=R[ct],ft=null;if(d!==null)ft=d.getViewport(J);else{let et=h.getViewSubImage(u,J);ft=et.viewport,ct===0&&(t.setRenderTargetTextures(B,et.colorTexture,u.ignoreDepthValues?void 0:et.depthStencilTexture),t.setRenderTarget(B))}let K=x[ct];K===void 0&&(K=new ke,K.layers.enable(ct),K.viewport=new ae,x[ct]=K),K.matrix.fromArray(J.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(J.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(ft.x,ft.y,ft.width,ft.height),ct===0&&(M.matrix.copy(K.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),C===!0&&M.cameras.push(K)}let q=i.enabledFeatures;if(q&&q.includes("depth-sensing")){let ct=h.getDepthInformation(R[0]);ct&&ct.isValid&&ct.texture&&g.init(t,ct,i.renderState)}}for(let R=0;R<_.length;R++){let C=E[R],q=_[R];C!==null&&q!==void 0&&q.update(C,Q,c||o)}_t&&_t(U,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),m=null}let Kt=new bf;Kt.setAnimationLoop(Rt),this.setAnimationLoop=function(U){_t=U},this.dispose=function(){}}},ss=new Gn,Bx=new ce;function wx(s,t){function e(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,Tf(s)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function i(p,f,B,_,E){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(p,f):f.isMeshToonMaterial?(r(p,f),h(p,f)):f.isMeshPhongMaterial?(r(p,f),l(p,f)):f.isMeshStandardMaterial?(r(p,f),u(p,f),f.isMeshPhysicalMaterial&&d(p,f,E)):f.isMeshMatcapMaterial?(r(p,f),m(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),g(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(o(p,f),f.isLineDashedMaterial&&a(p,f)):f.isPointsMaterial?A(p,f,B,_):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,e(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===ze&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,e(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===ze&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,e(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,e(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let B=t.get(f),_=B.envMap,E=B.envMapRotation;_&&(p.envMap.value=_,ss.copy(E),ss.x*=-1,ss.y*=-1,ss.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),p.envMapRotation.value.setFromMatrix4(Bx.makeRotationFromEuler(ss)),p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,p.aoMapTransform))}function o(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform))}function a(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function A(p,f,B,_){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*B,p.scale.value=_*.5,f.map&&(p.map.value=f.map,e(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function l(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function h(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function u(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function d(p,f,B){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===ze&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=B.texture,p.transmissionSamplerSize.value.set(B.width,B.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,f){f.matcap&&(p.matcap.value=f.matcap)}function g(p,f){let B=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(B.matrixWorld),p.nearDistance.value=B.shadow.camera.near,p.farDistance.value=B.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function vx(s,t,e,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function A(B,_){let E=_.program;n.uniformBlockBinding(B,E)}function c(B,_){let E=i[B.id];E===void 0&&(m(B),E=l(B),i[B.id]=E,B.addEventListener("dispose",p));let b=_.program;n.updateUBOMapping(B,b);let S=t.render.frame;r[B.id]!==S&&(u(B),r[B.id]=S)}function l(B){let _=h();B.__bindingPointIndex=_;let E=s.createBuffer(),b=B.__size,S=B.usage;return s.bindBuffer(s.UNIFORM_BUFFER,E),s.bufferData(s.UNIFORM_BUFFER,b,S),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,E),E}function h(){for(let B=0;B<a;B++)if(o.indexOf(B)===-1)return o.push(B),B;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(B){let _=i[B.id],E=B.uniforms,b=B.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let S=0,I=E.length;S<I;S++){let D=Array.isArray(E[S])?E[S]:[E[S]];for(let x=0,M=D.length;x<M;x++){let P=D[x];if(d(P,S,x,b)===!0){let z=P.__offset,H=Array.isArray(P.value)?P.value:[P.value],X=0;for(let it=0;it<H.length;it++){let W=H[it],tt=g(W);typeof W=="number"||typeof W=="boolean"?(P.__data[0]=W,s.bufferSubData(s.UNIFORM_BUFFER,z+X,P.__data)):W.isMatrix3?(P.__data[0]=W.elements[0],P.__data[1]=W.elements[1],P.__data[2]=W.elements[2],P.__data[3]=0,P.__data[4]=W.elements[3],P.__data[5]=W.elements[4],P.__data[6]=W.elements[5],P.__data[7]=0,P.__data[8]=W.elements[6],P.__data[9]=W.elements[7],P.__data[10]=W.elements[8],P.__data[11]=0):(W.toArray(P.__data,X),X+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,z,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(B,_,E,b){let S=B.value,I=_+"_"+E;if(b[I]===void 0)return typeof S=="number"||typeof S=="boolean"?b[I]=S:b[I]=S.clone(),!0;{let D=b[I];if(typeof S=="number"||typeof S=="boolean"){if(D!==S)return b[I]=S,!0}else if(D.equals(S)===!1)return D.copy(S),!0}return!1}function m(B){let _=B.uniforms,E=0,b=16;for(let I=0,D=_.length;I<D;I++){let x=Array.isArray(_[I])?_[I]:[_[I]];for(let M=0,P=x.length;M<P;M++){let z=x[M],H=Array.isArray(z.value)?z.value:[z.value];for(let X=0,it=H.length;X<it;X++){let W=H[X],tt=g(W),L=E%b,gt=L%tt.boundary,dt=L+gt;E+=gt,dt!==0&&b-dt<tt.storage&&(E+=b-dt),z.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=E,E+=tt.storage}}}let S=E%b;return S>0&&(E+=b-S),B.__size=E,B.__cache={},this}function g(B){let _={boundary:0,storage:0};return typeof B=="number"||typeof B=="boolean"?(_.boundary=4,_.storage=4):B.isVector2?(_.boundary=8,_.storage=8):B.isVector3||B.isColor?(_.boundary=16,_.storage=12):B.isVector4?(_.boundary=16,_.storage=16):B.isMatrix3?(_.boundary=48,_.storage=48):B.isMatrix4?(_.boundary=64,_.storage=64):B.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",B),_}function p(B){let _=B.target;_.removeEventListener("dispose",p);let E=o.indexOf(_.__bindingPointIndex);o.splice(E,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function f(){for(let B in i)s.deleteBuffer(i[B]);o=[],i={},r={}}return{bind:A,update:c,dispose:f}}var ha=class{constructor(t={}){let{canvas:e=Tg(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:A=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),g=new Int32Array(4),p=null,f=null,B=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=sn,this.toneMapping=Ci,this.toneMappingExposure=1;let E=this,b=!1,S=0,I=0,D=null,x=-1,M=null,P=new ae,z=new ae,H=null,X=new Ot(0),it=0,W=e.width,tt=e.height,L=1,gt=null,dt=null,_t=new ae(0,0,W,tt),Rt=new ae(0,0,W,tt),Kt=!1,U=new Lr,Q=!1,R=!1,C=new ce,q=new ce,ct=new k,J=new ae,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},K=!1;function et(){return D===null?L:1}let v=n;function nt(w,O){return e.getContext(w,O)}try{let w={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:A,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Tl}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),v===null){let O="webgl2";if(v=nt(O,w),v===null)throw nt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Z,ot,N,F,at,T,y,V,st,ht,At,Dt,xt,yt,Ht,mt,Tt,Nt,Pt,bt,Zt,Jt,se,G;function Bt(){Z=new kE(v),Z.init(),Jt=new _x(v,Z),ot=new UE(v,Z,t,Jt),N=new gx(v,Z),ot.reverseDepthBuffer&&u&&N.buffers.depth.setReversed(!0),F=new HE(v),at=new ix,T=new Ex(v,Z,N,at,ot,Jt,F),y=new NE(E),V=new OE(E),st=new Zg(v),se=new QE(v,st),ht=new zE(v,st,F,se),At=new WE(v,ht,st,F),Pt=new VE(v,ot,T),mt=new PE(at),Dt=new nx(E,y,V,Z,ot,se,mt),xt=new wx(E,at),yt=new rx,Ht=new hx(Z),Nt=new DE(E,y,V,N,At,d,A),Tt=new dx(E,At,ot),G=new vx(v,F,ot,N),bt=new FE(v,Z,F),Zt=new YE(v,Z,F),F.programs=Dt.programs,E.capabilities=ot,E.extensions=Z,E.properties=at,E.renderLists=yt,E.shadowMap=Tt,E.state=N,E.info=F}Bt();let rt=new sl(E,v);this.xr=rt,this.getContext=function(){return v},this.getContextAttributes=function(){return v.getContextAttributes()},this.forceContextLoss=function(){let w=Z.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Z.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(w){w!==void 0&&(L=w,this.setSize(W,tt,!1))},this.getSize=function(w){return w.set(W,tt)},this.setSize=function(w,O,j=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=w,tt=O,e.width=Math.floor(w*L),e.height=Math.floor(O*L),j===!0&&(e.style.width=w+"px",e.style.height=O+"px"),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(W*L,tt*L).floor()},this.setDrawingBufferSize=function(w,O,j){W=w,tt=O,L=j,e.width=Math.floor(w*j),e.height=Math.floor(O*j),this.setViewport(0,0,w,O)},this.getCurrentViewport=function(w){return w.copy(P)},this.getViewport=function(w){return w.copy(_t)},this.setViewport=function(w,O,j,$){w.isVector4?_t.set(w.x,w.y,w.z,w.w):_t.set(w,O,j,$),N.viewport(P.copy(_t).multiplyScalar(L).round())},this.getScissor=function(w){return w.copy(Rt)},this.setScissor=function(w,O,j,$){w.isVector4?Rt.set(w.x,w.y,w.z,w.w):Rt.set(w,O,j,$),N.scissor(z.copy(Rt).multiplyScalar(L).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(w){N.setScissorTest(Kt=w)},this.setOpaqueSort=function(w){gt=w},this.setTransparentSort=function(w){dt=w},this.getClearColor=function(w){return w.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor.apply(Nt,arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha.apply(Nt,arguments)},this.clear=function(w=!0,O=!0,j=!0){let $=0;if(w){let Y=!1;if(D!==null){let pt=D.texture.format;Y=pt===Nl||pt===Pl||pt===Ul}if(Y){let pt=D.texture.type,Mt=pt===si||pt===hs||pt===Ur||pt===qs||pt===Dl||pt===Ql,It=Nt.getClearColor(),Qt=Nt.getClearAlpha(),zt=It.r,Gt=It.g,St=It.b;Mt?(m[0]=zt,m[1]=Gt,m[2]=St,m[3]=Qt,v.clearBufferuiv(v.COLOR,0,m)):(g[0]=zt,g[1]=Gt,g[2]=St,g[3]=Qt,v.clearBufferiv(v.COLOR,0,g))}else $|=v.COLOR_BUFFER_BIT}O&&($|=v.DEPTH_BUFFER_BIT),j&&($|=v.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),v.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),yt.dispose(),Ht.dispose(),at.dispose(),y.dispose(),V.dispose(),At.dispose(),se.dispose(),G.dispose(),Dt.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Ui),rt.removeEventListener("sessionend",Bn),je.stop()};function lt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let w=F.autoReset,O=Tt.enabled,j=Tt.autoUpdate,$=Tt.needsUpdate,Y=Tt.type;Bt(),F.autoReset=w,Tt.enabled=O,Tt.autoUpdate=j,Tt.needsUpdate=$,Tt.type=Y}function Ct(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Vt(w){let O=w.target;O.removeEventListener("dispose",Vt),fe(O)}function fe(w){ue(w),at.remove(w)}function ue(w){let O=at.get(w).programs;O!==void 0&&(O.forEach(function(j){Dt.releaseProgram(j)}),w.isShaderMaterial&&Dt.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,j,$,Y,pt){O===null&&(O=ft);let Mt=Y.isMesh&&Y.matrixWorld.determinant()<0,It=Et(w,O,j,$,Y);N.setMaterial($,Mt);let Qt=j.index,zt=1;if($.wireframe===!0){if(Qt=ht.getWireframeAttribute(j),Qt===void 0)return;zt=2}let Gt=j.drawRange,St=j.attributes.position,jt=Gt.start*zt,ie=(Gt.start+Gt.count)*zt;pt!==null&&(jt=Math.max(jt,pt.start*zt),ie=Math.min(ie,(pt.start+pt.count)*zt)),Qt!==null?(jt=Math.max(jt,0),ie=Math.min(ie,Qt.count)):St!=null&&(jt=Math.max(jt,0),ie=Math.min(ie,St.count));let te=ie-jt;if(te<0||te===1/0)return;se.setup(Y,$,It,j,Qt);let Ie,$t=bt;if(Qt!==null&&(Ie=st.get(Qt),$t=Zt,$t.setIndex(Ie)),Y.isMesh)$.wireframe===!0?(N.setLineWidth($.wireframeLinewidth*et()),$t.setMode(v.LINES)):$t.setMode(v.TRIANGLES);else if(Y.isLine){let Ft=$.linewidth;Ft===void 0&&(Ft=1),N.setLineWidth(Ft*et()),Y.isLineSegments?$t.setMode(v.LINES):Y.isLineLoop?$t.setMode(v.LINE_LOOP):$t.setMode(v.LINE_STRIP)}else Y.isPoints?$t.setMode(v.POINTS):Y.isSprite&&$t.setMode(v.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)$t.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(Z.get("WEBGL_multi_draw"))$t.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Ft=Y._multiDrawStarts,fn=Y._multiDrawCounts,Lt=Y._multiDrawCount,Ut=Qt?st.get(Qt).bytesPerElement:1,dn=at.get($).currentProgram.getUniforms();for(let De=0;De<Lt;De++)dn.setValue(v,"_gl_DrawID",De),$t.render(Ft[De]/Ut,fn[De])}else if(Y.isInstancedMesh)$t.renderInstances(jt,te,Y.count);else if(j.isInstancedBufferGeometry){let Ft=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,fn=Math.min(j.instanceCount,Ft);$t.renderInstances(jt,te,fn)}else $t.render(jt,te)};function ne(w,O,j){w.transparent===!0&&w.side===ti&&w.forceSinglePass===!1?(w.side=ze,w.needsUpdate=!0,Ni(w,O,j),w.side=Ii,w.needsUpdate=!0,Ni(w,O,j),w.side=ti):Ni(w,O,j)}this.compile=function(w,O,j=null){j===null&&(j=w),f=Ht.get(j),f.init(O),_.push(f),j.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(f.pushLight(Y),Y.castShadow&&f.pushShadow(Y))}),w!==j&&w.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(f.pushLight(Y),Y.castShadow&&f.pushShadow(Y))}),f.setupLights();let $=new Set;return w.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let pt=Y.material;if(pt)if(Array.isArray(pt))for(let Mt=0;Mt<pt.length;Mt++){let It=pt[Mt];ne(It,j,Y),$.add(It)}else ne(pt,j,Y),$.add(pt)}),_.pop(),f=null,$},this.compileAsync=function(w,O,j=null){let $=this.compile(w,O,j);return new Promise(Y=>{function pt(){if($.forEach(function(Mt){at.get(Mt).currentProgram.isReady()&&$.delete(Mt)}),$.size===0){Y(w);return}setTimeout(pt,10)}Z.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let Ve=null;function rn(w){Ve&&Ve(w)}function Ui(){je.stop()}function Bn(){je.start()}let je=new bf;je.setAnimationLoop(rn),typeof self<"u"&&je.setContext(self),this.setAnimationLoop=function(w){Ve=w,rt.setAnimationLoop(w),w===null?je.stop():je.start()},rt.addEventListener("sessionstart",Ui),rt.addEventListener("sessionend",Bn),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(O),O=rt.getCamera()),w.isScene===!0&&w.onBeforeRender(E,w,O,D),f=Ht.get(w,_.length),f.init(O),_.push(f),q.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),U.setFromProjectionMatrix(q),R=this.localClippingEnabled,Q=mt.init(this.clippingPlanes,R),p=yt.get(w,B.length),p.init(),B.push(p),rt.enabled===!0&&rt.isPresenting===!0){let pt=E.xr.getDepthSensingMesh();pt!==null&&$r(pt,O,-1/0,E.sortObjects)}$r(w,O,0,E.sortObjects),p.finish(),E.sortObjects===!0&&p.sort(gt,dt),K=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,K&&Nt.addToRenderList(p,w),this.info.render.frame++,Q===!0&&mt.beginShadows();let j=f.state.shadowsArray;Tt.render(j,w,O),Q===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=p.opaque,Y=p.transmissive;if(f.setupLights(),O.isArrayCamera){let pt=O.cameras;if(Y.length>0)for(let Mt=0,It=pt.length;Mt<It;Mt++){let Qt=pt[Mt];gs($,Y,w,Qt)}K&&Nt.render(w);for(let Mt=0,It=pt.length;Mt<It;Mt++){let Qt=pt[Mt];or(p,w,Qt,Qt.viewport)}}else Y.length>0&&gs($,Y,w,O),K&&Nt.render(w),or(p,w,O);D!==null&&(T.updateMultisampleRenderTarget(D),T.updateRenderTargetMipmap(D)),w.isScene===!0&&w.onAfterRender(E,w,O),se.resetDefaultState(),x=-1,M=null,_.pop(),_.length>0?(f=_[_.length-1],Q===!0&&mt.setGlobalState(E.clippingPlanes,f.state.camera)):f=null,B.pop(),B.length>0?p=B[B.length-1]:p=null};function $r(w,O,j,$){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)j=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)f.pushLight(w),w.castShadow&&f.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||U.intersectsSprite(w)){$&&J.setFromMatrixPosition(w.matrixWorld).applyMatrix4(q);let Mt=At.update(w),It=w.material;It.visible&&p.push(w,Mt,It,j,J.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||U.intersectsObject(w))){let Mt=At.update(w),It=w.material;if($&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),J.copy(w.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),J.copy(Mt.boundingSphere.center)),J.applyMatrix4(w.matrixWorld).applyMatrix4(q)),Array.isArray(It)){let Qt=Mt.groups;for(let zt=0,Gt=Qt.length;zt<Gt;zt++){let St=Qt[zt],jt=It[St.materialIndex];jt&&jt.visible&&p.push(w,Mt,jt,j,J.z,St)}}else It.visible&&p.push(w,Mt,It,j,J.z,null)}}let pt=w.children;for(let Mt=0,It=pt.length;Mt<It;Mt++)$r(pt[Mt],O,j,$)}function or(w,O,j,$){let Y=w.opaque,pt=w.transmissive,Mt=w.transparent;f.setupLightsView(j),Q===!0&&mt.setGlobalState(E.clippingPlanes,j),$&&N.viewport(P.copy($)),Y.length>0&&Pi(Y,O,j),pt.length>0&&Pi(pt,O,j),Mt.length>0&&Pi(Mt,O,j),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function gs(w,O,j,$){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[$.id]===void 0&&(f.state.transmissionRenderTarget[$.id]=new ri(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float")?Zr:si,minFilter:ls,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));let pt=f.state.transmissionRenderTarget[$.id],Mt=$.viewport||P;pt.setSize(Mt.z,Mt.w);let It=E.getRenderTarget();E.setRenderTarget(pt),E.getClearColor(X),it=E.getClearAlpha(),it<1&&E.setClearColor(16777215,.5),E.clear(),K&&Nt.render(j);let Qt=E.toneMapping;E.toneMapping=Ci;let zt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),f.setupLightsView($),Q===!0&&mt.setGlobalState(E.clippingPlanes,$),Pi(w,j,$),T.updateMultisampleRenderTarget(pt),T.updateRenderTargetMipmap(pt),Z.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let St=0,jt=O.length;St<jt;St++){let ie=O[St],te=ie.object,Ie=ie.geometry,$t=ie.material,Ft=ie.group;if($t.side===ti&&te.layers.test($.layers)){let fn=$t.side;$t.side=ze,$t.needsUpdate=!0,ar(te,j,$,Ie,$t,Ft),$t.side=fn,$t.needsUpdate=!0,Gt=!0}}Gt===!0&&(T.updateMultisampleRenderTarget(pt),T.updateRenderTargetMipmap(pt))}E.setRenderTarget(It),E.setClearColor(X,it),zt!==void 0&&($.viewport=zt),E.toneMapping=Qt}function Pi(w,O,j){let $=O.isScene===!0?O.overrideMaterial:null;for(let Y=0,pt=w.length;Y<pt;Y++){let Mt=w[Y],It=Mt.object,Qt=Mt.geometry,zt=$===null?Mt.material:$,Gt=Mt.group;It.layers.test(j.layers)&&ar(It,O,j,Qt,zt,Gt)}}function ar(w,O,j,$,Y,pt){w.onBeforeRender(E,O,j,$,Y,pt),w.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Y.onBeforeRender(E,O,j,$,w,pt),Y.transparent===!0&&Y.side===ti&&Y.forceSinglePass===!1?(Y.side=ze,Y.needsUpdate=!0,E.renderBufferDirect(j,O,$,Y,w,pt),Y.side=Ii,Y.needsUpdate=!0,E.renderBufferDirect(j,O,$,Y,w,pt),Y.side=ti):E.renderBufferDirect(j,O,$,Y,w,pt),w.onAfterRender(E,O,j,$,Y,pt)}function Ni(w,O,j){O.isScene!==!0&&(O=ft);let $=at.get(w),Y=f.state.lights,pt=f.state.shadowsArray,Mt=Y.state.version,It=Dt.getParameters(w,Y.state,pt,O,j),Qt=Dt.getProgramCacheKey(It),zt=$.programs;$.environment=w.isMeshStandardMaterial?O.environment:null,$.fog=O.fog,$.envMap=(w.isMeshStandardMaterial?V:y).get(w.envMap||$.environment),$.envMapRotation=$.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,zt===void 0&&(w.addEventListener("dispose",Vt),zt=new Map,$.programs=zt);let Gt=zt.get(Qt);if(Gt!==void 0){if($.currentProgram===Gt&&$.lightsStateVersion===Mt)return ms(w,It),Gt}else It.uniforms=Dt.getUniforms(w),w.onBeforeCompile(It,E),Gt=Dt.acquireProgram(It,Qt),zt.set(Qt,Gt),$.uniforms=It.uniforms;let St=$.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(St.clippingPlanes=mt.uniform),ms(w,It),$.needsLights=Wt(w),$.lightsStateVersion=Mt,$.needsLights&&(St.ambientLightColor.value=Y.state.ambient,St.lightProbe.value=Y.state.probe,St.directionalLights.value=Y.state.directional,St.directionalLightShadows.value=Y.state.directionalShadow,St.spotLights.value=Y.state.spot,St.spotLightShadows.value=Y.state.spotShadow,St.rectAreaLights.value=Y.state.rectArea,St.ltc_1.value=Y.state.rectAreaLTC1,St.ltc_2.value=Y.state.rectAreaLTC2,St.pointLights.value=Y.state.point,St.pointLightShadows.value=Y.state.pointShadow,St.hemisphereLights.value=Y.state.hemi,St.directionalShadowMap.value=Y.state.directionalShadowMap,St.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,St.spotShadowMap.value=Y.state.spotShadowMap,St.spotLightMatrix.value=Y.state.spotLightMatrix,St.spotLightMap.value=Y.state.spotLightMap,St.pointShadowMap.value=Y.state.pointShadowMap,St.pointShadowMatrix.value=Y.state.pointShadowMatrix),$.currentProgram=Gt,$.uniformsList=null,Gt}function Li(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=Xs.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function ms(w,O){let j=at.get(w);j.outputColorSpace=O.outputColorSpace,j.batching=O.batching,j.batchingColor=O.batchingColor,j.instancing=O.instancing,j.instancingColor=O.instancingColor,j.instancingMorph=O.instancingMorph,j.skinning=O.skinning,j.morphTargets=O.morphTargets,j.morphNormals=O.morphNormals,j.morphColors=O.morphColors,j.morphTargetsCount=O.morphTargetsCount,j.numClippingPlanes=O.numClippingPlanes,j.numIntersection=O.numClipIntersection,j.vertexAlphas=O.vertexAlphas,j.vertexTangents=O.vertexTangents,j.toneMapping=O.toneMapping}function Et(w,O,j,$,Y){O.isScene!==!0&&(O=ft),T.resetTextureUnits();let pt=O.fog,Mt=$.isMeshStandardMaterial?O.environment:null,It=D===null?E.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:sr,Qt=($.isMeshStandardMaterial?V:y).get($.envMap||Mt),zt=$.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Gt=!!j.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),St=!!j.morphAttributes.position,jt=!!j.morphAttributes.normal,ie=!!j.morphAttributes.color,te=Ci;$.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(te=E.toneMapping);let Ie=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,$t=Ie!==void 0?Ie.length:0,Ft=at.get($),fn=f.state.lights;if(Q===!0&&(R===!0||w!==M)){let Ze=w===M&&$.id===x;mt.setState($,w,Ze)}let Lt=!1;$.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==fn.state.version||Ft.outputColorSpace!==It||Y.isBatchedMesh&&Ft.batching===!1||!Y.isBatchedMesh&&Ft.batching===!0||Y.isBatchedMesh&&Ft.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Ft.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Ft.instancing===!1||!Y.isInstancedMesh&&Ft.instancing===!0||Y.isSkinnedMesh&&Ft.skinning===!1||!Y.isSkinnedMesh&&Ft.skinning===!0||Y.isInstancedMesh&&Ft.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ft.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ft.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ft.instancingMorph===!1&&Y.morphTexture!==null||Ft.envMap!==Qt||$.fog===!0&&Ft.fog!==pt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==mt.numPlanes||Ft.numIntersection!==mt.numIntersection)||Ft.vertexAlphas!==zt||Ft.vertexTangents!==Gt||Ft.morphTargets!==St||Ft.morphNormals!==jt||Ft.morphColors!==ie||Ft.toneMapping!==te||Ft.morphTargetsCount!==$t)&&(Lt=!0):(Lt=!0,Ft.__version=$.version);let Ut=Ft.currentProgram;Lt===!0&&(Ut=Ni($,O,Y));let dn=!1,De=!1,Gi=!1,re=Ut.getUniforms(),on=Ft.uniforms;if(N.useProgram(Ut.program)&&(dn=!0,De=!0,Gi=!0),$.id!==x&&(x=$.id,De=!0),dn||M!==w){N.buffers.depth.getReversed()?(C.copy(w.projectionMatrix),Rg(C),Dg(C),re.setValue(v,"projectionMatrix",C)):re.setValue(v,"projectionMatrix",w.projectionMatrix),re.setValue(v,"viewMatrix",w.matrixWorldInverse);let ai=re.map.cameraPosition;ai!==void 0&&ai.setValue(v,ct.setFromMatrixPosition(w.matrixWorld)),ot.logarithmicDepthBuffer&&re.setValue(v,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&re.setValue(v,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,De=!0,Gi=!0)}if(Y.isSkinnedMesh){re.setOptional(v,Y,"bindMatrix"),re.setOptional(v,Y,"bindMatrixInverse");let Ze=Y.skeleton;Ze&&(Ze.boneTexture===null&&Ze.computeBoneTexture(),re.setValue(v,"boneTexture",Ze.boneTexture,T))}Y.isBatchedMesh&&(re.setOptional(v,Y,"batchingTexture"),re.setValue(v,"batchingTexture",Y._matricesTexture,T),re.setOptional(v,Y,"batchingIdTexture"),re.setValue(v,"batchingIdTexture",Y._indirectTexture,T),re.setOptional(v,Y,"batchingColorTexture"),Y._colorsTexture!==null&&re.setValue(v,"batchingColorTexture",Y._colorsTexture,T));let Oi=j.morphAttributes;if((Oi.position!==void 0||Oi.normal!==void 0||Oi.color!==void 0)&&Pt.update(Y,j,Ut),(De||Ft.receiveShadow!==Y.receiveShadow)&&(Ft.receiveShadow=Y.receiveShadow,re.setValue(v,"receiveShadow",Y.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(on.envMap.value=Qt,on.flipEnvMap.value=Qt.isCubeTexture&&Qt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&O.environment!==null&&(on.envMapIntensity.value=O.environmentIntensity),De&&(re.setValue(v,"toneMappingExposure",E.toneMappingExposure),Ft.needsLights&&kt(on,Gi),pt&&$.fog===!0&&xt.refreshFogUniforms(on,pt),xt.refreshMaterialUniforms(on,$,L,tt,f.state.transmissionRenderTarget[w.id]),Xs.upload(v,Li(Ft),on,T)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Xs.upload(v,Li(Ft),on,T),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&re.setValue(v,"center",Y.center),re.setValue(v,"modelViewMatrix",Y.modelViewMatrix),re.setValue(v,"normalMatrix",Y.normalMatrix),re.setValue(v,"modelMatrix",Y.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let Ze=$.uniformsGroups;for(let ai=0,Ai=Ze.length;ai<Ai;ai++){let Hl=Ze[ai];G.update(Hl,Ut),G.bind(Hl,Ut)}}return Ut}function kt(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function Wt(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(w,O,j){at.get(w.texture).__webglTexture=O,at.get(w.depthTexture).__webglTexture=j;let $=at.get(w);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=j===void 0,$.__autoAllocateDepthBuffer||Z.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,O){let j=at.get(w);j.__webglFramebuffer=O,j.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,j=0){D=w,S=O,I=j;let $=!0,Y=null,pt=!1,Mt=!1;if(w){let Qt=at.get(w);if(Qt.__useDefaultFramebuffer!==void 0)N.bindFramebuffer(v.FRAMEBUFFER,null),$=!1;else if(Qt.__webglFramebuffer===void 0)T.setupRenderTarget(w);else if(Qt.__hasExternalTextures)T.rebindTextures(w,at.get(w.texture).__webglTexture,at.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let St=w.depthTexture;if(Qt.__boundDepthTexture!==St){if(St!==null&&at.has(St)&&(w.width!==St.image.width||w.height!==St.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(w)}}let zt=w.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(Mt=!0);let Gt=at.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Gt[O])?Y=Gt[O][j]:Y=Gt[O],pt=!0):w.samples>0&&T.useMultisampledRTT(w)===!1?Y=at.get(w).__webglMultisampledFramebuffer:Array.isArray(Gt)?Y=Gt[j]:Y=Gt,P.copy(w.viewport),z.copy(w.scissor),H=w.scissorTest}else P.copy(_t).multiplyScalar(L).floor(),z.copy(Rt).multiplyScalar(L).floor(),H=Kt;if(N.bindFramebuffer(v.FRAMEBUFFER,Y)&&$&&N.drawBuffers(w,Y),N.viewport(P),N.scissor(z),N.setScissorTest(H),pt){let Qt=at.get(w.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_CUBE_MAP_POSITIVE_X+O,Qt.__webglTexture,j)}else if(Mt){let Qt=at.get(w.texture),zt=O||0;v.framebufferTextureLayer(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,Qt.__webglTexture,j||0,zt)}x=-1},this.readRenderTargetPixels=function(w,O,j,$,Y,pt,Mt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=at.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Mt!==void 0&&(It=It[Mt]),It){N.bindFramebuffer(v.FRAMEBUFFER,It);try{let Qt=w.texture,zt=Qt.format,Gt=Qt.type;if(!ot.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ot.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-$&&j>=0&&j<=w.height-Y&&v.readPixels(O,j,$,Y,Jt.convert(zt),Jt.convert(Gt),pt)}finally{let Qt=D!==null?at.get(D).__webglFramebuffer:null;N.bindFramebuffer(v.FRAMEBUFFER,Qt)}}},this.readRenderTargetPixelsAsync=async function(w,O,j,$,Y,pt,Mt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=at.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Mt!==void 0&&(It=It[Mt]),It){let Qt=w.texture,zt=Qt.format,Gt=Qt.type;if(!ot.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ot.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=w.width-$&&j>=0&&j<=w.height-Y){N.bindFramebuffer(v.FRAMEBUFFER,It);let St=v.createBuffer();v.bindBuffer(v.PIXEL_PACK_BUFFER,St),v.bufferData(v.PIXEL_PACK_BUFFER,pt.byteLength,v.STREAM_READ),v.readPixels(O,j,$,Y,Jt.convert(zt),Jt.convert(Gt),0);let jt=D!==null?at.get(D).__webglFramebuffer:null;N.bindFramebuffer(v.FRAMEBUFFER,jt);let ie=v.fenceSync(v.SYNC_GPU_COMMANDS_COMPLETE,0);return v.flush(),await bg(v,ie,4),v.bindBuffer(v.PIXEL_PACK_BUFFER,St),v.getBufferSubData(v.PIXEL_PACK_BUFFER,0,pt),v.deleteBuffer(St),v.deleteSync(ie),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,O=null,j=0){w.isTexture!==!0&&(Ir("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,w=arguments[1]);let $=Math.pow(2,-j),Y=Math.floor(w.image.width*$),pt=Math.floor(w.image.height*$),Mt=O!==null?O.x:0,It=O!==null?O.y:0;T.setTexture2D(w,0),v.copyTexSubImage2D(v.TEXTURE_2D,j,0,0,Mt,It,Y,pt),N.unbindTexture()},this.copyTextureToTexture=function(w,O,j=null,$=null,Y=0){w.isTexture!==!0&&(Ir("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,w=arguments[1],O=arguments[2],Y=arguments[3]||0,j=null);let pt,Mt,It,Qt,zt,Gt,St,jt,ie,te=w.isCompressedTexture?w.mipmaps[Y]:w.image;j!==null?(pt=j.max.x-j.min.x,Mt=j.max.y-j.min.y,It=j.isBox3?j.max.z-j.min.z:1,Qt=j.min.x,zt=j.min.y,Gt=j.isBox3?j.min.z:0):(pt=te.width,Mt=te.height,It=te.depth||1,Qt=0,zt=0,Gt=0),$!==null?(St=$.x,jt=$.y,ie=$.z):(St=0,jt=0,ie=0);let Ie=Jt.convert(O.format),$t=Jt.convert(O.type),Ft;O.isData3DTexture?(T.setTexture3D(O,0),Ft=v.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(T.setTexture2DArray(O,0),Ft=v.TEXTURE_2D_ARRAY):(T.setTexture2D(O,0),Ft=v.TEXTURE_2D),v.pixelStorei(v.UNPACK_FLIP_Y_WEBGL,O.flipY),v.pixelStorei(v.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),v.pixelStorei(v.UNPACK_ALIGNMENT,O.unpackAlignment);let fn=v.getParameter(v.UNPACK_ROW_LENGTH),Lt=v.getParameter(v.UNPACK_IMAGE_HEIGHT),Ut=v.getParameter(v.UNPACK_SKIP_PIXELS),dn=v.getParameter(v.UNPACK_SKIP_ROWS),De=v.getParameter(v.UNPACK_SKIP_IMAGES);v.pixelStorei(v.UNPACK_ROW_LENGTH,te.width),v.pixelStorei(v.UNPACK_IMAGE_HEIGHT,te.height),v.pixelStorei(v.UNPACK_SKIP_PIXELS,Qt),v.pixelStorei(v.UNPACK_SKIP_ROWS,zt),v.pixelStorei(v.UNPACK_SKIP_IMAGES,Gt);let Gi=w.isDataArrayTexture||w.isData3DTexture,re=O.isDataArrayTexture||O.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let on=at.get(w),Oi=at.get(O),Ze=at.get(on.__renderTarget),ai=at.get(Oi.__renderTarget);N.bindFramebuffer(v.READ_FRAMEBUFFER,Ze.__webglFramebuffer),N.bindFramebuffer(v.DRAW_FRAMEBUFFER,ai.__webglFramebuffer);for(let Ai=0;Ai<It;Ai++)Gi&&v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,at.get(w).__webglTexture,Y,Gt+Ai),w.isDepthTexture?(re&&v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,at.get(O).__webglTexture,Y,ie+Ai),v.blitFramebuffer(Qt,zt,pt,Mt,St,jt,pt,Mt,v.DEPTH_BUFFER_BIT,v.NEAREST)):re?v.copyTexSubImage3D(Ft,Y,St,jt,ie+Ai,Qt,zt,pt,Mt):v.copyTexSubImage2D(Ft,Y,St,jt,ie+Ai,Qt,zt,pt,Mt);N.bindFramebuffer(v.READ_FRAMEBUFFER,null),N.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else re?w.isDataTexture||w.isData3DTexture?v.texSubImage3D(Ft,Y,St,jt,ie,pt,Mt,It,Ie,$t,te.data):O.isCompressedArrayTexture?v.compressedTexSubImage3D(Ft,Y,St,jt,ie,pt,Mt,It,Ie,te.data):v.texSubImage3D(Ft,Y,St,jt,ie,pt,Mt,It,Ie,$t,te):w.isDataTexture?v.texSubImage2D(v.TEXTURE_2D,Y,St,jt,pt,Mt,Ie,$t,te.data):w.isCompressedTexture?v.compressedTexSubImage2D(v.TEXTURE_2D,Y,St,jt,te.width,te.height,Ie,te.data):v.texSubImage2D(v.TEXTURE_2D,Y,St,jt,pt,Mt,Ie,$t,te);v.pixelStorei(v.UNPACK_ROW_LENGTH,fn),v.pixelStorei(v.UNPACK_IMAGE_HEIGHT,Lt),v.pixelStorei(v.UNPACK_SKIP_PIXELS,Ut),v.pixelStorei(v.UNPACK_SKIP_ROWS,dn),v.pixelStorei(v.UNPACK_SKIP_IMAGES,De),Y===0&&O.generateMipmaps&&v.generateMipmap(Ft),N.unbindTexture()},this.copyTextureToTexture3D=function(w,O,j=null,$=null,Y=0){return w.isTexture!==!0&&(Ir("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,$=arguments[1]||null,w=arguments[2],O=arguments[3],Y=arguments[4]||0),Ir('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,O,j,$,Y)},this.initRenderTarget=function(w){at.get(w).__webglFramebuffer===void 0&&T.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?T.setTextureCube(w,0):w.isData3DTexture?T.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?T.setTexture2DArray(w,0):T.setTexture2D(w,0),N.unbindTexture()},this.resetState=function(){S=0,I=0,D=null,N.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var Gr=class extends Ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var rl=class extends un{constructor(t=null,e=1,n=1,i,r,o,a,A,c=hn,l=hn,h,u){super(null,o,a,A,c,l,i,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ua=class extends Me{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},zs=new ce,Zu=new ce,Go=[],qu=new oi,Cx=new ce,vr=new he,Cr=new Ri,fa=class extends he{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ua(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Cx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new oi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zs),qu.copy(t.boundingBox).applyMatrix4(zs),this.boundingBox.union(qu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ri),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zs),Cr.copy(t.boundingSphere).applyMatrix4(zs),this.boundingSphere.union(Cr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(vr.geometry=this.geometry,vr.material=this.material,vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cr.copy(this.boundingSphere),Cr.applyMatrix4(n),t.ray.intersectsSphere(Cr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,zs),Zu.multiplyMatrices(n,zs),vr.matrixWorld=Zu,vr.raycast(t,Go);for(let o=0,a=Go.length;o<a;o++){let A=Go[o];A.instanceId=r,A.object=this,e.push(A)}Go.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ua(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new rl(new Float32Array(i*this.count),i,this.count,Fl,Nn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,A=i*t;r[A]=a,r.set(n,A+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ol=class extends Di{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},$u=new ce,al=new ia,Oo=new Ri,ko=new k,Or=class extends Ue{constructor(t=new Ye,e=new ol){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oo.copy(n.boundingSphere),Oo.applyMatrix4(i),Oo.radius+=r,t.ray.intersectsSphere(Oo)===!1)return;$u.copy(i).invert(),al.copy(t.ray).applyMatrix4($u);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),A=a*a,c=n.index,h=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=u,g=d;m<g;m++){let p=c.getX(m);ko.fromBufferAttribute(h,p),tf(ko,p,A,i,t,e,this)}}else{let u=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let m=u,g=d;m<g;m++)ko.fromBufferAttribute(h,m),tf(ko,m,A,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function tf(s,t,e,n,i,r,o){let a=al.distanceSqToPoint(s);if(a<e){let A=new k;al.closestPointToPoint(s,A),A.applyMatrix4(n);let c=i.ray.origin.distanceTo(A);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:A,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,A=r-1,c;for(;a<=A;)if(i=Math.floor(a+(A-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)A=i-1;else{A=i;break}if(i=A,n[i]===o)return i/(r-1);let l=n[i],u=n[i+1]-l,d=(o-l)/u;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),A=e||(o.isVector2?new ut:new k);return A.copy(a).sub(o).normalize(),A}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new k,i=[],r=[],o=[],a=new k,A=new ce;for(let d=0;d<=t;d++){let m=d/t;i[d]=this.getTangentAt(m,new k)}r[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,l=Math.abs(i[0].x),h=Math.abs(i[0].y),u=Math.abs(i[0].z);l<=c&&(c=l,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Re(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(A.makeRotationAxis(a,m))}o[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(Re(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(A.makeRotationAxis(i[m],d*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},kr=class extends xn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,A=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=A}getPoint(t,e=new ut){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,A=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let l=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=A-this.aX,d=c-this.aY;A=u*l-d*h+this.aX,c=u*h+d*l+this.aY}return n.set(A,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Al=class extends kr{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ol(){let s=0,t=0,e=0,n=0;function i(r,o,a,A){s=r,t=a,e=-3*r+3*o-2*a-A,n=2*r-2*o+a+A}return{initCatmullRom:function(r,o,a,A,c){i(o,a,c*(a-r),c*(A-o))},initNonuniformCatmullRom:function(r,o,a,A,c,l,h){let u=(o-r)/c-(a-r)/(c+l)+(a-o)/l,d=(a-o)/l-(A-o)/(l+h)+(A-a)/h;u*=l,d*=l,i(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var zo=new k,qA=new Ol,$A=new Ol,tc=new Ol,cl=class extends xn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new k){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),A=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:A===0&&a===r-1&&(a=r-2,A=1);let c,l;this.closed||a>0?c=i[(a-1)%r]:(zo.subVectors(i[0],i[1]).add(i[0]),c=zo);let h=i[a%r],u=i[(a+1)%r];if(this.closed||a+2<r?l=i[(a+2)%r]:(zo.subVectors(i[r-1],i[r-2]).add(i[r-1]),l=zo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(l),d);g<1e-4&&(g=1),m<1e-4&&(m=g),p<1e-4&&(p=g),qA.initNonuniformCatmullRom(c.x,h.x,u.x,l.x,m,g,p),$A.initNonuniformCatmullRom(c.y,h.y,u.y,l.y,m,g,p),tc.initNonuniformCatmullRom(c.z,h.z,u.z,l.z,m,g,p)}else this.curveType==="catmullrom"&&(qA.initCatmullRom(c.x,h.x,u.x,l.x,this.tension),$A.initCatmullRom(c.y,h.y,u.y,l.y,this.tension),tc.initCatmullRom(c.z,h.z,u.z,l.z,this.tension));return n.set(qA.calc(A),$A.calc(A),tc.calc(A)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new k().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ef(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,A=s*a;return(2*e-2*n+r+o)*A+(-3*e+3*n-2*r-o)*a+r*s+e}function Sx(s,t){let e=1-s;return e*e*t}function Ix(s,t){return 2*(1-s)*s*t}function Tx(s,t){return s*s*t}function Qr(s,t,e,n){return Sx(s,t)+Ix(s,e)+Tx(s,n)}function bx(s,t){let e=1-s;return e*e*e*t}function Rx(s,t){let e=1-s;return 3*e*e*s*t}function Dx(s,t){return 3*(1-s)*s*s*t}function Qx(s,t){return s*s*s*t}function Fr(s,t,e,n,i){return bx(s,t)+Rx(s,e)+Dx(s,n)+Qx(s,i)}var da=class extends xn{constructor(t=new ut,e=new ut,n=new ut,i=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ut){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fr(t,i.x,r.x,o.x,a.x),Fr(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ll=class extends xn{constructor(t=new k,e=new k,n=new k,i=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new k){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fr(t,i.x,r.x,o.x,a.x),Fr(t,i.y,r.y,o.y,a.y),Fr(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},pa=class extends xn{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hl=class extends xn{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ga=class extends xn{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Qr(t,i.x,r.x,o.x),Qr(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ul=class extends xn{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Qr(t,i.x,r.x,o.x),Qr(t,i.y,r.y,o.y),Qr(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ma=class extends xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,A=i[o===0?o:o-1],c=i[o],l=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(ef(a,A.x,c.x,l.x,h.x),ef(a,A.y,c.y,l.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ut().fromArray(i))}return this}},fl=Object.freeze({__proto__:null,ArcCurve:Al,CatmullRomCurve3:cl,CubicBezierCurve:da,CubicBezierCurve3:ll,EllipseCurve:kr,LineCurve:pa,LineCurve3:hl,QuadraticBezierCurve:ga,QuadraticBezierCurve3:ul,SplineCurve:ma}),dl=class extends xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],A=a.getLength(),c=A===0?0:1-o/A;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,A=o.getPoints(a);for(let c=0;c<A.length;c++){let l=A[c];n&&n.equals(l)||(e.push(l),n=l)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new fl[i.type]().fromJSON(i))}return this}},In=class extends dl{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new pa(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new ga(this.currentPoint.clone(),new ut(t,e),new ut(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new da(this.currentPoint.clone(),new ut(t,e),new ut(n,i),new ut(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ma(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,A=this.currentPoint.y;return this.absarc(t+a,e+A,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,A){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(t+c,e+l,n,i,r,o,a,A),this}absellipse(t,e,n,i,r,o,a,A){let c=new kr(t,e,n,i,r,o,a,A);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Ea=class s extends Ye{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],A=[],c=new k,l=new ut;o.push(0,0,0),a.push(0,0,1),A.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){let d=n+h/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),l.x=(o[u]/t+1)/2,l.y=(o[u+1]/t+1)/2,A.push(l.x,l.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Be(o,3)),this.setAttribute("normal",new Be(a,3)),this.setAttribute("uv",new Be(A,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var Ln=class extends In{constructor(t){super(t),this.uuid=ps(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new In().fromJSON(i))}return this}},Fx={triangulate:function(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Uf(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,A,c,l,h,u,d;if(n&&(r=Gx(s,t,r,e)),s.length>80*e){a=c=s[0],A=l=s[1];for(let m=e;m<i;m+=e)h=s[m],u=s[m+1],h<a&&(a=h),u<A&&(A=u),h>c&&(c=h),u>l&&(l=u);d=Math.max(c-a,l-A),d=d!==0?32767/d:0}return zr(r,o,e,a,A,d,0),o}};function Uf(s,t,e,n,i){let r,o;if(i===jx(s,t,e,n)>0)for(r=t;r<e;r+=n)o=nf(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=nf(r,s[r],s[r+1],o);return o&&Ia(o,o.next)&&(Hr(o),o=o.next),o}function us(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Ia(e,e.next)||Ee(e.prev,e,e.next)===0)){if(Hr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function zr(s,t,e,n,i,r,o){if(!s)return;!o&&r&&Hx(s,n,i,r);let a=s,A,c;for(;s.prev!==s.next;){if(A=s.prev,c=s.next,r?Px(s,n,i,r):Ux(s)){t.push(A.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),Hr(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=Nx(us(s),t,e),zr(s,t,e,n,i,r,2)):o===2&&Lx(s,t,e,n,i,r):zr(us(s),t,e,n,i,r,1);break}}}function Ux(s){let t=s.prev,e=s,n=s.next;if(Ee(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,A=e.y,c=n.y,l=i<r?i<o?i:o:r<o?r:o,h=a<A?a<c?a:c:A<c?A:c,u=i>r?i>o?i:o:r>o?r:o,d=a>A?a>c?a:c:A>c?A:c,m=n.next;for(;m!==t;){if(m.x>=l&&m.x<=u&&m.y>=h&&m.y<=d&&Vs(i,a,r,A,o,c,m.x,m.y)&&Ee(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Px(s,t,e,n){let i=s.prev,r=s,o=s.next;if(Ee(i,r,o)>=0)return!1;let a=i.x,A=r.x,c=o.x,l=i.y,h=r.y,u=o.y,d=a<A?a<c?a:c:A<c?A:c,m=l<h?l<u?l:u:h<u?h:u,g=a>A?a>c?a:c:A>c?A:c,p=l>h?l>u?l:u:h>u?h:u,f=pl(d,m,t,e,n),B=pl(g,p,t,e,n),_=s.prevZ,E=s.nextZ;for(;_&&_.z>=f&&E&&E.z<=B;){if(_.x>=d&&_.x<=g&&_.y>=m&&_.y<=p&&_!==i&&_!==o&&Vs(a,l,A,h,c,u,_.x,_.y)&&Ee(_.prev,_,_.next)>=0||(_=_.prevZ,E.x>=d&&E.x<=g&&E.y>=m&&E.y<=p&&E!==i&&E!==o&&Vs(a,l,A,h,c,u,E.x,E.y)&&Ee(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;_&&_.z>=f;){if(_.x>=d&&_.x<=g&&_.y>=m&&_.y<=p&&_!==i&&_!==o&&Vs(a,l,A,h,c,u,_.x,_.y)&&Ee(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;E&&E.z<=B;){if(E.x>=d&&E.x<=g&&E.y>=m&&E.y<=p&&E!==i&&E!==o&&Vs(a,l,A,h,c,u,E.x,E.y)&&Ee(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function Nx(s,t,e){let n=s;do{let i=n.prev,r=n.next.next;!Ia(i,r)&&Pf(i,n,n.next,r)&&Yr(i,r)&&Yr(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Hr(n),Hr(n.next),n=s=r),n=n.next}while(n!==s);return us(n)}function Lx(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Jx(o,a)){let A=Nf(o,a);o=us(o,o.next),A=us(A,A.next),zr(o,t,e,n,i,r,0),zr(A,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Gx(s,t,e,n){let i=[],r,o,a,A,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,A=r<o-1?t[r+1]*n:s.length,c=Uf(s,a,A,n,!1),c===c.next&&(c.steiner=!0),i.push(Wx(c));for(i.sort(Ox),r=0;r<i.length;r++)e=kx(i[r],e);return e}function Ox(s,t){return s.x-t.x}function kx(s,t){let e=zx(s,t);if(!e)return t;let n=Nf(e,s);return us(n,n.next),us(e,e.next)}function zx(s,t){let e=t,n=-1/0,i,r=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,i=e.x<e.next.x?e:e.next,u===r))return i}e=e.next}while(e!==t);if(!i)return null;let a=i,A=i.x,c=i.y,l=1/0,h;e=i;do r>=e.x&&e.x>=A&&r!==e.x&&Vs(o<c?r:n,o,A,c,o<c?n:r,o,e.x,e.y)&&(h=Math.abs(o-e.y)/(r-e.x),Yr(e,s)&&(h<l||h===l&&(e.x>i.x||e.x===i.x&&Yx(i,e)))&&(i=e,l=h)),e=e.next;while(e!==a);return i}function Yx(s,t){return Ee(s.prev,s,t.prev)<0&&Ee(t.next,s,s.next)<0}function Hx(s,t,e,n){let i=s;do i.z===0&&(i.z=pl(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Vx(i)}function Vx(s){let t,e,n,i,r,o,a,A,c=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(A=c;a>0||A>0&&n;)a!==0&&(A===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,A--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,c*=2}while(o>1);return s}function pl(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Wx(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Vs(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Jx(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Xx(s,t)&&(Yr(s,t)&&Yr(t,s)&&Kx(s,t)&&(Ee(s.prev,s,t.prev)||Ee(s,t.prev,t))||Ia(s,t)&&Ee(s.prev,s,s.next)>0&&Ee(t.prev,t,t.next)>0)}function Ee(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Ia(s,t){return s.x===t.x&&s.y===t.y}function Pf(s,t,e,n){let i=Ho(Ee(s,t,e)),r=Ho(Ee(s,t,n)),o=Ho(Ee(e,n,s)),a=Ho(Ee(e,n,t));return!!(i!==r&&o!==a||i===0&&Yo(s,e,t)||r===0&&Yo(s,n,t)||o===0&&Yo(e,s,n)||a===0&&Yo(e,t,n))}function Yo(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Ho(s){return s>0?1:s<0?-1:0}function Xx(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Pf(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Yr(s,t){return Ee(s.prev,s,s.next)<0?Ee(s,t,s.next)>=0&&Ee(s,s.prev,t)>=0:Ee(s,t,s.prev)<0||Ee(s,s.next,t)<0}function Kx(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Nf(s,t){let e=new gl(s.i,s.x,s.y),n=new gl(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function nf(s,t,e,n){let i=new gl(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Hr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function gl(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function jx(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Si=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];sf(t),rf(n,t);let o=t.length;e.forEach(sf);for(let A=0;A<e.length;A++)i.push(o),o+=e[A].length,rf(n,e[A]);let a=Fx.triangulate(n,i);for(let A=0;A<a.length;A+=3)r.push(a.slice(A,A+3));return r}};function sf(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function rf(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Vr=class s extends Ye{constructor(t=new Ln([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,A=t.length;a<A;a++){let c=t[a];o(c)}this.setAttribute("position",new Be(i,3)),this.setAttribute("uv",new Be(r,2)),this.computeVertexNormals();function o(a){let A=[],c=e.curveSegments!==void 0?e.curveSegments:12,l=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,B=e.UVGenerator!==void 0?e.UVGenerator:Zx,_,E=!1,b,S,I,D;f&&(_=f.getSpacedPoints(l),E=!0,u=!1,b=f.computeFrenetFrames(l,!1),S=new k,I=new k,D=new k),u||(p=0,d=0,m=0,g=0);let x=a.extractPoints(c),M=x.shape,P=x.holes;if(!Si.isClockWise(M)){M=M.reverse();for(let K=0,et=P.length;K<et;K++){let v=P[K];Si.isClockWise(v)&&(P[K]=v.reverse())}}let H=Si.triangulateShape(M,P),X=M;for(let K=0,et=P.length;K<et;K++){let v=P[K];M=M.concat(v)}function it(K,et,v){return et||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(et,v)}let W=M.length,tt=H.length;function L(K,et,v){let nt,Z,ot,N=K.x-et.x,F=K.y-et.y,at=v.x-K.x,T=v.y-K.y,y=N*N+F*F,V=N*T-F*at;if(Math.abs(V)>Number.EPSILON){let st=Math.sqrt(y),ht=Math.sqrt(at*at+T*T),At=et.x-F/st,Dt=et.y+N/st,xt=v.x-T/ht,yt=v.y+at/ht,Ht=((xt-At)*T-(yt-Dt)*at)/(N*T-F*at);nt=At+N*Ht-K.x,Z=Dt+F*Ht-K.y;let mt=nt*nt+Z*Z;if(mt<=2)return new ut(nt,Z);ot=Math.sqrt(mt/2)}else{let st=!1;N>Number.EPSILON?at>Number.EPSILON&&(st=!0):N<-Number.EPSILON?at<-Number.EPSILON&&(st=!0):Math.sign(F)===Math.sign(T)&&(st=!0),st?(nt=-F,Z=N,ot=Math.sqrt(y)):(nt=N,Z=F,ot=Math.sqrt(y/2))}return new ut(nt/ot,Z/ot)}let gt=[];for(let K=0,et=X.length,v=et-1,nt=K+1;K<et;K++,v++,nt++)v===et&&(v=0),nt===et&&(nt=0),gt[K]=L(X[K],X[v],X[nt]);let dt=[],_t,Rt=gt.concat();for(let K=0,et=P.length;K<et;K++){let v=P[K];_t=[];for(let nt=0,Z=v.length,ot=Z-1,N=nt+1;nt<Z;nt++,ot++,N++)ot===Z&&(ot=0),N===Z&&(N=0),_t[nt]=L(v[nt],v[ot],v[N]);dt.push(_t),Rt=Rt.concat(_t)}for(let K=0;K<p;K++){let et=K/p,v=d*Math.cos(et*Math.PI/2),nt=m*Math.sin(et*Math.PI/2)+g;for(let Z=0,ot=X.length;Z<ot;Z++){let N=it(X[Z],gt[Z],nt);C(N.x,N.y,-v)}for(let Z=0,ot=P.length;Z<ot;Z++){let N=P[Z];_t=dt[Z];for(let F=0,at=N.length;F<at;F++){let T=it(N[F],_t[F],nt);C(T.x,T.y,-v)}}}let Kt=m+g;for(let K=0;K<W;K++){let et=u?it(M[K],Rt[K],Kt):M[K];E?(I.copy(b.normals[0]).multiplyScalar(et.x),S.copy(b.binormals[0]).multiplyScalar(et.y),D.copy(_[0]).add(I).add(S),C(D.x,D.y,D.z)):C(et.x,et.y,0)}for(let K=1;K<=l;K++)for(let et=0;et<W;et++){let v=u?it(M[et],Rt[et],Kt):M[et];E?(I.copy(b.normals[K]).multiplyScalar(v.x),S.copy(b.binormals[K]).multiplyScalar(v.y),D.copy(_[K]).add(I).add(S),C(D.x,D.y,D.z)):C(v.x,v.y,h/l*K)}for(let K=p-1;K>=0;K--){let et=K/p,v=d*Math.cos(et*Math.PI/2),nt=m*Math.sin(et*Math.PI/2)+g;for(let Z=0,ot=X.length;Z<ot;Z++){let N=it(X[Z],gt[Z],nt);C(N.x,N.y,h+v)}for(let Z=0,ot=P.length;Z<ot;Z++){let N=P[Z];_t=dt[Z];for(let F=0,at=N.length;F<at;F++){let T=it(N[F],_t[F],nt);E?C(T.x,T.y+_[l-1].y,_[l-1].x+v):C(T.x,T.y,h+v)}}}U(),Q();function U(){let K=i.length/3;if(u){let et=0,v=W*et;for(let nt=0;nt<tt;nt++){let Z=H[nt];q(Z[2]+v,Z[1]+v,Z[0]+v)}et=l+p*2,v=W*et;for(let nt=0;nt<tt;nt++){let Z=H[nt];q(Z[0]+v,Z[1]+v,Z[2]+v)}}else{for(let et=0;et<tt;et++){let v=H[et];q(v[2],v[1],v[0])}for(let et=0;et<tt;et++){let v=H[et];q(v[0]+W*l,v[1]+W*l,v[2]+W*l)}}n.addGroup(K,i.length/3-K,0)}function Q(){let K=i.length/3,et=0;R(X,et),et+=X.length;for(let v=0,nt=P.length;v<nt;v++){let Z=P[v];R(Z,et),et+=Z.length}n.addGroup(K,i.length/3-K,1)}function R(K,et){let v=K.length;for(;--v>=0;){let nt=v,Z=v-1;Z<0&&(Z=K.length-1);for(let ot=0,N=l+p*2;ot<N;ot++){let F=W*ot,at=W*(ot+1),T=et+nt+F,y=et+Z+F,V=et+Z+at,st=et+nt+at;ct(T,y,V,st)}}}function C(K,et,v){A.push(K),A.push(et),A.push(v)}function q(K,et,v){J(K),J(et),J(v);let nt=i.length/3,Z=B.generateTopUV(n,i,nt-3,nt-2,nt-1);ft(Z[0]),ft(Z[1]),ft(Z[2])}function ct(K,et,v,nt){J(K),J(et),J(nt),J(et),J(v),J(nt);let Z=i.length/3,ot=B.generateSideWallUV(n,i,Z-6,Z-3,Z-2,Z-1);ft(ot[0]),ft(ot[1]),ft(ot[3]),ft(ot[1]),ft(ot[2]),ft(ot[3])}function J(K){i.push(A[K*3+0]),i.push(A[K*3+1]),i.push(A[K*3+2])}function ft(K){r.push(K.x),r.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return qx(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new fl[i.type]().fromJSON(i)),new s(n,t.options)}},Zx={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],A=t[n*3+1],c=t[i*3],l=t[i*3+1];return[new ut(r,o),new ut(a,A),new ut(c,l)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],A=t[e*3+2],c=t[n*3],l=t[n*3+1],h=t[n*3+2],u=t[i*3],d=t[i*3+1],m=t[i*3+2],g=t[r*3],p=t[r*3+1],f=t[r*3+2];return Math.abs(a-l)<Math.abs(o-c)?[new ut(o,1-A),new ut(c,1-h),new ut(u,1-m),new ut(g,1-f)]:[new ut(a,1-A),new ut(l,1-h),new ut(d,1-m),new ut(p,1-f)]}};function qx(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Wr=class s extends Ye{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let A=Math.min(o+a,Math.PI),c=0,l=[],h=new k,u=new k,d=[],m=[],g=[],p=[];for(let f=0;f<=n;f++){let B=[],_=f/n,E=0;f===0&&o===0?E=.5/e:f===n&&A===Math.PI&&(E=-.5/e);for(let b=0;b<=e;b++){let S=b/e;h.x=-t*Math.cos(i+S*r)*Math.sin(o+_*a),h.y=t*Math.cos(o+_*a),h.z=t*Math.sin(i+S*r)*Math.sin(o+_*a),m.push(h.x,h.y,h.z),u.copy(h).normalize(),g.push(u.x,u.y,u.z),p.push(S+E,1-_),B.push(c++)}l.push(B)}for(let f=0;f<n;f++)for(let B=0;B<e;B++){let _=l[f][B+1],E=l[f][B],b=l[f+1][B],S=l[f+1][B+1];(f!==0||o>0)&&d.push(_,E,S),(f!==n-1||A<Math.PI)&&d.push(E,b,S)}this.setIndex(d),this.setAttribute("position",new Be(m,3)),this.setAttribute("normal",new Be(g,3)),this.setAttribute("uv",new Be(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Jr=class extends Di{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wf,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Xr=class extends Jr{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ut(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Re(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ot(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ot(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ot(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Vo(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function $x(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var nr=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let A=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===A)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ml=class extends nr{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tu,endingEnd:tu}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],A=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case eu:r=t,a=2*e-n;break;case nu:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(A===void 0)switch(this.getSettings_().endingEnd){case eu:o=t,A=2*n-e;break;case nu:o=1,A=n+i[1]-i[0];break;default:o=t-1,A=e}let c=(n-e)*.5,l=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(A-n),this._offsetPrev=r*l,this._offsetNext=o*l}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=t*a,c=A-a,l=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-e)/(i-e),g=m*m,p=g*m,f=-u*p+2*u*g-u*m,B=(1+u)*p+(-1.5-2*u)*g+(-.5+u)*m+1,_=(-1-d)*p+(1.5+d)*g+.5*m,E=d*p-d*g;for(let b=0;b!==a;++b)r[b]=f*o[l+b]+B*o[c+b]+_*o[A+b]+E*o[h+b];return r}},El=class extends nr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=t*a,c=A-a,l=(n-e)/(i-e),h=1-l;for(let u=0;u!==a;++u)r[u]=o[c+u]*h+o[A+u]*l;return r}},_l=class extends nr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Tn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Vo(e,this.TimeBufferType),this.values=Vo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Vo(t.times,Array),values:Vo(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new _l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new El(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ml(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case qo:e=this.InterpolantFactoryMethodDiscrete;break;case zc:e=this.InterpolantFactoryMethodLinear;break;case vA:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qo;case this.InterpolantFactoryMethodLinear:return zc;case this.InterpolantFactoryMethodSmooth:return vA}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let A=n[a];if(typeof A=="number"&&isNaN(A)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,A),t=!1;break}if(o!==null&&o>A){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,A,o),t=!1;break}o=A}if(i!==void 0&&$x(i))for(let a=0,A=i.length;a!==A;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===vA,r=t.length-1,o=1;for(let a=1;a<r;++a){let A=!1,c=t[a],l=t[a+1];if(c!==l&&(a!==1||c!==t[0]))if(i)A=!0;else{let h=a*n,u=h-n,d=h+n;for(let m=0;m!==n;++m){let g=e[h+m];if(g!==e[u+m]||g!==e[d+m]){A=!0;break}}}if(A){if(a!==o){t[o]=t[a];let h=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[h+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,A=o*n,c=0;c!==n;++c)e[A+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=zc;var fs=class extends Tn{constructor(t,e,n){super(t,e,n)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=qo;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var xl=class extends Tn{};xl.prototype.ValueTypeName="color";var Ml=class extends Tn{};Ml.prototype.ValueTypeName="number";var yl=class extends nr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=(n-e)/(i-e),c=t*a;for(let l=c+a;c!==l;c+=4)bi.slerpFlat(r,0,o,c-a,o,c,A);return r}},_a=class extends Tn{InterpolantFactoryMethodLinear(t){return new yl(this.times,this.values,this.getValueSize(),t)}};_a.prototype.ValueTypeName="quaternion";_a.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends Tn{constructor(t,e,n){super(t,e,n)}};ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=qo;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Bl=class extends Tn{};Bl.prototype.ValueTypeName="vector";var of={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},wl=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,A,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(l){a++,r===!1&&i.onStart!==void 0&&i.onStart(l,o,a),r=!0},this.itemEnd=function(l){o++,i.onProgress!==void 0&&i.onProgress(l,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(l){i.onError!==void 0&&i.onError(l)},this.resolveURL=function(l){return A?A(l):l},this.setURLModifier=function(l){return A=l,this},this.addHandler=function(l,h){return c.push(l,h),this},this.removeHandler=function(l){let h=c.indexOf(l);return h!==-1&&c.splice(h,2),this},this.getHandler=function(l){for(let h=0,u=c.length;h<u;h+=2){let d=c[h],m=c[h+1];if(d.global&&(d.lastIndex=0),d.test(l))return m}return null}}},tM=new wl,Fi=class{constructor(t){this.manager=t!==void 0?t:tM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Fi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zn={},vl=class extends Error{constructor(t,e){super(t),this.response=e}},ir=class extends Fi{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=of.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(Zn[t]!==void 0){Zn[t].push({onLoad:e,onProgress:n,onError:i});return}Zn[t]=[],Zn[t].push({onLoad:e,onProgress:n,onError:i});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,A=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let l=Zn[t],h=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=u?parseInt(u):0,m=d!==0,g=0,p=new ReadableStream({start(f){B();function B(){h.read().then(({done:_,value:E})=>{if(_)f.close();else{g+=E.byteLength;let b=new ProgressEvent("progress",{lengthComputable:m,loaded:g,total:d});for(let S=0,I=l.length;S<I;S++){let D=l[S];D.onProgress&&D.onProgress(b)}f.enqueue(E),B()}},_=>{f.error(_)})}}});return new Response(p)}else throw new vl(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(A){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(l=>new DOMParser().parseFromString(l,a));case"json":return c.json();default:if(a===void 0)return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),u=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{of.add(t,c);let l=Zn[t];delete Zn[t];for(let h=0,u=l.length;h<u;h++){let d=l[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let l=Zn[t];if(l===void 0)throw this.manager.itemError(t),c;delete Zn[t];for(let h=0,u=l.length;h<u;h++){let d=l[h];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}};var Kr=class extends Ue{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var ec=new ce,af=new k,Af=new k,xa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Lr,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;af.setFromMatrixPosition(t.matrixWorld),e.position.copy(af),Af.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Af),e.updateMatrixWorld(),ec.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ec),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ec)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var cf=new ce,Sr=new k,nc=new k,Cl=class extends xa{constructor(){super(new ke(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ut(4,2),this._viewportCount=6,this._viewports=[new ae(2,1,1,1),new ae(0,1,1,1),new ae(3,1,1,1),new ae(1,1,1,1),new ae(3,0,1,1),new ae(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Sr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Sr),nc.copy(n.position),nc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(nc),n.updateMatrixWorld(),i.makeTranslation(-Sr.x,-Sr.y,-Sr.z),cf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cf)}},jr=class extends Kr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Cl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Sl=class extends xa{constructor(){super(new ca(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ma=class extends Kr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.shadow=new Sl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},ya=class extends Kr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Ba=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=lf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=lf();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function lf(){return performance.now()}var kl="\\[\\]\\.:\\/",eM=new RegExp("["+kl+"]","g"),zl="[^"+kl+"]",nM="[^"+kl.replace("\\.","")+"]",iM=/((?:WC+[\/:])*)/.source.replace("WC",zl),sM=/(WCOD+)?/.source.replace("WCOD",nM),rM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zl),oM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zl),aM=new RegExp("^"+iM+sM+rM+oM+"$"),AM=["material","materials","bones","map"],Il=class{constructor(t,e,n){let i=n||pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},pe=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(eM,"")}static parseTrackName(t){let e=aM.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);AM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let A=n(a.children);if(A)return A}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let l=0;l<t.length;l++)if(t[l].name===c){c=l;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let A=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}A=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(A=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(A=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[A],this.setValue=this.SetterByBindingTypeAndVersioning[A][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pe.Composite=Il;pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pe.prototype.GetterByBindingType=[pe.prototype._getValue_direct,pe.prototype._getValue_array,pe.prototype._getValue_arrayElement,pe.prototype._getValue_toArray];pe.prototype.SetterByBindingTypeAndVersioning=[[pe.prototype._setValue_direct,pe.prototype._setValue_direct_setNeedsUpdate,pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_array,pe.prototype._setValue_array_setNeedsUpdate,pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_arrayElement,pe.prototype._setValue_arrayElement_setNeedsUpdate,pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_fromArray,pe.prototype._setValue_fromArray_setNeedsUpdate,pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var DM=new Float32Array(1);var hf=new ut,wa=class{constructor(t=new ut(1/0,1/0),e=new ut(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=hf.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hf).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};var Mn=class{constructor(){this.type="ShapePath",this.color=new Ot,this.subPaths=[],this.currentPath=null}moveTo(t,e){return this.currentPath=new In,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,i){return this.currentPath.quadraticCurveTo(t,e,n,i),this}bezierCurveTo(t,e,n,i,r,o){return this.currentPath.bezierCurveTo(t,e,n,i,r,o),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(t){function e(f){let B=[];for(let _=0,E=f.length;_<E;_++){let b=f[_],S=new Ln;S.curves=b.curves,B.push(S)}return B}function n(f,B){let _=B.length,E=!1;for(let b=_-1,S=0;S<_;b=S++){let I=B[b],D=B[S],x=D.x-I.x,M=D.y-I.y;if(Math.abs(M)>Number.EPSILON){if(M<0&&(I=B[S],x=-x,D=B[b],M=-M),f.y<I.y||f.y>D.y)continue;if(f.y===I.y){if(f.x===I.x)return!0}else{let P=M*(f.x-I.x)-x*(f.y-I.y);if(P===0)return!0;if(P<0)continue;E=!E}}else{if(f.y!==I.y)continue;if(D.x<=f.x&&f.x<=I.x||I.x<=f.x&&f.x<=D.x)return!0}}return E}let i=Si.isClockWise,r=this.subPaths;if(r.length===0)return[];let o,a,A,c=[];if(r.length===1)return a=r[0],A=new Ln,A.curves=a.curves,c.push(A),c;let l=!i(r[0].getPoints());l=t?!l:l;let h=[],u=[],d=[],m=0,g;u[m]=void 0,d[m]=[];for(let f=0,B=r.length;f<B;f++)a=r[f],g=a.getPoints(),o=i(g),o=t?!o:o,o?(!l&&u[m]&&m++,u[m]={s:new Ln,p:g},u[m].s.curves=a.curves,l&&m++,d[m]=[]):d[m].push({h:a,p:g[0]});if(!u[0])return e(r);if(u.length>1){let f=!1,B=0;for(let _=0,E=u.length;_<E;_++)h[_]=[];for(let _=0,E=u.length;_<E;_++){let b=d[_];for(let S=0;S<b.length;S++){let I=b[S],D=!0;for(let x=0;x<u.length;x++)n(I.p,u[x].p)&&(_!==x&&B++,D?(D=!1,h[x].push(I)):f=!0);D&&h[_].push(I)}}B>0&&f===!1&&(d=h)}let p;for(let f=0,B=u.length;f<B;f++){A=u[f].s,c.push(A),p=d[f];for(let _=0,E=p.length;_<E;_++)A.holes.push(p[_].h)}return c}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Tl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Tl);var cM=sn,qr=class s extends Fi{constructor(t){super(t),this.defaultDPI=90,this.defaultUnit="px"}load(t,e,n,i){let r=this,o=new ir(r.manager);o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(t,function(a){try{e(r.parse(a))}catch(A){i?i(A):console.error(A),r.manager.itemError(t)}},n,i)}parse(t){let e=this;function n(U,Q){if(U.nodeType!==1)return;let R=E(U),C=!1,q=null;switch(U.nodeName){case"svg":Q=m(U,Q);break;case"style":r(U);break;case"g":Q=m(U,Q);break;case"path":Q=m(U,Q),U.hasAttribute("d")&&(q=i(U));break;case"rect":Q=m(U,Q),q=A(U);break;case"polygon":Q=m(U,Q),q=c(U);break;case"polyline":Q=m(U,Q),q=l(U);break;case"circle":Q=m(U,Q),q=h(U);break;case"ellipse":Q=m(U,Q),q=u(U);break;case"line":Q=m(U,Q),q=d(U);break;case"defs":C=!0;break;case"use":Q=m(U,Q);let ft=(U.getAttributeNS("http://www.w3.org/1999/xlink","href")||"").substring(1),K=U.viewportElement.getElementById(ft);K?n(K,Q):console.warn("SVGLoader: 'use node' references non-existent node id: "+ft);break;default:}q&&(Q.fill!==void 0&&Q.fill!=="none"&&q.color.setStyle(Q.fill,cM),S(q,_t),z.push(q),q.userData={node:U,style:Q});let ct=U.childNodes;for(let J=0;J<ct.length;J++){let ft=ct[J];C&&ft.nodeName!=="style"&&ft.nodeName!=="defs"||n(ft,Q)}R&&(X.pop(),X.length>0?_t.copy(X[X.length-1]):_t.identity())}function i(U){let Q=new Mn,R=new ut,C=new ut,q=new ut,ct=!0,J=!1,ft=U.getAttribute("d");if(ft===""||ft==="none")return null;let K=ft.match(/[a-df-z][^a-df-z]*/ig);for(let et=0,v=K.length;et<v;et++){let nt=K[et],Z=nt.charAt(0),ot=nt.slice(1).trim();ct===!0&&(J=!0,ct=!1);let N;switch(Z){case"M":N=p(ot);for(let F=0,at=N.length;F<at;F+=2)R.x=N[F+0],R.y=N[F+1],C.x=R.x,C.y=R.y,F===0?Q.moveTo(R.x,R.y):Q.lineTo(R.x,R.y),F===0&&q.copy(R);break;case"H":N=p(ot);for(let F=0,at=N.length;F<at;F++)R.x=N[F],C.x=R.x,C.y=R.y,Q.lineTo(R.x,R.y),F===0&&J===!0&&q.copy(R);break;case"V":N=p(ot);for(let F=0,at=N.length;F<at;F++)R.y=N[F],C.x=R.x,C.y=R.y,Q.lineTo(R.x,R.y),F===0&&J===!0&&q.copy(R);break;case"L":N=p(ot);for(let F=0,at=N.length;F<at;F+=2)R.x=N[F+0],R.y=N[F+1],C.x=R.x,C.y=R.y,Q.lineTo(R.x,R.y),F===0&&J===!0&&q.copy(R);break;case"C":N=p(ot);for(let F=0,at=N.length;F<at;F+=6)Q.bezierCurveTo(N[F+0],N[F+1],N[F+2],N[F+3],N[F+4],N[F+5]),C.x=N[F+2],C.y=N[F+3],R.x=N[F+4],R.y=N[F+5],F===0&&J===!0&&q.copy(R);break;case"S":N=p(ot);for(let F=0,at=N.length;F<at;F+=4)Q.bezierCurveTo(g(R.x,C.x),g(R.y,C.y),N[F+0],N[F+1],N[F+2],N[F+3]),C.x=N[F+0],C.y=N[F+1],R.x=N[F+2],R.y=N[F+3],F===0&&J===!0&&q.copy(R);break;case"Q":N=p(ot);for(let F=0,at=N.length;F<at;F+=4)Q.quadraticCurveTo(N[F+0],N[F+1],N[F+2],N[F+3]),C.x=N[F+0],C.y=N[F+1],R.x=N[F+2],R.y=N[F+3],F===0&&J===!0&&q.copy(R);break;case"T":N=p(ot);for(let F=0,at=N.length;F<at;F+=2){let T=g(R.x,C.x),y=g(R.y,C.y);Q.quadraticCurveTo(T,y,N[F+0],N[F+1]),C.x=T,C.y=y,R.x=N[F+0],R.y=N[F+1],F===0&&J===!0&&q.copy(R)}break;case"A":N=p(ot,[3,4],7);for(let F=0,at=N.length;F<at;F+=7){if(N[F+5]==R.x&&N[F+6]==R.y)continue;let T=R.clone();R.x=N[F+5],R.y=N[F+6],C.x=R.x,C.y=R.y,o(Q,N[F],N[F+1],N[F+2],N[F+3],N[F+4],T,R),F===0&&J===!0&&q.copy(R)}break;case"m":N=p(ot);for(let F=0,at=N.length;F<at;F+=2)R.x+=N[F+0],R.y+=N[F+1],C.x=R.x,C.y=R.y,F===0?Q.moveTo(R.x,R.y):Q.lineTo(R.x,R.y),F===0&&q.copy(R);break;case"h":N=p(ot);for(let F=0,at=N.length;F<at;F++)R.x+=N[F],C.x=R.x,C.y=R.y,Q.lineTo(R.x,R.y),F===0&&J===!0&&q.copy(R);break;case"v":N=p(ot);for(let F=0,at=N.length;F<at;F++)R.y+=N[F],C.x=R.x,C.y=R.y,Q.lineTo(R.x,R.y),F===0&&J===!0&&q.copy(R);break;case"l":N=p(ot);for(let F=0,at=N.length;F<at;F+=2)R.x+=N[F+0],R.y+=N[F+1],C.x=R.x,C.y=R.y,Q.lineTo(R.x,R.y),F===0&&J===!0&&q.copy(R);break;case"c":N=p(ot);for(let F=0,at=N.length;F<at;F+=6)Q.bezierCurveTo(R.x+N[F+0],R.y+N[F+1],R.x+N[F+2],R.y+N[F+3],R.x+N[F+4],R.y+N[F+5]),C.x=R.x+N[F+2],C.y=R.y+N[F+3],R.x+=N[F+4],R.y+=N[F+5],F===0&&J===!0&&q.copy(R);break;case"s":N=p(ot);for(let F=0,at=N.length;F<at;F+=4)Q.bezierCurveTo(g(R.x,C.x),g(R.y,C.y),R.x+N[F+0],R.y+N[F+1],R.x+N[F+2],R.y+N[F+3]),C.x=R.x+N[F+0],C.y=R.y+N[F+1],R.x+=N[F+2],R.y+=N[F+3],F===0&&J===!0&&q.copy(R);break;case"q":N=p(ot);for(let F=0,at=N.length;F<at;F+=4)Q.quadraticCurveTo(R.x+N[F+0],R.y+N[F+1],R.x+N[F+2],R.y+N[F+3]),C.x=R.x+N[F+0],C.y=R.y+N[F+1],R.x+=N[F+2],R.y+=N[F+3],F===0&&J===!0&&q.copy(R);break;case"t":N=p(ot);for(let F=0,at=N.length;F<at;F+=2){let T=g(R.x,C.x),y=g(R.y,C.y);Q.quadraticCurveTo(T,y,R.x+N[F+0],R.y+N[F+1]),C.x=T,C.y=y,R.x=R.x+N[F+0],R.y=R.y+N[F+1],F===0&&J===!0&&q.copy(R)}break;case"a":N=p(ot,[3,4],7);for(let F=0,at=N.length;F<at;F+=7){if(N[F+5]==0&&N[F+6]==0)continue;let T=R.clone();R.x+=N[F+5],R.y+=N[F+6],C.x=R.x,C.y=R.y,o(Q,N[F],N[F+1],N[F+2],N[F+3],N[F+4],T,R),F===0&&J===!0&&q.copy(R)}break;case"Z":case"z":Q.currentPath.autoClose=!0,Q.currentPath.curves.length>0&&(R.copy(q),Q.currentPath.currentPoint.copy(R),ct=!0);break;default:console.warn(nt)}J=!1}return Q}function r(U){if(!(!U.sheet||!U.sheet.cssRules||!U.sheet.cssRules.length))for(let Q=0;Q<U.sheet.cssRules.length;Q++){let R=U.sheet.cssRules[Q];if(R.type!==1)continue;let C=R.selectorText.split(/,/gm).filter(Boolean).map(q=>q.trim());for(let q=0;q<C.length;q++){let ct=Object.fromEntries(Object.entries(R.style).filter(([,J])=>J!==""));H[C[q]]=Object.assign(H[C[q]]||{},ct)}}}function o(U,Q,R,C,q,ct,J,ft){if(Q==0||R==0){U.lineTo(ft.x,ft.y);return}C=C*Math.PI/180,Q=Math.abs(Q),R=Math.abs(R);let K=(J.x-ft.x)/2,et=(J.y-ft.y)/2,v=Math.cos(C)*K+Math.sin(C)*et,nt=-Math.sin(C)*K+Math.cos(C)*et,Z=Q*Q,ot=R*R,N=v*v,F=nt*nt,at=N/Z+F/ot;if(at>1){let Ht=Math.sqrt(at);Q=Ht*Q,R=Ht*R,Z=Q*Q,ot=R*R}let T=Z*F+ot*N,y=(Z*ot-T)/T,V=Math.sqrt(Math.max(0,y));q===ct&&(V=-V);let st=V*Q*nt/R,ht=-V*R*v/Q,At=Math.cos(C)*st-Math.sin(C)*ht+(J.x+ft.x)/2,Dt=Math.sin(C)*st+Math.cos(C)*ht+(J.y+ft.y)/2,xt=a(1,0,(v-st)/Q,(nt-ht)/R),yt=a((v-st)/Q,(nt-ht)/R,(-v-st)/Q,(-nt-ht)/R)%(Math.PI*2);U.currentPath.absellipse(At,Dt,Q,R,xt,xt+yt,ct===0,C)}function a(U,Q,R,C){let q=U*R+Q*C,ct=Math.sqrt(U*U+Q*Q)*Math.sqrt(R*R+C*C),J=Math.acos(Math.max(-1,Math.min(1,q/ct)));return U*C-Q*R<0&&(J=-J),J}function A(U){let Q=_(U.getAttribute("x")||0),R=_(U.getAttribute("y")||0),C=_(U.getAttribute("rx")||U.getAttribute("ry")||0),q=_(U.getAttribute("ry")||U.getAttribute("rx")||0),ct=_(U.getAttribute("width")),J=_(U.getAttribute("height")),ft=1-.551915024494,K=new Mn;return K.moveTo(Q+C,R),K.lineTo(Q+ct-C,R),(C!==0||q!==0)&&K.bezierCurveTo(Q+ct-C*ft,R,Q+ct,R+q*ft,Q+ct,R+q),K.lineTo(Q+ct,R+J-q),(C!==0||q!==0)&&K.bezierCurveTo(Q+ct,R+J-q*ft,Q+ct-C*ft,R+J,Q+ct-C,R+J),K.lineTo(Q+C,R+J),(C!==0||q!==0)&&K.bezierCurveTo(Q+C*ft,R+J,Q,R+J-q*ft,Q,R+J-q),K.lineTo(Q,R+q),(C!==0||q!==0)&&K.bezierCurveTo(Q,R+q*ft,Q+C*ft,R,Q+C,R),K}function c(U){function Q(ct,J,ft){let K=_(J),et=_(ft);q===0?C.moveTo(K,et):C.lineTo(K,et),q++}let R=/([+-]?\d*\.?\d+(?:e[+-]?\d+)?)(?:,|\s)([+-]?\d*\.?\d+(?:e[+-]?\d+)?)/g,C=new Mn,q=0;return U.getAttribute("points").replace(R,Q),C.currentPath.autoClose=!0,C}function l(U){function Q(ct,J,ft){let K=_(J),et=_(ft);q===0?C.moveTo(K,et):C.lineTo(K,et),q++}let R=/([+-]?\d*\.?\d+(?:e[+-]?\d+)?)(?:,|\s)([+-]?\d*\.?\d+(?:e[+-]?\d+)?)/g,C=new Mn,q=0;return U.getAttribute("points").replace(R,Q),C.currentPath.autoClose=!1,C}function h(U){let Q=_(U.getAttribute("cx")||0),R=_(U.getAttribute("cy")||0),C=_(U.getAttribute("r")||0),q=new In;q.absarc(Q,R,C,0,Math.PI*2);let ct=new Mn;return ct.subPaths.push(q),ct}function u(U){let Q=_(U.getAttribute("cx")||0),R=_(U.getAttribute("cy")||0),C=_(U.getAttribute("rx")||0),q=_(U.getAttribute("ry")||0),ct=new In;ct.absellipse(Q,R,C,q,0,Math.PI*2);let J=new Mn;return J.subPaths.push(ct),J}function d(U){let Q=_(U.getAttribute("x1")||0),R=_(U.getAttribute("y1")||0),C=_(U.getAttribute("x2")||0),q=_(U.getAttribute("y2")||0),ct=new Mn;return ct.moveTo(Q,R),ct.lineTo(C,q),ct.currentPath.autoClose=!1,ct}function m(U,Q){Q=Object.assign({},Q);let R={};if(U.hasAttribute("class")){let J=U.getAttribute("class").split(/\s/).filter(Boolean).map(ft=>ft.trim());for(let ft=0;ft<J.length;ft++)R=Object.assign(R,H["."+J[ft]])}U.hasAttribute("id")&&(R=Object.assign(R,H["#"+U.getAttribute("id")]));function C(J,ft,K){K===void 0&&(K=function(v){return v.startsWith("url")&&console.warn("SVGLoader: url access in attributes is not implemented."),v}),U.hasAttribute(J)&&(Q[ft]=K(U.getAttribute(J))),R[J]&&(Q[ft]=K(R[J])),U.style&&U.style[J]!==""&&(Q[ft]=K(U.style[J]))}function q(J){return Math.max(0,Math.min(1,_(J)))}function ct(J){return Math.max(0,_(J))}return C("fill","fill"),C("fill-opacity","fillOpacity",q),C("fill-rule","fillRule"),C("opacity","opacity",q),C("stroke","stroke"),C("stroke-opacity","strokeOpacity",q),C("stroke-width","strokeWidth",ct),C("stroke-linejoin","strokeLineJoin"),C("stroke-linecap","strokeLineCap"),C("stroke-miterlimit","strokeMiterLimit",ct),C("visibility","visibility"),Q}function g(U,Q){return U-(Q-U)}function p(U,Q,R){if(typeof U!="string")throw new TypeError("Invalid input: "+typeof U);let C={SEPARATOR:/[ \t\r\n\,.\-+]/,WHITESPACE:/[ \t\r\n]/,DIGIT:/[\d]/,SIGN:/[-+]/,POINT:/\./,COMMA:/,/,EXP:/e/i,FLAGS:/[01]/},q=0,ct=1,J=2,ft=3,K=q,et=!0,v="",nt="",Z=[];function ot(T,y,V){let st=new SyntaxError('Unexpected character "'+T+'" at index '+y+".");throw st.partial=V,st}function N(){v!==""&&(nt===""?Z.push(Number(v)):Z.push(Number(v)*Math.pow(10,Number(nt)))),v="",nt=""}let F,at=U.length;for(let T=0;T<at;T++){if(F=U[T],Array.isArray(Q)&&Q.includes(Z.length%R)&&C.FLAGS.test(F)){K=ct,v=F,N();continue}if(K===q){if(C.WHITESPACE.test(F))continue;if(C.DIGIT.test(F)||C.SIGN.test(F)){K=ct,v=F;continue}if(C.POINT.test(F)){K=J,v=F;continue}C.COMMA.test(F)&&(et&&ot(F,T,Z),et=!0)}if(K===ct){if(C.DIGIT.test(F)){v+=F;continue}if(C.POINT.test(F)){v+=F,K=J;continue}if(C.EXP.test(F)){K=ft;continue}C.SIGN.test(F)&&v.length===1&&C.SIGN.test(v[0])&&ot(F,T,Z)}if(K===J){if(C.DIGIT.test(F)){v+=F;continue}if(C.EXP.test(F)){K=ft;continue}C.POINT.test(F)&&v[v.length-1]==="."&&ot(F,T,Z)}if(K===ft){if(C.DIGIT.test(F)){nt+=F;continue}if(C.SIGN.test(F)){if(nt===""){nt+=F;continue}nt.length===1&&C.SIGN.test(nt)&&ot(F,T,Z)}}C.WHITESPACE.test(F)?(N(),K=q,et=!1):C.COMMA.test(F)?(N(),K=q,et=!0):C.SIGN.test(F)?(N(),K=ct,v=F):C.POINT.test(F)?(N(),K=J,v=F):ot(F,T,Z)}return N(),Z}let f=["mm","cm","in","pt","pc","px"],B={mm:{mm:1,cm:.1,in:1/25.4,pt:72/25.4,pc:6/25.4,px:-1},cm:{mm:10,cm:1,in:1/2.54,pt:72/2.54,pc:6/2.54,px:-1},in:{mm:25.4,cm:2.54,in:1,pt:72,pc:6,px:-1},pt:{mm:25.4/72,cm:2.54/72,in:1/72,pt:1,pc:6/72,px:-1},pc:{mm:25.4/6,cm:2.54/6,in:1/6,pt:72/6,pc:1,px:-1},px:{px:1}};function _(U){let Q="px";if(typeof U=="string"||U instanceof String)for(let C=0,q=f.length;C<q;C++){let ct=f[C];if(U.endsWith(ct)){Q=ct,U=U.substring(0,U.length-ct.length);break}}let R;return Q==="px"&&e.defaultUnit!=="px"?R=B.in[e.defaultUnit]/e.defaultDPI:(R=B[Q][e.defaultUnit],R<0&&(R=B[Q].in*e.defaultDPI)),R*parseFloat(U)}function E(U){if(!(U.hasAttribute("transform")||U.nodeName==="use"&&(U.hasAttribute("x")||U.hasAttribute("y"))))return null;let Q=b(U);return X.length>0&&Q.premultiply(X[X.length-1]),_t.copy(Q),X.push(Q),Q}function b(U){let Q=new Yt,R=it;if(U.nodeName==="use"&&(U.hasAttribute("x")||U.hasAttribute("y"))){let C=_(U.getAttribute("x")),q=_(U.getAttribute("y"));Q.translate(C,q)}if(U.hasAttribute("transform")){let C=U.getAttribute("transform").split(")");for(let q=C.length-1;q>=0;q--){let ct=C[q].trim();if(ct==="")continue;let J=ct.indexOf("("),ft=ct.length;if(J>0&&J<ft){let K=ct.slice(0,J),et=p(ct.slice(J+1));switch(R.identity(),K){case"translate":if(et.length>=1){let v=et[0],nt=0;et.length>=2&&(nt=et[1]),R.translate(v,nt)}break;case"rotate":if(et.length>=1){let v=0,nt=0,Z=0;v=et[0]*Math.PI/180,et.length>=3&&(nt=et[1],Z=et[2]),W.makeTranslation(-nt,-Z),tt.makeRotation(v),L.multiplyMatrices(tt,W),W.makeTranslation(nt,Z),R.multiplyMatrices(W,L)}break;case"scale":if(et.length>=1){let v=et[0],nt=v;et.length>=2&&(nt=et[1]),R.scale(v,nt)}break;case"skewX":et.length===1&&R.set(1,Math.tan(et[0]*Math.PI/180),0,0,1,0,0,0,1);break;case"skewY":et.length===1&&R.set(1,0,0,Math.tan(et[0]*Math.PI/180),1,0,0,0,1);break;case"matrix":et.length===6&&R.set(et[0],et[2],et[4],et[1],et[3],et[5],0,0,1);break}}Q.premultiply(R)}}return Q}function S(U,Q){function R(J){dt.set(J.x,J.y,1).applyMatrix3(Q),J.set(dt.x,dt.y)}function C(J){let ft=J.xRadius,K=J.yRadius,et=Math.cos(J.aRotation),v=Math.sin(J.aRotation),nt=new k(ft*et,ft*v,0),Z=new k(-K*v,K*et,0),ot=nt.applyMatrix3(Q),N=Z.applyMatrix3(Q),F=it.set(ot.x,N.x,0,ot.y,N.y,0,0,0,1),at=W.copy(F).invert(),V=tt.copy(at).transpose().multiply(at).elements,st=P(V[0],V[1],V[4]),ht=Math.sqrt(st.rt1),At=Math.sqrt(st.rt2);if(J.xRadius=1/ht,J.yRadius=1/At,J.aRotation=Math.atan2(st.sn,st.cs),!((J.aEndAngle-J.aStartAngle)%(2*Math.PI)<Number.EPSILON)){let xt=W.set(ht,0,0,0,At,0,0,0,1),yt=tt.set(st.cs,st.sn,0,-st.sn,st.cs,0,0,0,1),Ht=xt.multiply(yt).multiply(F),mt=Tt=>{let{x:Nt,y:Pt}=new k(Math.cos(Tt),Math.sin(Tt),0).applyMatrix3(Ht);return Math.atan2(Pt,Nt)};J.aStartAngle=mt(J.aStartAngle),J.aEndAngle=mt(J.aEndAngle),I(Q)&&(J.aClockwise=!J.aClockwise)}}function q(J){let ft=x(Q),K=M(Q);J.xRadius*=ft,J.yRadius*=K;let et=ft>Number.EPSILON?Math.atan2(Q.elements[1],Q.elements[0]):Math.atan2(-Q.elements[3],Q.elements[4]);J.aRotation+=et,I(Q)&&(J.aStartAngle*=-1,J.aEndAngle*=-1,J.aClockwise=!J.aClockwise)}let ct=U.subPaths;for(let J=0,ft=ct.length;J<ft;J++){let et=ct[J].curves;for(let v=0;v<et.length;v++){let nt=et[v];nt.isLineCurve?(R(nt.v1),R(nt.v2)):nt.isCubicBezierCurve?(R(nt.v0),R(nt.v1),R(nt.v2),R(nt.v3)):nt.isQuadraticBezierCurve?(R(nt.v0),R(nt.v1),R(nt.v2)):nt.isEllipseCurve&&(gt.set(nt.aX,nt.aY),R(gt),nt.aX=gt.x,nt.aY=gt.y,D(Q)?C(nt):q(nt))}}}function I(U){let Q=U.elements;return Q[0]*Q[4]-Q[1]*Q[3]<0}function D(U){let Q=U.elements,R=Q[0]*Q[3]+Q[1]*Q[4];if(R===0)return!1;let C=x(U),q=M(U);return Math.abs(R/(C*q))>Number.EPSILON}function x(U){let Q=U.elements;return Math.sqrt(Q[0]*Q[0]+Q[1]*Q[1])}function M(U){let Q=U.elements;return Math.sqrt(Q[3]*Q[3]+Q[4]*Q[4])}function P(U,Q,R){let C,q,ct,J,ft,K=U+R,et=U-R,v=Math.sqrt(et*et+4*Q*Q);return K>0?(C=.5*(K+v),ft=1/C,q=U*ft*R-Q*ft*Q):K<0?q=.5*(K-v):(C=.5*v,q=-.5*v),et>0?ct=et+v:ct=et-v,Math.abs(ct)>2*Math.abs(Q)?(ft=-2*Q/ct,J=1/Math.sqrt(1+ft*ft),ct=ft*J):Math.abs(Q)===0?(ct=1,J=0):(ft=-.5*ct/Q,ct=1/Math.sqrt(1+ft*ft),J=ft*ct),et>0&&(ft=ct,ct=-J,J=ft),{rt1:C,rt2:q,cs:ct,sn:J}}let z=[],H={},X=[],it=new Yt,W=new Yt,tt=new Yt,L=new Yt,gt=new ut,dt=new k,_t=new Yt,Rt=new DOMParser().parseFromString(t,"image/svg+xml");return n(Rt.documentElement,{fill:"#000",fillOpacity:1,strokeOpacity:1,strokeWidth:1,strokeLineJoin:"miter",strokeLineCap:"butt",strokeMiterLimit:4}),{paths:z,xml:Rt.documentElement}}static createShapes(t){let n={ORIGIN:0,DESTINATION:1,BETWEEN:2,LEFT:3,RIGHT:4,BEHIND:5,BEYOND:6},i={loc:n.ORIGIN,t:0};function r(g,p,f,B){let _=g.x,E=p.x,b=f.x,S=B.x,I=g.y,D=p.y,x=f.y,M=B.y,P=(S-b)*(I-x)-(M-x)*(_-b),z=(E-_)*(I-x)-(D-I)*(_-b),H=(M-x)*(E-_)-(S-b)*(D-I),X=P/H,it=z/H;if(H===0&&P!==0||X<=0||X>=1||it<0||it>1)return null;if(P===0&&H===0){for(let W=0;W<2;W++)if(o(W===0?f:B,g,p),i.loc==n.ORIGIN){let tt=W===0?f:B;return{x:tt.x,y:tt.y,t:i.t}}else if(i.loc==n.BETWEEN){let tt=+(_+i.t*(E-_)).toPrecision(10),L=+(I+i.t*(D-I)).toPrecision(10);return{x:tt,y:L,t:i.t}}return null}else{for(let L=0;L<2;L++)if(o(L===0?f:B,g,p),i.loc==n.ORIGIN){let gt=L===0?f:B;return{x:gt.x,y:gt.y,t:i.t}}let W=+(_+X*(E-_)).toPrecision(10),tt=+(I+X*(D-I)).toPrecision(10);return{x:W,y:tt,t:X}}}function o(g,p,f){let B=f.x-p.x,_=f.y-p.y,E=g.x-p.x,b=g.y-p.y,S=B*b-E*_;if(g.x===p.x&&g.y===p.y){i.loc=n.ORIGIN,i.t=0;return}if(g.x===f.x&&g.y===f.y){i.loc=n.DESTINATION,i.t=1;return}if(S<-Number.EPSILON){i.loc=n.LEFT;return}if(S>Number.EPSILON){i.loc=n.RIGHT;return}if(B*E<0||_*b<0){i.loc=n.BEHIND;return}if(Math.sqrt(B*B+_*_)<Math.sqrt(E*E+b*b)){i.loc=n.BEYOND;return}let I;B!==0?I=E/B:I=b/_,i.loc=n.BETWEEN,i.t=I}function a(g,p){let f=[],B=[];for(let _=1;_<g.length;_++){let E=g[_-1],b=g[_];for(let S=1;S<p.length;S++){let I=p[S-1],D=p[S],x=r(E,b,I,D);x!==null&&f.find(M=>M.t<=x.t+Number.EPSILON&&M.t>=x.t-Number.EPSILON)===void 0&&(f.push(x),B.push(new ut(x.x,x.y)))}}return B}function A(g,p,f){let B=new ut;p.getCenter(B);let _=[];return f.forEach(E=>{E.boundingBox.containsPoint(B)&&a(g,E.points).forEach(S=>{_.push({identifier:E.identifier,isCW:E.isCW,point:S})})}),_.sort((E,b)=>E.point.x-b.point.x),_}function c(g,p,f,B,_){(_==null||_==="")&&(_="nonzero");let E=new ut;g.boundingBox.getCenter(E);let b=[new ut(f,E.y),new ut(B,E.y)],S=A(b,g.boundingBox,p);S.sort((z,H)=>z.point.x-H.point.x);let I=[],D=[];S.forEach(z=>{z.identifier===g.identifier?I.push(z):D.push(z)});let x=I[0].point.x,M=[],P=0;for(;P<D.length&&D[P].point.x<x;)M.length>0&&M[M.length-1]===D[P].identifier?M.pop():M.push(D[P].identifier),P++;if(M.push(g.identifier),_==="evenodd"){let z=M.length%2===0,H=M[M.length-2];return{identifier:g.identifier,isHole:z,for:H}}else if(_==="nonzero"){let z=!0,H=null,X=null;for(let it=0;it<M.length;it++){let W=M[it];z?(X=p[W].isCW,z=!1,H=W):X!==p[W].isCW&&(X=p[W].isCW,z=!0)}return{identifier:g.identifier,isHole:z,for:H}}else console.warn('fill-rule: "'+_+'" is currently not implemented.')}let l=999999999,h=-999999999,u=t.subPaths.map(g=>{let p=g.getPoints(),f=-999999999,B=999999999,_=-999999999,E=999999999;for(let b=0;b<p.length;b++){let S=p[b];S.y>f&&(f=S.y),S.y<B&&(B=S.y),S.x>_&&(_=S.x),S.x<E&&(E=S.x)}return h<=_&&(h=_+1),l>=E&&(l=E-1),{curves:g.curves,points:p,isCW:Si.isClockWise(p),identifier:-1,boundingBox:new wa(new ut(E,B),new ut(_,f))}});u=u.filter(g=>g.points.length>1);for(let g=0;g<u.length;g++)u[g].identifier=g;let d=u.map(g=>c(g,u,l,h,t.userData?t.userData.style.fillRule:void 0)),m=[];return u.forEach(g=>{if(!d[g.identifier].isHole){let f=new Ln;f.curves=g.curves,d.filter(_=>_.isHole&&_.for===g.identifier).forEach(_=>{let E=u[_.identifier],b=new In;b.curves=E.curves,f.holes.push(b)}),m.push(f)}}),m}static getStrokeStyle(t,e,n,i,r){return t=t!==void 0?t:1,e=e!==void 0?e:"#000",n=n!==void 0?n:"miter",i=i!==void 0?i:"butt",r=r!==void 0?r:4,{strokeColor:e,strokeWidth:t,strokeLineJoin:n,strokeLineCap:i,strokeMiterLimit:r}}static pointsToStroke(t,e,n,i){let r=[],o=[],a=[];if(s.pointsToStrokeWithBuffers(t,e,n,i,r,o,a)===0)return null;let A=new Ye;return A.setAttribute("position",new Be(r,3)),A.setAttribute("normal",new Be(o,3)),A.setAttribute("uv",new Be(a,2)),A}static pointsToStrokeWithBuffers(t,e,n,i,r,o,a,A){let c=new ut,l=new ut,h=new ut,u=new ut,d=new ut,m=new ut,g=new ut,p=new ut,f=new ut,B=new ut,_=new ut,E=new ut,b=new ut,S=new ut,I=new ut,D=new ut,x=new ut;n=n!==void 0?n:12,i=i!==void 0?i:.001,A=A!==void 0?A:0,t=et(t);let M=t.length;if(M<2)return 0;let P=t[0].equals(t[M-1]),z,H=t[0],X,it=e.strokeWidth/2,W=1/(M-1),tt=0,L,gt,dt,_t,Rt=!1,Kt=0,U=A*3,Q=A*2;R(t[0],t[1],c).multiplyScalar(it),p.copy(t[0]).sub(c),f.copy(t[0]).add(c),B.copy(p),_.copy(f);for(let v=1;v<M;v++){z=t[v],v===M-1?P?X=t[1]:X=void 0:X=t[v+1];let nt=c;if(R(H,z,nt),h.copy(nt).multiplyScalar(it),E.copy(z).sub(h),b.copy(z).add(h),L=tt+W,gt=!1,X!==void 0){R(z,X,l),h.copy(l).multiplyScalar(it),S.copy(z).sub(h),I.copy(z).add(h),dt=!0,h.subVectors(X,H),nt.dot(h)<0&&(dt=!1),v===1&&(Rt=dt),h.subVectors(X,z),h.normalize();let Z=Math.abs(nt.dot(h));if(Z>Number.EPSILON){let ot=it/Z;h.multiplyScalar(-ot),u.subVectors(z,H),d.copy(u).setLength(ot).add(h),D.copy(d).negate();let N=d.length(),F=u.length();u.divideScalar(F),m.subVectors(X,z);let at=m.length();switch(m.divideScalar(at),u.dot(D)<F&&m.dot(D)<at&&(gt=!0),x.copy(d).add(z),D.add(z),_t=!1,gt?dt?(I.copy(D),b.copy(D)):(S.copy(D),E.copy(D)):ct(),e.strokeLineJoin){case"bevel":J(dt,gt,L);break;case"round":ft(dt,gt),dt?q(z,E,S,L,0):q(z,I,b,L,1);break;case"miter":case"miter-clip":default:let T=it*e.strokeMiterLimit/N;if(T<1)if(e.strokeLineJoin!=="miter-clip"){J(dt,gt,L);break}else ft(dt,gt),dt?(m.subVectors(x,E).multiplyScalar(T).add(E),g.subVectors(x,S).multiplyScalar(T).add(S),C(E,L,0),C(m,L,0),C(z,L,.5),C(z,L,.5),C(m,L,0),C(g,L,0),C(z,L,.5),C(g,L,0),C(S,L,0)):(m.subVectors(x,b).multiplyScalar(T).add(b),g.subVectors(x,I).multiplyScalar(T).add(I),C(b,L,1),C(m,L,1),C(z,L,.5),C(z,L,.5),C(m,L,1),C(g,L,1),C(z,L,.5),C(g,L,1),C(I,L,1));else gt?(dt?(C(f,tt,1),C(p,tt,0),C(x,L,0),C(f,tt,1),C(x,L,0),C(D,L,1)):(C(f,tt,1),C(p,tt,0),C(x,L,1),C(p,tt,0),C(D,L,0),C(x,L,1)),dt?S.copy(x):I.copy(x)):dt?(C(E,L,0),C(x,L,0),C(z,L,.5),C(z,L,.5),C(x,L,0),C(S,L,0)):(C(b,L,1),C(x,L,1),C(z,L,.5),C(z,L,.5),C(x,L,1),C(I,L,1)),_t=!0;break}}else ct()}else ct();!P&&v===M-1&&K(t[0],B,_,dt,!0,tt),tt=L,H=z,p.copy(S),f.copy(I)}if(!P)K(z,E,b,dt,!1,L);else if(gt&&r){let v=x,nt=D;Rt!==dt&&(v=D,nt=x),dt?(_t||Rt)&&(nt.toArray(r,0*3),nt.toArray(r,3*3),_t&&v.toArray(r,1*3)):(_t||!Rt)&&(nt.toArray(r,1*3),nt.toArray(r,3*3),_t&&v.toArray(r,0*3))}return Kt;function R(v,nt,Z){return Z.subVectors(nt,v),Z.set(-Z.y,Z.x).normalize()}function C(v,nt,Z){r&&(r[U]=v.x,r[U+1]=v.y,r[U+2]=0,o&&(o[U]=0,o[U+1]=0,o[U+2]=1),U+=3,a&&(a[Q]=nt,a[Q+1]=Z,Q+=2)),Kt+=3}function q(v,nt,Z,ot,N){c.copy(nt).sub(v).normalize(),l.copy(Z).sub(v).normalize();let F=Math.PI,at=c.dot(l);Math.abs(at)<1&&(F=Math.abs(Math.acos(at))),F/=n,h.copy(nt);for(let T=0,y=n-1;T<y;T++)u.copy(h).rotateAround(v,F),C(h,ot,N),C(u,ot,N),C(v,ot,.5),h.copy(u);C(u,ot,N),C(Z,ot,N),C(v,ot,.5)}function ct(){C(f,tt,1),C(p,tt,0),C(E,L,0),C(f,tt,1),C(E,L,0),C(b,L,1)}function J(v,nt,Z){nt?v?(C(f,tt,1),C(p,tt,0),C(E,L,0),C(f,tt,1),C(E,L,0),C(D,L,1),C(E,Z,0),C(S,Z,0),C(D,Z,.5)):(C(f,tt,1),C(p,tt,0),C(b,L,1),C(p,tt,0),C(D,L,0),C(b,L,1),C(b,Z,1),C(D,Z,0),C(I,Z,1)):v?(C(E,Z,0),C(S,Z,0),C(z,Z,.5)):(C(b,Z,1),C(I,Z,0),C(z,Z,.5))}function ft(v,nt){nt&&(v?(C(f,tt,1),C(p,tt,0),C(E,L,0),C(f,tt,1),C(E,L,0),C(D,L,1),C(E,tt,0),C(z,L,.5),C(D,L,1),C(z,L,.5),C(S,tt,0),C(D,L,1)):(C(f,tt,1),C(p,tt,0),C(b,L,1),C(p,tt,0),C(D,L,0),C(b,L,1),C(b,tt,1),C(D,L,0),C(z,L,.5),C(z,L,.5),C(D,L,0),C(I,tt,1)))}function K(v,nt,Z,ot,N,F){switch(e.strokeLineCap){case"round":N?q(v,Z,nt,F,.5):q(v,nt,Z,F,.5);break;case"square":if(N)c.subVectors(nt,v),l.set(c.y,-c.x),h.addVectors(c,l).add(v),u.subVectors(l,c).add(v),ot?(h.toArray(r,1*3),u.toArray(r,0*3),u.toArray(r,3*3)):(h.toArray(r,1*3),a[3*2+1]===1?u.toArray(r,3*3):h.toArray(r,3*3),u.toArray(r,0*3));else{c.subVectors(Z,v),l.set(c.y,-c.x),h.addVectors(c,l).add(v),u.subVectors(l,c).add(v);let at=r.length;ot?(h.toArray(r,at-1*3),u.toArray(r,at-2*3),u.toArray(r,at-4*3)):(u.toArray(r,at-2*3),h.toArray(r,at-1*3),u.toArray(r,at-4*3))}break;case"butt":default:break}}function et(v){let nt=!1;for(let ot=1,N=v.length-1;ot<N;ot++)if(v[ot].distanceTo(v[ot+1])<i){nt=!0;break}if(!nt)return v;let Z=[];Z.push(v[0]);for(let ot=1,N=v.length-1;ot<N;ot++)v[ot].distanceTo(v[ot+1])>=i&&Z.push(v[ot]);return Z.push(v[v.length-1]),Z}}};var Gf={glyphs:{C:{ha:957,x_min:44,x_max:932,o:"m 560 -15 l 560 -15 q 355 23 449 -15 q 192 130 261 61 q 83 291 122 199 q 44 492 44 383 l 44 492 q 83 690 44 599 q 192 851 122 782 q 354 958 261 919 q 558 996 447 996 l 558 996 q 766 958 675 996 q 925 856 857 921 l 925 856 l 779 708 q 685 774 740 750 q 558 797 631 797 l 558 797 q 407 759 472 797 q 305 652 342 721 q 268 492 268 583 l 268 492 q 305 329 268 399 q 407 222 342 260 q 558 183 472 183 l 558 183 q 689 207 633 183 q 785 272 744 231 l 785 272 l 932 125 q 770 22 861 60 q 560 -15 679 -15 z "},S:{ha:810,x_min:22,x_max:765,o:"m 389 -15 l 389 -15 q 181 24 268 -15 q 22 144 93 63 l 22 144 l 164 285 q 268 200 211 229 q 403 171 325 171 l 403 171 q 510 196 472 171 q 549 265 549 221 l 549 265 q 515 339 549 311 q 430 385 482 367 q 319 426 378 404 q 207 480 260 447 q 122 567 154 513 q 89 707 89 621 l 89 707 q 133 862 89 797 q 254 961 176 926 q 433 996 332 996 l 433 996 q 622 959 536 996 q 763 861 707 922 l 763 861 l 621 721 q 531 789 576 767 q 429 811 486 811 l 429 811 q 338 790 371 811 q 306 728 306 768 l 306 728 q 338 660 306 685 q 424 616 371 635 q 535 576 476 597 q 647 520 594 554 q 732 430 699 486 q 765 285 765 374 l 765 285 q 665 64 765 143 q 389 -15 565 -15 z "},a:{ha:826,x_min:33,x_max:751,o:"m 357 -14 l 357 -14 q 191 32 264 -14 q 76 157 118 78 q 33 338 33 236 l 33 338 q 76 517 33 438 q 191 643 118 597 q 357 689 264 689 l 357 689 q 460 670 413 689 q 543 619 508 651 l 543 619 l 543 675 l 751 675 l 751 0 l 543 0 l 543 56 q 460 4 508 22 q 357 -14 413 -14 z m 400 178 l 400 178 q 510 222 468 178 q 551 338 551 267 l 551 338 q 510 453 551 408 q 401 497 468 497 l 401 497 q 292 452 335 497 q 249 338 249 407 l 249 338 q 291 222 249 267 q 400 178 333 178 z "},d:{ha:826,x_min:33,x_max:751,o:"m 363 -14 l 363 -14 q 192 32 267 -14 q 76 157 118 78 q 33 338 33 236 l 33 338 q 76 517 33 438 q 192 643 118 597 q 363 689 267 689 l 363 689 q 459 674 414 689 q 539 632 504 658 l 539 632 l 539 1008 l 751 1008 l 751 0 l 543 0 l 543 49 q 461 3 507 19 q 363 -14 415 -14 z m 400 178 l 400 178 q 510 222 468 178 q 551 338 551 267 l 551 338 q 510 453 551 408 q 401 497 468 497 l 401 497 q 292 452 335 497 q 249 338 249 407 l 249 338 q 291 222 249 267 q 400 178 333 178 z "},e:{ha:761,x_min:31,x_max:733,o:"m 408 -15 l 408 -15 q 213 30 299 -15 q 79 155 128 75 q 31 338 31 235 l 31 338 q 78 518 31 439 q 208 644 126 597 q 393 690 290 690 l 393 690 q 569 647 492 690 q 690 527 646 603 q 733 353 733 451 l 733 353 q 724 268 733 315 l 724 268 l 240 267 q 300 179 257 210 q 407 149 343 149 l 407 149 q 568 218 508 149 l 568 218 l 685 101 q 564 14 635 43 q 408 -15 493 -15 z m 394 528 l 394 528 q 296 497 336 528 q 240 413 256 467 l 240 413 l 535 414 q 394 528 508 528 z "},n:{ha:794,x_min:75,x_max:733,o:"m 288 0 l 75 0 l 75 675 l 288 675 l 288 621 q 476 689 363 689 l 476 689 q 608 653 550 689 q 700 560 667 618 q 733 432 733 501 l 733 432 l 733 0 l 521 0 l 521 385 q 488 470 521 438 q 406 503 456 503 l 406 503 q 321 470 354 503 q 288 385 288 438 l 288 385 l 288 0 z "},o:{ha:800,x_min:31,x_max:769,o:"m 400 -15 l 400 -15 q 212 31 296 -15 q 79 158 128 78 q 31 339 31 239 l 31 339 q 79 518 31 439 q 211 644 128 597 q 400 690 294 690 l 400 690 q 588 644 504 690 q 721 519 672 599 q 769 339 769 439 l 769 339 q 721 158 769 239 q 589 31 672 78 q 400 -15 506 -15 z m 400 178 l 400 178 q 510 222 468 178 q 553 339 553 267 l 553 339 q 510 453 553 410 q 400 497 467 497 l 400 497 q 290 453 332 497 q 247 338 247 408 l 247 338 q 290 222 247 267 q 400 178 332 178 z "},p:{ha:826,x_min:75,x_max:793,o:"m 285 -285 l 75 -285 l 75 675 l 288 675 l 288 628 q 367 673 322 657 q 464 689 413 689 l 464 689 q 634 643 560 689 q 751 517 708 597 q 793 338 793 438 l 793 338 q 751 157 793 236 q 634 32 708 78 q 464 -14 560 -14 l 464 -14 q 365 2 411 -14 q 285 46 319 18 l 285 46 l 285 -285 z m 426 178 l 426 178 q 535 223 493 178 q 578 338 578 268 l 578 338 q 535 453 578 408 q 426 497 493 497 l 426 497 q 317 453 358 497 q 275 338 275 408 l 275 338 q 317 222 275 267 q 426 178 358 178 z "},r:{ha:617,x_min:75,x_max:611,o:"m 288 0 l 75 0 l 75 675 l 288 675 l 288 624 q 461 689 354 689 l 461 689 q 611 629 557 689 l 611 629 l 485 469 q 451 493 471 485 q 403 501 431 501 l 403 501 q 319 469 350 501 q 288 371 288 436 l 288 371 l 288 0 z "},u:{ha:749,x_min:58,x_max:690,o:"m 375 -15 l 375 -15 q 210 23 282 -15 q 99 128 139 61 q 58 285 58 196 l 58 285 l 58 675 l 271 675 l 271 286 q 299 203 271 233 q 375 174 326 174 l 375 174 q 450 203 422 174 q 478 286 478 233 l 478 286 l 478 675 l 690 675 l 690 285 q 650 128 690 196 q 539 22 610 60 q 375 -15 468 -15 z "},v:{ha:746,x_min:1,x_max:744,o:"m 458 0 l 288 0 l 1 675 l 231 675 l 375 256 l 519 675 l 744 675 l 458 0 z "},y:{ha:742,x_min:6,x_max:736,o:"m 328 -285 l 110 -285 l 263 46 l 6 675 l 235 675 l 369 264 l 507 675 l 736 675 l 447 -3 l 328 -285 z "}},familyName:"Outfit Bold",ascender:1389,descender:-361,underlinePosition:-100,underlineThickness:50,boundingBox:{xMin:-129,xMax:3823,yMin:-397,yMax:1015},resolution:1e3};var Ta=class extends Fi{constructor(t){super(t)}load(t,e,n,i){let r=this,o=new ir(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(a){let A=r.parse(JSON.parse(a));e&&e(A)},n,i)}parse(t){return new Yl(t)}},Yl=class{constructor(t){this.isFont=!0,this.type="Font",this.data=t}generateShapes(t,e=100){let n=[],i=hM(t,e,this.data);for(let r=0,o=i.length;r<o;r++)n.push(...i[r].toShapes());return n}};function hM(s,t,e){let n=Array.from(s),i=t/e.resolution,r=(e.boundingBox.yMax-e.boundingBox.yMin+e.underlineThickness)*i,o=[],a=0,A=0;for(let c=0;c<n.length;c++){let l=n[c];if(l===`
`)a=0,A-=r;else{let h=uM(l,i,a,A,e);a+=h.offsetX,o.push(h.path)}}return o}function uM(s,t,e,n,i){let r=i.glyphs[s]||i.glyphs["?"];if(!r){console.error('THREE.Font: character "'+s+'" does not exists in font family '+i.familyName+".");return}let o=new Mn,a,A,c,l,h,u,d,m;if(r.o){let g=r._cachedOutline||(r._cachedOutline=r.o.split(" "));for(let p=0,f=g.length;p<f;)switch(g[p++]){case"m":a=g[p++]*t+e,A=g[p++]*t+n,o.moveTo(a,A);break;case"l":a=g[p++]*t+e,A=g[p++]*t+n,o.lineTo(a,A);break;case"q":c=g[p++]*t+e,l=g[p++]*t+n,h=g[p++]*t+e,u=g[p++]*t+n,o.quadraticCurveTo(h,u,c,l);break;case"b":c=g[p++]*t+e,l=g[p++]*t+n,h=g[p++]*t+e,u=g[p++]*t+n,d=g[p++]*t+e,m=g[p++]*t+n,o.bezierCurveTo(h,u,d,m,c,l);break}}return{offsetX:r.ha*t,path:o}}var fM=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,dM=`
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uRes;
  uniform vec2 uPointer;
  uniform float uLowPower;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float causticLayer(vec2 uv, float t, float scale) {
    vec2 p = uv * scale;
    for (int i = 1; i <= 3; i++) {
      float fi = float(i);
      p.x += 0.34 / fi * sin(fi * 2.25 * p.y + t * 0.72 + 0.45 * fi);
      p.y += 0.34 / fi * cos(fi * 2.05 * p.x + t * 0.62 + 0.72 * fi);
    }
    float c = abs(sin(p.x * 2.05 + p.y * 2.05));
    return pow(clamp(1.0 - c, 0.0, 1.0), 4.2);
  }

  float causticLayerFast(vec2 uv, float t, float scale) {
    vec2 p = uv * scale;
    for (int i = 1; i <= 2; i++) {
      float fi = float(i);
      p.x += 0.36 / fi * sin(fi * 2.15 * p.y + t * 0.72 + 0.45 * fi);
      p.y += 0.36 / fi * cos(fi * 2.0 * p.x + t * 0.62 + 0.72 * fi);
    }
    float c = abs(sin(p.x * 2.05 + p.y * 2.05));
    return pow(clamp(1.0 - c, 0.0, 1.0), 4.0);
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uRes.x / max(uRes.y, 1.0);
    vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

    vec2 parallax = (uPointer - 0.5) * vec2(0.032, 0.022);
    vec2 wUv = uv + parallax;

    // Gradiente azul submarino en espacio LINEAL (igual que el buffer de transmission)
    // para que el agua 3D refracte el fondo con el brillo y color exactos (sin velo cian).
    vec3 deepAbyss = vec3(0.0007, 0.0022, 0.0060);
    vec3 midOcean  = vec3(0.0018, 0.0125, 0.0460);
    vec3 topWater  = vec3(0.0040, 0.0520, 0.1850);

    float vCurve = smoothstep(-0.04, 1.04, wUv.y);
    vec3 col = mix(deepAbyss, midOcean, smoothstep(0.0, 0.58, vCurve));
    col = mix(col, topWater, pow(vCurve, 2.0));

    // Resplandor solar superior (lineal)
    float sunDist = length(vec2((wUv.x - 0.5) * aspect * 0.68, wUv.y - 1.05));
    float sunGlow = exp(-sunDist * 2.05);
    col += vec3(0.009, 0.095, 0.285) * sunGlow * 0.92;

    // Rayos solares volum\xE9tricos diagonales suaves
    float rayCoord = (p.x + (1.0 - uv.y) * 0.24) * 3.7;
    float r1 = sin(rayCoord * 1.65 + uTime * 0.26) * 0.5 + 0.5;
    float r2 = sin(rayCoord * 2.95 - uTime * 0.19 + 1.3) * 0.5 + 0.5;
    float rays = pow(r1 * r2, 2.2) * smoothstep(0.06, 1.0, uv.y);
    col += vec3(0.016, 0.165, 0.420) * rays * 0.38;

    // C\xE1usticas acu\xE1ticas (LOD autom\xE1tico para m\xF3viles poco potentes)
    vec2 cUv = vec2(p.x, p.y * 0.90 + uTime * 0.015) + parallax * 0.55;
    float c1 = 0.0;
    float caustics = 0.0;
    if (uLowPower > 0.5) {
      c1 = causticLayerFast(cUv, uTime * 0.80, 3.2);
      caustics = c1 * 1.05;
    } else {
      c1 = causticLayer(cUv, uTime * 0.80, 3.1);
      float c2 = causticLayer(cUv + vec2(0.41, -0.23), -uTime * 0.68, 4.7);
      caustics = c1 * 0.72 + c2 * 0.58;
    }

    float cMask = smoothstep(0.02, 0.92, uv.y) * (0.48 + 0.52 * sunGlow);
    vec3 cTint = mix(vec3(0.032, 0.350, 0.880), vec3(0.480, 0.880, 1.000), c1);
    col += cTint * caustics * cMask * 0.58;

    // Micro-burbujas marinas ascendentes muy espaciadas (1 capa en modo low-power)
    float motes = 0.0;
    int maxLayers = (uLowPower > 0.5) ? 1 : 2;
    for (int layer = 0; layer < 2; layer++) {
      if (layer >= maxLayers) break;
      float fl = float(layer);
      float scale = 15.0 + fl * 9.0;
      vec2 mUv = vec2(p.x * scale, (uv.y - uTime * (0.020 + fl * 0.011)) * scale);
      vec2 cell = floor(mUv);
      vec2 local = fract(mUv) - 0.5;
      float rnd = hash21(cell + fl * 41.0);
      if (rnd > 0.81) {
        vec2 jitter = vec2(
          sin(uTime * 0.75 + rnd * 23.0) * 0.22,
          cos(uTime * 0.58 + rnd * 19.0) * 0.22
        );
        float d = length(local - jitter);
        float radius = 0.032 + (rnd - 0.81) * 0.095;
        motes += smoothstep(radius, 0.0, d) * (0.30 + 0.36 * sin(uTime * 1.5 + rnd * 38.0));
      }
    }
    col += vec3(0.28, 0.78, 1.0) * motes * 0.30;

    // Vi\xF1eta abisal suave
    float vignette = smoothstep(1.36, 0.26, length(vec2(p.x * 0.80, p.y * 0.94)));
    col *= mix(0.62, 1.0, vignette);

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function Of(s=!1){let t={uTime:{value:0},uRes:{value:new ut(window.innerWidth,window.innerHeight)},uPointer:{value:new ut(.5,.5)},uLowPower:{value:s?1:0}},e=new He({uniforms:t,vertexShader:fM,fragmentShader:dM,depthWrite:!1,depthTest:!1}),n=new On(1,1),i=new he(n,e);i.position.set(0,0,-8),i.renderOrder=-10,i.frustumCulled=!1;function r(A,c,l,h){let d=2*Math.abs(A.position.z-i.position.z)*Math.tan(yn.degToRad(A.fov*.5));i.scale.set(d*c*1.04,d*1.04,1),t.uRes.value.set(Math.max(1,l),Math.max(1,h))}function o(A,c,l){t.uTime.value=A,t.uPointer.value.set(c*.5+.5,l*.5+.5)}function a(A){t.uLowPower.value=A===0?1:0}return{mesh:i,fitToCamera:r,update:o,setQuality:a}}var pM=`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 96">
  <path fill-rule="evenodd" d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21A105.73,105.73,0,0,0,32.71,96.36,77.7,77.7,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a75.57,75.57,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a68.68,68.68,0,0,1-10.87,5.19,77,77,0,0,0,6.89,11.1A105.25,105.25,0,0,0,126.6,80.22C129.24,52.84,122.09,29.11,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,46,53.89,53,48.84,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.25,60,73.25,53s5-12.74,11.44-12.74S96.23,46,96.12,53,91.08,65.69,84.69,65.69Z"/>
</svg>`;function gM(){let s=window.matchMedia("(pointer: coarse)").matches,t=window.innerWidth,e=navigator.hardwareConcurrency||4,n=navigator.deviceMemory||4;return(s||t<768)&&(e<=4||n<=4)?"low":s||t<900?"medium":"high"}var mM=!1;function kf(s){let t=window.devicePixelRatio||1;return s==="low"?Math.min(t,1.25):s==="medium"?Math.min(t,1.5):!mM&&t<1.4?Math.min(t*1.15,1.5):Math.min(t,2)}function EM(s){let t=new Gr,e=new Wr(12,20,14),n=new He({side:ze,vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      varying vec3 vDir;
      void main() {
        float h = vDir.y * 0.5 + 0.5;
        vec3 deep = vec3(0.008, 0.028, 0.062);
        vec3 mid  = vec3(0.018, 0.088, 0.175);
        vec3 top  = vec3(0.095, 0.310, 0.520);
        vec3 col = mix(deep, mid, smoothstep(0.1, 0.55, h));
        col = mix(col, top, smoothstep(0.55, 1.0, h));
        gl_FragColor = vec4(col, 1.0);
      }
    `});t.add(new he(e,n));let i=new Qi({color:new Ot(1.85,2.55,3.1)}),r=new Qi({color:new Ot(.52,1.32,2.05)}),o=new Qi({color:941198}),a=new he(new Ea(4.2,24),i);a.position.set(.4,6,1.4),a.rotation.x=Math.PI*.5,t.add(a);let A=new he(new On(1.6,8),i);A.position.set(-4.6,2.6,4.4),A.lookAt(0,0,0),t.add(A);let c=new he(new On(1.25,7),r);c.position.set(5,1.5,3.5),c.lookAt(0,0,0),t.add(c);let l=new he(new On(11,11),o);l.position.set(0,-6,1),l.rotation.x=-Math.PI*.5,t.add(l);let h=s.fromScene(t,.045);return{texture:h.texture,dispose:()=>h.dispose()}}var Vf=`
  // Frente de inundaci\xF3n ondulante entrando desde la esquina superior derecha del icono
  float computeDiscordFillFront(vec2 p, float t, float fillProg, out float distFromInlet) {
    vec2 inlet = vec2(0.78, 0.58);
    vec2 rel = p - inlet;
    // Alcance diagonal/radial ponderado por gravedad (0 arriba-derecha -> ~1.98 abajo-izquierda)
    distFromInlet = length(rel * vec2(0.82, 1.06));
    float waveAxis = p.x * 0.68 - p.y * 0.73;
    float slosh = sin(waveAxis * 5.6 - t * 8.4) * 0.11
                + sin(waveAxis * 10.8 + t * 11.6) * 0.048
                + cos(p.x * 4.4 + t * 6.8) * 0.045;
    float env = sin(clamp(fillProg, 0.0, 1.0) * 3.14159265);
    return mix(-0.10, 2.32, fillProg) + slosh * (0.30 + 0.70 * env);
  }
`;function zf(s={},t="supercord-sea-water-v9"){let e={uTime:{value:0},uFluidity:{value:s.initialFluidity??1},uSlosh:{value:s.initialSlosh??0},uWaveFreq:{value:s.waveFreq??6.5},uXyWobble:{value:s.xyWobble??.008},uRippleStrength:{value:s.rippleStrength??.055},uPresence:{value:s.presence??.92},uOxygen:{value:s.oxygen??0},uFillProgress:{value:s.initialFill??1},uGoldMix:{value:s.initialGoldMix??0}},n=new Xr({color:s.color??new Ot(16055295),emissive:s.emissive??new Ot(0),transmission:s.transmission??1,ior:s.ior??1.333,thickness:s.thickness??.55,roughness:s.roughness??.015,metalness:0,clearcoat:s.clearcoat??1,clearcoatRoughness:s.clearcoatRoughness??.012,attenuationColor:s.attenuationColor??new Ot(959977),attenuationDistance:s.attenuationDistance??6.2,envMapIntensity:s.envMapIntensity??1.05,specularIntensity:1,specularColor:new Ot(16777215),transparent:!1,depthWrite:!0});n.userData.waterUniforms=e,n.customProgramCacheKey=()=>t;let i=`
    // Altura + gradiente anal\xEDtico de 4 olas direccionales no ortogonales (sin patr\xF3n de rejilla)
    vec3 seaSurfaceHeightAndGrad(vec2 p, float t, float freq) {
      vec2 q = p * freq;
      float h = 0.0;
      vec2 g = vec2(0.0);

      vec2 d1 = vec2(0.88, 0.47);
      float ph1 = dot(q, d1) * 1.15 + t * 1.65;
      h += 0.44 * sin(ph1);
      g += d1 * (0.44 * 1.15 * cos(ph1));

      vec2 d2 = vec2(-0.42, 0.91);
      float ph2 = dot(q, d2) * 1.48 - t * 1.32 + 1.1;
      h += 0.30 * sin(ph2);
      g += d2 * (0.30 * 1.48 * cos(ph2));

      vec2 d3 = vec2(0.65, -0.76);
      float ph3 = dot(q, d3) * 2.15 + t * 2.05 + 2.4;
      h += 0.17 * sin(ph3);
      g += d3 * (0.17 * 2.15 * cos(ph3));

      vec2 d4 = vec2(-0.92, -0.39);
      float ph4 = dot(q, d4) * 3.10 - t * 2.45 + 0.6;
      h += 0.09 * sin(ph4);
      g += d4 * (0.09 * 3.10 * cos(ph4));

      return vec3(h, g.x, g.y);
    }
  `;return n.onBeforeCompile=r=>{r.uniforms.uWaterTime=e.uTime,r.uniforms.uFluidity=e.uFluidity,r.uniforms.uSlosh=e.uSlosh,r.uniforms.uWaveFreq=e.uWaveFreq,r.uniforms.uXyWobble=e.uXyWobble,r.uniforms.uRippleStrength=e.uRippleStrength,r.uniforms.uPresence=e.uPresence,r.uniforms.uOxygen=e.uOxygen,r.uniforms.uFillProgress=e.uFillProgress,r.uniforms.uGoldMix=e.uGoldMix,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
        uniform float uWaterTime;
        uniform float uFluidity;
        uniform float uSlosh;
        uniform float uXyWobble;
        uniform float uFillProgress;
        varying vec3 vWaterLocalPos;
        `).replace("#include <begin_vertex>",`#include <begin_vertex>
        vWaterLocalPos = position;
        {
          // Alineaci\xF3n exacta 1:1 durante el llenado; la ondulaci\xF3n de silueta entra al final
          float wobbleGate = smoothstep(0.82, 1.0, uFillProgress);
          float wobbleAmp = uFluidity * wobbleGate * (uXyWobble + uSlosh * 0.042);
          transformed.x += sin(position.y * 2.05 + uWaterTime * 1.95) * wobbleAmp;
          transformed.y += cos(position.x * 1.95 - uWaterTime * 1.72) * wobbleAmp;
        }
        `),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vWaterLocalPos;
        uniform float uWaterTime;
        uniform float uFluidity;
        uniform float uSlosh;
        uniform float uWaveFreq;
        uniform float uRippleStrength;
        uniform float uPresence;
        uniform float uOxygen;
        uniform float uFillProgress;
        uniform float uGoldMix;
        ${Vf}
        ${i}
        `).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
        float _scWaterMeniscus = 0.0;
        if (uFillProgress < 0.998) {
          float _distInlet;
          float _frontR = computeDiscordFillFront(vWaterLocalPos.xy, uWaterTime, uFillProgress, _distInlet);
          float _waterSigned = _frontR - _distInlet;
          if (_waterSigned < -0.015) discard;
          float _fillEnv = sin(clamp(uFillProgress, 0.0, 1.0) * 3.14159265);
          _scWaterMeniscus = exp(-max(0.0, _waterSigned) * 11.5) * _fillEnv;
        }
        `).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        {
          vec3 sg = seaSurfaceHeightAndGrad(vWaterLocalPos.xy, uWaterTime, uWaveFreq);
          float geoNormalDelta = length(fwidth(normal));
          float ripAA = 1.0 / (1.0 + geoNormalDelta * 2.8);
          float ripAmp = uFluidity * ripAA * (uRippleStrength + uSlosh * (uRippleStrength * 1.55)) * (1.0 + _scWaterMeniscus * 1.15);
          normal = normalize(normal + vec3(-sg.y, -sg.z, 0.0) * ripAmp);
        }
        `).replace("#include <clearcoat_normal_fragment_maps>",`#include <clearcoat_normal_fragment_maps>
        {
          vec3 csg = seaSurfaceHeightAndGrad(vWaterLocalPos.xy, uWaterTime, uWaveFreq);
          float ccNormalDelta = length(fwidth(clearcoatNormal));
          float cripAA = 1.0 / (1.0 + ccNormalDelta * 2.8);
          float cripAmp = uFluidity * cripAA * (uRippleStrength * 1.18 + uSlosh * (uRippleStrength * 1.75)) * (1.0 + _scWaterMeniscus * 1.15);
          clearcoatNormal = normalize(clearcoatNormal + vec3(-csg.y, -csg.z, 0.0) * cripAmp);
        }
        `).replace("#include <tonemapping_fragment>",`
        {
          vec3 oxSg = seaSurfaceHeightAndGrad(vWaterLocalPos.xy, uWaterTime, uWaveFreq);
          vec3 vwDir = normalize(vViewPosition);
          vec3 nrm = normalize(normal);
          float ndv = clamp(abs(dot(vwDir, nrm)), 0.0, 1.0);
          // Antialiasing anal\xEDtico en espacio de pantalla + atenuaci\xF3n suave en el borde de silueta (evita dientes HDR)
          float rimDelta = length(fwidth(nrm));
          float rimAA = 1.0 / (1.0 + rimDelta * 3.4);
          float silRoll = smoothstep(0.0, 0.14, ndv);

          float fres = pow(1.0 - ndv, 2.8) * (0.35 + 0.65 * silRoll);
          float crispEdge = pow(1.0 - ndv, 4.4) * rimAA * silRoll;

          float crest = smoothstep(0.02, 0.84, oxSg.x);
          float slopeMag = clamp(length(oxSg.yz) * 0.42, 0.0, 1.0);

          // Cuerpo de agua oxigenada y brillo suave en crestas (valles quedan m\xE1s profundos y claros)
          vec3 aeratedBody = vec3(0.09, 0.34, 0.56) * (0.10 + 0.14 * crest) * uOxygen;
          vec3 crestSheen  = vec3(0.58, 0.88, 1.0) * pow(crest, 2.0) * (0.08 + 0.14 * slopeMag) * uOxygen * rimAA;
          // Reflejos dorados suaves solo en las crestas (mantiene intacta la transparencia del agua)
          vec3 goldCrestSheen = vec3(1.0, 0.84, 0.30) * pow(crest, 2.0) * (0.12 + 0.16 * slopeMag) * uGoldMix * rimAA;
          // Espuma oxigenada en el frente ondulante que avanza rellenando el icono
          vec3 foamCrest   = vec3(0.72, 0.95, 1.0) * _scWaterMeniscus * 0.56;

          // Menisco Fresnel cristalino escalado por uPresence y con reflejo dorado en uGoldMix (en espacio lineal pre-tonemapping)
          vec3 rimTint = mix(vec3(0.28, 0.78, 1.0), vec3(1.0, 0.78, 0.24), uGoldMix);
          vec3 crispTint = mix(vec3(0.92, 0.99, 1.0), vec3(1.0, 0.95, 0.76), uGoldMix);
          vec3 waterRim = rimTint * fres * (0.28 * uPresence)
            + crispTint * crispEdge * (0.52 * uPresence);

          gl_FragColor.rgb += (aeratedBody + crestSheen + goldCrestSheen + waterRim + foamCrest) * uFluidity;
        }
        #include <tonemapping_fragment>
        `)},n}function Yf(s,t=.22){let e=[];for(let r of s)(e.length===0||r.distanceTo(e[e.length-1])>=t)&&e.push(r.clone());for(;e.length>2&&e[e.length-1].distanceTo(e[0])<t;)e.pop();let n=!0,i=0;for(;n&&i++<6&&e.length>4;){n=!1;for(let r=0;r<e.length;r++){let o=e[(r-1+e.length)%e.length],a=e[r],A=e[(r+1)%e.length],c=new ut().subVectors(a,o),l=new ut().subVectors(A,a),h=c.length(),u=l.length();if(h<.001||u<.001){e.splice(r,1),n=!0;break}if(c.dot(l)/(h*u)<-.92&&Math.min(h,u)<3){e.splice(r,1),n=!0;break}}}return e}function _M(s,t,e){let i=new qr().parse(pM),r=[];for(let h of i.paths)r.push(...qr.createShapes(h));let o=r.map(h=>{let u=Yf(h.getPoints(t),.25),d=new Ln(u);return d.holes=h.holes.map(m=>{let g=Yf(m.getPoints(Math.max(16,Math.round(t*.78))),.22);return new In(g)}),d}),a=new Vr(o,{depth:16,bevelEnabled:!0,bevelThickness:2.6,bevelSize:1.55,bevelSegments:e,curveSegments:t});a.rotateX(Math.PI),a.computeBoundingBox(),a.center();let A=a.boundingBox,c=Math.max(A.max.x-A.min.x,A.max.y-A.min.y,A.max.z-A.min.z)||1,l=s/c;return a.scale(l,l,l),a.computeVertexNormals(),a}function xM(s,t,e,n,i,r){let o=s.generateShapes(t,e),a=new Vr(o,{depth:.145,bevelEnabled:!0,bevelThickness:.036,bevelSize:.022,bevelSegments:r,curveSegments:i});a.computeBoundingBox();let A=a.boundingBox,c=(A.min.x+A.max.x)*.5,l=(A.min.y+A.max.y)*.5;a.translate(-c,-l,-.0725),a.computeVertexNormals();let h=s.data.glyphs[t],u=h?h.ha*(e/s.data.resolution):e*.55;return{ch:t,geom:a,advance:u,centerOffsetX:n+c,centerOffsetY:l}}function Hf(s,t,e,n,i,r){let o=n*e,a=[],A=0,c=1/0,l=-1/0;for(let u=0;u<t.length;u++){let d=t[u],m=xM(s,d,e,A,i,r);m.geom.computeBoundingBox();let g=(m.geom.boundingBox.max.x-m.geom.boundingBox.min.x)*.5;c=Math.min(c,m.centerOffsetX-g),l=Math.max(l,m.centerOffsetX+g),a.push(m),A+=m.advance+o}let h=(c+l)*.5;for(let u of a)u.targetX=u.centerOffsetX-h;return a}async function Wf(s){let t=gM(),e=kf(t),n={running:!1,wordY:-.05,wordScale:1,wordCustomScale:1,goldMorph:0,discordFitScale:1,discordCustomScale:1,sReveal:0,sShiftProgress:0,sSlosh:0,sPulse:0,savynProgress:[0,0,0,0],supercordProgress:[0,0,0,0,0,0,0,0],discordReveal:0,discordWaterMorph:0,discordSlosh:0,discordY:.48,exitFade:0},i=window.matchMedia("(prefers-reduced-motion: reduce)"),r=new Ot(16777215),o=new Ot(16770440),a=new ha({canvas:s,alpha:!1,antialias:t!=="low",powerPreference:"high-performance"});a.setPixelRatio(e),a.toneMapping=bl,a.toneMappingExposure=1.08,a.transmissionResolutionScale=t==="low"?.65:.85;let A=new Gr,c=new ke(36,1,.1,40);c.position.set(0,0,6.2);let l=null,h=null,u=new er(a),d=EM(u);A.environment=d.texture,u.dispose();let m=Of(t==="low");A.add(m.mesh),A.add(new ya(8964341,.28));let g=new Ma(15793151,2.15);g.position.set(2.2,5.2,4.4),A.add(g);let p=new jr(959977,1.45,16);p.position.set(-2.8,-3.2,2.5),A.add(p);let f=new jr(15661823,1.35,14);f.position.set(0,.8,5.6),A.add(f);let E=_M(2.12,t==="low"?18:32,t==="low"?3:5),b=new ni;b.position.set(0,n.discordY,.05),A.add(b);let S={uFillProgress:{value:0},uWaterTime:{value:0}},I=new Jr({color:new Ot(5793266),roughness:.34,metalness:.04,envMapIntensity:.55,transparent:!0,opacity:1,depthWrite:!0});I.customProgramCacheKey=()=>"supercord-discord-solid-clip-v7",I.onBeforeCompile=Et=>{Et.uniforms.uFillProgress=S.uFillProgress,Et.uniforms.uWaterTime=S.uWaterTime,Et.vertexShader=Et.vertexShader.replace("#include <common>",`#include <common>
        varying vec3 vSolidLocalPos;
        `).replace("#include <begin_vertex>",`#include <begin_vertex>
        vSolidLocalPos = position;
        `),Et.fragmentShader=Et.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vSolidLocalPos;
        uniform float uFillProgress;
        uniform float uWaterTime;
        ${Vf}
        `).replace("#include <dithering_fragment>",`
        if (uFillProgress > 0.001) {
          float _sDistInlet;
          float _sFrontR = computeDiscordFillFront(vSolidLocalPos.xy, uWaterTime, uFillProgress, _sDistInlet);
          float _sSigned = _sDistInlet - _sFrontR;
          if (_sSigned < -0.022) discard;
          float _edgeAlpha = smoothstep(-0.022, 0.022, _sSigned);
          float _wetLip = smoothstep(0.055, 0.0, abs(_sSigned)) * sin(clamp(uFillProgress, 0.0, 1.0) * 3.14159265);
          gl_FragColor.rgb += vec3(0.55, 0.90, 1.0) * _wetLip * 0.42;
          gl_FragColor.a *= _edgeAlpha;
        }
        #include <dithering_fragment>
        `)};let D=new he(E,I);D.renderOrder=2,b.add(D);let x=zf({color:new Ot(14480639),transmission:.9,ior:1.345,thickness:1.1,roughness:.055,clearcoat:1,clearcoatRoughness:.042,attenuationColor:new Ot(3718648),attenuationDistance:2.9,envMapIntensity:1.28,waveFreq:3.1,xyWobble:.012,rippleStrength:.145,presence:1.32,oxygen:1,initialFill:0},"supercord-discord-sea-water-v9"),M=new he(E,x);M.renderOrder=1,b.add(M);let z=new Ta().parse(Gf),H=t==="low"?7:12,X=t==="low"?2:3,it=.41,W=Hf(z,"Savyn",it,-.012,H,X),tt=Hf(z,"SuperCord",it,-.015,H,X),L=Et=>{let kt=1/0,Wt=-1/0;for(let w of Et){w.geom.computeBoundingBox();let O=w.geom.boundingBox;kt=Math.min(kt,w.targetX+O.min.x),Wt=Math.max(Wt,w.targetX+O.max.x)}return Math.max(.1,Wt-kt)},gt=Math.max(L(W),L(tt)),dt=new ni;dt.position.set(0,n.wordY,.25),A.add(dt);let _t=zf({color:new Ot(16055295),transmission:1,ior:1.333,thickness:.5,roughness:.048,clearcoat:1,clearcoatRoughness:.038,attenuationColor:new Ot(959977),attenuationDistance:6.2,envMapIntensity:1.04,waveFreq:7.4,xyWobble:.008,rippleStrength:.055,presence:.92,oxygen:0,initialGoldMix:0},"supercord-letters-shared-v9"),Rt=new he(W[0].geom,_t),Kt=W[0].centerOffsetY;dt.add(Rt);let U=it*.36,Q=[];for(let Et=1;Et<W.length;Et++){let kt=W[Et],Wt=new he(kt.geom,_t);Wt.visible=!1,Wt.userData={targetX:kt.targetX,targetY:kt.centerOffsetY-U,prevP:0,arcSign:Et%2===0?1:-1,phase:Et*.95},dt.add(Wt),Q.push(Wt)}let R=[];for(let Et=1;Et<tt.length;Et++){let kt=tt[Et],Wt=new he(kt.geom,_t);Wt.visible=!1,Wt.userData={targetX:kt.targetX,targetY:kt.centerOffsetY-U,prevP:0,arcSign:Et%2===0?1:-1,phase:Et*.72},dt.add(Wt),R.push(Wt)}let C=W[0].targetX,q=tt[0].targetX,ct=Kt-U,J=t==="low"?24:38,ft=new Float32Array(J*3),K=new Float32Array(J),et=new Float32Array(J),v=new Float32Array(J);for(let Et=0;Et<J;Et++){let kt=J>1?Et/(J-1):.5;ft[Et*3]=(kt-.5)*2.38+(Math.random()-.5)*.22,ft[Et*3+1]=(Math.random()-.5)*.46+.01,ft[Et*3+2]=.1+Math.random()*.15,K[Et]=11+Math.random()*13,et[Et]=Math.random()*Math.PI*2,v[Et]=.65+Math.random()*.85}let nt=new Ye;nt.setAttribute("position",new Me(ft,3)),nt.setAttribute("aSize",new Me(K,1)),nt.setAttribute("aPhase",new Me(et,1)),nt.setAttribute("aSpeed",new Me(v,1));let Z=new He({uniforms:{uTime:{value:0},uPixelRatio:{value:e},uIntensity:{value:0},uDeployMaxX:{value:-1.5},uScale:{value:1},uReducedMotion:{value:i.matches?1:0}},vertexShader:`
      attribute float aSize;
      attribute float aPhase;
      attribute float aSpeed;
      uniform float uTime;
      uniform float uPixelRatio;
      uniform float uIntensity;
      uniform float uDeployMaxX;
      uniform float uScale;
      uniform float uReducedMotion;
      varying float vTwinkle;
      varying float vAlphaMask;
      void main() {
        float motion = 1.0 - uReducedMotion;
        vec3 pos = position;
        pos.y += sin(uTime * (0.9 + aSpeed * 0.45) + aPhase) * 0.032 * motion;
        pos.x += cos(uTime * (0.7 + aSpeed * 0.35) + aPhase * 1.3) * 0.022 * motion;

        float twinkle = uReducedMotion > 0.5
          ? 0.65
          : pow(0.5 + 0.5 * sin(uTime * (2.3 + aSpeed * 2.3) + aPhase), 2.5);
        vTwinkle = twinkle;

        float deployMask = 1.0 - smoothstep(uDeployMaxX + 0.02, uDeployMaxX + 0.18, position.x);
        vAlphaMask = uIntensity * deployMask;

        vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * mvPos;

        if (uIntensity < 0.01 || position.x > uDeployMaxX + 0.16) {
          gl_PointSize = 0.0;
        } else {
          float sizePx = aSize * uPixelRatio * (0.65 + 0.55 * twinkle) * clamp(uScale, 0.55, 1.2);
          gl_PointSize = sizePx * (5.9 / max(1.0, -mvPos.z));
        }
      }
    `,fragmentShader:`
      varying float vTwinkle;
      varying float vAlphaMask;
      void main() {
        if (vAlphaMask < 0.01) discard;
        vec2 uv = gl_PointCoord - 0.5;
        float d = length(uv);
        if (d > 0.5) discard;

        float core = exp(-d * d * 46.0);
        float halo = exp(-d * d * 7.5);
        float star = exp(-abs(uv.x) * 26.0) * exp(-abs(uv.y) * 3.6)
                   + exp(-abs(uv.y) * 26.0) * exp(-abs(uv.x) * 3.6);

        vec3 col = mix(vec3(1.0, 0.78, 0.22), vec3(1.0, 0.98, 0.86), clamp(core + star * 0.65, 0.0, 1.0));
        float alpha = (core * 1.0 + halo * 0.48 + star * 0.78) * vAlphaMask * (0.22 + 0.88 * vTwinkle);
        if (alpha < 0.008) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `,transparent:!0,depthWrite:!1,depthTest:!0,blending:Zo}),ot=new Or(nt,Z);ot.renderOrder=6,ot.frustumCulled=!1,ot.visible=!1,dt.add(ot);let N=28,F=t==="low"?8:10,at=new Wr(1,F,F),T=new Xr({color:15268351,emissive:805486,emissiveIntensity:.22,roughness:.04,metalness:0,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:1.85,transparent:!0,opacity:.88,depthWrite:!1}),y=new fa(at,T,N);y.instanceMatrix.setUsage(Cf),y.frustumCulled=!1,y.renderOrder=4,A.add(y);let V=new Ue,st=[];for(let Et=0;Et<N;Et++)V.position.set(0,-50,0),V.scale.setScalar(1e-4),V.updateMatrix(),y.setMatrixAt(Et,V.matrix),st.push({active:!1,x:0,y:-50,z:0,vx:0,vy:0,vz:0,life:0,maxLife:1,baseScale:.03});y.instanceMatrix.needsUpdate=!0;let ht=0,At=0;function Dt(Et,kt,Wt,w=8,O=1.6,j=.95){let $=Math.min(w,N);for(let Y=0;Y<$;Y++){let pt=st[ht%N];ht++;let Mt=(Math.random()-.5)*Math.PI*1.45,It=.55+Math.random()*.95;pt.active=!0,pt.x=Et+(Math.random()-.5)*.2,pt.y=kt+(Math.random()-.5)*.16,pt.z=Wt+(Math.random()-.5)*.18,pt.vx=Math.cos(Mt)*O*It*.52+(Math.random()-.5)*.45,pt.vy=Math.abs(Math.sin(Mt))*j*It+.55,pt.vz=(Math.random()-.5)*.55,pt.life=0,pt.maxLife=.85+Math.random()*.75,pt.baseScale=.024+Math.random()*.036}}let xt=44,yt=new Float32Array(xt*3),Ht=new Float32Array(xt),mt=new Float32Array(xt),Tt=new Float32Array(xt),Nt=[];for(let Et=0;Et<xt;Et++)yt[Et*3+2]=-50,Ht[Et]=10,mt[Et]=1,Tt[Et]=Math.random()*Math.PI*2,Nt.push({active:!1,x:0,y:0,z:.35,baseX:0,vy:.16,life:0,maxLife:4,swayAmp:.03,phase:Tt[Et]});let Pt=new Ye;Pt.setAttribute("position",new Me(yt,3)),Pt.setAttribute("aSize",new Me(Ht,1)),Pt.setAttribute("aLifeRatio",new Me(mt,1)),Pt.setAttribute("aSeed",new Me(Tt,1));let bt=new He({uniforms:{uPixelRatio:{value:e}},vertexShader:`
      attribute float aSize;
      attribute float aLifeRatio;
      attribute float aSeed;
      uniform float uPixelRatio;
      varying float vLifeRatio;
      varying float vSeed;
      void main() {
        vLifeRatio = aLifeRatio;
        vSeed = aSeed;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPos;
        float popScale = aLifeRatio >= 0.88
          ? mix(1.0, 1.55, smoothstep(0.88, 1.0, aLifeRatio))
          : 1.0;
        float appear = smoothstep(0.0, 0.08, aLifeRatio);
        float sizePx = aSize * uPixelRatio * (0.45 + 0.55 * appear) * popScale;
        gl_PointSize = aLifeRatio >= 0.999 ? 0.0 : sizePx * (5.8 / max(1.0, -mvPos.z));
      }
    `,fragmentShader:`
      varying float vLifeRatio;
      varying float vSeed;
      void main() {
        if (vLifeRatio >= 0.999) discard;
        vec2 uv = gl_PointCoord - 0.5;
        float d = length(uv) * 2.0; // 0 centro, 1 borde
        if (d > 1.0) discard;

        float fadeIn = smoothstep(0.0, 0.10, vLifeRatio);
        float alpha = 0.0;
        vec3 col = vec3(0.76, 0.94, 1.0);

        if (vLifeRatio < 0.88) {
          // Burbuja intacta delicada: interior claro + aro Fresnel fino + brillo superior izquierdo
          float rim = smoothstep(0.62, 0.88, d) * (1.0 - smoothstep(0.90, 1.0, d));
          float innerMist = (1.0 - smoothstep(0.0, 0.92, d)) * 0.09;
          vec2 specPos = uv - vec2(-0.18, 0.18);
          float spec = exp(-dot(specPos, specPos) * 58.0);
          col = mix(vec3(0.54, 0.87, 1.0), vec3(0.98, 1.0, 1.0), spec * 0.92 + rim * 0.45);
          alpha = (innerMist + rim * 0.62 + spec * 0.78) * 0.58 * fadeIn;
        } else {
          // Fase de explosi\xF3n suave: aro expandi\xE9ndose dividido en 6 micro-arcos radiales
          float p = (vLifeRatio - 0.88) / 0.12;
          float ang = atan(uv.y, uv.x) + vSeed;
          float burstMask = smoothstep(0.25, 0.85, 0.5 + 0.5 * cos(ang * 6.0));
          float ringPos = mix(0.68, 0.92, p);
          float ringW = mix(0.18, 0.07, p);
          float ring = 1.0 - smoothstep(0.0, ringW, abs(d - ringPos));
          col = vec3(0.86, 0.97, 1.0);
          alpha = ring * burstMask * (1.0 - p) * 0.55;
        }

        if (alpha < 0.005) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `,transparent:!0,depthWrite:!1,depthTest:!1,blending:vi}),Zt=new Or(Pt,bt);Zt.renderOrder=5,Zt.frustumCulled=!1,A.add(Zt);let Jt=0;function se(Et,kt,Wt=!1){let w=Jt%xt;Jt++;let O=Nt[w];O.active=!0;let j=Wt?.08:.05;O.baseX=Et+(Math.random()-.5)*j,O.x=O.baseX,O.y=kt+(Math.random()-.5)*j,O.z=.35,O.vy=.13+Math.random()*.1,O.life=0,O.maxLife=3.2+Math.random()*2,O.swayAmp=.025+Math.random()*.025,O.phase=Math.random()*Math.PI*2,Ht[w]=Wt?5.5+Math.random()*3.5:7.5+Math.random()*6.5,mt[w]=.001,Pt.attributes.aSize.needsUpdate=!0}let G={x:0,y:0,tx:0,ty:0,hasMoved:!1},Bt=new k,rt=new k,lt=new k,vt=new k,Ct=!1,Vt=0;function fe(Et,kt){Bt.set(G.tx,G.ty,.5).unproject(c),rt.copy(Bt).sub(c.position).normalize();let Wt=Math.abs(rt.z)>1e-4?(Et-c.position.z)/rt.z:0;return kt.copy(c.position).addScaledVector(rt,Wt),kt}function ue(){let Et=Math.max(1,Math.round(s.clientWidth||window.innerWidth)),kt=Math.max(1,Math.round(s.clientHeight||window.innerHeight));e=kf(t),a.setPixelRatio(e),a.setSize(Et,kt,!1),l&&h&&(l.setPixelRatio(e),l.setSize(Et,kt));let Wt=Et/kt;c.aspect=Wt,c.updateProjectionMatrix(),m.fitToCamera(c,Wt,Et*e,kt*e),bt.uniforms.uPixelRatio.value=e,Z.uniforms.uPixelRatio.value=e;let w=Math.tan(yn.degToRad(c.fov*.5)),O=2*Math.abs(c.position.z-b.position.z)*w,j=O*Wt;n.discordFitScale=Math.max(.28,Math.min(1,j*.78/2.12,O*.44/1.65));let $=2*Math.abs(c.position.z-dt.position.z)*w,Y=$*Wt;n.wordScale=Math.max(.24,Math.min(1,Y*.84/gt,$*.22/.52))}function ne(Et){G.tx=Et.clientX/Math.max(window.innerWidth,1)*2-1,G.ty=-(Et.clientY/Math.max(window.innerHeight,1)*2-1),G.hasMoved=!0;let kt=performance.now();if(fe(.35,lt),!Ct){vt.copy(lt),Ct=!0,Vt=kt;return}Math.hypot(lt.x-vt.x,lt.y-vt.y)>=.11&&kt-Vt>=65&&(se(lt.x,lt.y,!1),Math.random()<.25&&se(lt.x,lt.y,!0),vt.copy(lt),Vt=kt)}window.addEventListener("resize",ue),window.addEventListener("pointermove",ne,{passive:!0});let Ve=typeof ResizeObserver<"u"?new ResizeObserver(ue):null;Ve?.observe(document.documentElement),Ve?.observe(s),ue(),a.compile(A,c);let rn=new Ba,Ui=0,Bn=0,je=!1,or=!window.matchMedia("(pointer: coarse)").matches||t==="low",gs=0,Pi=0;function ar(){document.hidden?(je=!0,Bn&&(cancelAnimationFrame(Bn),Bn=0)):je&&n.running&&(je=!1,Ui=rn.getElapsedTime(),Bn=requestAnimationFrame(ms))}document.addEventListener("visibilitychange",ar);function Ni(Et,kt,Wt,w,O){let j=0;for(let $=0;$<Et.length;$++){let Y=Et[$],pt=Y.userData,Mt=kt[$],It=Math.abs(Mt-pt.prevP)*60;if(pt.prevP=Mt,Mt>.015&&It>j&&(j=It),Mt<=.015){Y.visible=!1;continue}Y.visible=!0;let Qt=Math.max(0,(pt.targetX-w)*Mt),zt=Wt+Qt,Gt=Math.max(0,Math.min(1,Mt)),St=Math.sin(Gt*Math.PI)*.09*pt.arcSign,jt=Math.sin(O*1.6+pt.phase)*.008*Gt,ie=Math.cos(O*1.2+pt.phase)*.025*Gt;Y.position.set(zt,pt.targetY+St+jt,Math.sin(Gt*Math.PI)*.18),Y.rotation.z=ie+(1-Gt)*.18*pt.arcSign,Y.rotation.y=(1-Gt)*-.45;let te=Math.min(1,Math.pow(Gt,.72)*1.12),Ie=Math.min(1.38,1+It*.055),$t=Math.max(.78,1-It*.032);Y.scale.set(Math.max(.01,te*Ie),Math.max(.01,te*$t),Math.max(.01,te))}return j}function Li(Et,kt){m.update(Et,G.x,G.y),f.position.x=G.x*2.4,f.position.y=.75+G.y*1.7;let Wt=0;n.sShiftProgress<0?Wt=yn.lerp(0,C,-n.sShiftProgress):n.sShiftProgress>0&&(Wt=yn.lerp(0,q,n.sShiftProgress));let w=1-yn.clamp(n.exitFade,0,1);dt.position.y=n.wordY;let O=n.wordScale*n.wordCustomScale*w;dt.visible=w>.02,dt.scale.setScalar(Math.max(.001,O));let j=n.sReveal;Rt.visible=j>.015,Rt.position.set(Wt,ct+Math.sin(Et*1.4)*.006,0),Rt.rotation.y=(1-j)*-1.2+Math.sin(Et*.9)*.035+G.x*.06,Rt.rotation.x=Math.cos(Et*.8)*.025-G.y*.04;let $=Math.max(.01,j*(1+n.sPulse*.14));Rt.scale.set($*(1+n.sPulse*.06),$*(1-n.sPulse*.05),$);let Y=Ni(Q,n.savynProgress,Wt,C,Et),pt=Ni(R,n.supercordProgress,Wt,q,Et),Mt=Math.max(Y,pt),It=yn.clamp(n.goldMorph,0,1);_t.specularColor.lerpColors(r,o,It),_t.userData.waterUniforms.uTime.value=Et,_t.userData.waterUniforms.uSlosh.value=Math.min(1.2,.06+Mt*.14+n.sSlosh*.45),_t.userData.waterUniforms.uGoldMix.value=It;let Qt=Wt+.18;for(let Lt=0;Lt<R.length;Lt++){let Ut=R[Lt];Ut.visible&&n.supercordProgress[Lt]>.08&&Ut.position.x>Qt&&(Qt=Ut.position.x)}let zt=It*yn.clamp(j,0,1)*w;ot.visible=It>.01&&j>.015&&w>.02,Z.uniforms.uTime.value=Et,Z.uniforms.uIntensity.value=zt,Z.uniforms.uDeployMaxX.value=Qt,Z.uniforms.uScale.value=O,Z.uniforms.uReducedMotion.value=i.matches?1:0;let Gt=n.discordReveal,St=yn.clamp(n.discordWaterMorph,0,1),jt=Gt>.015&&w>.02;b.visible=jt;let ie=Math.sin(Et*1.05)*.018;b.position.y=n.discordY+ie;let te=Math.max(.01,Gt*n.discordFitScale*n.discordCustomScale*w*(1+Math.sin(St*Math.PI)*.055)),Ie=1+Math.sin(Et*2)*.006*St,$t=1-Math.sin(Et*2)*.006*St;if(b.scale.set(te*Ie,te*$t,te),b.rotation.y=(1-Gt)*-.5+Math.sin(Et*.65)*.045+G.x*.1,b.rotation.x=Math.cos(Et*.72)*.02-G.y*.075,D.visible=jt&&St<.998,I.opacity=1,I.depthWrite=!0,S.uFillProgress.value=St,S.uWaterTime.value=Et,M.visible=jt&&St>.002,M.scale.setScalar(1),x.userData.waterUniforms.uTime.value=Et,x.userData.waterUniforms.uFluidity.value=1,x.userData.waterUniforms.uSlosh.value=n.discordSlosh,x.userData.waterUniforms.uFillProgress.value=St,jt&&St>.03&&St<.95){let Lt=performance.now();if(Lt-At>=72){At=Lt;let Ut=n.discordFitScale,dn=yn.lerp(.74,-.66,St)*Ut,De=n.discordY+ie+yn.lerp(.52,-.46,St)*Ut,Gi=2+(Math.random()<.5?1:0);for(let re=0;re<Gi;re++){let on=(Math.random()-.5)*.85*Ut,Oi=dn-.68*on,Ze=De+.73*on;Dt(Oi,Ze,.2,1,1.35,1.15)}}}let Ft=!1;for(let Lt=0;Lt<xt;Lt++){let Ut=Nt[Lt];if(!Ut.active)continue;if(Ft=!0,Ut.life+=kt,Ut.life>=Ut.maxLife){Ut.active=!1,mt[Lt]=1,yt[Lt*3+2]=-50;continue}let dn=Ut.life/Ut.maxLife;Ut.y+=Ut.vy*kt,Ut.x=Ut.baseX+Math.sin(Et*1.35+Ut.phase)*Ut.swayAmp,yt[Lt*3]=Ut.x,yt[Lt*3+1]=Ut.y,yt[Lt*3+2]=Ut.z,mt[Lt]=dn}Ft&&(Pt.attributes.position.needsUpdate=!0,Pt.attributes.aLifeRatio.needsUpdate=!0);let fn=!1;for(let Lt=0;Lt<N;Lt++){let Ut=st[Lt];if(!Ut.active)continue;if(fn=!0,Ut.life+=kt,Ut.life>=Ut.maxLife){Ut.active=!1,V.position.set(0,-50,0),V.scale.setScalar(1e-4),V.updateMatrix(),y.setMatrixAt(Lt,V.matrix);continue}let dn=Ut.life/Ut.maxLife;Ut.vx*=.985,Ut.vz*=.985,Ut.vy-=1.85*kt,Ut.x+=Ut.vx*kt,Ut.y+=Ut.vy*kt,Ut.z+=Ut.vz*kt;let De=Ut.baseScale*Math.sin(Math.min(1,dn)*Math.PI);V.position.set(Ut.x,Ut.y,Ut.z),V.scale.setScalar(Math.max(1e-4,De)),V.updateMatrix(),y.setMatrixAt(Lt,V.matrix)}fn&&(y.instanceMatrix.needsUpdate=!0),l?l.render():a.render(A,c)}function ms(){if(!n.running||je)return;Bn=requestAnimationFrame(ms);let Et=rn.getElapsedTime(),kt=Math.min(.05,Math.max(.001,Et-Ui));Ui=Et,G.x+=(G.tx-G.x)*.06,G.y+=(G.ty-G.y)*.06,Li(Et,kt),!or&&Et>1&&(Pi+=kt,gs++,gs>=50&&(or=!0,gs/Math.max(Pi,.001)<34&&(t="low",a.transmissionResolutionScale=.7,m.setQuality(0),ue())))}return{state:n,spawnSplash:Dt,start(){n.running||(n.running=!0,je=document.hidden,ue(),rn.start(),Ui=0,je||ms())},renderWarmup(){ue();let Et=n.discordReveal,kt=n.discordWaterMorph,Wt=n.sReveal,w=n.goldMorph;n.discordReveal=1,n.discordWaterMorph=.5,n.sReveal=1,n.goldMorph=.5,Li(.1,.016),Li(.116,.016),n.discordReveal=Et,n.discordWaterMorph=kt,n.sReveal=Wt,n.goldMorph=w},renderStatic(){ue(),Li(1.8,.016)},stop(){n.running=!1,Bn&&(cancelAnimationFrame(Bn),Bn=0),document.removeEventListener("visibilitychange",ar),window.removeEventListener("resize",ue),window.removeEventListener("pointermove",ne),Ve?.disconnect();try{A.traverse(Et=>{if(Et.geometry&&typeof Et.geometry.dispose=="function"&&Et.geometry.dispose(),Et.material){let kt=Array.isArray(Et.material)?Et.material:[Et.material];for(let Wt of kt)Wt&&typeof Wt.dispose=="function"&&Wt.dispose()}}),d.dispose(),a.dispose()}catch{}}}}var MM="AAEAAAARAQAABAAQR0RFRlgVdycAANOoAAABvkdQT1NDrE+GAADVaAAATjZHU1VCdCM+FwABI6AAAAU2T1MvMnODboYAAAGYAAAAYGNtYXBLSH32AAAIeAAABExjdnQgBi0SBgAAG4QAAABKZnBnbWIu/XwAAAzEAAAODGdhc3AAAAAQAADToAAAAAhnbHlmYZY7YgAAHxQAAKbAaGVhZCqoWiMAAAEcAAAANmhoZWESWQ3mAAABVAAAACRobXR4pAAz8QAAAfgAAAaAbG9jYekOv44AABvQAAADQm1heHADxQ+nAAABeAAAACBuYW1lZK+J0wAAxdQAAAQecG9zdJkXeGgAAMn0AAAJqnByZXBqvdaoAAAa0AAAALIAAQAAAAEZmo/sKDlfDzz1AA8D6AAAAADc2+X+AAAAAOA6Fz7/f/5zDu8D9wABAAYAAgAAAAAAAAABAAAD6P78AAAPJf9//iQO7wABAAAAAAAAAAAAAAAAAAABoAABAAABoACqAAgAQAAEAAIAZACuAI0AAAEkDgwAAwABAAQCVAK8AAUAAAKKAlgAAABLAooCWAAAAV4AMgEkAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAGZyYWcAoAAN+wID6P78AAAD6AEEAAAAAQAAAAAB5gLCAAAAIAAJAqUAQwLZAA8C2QAPAtkADwLZAA8C2QAPAtkADwLZAA8C2QAPAtkADwLZAA8C2QAPA+IADwKBAEQCsQAgArEAIAKxACACsQAgArEAIALyAEQDBgAVAvIARAMMAAACZwBEAmcARAJnAEQCZwBEAmcARAJnAEQCZwBEAmcARAJnAEQCTgBEAxEAIAMRACADEQAgAxEAIALaAEQC2gAAASUARAKyAEQBJQAZASX/1AEl/9IBJQBAASUABwEl/9wBJQAEAhQADgLBAEQCwQBEAjEARAIxAEQCMQBEAjEARAJhADYDWgBEAuIARALiAEQC4gBEAuIARALiAEQC4gBEAyYAIAMmACADJgAgAyYAIAMmACADJgAgAyYAIAMmABsDJgAgBIgAIAJ0AEQCdABEAzMAIAKMAEQCjABEAowARAKMAEQCRwAQAkcAEAJHABACRwAQAkcAEALkAEQCfwAUAn8AFAJ/ABQCvgA5Ar4AOQK+ADkCvgA5Ar4AOQK+ADkCvgA5Ar4AOQK+ADkCvgA5AskAEAPqABED6gARA+oAEQPqABED6gARAssADwKvAA0CrwANAq8ADQKvAA0CrwANAmAAHgJgAB4CYAAeAmAAHgRwABQEYwAUAywAFAJTABgCUwAYAlMAGAJTABgCUwAYAlMAGAJTABgCUwAYAlMAGAJTABgCUwAYA6cAGAJTADYB8AAWAfAAFgHwABYB8AAWAfAAFgJTABgCPQAZAzAAGAJYABgCJAAWAiQAFgIkABYCJAAWAiQAFgIkABYCJAAWAiQAFgIkABYBtAAJAkgAFgJIABYCSAAWAkgAFgI8ADYCPAAAAQUAMAEFADYBBQAJAQX/xAEF/8IBBQAwAQX/9wIWADABBf/MAQX/8gER/38BEf9/AiIANgIiADYBBQA2AQUANgHiADYBBQAQAYAANgNpADYCPAA2AjwANgI8ADYCPAA2AjwANgI8ADYCQAAWAkAAFgJAABYCQAAWAkAAFgJAABYCQAAWAkAAEAJAABYDpwAWAlMANgJTADYCUwAYAbwANgG8ADYBvAAnAbwAEAHKAAkBygAJAcoACQHKAAkBygAJAlAANgGPAA0CFgANAY8ADQIbACoCGwAqAhsAKgIbACoCGwAqAhsAKgIbACoCGwAqAhsAKgIbACoCGQABAxEABQMRAAUDEQAFAxEABQMRAAUCGAAFAhYABAIWAAQCFgAEAhYABAIWAAQB4QAXAeEAFwHhABcB4QAXA5AAGAINABcCDQAXAg0AFwINABcCDQAXAg0AFwINABcCDQAXAg0AFwIIAAsCFQA2AhUANgNTACsCJQAqAiUAKgIlACoCJQAqAiUAKgIlACoDkAAWAeAADwH6AA8B4AAPAugACQJ/AAkCvAAJAoAACQJ3AAkJiAAWDyUAFg6NABYC3QA2ArMANgLvAA0CwwANAWkADQFdAAsCmgAgAXoAFAI0ABcCLwAQAmEAFQIwAAwCPQAZAg8AFAIyAB0CPQAZAZkADAJOAAUCTgBKAk4AIAJOABoCTgAPAk4AFwJOAB8CTgAkAk4AJwJOAB8CtAATArQAEwK3ABMCsgATAQoAFAFUABUBTgAQAVoAFQJYAAACWAAAAL4AAAC+AAABLAA7ARsANgEiADYBGAAyA0gAOwEeADIBHwA1AfMAFwHoACIAtgAAAV8ANgHqACAClgAjAYAAAwGAAAMBzgA2AjgANgNjADYB+QAAATYAIAE2AA8BVgASAVYAGwFdAEEBXQAgARsANgH9ADYB5wAhAecAKwEFACEBBQArAf4AGAH+ABcBIwAYASMAFwHIADUA+gAzA0YAEgL0ACYCswAnAs4AJwIaACkDKwAtAiIAMwLdABgBjAAeASwAUQEsAFECyQAYApQALAIEAB8CWQA0AlsAJALK//0CdQA3AqAALgGAAAMCMwAxAjMAMQIzADACMwAxAjMAMQIzADACMwAwAjMAMQIzACACMwAxAdIAIgJRAFECrQAhApIARAKSAEQCkgASApIARAKSAEQCkgBEApIAEgKSAEQAAAA3AAAAWgAAACgAAAAoAAAAKAAAAE8AAAAoAAAAKAAAACgAAAAoAAAAKAAAACgAAAAdAAAAGwAAABQAAAAoAe8ANwFZAFoBQwAoAUMAKAIEACgBzAAoAcwAKAHMACgBVgAoAfQAKAHQACgBMAAUAUcAKAEOACADDAAAAgQAHwJbACQAAAACAAAAAwAAABQAAwABAAAAFAAEBDgAAABoAEAABQAoAA0ALwA5AH4ArAEHARMBGwEjAScBKwEzATcBPgFIAU0BWwFhAWUBfgHOAhsCNwK8AscC3QMEAwgDDAMSAygehR6eHvMgFCAaIB4gIiAmIDogRCB0IKwhICEiIZMhmSISIhUnE/sC//8AAAANACAAMAA6AKAArgEKARYBHgEmASoBLgE2ATkBQQFKAVABXgFkAWoBzQIYAjcCvALGAtgDAAMGAwoDEgMmHoAenh7yIBMgGCAcICIgJiA5IEQgdCCsISAhIiGQIZYiEiIVJxP7Af//ASAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+cP7g/s4AAAAAAAAAAP55/mYAAOG3AADhLgAAAADhGeEP4Rng4eC44LrgQeA7AAAAAN9Z31TaQwYEAAEAAABmAAAAggEKASIB1AHmAfAB+gH8Af4CCAIKAhQCIgIoAj4CRAJGAm4CcAAAAAAAAAJwAnoCggKGAAAAAAKGAAACjgAAAo4CkgAAAAAAAAAAAAAAAAAAAAAChgKMAAAAAAAAAAAAAAEvATYBVAE9AWUBdgFYAVUBRAFFATwBagEyAUABMQE+ATMBNAFwAW4BbwE4AVcAAQANAA4AEwAXACAAIQAlACcAMAAxADMAOAA5AD8ASQBLAEwAUABWAFkAYwBkAGkAagBvAUgBPwFJAXQBQwGRAHYAggCDAIgAjACVAJYAmgCcAKYAqACqAK8AsAC2AMAAwgDDAMcAzQDQANoA2wDgAOEA5gFGAV8BRwFyATABNwFjAWcBZAFoAWABWgGPAVsBDgFQAXMBXAGZAV4BcQEqASsBkgF1AVkBOgGaASkBDwFRAScBJgEoATkABwACAAUACwAGAAoADAARAB0AGAAaABsALQApACoAKwAUAD0AQwBAAEEARwBCAWwARgBeAFoAXABdAGsASgDMAHwAdwB6AIAAewB/AIEAhgCSAI0AjwCQAKIAngCfAKAAiQC0ALoAtwC4AL4AuQFtAL0A1QDRANMA1ADiAMEA5AAIAH0AAwB4AAkAfgAPAIQAEgCHABAAhQAVAIoAFgCLAB4AkwAcAJEAHwCUABkAjgAiAJcAJACZACMAmAAmAJsALgCkAC8ApQAsAJ0AKACjADIAqQA0AKsANgCtADUArAA3AK4AOgCxADwAswA7ALIAPgC1AEUAvABEALsASAC/AE0AxABPAMYATgDFAFEAyABTAMoAUgDJAFcAzgBgANcAWwDSAGIA2QBfANYAYQDYAGYA3QBsAOMAbQBwAOcAcgDpAHEA6AAEAHkAVADLAFgAzwGWAZABlwGbAZgBkwGBAYIBhQGJAYoBhwGAAX8BiAGDAYYAaADfAGUA3ABnAN4AbgDlAU4BTwFKAUwBTQFLAX0BdwF5AXsBfgF4AXoBfLAALCCwAFVYRVkgIEu4AA5RS7AGU1pYsDQbsChZYGYgilVYsAIlYbkIAAgAY2MjYhshIbAAWbAAQyNEsgABAENgQi2wASywIGBmLbACLCMhIyEtsAMsIGSzAxQVAEJDsBNDIGBgQrECFENCsSUDQ7ACQ1R4ILAMI7ACQ0NhZLAEUHiyAgICQ2BCsCFlHCGwAkNDsg4VAUIcILACQyNCshMBE0NgQiOwAFBYZVmyFgECQ2BCLbAELLADK7AVQ1gjISMhsBZDQyOwAFBYZVkbIGQgsMBQsAQmWrIoAQ1DRWNFsAZFWCGwAyVZUltYISMhG4pYILBQUFghsEBZGyCwOFBYIbA4WVkgsQENQ0VjRWFksChQWCGxAQ1DRWNFILAwUFghsDBZGyCwwFBYIGYgiophILAKUFhgGyCwIFBYIbAKYBsgsDZQWCGwNmAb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AsIABwAKACxAKQoBBAABTAAEAAIBBAJoAAAAEU0FAwIBARIBTgAACQgABwAHERERBgcZKzMBMwEjJyEHEzMnDwEYjgEVpi/+7C9et1sCwv0+gIABAPwAAP//AA8AAALKA9cCJgABAAABBwGCAMsA3AAIsQIBsNywNSsAAP//AA8AAALKA60CJgABAAABBwGHAIYA3AAIsQIBsNywNSsAAAADAA8AAALKA8gABwAKABEAOkA3CgEEAAFMERAPDAQFSgAFAAWFAAQAAgEEAmgAAAARTQYDAgEBEgFOAAAODQkIAAcABxEREQcHGSszATMBIychBxMzJxMXByMnNxcPARiOARWmL/7sL163W4wykliSMosCwv0+gIABAPwBzEKRkUJWAP//AA8AAALKA8gCJgABAAABBwGFAIYA3AAIsQIBsNywNSsAAP//AA8AAALKA6gCJgABAAABBwF/AHUA3AAIsQICsNywNSsAAP//AA8AAALKA9cCJgABAAABBwGBALkA3AAIsQIBsNywNSsAAP//AA8AAALKA44CJgABAAABBwGKAIUA3AAIsQIBsNywNSsAAP//AA//KQLkAsICJgABAAAABwGOAcUAAP//AA8AAALKA5UCJgABAAABBwGIAMEAfQAIsQICsH2wNSsAAP//AA8AAALKA50CJgABAAABBwGJAHMA3AAIsQIBsNywNSsAAAACAA8AAAO7AsIADwATAERAQQACAAMGAgNnAAgABgQIBmcLCQIBAQBfAAAAEU0ABAQFXwoHAgUFEgVOEBAAABATEBMSEQAPAA8RERERERERDAcdKzMBIRUhFSEVIRUhFSE1IwcTBzM1DwEYAo7+xAEe/uIBQv4g3kvTWa8CwoeRg5+Iy8sCO/DwAAAAAAMARAAAAmACwgAPABgAIQBDQEAIAQQDAUwAAwgBBAUDBGcHAQICAF8AAAARTQAFBQFfBgEBARIBThoZERAAAB0bGSEaIRQSEBgRGAAPAA4hCQcXKzMRITIWFhUUBxYWFRQGBiMDIxUzMjY1NCYDIxUzMjY1NCZEAS9EXzJXNjk5a0scdnYmMTAag4MtNTUCwjJUM2AwGlk5Ol02AkidJygnJ/7sujUoKDUAAAABACD/9QKfAs0AHwA3QDQNAQIBHA4CAwIdAQADA0wAAgIBYQABARdNAAMDAGEEAQAAGABOAQAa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AC4AeAB5AHoAdwB3AHcALgByAGYAdQBlAG4AegBhAGwAaQBkAGEALgBjAG8AbQBUAGgAaQBzACAARgBvAG4AdAAgAFMAbwBmAHQAdwBhAHIAZQAgAGkAcwAgAGwAaQBjAGUAbgBzAGUAZAAgAHUAbgBkAGUAcgAgAHQAaABlACAAUwBJAEwAIABPAHAAZQBuACAARgBvAG4AdAAgAEwAaQBjAGUAbgBzAGUALAAgAFYAZQByAHMAaQBvAG4AIAAxAC4AMQAuACAAVABoAGkAcwAgAGwAaQBjAGUAbgBzAGUAIABpAHMAIABhAHYAYQBpAGwAYQBiAGwAZQAgAHcAaQB0AGgAIABhACAARgBBAFEAIABhAHQAOgAgAGgAdAB0AHAAcwA6AC8ALwBzAGMAcgBpAHAAdABzAC4AcwBpAGwALgBvAHIAZwAvAE8ARgBMAGgAdAB0AHAAcwA6AC8ALwBzAGMAcgBpAHAAdABzAC4AcwBpAGwALgBvAHIAZwAvAE8ARgBMAHMAcwAwADEAAAACAAAAAAAA/5wAMgAAAAAAAAAAAAAAAAAAAAAAAAAAAaAAAAAkAMkBAgEDAMcAYgCtAQQBBQBjAK4AkAAlACYA/QD/AGQBBgAnAOkBBwEIACgAZQEJAMgAygEKAMsBCwEMACkAKgD4AQ0BDgArAQ8ALAEQAMwAzQDOAPoAzwERARIALQAuARMALwEUARUBFgDiADAAMQEXARgBGQBmARoAMgDQANEAZwDTARsBHACRAK8AsAAzAO0ANAA1AR0BHgEfADYBIADkAPsBIQEiADcBIwEkADgA1AElANUAaADWASYBJwEoASkAOQA6ASoBKwEsAS0AOwA8AOsBLgC7AS8APQEwAOYBMQEyATMBNABEAGkBNQE2AGsAbABqATcBOABuAG0AoABFAEYA/gEAAG8BOQBHAOoBOgEBAEgAcAE7AHIAcwE8AHEBPQE+AEkASgD5AT8BQABLAUEATADXAHQAdgB3AUIAdQFDAUQBRQBNAUYATgFHAE8BSAFJAUoA4wBQAFEBSwFMAU0AeAFOAFIAeQB7AHwAegFPAVAAoQB9ALEAUwDuAFQAVQFRAVIBUwBWAVQA5QD8AVUAiQBXAVYBVwBYAH4BWACAAIEAfwFZAVoBWwFcAFkAWgFdAV4BXwFgAFsAXADsAWEAugFiAF0BYwDnAWQBZQFmAWcBaAFpAWoBawFsAW0BbgFvAXABcQFyAXMBdAF1AXYBdwF4AXkBegF7AXwBfQF+AX8AwADBAYABgQGCAYMBhAGFAYYAnQCeABMAFAAVABYAFwAYABkAGgAbABwBhwGIAYkBigGLAYwBjQGOAY8BkAGRALwA9AD1APYBkgGTAZQBlQGWAZcAAwGYABEADwAdAB4AqwAEAKMAIgCiAMMAhwANAAYAEgA/ABAAsgCzAEIACwAMAF4AYAA+AEAAxADFALQAtQC2ALcAqQCqAL4AvwAFAAoBmQAjAAkAiACGAIsAigCMAIMAXwDoAZoBmwCEAL0ABwGcAIUAlgGdAA4A7wDwALgAIAAhAB8AkwBhAKQAQQGeAAgBnwGgAaEBogGjAaQBpQGmAacBqAGpAaoBqwGsAa0BrgGvAbABsQGyAbMBtAG1AbYAjgDcAEMAjQDfANgA4QDbAN0A2QDaAN4A4AG3AbgBuQG6BkFicmV2ZQd1bmkwMUNEB0FtYWNyb24HQW9nb25lawpDZG90YWNjZW50BkRjYXJvbgZEY3JvYXQGRWNhcm9uCkVkb3RhY2NlbnQHRW1hY3JvbgdFb2dvbmVrB3VuaTAxMjIKR2RvdGFjY2VudARIYmFyAklKB0ltYWNyb24HSW9nb25lawd1bmkwMTM2BkxhY3V0ZQZMY2Fyb24HdW5pMDEzQgZOYWN1dGUGTmNhcm9uB3VuaTAxNDUDRW5nDU9odW5nYXJ1bWxhdXQHT21hY3JvbgZSYWN1dGUGUmNhcm9uB3VuaTAxNTYGU2FjdXRlB3VuaTAyMTgHdW5pMUU5RQZUY2Fyb24HdW5pMDIxQQZVYnJldmUNVWh1bmdhcnVtbGF1dAdVbWFjcm9uB1VvZ29uZWsFVXJpbmcGV2FjdXRlC1djaXJjdW1mbGV4CVdkaWVyZXNpcwZXZ3JhdmULWWNpcmN1bWZsZXgGWWdyYXZlBlphY3V0ZQpaZG90YWNjZW50A1RfVANUX2gDVF9sBmFicmV2ZQd1bmkwMUNFB2FtYWNyb24HYW9nb25lawpjZG90YWNjZW50BmRjYXJvbgZlY2Fyb24KZWRvdGFjY2VudAdlbWFjcm9uB2VvZ29uZWsHdW5pMDEyMwpnZG90YWNjZW50BGhiYXIJaS5sb2NsVFJLAmlqB2ltYWNyb24HaW9nb25lawd1bmkwMjM3B3VuaTAxMzcGbGFjdXRlBmxjYXJvbgd1bmkwMTNDBm5hY3V0ZQZuY2Fyb24HdW5pMDE0NgNlbmcNb2h1bmdhcnVtbGF1dAdvbWFjcm9uBnJhY3V0ZQZyY2Fyb24HdW5pMDE1NwZzYWN1dGUHdW5pMDIxOQZ0Y2Fyb24HdW5pMDIxQgZ1YnJldmUNdWh1bmdhcnVtbGF1dAd1bWFjcm9uB3VvZ29uZWsFdXJpbmcGd2FjdXRlC3djaXJjdW1mbGV4CXdkaWVyZXNpcwZ3Z3JhdmULeWNpcmN1bWZsZXgGeWdyYXZlBnphY3V0ZQp6ZG90YWNjZW50B2FlLnNzMDEGZS5zczAxC2VhY3V0ZS5zczAxC2VjYXJvbi5zczAxEGVjaXJjdW1mbGV4LnNzMDEOZWRpZXJlc2lzLnNzMDEPZWRvdGFjY2VudC5zczAxC2VncmF2ZS5zczAxDGVtYWNyb24uc3MwMQxlb2dvbmVrLnNzMDEGZy5zczAxBmsuc3MwMQx1bmkwMTM3LnNzMDEGbS5zczAxBm4uc3MwMQtuYWN1dGUuc3MwMQtuY2Fyb24uc3MwMQx1bmkwMTQ2LnNzMDELbnRpbGRlLnNzMDEIZW5nLnNzMDEHb2Uuc3MwMQZ0LnNzMDELdGNhcm9uLnNzMDEMdW5pMDIxQi5zczAxA2ZfZgNmX2oDZl90C29fdV90X2ZfaV90EW9fdV90X2ZfaV90X3RfZV9kEW9fdV90X2ZfaV90X3RfZV9yA3JfZgNyX3QDdF9mA3RfdAhvbmUuc3MwMQd6ZXJvLnRmBm9uZS50ZgZ0d28udGYIdGhyZWUudGYHZm91ci50ZgdmaXZlLnRmBnNpeC50ZghzZXZlbi50ZghlaWdodC50ZgduaW5lLnRmB3VuaTAwQjkHdW5pMDBCMgd1bmkwMEIzB3VuaTIwNzQCQ1IETlVMTAd1bmkwMEEwB3VuaTI3MTMHdW5pMjEyMA5hbXBlcnNhbmQuc3MwMQRFdXJvB3VuaTIyMTUHdW5pMDBCNQdhcnJvd3VwB3VuaTIxOTcKYXJyb3dyaWdodAd1bmkyMTk4CWFycm93ZG93bgd1bmkyMTk5CWFycm93bGVmdAd1bmkyMTk2B3VuaTAzMDgHdW5pMDMwNwlncmF2ZWNvbWIJYWN1dGVjb21iB3VuaTAzMEIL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//AA9P/oAUD/8gFHACEACAAw/+EAUP/uAGP/8gBq//IBQP/mAUUAGQFHABoBSQAaAAoBEf/gARL/9gEU//cBFf/2ARf/1wEZ/+4BMf/lATL/5QFU/8wBVf/MAAoAMP+YAFD/5ADH/9wA2wAAARD/4gEU/8YBFv/UARcAHQEY//ABGQABAAsBEf/9ARL//AET//wBFP/zARb/7AEX/+4BGP/5ATH/xgEy/8YBVAABAVUAAQALAGP/ugBk/9AApgAkANv/5gEQ/+0BEf+5ART/7gEW/+8BF//MARn/1gE8/7wADAAw/84AUP/wAGP/4wBk/+YAaf/eAG//8gCmABgA4P/3AT7/7AFAABEBRf/0AUn/9AAMAMf/7gDb//YA4P/qAOb/7gD0/+gBOAAzATwAEgE+//IBQP/aAUUAOAFHADYBSQA4AA4AVv/kAFf/5ABY/+QAY//uAGT/7gBq/9wAa//cAGz/3ABt/9wAbv/cAHP/5AB0/+QAdf/kAKYAWQAPADD/7gBQ/+sAY/+mAGn/2gBv/+4Apv/4ANv/ygDg/9gA4f/MAPT/7gEv/+QBOP/PATz/hAFA/+MBYv/kAA8BEP/0ARL//AET//MBFP/gARb/5AEX//UBGP/zARn/9QEx/8QBMv/EAUD/2AFUABwBVQAcAWP/7gGe/+4AEAAw/3sAUP/bAGP/5gBk/+kAaf/XAG//4gDH/5EA2/+iAOD/iQDm/6AA9P+KAS//8AE4AA8BPv/QAUD/wAFY/+QAEQAw/9oAUP/yAFb/8ABX//AAWP/wAGP/9ABk//kAaf/sAGr/5ABr/+QAbP/kAG3/5ABu/+QAc//wAHT/8AB1//AA9P/4ABUAMP91AFD/vwBZ//QAY//gAGT/3ABp/9YAav/WAG//6gCc/9oApv/UAMf/fgDb/7EA4P+SAOb/pwD0/4oBL//kATj//QE+/7wBQP+zAVj/0AFi/8gAFQAO//QAD//0ABD/9AAR//QAEv/0ACH/9AAi//QAI//0ACT/9AA///QAQP/0AEH/9ABC//QAQ//0AET/9ABF//QARv/0AEf/9ABI//QAS//0AKYAUgAVAAH/3AAC/9wAA//cAAT/3AAF/9wABv/cAAf/3AAI/9wACf/cAAr/3AAL/9wADP/cADD/0ABj/+4AZP/4AGn/4ABq/+AAa//gAGz/4ABt/+AAbv/gABgAAf/kAAL/5AAD/+QABP/kAAX/5AAG/+QAB//kAAj/5AAJ/+QACv/kAAv/5AAM/+QAMP/kAFb/8ABX//AAWP/wAGr/5ABr/+QAbP/kAG3/5ABu/+QAc//wAHT/8AB1//AAHQAO//QAD//0ABD/9AAR//QAEv/0ACH/9AAi//QAI//0ACT/9AAw//AAP//0AED/9ABB//QAQv/0AEP/9ABE//QARf/0AEb/9ABH//QASP/0AEv/9ACmAGIA2v/cANv/5ADh/9wA4v/cAOP/3ADk/9wA5f/cADgAAf/iAAL/4gAD/+IABP/iAAX/4gAG/+IAB//iAAj/4gAJ/+IACv/iAAv/4gAM/+IADgAKAA8ACgAQAAoAEQAKABIACgAhAAoAIgAKACMACgAkAAoAMP/gAD8ACgBAAAoAQQAKAEIACgBDAAoARAAKAEUACgBGAAoARwAKAEgACgBLAAoAUP/yAFb/6QBX/+kAWP/pAGP/6gBk//IAaf/pAGr/2wBr/9sAbP/bAG3/2wBu/9sAc//pAHT/6QB1/+kBMf/WATL/1gFHAA8BTQAFAU8ABQFU/+IBVf/iAZwABQA4AHb/7QB3/+0AeP/tAHn/7QB6/+0Ae//tAHz/7QB9/+0Afv/tAH//7QCA/+0Agf/tAIP/7QCE/+0Ahf/tAIb/7QCH/+0AiP/tAIr/7QCL/+0AjP/tAI3/7QCO/+0Aj//tAJD/7QCR/+0Akv/tAJP/7QCU/+0Alv/tAJf/7QCY/+0Amf/tALb/7QC3/+0AuP/tALn/7QC6/+0Au//tALz/7QC9/+0Avv/tAL//7QDC/+0A6v/tAOv/7QDs/+0A7f/tAO7/7QDv/+0A8P/tAPH/7QDy/+0A8//tAP7/7QFX/+0APwB2//gAd//4AHj/+AB5//gAev/4AHv/+AB8//gAff/4AH7/+AB///gAgP/4AIH/+ACD//gAhP/4AIX/+ACG//gAh//4AIj/+ACK//gAi//4AIz/+ACN//gAjv/4AI//+ACQ//gAkf/4AJL/+ACT//gAlP/4AJb/+ACX//gAmP/4AJn/+ACmAFIAtv/4ALf/+AC4//gAuf/4ALr/+AC7//gAvP/4AL3/+AC+//gAv//4AML/+ADa//gA4f/4AOL/+ADj//gA5P/4AOX/+ADq//gA6//4AOz/+ADt//gA7v/4AO//+ADw//gA8f/4APL/+ADz//gA/v/4AVf/+ABCAA0ABgATAAYAFAAGABUABgAWAAYAFwAGABgABgAZAAYAGgAGABsABgAcAAYAHQAGAB4ABgAfAAYAIAAGACUABgAnAAYAKQAGACoABgArAAYALAAGAC0ABgAuAAYALwAGADEABgAyAAYAMwAGADQABgA1AAYANgAGADcABgA4AAYAOQAGADoABgA7AAYAPAAGAD0ABgA+AAYASQAGAEoABgBMAAYATQAGAE4ABgBPAAYAVv/bAFf/2wBY/9sAZP/mAGn/+gBq/8sAa//LAGz/ywBt/8sAbv/LAHP/2wB0/9sAdf/bATH/6gEy/+oBPgAVAUcAGAFN/+oBT//qAV8ABgGc/+oBnQAGAEIAdv/uAHf/7gB4/+4Aef/uAHr/7gB7/+4AfP/uAH3/7gB+/+4Af//uAID/7gCB/+4Ag//uAIT/7gCF/+4Ahv/uAIf/7gCI/+4Aiv/uAIv/7gCM/+4Ajf/uAI7/7gCP/+4AkP/uAJH/7gCS/+4Ak//uAJT/7gCV/+IAlv/uAJf/7gCY/+4Amf/uALb/7gC3/+4AuP/uALn/7gC6/+4Au//uALz/7gC9/+4Avv/uAL//7gDC/+4Azf/iAM7/4gDP/+IA6v/uAOv/7gDs/+4A7f/uAO7/7gDv/+4A8P/uAPH/7gDy/+4A8//uAP7/7gD//+IBAv/iAQP/4gEE/+IBBf/iAQb/4gFX/+4ARAB2//UAd//1AHj/9QB5//UAev/1AHv/9QB8//UAff/1AH7/9QB///UAgP/1AIH/9QCD//UAhP/1AIX/9QCG//UAh//1AIj/9QCK//UAi//1AIz/9QCN//UAjv/1AI//9QCQ//UAkf/1AJL/9QCT//UAlP/1AJX/9ACW//UAl//1AJj/9QCZ//UAtv/yALf/9QC4//UAuf/1ALr/9QC7//UAvP/1AL3/9QC+//UAv//1AML/9QDN//QAzv/0AM//9ADq//UA6//1AOz/9QDt//UA7v/1AO//9QDw//UA8f/1APL/9QDz//UA/v/1AP//9AEC//QBA//0AQT/9AEF//QBBv/0AT4AGAFA//ABV//1AEkAdv/2AHf/9gB4//YAef/2AHr/9gB7//YAfP/2AH3/9gB+//YAf//2AID/9gCB//YAg//2AIT/9gCF//YAhv/2AIf/9gCI//YAiv/2AIv/9gCM//YAjf/2AI7/9gCP//YAkP/2AJH/9gCS//YAk//2AJT/9gCW//YAl//2AJj/9gCZ//YAnP/4ALb/9gC3//YAuP/2ALn/9gC6//YAu//2ALz/9gC9//YAvv/2AL//9gDC//YAx//0ANr/8ADb/+oA4P/yAOH/8ADi//AA4//wAOT/8ADl//AA5v/4AOr/9gDr//YA7P/2AO3/9gDu//YA7//2APD/9gDx//YA8v/2APP/9gD0/+4A/v/2ATH/5gEy/+YBRf/kAVQAAAFVAAABV//2AAIAMgABABIAAAAXACEAEgAlACUAHQAnACcAHgApADEAHwAzADMAKAA4AEkAKQBLAEwAOwBQAFAAPQBWAGQAPgBpAG8ATQBzAHMAVAB2AHYAVQCBAIcAVgCMAJYAXQCcAJwAaACmAKYAaQCoAKgAagC2AMMAawDHAMcAeQDNAM0AegDPAM8AewDaANsAfADgAOEAfgDmAOYAgADqAPUAgQD+AP8AjQECAQIAjwEEAQQAkAEHAQcAkQEKAQ0AkgEQARAAlgESARkAlwEvAS8AnwExATIAoAE3ATcAogE5ATkAowE+AT4ApAFAAUAApQFEAUQApgFGAUYApwFIAUgAqAFMAU8AqQFUAVUArQFXAVgArwFfAV8AsQFiAWIAsgFlAWgAswGcAZwAtwGfAZ8AuABMAHb/8wB3//MAeP/zAHn/8wB6//MAe//zAHz/8wB9//MAfv/zAH//8wCA//MAgf/zAIP/8wCE//MAhf/zAIb/8wCH//MAiP/zAIr/8wCL//MAjP/zAI3/8wCO//MAj//zAJD/8wCR//MAkv/zAJP/8wCU//MAlf/0AJb/8wCX//MAmP/zAJn/8wC2//MAt//zALj/8wC5//MAuv/zALv/8wC8//MAvf/zAL7/8wC///MAwv/zAMf/8ADN//QAzv/0AM//9ADa/+wA2//yAOD/5gDh/+wA4v/sAOP/7ADk/+wA5f/sAOr/8wDr//MA7P/zAO3/8wDu//MA7//zAPD/8wDx//MA8v/zAPP/8wD+//MA///0AQL/9AED//QBBP/0AQX/9AEG//QBQP/oAVf/8wBxAAH/6gAC/+oAA//qAAT/6gAF/+oABv/qAAf/6gAI/+oACf/qAAr/6gAL/+oADP/qAA7/6gAP/+oAEP/qABH/6gAS/+oAIf/qACL/6gAj/+oAJP/qADD/4gA//+oAQP/qAEH/6gBC/+oAQ//qAET/6gBF/+oARv/qAEf/6gBI/+oAS//qAFb/qQBX/6kAWP+pAFn/9ABa//QAW//0AFz/9ABd//QAXv/0AF//9ABg//QAYf/0AGL/9ABj/8oAZP/TAGr/rQBr/60AbP+tAG3/rQBu/60Ac/+pAHT/qQB1/6kAdv/4AHf/+AB4//gAef/4AHr/+AB7//gAfP/4AH3/+AB+//gAf//4AID/+ACB//gAg//4AIT/+ACF//gAhv/4AIf/+ACI//gAiv/4AIv/+ACM//gAjf/4AI7/+ACP//gAkP/4AJH/+ACS//gAk//4AJT/+ACW//gAl//4AJj/+ACZ//gApgA3ALb/+AC3//gAuP/4ALn/+AC6//gAu//4ALz/+AC9//gAvv/4AL//+ADC//gA6v/4AOv/+ADs//gA7f/4AO7/+ADv//gA8P/4APH/+ADy//gA8//4AP7/+AFX//gAdgB2/+sAd//rAHj/6wB5/+sAev/rAHv/6wB8/+sAff/rAH7/6wB//+sAgP/rAIH/6wCD/+sAhP/rAIX/6wCG/+sAh//rAIj/6wCK/+sAi//rAIz/6wCN/+sAjv/rAI//6wCQ/+sAkf/rAJL/6wCT/+sAlP/rAJX/5QCW/+sAl//rAJj/6wCZ/+sAnP/uAKb/7gCv//AAsP/wALH/8ACy//AAs//wALT/8AC1//AAtv/rALf/6wC4/+sAuf/rALr/6wC7/+sAvP/rAL3/6wC+/+sAv//rAMD/8ADB//AAwv/rAMP/8ADE//AAxf/wAMb/8ADH/+QAzf/lAM7/5QDP/+UA0P/uANH/7gDS/+4A0//uANT/7gDV/+4A1v/uANf/7gDY/+4A2f/uANr/6ADb/+sA4P/jAOH/6ADi/+gA4//oAOT/6ADl/+gA5v/kAOr/6wDr/+sA7P/rAO3/6wDu/+sA7//rAPD/6wDx/+sA8v/rAPP/6wD0/+oA9//wAPj/8AD5//AA+v/wAPv/8AD8//AA/f/wAP7/6wD//+UBAv/lAQP/5QEE/+UBBf/lAQb/5QEH/+4BCP/uAQn/7gEK//ABC//wATH/8AEy//ABOP/pAUD/0wFX/+sAeAB2/+4Ad//uAHj/7gB5/+4Aev/uAHv/7gB8/+4Aff/uAH7/7gB//+4AgP/uAIH/7gCC//QAg//uAIT/7gCF/+4Ahv/uAIf/7gCI/+4Aiv/uAIv/7gCM/+4Ajf/uAI7/7gCP/+4AkP/uAJH/7gCS/+4Ak//uAJT/7gCV//gAlv/uAJf/7gCY/+4Amf/uAJr/9ACc//IApv/yAKj/9ACp//QAqv/0AKv/9ACs//QArf/0AK7/9ACv//QAsP/0ALH/9ACy//QAs//0ALT/9AC1//QAtv/uALf/7gC4/+4Auf/uALr/7gC7/+4AvP/uAL3/7gC+/+4Av//uAMD/9ADB//QAwv/uAMP/9ADE//QAxf/0AMb/9ADH/+4Azf/4AM7/+ADP//gA2v/uANv/5ADg/+QA4f/uAOL/7gDj/+4A5P/uAOX/7gDm/+oA6v/uAOv/7gDs/+4A7f/uAO7/7gDv/+4A8P/uAPH/7gDy/+4A8//uAPT/1gD1//QA9v/0APf/9AD4//QA+f/0APr/9AD7//QA/P/0AP3/9AD+/+4A///4AQL/+AED//gBBP/4AQX/+AEG//gBCv/0AQv/9AEx/7wBMv+8ATP/8gE0//IBQP/nAUX/3AFH/+4BSf/2AVf/7gB5AAH/yAAC/8gAA//IAAT/yAAF/8gABv/IAAf/yAAI/8gACf/IAAr/yAAL/8gADP/IAA7/+AAP//gAEP/4ABH/+AAS//gAIf/4ACL/+AAj//gAJP/4ADD/ewA///gAQP/4AEH/+ABC//gAQ//4AET/+ABF//gARv/4AEf/+ABI//gAS//4AFD/8wBW/+oAV//qAFj/6gBp/+gAb//4AHP/6gB0/+oAdf/qAHb/8QB3//EAeP/xAHn/8QB6//EAe//xAHz/8QB9//EAfv/xAH//8QCA//EAgf/xAIP/8QCE//EAhf/xAIb/8QCH//EAiP/xAIr/8QCL//EAjP/xAI3/8QCO//EAj//xAJD/8QCR//EAkv/xAJP/8QCU//EAlv/xAJf/8QCY//EAmf/xALb/8QC3//EAuP/xALn/8QC6//EAu//xALz/8QC9//EAvv/xAL//8QDC//EAx//uANr/9ADb//oA4P/qAOH/9ADi//QA4//0AOT/9ADl//QA5v/uAOr/8QDr//EA7P/xAO3/8QDu//EA7//xAPD/8QDx//EA8v/xAPP/8QD0/+gA/v/xAS//9gEx/9ABMv/QAT7/1gFA//ABRQAcAUcAGgFJABoBTQAUAU8AFAFX//EBWP/0AZwAFAB7AAH/7AAC/+wAA//sAAT/7AAF/+wABv/sAAf/7AAI/+wACf/sAAr/7AAL/+wADP/sAA4ABgAPAAYAEAAGABEABgASAAYAIQAGACIABgAjAAYAJAAGADD/3wA/AAYAQAAGAEEABgBCAAYAQwAGAEQABgBFAAYARgAGAEcABgBIAAYASwAGAFD/7gBW/+YAV//mAFj/5gBZAAwAWgAMAFsADABcAAwAXQAMAF4ADABfAAwAYAAMAGEADABiAAwAY//yAGT/+ABp//UAav/dAGv/3QBs/90Abf/dAG7/3QBz/+YAdP/mAHX/5gB2//0Ad//9AHj//QB5//0Aev/9AHv//QB8//0Aff/9AH7//QB///0AgP/9AIH//QCD//0AhP/9AIX//QCG//0Ah//9AIj//QCK//0Ai//9AIz//QCN//0Ajv/9AI///QCQ//0Akf/9AJL//QCT//0AlP/9AJb//QCX//0AmP/9AJn//QC2//0At//9ALj//QC5//0Auv/9ALv//QC8//0Avf/9AL7//QC///0Awv/9ANr/9gDb//gA4P/zAOH/9gDi//YA4//2AOT/9gDl//YA6v/9AOv//QDs//0A7f/9AO7//QDv//0A8P/9APH//QDy//0A8//9AP7//QFAAAwBV//9AHsAAf/kAAL/5AAD/+QABP/kAAX/5AAG/+QAB//kAAj/5AAJ/+QACv/kAAv/5AAM/+QADv/qAA//6gAQ/+oAEf/qABL/6gAh/+oAIv/qACP/6gAk/+oAMP/oAD//6gBA/+oAQf/qAEL/6gBD/+oARP/qAEX/6gBG/+oAR//qAEj/6gBL/+oAVv/oAFf/6ABY/+gAY//oAGT/9ABp/+4Aav/qAGv/6gBs/+oAbf/qAG7/6gBv/+QAc//oAHT/6AB1/+gAdv/qAHf/6gB4/+oAef/qAHr/6gB7/+oAfP/qAH3/6gB+/+oAf//qAID/6gCB/+oAg//qAIT/6gCF/+oAhv/qAIf/6gCI/+oAiv/qAIv/6gCM/+oAjf/qAI7/6gCP/+oAkP/qAJH/6gCS/+oAk//qAJT/6gCV/+wAlv/qAJf/6gCY/+oAmf/qALb/6gC3/+oAuP/qALn/6gC6/+oAu//qALz/6gC9/+oAvv/qAL//6gDC/+oAzf/sAM7/7ADP/+wA2v/kANv/6gDh/+QA4v/kAOP/5ADk/+QA5f/kAOr/6gDr/+oA7P/qAO3/6gDu/+oA7//qAPD/6gDx/+oA8v/qAPP/6gD+/+oA///sAQL/7AED/+wBBP/sAQX/7AEG/+wBOAANAUD/8gFX/+oAfwAB/+MAAv/jAAP/4wAE/+MABf/jAAb/4wAH/+MACP/jAAn/4wAK/+MAC//jAAz/4wAOABEADwARABAAEQARABEAEgARACEAEQAiABEAIwARACQAEQAw/9MAPwARAEAAEQBBABEAQgARAEMAEQBEABEARQARAEYAEQBHABEASAARAEsAEQBQ/+wAVv/AAFf/wABY/8AAY//EAGT/zgBp/88Aav+zAGv/swBs/7MAbf+zAG7/swBv//IAc//AAHT/wAB1/8AAdgAVAHcAFQB4ABUAeQAVAHoAFQB7ABUAfAAVAH0AFQB+ABUAfwAVAIAAFQCBABUAgwAVAIQAFQCFABUAhgAVAIcAFQCIABUAigAVAIsAFQCMABUAjQAVAI4AFQCPABUAkAAVAJEAFQCSABUAkwAVAJQAFQCV//QAlgAVAJcAFQCYABUAmQAVALYAFQC3ABUAuAAVALkAFQC6ABUAuwAVALwAFQC9ABUAvgAVAL8AFQDCABUAzf/0AM7/9ADP//QA2v/rAOD/6ADh/+sA4v/rAOP/6wDk/+sA5f/rAOb/8ADqABUA6wAVAOwAFQDtABUA7gAVAO8AFQDwABUA8QAVAPIAFQDzABUA/gAVAP//9AEC//QBA//0AQT/9AEF//QBBv/0ARH/1AES/+0BE//VARf/vwFXABUAAgAbAAEADAAAAA4AEgAMABcAHwARADAAMAAaAD8ASAAbAFYAYgAlAGQAaAAyAGoAbgA3AHMAdAA8AIEAhwA+AIwAlQBFAJoAmwBPAK8AwQBRAM0AzQBkAM8A2gBlAOoA6gBxAOwA8wByAPcA/gB6AQIBAgCCAQQBBACDAQcBBwCEAQoBDQCFATEBMgCJAUwBTwCLAVQBVQCPAVcBVwCRAZwBnACSAIUAdv/hAHf/4QB4/+EAef/hAHr/4QB7/+EAfP/hAH3/4QB+/+EAf//hAID/4QCB/+EAgv/kAIP/4QCE/+EAhf/hAIb/4QCH/+EAiP/hAIr/4QCL/+EAjP/hAI3/4QCO/+EAj//hAJD/4QCR/+EAkv/hAJP/4QCU/+EAlf/0AJb/4QCX/+EAmP/hAJn/4QCa/+4AnP/uAKb/7ACo/+4Aqf/uAKr/7gCr/+4ArP/uAK3/7gCu/+4Ar//rALD/6wCx/+sAsv/rALP/6wC0/+sAtf/rALb/4QC3/+EAuP/hALn/4QC6/+EAu//hALz/4QC9/+EAvv/hAL//4QDA/+sAwf/rAML/4QDD/+sAxP/rAMX/6wDG/+sAx//kAM3/9ADO//QAz//0AND/7gDR/+4A0v/uANP/7gDU/+4A1f/uANb/7gDX/+4A2P/uANn/7gDa/+sA2//sAOD/6ADh/+sA4v/rAOP/6wDk/+sA5f/rAOb/5ADq/+EA6//hAOz/4QDt/+EA7v/hAO//4QDw/+EA8f/hAPL/4QDz/+EA9P/eAPX/7gD2/+4A9//rAPj/6wD5/+sA+v/rAPv/6wD8/+sA/f/rAP7/4QD///QBAv/0AQP/9AEE//QBBf/0AQb/9AEH/+4BCP/uAQn/7gEK/+sBC//rATH/sgEy/7IBPv/GAUD/2AFNABIBTwASAVf/4QFY//IBnAASAIsAAf/JAAL/yQAD/8kABP/JAAX/yQAG/8kAB//JAAj/yQAJ/8kACv/JAAv/yQAM/8kADf/5ABP/+QAU//kAFf/5ABb/+QAX//kAGP/5ABn/+QAa//kAG//5ABz/+QAd//kAHv/5AB//+QAg//kAJf/5ACf/+QAp//kAKv/5ACv/+QAs//kALf/5AC7/+QAv//kAMP+QADH/+QAy//kAM//5ADT/+QA1//kANv/5ADf/+QA4//kAOf/5ADr/+QA7//kAPP/5AD3/+QA+//kASf/5AEr/+QBM//kATf/5AE7/+QBP//kAVv/0AFf/9ABY//QAY//3AGn/4wBq/+oAa//qAGz/6gBt/+oAbv/qAG//6QBz//QAdP/0AHX/9AB2/+wAd//sAHj/7AB5/+wAev/sAHv/7AB8/+wAff/sAH7/7AB//+wAgP/sAIH/7ACD/+wAhP/sAIX/7ACG/+wAh//sAIj/7ACK/+wAi//sAIz/7ACN/+wAjv/sAI//7ACQ/+wAkf/sAJL/7ACT/+wAlP/sAJb/7ACX/+wAmP/sAJn/7AC2/+wAt//sALj/7AC5/+wAuv/sALv/7AC8/+wAvf/sAL7/7AC//+wAwv/sAMf/9ADq/+wA6//sAOz/7ADt/+wA7v/sAO//7ADw/+wA8f/sAPL/7ADz/+wA9P/cAP7/7AEv/+4BMf+tATL/rQE+/9YBQP/aAU0AGwFPABsBV//sAV//+QGcABsBnf/5AIwAAf/tAAL/7QAD/+0ABP/tAAX/7QAG/+0AB//tAAj/7QAJ/+0ACv/tAAv/7QAM/+0ADv/ZAA//2QAQ/9kAEf/ZABL/2QAh/9kAIv/ZACP/2QAk/9kAMP/8AD//2QBA/9kAQf/ZAEL/2QBD/9kARP/ZAEX/2QBG/9kAR//ZAEj/2QBL/9kAUP/gAFb/twBX/7cAWP+3AFn/6ABa/+gAW//oAFz/6ABd/+gAXv/oAF//6ABg/+gAYf/oAGL/6ABj/7oAZP/GAGr/pgBr/6YAbP+mAG3/pgBu/6YAc/+3AHT/twB1/7cAdv/4AHf/+AB4//gAef/4AHr/+AB7//gAfP/4AH3/+AB+//gAf//4AID/+ACB//gAg//4AIT/+ACF//gAhv/4AIf/+ACI//gAiv/4AIv/+ACM//gAjf/4AI7/+ACP//gAkP/4AJH/+ACS//gAk//4AJT/+ACV/+kAlv/4AJf/+ACY//gAmf/4ALb/+AC3//gAuP/4ALn/+AC6//gAu//4ALz/+AC9//gAvv/4AL//+ADC//gAzf/pAM7/6QDP/+kA2v/sANv/8ADg//UA4f/sAOL/7ADj/+wA5P/sAOX/7ADq//gA6//4AOz/+ADt//gA7v/4AO//+ADw//gA8f/4APL/+ADz//gA/v/4AP//6QEC/+kBA//pAQT/6QEF/+kBBv/pAS//+AE4/+sBPP+sAUD/6AFN/7sBT/+7AVT/tgFV/7YBV//4AZz/uwACACgAAQALAAUADAAMAAQADgASAAwAFwAfAAQAMAAwAAMAPwBHAAcASABIAAQAVgBYAA4AWQBiAAMAZABoAAsAagBuAAoAcwBzAA4AdAB0AAEAggCCAAIAgwCHAAkAlQCVAA0AmgCbAAEArwC1AAEAtgC+AAIAwADBAAIAzQDNAAgAzwDPAAgA0ADZAAYA2gDaABMA9wD9AAEBAgECAA0BBAEEAAgBBwEHAAgBCgEKAA0BCwELAAgBDAEMAA0BDQENAAgBMQEyABIBTAFMABABTQFNAA8BTgFOABABTwFPAA8BVAFVABEBVwFXAAIBnAGcAA8AngAO/+YAD//mABD/5gAR/+YAEv/mACH/5gAi/+YAI//mACT/5gAw/5kAP//mAED/5gBB/+YAQv/mAEP/5gBE/+YARf/mAEb/5gBH/+YASP/mAEv/5gBQ/+MAVv/pAFf/6QBY/+kAY//kAGT/5ABp/+QAav/cAGv/3ABs/9wAbf/cAG7/3ABv/+4Ac//pAHT/6QB1/+kAdv/BAHf/wQB4/8EAef/BAHr/wQB7/8EAfP/BAH3/wQB+/8EAf//BAID/wQCB/8EAg//BAIT/wQCF/8EAhv/BAIf/wQCI/8EAiv/BAIv/wQCM/8EAjf/BAI7/wQCP/8EAkP/BAJH/wQCS/8EAk//BAJT/wQCV/9wAlv/BAJf/wQCY/8EAmf/BAK//wACw/8AAsf/AALL/wACz/8AAtP/AALX/wAC2/8EAt//BALj/wQC5/8EAuv/BALv/wQC8/8EAvf/BAL7/wQC//8EAwP/AAMH/wADC/8EAw//AAMT/wADF/8AAxv/AAMf/tADN/9wAzv/cAM//3ADQ/8wA0f/MANL/zADT/8wA1P/MANX/zADW/8wA1//MANj/zADZ/8wA2v/NANv/1wDg/8IA4f/NAOL/zQDj/80A5P/NAOX/zQDm/8YA6v/BAOv/wQDs/8EA7f/BAO7/wQDv/8EA8P/BAPH/wQDy/8EA8//BAPT/vAD3/8AA+P/AAPn/wAD6/8AA+//AAPz/wAD9/8AA/v/BAP//3AEC/9wBA//cAQT/3AEF/9wBBv/cAQf/zAEI/8wBCf/MAQr/wAEL/8ABMf/QATL/0AEz/+gBNP/oATgACgE+/+ABQP/OAVf/wQFY/+QBYv/mAAIANAABAAwABgANAA0AAgAOABIABAATACAAAgAhACQABAAlACUAAgAnACcAAgApAC8AAgAxAD4AAgA/AEgABABJAEoAAgBLAEsABABMAE8AAgBWAFgACwBZAGIACQBkAGgADQBqAG4ADABzAHUACwB2AIEAAQCCAIIABwCDAIgAAQCKAJQAAQCVAJUACACWAJkAAQCaAJoABwCoAK4ABwCvALUAAwC2AL8AAQDAAMEAAwDCAMIAAQDDAMYAAwDNAM8ACADQANkABQDaANoACgDhAOUACgDqAPMAAQD1APYABwD3AP0AAwD+AP4AAQD/AP8ACAECAQYACAEHAQkABQEKAQsAAwExATIAEAEzATQAEQFNAU0ADgFPAU8ADgFUAVUADwFXAVcAAQFfAV8AAgGcAZwADgGdAZ0AAgCqAAH/pgAC/6YAA/+mAAT/pgAF/6YABv+mAAf/pgAI/6YACf+mAAr/pgAL/6YADP+mAA7/4wAP/+MAEP/jABH/4wAS/+MAIf/jACL/4wAj/+MAJP/jADD/iAA//+MAQP/jAEH/4wBC/+MAQ//jAET/4wBF/+MARv/jAEf/4wBI/+MAS//jAFD/2QBW/+YAV//mAFj/5gBj/94AZP/kAGn/3ABq/+AAa//gAGz/4ABt/+AAbv/gAG//6ABz/+YAdP/mAHX/5gB2/6UAd/+lAHj/pQB5/6UAev+lAHv/pQB8/6UAff+lAH7/pQB//6UAgP+lAIH/pQCD/6UAhP+lAIX/pQCG/6UAh/+lAIj/pQCK/6UAi/+lAIz/pQCN/6UAjv+lAI//pQCQ/6UAkf+lAJL/pQCT/6UAlP+lAJX/0gCW/6UAl/+lAJj/pQCZ/6UAr/++ALD/vgCx/74Asv++ALP/vgC0/74Atf++ALb/mAC3/6UAuP+lALn/pQC6/6UAu/+lALz/pQC9/6UAvv+lAL//pQDA/74Awf++AML/pQDD/74AxP++AMX/vgDG/74Ax/+gAM3/0gDO/9IAz//SAND/wADR/8AA0v/AANP/wADU/8AA1f/AANb/wADX/8AA2P/AANn/wADa/8AA2//KAOD/mADh/8AA4v/AAOP/wADk/8AA5f/AAOb/tgDq/6UA6/+lAOz/pQDt/6UA7v+lAO//pQDw/6UA8f+lAPL/pQDz/6UA9P+gAPf/vgD4/74A+f++APr/vgD7/74A/P++AP3/vgD+/6UA///SAQL/0gED/9IBBP/SAQX/0gEG/9IBB//AAQj/wAEJ/8ABCv++AQv/vgEx/7oBMv+6ATP/yQE0/8kBOAAKAT7/4AFA/8QBV/+lAVj/5AFi/9wAvQAB/8YAAv/GAAP/xgAE/8YABf/GAAb/xgAH/8YACP/GAAn/xgAK/8YAC//GAAz/xgANABQADv/sAA//7AAQ/+wAEf/sABL/7AATABQAFAAUABUAFAAWABQAFwAUABgAFAAZABQAGgAUABsAFAAcABQAHQAUAB4AFAAfABQAIAAUACH/7AAi/+wAI//sACT/7AAlABQAJwAUACkAFAAqABQAKwAUACwAFAAtABQALgAUAC8AFAAw/7IAMQAUADIAFAAzABQANAAUADUAFAA2ABQANwAUADgAFAA5ABQAOgAUADsAFAA8ABQAPQAUAD4AFAA//+wAQP/sAEH/7ABC/+wAQ//sAET/7ABF/+wARv/sAEf/7ABI/+wASQAUAEoAFABL/+wATAAUAE0AFABOABQATwAUAHb/1wB3/9cAeP/XAHn/1wB6/9cAe//XAHz/1wB9/9cAfv/XAH//1wCA/9cAgf/XAIP/1wCE/9cAhf/XAIb/1wCH/9cAiP/XAIr/1wCL/9cAjP/XAI3/1wCO/9cAj//XAJD/1wCR/9cAkv/XAJP/1wCU/9cAlf/3AJb/1wCX/9cAmP/XAJn/1wCv/+EAsP/hALH/4QCy/+EAs//hALT/4QC1/+EAtv/XALf/1wC4/9cAuf/XALr/1wC7/9cAvP/XAL3/1wC+/9cAv//XAMD/4QDB/+EAwv/XAMP/4QDE/+EAxf/hAMb/4QDH/9gAzf/3AM7/9wDP//cA0P/oANH/6ADS/+gA0//oANT/6ADV/+gA1v/oANf/6ADY/+gA2f/oANr/4gDb/+IA4f/iAOL/4gDj/+IA5P/iAOX/4gDm/+QA6v/XAOv/1wDs/9cA7f/XAO7/1wDv/9cA8P/XAPH/1wDy/9cA8//XAPf/4QD4/+EA+f/hAPr/4QD7/+EA/P/hAP3/4QD+/9cA///3AQL/9wED//cBBP/3AQX/9wEG//cBB//oAQj/6AEJ/+gBCv/hAQv/4QFX/9cBXwAUAZ0AFADAAAH/qAAC/6gAA/+oAAT/qAAF/6gABv+oAAf/qAAI/6gACf+oAAr/qAAL/6gADP+oAA3/2gAO/7QAD/+0ABD/tAAR/7QAEv+0ABP/2gAU/9oAFf/aABb/2gAX/9oAGP/aABn/2gAa/9oAG//aABz/2gAd/9oAHv/aAB//2gAg/9oAIf+0ACL/tAAj/7QAJP+0ACX/2gAn/9oAKf/aACr/2gAr/9oALP/aAC3/2gAu/9oAL//aADH/2gAy/9oAM//aADT/2gA1/9oANv/aADf/2gA4/9oAOf/aADr/2gA7/9oAPP/aAD3/2gA+/9oAP/+0AED/tABB/7QAQv+0AEP/tABE/7QARf+0AEb/tABH/7QASP+0AEn/2gBK/9oAS/+0AEz/2gBN/9oATv/aAE//2gBQ/+gAVv+iAFf/ogBY/6IAWf/WAFr/1gBb/9YAXP/WAF3/1gBe/9YAX//WAGD/1gBh/9YAYv/WAGP/qgBk/7UAaf+8AGr/nABr/5wAbP+cAG3/nABu/5wAb//MAHP/ogB0/6IAdf+iAHb/6QB3/+kAeP/pAHn/6QB6/+kAe//pAHz/6QB9/+kAfv/pAH//6QCA/+kAgf/pAIP/6QCE/+kAhf/pAIb/6QCH/+kAiP/pAIr/6QCL/+kAjP/pAI3/6QCO/+kAj//pAJD/6QCR/+kAkv/pAJP/6QCU/+kAlf/hAJb/6QCX/+kAmP/pAJn/6QC2/+kAt//pALj/6QC5/+kAuv/pALv/6QC8/+kAvf/pAL7/6QC//+kAwv/pAMf/6QDN/+EAzv/hAM//4QDQ//IA0f/yANL/8gDT//IA1P/yANX/8gDW//IA1//yANj/8gDZ//IA2v/LANv/4ADh/8sA4v/LAOP/ywDk/8sA5f/LAOr/6QDr/+kA7P/pAO3/6QDu/+kA7//pAPD/6QDx/+kA8v/pAPP/6QD+/+kA///hAQL/4QED/+EBBP/hAQX/4QEG/+EBB//yAQj/8gEJ//IBL//aAVf/6QFf/9oBnf/aAMgAAf/cAAL/3AAD/9wABP/cAAX/3AAG/9wAB//cAAj/3AAJ/9wACv/cAAv/3AAM/9wADf/yAA7/7wAP/+8AEP/vABH/7wAS/+8AE//yABT/8gAV//IAFv/yABf/8gAY//IAGf/yABr/8gAb//IAHP/yAB3/8gAe//IAH//yACD/8gAh/+8AIv/vACP/7wAk/+8AJf/yACf/8gAp//IAKv/yACv/8gAs//IALf/yAC7/8gAv//IAMP/uADH/8gAy//IAM//yADT/8gA1//IANv/yADf/8gA4//IAOf/yADr/8gA7//IAPP/yAD3/8gA+//IAP//vAED/7wBB/+8AQv/vAEP/7wBE/+8ARf/vAEb/7wBH/+8ASP/vAEn/8gBK//IAS//vAEz/8gBN//IATv/yAE//8gBQ/+EAVv/aAFf/2gBY/9oAWf/wAFr/8ABb//AAXP/wAF3/8ABe//AAX//wAGD/8ABh//AAYv/wAGP/3wBk/+oAaf/iAGr/0QBr/9EAbP/RAG3/0QBu/9EAb//tAHP/2gB0/9oAdf/aAHb/5gB3/+YAeP/mAHn/5gB6/+YAe//mAHz/5gB9/+YAfv/mAH//5gCA/+YAgf/mAIP/5gCE/+YAhf/mAIb/5gCH/+YAiP/mAIr/5gCL/+YAjP/mAI3/5gCO/+YAj//mAJD/5gCR/+YAkv/mAJP/5gCU/+YAlf/uAJb/5gCX/+YAmP/mAJn/5gC2/+YAt//mALj/5gC5/+YAuv/mALv/5gC8/+YAvf/mAL7/5gC//+YAwv/mAMf/5ADN/+4Azv/uAM//7gDQ//YA0f/2ANL/9gDT//YA1P/2ANX/9gDW//YA1//2ANj/9gDZ//YA2v/uANv/8gDg/+IA4f/uAOL/7gDj/+4A5P/uAOX/7gDm/+4A6v/mAOv/5gDs/+YA7f/mAO7/5gDv/+YA8P/mAPH/5gDy/+YA8//mAP7/5gD//+4BAv/uAQP/7gEE/+4BBf/uAQb/7gEH//YBCP/2AQn/9gFA/8sBTf/oAU//6AFU/+4BVf/uAVf/5gFf//IBnP/oAZ3/8gDKAAH/2gAC/9oAA//aAAT/2gAF/9oABv/aAAf/2gAI/9oACf/aAAr/2gAL/9oADP/aAA3/7gAO/8UAD//FABD/xQAR/8UAEv/FABP/7gAU/+4AFf/uABb/7gAX/+4AGP/uABn/7gAa/+4AG//uABz/7gAd/+4AHv/uAB//7gAg/+4AIf/FACL/xQAj/8UAJP/FACX/7gAn/+4AKf/uACr/7gAr/+4ALP/uAC3/7gAu/+4AL//uADD/6AAx/+4AMv/uADP/7gA0/+4ANf/uADb/7gA3/+4AOP/uADn/7gA6/+4AO//uADz/7gA9/+4APv/uAD//xQBA/8UAQf/FAEL/xQBD/8UARP/FAEX/xQBG/8UAR//FAEj/xQBJ/+4ASv/uAEv/xQBM/+4ATf/uAE7/7gBP/+4AUP/WAFb/wABX/8AAWP/AAFn/4ABa/+AAW//gAFz/4ABd/+AAXv/gAF//4ABg/+AAYf/gAGL/4ABj/8gAZP/aAGn/wABq/8kAa//JAGz/yQBt/8kAbv/JAG//2gBz/8AAdP/AAHX/wAB2/9YAd//WAHj/1gB5/9YAev/WAHv/1gB8/9YAff/WAH7/1gB//9YAgP/WAIH/1gCD/9YAhP/WAIX/1gCG/9YAh//WAIj/1gCK/9YAi//WAIz/1gCN/9YAjv/WAI//1gCQ/9YAkf/WAJL/1gCT/9YAlP/WAJX/1QCW/9YAl//WAJj/1gCZ/9YAtv/WALf/1gC4/9YAuf/WALr/1gC7/9YAvP/WAL3/1gC+/9YAv//WAML/1gDH/94Azf/VAM7/1QDP/9UA0P/QANH/0ADS/9AA0//QANT/0ADV/9AA1v/QANf/0ADY/9AA2f/QANr/rwDb/80A4P/cAOH/rwDi/68A4/+vAOT/rwDl/68A6v/WAOv/1gDs/9YA7f/WAO7/1gDv/9YA8P/WAPH/1gDy/9YA8//WAP7/1gD//9UBAv/VAQP/1QEE/9UBBf/VAQb/1QEH/9ABCP/QAQn/0AEv/+QBM//0ATT/9AE8/9wBQP/BAU3/6AFP/+gBV//WAV//7gFi/9wBnP/oAZ3/7gDqAAH/2gAC/9oAA//aAAT/2gAF/9oABv/aAAf/2gAI/9oACf/aAAr/2gAL/9oADP/aAA3/8gAO/94AD//eABD/3gAR/94AEv/eABP/8gAU//IAFf/yABb/8gAX//IAGP/yABn/8gAa//IAG//yABz/8gAd//IAHv/yAB//8gAg//IAIf/eACL/3gAj/94AJP/eACX/8gAn//IAKf/yACr/8gAr//IALP/yAC3/8gAu//IAL//yADD/2gAx//IAMv/yADP/8gA0//IANf/yADb/8gA3//IAOP/yADn/8gA6//IAO//yADz/8gA9//IAPv/yAD//3gBA/94AQf/eAEL/3gBD/94ARP/eAEX/3gBG/94AR//eAEj/3gBJ//IASv/yAEv/3gBM//IATf/yAE7/8gBP//IAUP/dAFb/1wBX/9cAWP/XAFn/7gBa/+4AW//uAFz/7gBd/+4AXv/uAF//7gBg/+4AYf/uAGL/7gBj/9wAZP/kAGn/0gBq/9YAa//WAGz/1gBt/9YAbv/WAG//7gBz/9cAdP/XAHX/1wB2/9sAd//bAHj/2wB5/9sAev/bAHv/2wB8/9sAff/bAH7/2wB//9sAgP/bAIH/2wCC/+4Ag//bAIT/2wCF/9sAhv/bAIf/2wCI/9sAiv/bAIv/2wCM/9sAjf/bAI7/2wCP/9sAkP/bAJH/2wCS/9sAk//bAJT/2wCV/8oAlv/bAJf/2wCY/9sAmf/bAJr/7gCo/+4Aqf/uAKr/7gCr/+4ArP/uAK3/7gCu/+4Ar//oALD/6ACx/+gAsv/oALP/6AC0/+gAtf/oALb/2wC3/9sAuP/bALn/2wC6/9sAu//bALz/2wC9/9sAvv/bAL//2wDA/+gAwf/oAML/2wDD/+gAxP/oAMX/6ADG/+gAx//oAM3/ygDO/8oAz//KAND/4ADR/+AA0v/gANP/4ADU/+AA1f/gANb/4ADX/+AA2P/gANn/4ADa/8YA2//MAOD/2gDh/8YA4v/GAOP/xgDk/8YA5f/GAOb/6ADq/9sA6//bAOz/2wDt/9sA7v/bAO//2wDw/9sA8f/bAPL/2wDz/9sA9P/mAPX/7gD2/+4A9//oAPj/6AD5/+gA+v/oAPv/6AD8/+gA/f/oAP7/2wD//8oBAv/KAQP/ygEE/8oBBf/KAQb/ygEH/+ABCP/gAQn/4AEK/+gBC//oAUD/zwFN/+gBT//oAVf/2wFY//gBX//yAWL/8gGc/+gBnf/yANoGwgbUBtoGngbUBtoGpAbUBtoGqgbUBtoGqgbUBtoGsAbUBtoGtgbUBtoGvAbUBtoGwgbUBtoGyAbUBtoGzgbUBtoG7Ab4AAAG4Ab4AAAG5gb4AAAG7Ab4AAAG8gb4AAAIWgAAAAAG/gAAAAAIPAAAAAAHIgcoBy4HBAcoBy4HCgcoBy4HCgcoBy4HEAcoBy4HEAcoBy4HFgcoBy4HHAcoBy4HIgcoBy4H3AfoAAAHNAfoAAAH3AfoAAAHxAfoAAAHagdwB3YHOgdAB0YHTAdwB3YHUgdwB3YHWAdwB3YHWAdwB3YHXgdwB3YHZAdwB3YHagdwB3YAAAd8AAAAAAd8AAAHiAeOAAAHggeOAAAHiAeOAAAHiAeOAAAIWghmAAAHoAesAAAHlAesAAAHmgesAAAHoAesAAAHpgesAAAAAAAAB7IH3AfoB+4HuAfoB+4HvgfoB+4HxAfoB+4HygfoB+4H0AfoB+4H1gfoB+4H3AfoB+4H4gfoB+4IAAgGAAAH9AgGAAAH+ggGAAAIAAgGAAAIGArcAAAIDArcAAAIEgrcAAAIGArcAAAIGArcAAAIJAgqAAAIHggqAAAIJAgqAAAIWghmCGwIMAhmCGwINghmCGwIPAhmCGwIQghmCGwISAhmCGwITghmCGwIVAhmCGwIWghmCGwIYAhmCGwIcgiQAAAIeAiQAAAIfgiQAAAIhAiQAAAIigiQAAAIlgi0AAAInAi0AAAIogi0AAAIqAi0AAAIrgi0AAAIugAAAAAIwAAAAAAIxgAAAAAIzAAAAAAJGgsACPYI0gsACPYJIAsACPYI2AsACPYI2AsACPYJLAsACPYI3gsACPYI5AsACPYJGgsACPYI6gsACPYI8AsACPYJCAr6AAAI/Ar6AAAJAgr6AAAJCAr6AAAJDgr6AAAKygrQCRQKrArQCRQKsgrQCRQKsgrQCRQKuArQCRQKuArQCRQKvgrQCRQKxArQCRQKygrQCRQJGgkyAAAJIAkyAAAJJgkyAAAJLAkyAAAAAAngCx4JVgngCx4JOAngCx4JPgngCx4JRAngCx4JRAngCx4JSgngCx4AAAngCx4JUAngCx4AAAngCx4JVgngCVwAAArcAAAAAArcAAAJaAngAAAJYgngAAAJaAngAAAJaAngAAAJbgl0AAAJjAmSAAAJegmSAAAJgAmSAAAJjAmSAAAJhgmSAAAJjAmSAAAJmAsACcgJngsACcgJpAsACcgJqgsACcgJsAsACcgJtgsACcgJvAsACcgJwgsACcgJ2gngAAAJzgngAAAJ1AngAAAJ2gngAAAJ8gn4AAAJ5gn4AAAJ7An4AAAJ8gn4AAAJ8gn4AAAJ/goEAAAJ/goEAAAJ/goEAAAKNAo6CkAKCgo6CkAKEAo6CkAKFgo6CkAKHAo6CkAKIgo6CkAKKAo6CkAKLgo6CkAKNAo6CkAKNAo6CkAKRgpkAAAKTApkAAAKUgpkAAAKWApkAAAKXgpkAAAKagqIAAAKcAqIAAAKdgqIAAAKfAqIAAAKggqIAAAKjgqmAAAKlAqmAAAKmgqmAAAKoAqmAAAKygrQCtYKrArQCtYKsgrQCtYKsgrQCtYKuArQCtYKuArQCtYKvgrQCtYKxArQCtYKygrQCtYAAArcAAAAAArcAAAK9Ar6AAAK4gr6AAAK6Ar6AAAK9Ar6AAAK7gr6AAAK9Ar6AAAAAAsAAAAAAAsAAAAAAAsAAAALBgsMAAALEgsYAAAAAgYGBgwAAAYSBhgAAAACBhAGFgAABhwGIgAAAAIGGgYgAAAGJgYsAAAAAgDOBiQAAAYqBjAAAAACBigGLgAABjQGOgAAAAIGMgY4AAAGPgZEAAAAAQD4As8AAQCtAs8AAQC0AwUAAQCiAvcAAQD3ApgAAQDnAwEAAQDnAucAAQCsAxUAAQD6AsUAAQDoAroAAQCHAzAABgX6BgAGBgYMBhIGGAYeBiQGKgYwBjYGPAZCBkgGTgZCBkgGTgAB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",Jf=!1;async function yM(){if(!(Jf||typeof FontFace!="function"||!document.fonts))try{let s=atob(MM),t=new Uint8Array(s.length);for(let n=0;n<s.length;n++)t[n]=s.charCodeAt(n);let e=new FontFace("SuperCordOutfit",t.buffer,{weight:"600 700",style:"normal"});await e.load(),document.fonts.add(e),Jf=!0}catch{}}window.__SUPERCORD_WELCOME_ENGINE__={createAquaticStage:Wf,ensureOutfitFont:yM,gsap:BA};})();
