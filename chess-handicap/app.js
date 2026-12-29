(()=>{var od=Object.create;var st=Object.defineProperty;var Bd=Object.getOwnPropertyDescriptor;var bd=Object.getOwnPropertyNames;var gd=Object.getPrototypeOf,sd=Object.prototype.hasOwnProperty;var Me=(e,p)=>()=>{try{return p||e((p={exports:{}}).exports,p),p.exports}catch(n){throw p=0,n}};var kd=(e,p,n,P)=>{if(p&&typeof p=="object"||typeof p=="function")for(let r of bd(p))!sd.call(e,r)&&r!==n&&st(e,r,{get:()=>p[r],enumerable:!(P=Bd(p,r))||P.enumerable});return e};var np=(e,p,n)=>(n=e!=null?od(gd(e)):{},kd(p||!e||!e.__esModule?st(n,"default",{value:e,enumerable:!0}):n,e));var xt=Me(v=>{"use strict";var Qn=Symbol.for("react.element"),ud=Symbol.for("react.portal"),fd=Symbol.for("react.fragment"),Rd=Symbol.for("react.strict_mode"),wd=Symbol.for("react.profiler"),hd=Symbol.for("react.provider"),Qd=Symbol.for("react.context"),Kd=Symbol.for("react.forward_ref"),qd=Symbol.for("react.suspense"),md=Symbol.for("react.memo"),yd=Symbol.for("react.lazy"),kt=Symbol.iterator;function xd(e){return e===null||typeof e!="object"?null:(e=kt&&e[kt]||e["@@iterator"],typeof e=="function"?e:null)}var Rt={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},wt=Object.assign,ht={};function Gp(e,p,n){this.props=e,this.context=p,this.refs=ht,this.updater=n||Rt}Gp.prototype.isReactComponent={};Gp.prototype.setState=function(e,p){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,p,"setState")};Gp.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Qt(){}Qt.prototype=Gp.prototype;function Hr(e,p,n){this.props=e,this.context=p,this.refs=ht,this.updater=n||Rt}var $r=Hr.prototype=new Qt;$r.constructor=Hr;wt($r,Gp.prototype);$r.isPureReactComponent=!0;var ut=Array.isArray,Kt=Object.prototype.hasOwnProperty,Yr={current:null},qt={key:!0,ref:!0,__self:!0,__source:!0};function mt(e,p,n){var P,r={},a=null,t=null;if(p!=null)for(P in p.ref!==void 0&&(t=p.ref),p.key!==void 0&&(a=""+p.key),p)Kt.call(p,P)&&!qt.hasOwnProperty(P)&&(r[P]=p[P]);var i=arguments.length-2;if(i===1)r.children=n;else if(1<i){for(var d=Array(i),c=0;c<i;c++)d[c]=arguments[c+2];r.children=d}if(e&&e.defaultProps)for(P in i=e.defaultProps,i)r[P]===void 0&&(r[P]=i[P]);return{$$typeof:Qn,type:e,key:a,ref:t,props:r,_owner:Yr.current}}function vd(e,p){return{$$typeof:Qn,type:e.type,key:p,ref:e.ref,props:e.props,_owner:e._owner}}function Xr(e){return typeof e=="object"&&e!==null&&e.$$typeof===Qn}function Od(e){var p={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return p[n]})}var ft=/\/+/g;function Vr(e,p){return typeof e=="object"&&e!==null&&e.key!=null?Od(""+e.key):p.toString(36)}function RP(e,p,n,P,r){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var t=!1;if(e===null)t=!0;else switch(a){case"string":case"number":t=!0;break;case"object":switch(e.$$typeof){case Qn:case ud:t=!0}}if(t)return t=e,r=r(t),e=P===""?"."+Vr(t,0):P,ut(r)?(n="",e!=null&&(n=e.replace(ft,"$&/")+"/"),RP(r,p,n,"",function(c){return c})):r!=null&&(Xr(r)&&(r=vd(r,n+(!r.key||t&&t.key===r.key?"":(""+r.key).replace(ft,"$&/")+"/")+e)),p.push(r)),1;if(t=0,P=P===""?".":P+":",ut(e))for(var i=0;i<e.length;i++){a=e[i];var d=P+Vr(a,i);t+=RP(a,p,n,d,r)}else if(d=xd(e),typeof d=="function")for(e=d.call(e),i=0;!(a=e.next()).done;)a=a.value,d=P+Vr(a,i++),t+=RP(a,p,n,d,r);else if(a==="object")throw p=String(e),Error("Objects are not valid as a React child (found: "+(p==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":p)+"). If you meant to render a collection of children, use an array instead.");return t}function fP(e,p,n){if(e==null)return e;var P=[],r=0;return RP(e,P,"","",function(a){return p.call(n,a,r++)}),P}function Sd(e){if(e._status===-1){var p=e._result;p=p(),p.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=p)}if(e._status===1)return e._result.default;throw e._result}var re={current:null},wP={transition:null},Id={ReactCurrentDispatcher:re,ReactCurrentBatchConfig:wP,ReactCurrentOwner:Yr};function yt(){throw Error("act(...) is not supported in production builds of React.")}v.Children={map:fP,forEach:function(e,p,n){fP(e,function(){p.apply(this,arguments)},n)},count:function(e){var p=0;return fP(e,function(){p++}),p},toArray:function(e){return fP(e,function(p){return p})||[]},only:function(e){if(!Xr(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};v.Component=Gp;v.Fragment=fd;v.Profiler=wd;v.PureComponent=Hr;v.StrictMode=Rd;v.Suspense=qd;v.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Id;v.act=yt;v.cloneElement=function(e,p,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var P=wt({},e.props),r=e.key,a=e.ref,t=e._owner;if(p!=null){if(p.ref!==void 0&&(a=p.ref,t=Yr.current),p.key!==void 0&&(r=""+p.key),e.type&&e.type.defaultProps)var i=e.type.defaultProps;for(d in p)Kt.call(p,d)&&!qt.hasOwnProperty(d)&&(P[d]=p[d]===void 0&&i!==void 0?i[d]:p[d])}var d=arguments.length-2;if(d===1)P.children=n;else if(1<d){i=Array(d);for(var c=0;c<d;c++)i[c]=arguments[c+2];P.children=i}return{$$typeof:Qn,type:e.type,key:r,ref:a,props:P,_owner:t}};v.createContext=function(e){return e={$$typeof:Qd,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:hd,_context:e},e.Consumer=e};v.createElement=mt;v.createFactory=function(e){var p=mt.bind(null,e);return p.type=e,p};v.createRef=function(){return{current:null}};v.forwardRef=function(e){return{$$typeof:Kd,render:e}};v.isValidElement=Xr;v.lazy=function(e){return{$$typeof:yd,_payload:{_status:-1,_result:e},_init:Sd}};v.memo=function(e,p){return{$$typeof:md,type:e,compare:p===void 0?null:p}};v.startTransition=function(e){var p=wP.transition;wP.transition={};try{e()}finally{wP.transition=p}};v.unstable_act=yt;v.useCallback=function(e,p){return re.current.useCallback(e,p)};v.useContext=function(e){return re.current.useContext(e)};v.useDebugValue=function(){};v.useDeferredValue=function(e){return re.current.useDeferredValue(e)};v.useEffect=function(e,p){return re.current.useEffect(e,p)};v.useId=function(){return re.current.useId()};v.useImperativeHandle=function(e,p,n){return re.current.useImperativeHandle(e,p,n)};v.useInsertionEffect=function(e,p){return re.current.useInsertionEffect(e,p)};v.useLayoutEffect=function(e,p){return re.current.useLayoutEffect(e,p)};v.useMemo=function(e,p){return re.current.useMemo(e,p)};v.useReducer=function(e,p,n){return re.current.useReducer(e,p,n)};v.useRef=function(e){return re.current.useRef(e)};v.useState=function(e){return re.current.useState(e)};v.useSyncExternalStore=function(e,p,n){return re.current.useSyncExternalStore(e,p,n)};v.useTransition=function(){return re.current.useTransition()};v.version="18.3.1"});var hP=Me((dc,vt)=>{"use strict";vt.exports=xt()});var Tt=Me(W=>{"use strict";function p1(e,p){var n=e.length;e.push(p);e:for(;0<n;){var P=n-1>>>1,r=e[P];if(0<QP(r,p))e[P]=p,e[n]=r,n=P;else break e}}function xe(e){return e.length===0?null:e[0]}function qP(e){if(e.length===0)return null;var p=e[0],n=e.pop();if(n!==p){e[0]=n;e:for(var P=0,r=e.length,a=r>>>1;P<a;){var t=2*(P+1)-1,i=e[t],d=t+1,c=e[d];if(0>QP(i,n))d<r&&0>QP(c,i)?(e[P]=c,e[d]=n,P=d):(e[P]=i,e[t]=n,P=t);else if(d<r&&0>QP(c,n))e[P]=c,e[d]=n,P=d;else break e}}return p}function QP(e,p){var n=e.sortIndex-p.sortIndex;return n!==0?n:e.id-p.id}typeof performance=="object"&&typeof performance.now=="function"?(Ot=performance,W.unstable_now=function(){return Ot.now()}):(Zr=Date,St=Zr.now(),W.unstable_now=function(){return Zr.now()-St});var Ot,Zr,St,Fe=[],Pp=[],Ed=1,we=null,J=3,mP=!1,qp=!1,qn=!1,Ct=typeof setTimeout=="function"?setTimeout:null,Wt=typeof clearTimeout=="function"?clearTimeout:null,It=typeof setImmediate!="undefined"?setImmediate:null;typeof navigator!="undefined"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function n1(e){for(var p=xe(Pp);p!==null;){if(p.callback===null)qP(Pp);else if(p.startTime<=e)qP(Pp),p.sortIndex=p.expirationTime,p1(Fe,p);else break;p=xe(Pp)}}function P1(e){if(qn=!1,n1(e),!qp)if(xe(Fe)!==null)qp=!0,a1(r1);else{var p=xe(Pp);p!==null&&t1(P1,p.startTime-e)}}function r1(e,p){qp=!1,qn&&(qn=!1,Wt(mn),mn=-1),mP=!0;var n=J;try{for(n1(p),we=xe(Fe);we!==null&&(!(we.expirationTime>p)||e&&!zt());){var P=we.callback;if(typeof P=="function"){we.callback=null,J=we.priorityLevel;var r=P(we.expirationTime<=p);p=W.unstable_now(),typeof r=="function"?we.callback=r:we===xe(Fe)&&qP(Fe),n1(p)}else qP(Fe);we=xe(Fe)}if(we!==null)var a=!0;else{var t=xe(Pp);t!==null&&t1(P1,t.startTime-p),a=!1}return a}finally{we=null,J=n,mP=!1}}var yP=!1,KP=null,mn=-1,Ft=5,_t=-1;function zt(){return!(W.unstable_now()-_t<Ft)}function Jr(){if(KP!==null){var e=W.unstable_now();_t=e;var p=!0;try{p=KP(!0,e)}finally{p?Kn():(yP=!1,KP=null)}}else yP=!1}var Kn;typeof It=="function"?Kn=function(){It(Jr)}:typeof MessageChannel!="undefined"?(e1=new MessageChannel,Et=e1.port2,e1.port1.onmessage=Jr,Kn=function(){Et.postMessage(null)}):Kn=function(){Ct(Jr,0)};var e1,Et;function a1(e){KP=e,yP||(yP=!0,Kn())}function t1(e,p){mn=Ct(function(){e(W.unstable_now())},p)}W.unstable_IdlePriority=5;W.unstable_ImmediatePriority=1;W.unstable_LowPriority=4;W.unstable_NormalPriority=3;W.unstable_Profiling=null;W.unstable_UserBlockingPriority=2;W.unstable_cancelCallback=function(e){e.callback=null};W.unstable_continueExecution=function(){qp||mP||(qp=!0,a1(r1))};W.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Ft=0<e?Math.floor(1e3/e):5};W.unstable_getCurrentPriorityLevel=function(){return J};W.unstable_getFirstCallbackNode=function(){return xe(Fe)};W.unstable_next=function(e){switch(J){case 1:case 2:case 3:var p=3;break;default:p=J}var n=J;J=p;try{return e()}finally{J=n}};W.unstable_pauseExecution=function(){};W.unstable_requestPaint=function(){};W.unstable_runWithPriority=function(e,p){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=J;J=e;try{return p()}finally{J=n}};W.unstable_scheduleCallback=function(e,p,n){var P=W.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?P+n:P):n=P,e){case 1:var r=-1;break;case 2:r=250;break;case 5:r=1073741823;break;case 4:r=1e4;break;default:r=5e3}return r=n+r,e={id:Ed++,callback:p,priorityLevel:e,startTime:n,expirationTime:r,sortIndex:-1},n>P?(e.sortIndex=n,p1(Pp,e),xe(Fe)===null&&e===xe(Pp)&&(qn?(Wt(mn),mn=-1):qn=!0,t1(P1,n-P))):(e.sortIndex=r,p1(Fe,e),qp||mP||(qp=!0,a1(r1))),e};W.unstable_shouldYield=zt;W.unstable_wrapCallback=function(e){var p=J;return function(){var n=J;J=p;try{return e.apply(this,arguments)}finally{J=n}}}});var Dt=Me((cc,Lt)=>{"use strict";Lt.exports=Tt()});var j3=Me(Re=>{"use strict";var Cd=hP(),ue=Dt();function s(e){for(var p="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)p+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Hi=new Set,Hn={};function zp(e,p){ln(e,p),ln(e+"Capture",p)}function ln(e,p){for(Hn[e]=p,e=0;e<p.length;e++)Hi.add(p[e])}var He=!(typeof window=="undefined"||typeof window.document=="undefined"||typeof window.document.createElement=="undefined"),v1=Object.prototype.hasOwnProperty,Wd=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Mt={},Gt={};function Fd(e){return v1.call(Gt,e)?!0:v1.call(Mt,e)?!1:Wd.test(e)?Gt[e]=!0:(Mt[e]=!0,!1)}function _d(e,p,n,P){if(n!==null&&n.type===0)return!1;switch(typeof p){case"function":case"symbol":return!0;case"boolean":return P?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function zd(e,p,n,P){if(p===null||typeof p=="undefined"||_d(e,p,n,P))return!0;if(P)return!1;if(n!==null)switch(n.type){case 3:return!p;case 4:return p===!1;case 5:return isNaN(p);case 6:return isNaN(p)||1>p}return!1}function ie(e,p,n,P,r,a,t){this.acceptsBooleans=p===2||p===3||p===4,this.attributeName=P,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=e,this.type=p,this.sanitizeURL=a,this.removeEmptyString=t}var Z={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){Z[e]=new ie(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var p=e[0];Z[p]=new ie(p,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){Z[e]=new ie(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){Z[e]=new ie(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){Z[e]=new ie(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){Z[e]=new ie(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){Z[e]=new ie(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){Z[e]=new ie(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){Z[e]=new ie(e,5,!1,e.toLowerCase(),null,!1,!1)});var wa=/[\-:]([a-z])/g;function ha(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var p=e.replace(wa,ha);Z[p]=new ie(p,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var p=e.replace(wa,ha);Z[p]=new ie(p,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var p=e.replace(wa,ha);Z[p]=new ie(p,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){Z[e]=new ie(e,1,!1,e.toLowerCase(),null,!1,!1)});Z.xlinkHref=new ie("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){Z[e]=new ie(e,1,!1,e.toLowerCase(),null,!0,!0)});function Qa(e,p,n,P){var r=Z.hasOwnProperty(p)?Z[p]:null;(r!==null?r.type!==0:P||!(2<p.length)||p[0]!=="o"&&p[0]!=="O"||p[1]!=="n"&&p[1]!=="N")&&(zd(p,n,r,P)&&(n=null),P||r===null?Fd(p)&&(n===null?e.removeAttribute(p):e.setAttribute(p,""+n)):r.mustUseProperty?e[r.propertyName]=n===null?r.type===3?!1:"":n:(p=r.attributeName,P=r.attributeNamespace,n===null?e.removeAttribute(p):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,P?e.setAttributeNS(P,p,n):e.setAttribute(p,n))))}var Ze=Cd.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,xP=Symbol.for("react.element"),Up=Symbol.for("react.portal"),Vp=Symbol.for("react.fragment"),Ka=Symbol.for("react.strict_mode"),O1=Symbol.for("react.profiler"),$i=Symbol.for("react.provider"),Yi=Symbol.for("react.context"),qa=Symbol.for("react.forward_ref"),S1=Symbol.for("react.suspense"),I1=Symbol.for("react.suspense_list"),ma=Symbol.for("react.memo"),ap=Symbol.for("react.lazy"),Xi=Symbol.for("react.offscreen"),At=Symbol.iterator;function yn(e){return e===null||typeof e!="object"?null:(e=At&&e[At]||e["@@iterator"],typeof e=="function"?e:null)}var M=Object.assign,i1;function Wn(e){if(i1===void 0)try{throw Error()}catch(n){var p=n.stack.trim().match(/\n( *(at )?)/);i1=p&&p[1]||""}return`
`+i1+e}var d1=!1;function N1(e,p){if(!e||d1)return"";d1=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(p)if(p=function(){throw Error()},Object.defineProperty(p.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(p,[])}catch(c){var P=c}Reflect.construct(e,[],p)}else{try{p.call()}catch(c){P=c}e.call(p.prototype)}else{try{throw Error()}catch(c){P=c}e()}}catch(c){if(c&&P&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),a=P.stack.split(`
`),t=r.length-1,i=a.length-1;1<=t&&0<=i&&r[t]!==a[i];)i--;for(;1<=t&&0<=i;t--,i--)if(r[t]!==a[i]){if(t!==1||i!==1)do if(t--,i--,0>i||r[t]!==a[i]){var d=`
`+r[t].replace(" at new "," at ");return e.displayName&&d.includes("<anonymous>")&&(d=d.replace("<anonymous>",e.displayName)),d}while(1<=t&&0<=i);break}}}finally{d1=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?Wn(e):""}function Td(e){switch(e.tag){case 5:return Wn(e.type);case 16:return Wn("Lazy");case 13:return Wn("Suspense");case 19:return Wn("SuspenseList");case 0:case 2:case 15:return e=N1(e.type,!1),e;case 11:return e=N1(e.type.render,!1),e;case 1:return e=N1(e.type,!0),e;default:return""}}function E1(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Vp:return"Fragment";case Up:return"Portal";case O1:return"Profiler";case Ka:return"StrictMode";case S1:return"Suspense";case I1:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case Yi:return(e.displayName||"Context")+".Consumer";case $i:return(e._context.displayName||"Context")+".Provider";case qa:var p=e.render;return e=e.displayName,e||(e=p.displayName||p.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ma:return p=e.displayName||null,p!==null?p:E1(e.type)||"Memo";case ap:p=e._payload,e=e._init;try{return E1(e(p))}catch{}}return null}function Ld(e){var p=e.type;switch(e.tag){case 24:return"Cache";case 9:return(p.displayName||"Context")+".Consumer";case 10:return(p._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=p.render,e=e.displayName||e.name||"",p.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return p;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return E1(p);case 8:return p===Ka?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof p=="function")return p.displayName||p.name||null;if(typeof p=="string")return p}return null}function fp(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Zi(e){var p=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(p==="checkbox"||p==="radio")}function Dd(e){var p=Zi(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,p),P=""+e[p];if(!e.hasOwnProperty(p)&&typeof n!="undefined"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,a=n.set;return Object.defineProperty(e,p,{configurable:!0,get:function(){return r.call(this)},set:function(t){P=""+t,a.call(this,t)}}),Object.defineProperty(e,p,{enumerable:n.enumerable}),{getValue:function(){return P},setValue:function(t){P=""+t},stopTracking:function(){e._valueTracker=null,delete e[p]}}}}function vP(e){e._valueTracker||(e._valueTracker=Dd(e))}function Ji(e){if(!e)return!1;var p=e._valueTracker;if(!p)return!0;var n=p.getValue(),P="";return e&&(P=Zi(e)?e.checked?"true":"false":e.value),e=P,e!==n?(p.setValue(e),!0):!1}function Pr(e){if(e=e||(typeof document!="undefined"?document:void 0),typeof e=="undefined")return null;try{return e.activeElement||e.body}catch{return e.body}}function C1(e,p){var n=p.checked;return M({},p,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n!=null?n:e._wrapperState.initialChecked})}function jt(e,p){var n=p.defaultValue==null?"":p.defaultValue,P=p.checked!=null?p.checked:p.defaultChecked;n=fp(p.value!=null?p.value:n),e._wrapperState={initialChecked:P,initialValue:n,controlled:p.type==="checkbox"||p.type==="radio"?p.checked!=null:p.value!=null}}function e2(e,p){p=p.checked,p!=null&&Qa(e,"checked",p,!1)}function W1(e,p){e2(e,p);var n=fp(p.value),P=p.type;if(n!=null)P==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(P==="submit"||P==="reset"){e.removeAttribute("value");return}p.hasOwnProperty("value")?F1(e,p.type,n):p.hasOwnProperty("defaultValue")&&F1(e,p.type,fp(p.defaultValue)),p.checked==null&&p.defaultChecked!=null&&(e.defaultChecked=!!p.defaultChecked)}function Ut(e,p,n){if(p.hasOwnProperty("value")||p.hasOwnProperty("defaultValue")){var P=p.type;if(!(P!=="submit"&&P!=="reset"||p.value!==void 0&&p.value!==null))return;p=""+e._wrapperState.initialValue,n||p===e.value||(e.value=p),e.defaultValue=p}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function F1(e,p,n){(p!=="number"||Pr(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var Fn=Array.isArray;function rn(e,p,n,P){if(e=e.options,p){p={};for(var r=0;r<n.length;r++)p["$"+n[r]]=!0;for(n=0;n<e.length;n++)r=p.hasOwnProperty("$"+e[n].value),e[n].selected!==r&&(e[n].selected=r),r&&P&&(e[n].defaultSelected=!0)}else{for(n=""+fp(n),p=null,r=0;r<e.length;r++){if(e[r].value===n){e[r].selected=!0,P&&(e[r].defaultSelected=!0);return}p!==null||e[r].disabled||(p=e[r])}p!==null&&(p.selected=!0)}}function _1(e,p){if(p.dangerouslySetInnerHTML!=null)throw Error(s(91));return M({},p,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Vt(e,p){var n=p.value;if(n==null){if(n=p.children,p=p.defaultValue,n!=null){if(p!=null)throw Error(s(92));if(Fn(n)){if(1<n.length)throw Error(s(93));n=n[0]}p=n}p==null&&(p=""),n=p}e._wrapperState={initialValue:fp(n)}}function p2(e,p){var n=fp(p.value),P=fp(p.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),p.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),P!=null&&(e.defaultValue=""+P)}function Ht(e){var p=e.textContent;p===e._wrapperState.initialValue&&p!==""&&p!==null&&(e.value=p)}function n2(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function z1(e,p){return e==null||e==="http://www.w3.org/1999/xhtml"?n2(p):e==="http://www.w3.org/2000/svg"&&p==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var OP,P2=(function(e){return typeof MSApp!="undefined"&&MSApp.execUnsafeLocalFunction?function(p,n,P,r){MSApp.execUnsafeLocalFunction(function(){return e(p,n,P,r)})}:e})(function(e,p){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=p;else{for(OP=OP||document.createElement("div"),OP.innerHTML="<svg>"+p.valueOf().toString()+"</svg>",p=OP.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;p.firstChild;)e.appendChild(p.firstChild)}});function $n(e,p){if(p){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=p;return}}e.textContent=p}var Tn={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Md=["Webkit","ms","Moz","O"];Object.keys(Tn).forEach(function(e){Md.forEach(function(p){p=p+e.charAt(0).toUpperCase()+e.substring(1),Tn[p]=Tn[e]})});function r2(e,p,n){return p==null||typeof p=="boolean"||p===""?"":n||typeof p!="number"||p===0||Tn.hasOwnProperty(e)&&Tn[e]?(""+p).trim():p+"px"}function a2(e,p){e=e.style;for(var n in p)if(p.hasOwnProperty(n)){var P=n.indexOf("--")===0,r=r2(n,p[n],P);n==="float"&&(n="cssFloat"),P?e.setProperty(n,r):e[n]=r}}var Gd=M({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function T1(e,p){if(p){if(Gd[e]&&(p.children!=null||p.dangerouslySetInnerHTML!=null))throw Error(s(137,e));if(p.dangerouslySetInnerHTML!=null){if(p.children!=null)throw Error(s(60));if(typeof p.dangerouslySetInnerHTML!="object"||!("__html"in p.dangerouslySetInnerHTML))throw Error(s(61))}if(p.style!=null&&typeof p.style!="object")throw Error(s(62))}}function L1(e,p){if(e.indexOf("-")===-1)return typeof p.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var D1=null;function ya(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var M1=null,an=null,tn=null;function $t(e){if(e=BP(e)){if(typeof M1!="function")throw Error(s(280));var p=e.stateNode;p&&(p=Sr(p),M1(e.stateNode,e.type,p))}}function t2(e){an?tn?tn.push(e):tn=[e]:an=e}function i2(){if(an){var e=an,p=tn;if(tn=an=null,$t(e),p)for(e=0;e<p.length;e++)$t(p[e])}}function d2(e,p){return e(p)}function N2(){}var c1=!1;function c2(e,p,n){if(c1)return e(p,n);c1=!0;try{return d2(e,p,n)}finally{c1=!1,(an!==null||tn!==null)&&(N2(),i2())}}function Yn(e,p){var n=e.stateNode;if(n===null)return null;var P=Sr(n);if(P===null)return null;n=P[p];e:switch(p){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(P=!P.disabled)||(e=e.type,P=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!P;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(s(231,p,typeof n));return n}var G1=!1;if(He)try{Ap={},Object.defineProperty(Ap,"passive",{get:function(){G1=!0}}),window.addEventListener("test",Ap,Ap),window.removeEventListener("test",Ap,Ap)}catch{G1=!1}var Ap;function Ad(e,p,n,P,r,a,t,i,d){var c=Array.prototype.slice.call(arguments,3);try{p.apply(n,c)}catch(B){this.onError(B)}}var Ln=!1,rr=null,ar=!1,A1=null,jd={onError:function(e){Ln=!0,rr=e}};function Ud(e,p,n,P,r,a,t,i,d){Ln=!1,rr=null,Ad.apply(jd,arguments)}function Vd(e,p,n,P,r,a,t,i,d){if(Ud.apply(this,arguments),Ln){if(Ln){var c=rr;Ln=!1,rr=null}else throw Error(s(198));ar||(ar=!0,A1=c)}}function Tp(e){var p=e,n=e;if(e.alternate)for(;p.return;)p=p.return;else{e=p;do p=e,(p.flags&4098)!==0&&(n=p.return),e=p.return;while(e)}return p.tag===3?n:null}function l2(e){if(e.tag===13){var p=e.memoizedState;if(p===null&&(e=e.alternate,e!==null&&(p=e.memoizedState)),p!==null)return p.dehydrated}return null}function Yt(e){if(Tp(e)!==e)throw Error(s(188))}function Hd(e){var p=e.alternate;if(!p){if(p=Tp(e),p===null)throw Error(s(188));return p!==e?null:e}for(var n=e,P=p;;){var r=n.return;if(r===null)break;var a=r.alternate;if(a===null){if(P=r.return,P!==null){n=P;continue}break}if(r.child===a.child){for(a=r.child;a;){if(a===n)return Yt(r),e;if(a===P)return Yt(r),p;a=a.sibling}throw Error(s(188))}if(n.return!==P.return)n=r,P=a;else{for(var t=!1,i=r.child;i;){if(i===n){t=!0,n=r,P=a;break}if(i===P){t=!0,P=r,n=a;break}i=i.sibling}if(!t){for(i=a.child;i;){if(i===n){t=!0,n=a,P=r;break}if(i===P){t=!0,P=a,n=r;break}i=i.sibling}if(!t)throw Error(s(189))}}if(n.alternate!==P)throw Error(s(190))}if(n.tag!==3)throw Error(s(188));return n.stateNode.current===n?e:p}function o2(e){return e=Hd(e),e!==null?B2(e):null}function B2(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var p=B2(e);if(p!==null)return p;e=e.sibling}return null}var b2=ue.unstable_scheduleCallback,Xt=ue.unstable_cancelCallback,$d=ue.unstable_shouldYield,Yd=ue.unstable_requestPaint,A=ue.unstable_now,Xd=ue.unstable_getCurrentPriorityLevel,xa=ue.unstable_ImmediatePriority,g2=ue.unstable_UserBlockingPriority,tr=ue.unstable_NormalPriority,Zd=ue.unstable_LowPriority,s2=ue.unstable_IdlePriority,yr=null,Le=null;function Jd(e){if(Le&&typeof Le.onCommitFiberRoot=="function")try{Le.onCommitFiberRoot(yr,e,void 0,(e.current.flags&128)===128)}catch{}}var Ee=Math.clz32?Math.clz32:nN,eN=Math.log,pN=Math.LN2;function nN(e){return e>>>=0,e===0?32:31-(eN(e)/pN|0)|0}var SP=64,IP=4194304;function _n(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function ir(e,p){var n=e.pendingLanes;if(n===0)return 0;var P=0,r=e.suspendedLanes,a=e.pingedLanes,t=n&268435455;if(t!==0){var i=t&~r;i!==0?P=_n(i):(a&=t,a!==0&&(P=_n(a)))}else t=n&~r,t!==0?P=_n(t):a!==0&&(P=_n(a));if(P===0)return 0;if(p!==0&&p!==P&&(p&r)===0&&(r=P&-P,a=p&-p,r>=a||r===16&&(a&4194240)!==0))return p;if((P&4)!==0&&(P|=n&16),p=e.entangledLanes,p!==0)for(e=e.entanglements,p&=P;0<p;)n=31-Ee(p),r=1<<n,P|=e[n],p&=~r;return P}function PN(e,p){switch(e){case 1:case 2:case 4:return p+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return p+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function rN(e,p){for(var n=e.suspendedLanes,P=e.pingedLanes,r=e.expirationTimes,a=e.pendingLanes;0<a;){var t=31-Ee(a),i=1<<t,d=r[t];d===-1?((i&n)===0||(i&P)!==0)&&(r[t]=PN(i,p)):d<=p&&(e.expiredLanes|=i),a&=~i}}function j1(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function k2(){var e=SP;return SP<<=1,(SP&4194240)===0&&(SP=64),e}function l1(e){for(var p=[],n=0;31>n;n++)p.push(e);return p}function lP(e,p,n){e.pendingLanes|=p,p!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,p=31-Ee(p),e[p]=n}function aN(e,p){var n=e.pendingLanes&~p;e.pendingLanes=p,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=p,e.mutableReadLanes&=p,e.entangledLanes&=p,p=e.entanglements;var P=e.eventTimes;for(e=e.expirationTimes;0<n;){var r=31-Ee(n),a=1<<r;p[r]=0,P[r]=-1,e[r]=-1,n&=~a}}function va(e,p){var n=e.entangledLanes|=p;for(e=e.entanglements;n;){var P=31-Ee(n),r=1<<P;r&p|e[P]&p&&(e[P]|=p),n&=~r}}var C=0;function u2(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var f2,Oa,R2,w2,h2,U1=!1,EP=[],lp=null,op=null,Bp=null,Xn=new Map,Zn=new Map,ip=[],tN="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Zt(e,p){switch(e){case"focusin":case"focusout":lp=null;break;case"dragenter":case"dragleave":op=null;break;case"mouseover":case"mouseout":Bp=null;break;case"pointerover":case"pointerout":Xn.delete(p.pointerId);break;case"gotpointercapture":case"lostpointercapture":Zn.delete(p.pointerId)}}function xn(e,p,n,P,r,a){return e===null||e.nativeEvent!==a?(e={blockedOn:p,domEventName:n,eventSystemFlags:P,nativeEvent:a,targetContainers:[r]},p!==null&&(p=BP(p),p!==null&&Oa(p)),e):(e.eventSystemFlags|=P,p=e.targetContainers,r!==null&&p.indexOf(r)===-1&&p.push(r),e)}function iN(e,p,n,P,r){switch(p){case"focusin":return lp=xn(lp,e,p,n,P,r),!0;case"dragenter":return op=xn(op,e,p,n,P,r),!0;case"mouseover":return Bp=xn(Bp,e,p,n,P,r),!0;case"pointerover":var a=r.pointerId;return Xn.set(a,xn(Xn.get(a)||null,e,p,n,P,r)),!0;case"gotpointercapture":return a=r.pointerId,Zn.set(a,xn(Zn.get(a)||null,e,p,n,P,r)),!0}return!1}function Q2(e){var p=xp(e.target);if(p!==null){var n=Tp(p);if(n!==null){if(p=n.tag,p===13){if(p=l2(n),p!==null){e.blockedOn=p,h2(e.priority,function(){R2(n)});return}}else if(p===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function VP(e){if(e.blockedOn!==null)return!1;for(var p=e.targetContainers;0<p.length;){var n=V1(e.domEventName,e.eventSystemFlags,p[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var P=new n.constructor(n.type,n);D1=P,n.target.dispatchEvent(P),D1=null}else return p=BP(n),p!==null&&Oa(p),e.blockedOn=n,!1;p.shift()}return!0}function Jt(e,p,n){VP(e)&&n.delete(p)}function dN(){U1=!1,lp!==null&&VP(lp)&&(lp=null),op!==null&&VP(op)&&(op=null),Bp!==null&&VP(Bp)&&(Bp=null),Xn.forEach(Jt),Zn.forEach(Jt)}function vn(e,p){e.blockedOn===p&&(e.blockedOn=null,U1||(U1=!0,ue.unstable_scheduleCallback(ue.unstable_NormalPriority,dN)))}function Jn(e){function p(r){return vn(r,e)}if(0<EP.length){vn(EP[0],e);for(var n=1;n<EP.length;n++){var P=EP[n];P.blockedOn===e&&(P.blockedOn=null)}}for(lp!==null&&vn(lp,e),op!==null&&vn(op,e),Bp!==null&&vn(Bp,e),Xn.forEach(p),Zn.forEach(p),n=0;n<ip.length;n++)P=ip[n],P.blockedOn===e&&(P.blockedOn=null);for(;0<ip.length&&(n=ip[0],n.blockedOn===null);)Q2(n),n.blockedOn===null&&ip.shift()}var dn=Ze.ReactCurrentBatchConfig,dr=!0;function NN(e,p,n,P){var r=C,a=dn.transition;dn.transition=null;try{C=1,Sa(e,p,n,P)}finally{C=r,dn.transition=a}}function cN(e,p,n,P){var r=C,a=dn.transition;dn.transition=null;try{C=4,Sa(e,p,n,P)}finally{C=r,dn.transition=a}}function Sa(e,p,n,P){if(dr){var r=V1(e,p,n,P);if(r===null)u1(e,p,P,Nr,n),Zt(e,P);else if(iN(r,e,p,n,P))P.stopPropagation();else if(Zt(e,P),p&4&&-1<tN.indexOf(e)){for(;r!==null;){var a=BP(r);if(a!==null&&f2(a),a=V1(e,p,n,P),a===null&&u1(e,p,P,Nr,n),a===r)break;r=a}r!==null&&P.stopPropagation()}else u1(e,p,P,null,n)}}var Nr=null;function V1(e,p,n,P){if(Nr=null,e=ya(P),e=xp(e),e!==null)if(p=Tp(e),p===null)e=null;else if(n=p.tag,n===13){if(e=l2(p),e!==null)return e;e=null}else if(n===3){if(p.stateNode.current.memoizedState.isDehydrated)return p.tag===3?p.stateNode.containerInfo:null;e=null}else p!==e&&(e=null);return Nr=e,null}function K2(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Xd()){case xa:return 1;case g2:return 4;case tr:case Zd:return 16;case s2:return 536870912;default:return 16}default:return 16}}var Np=null,Ia=null,HP=null;function q2(){if(HP)return HP;var e,p=Ia,n=p.length,P,r="value"in Np?Np.value:Np.textContent,a=r.length;for(e=0;e<n&&p[e]===r[e];e++);var t=n-e;for(P=1;P<=t&&p[n-P]===r[a-P];P++);return HP=r.slice(e,1<P?1-P:void 0)}function $P(e){var p=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&p===13&&(e=13)):e=p,e===10&&(e=13),32<=e||e===13?e:0}function CP(){return!0}function ei(){return!1}function fe(e){function p(n,P,r,a,t){this._reactName=n,this._targetInst=r,this.type=P,this.nativeEvent=a,this.target=t,this.currentTarget=null;for(var i in e)e.hasOwnProperty(i)&&(n=e[i],this[i]=n?n(a):a[i]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?CP:ei,this.isPropagationStopped=ei,this}return M(p.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=CP)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=CP)},persist:function(){},isPersistent:CP}),p}var un={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ea=fe(un),oP=M({},un,{view:0,detail:0}),lN=fe(oP),o1,B1,On,xr=M({},oP,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ca,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==On&&(On&&e.type==="mousemove"?(o1=e.screenX-On.screenX,B1=e.screenY-On.screenY):B1=o1=0,On=e),o1)},movementY:function(e){return"movementY"in e?e.movementY:B1}}),pi=fe(xr),oN=M({},xr,{dataTransfer:0}),BN=fe(oN),bN=M({},oP,{relatedTarget:0}),b1=fe(bN),gN=M({},un,{animationName:0,elapsedTime:0,pseudoElement:0}),sN=fe(gN),kN=M({},un,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),uN=fe(kN),fN=M({},un,{data:0}),ni=fe(fN),RN={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},wN={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},hN={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function QN(e){var p=this.nativeEvent;return p.getModifierState?p.getModifierState(e):(e=hN[e])?!!p[e]:!1}function Ca(){return QN}var KN=M({},oP,{key:function(e){if(e.key){var p=RN[e.key]||e.key;if(p!=="Unidentified")return p}return e.type==="keypress"?(e=$P(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?wN[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ca,charCode:function(e){return e.type==="keypress"?$P(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?$P(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),qN=fe(KN),mN=M({},xr,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Pi=fe(mN),yN=M({},oP,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ca}),xN=fe(yN),vN=M({},un,{propertyName:0,elapsedTime:0,pseudoElement:0}),ON=fe(vN),SN=M({},xr,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),IN=fe(SN),EN=[9,13,27,32],Wa=He&&"CompositionEvent"in window,Dn=null;He&&"documentMode"in document&&(Dn=document.documentMode);var CN=He&&"TextEvent"in window&&!Dn,m2=He&&(!Wa||Dn&&8<Dn&&11>=Dn),ri=" ",ai=!1;function y2(e,p){switch(e){case"keyup":return EN.indexOf(p.keyCode)!==-1;case"keydown":return p.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function x2(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Hp=!1;function WN(e,p){switch(e){case"compositionend":return x2(p);case"keypress":return p.which!==32?null:(ai=!0,ri);case"textInput":return e=p.data,e===ri&&ai?null:e;default:return null}}function FN(e,p){if(Hp)return e==="compositionend"||!Wa&&y2(e,p)?(e=q2(),HP=Ia=Np=null,Hp=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(p.ctrlKey||p.altKey||p.metaKey)||p.ctrlKey&&p.altKey){if(p.char&&1<p.char.length)return p.char;if(p.which)return String.fromCharCode(p.which)}return null;case"compositionend":return m2&&p.locale!=="ko"?null:p.data;default:return null}}var _N={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ti(e){var p=e&&e.nodeName&&e.nodeName.toLowerCase();return p==="input"?!!_N[e.type]:p==="textarea"}function v2(e,p,n,P){t2(P),p=cr(p,"onChange"),0<p.length&&(n=new Ea("onChange","change",null,n,P),e.push({event:n,listeners:p}))}var Mn=null,eP=null;function zN(e){L2(e,0)}function vr(e){var p=Xp(e);if(Ji(p))return e}function TN(e,p){if(e==="change")return p}var O2=!1;He&&(He?(FP="oninput"in document,FP||(g1=document.createElement("div"),g1.setAttribute("oninput","return;"),FP=typeof g1.oninput=="function"),WP=FP):WP=!1,O2=WP&&(!document.documentMode||9<document.documentMode));var WP,FP,g1;function ii(){Mn&&(Mn.detachEvent("onpropertychange",S2),eP=Mn=null)}function S2(e){if(e.propertyName==="value"&&vr(eP)){var p=[];v2(p,eP,e,ya(e)),c2(zN,p)}}function LN(e,p,n){e==="focusin"?(ii(),Mn=p,eP=n,Mn.attachEvent("onpropertychange",S2)):e==="focusout"&&ii()}function DN(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return vr(eP)}function MN(e,p){if(e==="click")return vr(p)}function GN(e,p){if(e==="input"||e==="change")return vr(p)}function AN(e,p){return e===p&&(e!==0||1/e===1/p)||e!==e&&p!==p}var We=typeof Object.is=="function"?Object.is:AN;function pP(e,p){if(We(e,p))return!0;if(typeof e!="object"||e===null||typeof p!="object"||p===null)return!1;var n=Object.keys(e),P=Object.keys(p);if(n.length!==P.length)return!1;for(P=0;P<n.length;P++){var r=n[P];if(!v1.call(p,r)||!We(e[r],p[r]))return!1}return!0}function di(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Ni(e,p){var n=di(e);e=0;for(var P;n;){if(n.nodeType===3){if(P=e+n.textContent.length,e<=p&&P>=p)return{node:n,offset:p-e};e=P}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=di(n)}}function I2(e,p){return e&&p?e===p?!0:e&&e.nodeType===3?!1:p&&p.nodeType===3?I2(e,p.parentNode):"contains"in e?e.contains(p):e.compareDocumentPosition?!!(e.compareDocumentPosition(p)&16):!1:!1}function E2(){for(var e=window,p=Pr();p instanceof e.HTMLIFrameElement;){try{var n=typeof p.contentWindow.location.href=="string"}catch{n=!1}if(n)e=p.contentWindow;else break;p=Pr(e.document)}return p}function Fa(e){var p=e&&e.nodeName&&e.nodeName.toLowerCase();return p&&(p==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||p==="textarea"||e.contentEditable==="true")}function jN(e){var p=E2(),n=e.focusedElem,P=e.selectionRange;if(p!==n&&n&&n.ownerDocument&&I2(n.ownerDocument.documentElement,n)){if(P!==null&&Fa(n)){if(p=P.start,e=P.end,e===void 0&&(e=p),"selectionStart"in n)n.selectionStart=p,n.selectionEnd=Math.min(e,n.value.length);else if(e=(p=n.ownerDocument||document)&&p.defaultView||window,e.getSelection){e=e.getSelection();var r=n.textContent.length,a=Math.min(P.start,r);P=P.end===void 0?a:Math.min(P.end,r),!e.extend&&a>P&&(r=P,P=a,a=r),r=Ni(n,a);var t=Ni(n,P);r&&t&&(e.rangeCount!==1||e.anchorNode!==r.node||e.anchorOffset!==r.offset||e.focusNode!==t.node||e.focusOffset!==t.offset)&&(p=p.createRange(),p.setStart(r.node,r.offset),e.removeAllRanges(),a>P?(e.addRange(p),e.extend(t.node,t.offset)):(p.setEnd(t.node,t.offset),e.addRange(p)))}}for(p=[],e=n;e=e.parentNode;)e.nodeType===1&&p.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<p.length;n++)e=p[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var UN=He&&"documentMode"in document&&11>=document.documentMode,$p=null,H1=null,Gn=null,$1=!1;function ci(e,p,n){var P=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;$1||$p==null||$p!==Pr(P)||(P=$p,"selectionStart"in P&&Fa(P)?P={start:P.selectionStart,end:P.selectionEnd}:(P=(P.ownerDocument&&P.ownerDocument.defaultView||window).getSelection(),P={anchorNode:P.anchorNode,anchorOffset:P.anchorOffset,focusNode:P.focusNode,focusOffset:P.focusOffset}),Gn&&pP(Gn,P)||(Gn=P,P=cr(H1,"onSelect"),0<P.length&&(p=new Ea("onSelect","select",null,p,n),e.push({event:p,listeners:P}),p.target=$p)))}function _P(e,p){var n={};return n[e.toLowerCase()]=p.toLowerCase(),n["Webkit"+e]="webkit"+p,n["Moz"+e]="moz"+p,n}var Yp={animationend:_P("Animation","AnimationEnd"),animationiteration:_P("Animation","AnimationIteration"),animationstart:_P("Animation","AnimationStart"),transitionend:_P("Transition","TransitionEnd")},s1={},C2={};He&&(C2=document.createElement("div").style,"AnimationEvent"in window||(delete Yp.animationend.animation,delete Yp.animationiteration.animation,delete Yp.animationstart.animation),"TransitionEvent"in window||delete Yp.transitionend.transition);function Or(e){if(s1[e])return s1[e];if(!Yp[e])return e;var p=Yp[e],n;for(n in p)if(p.hasOwnProperty(n)&&n in C2)return s1[e]=p[n];return e}var W2=Or("animationend"),F2=Or("animationiteration"),_2=Or("animationstart"),z2=Or("transitionend"),T2=new Map,li="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function wp(e,p){T2.set(e,p),zp(p,[e])}for(zP=0;zP<li.length;zP++)TP=li[zP],oi=TP.toLowerCase(),Bi=TP[0].toUpperCase()+TP.slice(1),wp(oi,"on"+Bi);var TP,oi,Bi,zP;wp(W2,"onAnimationEnd");wp(F2,"onAnimationIteration");wp(_2,"onAnimationStart");wp("dblclick","onDoubleClick");wp("focusin","onFocus");wp("focusout","onBlur");wp(z2,"onTransitionEnd");ln("onMouseEnter",["mouseout","mouseover"]);ln("onMouseLeave",["mouseout","mouseover"]);ln("onPointerEnter",["pointerout","pointerover"]);ln("onPointerLeave",["pointerout","pointerover"]);zp("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));zp("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));zp("onBeforeInput",["compositionend","keypress","textInput","paste"]);zp("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));zp("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));zp("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var zn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),VN=new Set("cancel close invalid load scroll toggle".split(" ").concat(zn));function bi(e,p,n){var P=e.type||"unknown-event";e.currentTarget=n,Vd(P,p,void 0,e),e.currentTarget=null}function L2(e,p){p=(p&4)!==0;for(var n=0;n<e.length;n++){var P=e[n],r=P.event;P=P.listeners;e:{var a=void 0;if(p)for(var t=P.length-1;0<=t;t--){var i=P[t],d=i.instance,c=i.currentTarget;if(i=i.listener,d!==a&&r.isPropagationStopped())break e;bi(r,i,c),a=d}else for(t=0;t<P.length;t++){if(i=P[t],d=i.instance,c=i.currentTarget,i=i.listener,d!==a&&r.isPropagationStopped())break e;bi(r,i,c),a=d}}}if(ar)throw e=A1,ar=!1,A1=null,e}function _(e,p){var n=p[ea];n===void 0&&(n=p[ea]=new Set);var P=e+"__bubble";n.has(P)||(D2(p,e,2,!1),n.add(P))}function k1(e,p,n){var P=0;p&&(P|=4),D2(n,e,P,p)}var LP="_reactListening"+Math.random().toString(36).slice(2);function nP(e){if(!e[LP]){e[LP]=!0,Hi.forEach(function(n){n!=="selectionchange"&&(VN.has(n)||k1(n,!1,e),k1(n,!0,e))});var p=e.nodeType===9?e:e.ownerDocument;p===null||p[LP]||(p[LP]=!0,k1("selectionchange",!1,p))}}function D2(e,p,n,P){switch(K2(p)){case 1:var r=NN;break;case 4:r=cN;break;default:r=Sa}n=r.bind(null,p,n,e),r=void 0,!G1||p!=="touchstart"&&p!=="touchmove"&&p!=="wheel"||(r=!0),P?r!==void 0?e.addEventListener(p,n,{capture:!0,passive:r}):e.addEventListener(p,n,!0):r!==void 0?e.addEventListener(p,n,{passive:r}):e.addEventListener(p,n,!1)}function u1(e,p,n,P,r){var a=P;if((p&1)===0&&(p&2)===0&&P!==null)e:for(;;){if(P===null)return;var t=P.tag;if(t===3||t===4){var i=P.stateNode.containerInfo;if(i===r||i.nodeType===8&&i.parentNode===r)break;if(t===4)for(t=P.return;t!==null;){var d=t.tag;if((d===3||d===4)&&(d=t.stateNode.containerInfo,d===r||d.nodeType===8&&d.parentNode===r))return;t=t.return}for(;i!==null;){if(t=xp(i),t===null)return;if(d=t.tag,d===5||d===6){P=a=t;continue e}i=i.parentNode}}P=P.return}c2(function(){var c=a,B=ya(n),g=[];e:{var b=T2.get(e);if(b!==void 0){var u=Ea,f=e;switch(e){case"keypress":if($P(n)===0)break e;case"keydown":case"keyup":u=qN;break;case"focusin":f="focus",u=b1;break;case"focusout":f="blur",u=b1;break;case"beforeblur":case"afterblur":u=b1;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":u=pi;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":u=BN;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":u=xN;break;case W2:case F2:case _2:u=sN;break;case z2:u=ON;break;case"scroll":u=lN;break;case"wheel":u=IN;break;case"copy":case"cut":case"paste":u=uN;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":u=Pi}var R=(p&4)!==0,E=!R&&e==="scroll",l=R?b!==null?b+"Capture":null:b;R=[];for(var N=c,o;N!==null;){o=N;var k=o.stateNode;if(o.tag===5&&k!==null&&(o=k,l!==null&&(k=Yn(N,l),k!=null&&R.push(PP(N,k,o)))),E)break;N=N.return}0<R.length&&(b=new u(b,f,null,n,B),g.push({event:b,listeners:R}))}}if((p&7)===0){e:{if(b=e==="mouseover"||e==="pointerover",u=e==="mouseout"||e==="pointerout",b&&n!==D1&&(f=n.relatedTarget||n.fromElement)&&(xp(f)||f[$e]))break e;if((u||b)&&(b=B.window===B?B:(b=B.ownerDocument)?b.defaultView||b.parentWindow:window,u?(f=n.relatedTarget||n.toElement,u=c,f=f?xp(f):null,f!==null&&(E=Tp(f),f!==E||f.tag!==5&&f.tag!==6)&&(f=null)):(u=null,f=c),u!==f)){if(R=pi,k="onMouseLeave",l="onMouseEnter",N="mouse",(e==="pointerout"||e==="pointerover")&&(R=Pi,k="onPointerLeave",l="onPointerEnter",N="pointer"),E=u==null?b:Xp(u),o=f==null?b:Xp(f),b=new R(k,N+"leave",u,n,B),b.target=E,b.relatedTarget=o,k=null,xp(B)===c&&(R=new R(l,N+"enter",f,n,B),R.target=o,R.relatedTarget=E,k=R),E=k,u&&f)p:{for(R=u,l=f,N=0,o=R;o;o=jp(o))N++;for(o=0,k=l;k;k=jp(k))o++;for(;0<N-o;)R=jp(R),N--;for(;0<o-N;)l=jp(l),o--;for(;N--;){if(R===l||l!==null&&R===l.alternate)break p;R=jp(R),l=jp(l)}R=null}else R=null;u!==null&&gi(g,b,u,R,!1),f!==null&&E!==null&&gi(g,E,f,R,!0)}}e:{if(b=c?Xp(c):window,u=b.nodeName&&b.nodeName.toLowerCase(),u==="select"||u==="input"&&b.type==="file")var h=TN;else if(ti(b))if(O2)h=GN;else{h=DN;var Q=LN}else(u=b.nodeName)&&u.toLowerCase()==="input"&&(b.type==="checkbox"||b.type==="radio")&&(h=MN);if(h&&(h=h(e,c))){v2(g,h,n,B);break e}Q&&Q(e,b,c),e==="focusout"&&(Q=b._wrapperState)&&Q.controlled&&b.type==="number"&&F1(b,"number",b.value)}switch(Q=c?Xp(c):window,e){case"focusin":(ti(Q)||Q.contentEditable==="true")&&($p=Q,H1=c,Gn=null);break;case"focusout":Gn=H1=$p=null;break;case"mousedown":$1=!0;break;case"contextmenu":case"mouseup":case"dragend":$1=!1,ci(g,n,B);break;case"selectionchange":if(UN)break;case"keydown":case"keyup":ci(g,n,B)}var K;if(Wa)e:{switch(e){case"compositionstart":var m="onCompositionStart";break e;case"compositionend":m="onCompositionEnd";break e;case"compositionupdate":m="onCompositionUpdate";break e}m=void 0}else Hp?y2(e,n)&&(m="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(m="onCompositionStart");m&&(m2&&n.locale!=="ko"&&(Hp||m!=="onCompositionStart"?m==="onCompositionEnd"&&Hp&&(K=q2()):(Np=B,Ia="value"in Np?Np.value:Np.textContent,Hp=!0)),Q=cr(c,m),0<Q.length&&(m=new ni(m,e,null,n,B),g.push({event:m,listeners:Q}),K?m.data=K:(K=x2(n),K!==null&&(m.data=K)))),(K=CN?WN(e,n):FN(e,n))&&(c=cr(c,"onBeforeInput"),0<c.length&&(B=new ni("onBeforeInput","beforeinput",null,n,B),g.push({event:B,listeners:c}),B.data=K))}L2(g,p)})}function PP(e,p,n){return{instance:e,listener:p,currentTarget:n}}function cr(e,p){for(var n=p+"Capture",P=[];e!==null;){var r=e,a=r.stateNode;r.tag===5&&a!==null&&(r=a,a=Yn(e,n),a!=null&&P.unshift(PP(e,a,r)),a=Yn(e,p),a!=null&&P.push(PP(e,a,r))),e=e.return}return P}function jp(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function gi(e,p,n,P,r){for(var a=p._reactName,t=[];n!==null&&n!==P;){var i=n,d=i.alternate,c=i.stateNode;if(d!==null&&d===P)break;i.tag===5&&c!==null&&(i=c,r?(d=Yn(n,a),d!=null&&t.unshift(PP(n,d,i))):r||(d=Yn(n,a),d!=null&&t.push(PP(n,d,i)))),n=n.return}t.length!==0&&e.push({event:p,listeners:t})}var HN=/\r\n?/g,$N=/\u0000|\uFFFD/g;function si(e){return(typeof e=="string"?e:""+e).replace(HN,`
`).replace($N,"")}function DP(e,p,n){if(p=si(p),si(e)!==p&&n)throw Error(s(425))}function lr(){}var Y1=null,X1=null;function Z1(e,p){return e==="textarea"||e==="noscript"||typeof p.children=="string"||typeof p.children=="number"||typeof p.dangerouslySetInnerHTML=="object"&&p.dangerouslySetInnerHTML!==null&&p.dangerouslySetInnerHTML.__html!=null}var J1=typeof setTimeout=="function"?setTimeout:void 0,YN=typeof clearTimeout=="function"?clearTimeout:void 0,ki=typeof Promise=="function"?Promise:void 0,XN=typeof queueMicrotask=="function"?queueMicrotask:typeof ki!="undefined"?function(e){return ki.resolve(null).then(e).catch(ZN)}:J1;function ZN(e){setTimeout(function(){throw e})}function f1(e,p){var n=p,P=0;do{var r=n.nextSibling;if(e.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(P===0){e.removeChild(r),Jn(p);return}P--}else n!=="$"&&n!=="$?"&&n!=="$!"||P++;n=r}while(n);Jn(p)}function bp(e){for(;e!=null;e=e.nextSibling){var p=e.nodeType;if(p===1||p===3)break;if(p===8){if(p=e.data,p==="$"||p==="$!"||p==="$?")break;if(p==="/$")return null}}return e}function ui(e){e=e.previousSibling;for(var p=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(p===0)return e;p--}else n==="/$"&&p++}e=e.previousSibling}return null}var fn=Math.random().toString(36).slice(2),Te="__reactFiber$"+fn,rP="__reactProps$"+fn,$e="__reactContainer$"+fn,ea="__reactEvents$"+fn,JN="__reactListeners$"+fn,e4="__reactHandles$"+fn;function xp(e){var p=e[Te];if(p)return p;for(var n=e.parentNode;n;){if(p=n[$e]||n[Te]){if(n=p.alternate,p.child!==null||n!==null&&n.child!==null)for(e=ui(e);e!==null;){if(n=e[Te])return n;e=ui(e)}return p}e=n,n=e.parentNode}return null}function BP(e){return e=e[Te]||e[$e],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Xp(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(s(33))}function Sr(e){return e[rP]||null}var pa=[],Zp=-1;function hp(e){return{current:e}}function z(e){0>Zp||(e.current=pa[Zp],pa[Zp]=null,Zp--)}function F(e,p){Zp++,pa[Zp]=e.current,e.current=p}var Rp={},Pe=hp(Rp),oe=hp(!1),Ep=Rp;function on(e,p){var n=e.type.contextTypes;if(!n)return Rp;var P=e.stateNode;if(P&&P.__reactInternalMemoizedUnmaskedChildContext===p)return P.__reactInternalMemoizedMaskedChildContext;var r={},a;for(a in n)r[a]=p[a];return P&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=p,e.__reactInternalMemoizedMaskedChildContext=r),r}function Be(e){return e=e.childContextTypes,e!=null}function or(){z(oe),z(Pe)}function fi(e,p,n){if(Pe.current!==Rp)throw Error(s(168));F(Pe,p),F(oe,n)}function M2(e,p,n){var P=e.stateNode;if(p=p.childContextTypes,typeof P.getChildContext!="function")return n;P=P.getChildContext();for(var r in P)if(!(r in p))throw Error(s(108,Ld(e)||"Unknown",r));return M({},n,P)}function Br(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Rp,Ep=Pe.current,F(Pe,e),F(oe,oe.current),!0}function Ri(e,p,n){var P=e.stateNode;if(!P)throw Error(s(169));n?(e=M2(e,p,Ep),P.__reactInternalMemoizedMergedChildContext=e,z(oe),z(Pe),F(Pe,e)):z(oe),F(oe,n)}var Ae=null,Ir=!1,R1=!1;function G2(e){Ae===null?Ae=[e]:Ae.push(e)}function p4(e){Ir=!0,G2(e)}function Qp(){if(!R1&&Ae!==null){R1=!0;var e=0,p=C;try{var n=Ae;for(C=1;e<n.length;e++){var P=n[e];do P=P(!0);while(P!==null)}Ae=null,Ir=!1}catch(r){throw Ae!==null&&(Ae=Ae.slice(e+1)),b2(xa,Qp),r}finally{C=p,R1=!1}}return null}var Jp=[],en=0,br=null,gr=0,he=[],Qe=0,Cp=null,je=1,Ue="";function mp(e,p){Jp[en++]=gr,Jp[en++]=br,br=e,gr=p}function A2(e,p,n){he[Qe++]=je,he[Qe++]=Ue,he[Qe++]=Cp,Cp=e;var P=je;e=Ue;var r=32-Ee(P)-1;P&=~(1<<r),n+=1;var a=32-Ee(p)+r;if(30<a){var t=r-r%5;a=(P&(1<<t)-1).toString(32),P>>=t,r-=t,je=1<<32-Ee(p)+r|n<<r|P,Ue=a+e}else je=1<<a|n<<r|P,Ue=e}function _a(e){e.return!==null&&(mp(e,1),A2(e,1,0))}function za(e){for(;e===br;)br=Jp[--en],Jp[en]=null,gr=Jp[--en],Jp[en]=null;for(;e===Cp;)Cp=he[--Qe],he[Qe]=null,Ue=he[--Qe],he[Qe]=null,je=he[--Qe],he[Qe]=null}var ke=null,se=null,T=!1,Ie=null;function j2(e,p){var n=Ke(5,null,null,0);n.elementType="DELETED",n.stateNode=p,n.return=e,p=e.deletions,p===null?(e.deletions=[n],e.flags|=16):p.push(n)}function wi(e,p){switch(e.tag){case 5:var n=e.type;return p=p.nodeType!==1||n.toLowerCase()!==p.nodeName.toLowerCase()?null:p,p!==null?(e.stateNode=p,ke=e,se=bp(p.firstChild),!0):!1;case 6:return p=e.pendingProps===""||p.nodeType!==3?null:p,p!==null?(e.stateNode=p,ke=e,se=null,!0):!1;case 13:return p=p.nodeType!==8?null:p,p!==null?(n=Cp!==null?{id:je,overflow:Ue}:null,e.memoizedState={dehydrated:p,treeContext:n,retryLane:1073741824},n=Ke(18,null,null,0),n.stateNode=p,n.return=e,e.child=n,ke=e,se=null,!0):!1;default:return!1}}function na(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Pa(e){if(T){var p=se;if(p){var n=p;if(!wi(e,p)){if(na(e))throw Error(s(418));p=bp(n.nextSibling);var P=ke;p&&wi(e,p)?j2(P,n):(e.flags=e.flags&-4097|2,T=!1,ke=e)}}else{if(na(e))throw Error(s(418));e.flags=e.flags&-4097|2,T=!1,ke=e}}}function hi(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;ke=e}function MP(e){if(e!==ke)return!1;if(!T)return hi(e),T=!0,!1;var p;if((p=e.tag!==3)&&!(p=e.tag!==5)&&(p=e.type,p=p!=="head"&&p!=="body"&&!Z1(e.type,e.memoizedProps)),p&&(p=se)){if(na(e))throw U2(),Error(s(418));for(;p;)j2(e,p),p=bp(p.nextSibling)}if(hi(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));e:{for(e=e.nextSibling,p=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(p===0){se=bp(e.nextSibling);break e}p--}else n!=="$"&&n!=="$!"&&n!=="$?"||p++}e=e.nextSibling}se=null}}else se=ke?bp(e.stateNode.nextSibling):null;return!0}function U2(){for(var e=se;e;)e=bp(e.nextSibling)}function Bn(){se=ke=null,T=!1}function Ta(e){Ie===null?Ie=[e]:Ie.push(e)}var n4=Ze.ReactCurrentBatchConfig;function Sn(e,p,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(s(309));var P=n.stateNode}if(!P)throw Error(s(147,e));var r=P,a=""+e;return p!==null&&p.ref!==null&&typeof p.ref=="function"&&p.ref._stringRef===a?p.ref:(p=function(t){var i=r.refs;t===null?delete i[a]:i[a]=t},p._stringRef=a,p)}if(typeof e!="string")throw Error(s(284));if(!n._owner)throw Error(s(290,e))}return e}function GP(e,p){throw e=Object.prototype.toString.call(p),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(p).join(", ")+"}":e))}function Qi(e){var p=e._init;return p(e._payload)}function V2(e){function p(l,N){if(e){var o=l.deletions;o===null?(l.deletions=[N],l.flags|=16):o.push(N)}}function n(l,N){if(!e)return null;for(;N!==null;)p(l,N),N=N.sibling;return null}function P(l,N){for(l=new Map;N!==null;)N.key!==null?l.set(N.key,N):l.set(N.index,N),N=N.sibling;return l}function r(l,N){return l=up(l,N),l.index=0,l.sibling=null,l}function a(l,N,o){return l.index=o,e?(o=l.alternate,o!==null?(o=o.index,o<N?(l.flags|=2,N):o):(l.flags|=2,N)):(l.flags|=1048576,N)}function t(l){return e&&l.alternate===null&&(l.flags|=2),l}function i(l,N,o,k){return N===null||N.tag!==6?(N=y1(o,l.mode,k),N.return=l,N):(N=r(N,o),N.return=l,N)}function d(l,N,o,k){var h=o.type;return h===Vp?B(l,N,o.props.children,k,o.key):N!==null&&(N.elementType===h||typeof h=="object"&&h!==null&&h.$$typeof===ap&&Qi(h)===N.type)?(k=r(N,o.props),k.ref=Sn(l,N,o),k.return=l,k):(k=nr(o.type,o.key,o.props,null,l.mode,k),k.ref=Sn(l,N,o),k.return=l,k)}function c(l,N,o,k){return N===null||N.tag!==4||N.stateNode.containerInfo!==o.containerInfo||N.stateNode.implementation!==o.implementation?(N=x1(o,l.mode,k),N.return=l,N):(N=r(N,o.children||[]),N.return=l,N)}function B(l,N,o,k,h){return N===null||N.tag!==7?(N=Ip(o,l.mode,k,h),N.return=l,N):(N=r(N,o),N.return=l,N)}function g(l,N,o){if(typeof N=="string"&&N!==""||typeof N=="number")return N=y1(""+N,l.mode,o),N.return=l,N;if(typeof N=="object"&&N!==null){switch(N.$$typeof){case xP:return o=nr(N.type,N.key,N.props,null,l.mode,o),o.ref=Sn(l,null,N),o.return=l,o;case Up:return N=x1(N,l.mode,o),N.return=l,N;case ap:var k=N._init;return g(l,k(N._payload),o)}if(Fn(N)||yn(N))return N=Ip(N,l.mode,o,null),N.return=l,N;GP(l,N)}return null}function b(l,N,o,k){var h=N!==null?N.key:null;if(typeof o=="string"&&o!==""||typeof o=="number")return h!==null?null:i(l,N,""+o,k);if(typeof o=="object"&&o!==null){switch(o.$$typeof){case xP:return o.key===h?d(l,N,o,k):null;case Up:return o.key===h?c(l,N,o,k):null;case ap:return h=o._init,b(l,N,h(o._payload),k)}if(Fn(o)||yn(o))return h!==null?null:B(l,N,o,k,null);GP(l,o)}return null}function u(l,N,o,k,h){if(typeof k=="string"&&k!==""||typeof k=="number")return l=l.get(o)||null,i(N,l,""+k,h);if(typeof k=="object"&&k!==null){switch(k.$$typeof){case xP:return l=l.get(k.key===null?o:k.key)||null,d(N,l,k,h);case Up:return l=l.get(k.key===null?o:k.key)||null,c(N,l,k,h);case ap:var Q=k._init;return u(l,N,o,Q(k._payload),h)}if(Fn(k)||yn(k))return l=l.get(o)||null,B(N,l,k,h,null);GP(N,k)}return null}function f(l,N,o,k){for(var h=null,Q=null,K=N,m=N=0,x=null;K!==null&&m<o.length;m++){K.index>m?(x=K,K=null):x=K.sibling;var y=b(l,K,o[m],k);if(y===null){K===null&&(K=x);break}e&&K&&y.alternate===null&&p(l,K),N=a(y,N,m),Q===null?h=y:Q.sibling=y,Q=y,K=x}if(m===o.length)return n(l,K),T&&mp(l,m),h;if(K===null){for(;m<o.length;m++)K=g(l,o[m],k),K!==null&&(N=a(K,N,m),Q===null?h=K:Q.sibling=K,Q=K);return T&&mp(l,m),h}for(K=P(l,K);m<o.length;m++)x=u(K,l,m,o[m],k),x!==null&&(e&&x.alternate!==null&&K.delete(x.key===null?m:x.key),N=a(x,N,m),Q===null?h=x:Q.sibling=x,Q=x);return e&&K.forEach(function(I){return p(l,I)}),T&&mp(l,m),h}function R(l,N,o,k){var h=yn(o);if(typeof h!="function")throw Error(s(150));if(o=h.call(o),o==null)throw Error(s(151));for(var Q=h=null,K=N,m=N=0,x=null,y=o.next();K!==null&&!y.done;m++,y=o.next()){K.index>m?(x=K,K=null):x=K.sibling;var I=b(l,K,y.value,k);if(I===null){K===null&&(K=x);break}e&&K&&I.alternate===null&&p(l,K),N=a(I,N,m),Q===null?h=I:Q.sibling=I,Q=I,K=x}if(y.done)return n(l,K),T&&mp(l,m),h;if(K===null){for(;!y.done;m++,y=o.next())y=g(l,y.value,k),y!==null&&(N=a(y,N,m),Q===null?h=y:Q.sibling=y,Q=y);return T&&mp(l,m),h}for(K=P(l,K);!y.done;m++,y=o.next())y=u(K,l,m,y.value,k),y!==null&&(e&&y.alternate!==null&&K.delete(y.key===null?m:y.key),N=a(y,N,m),Q===null?h=y:Q.sibling=y,Q=y);return e&&K.forEach(function(pp){return p(l,pp)}),T&&mp(l,m),h}function E(l,N,o,k){if(typeof o=="object"&&o!==null&&o.type===Vp&&o.key===null&&(o=o.props.children),typeof o=="object"&&o!==null){switch(o.$$typeof){case xP:e:{for(var h=o.key,Q=N;Q!==null;){if(Q.key===h){if(h=o.type,h===Vp){if(Q.tag===7){n(l,Q.sibling),N=r(Q,o.props.children),N.return=l,l=N;break e}}else if(Q.elementType===h||typeof h=="object"&&h!==null&&h.$$typeof===ap&&Qi(h)===Q.type){n(l,Q.sibling),N=r(Q,o.props),N.ref=Sn(l,Q,o),N.return=l,l=N;break e}n(l,Q);break}else p(l,Q);Q=Q.sibling}o.type===Vp?(N=Ip(o.props.children,l.mode,k,o.key),N.return=l,l=N):(k=nr(o.type,o.key,o.props,null,l.mode,k),k.ref=Sn(l,N,o),k.return=l,l=k)}return t(l);case Up:e:{for(Q=o.key;N!==null;){if(N.key===Q)if(N.tag===4&&N.stateNode.containerInfo===o.containerInfo&&N.stateNode.implementation===o.implementation){n(l,N.sibling),N=r(N,o.children||[]),N.return=l,l=N;break e}else{n(l,N);break}else p(l,N);N=N.sibling}N=x1(o,l.mode,k),N.return=l,l=N}return t(l);case ap:return Q=o._init,E(l,N,Q(o._payload),k)}if(Fn(o))return f(l,N,o,k);if(yn(o))return R(l,N,o,k);GP(l,o)}return typeof o=="string"&&o!==""||typeof o=="number"?(o=""+o,N!==null&&N.tag===6?(n(l,N.sibling),N=r(N,o),N.return=l,l=N):(n(l,N),N=y1(o,l.mode,k),N.return=l,l=N),t(l)):n(l,N)}return E}var bn=V2(!0),H2=V2(!1),sr=hp(null),kr=null,pn=null,La=null;function Da(){La=pn=kr=null}function Ma(e){var p=sr.current;z(sr),e._currentValue=p}function ra(e,p,n){for(;e!==null;){var P=e.alternate;if((e.childLanes&p)!==p?(e.childLanes|=p,P!==null&&(P.childLanes|=p)):P!==null&&(P.childLanes&p)!==p&&(P.childLanes|=p),e===n)break;e=e.return}}function Nn(e,p){kr=e,La=pn=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&p)!==0&&(le=!0),e.firstContext=null)}function me(e){var p=e._currentValue;if(La!==e)if(e={context:e,memoizedValue:p,next:null},pn===null){if(kr===null)throw Error(s(308));pn=e,kr.dependencies={lanes:0,firstContext:e}}else pn=pn.next=e;return p}var vp=null;function Ga(e){vp===null?vp=[e]:vp.push(e)}function $2(e,p,n,P){var r=p.interleaved;return r===null?(n.next=n,Ga(p)):(n.next=r.next,r.next=n),p.interleaved=n,Ye(e,P)}function Ye(e,p){e.lanes|=p;var n=e.alternate;for(n!==null&&(n.lanes|=p),n=e,e=e.return;e!==null;)e.childLanes|=p,n=e.alternate,n!==null&&(n.childLanes|=p),n=e,e=e.return;return n.tag===3?n.stateNode:null}var tp=!1;function Aa(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Y2(e,p){e=e.updateQueue,p.updateQueue===e&&(p.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Ve(e,p){return{eventTime:e,lane:p,tag:0,payload:null,callback:null,next:null}}function gp(e,p,n){var P=e.updateQueue;if(P===null)return null;if(P=P.shared,(S&2)!==0){var r=P.pending;return r===null?p.next=p:(p.next=r.next,r.next=p),P.pending=p,Ye(e,n)}return r=P.interleaved,r===null?(p.next=p,Ga(P)):(p.next=r.next,r.next=p),P.interleaved=p,Ye(e,n)}function YP(e,p,n){if(p=p.updateQueue,p!==null&&(p=p.shared,(n&4194240)!==0)){var P=p.lanes;P&=e.pendingLanes,n|=P,p.lanes=n,va(e,n)}}function Ki(e,p){var n=e.updateQueue,P=e.alternate;if(P!==null&&(P=P.updateQueue,n===P)){var r=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var t={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};a===null?r=a=t:a=a.next=t,n=n.next}while(n!==null);a===null?r=a=p:a=a.next=p}else r=a=p;n={baseState:P.baseState,firstBaseUpdate:r,lastBaseUpdate:a,shared:P.shared,effects:P.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=p:e.next=p,n.lastBaseUpdate=p}function ur(e,p,n,P){var r=e.updateQueue;tp=!1;var a=r.firstBaseUpdate,t=r.lastBaseUpdate,i=r.shared.pending;if(i!==null){r.shared.pending=null;var d=i,c=d.next;d.next=null,t===null?a=c:t.next=c,t=d;var B=e.alternate;B!==null&&(B=B.updateQueue,i=B.lastBaseUpdate,i!==t&&(i===null?B.firstBaseUpdate=c:i.next=c,B.lastBaseUpdate=d))}if(a!==null){var g=r.baseState;t=0,B=c=d=null,i=a;do{var b=i.lane,u=i.eventTime;if((P&b)===b){B!==null&&(B=B.next={eventTime:u,lane:0,tag:i.tag,payload:i.payload,callback:i.callback,next:null});e:{var f=e,R=i;switch(b=p,u=n,R.tag){case 1:if(f=R.payload,typeof f=="function"){g=f.call(u,g,b);break e}g=f;break e;case 3:f.flags=f.flags&-65537|128;case 0:if(f=R.payload,b=typeof f=="function"?f.call(u,g,b):f,b==null)break e;g=M({},g,b);break e;case 2:tp=!0}}i.callback!==null&&i.lane!==0&&(e.flags|=64,b=r.effects,b===null?r.effects=[i]:b.push(i))}else u={eventTime:u,lane:b,tag:i.tag,payload:i.payload,callback:i.callback,next:null},B===null?(c=B=u,d=g):B=B.next=u,t|=b;if(i=i.next,i===null){if(i=r.shared.pending,i===null)break;b=i,i=b.next,b.next=null,r.lastBaseUpdate=b,r.shared.pending=null}}while(!0);if(B===null&&(d=g),r.baseState=d,r.firstBaseUpdate=c,r.lastBaseUpdate=B,p=r.shared.interleaved,p!==null){r=p;do t|=r.lane,r=r.next;while(r!==p)}else a===null&&(r.shared.lanes=0);Fp|=t,e.lanes=t,e.memoizedState=g}}function qi(e,p,n){if(e=p.effects,p.effects=null,e!==null)for(p=0;p<e.length;p++){var P=e[p],r=P.callback;if(r!==null){if(P.callback=null,P=n,typeof r!="function")throw Error(s(191,r));r.call(P)}}}var bP={},De=hp(bP),aP=hp(bP),tP=hp(bP);function Op(e){if(e===bP)throw Error(s(174));return e}function ja(e,p){switch(F(tP,p),F(aP,e),F(De,bP),e=p.nodeType,e){case 9:case 11:p=(p=p.documentElement)?p.namespaceURI:z1(null,"");break;default:e=e===8?p.parentNode:p,p=e.namespaceURI||null,e=e.tagName,p=z1(p,e)}z(De),F(De,p)}function gn(){z(De),z(aP),z(tP)}function X2(e){Op(tP.current);var p=Op(De.current),n=z1(p,e.type);p!==n&&(F(aP,e),F(De,n))}function Ua(e){aP.current===e&&(z(De),z(aP))}var L=hp(0);function fr(e){for(var p=e;p!==null;){if(p.tag===13){var n=p.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return p}else if(p.tag===19&&p.memoizedProps.revealOrder!==void 0){if((p.flags&128)!==0)return p}else if(p.child!==null){p.child.return=p,p=p.child;continue}if(p===e)break;for(;p.sibling===null;){if(p.return===null||p.return===e)return null;p=p.return}p.sibling.return=p.return,p=p.sibling}return null}var w1=[];function Va(){for(var e=0;e<w1.length;e++)w1[e]._workInProgressVersionPrimary=null;w1.length=0}var XP=Ze.ReactCurrentDispatcher,h1=Ze.ReactCurrentBatchConfig,Wp=0,D=null,U=null,H=null,Rr=!1,An=!1,iP=0,P4=0;function ee(){throw Error(s(321))}function Ha(e,p){if(p===null)return!1;for(var n=0;n<p.length&&n<e.length;n++)if(!We(e[n],p[n]))return!1;return!0}function $a(e,p,n,P,r,a){if(Wp=a,D=p,p.memoizedState=null,p.updateQueue=null,p.lanes=0,XP.current=e===null||e.memoizedState===null?i4:d4,e=n(P,r),An){a=0;do{if(An=!1,iP=0,25<=a)throw Error(s(301));a+=1,H=U=null,p.updateQueue=null,XP.current=N4,e=n(P,r)}while(An)}if(XP.current=wr,p=U!==null&&U.next!==null,Wp=0,H=U=D=null,Rr=!1,p)throw Error(s(300));return e}function Ya(){var e=iP!==0;return iP=0,e}function ze(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return H===null?D.memoizedState=H=e:H=H.next=e,H}function ye(){if(U===null){var e=D.alternate;e=e!==null?e.memoizedState:null}else e=U.next;var p=H===null?D.memoizedState:H.next;if(p!==null)H=p,U=e;else{if(e===null)throw Error(s(310));U=e,e={memoizedState:U.memoizedState,baseState:U.baseState,baseQueue:U.baseQueue,queue:U.queue,next:null},H===null?D.memoizedState=H=e:H=H.next=e}return H}function dP(e,p){return typeof p=="function"?p(e):p}function Q1(e){var p=ye(),n=p.queue;if(n===null)throw Error(s(311));n.lastRenderedReducer=e;var P=U,r=P.baseQueue,a=n.pending;if(a!==null){if(r!==null){var t=r.next;r.next=a.next,a.next=t}P.baseQueue=r=a,n.pending=null}if(r!==null){a=r.next,P=P.baseState;var i=t=null,d=null,c=a;do{var B=c.lane;if((Wp&B)===B)d!==null&&(d=d.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),P=c.hasEagerState?c.eagerState:e(P,c.action);else{var g={lane:B,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};d===null?(i=d=g,t=P):d=d.next=g,D.lanes|=B,Fp|=B}c=c.next}while(c!==null&&c!==a);d===null?t=P:d.next=i,We(P,p.memoizedState)||(le=!0),p.memoizedState=P,p.baseState=t,p.baseQueue=d,n.lastRenderedState=P}if(e=n.interleaved,e!==null){r=e;do a=r.lane,D.lanes|=a,Fp|=a,r=r.next;while(r!==e)}else r===null&&(n.lanes=0);return[p.memoizedState,n.dispatch]}function K1(e){var p=ye(),n=p.queue;if(n===null)throw Error(s(311));n.lastRenderedReducer=e;var P=n.dispatch,r=n.pending,a=p.memoizedState;if(r!==null){n.pending=null;var t=r=r.next;do a=e(a,t.action),t=t.next;while(t!==r);We(a,p.memoizedState)||(le=!0),p.memoizedState=a,p.baseQueue===null&&(p.baseState=a),n.lastRenderedState=a}return[a,P]}function Z2(){}function J2(e,p){var n=D,P=ye(),r=p(),a=!We(P.memoizedState,r);if(a&&(P.memoizedState=r,le=!0),P=P.queue,Xa(n3.bind(null,n,P,e),[e]),P.getSnapshot!==p||a||H!==null&&H.memoizedState.tag&1){if(n.flags|=2048,NP(9,p3.bind(null,n,P,r,p),void 0,null),$===null)throw Error(s(349));(Wp&30)!==0||e3(n,p,r)}return r}function e3(e,p,n){e.flags|=16384,e={getSnapshot:p,value:n},p=D.updateQueue,p===null?(p={lastEffect:null,stores:null},D.updateQueue=p,p.stores=[e]):(n=p.stores,n===null?p.stores=[e]:n.push(e))}function p3(e,p,n,P){p.value=n,p.getSnapshot=P,P3(p)&&r3(e)}function n3(e,p,n){return n(function(){P3(p)&&r3(e)})}function P3(e){var p=e.getSnapshot;e=e.value;try{var n=p();return!We(e,n)}catch{return!0}}function r3(e){var p=Ye(e,1);p!==null&&Ce(p,e,1,-1)}function mi(e){var p=ze();return typeof e=="function"&&(e=e()),p.memoizedState=p.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:dP,lastRenderedState:e},p.queue=e,e=e.dispatch=t4.bind(null,D,e),[p.memoizedState,e]}function NP(e,p,n,P){return e={tag:e,create:p,destroy:n,deps:P,next:null},p=D.updateQueue,p===null?(p={lastEffect:null,stores:null},D.updateQueue=p,p.lastEffect=e.next=e):(n=p.lastEffect,n===null?p.lastEffect=e.next=e:(P=n.next,n.next=e,e.next=P,p.lastEffect=e)),e}function a3(){return ye().memoizedState}function ZP(e,p,n,P){var r=ze();D.flags|=e,r.memoizedState=NP(1|p,n,void 0,P===void 0?null:P)}function Er(e,p,n,P){var r=ye();P=P===void 0?null:P;var a=void 0;if(U!==null){var t=U.memoizedState;if(a=t.destroy,P!==null&&Ha(P,t.deps)){r.memoizedState=NP(p,n,a,P);return}}D.flags|=e,r.memoizedState=NP(1|p,n,a,P)}function yi(e,p){return ZP(8390656,8,e,p)}function Xa(e,p){return Er(2048,8,e,p)}function t3(e,p){return Er(4,2,e,p)}function i3(e,p){return Er(4,4,e,p)}function d3(e,p){if(typeof p=="function")return e=e(),p(e),function(){p(null)};if(p!=null)return e=e(),p.current=e,function(){p.current=null}}function N3(e,p,n){return n=n!=null?n.concat([e]):null,Er(4,4,d3.bind(null,p,e),n)}function Za(){}function c3(e,p){var n=ye();p=p===void 0?null:p;var P=n.memoizedState;return P!==null&&p!==null&&Ha(p,P[1])?P[0]:(n.memoizedState=[e,p],e)}function l3(e,p){var n=ye();p=p===void 0?null:p;var P=n.memoizedState;return P!==null&&p!==null&&Ha(p,P[1])?P[0]:(e=e(),n.memoizedState=[e,p],e)}function o3(e,p,n){return(Wp&21)===0?(e.baseState&&(e.baseState=!1,le=!0),e.memoizedState=n):(We(n,p)||(n=k2(),D.lanes|=n,Fp|=n,e.baseState=!0),p)}function r4(e,p){var n=C;C=n!==0&&4>n?n:4,e(!0);var P=h1.transition;h1.transition={};try{e(!1),p()}finally{C=n,h1.transition=P}}function B3(){return ye().memoizedState}function a4(e,p,n){var P=kp(e);if(n={lane:P,action:n,hasEagerState:!1,eagerState:null,next:null},b3(e))g3(p,n);else if(n=$2(e,p,n,P),n!==null){var r=te();Ce(n,e,P,r),s3(n,p,P)}}function t4(e,p,n){var P=kp(e),r={lane:P,action:n,hasEagerState:!1,eagerState:null,next:null};if(b3(e))g3(p,r);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=p.lastRenderedReducer,a!==null))try{var t=p.lastRenderedState,i=a(t,n);if(r.hasEagerState=!0,r.eagerState=i,We(i,t)){var d=p.interleaved;d===null?(r.next=r,Ga(p)):(r.next=d.next,d.next=r),p.interleaved=r;return}}catch{}n=$2(e,p,r,P),n!==null&&(r=te(),Ce(n,e,P,r),s3(n,p,P))}}function b3(e){var p=e.alternate;return e===D||p!==null&&p===D}function g3(e,p){An=Rr=!0;var n=e.pending;n===null?p.next=p:(p.next=n.next,n.next=p),e.pending=p}function s3(e,p,n){if((n&4194240)!==0){var P=p.lanes;P&=e.pendingLanes,n|=P,p.lanes=n,va(e,n)}}var wr={readContext:me,useCallback:ee,useContext:ee,useEffect:ee,useImperativeHandle:ee,useInsertionEffect:ee,useLayoutEffect:ee,useMemo:ee,useReducer:ee,useRef:ee,useState:ee,useDebugValue:ee,useDeferredValue:ee,useTransition:ee,useMutableSource:ee,useSyncExternalStore:ee,useId:ee,unstable_isNewReconciler:!1},i4={readContext:me,useCallback:function(e,p){return ze().memoizedState=[e,p===void 0?null:p],e},useContext:me,useEffect:yi,useImperativeHandle:function(e,p,n){return n=n!=null?n.concat([e]):null,ZP(4194308,4,d3.bind(null,p,e),n)},useLayoutEffect:function(e,p){return ZP(4194308,4,e,p)},useInsertionEffect:function(e,p){return ZP(4,2,e,p)},useMemo:function(e,p){var n=ze();return p=p===void 0?null:p,e=e(),n.memoizedState=[e,p],e},useReducer:function(e,p,n){var P=ze();return p=n!==void 0?n(p):p,P.memoizedState=P.baseState=p,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:p},P.queue=e,e=e.dispatch=a4.bind(null,D,e),[P.memoizedState,e]},useRef:function(e){var p=ze();return e={current:e},p.memoizedState=e},useState:mi,useDebugValue:Za,useDeferredValue:function(e){return ze().memoizedState=e},useTransition:function(){var e=mi(!1),p=e[0];return e=r4.bind(null,e[1]),ze().memoizedState=e,[p,e]},useMutableSource:function(){},useSyncExternalStore:function(e,p,n){var P=D,r=ze();if(T){if(n===void 0)throw Error(s(407));n=n()}else{if(n=p(),$===null)throw Error(s(349));(Wp&30)!==0||e3(P,p,n)}r.memoizedState=n;var a={value:n,getSnapshot:p};return r.queue=a,yi(n3.bind(null,P,a,e),[e]),P.flags|=2048,NP(9,p3.bind(null,P,a,n,p),void 0,null),n},useId:function(){var e=ze(),p=$.identifierPrefix;if(T){var n=Ue,P=je;n=(P&~(1<<32-Ee(P)-1)).toString(32)+n,p=":"+p+"R"+n,n=iP++,0<n&&(p+="H"+n.toString(32)),p+=":"}else n=P4++,p=":"+p+"r"+n.toString(32)+":";return e.memoizedState=p},unstable_isNewReconciler:!1},d4={readContext:me,useCallback:c3,useContext:me,useEffect:Xa,useImperativeHandle:N3,useInsertionEffect:t3,useLayoutEffect:i3,useMemo:l3,useReducer:Q1,useRef:a3,useState:function(){return Q1(dP)},useDebugValue:Za,useDeferredValue:function(e){var p=ye();return o3(p,U.memoizedState,e)},useTransition:function(){var e=Q1(dP)[0],p=ye().memoizedState;return[e,p]},useMutableSource:Z2,useSyncExternalStore:J2,useId:B3,unstable_isNewReconciler:!1},N4={readContext:me,useCallback:c3,useContext:me,useEffect:Xa,useImperativeHandle:N3,useInsertionEffect:t3,useLayoutEffect:i3,useMemo:l3,useReducer:K1,useRef:a3,useState:function(){return K1(dP)},useDebugValue:Za,useDeferredValue:function(e){var p=ye();return U===null?p.memoizedState=e:o3(p,U.memoizedState,e)},useTransition:function(){var e=K1(dP)[0],p=ye().memoizedState;return[e,p]},useMutableSource:Z2,useSyncExternalStore:J2,useId:B3,unstable_isNewReconciler:!1};function Oe(e,p){if(e&&e.defaultProps){p=M({},p),e=e.defaultProps;for(var n in e)p[n]===void 0&&(p[n]=e[n]);return p}return p}function aa(e,p,n,P){p=e.memoizedState,n=n(P,p),n=n==null?p:M({},p,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Cr={isMounted:function(e){return(e=e._reactInternals)?Tp(e)===e:!1},enqueueSetState:function(e,p,n){e=e._reactInternals;var P=te(),r=kp(e),a=Ve(P,r);a.payload=p,n!=null&&(a.callback=n),p=gp(e,a,r),p!==null&&(Ce(p,e,r,P),YP(p,e,r))},enqueueReplaceState:function(e,p,n){e=e._reactInternals;var P=te(),r=kp(e),a=Ve(P,r);a.tag=1,a.payload=p,n!=null&&(a.callback=n),p=gp(e,a,r),p!==null&&(Ce(p,e,r,P),YP(p,e,r))},enqueueForceUpdate:function(e,p){e=e._reactInternals;var n=te(),P=kp(e),r=Ve(n,P);r.tag=2,p!=null&&(r.callback=p),p=gp(e,r,P),p!==null&&(Ce(p,e,P,n),YP(p,e,P))}};function xi(e,p,n,P,r,a,t){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(P,a,t):p.prototype&&p.prototype.isPureReactComponent?!pP(n,P)||!pP(r,a):!0}function k3(e,p,n){var P=!1,r=Rp,a=p.contextType;return typeof a=="object"&&a!==null?a=me(a):(r=Be(p)?Ep:Pe.current,P=p.contextTypes,a=(P=P!=null)?on(e,r):Rp),p=new p(n,a),e.memoizedState=p.state!==null&&p.state!==void 0?p.state:null,p.updater=Cr,e.stateNode=p,p._reactInternals=e,P&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=r,e.__reactInternalMemoizedMaskedChildContext=a),p}function vi(e,p,n,P){e=p.state,typeof p.componentWillReceiveProps=="function"&&p.componentWillReceiveProps(n,P),typeof p.UNSAFE_componentWillReceiveProps=="function"&&p.UNSAFE_componentWillReceiveProps(n,P),p.state!==e&&Cr.enqueueReplaceState(p,p.state,null)}function ta(e,p,n,P){var r=e.stateNode;r.props=n,r.state=e.memoizedState,r.refs={},Aa(e);var a=p.contextType;typeof a=="object"&&a!==null?r.context=me(a):(a=Be(p)?Ep:Pe.current,r.context=on(e,a)),r.state=e.memoizedState,a=p.getDerivedStateFromProps,typeof a=="function"&&(aa(e,p,a,n),r.state=e.memoizedState),typeof p.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(p=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),p!==r.state&&Cr.enqueueReplaceState(r,r.state,null),ur(e,n,r,P),r.state=e.memoizedState),typeof r.componentDidMount=="function"&&(e.flags|=4194308)}function sn(e,p){try{var n="",P=p;do n+=Td(P),P=P.return;while(P);var r=n}catch(a){r=`
Error generating stack: `+a.message+`
`+a.stack}return{value:e,source:p,stack:r,digest:null}}function q1(e,p,n){return{value:e,source:null,stack:n!=null?n:null,digest:p!=null?p:null}}function ia(e,p){try{console.error(p.value)}catch(n){setTimeout(function(){throw n})}}var c4=typeof WeakMap=="function"?WeakMap:Map;function u3(e,p,n){n=Ve(-1,n),n.tag=3,n.payload={element:null};var P=p.value;return n.callback=function(){Qr||(Qr=!0,ka=P),ia(e,p)},n}function f3(e,p,n){n=Ve(-1,n),n.tag=3;var P=e.type.getDerivedStateFromError;if(typeof P=="function"){var r=p.value;n.payload=function(){return P(r)},n.callback=function(){ia(e,p)}}var a=e.stateNode;return a!==null&&typeof a.componentDidCatch=="function"&&(n.callback=function(){ia(e,p),typeof P!="function"&&(sp===null?sp=new Set([this]):sp.add(this));var t=p.stack;this.componentDidCatch(p.value,{componentStack:t!==null?t:""})}),n}function Oi(e,p,n){var P=e.pingCache;if(P===null){P=e.pingCache=new c4;var r=new Set;P.set(p,r)}else r=P.get(p),r===void 0&&(r=new Set,P.set(p,r));r.has(n)||(r.add(n),e=K4.bind(null,e,p,n),p.then(e,e))}function Si(e){do{var p;if((p=e.tag===13)&&(p=e.memoizedState,p=p!==null?p.dehydrated!==null:!0),p)return e;e=e.return}while(e!==null);return null}function Ii(e,p,n,P,r){return(e.mode&1)===0?(e===p?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(p=Ve(-1,1),p.tag=2,gp(n,p,1))),n.lanes|=1),e):(e.flags|=65536,e.lanes=r,e)}var l4=Ze.ReactCurrentOwner,le=!1;function ae(e,p,n,P){p.child=e===null?H2(p,null,n,P):bn(p,e.child,n,P)}function Ei(e,p,n,P,r){n=n.render;var a=p.ref;return Nn(p,r),P=$a(e,p,n,P,a,r),n=Ya(),e!==null&&!le?(p.updateQueue=e.updateQueue,p.flags&=-2053,e.lanes&=~r,Xe(e,p,r)):(T&&n&&_a(p),p.flags|=1,ae(e,p,P,r),p.child)}function Ci(e,p,n,P,r){if(e===null){var a=n.type;return typeof a=="function"&&!tt(a)&&a.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(p.tag=15,p.type=a,R3(e,p,a,P,r)):(e=nr(n.type,null,P,p,p.mode,r),e.ref=p.ref,e.return=p,p.child=e)}if(a=e.child,(e.lanes&r)===0){var t=a.memoizedProps;if(n=n.compare,n=n!==null?n:pP,n(t,P)&&e.ref===p.ref)return Xe(e,p,r)}return p.flags|=1,e=up(a,P),e.ref=p.ref,e.return=p,p.child=e}function R3(e,p,n,P,r){if(e!==null){var a=e.memoizedProps;if(pP(a,P)&&e.ref===p.ref)if(le=!1,p.pendingProps=P=a,(e.lanes&r)!==0)(e.flags&131072)!==0&&(le=!0);else return p.lanes=e.lanes,Xe(e,p,r)}return da(e,p,n,P,r)}function w3(e,p,n){var P=p.pendingProps,r=P.children,a=e!==null?e.memoizedState:null;if(P.mode==="hidden")if((p.mode&1)===0)p.memoizedState={baseLanes:0,cachePool:null,transitions:null},F(Pn,ge),ge|=n;else{if((n&1073741824)===0)return e=a!==null?a.baseLanes|n:n,p.lanes=p.childLanes=1073741824,p.memoizedState={baseLanes:e,cachePool:null,transitions:null},p.updateQueue=null,F(Pn,ge),ge|=e,null;p.memoizedState={baseLanes:0,cachePool:null,transitions:null},P=a!==null?a.baseLanes:n,F(Pn,ge),ge|=P}else a!==null?(P=a.baseLanes|n,p.memoizedState=null):P=n,F(Pn,ge),ge|=P;return ae(e,p,r,n),p.child}function h3(e,p){var n=p.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(p.flags|=512,p.flags|=2097152)}function da(e,p,n,P,r){var a=Be(n)?Ep:Pe.current;return a=on(p,a),Nn(p,r),n=$a(e,p,n,P,a,r),P=Ya(),e!==null&&!le?(p.updateQueue=e.updateQueue,p.flags&=-2053,e.lanes&=~r,Xe(e,p,r)):(T&&P&&_a(p),p.flags|=1,ae(e,p,n,r),p.child)}function Wi(e,p,n,P,r){if(Be(n)){var a=!0;Br(p)}else a=!1;if(Nn(p,r),p.stateNode===null)JP(e,p),k3(p,n,P),ta(p,n,P,r),P=!0;else if(e===null){var t=p.stateNode,i=p.memoizedProps;t.props=i;var d=t.context,c=n.contextType;typeof c=="object"&&c!==null?c=me(c):(c=Be(n)?Ep:Pe.current,c=on(p,c));var B=n.getDerivedStateFromProps,g=typeof B=="function"||typeof t.getSnapshotBeforeUpdate=="function";g||typeof t.UNSAFE_componentWillReceiveProps!="function"&&typeof t.componentWillReceiveProps!="function"||(i!==P||d!==c)&&vi(p,t,P,c),tp=!1;var b=p.memoizedState;t.state=b,ur(p,P,t,r),d=p.memoizedState,i!==P||b!==d||oe.current||tp?(typeof B=="function"&&(aa(p,n,B,P),d=p.memoizedState),(i=tp||xi(p,n,i,P,b,d,c))?(g||typeof t.UNSAFE_componentWillMount!="function"&&typeof t.componentWillMount!="function"||(typeof t.componentWillMount=="function"&&t.componentWillMount(),typeof t.UNSAFE_componentWillMount=="function"&&t.UNSAFE_componentWillMount()),typeof t.componentDidMount=="function"&&(p.flags|=4194308)):(typeof t.componentDidMount=="function"&&(p.flags|=4194308),p.memoizedProps=P,p.memoizedState=d),t.props=P,t.state=d,t.context=c,P=i):(typeof t.componentDidMount=="function"&&(p.flags|=4194308),P=!1)}else{t=p.stateNode,Y2(e,p),i=p.memoizedProps,c=p.type===p.elementType?i:Oe(p.type,i),t.props=c,g=p.pendingProps,b=t.context,d=n.contextType,typeof d=="object"&&d!==null?d=me(d):(d=Be(n)?Ep:Pe.current,d=on(p,d));var u=n.getDerivedStateFromProps;(B=typeof u=="function"||typeof t.getSnapshotBeforeUpdate=="function")||typeof t.UNSAFE_componentWillReceiveProps!="function"&&typeof t.componentWillReceiveProps!="function"||(i!==g||b!==d)&&vi(p,t,P,d),tp=!1,b=p.memoizedState,t.state=b,ur(p,P,t,r);var f=p.memoizedState;i!==g||b!==f||oe.current||tp?(typeof u=="function"&&(aa(p,n,u,P),f=p.memoizedState),(c=tp||xi(p,n,c,P,b,f,d)||!1)?(B||typeof t.UNSAFE_componentWillUpdate!="function"&&typeof t.componentWillUpdate!="function"||(typeof t.componentWillUpdate=="function"&&t.componentWillUpdate(P,f,d),typeof t.UNSAFE_componentWillUpdate=="function"&&t.UNSAFE_componentWillUpdate(P,f,d)),typeof t.componentDidUpdate=="function"&&(p.flags|=4),typeof t.getSnapshotBeforeUpdate=="function"&&(p.flags|=1024)):(typeof t.componentDidUpdate!="function"||i===e.memoizedProps&&b===e.memoizedState||(p.flags|=4),typeof t.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&b===e.memoizedState||(p.flags|=1024),p.memoizedProps=P,p.memoizedState=f),t.props=P,t.state=f,t.context=d,P=c):(typeof t.componentDidUpdate!="function"||i===e.memoizedProps&&b===e.memoizedState||(p.flags|=4),typeof t.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&b===e.memoizedState||(p.flags|=1024),P=!1)}return Na(e,p,n,P,a,r)}function Na(e,p,n,P,r,a){h3(e,p);var t=(p.flags&128)!==0;if(!P&&!t)return r&&Ri(p,n,!1),Xe(e,p,a);P=p.stateNode,l4.current=p;var i=t&&typeof n.getDerivedStateFromError!="function"?null:P.render();return p.flags|=1,e!==null&&t?(p.child=bn(p,e.child,null,a),p.child=bn(p,null,i,a)):ae(e,p,i,a),p.memoizedState=P.state,r&&Ri(p,n,!0),p.child}function Q3(e){var p=e.stateNode;p.pendingContext?fi(e,p.pendingContext,p.pendingContext!==p.context):p.context&&fi(e,p.context,!1),ja(e,p.containerInfo)}function Fi(e,p,n,P,r){return Bn(),Ta(r),p.flags|=256,ae(e,p,n,P),p.child}var ca={dehydrated:null,treeContext:null,retryLane:0};function la(e){return{baseLanes:e,cachePool:null,transitions:null}}function K3(e,p,n){var P=p.pendingProps,r=L.current,a=!1,t=(p.flags&128)!==0,i;if((i=t)||(i=e!==null&&e.memoizedState===null?!1:(r&2)!==0),i?(a=!0,p.flags&=-129):(e===null||e.memoizedState!==null)&&(r|=1),F(L,r&1),e===null)return Pa(p),e=p.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((p.mode&1)===0?p.lanes=1:e.data==="$!"?p.lanes=8:p.lanes=1073741824,null):(t=P.children,e=P.fallback,a?(P=p.mode,a=p.child,t={mode:"hidden",children:t},(P&1)===0&&a!==null?(a.childLanes=0,a.pendingProps=t):a=_r(t,P,0,null),e=Ip(e,P,n,null),a.return=p,e.return=p,a.sibling=e,p.child=a,p.child.memoizedState=la(n),p.memoizedState=ca,e):Ja(p,t));if(r=e.memoizedState,r!==null&&(i=r.dehydrated,i!==null))return o4(e,p,t,P,i,r,n);if(a){a=P.fallback,t=p.mode,r=e.child,i=r.sibling;var d={mode:"hidden",children:P.children};return(t&1)===0&&p.child!==r?(P=p.child,P.childLanes=0,P.pendingProps=d,p.deletions=null):(P=up(r,d),P.subtreeFlags=r.subtreeFlags&14680064),i!==null?a=up(i,a):(a=Ip(a,t,n,null),a.flags|=2),a.return=p,P.return=p,P.sibling=a,p.child=P,P=a,a=p.child,t=e.child.memoizedState,t=t===null?la(n):{baseLanes:t.baseLanes|n,cachePool:null,transitions:t.transitions},a.memoizedState=t,a.childLanes=e.childLanes&~n,p.memoizedState=ca,P}return a=e.child,e=a.sibling,P=up(a,{mode:"visible",children:P.children}),(p.mode&1)===0&&(P.lanes=n),P.return=p,P.sibling=null,e!==null&&(n=p.deletions,n===null?(p.deletions=[e],p.flags|=16):n.push(e)),p.child=P,p.memoizedState=null,P}function Ja(e,p){return p=_r({mode:"visible",children:p},e.mode,0,null),p.return=e,e.child=p}function AP(e,p,n,P){return P!==null&&Ta(P),bn(p,e.child,null,n),e=Ja(p,p.pendingProps.children),e.flags|=2,p.memoizedState=null,e}function o4(e,p,n,P,r,a,t){if(n)return p.flags&256?(p.flags&=-257,P=q1(Error(s(422))),AP(e,p,t,P)):p.memoizedState!==null?(p.child=e.child,p.flags|=128,null):(a=P.fallback,r=p.mode,P=_r({mode:"visible",children:P.children},r,0,null),a=Ip(a,r,t,null),a.flags|=2,P.return=p,a.return=p,P.sibling=a,p.child=P,(p.mode&1)!==0&&bn(p,e.child,null,t),p.child.memoizedState=la(t),p.memoizedState=ca,a);if((p.mode&1)===0)return AP(e,p,t,null);if(r.data==="$!"){if(P=r.nextSibling&&r.nextSibling.dataset,P)var i=P.dgst;return P=i,a=Error(s(419)),P=q1(a,P,void 0),AP(e,p,t,P)}if(i=(t&e.childLanes)!==0,le||i){if(P=$,P!==null){switch(t&-t){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=(r&(P.suspendedLanes|t))!==0?0:r,r!==0&&r!==a.retryLane&&(a.retryLane=r,Ye(e,r),Ce(P,e,r,-1))}return at(),P=q1(Error(s(421))),AP(e,p,t,P)}return r.data==="$?"?(p.flags|=128,p.child=e.child,p=q4.bind(null,e),r._reactRetry=p,null):(e=a.treeContext,se=bp(r.nextSibling),ke=p,T=!0,Ie=null,e!==null&&(he[Qe++]=je,he[Qe++]=Ue,he[Qe++]=Cp,je=e.id,Ue=e.overflow,Cp=p),p=Ja(p,P.children),p.flags|=4096,p)}function _i(e,p,n){e.lanes|=p;var P=e.alternate;P!==null&&(P.lanes|=p),ra(e.return,p,n)}function m1(e,p,n,P,r){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:p,rendering:null,renderingStartTime:0,last:P,tail:n,tailMode:r}:(a.isBackwards=p,a.rendering=null,a.renderingStartTime=0,a.last=P,a.tail=n,a.tailMode=r)}function q3(e,p,n){var P=p.pendingProps,r=P.revealOrder,a=P.tail;if(ae(e,p,P.children,n),P=L.current,(P&2)!==0)P=P&1|2,p.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=p.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&_i(e,n,p);else if(e.tag===19)_i(e,n,p);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===p)break e;for(;e.sibling===null;){if(e.return===null||e.return===p)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}P&=1}if(F(L,P),(p.mode&1)===0)p.memoizedState=null;else switch(r){case"forwards":for(n=p.child,r=null;n!==null;)e=n.alternate,e!==null&&fr(e)===null&&(r=n),n=n.sibling;n=r,n===null?(r=p.child,p.child=null):(r=n.sibling,n.sibling=null),m1(p,!1,r,n,a);break;case"backwards":for(n=null,r=p.child,p.child=null;r!==null;){if(e=r.alternate,e!==null&&fr(e)===null){p.child=r;break}e=r.sibling,r.sibling=n,n=r,r=e}m1(p,!0,n,null,a);break;case"together":m1(p,!1,null,null,void 0);break;default:p.memoizedState=null}return p.child}function JP(e,p){(p.mode&1)===0&&e!==null&&(e.alternate=null,p.alternate=null,p.flags|=2)}function Xe(e,p,n){if(e!==null&&(p.dependencies=e.dependencies),Fp|=p.lanes,(n&p.childLanes)===0)return null;if(e!==null&&p.child!==e.child)throw Error(s(153));if(p.child!==null){for(e=p.child,n=up(e,e.pendingProps),p.child=n,n.return=p;e.sibling!==null;)e=e.sibling,n=n.sibling=up(e,e.pendingProps),n.return=p;n.sibling=null}return p.child}function B4(e,p,n){switch(p.tag){case 3:Q3(p),Bn();break;case 5:X2(p);break;case 1:Be(p.type)&&Br(p);break;case 4:ja(p,p.stateNode.containerInfo);break;case 10:var P=p.type._context,r=p.memoizedProps.value;F(sr,P._currentValue),P._currentValue=r;break;case 13:if(P=p.memoizedState,P!==null)return P.dehydrated!==null?(F(L,L.current&1),p.flags|=128,null):(n&p.child.childLanes)!==0?K3(e,p,n):(F(L,L.current&1),e=Xe(e,p,n),e!==null?e.sibling:null);F(L,L.current&1);break;case 19:if(P=(n&p.childLanes)!==0,(e.flags&128)!==0){if(P)return q3(e,p,n);p.flags|=128}if(r=p.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),F(L,L.current),P)break;return null;case 22:case 23:return p.lanes=0,w3(e,p,n)}return Xe(e,p,n)}var m3,oa,y3,x3;m3=function(e,p){for(var n=p.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===p)break;for(;n.sibling===null;){if(n.return===null||n.return===p)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};oa=function(){};y3=function(e,p,n,P){var r=e.memoizedProps;if(r!==P){e=p.stateNode,Op(De.current);var a=null;switch(n){case"input":r=C1(e,r),P=C1(e,P),a=[];break;case"select":r=M({},r,{value:void 0}),P=M({},P,{value:void 0}),a=[];break;case"textarea":r=_1(e,r),P=_1(e,P),a=[];break;default:typeof r.onClick!="function"&&typeof P.onClick=="function"&&(e.onclick=lr)}T1(n,P);var t;n=null;for(c in r)if(!P.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var i=r[c];for(t in i)i.hasOwnProperty(t)&&(n||(n={}),n[t]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Hn.hasOwnProperty(c)?a||(a=[]):(a=a||[]).push(c,null));for(c in P){var d=P[c];if(i=r!=null?r[c]:void 0,P.hasOwnProperty(c)&&d!==i&&(d!=null||i!=null))if(c==="style")if(i){for(t in i)!i.hasOwnProperty(t)||d&&d.hasOwnProperty(t)||(n||(n={}),n[t]="");for(t in d)d.hasOwnProperty(t)&&i[t]!==d[t]&&(n||(n={}),n[t]=d[t])}else n||(a||(a=[]),a.push(c,n)),n=d;else c==="dangerouslySetInnerHTML"?(d=d?d.__html:void 0,i=i?i.__html:void 0,d!=null&&i!==d&&(a=a||[]).push(c,d)):c==="children"?typeof d!="string"&&typeof d!="number"||(a=a||[]).push(c,""+d):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Hn.hasOwnProperty(c)?(d!=null&&c==="onScroll"&&_("scroll",e),a||i===d||(a=[])):(a=a||[]).push(c,d))}n&&(a=a||[]).push("style",n);var c=a;(p.updateQueue=c)&&(p.flags|=4)}};x3=function(e,p,n,P){n!==P&&(p.flags|=4)};function In(e,p){if(!T)switch(e.tailMode){case"hidden":p=e.tail;for(var n=null;p!==null;)p.alternate!==null&&(n=p),p=p.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var P=null;n!==null;)n.alternate!==null&&(P=n),n=n.sibling;P===null?p||e.tail===null?e.tail=null:e.tail.sibling=null:P.sibling=null}}function pe(e){var p=e.alternate!==null&&e.alternate.child===e.child,n=0,P=0;if(p)for(var r=e.child;r!==null;)n|=r.lanes|r.childLanes,P|=r.subtreeFlags&14680064,P|=r.flags&14680064,r.return=e,r=r.sibling;else for(r=e.child;r!==null;)n|=r.lanes|r.childLanes,P|=r.subtreeFlags,P|=r.flags,r.return=e,r=r.sibling;return e.subtreeFlags|=P,e.childLanes=n,p}function b4(e,p,n){var P=p.pendingProps;switch(za(p),p.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return pe(p),null;case 1:return Be(p.type)&&or(),pe(p),null;case 3:return P=p.stateNode,gn(),z(oe),z(Pe),Va(),P.pendingContext&&(P.context=P.pendingContext,P.pendingContext=null),(e===null||e.child===null)&&(MP(p)?p.flags|=4:e===null||e.memoizedState.isDehydrated&&(p.flags&256)===0||(p.flags|=1024,Ie!==null&&(Ra(Ie),Ie=null))),oa(e,p),pe(p),null;case 5:Ua(p);var r=Op(tP.current);if(n=p.type,e!==null&&p.stateNode!=null)y3(e,p,n,P,r),e.ref!==p.ref&&(p.flags|=512,p.flags|=2097152);else{if(!P){if(p.stateNode===null)throw Error(s(166));return pe(p),null}if(e=Op(De.current),MP(p)){P=p.stateNode,n=p.type;var a=p.memoizedProps;switch(P[Te]=p,P[rP]=a,e=(p.mode&1)!==0,n){case"dialog":_("cancel",P),_("close",P);break;case"iframe":case"object":case"embed":_("load",P);break;case"video":case"audio":for(r=0;r<zn.length;r++)_(zn[r],P);break;case"source":_("error",P);break;case"img":case"image":case"link":_("error",P),_("load",P);break;case"details":_("toggle",P);break;case"input":jt(P,a),_("invalid",P);break;case"select":P._wrapperState={wasMultiple:!!a.multiple},_("invalid",P);break;case"textarea":Vt(P,a),_("invalid",P)}T1(n,a),r=null;for(var t in a)if(a.hasOwnProperty(t)){var i=a[t];t==="children"?typeof i=="string"?P.textContent!==i&&(a.suppressHydrationWarning!==!0&&DP(P.textContent,i,e),r=["children",i]):typeof i=="number"&&P.textContent!==""+i&&(a.suppressHydrationWarning!==!0&&DP(P.textContent,i,e),r=["children",""+i]):Hn.hasOwnProperty(t)&&i!=null&&t==="onScroll"&&_("scroll",P)}switch(n){case"input":vP(P),Ut(P,a,!0);break;case"textarea":vP(P),Ht(P);break;case"select":case"option":break;default:typeof a.onClick=="function"&&(P.onclick=lr)}P=r,p.updateQueue=P,P!==null&&(p.flags|=4)}else{t=r.nodeType===9?r:r.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=n2(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=t.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof P.is=="string"?e=t.createElement(n,{is:P.is}):(e=t.createElement(n),n==="select"&&(t=e,P.multiple?t.multiple=!0:P.size&&(t.size=P.size))):e=t.createElementNS(e,n),e[Te]=p,e[rP]=P,m3(e,p,!1,!1),p.stateNode=e;e:{switch(t=L1(n,P),n){case"dialog":_("cancel",e),_("close",e),r=P;break;case"iframe":case"object":case"embed":_("load",e),r=P;break;case"video":case"audio":for(r=0;r<zn.length;r++)_(zn[r],e);r=P;break;case"source":_("error",e),r=P;break;case"img":case"image":case"link":_("error",e),_("load",e),r=P;break;case"details":_("toggle",e),r=P;break;case"input":jt(e,P),r=C1(e,P),_("invalid",e);break;case"option":r=P;break;case"select":e._wrapperState={wasMultiple:!!P.multiple},r=M({},P,{value:void 0}),_("invalid",e);break;case"textarea":Vt(e,P),r=_1(e,P),_("invalid",e);break;default:r=P}T1(n,r),i=r;for(a in i)if(i.hasOwnProperty(a)){var d=i[a];a==="style"?a2(e,d):a==="dangerouslySetInnerHTML"?(d=d?d.__html:void 0,d!=null&&P2(e,d)):a==="children"?typeof d=="string"?(n!=="textarea"||d!=="")&&$n(e,d):typeof d=="number"&&$n(e,""+d):a!=="suppressContentEditableWarning"&&a!=="suppressHydrationWarning"&&a!=="autoFocus"&&(Hn.hasOwnProperty(a)?d!=null&&a==="onScroll"&&_("scroll",e):d!=null&&Qa(e,a,d,t))}switch(n){case"input":vP(e),Ut(e,P,!1);break;case"textarea":vP(e),Ht(e);break;case"option":P.value!=null&&e.setAttribute("value",""+fp(P.value));break;case"select":e.multiple=!!P.multiple,a=P.value,a!=null?rn(e,!!P.multiple,a,!1):P.defaultValue!=null&&rn(e,!!P.multiple,P.defaultValue,!0);break;default:typeof r.onClick=="function"&&(e.onclick=lr)}switch(n){case"button":case"input":case"select":case"textarea":P=!!P.autoFocus;break e;case"img":P=!0;break e;default:P=!1}}P&&(p.flags|=4)}p.ref!==null&&(p.flags|=512,p.flags|=2097152)}return pe(p),null;case 6:if(e&&p.stateNode!=null)x3(e,p,e.memoizedProps,P);else{if(typeof P!="string"&&p.stateNode===null)throw Error(s(166));if(n=Op(tP.current),Op(De.current),MP(p)){if(P=p.stateNode,n=p.memoizedProps,P[Te]=p,(a=P.nodeValue!==n)&&(e=ke,e!==null))switch(e.tag){case 3:DP(P.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&DP(P.nodeValue,n,(e.mode&1)!==0)}a&&(p.flags|=4)}else P=(n.nodeType===9?n:n.ownerDocument).createTextNode(P),P[Te]=p,p.stateNode=P}return pe(p),null;case 13:if(z(L),P=p.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(T&&se!==null&&(p.mode&1)!==0&&(p.flags&128)===0)U2(),Bn(),p.flags|=98560,a=!1;else if(a=MP(p),P!==null&&P.dehydrated!==null){if(e===null){if(!a)throw Error(s(318));if(a=p.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(s(317));a[Te]=p}else Bn(),(p.flags&128)===0&&(p.memoizedState=null),p.flags|=4;pe(p),a=!1}else Ie!==null&&(Ra(Ie),Ie=null),a=!0;if(!a)return p.flags&65536?p:null}return(p.flags&128)!==0?(p.lanes=n,p):(P=P!==null,P!==(e!==null&&e.memoizedState!==null)&&P&&(p.child.flags|=8192,(p.mode&1)!==0&&(e===null||(L.current&1)!==0?V===0&&(V=3):at())),p.updateQueue!==null&&(p.flags|=4),pe(p),null);case 4:return gn(),oa(e,p),e===null&&nP(p.stateNode.containerInfo),pe(p),null;case 10:return Ma(p.type._context),pe(p),null;case 17:return Be(p.type)&&or(),pe(p),null;case 19:if(z(L),a=p.memoizedState,a===null)return pe(p),null;if(P=(p.flags&128)!==0,t=a.rendering,t===null)if(P)In(a,!1);else{if(V!==0||e!==null&&(e.flags&128)!==0)for(e=p.child;e!==null;){if(t=fr(e),t!==null){for(p.flags|=128,In(a,!1),P=t.updateQueue,P!==null&&(p.updateQueue=P,p.flags|=4),p.subtreeFlags=0,P=n,n=p.child;n!==null;)a=n,e=P,a.flags&=14680066,t=a.alternate,t===null?(a.childLanes=0,a.lanes=e,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,a.type=t.type,e=t.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return F(L,L.current&1|2),p.child}e=e.sibling}a.tail!==null&&A()>kn&&(p.flags|=128,P=!0,In(a,!1),p.lanes=4194304)}else{if(!P)if(e=fr(t),e!==null){if(p.flags|=128,P=!0,n=e.updateQueue,n!==null&&(p.updateQueue=n,p.flags|=4),In(a,!0),a.tail===null&&a.tailMode==="hidden"&&!t.alternate&&!T)return pe(p),null}else 2*A()-a.renderingStartTime>kn&&n!==1073741824&&(p.flags|=128,P=!0,In(a,!1),p.lanes=4194304);a.isBackwards?(t.sibling=p.child,p.child=t):(n=a.last,n!==null?n.sibling=t:p.child=t,a.last=t)}return a.tail!==null?(p=a.tail,a.rendering=p,a.tail=p.sibling,a.renderingStartTime=A(),p.sibling=null,n=L.current,F(L,P?n&1|2:n&1),p):(pe(p),null);case 22:case 23:return rt(),P=p.memoizedState!==null,e!==null&&e.memoizedState!==null!==P&&(p.flags|=8192),P&&(p.mode&1)!==0?(ge&1073741824)!==0&&(pe(p),p.subtreeFlags&6&&(p.flags|=8192)):pe(p),null;case 24:return null;case 25:return null}throw Error(s(156,p.tag))}function g4(e,p){switch(za(p),p.tag){case 1:return Be(p.type)&&or(),e=p.flags,e&65536?(p.flags=e&-65537|128,p):null;case 3:return gn(),z(oe),z(Pe),Va(),e=p.flags,(e&65536)!==0&&(e&128)===0?(p.flags=e&-65537|128,p):null;case 5:return Ua(p),null;case 13:if(z(L),e=p.memoizedState,e!==null&&e.dehydrated!==null){if(p.alternate===null)throw Error(s(340));Bn()}return e=p.flags,e&65536?(p.flags=e&-65537|128,p):null;case 19:return z(L),null;case 4:return gn(),null;case 10:return Ma(p.type._context),null;case 22:case 23:return rt(),null;case 24:return null;default:return null}}var jP=!1,ne=!1,s4=typeof WeakSet=="function"?WeakSet:Set,w=null;function nn(e,p){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(P){G(e,p,P)}else n.current=null}function Ba(e,p,n){try{n()}catch(P){G(e,p,P)}}var zi=!1;function k4(e,p){if(Y1=dr,e=E2(),Fa(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var P=n.getSelection&&n.getSelection();if(P&&P.rangeCount!==0){n=P.anchorNode;var r=P.anchorOffset,a=P.focusNode;P=P.focusOffset;try{n.nodeType,a.nodeType}catch{n=null;break e}var t=0,i=-1,d=-1,c=0,B=0,g=e,b=null;p:for(;;){for(var u;g!==n||r!==0&&g.nodeType!==3||(i=t+r),g!==a||P!==0&&g.nodeType!==3||(d=t+P),g.nodeType===3&&(t+=g.nodeValue.length),(u=g.firstChild)!==null;)b=g,g=u;for(;;){if(g===e)break p;if(b===n&&++c===r&&(i=t),b===a&&++B===P&&(d=t),(u=g.nextSibling)!==null)break;g=b,b=g.parentNode}g=u}n=i===-1||d===-1?null:{start:i,end:d}}else n=null}n=n||{start:0,end:0}}else n=null;for(X1={focusedElem:e,selectionRange:n},dr=!1,w=p;w!==null;)if(p=w,e=p.child,(p.subtreeFlags&1028)!==0&&e!==null)e.return=p,w=e;else for(;w!==null;){p=w;try{var f=p.alternate;if((p.flags&1024)!==0)switch(p.tag){case 0:case 11:case 15:break;case 1:if(f!==null){var R=f.memoizedProps,E=f.memoizedState,l=p.stateNode,N=l.getSnapshotBeforeUpdate(p.elementType===p.type?R:Oe(p.type,R),E);l.__reactInternalSnapshotBeforeUpdate=N}break;case 3:var o=p.stateNode.containerInfo;o.nodeType===1?o.textContent="":o.nodeType===9&&o.documentElement&&o.removeChild(o.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(s(163))}}catch(k){G(p,p.return,k)}if(e=p.sibling,e!==null){e.return=p.return,w=e;break}w=p.return}return f=zi,zi=!1,f}function jn(e,p,n){var P=p.updateQueue;if(P=P!==null?P.lastEffect:null,P!==null){var r=P=P.next;do{if((r.tag&e)===e){var a=r.destroy;r.destroy=void 0,a!==void 0&&Ba(p,n,a)}r=r.next}while(r!==P)}}function Wr(e,p){if(p=p.updateQueue,p=p!==null?p.lastEffect:null,p!==null){var n=p=p.next;do{if((n.tag&e)===e){var P=n.create;n.destroy=P()}n=n.next}while(n!==p)}}function ba(e){var p=e.ref;if(p!==null){var n=e.stateNode;e.tag,e=n,typeof p=="function"?p(e):p.current=e}}function v3(e){var p=e.alternate;p!==null&&(e.alternate=null,v3(p)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(p=e.stateNode,p!==null&&(delete p[Te],delete p[rP],delete p[ea],delete p[JN],delete p[e4])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function O3(e){return e.tag===5||e.tag===3||e.tag===4}function Ti(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||O3(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function ga(e,p,n){var P=e.tag;if(P===5||P===6)e=e.stateNode,p?n.nodeType===8?n.parentNode.insertBefore(e,p):n.insertBefore(e,p):(n.nodeType===8?(p=n.parentNode,p.insertBefore(e,n)):(p=n,p.appendChild(e)),n=n._reactRootContainer,n!=null||p.onclick!==null||(p.onclick=lr));else if(P!==4&&(e=e.child,e!==null))for(ga(e,p,n),e=e.sibling;e!==null;)ga(e,p,n),e=e.sibling}function sa(e,p,n){var P=e.tag;if(P===5||P===6)e=e.stateNode,p?n.insertBefore(e,p):n.appendChild(e);else if(P!==4&&(e=e.child,e!==null))for(sa(e,p,n),e=e.sibling;e!==null;)sa(e,p,n),e=e.sibling}var Y=null,Se=!1;function rp(e,p,n){for(n=n.child;n!==null;)S3(e,p,n),n=n.sibling}function S3(e,p,n){if(Le&&typeof Le.onCommitFiberUnmount=="function")try{Le.onCommitFiberUnmount(yr,n)}catch{}switch(n.tag){case 5:ne||nn(n,p);case 6:var P=Y,r=Se;Y=null,rp(e,p,n),Y=P,Se=r,Y!==null&&(Se?(e=Y,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):Y.removeChild(n.stateNode));break;case 18:Y!==null&&(Se?(e=Y,n=n.stateNode,e.nodeType===8?f1(e.parentNode,n):e.nodeType===1&&f1(e,n),Jn(e)):f1(Y,n.stateNode));break;case 4:P=Y,r=Se,Y=n.stateNode.containerInfo,Se=!0,rp(e,p,n),Y=P,Se=r;break;case 0:case 11:case 14:case 15:if(!ne&&(P=n.updateQueue,P!==null&&(P=P.lastEffect,P!==null))){r=P=P.next;do{var a=r,t=a.destroy;a=a.tag,t!==void 0&&((a&2)!==0||(a&4)!==0)&&Ba(n,p,t),r=r.next}while(r!==P)}rp(e,p,n);break;case 1:if(!ne&&(nn(n,p),P=n.stateNode,typeof P.componentWillUnmount=="function"))try{P.props=n.memoizedProps,P.state=n.memoizedState,P.componentWillUnmount()}catch(i){G(n,p,i)}rp(e,p,n);break;case 21:rp(e,p,n);break;case 22:n.mode&1?(ne=(P=ne)||n.memoizedState!==null,rp(e,p,n),ne=P):rp(e,p,n);break;default:rp(e,p,n)}}function Li(e){var p=e.updateQueue;if(p!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new s4),p.forEach(function(P){var r=m4.bind(null,e,P);n.has(P)||(n.add(P),P.then(r,r))})}}function ve(e,p){var n=p.deletions;if(n!==null)for(var P=0;P<n.length;P++){var r=n[P];try{var a=e,t=p,i=t;e:for(;i!==null;){switch(i.tag){case 5:Y=i.stateNode,Se=!1;break e;case 3:Y=i.stateNode.containerInfo,Se=!0;break e;case 4:Y=i.stateNode.containerInfo,Se=!0;break e}i=i.return}if(Y===null)throw Error(s(160));S3(a,t,r),Y=null,Se=!1;var d=r.alternate;d!==null&&(d.return=null),r.return=null}catch(c){G(r,p,c)}}if(p.subtreeFlags&12854)for(p=p.child;p!==null;)I3(p,e),p=p.sibling}function I3(e,p){var n=e.alternate,P=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(ve(p,e),_e(e),P&4){try{jn(3,e,e.return),Wr(3,e)}catch(R){G(e,e.return,R)}try{jn(5,e,e.return)}catch(R){G(e,e.return,R)}}break;case 1:ve(p,e),_e(e),P&512&&n!==null&&nn(n,n.return);break;case 5:if(ve(p,e),_e(e),P&512&&n!==null&&nn(n,n.return),e.flags&32){var r=e.stateNode;try{$n(r,"")}catch(R){G(e,e.return,R)}}if(P&4&&(r=e.stateNode,r!=null)){var a=e.memoizedProps,t=n!==null?n.memoizedProps:a,i=e.type,d=e.updateQueue;if(e.updateQueue=null,d!==null)try{i==="input"&&a.type==="radio"&&a.name!=null&&e2(r,a),L1(i,t);var c=L1(i,a);for(t=0;t<d.length;t+=2){var B=d[t],g=d[t+1];B==="style"?a2(r,g):B==="dangerouslySetInnerHTML"?P2(r,g):B==="children"?$n(r,g):Qa(r,B,g,c)}switch(i){case"input":W1(r,a);break;case"textarea":p2(r,a);break;case"select":var b=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!a.multiple;var u=a.value;u!=null?rn(r,!!a.multiple,u,!1):b!==!!a.multiple&&(a.defaultValue!=null?rn(r,!!a.multiple,a.defaultValue,!0):rn(r,!!a.multiple,a.multiple?[]:"",!1))}r[rP]=a}catch(R){G(e,e.return,R)}}break;case 6:if(ve(p,e),_e(e),P&4){if(e.stateNode===null)throw Error(s(162));r=e.stateNode,a=e.memoizedProps;try{r.nodeValue=a}catch(R){G(e,e.return,R)}}break;case 3:if(ve(p,e),_e(e),P&4&&n!==null&&n.memoizedState.isDehydrated)try{Jn(p.containerInfo)}catch(R){G(e,e.return,R)}break;case 4:ve(p,e),_e(e);break;case 13:ve(p,e),_e(e),r=e.child,r.flags&8192&&(a=r.memoizedState!==null,r.stateNode.isHidden=a,!a||r.alternate!==null&&r.alternate.memoizedState!==null||(nt=A())),P&4&&Li(e);break;case 22:if(B=n!==null&&n.memoizedState!==null,e.mode&1?(ne=(c=ne)||B,ve(p,e),ne=c):ve(p,e),_e(e),P&8192){if(c=e.memoizedState!==null,(e.stateNode.isHidden=c)&&!B&&(e.mode&1)!==0)for(w=e,B=e.child;B!==null;){for(g=w=B;w!==null;){switch(b=w,u=b.child,b.tag){case 0:case 11:case 14:case 15:jn(4,b,b.return);break;case 1:nn(b,b.return);var f=b.stateNode;if(typeof f.componentWillUnmount=="function"){P=b,n=b.return;try{p=P,f.props=p.memoizedProps,f.state=p.memoizedState,f.componentWillUnmount()}catch(R){G(P,n,R)}}break;case 5:nn(b,b.return);break;case 22:if(b.memoizedState!==null){Mi(g);continue}}u!==null?(u.return=b,w=u):Mi(g)}B=B.sibling}e:for(B=null,g=e;;){if(g.tag===5){if(B===null){B=g;try{r=g.stateNode,c?(a=r.style,typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"):(i=g.stateNode,d=g.memoizedProps.style,t=d!=null&&d.hasOwnProperty("display")?d.display:null,i.style.display=r2("display",t))}catch(R){G(e,e.return,R)}}}else if(g.tag===6){if(B===null)try{g.stateNode.nodeValue=c?"":g.memoizedProps}catch(R){G(e,e.return,R)}}else if((g.tag!==22&&g.tag!==23||g.memoizedState===null||g===e)&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===e)break e;for(;g.sibling===null;){if(g.return===null||g.return===e)break e;B===g&&(B=null),g=g.return}B===g&&(B=null),g.sibling.return=g.return,g=g.sibling}}break;case 19:ve(p,e),_e(e),P&4&&Li(e);break;case 21:break;default:ve(p,e),_e(e)}}function _e(e){var p=e.flags;if(p&2){try{e:{for(var n=e.return;n!==null;){if(O3(n)){var P=n;break e}n=n.return}throw Error(s(160))}switch(P.tag){case 5:var r=P.stateNode;P.flags&32&&($n(r,""),P.flags&=-33);var a=Ti(e);sa(e,a,r);break;case 3:case 4:var t=P.stateNode.containerInfo,i=Ti(e);ga(e,i,t);break;default:throw Error(s(161))}}catch(d){G(e,e.return,d)}e.flags&=-3}p&4096&&(e.flags&=-4097)}function u4(e,p,n){w=e,E3(e,p,n)}function E3(e,p,n){for(var P=(e.mode&1)!==0;w!==null;){var r=w,a=r.child;if(r.tag===22&&P){var t=r.memoizedState!==null||jP;if(!t){var i=r.alternate,d=i!==null&&i.memoizedState!==null||ne;i=jP;var c=ne;if(jP=t,(ne=d)&&!c)for(w=r;w!==null;)t=w,d=t.child,t.tag===22&&t.memoizedState!==null?Gi(r):d!==null?(d.return=t,w=d):Gi(r);for(;a!==null;)w=a,E3(a,p,n),a=a.sibling;w=r,jP=i,ne=c}Di(e,p,n)}else(r.subtreeFlags&8772)!==0&&a!==null?(a.return=r,w=a):Di(e,p,n)}}function Di(e){for(;w!==null;){var p=w;if((p.flags&8772)!==0){var n=p.alternate;try{if((p.flags&8772)!==0)switch(p.tag){case 0:case 11:case 15:ne||Wr(5,p);break;case 1:var P=p.stateNode;if(p.flags&4&&!ne)if(n===null)P.componentDidMount();else{var r=p.elementType===p.type?n.memoizedProps:Oe(p.type,n.memoizedProps);P.componentDidUpdate(r,n.memoizedState,P.__reactInternalSnapshotBeforeUpdate)}var a=p.updateQueue;a!==null&&qi(p,a,P);break;case 3:var t=p.updateQueue;if(t!==null){if(n=null,p.child!==null)switch(p.child.tag){case 5:n=p.child.stateNode;break;case 1:n=p.child.stateNode}qi(p,t,n)}break;case 5:var i=p.stateNode;if(n===null&&p.flags&4){n=i;var d=p.memoizedProps;switch(p.type){case"button":case"input":case"select":case"textarea":d.autoFocus&&n.focus();break;case"img":d.src&&(n.src=d.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(p.memoizedState===null){var c=p.alternate;if(c!==null){var B=c.memoizedState;if(B!==null){var g=B.dehydrated;g!==null&&Jn(g)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(s(163))}ne||p.flags&512&&ba(p)}catch(b){G(p,p.return,b)}}if(p===e){w=null;break}if(n=p.sibling,n!==null){n.return=p.return,w=n;break}w=p.return}}function Mi(e){for(;w!==null;){var p=w;if(p===e){w=null;break}var n=p.sibling;if(n!==null){n.return=p.return,w=n;break}w=p.return}}function Gi(e){for(;w!==null;){var p=w;try{switch(p.tag){case 0:case 11:case 15:var n=p.return;try{Wr(4,p)}catch(d){G(p,n,d)}break;case 1:var P=p.stateNode;if(typeof P.componentDidMount=="function"){var r=p.return;try{P.componentDidMount()}catch(d){G(p,r,d)}}var a=p.return;try{ba(p)}catch(d){G(p,a,d)}break;case 5:var t=p.return;try{ba(p)}catch(d){G(p,t,d)}}}catch(d){G(p,p.return,d)}if(p===e){w=null;break}var i=p.sibling;if(i!==null){i.return=p.return,w=i;break}w=p.return}}var f4=Math.ceil,hr=Ze.ReactCurrentDispatcher,et=Ze.ReactCurrentOwner,qe=Ze.ReactCurrentBatchConfig,S=0,$=null,j=null,X=0,ge=0,Pn=hp(0),V=0,cP=null,Fp=0,Fr=0,pt=0,Un=null,ce=null,nt=0,kn=1/0,Ge=null,Qr=!1,ka=null,sp=null,UP=!1,cp=null,Kr=0,Vn=0,ua=null,er=-1,pr=0;function te(){return(S&6)!==0?A():er!==-1?er:er=A()}function kp(e){return(e.mode&1)===0?1:(S&2)!==0&&X!==0?X&-X:n4.transition!==null?(pr===0&&(pr=k2()),pr):(e=C,e!==0||(e=window.event,e=e===void 0?16:K2(e.type)),e)}function Ce(e,p,n,P){if(50<Vn)throw Vn=0,ua=null,Error(s(185));lP(e,n,P),((S&2)===0||e!==$)&&(e===$&&((S&2)===0&&(Fr|=n),V===4&&dp(e,X)),be(e,P),n===1&&S===0&&(p.mode&1)===0&&(kn=A()+500,Ir&&Qp()))}function be(e,p){var n=e.callbackNode;rN(e,p);var P=ir(e,e===$?X:0);if(P===0)n!==null&&Xt(n),e.callbackNode=null,e.callbackPriority=0;else if(p=P&-P,e.callbackPriority!==p){if(n!=null&&Xt(n),p===1)e.tag===0?p4(Ai.bind(null,e)):G2(Ai.bind(null,e)),XN(function(){(S&6)===0&&Qp()}),n=null;else{switch(u2(P)){case 1:n=xa;break;case 4:n=g2;break;case 16:n=tr;break;case 536870912:n=s2;break;default:n=tr}n=D3(n,C3.bind(null,e))}e.callbackPriority=p,e.callbackNode=n}}function C3(e,p){if(er=-1,pr=0,(S&6)!==0)throw Error(s(327));var n=e.callbackNode;if(cn()&&e.callbackNode!==n)return null;var P=ir(e,e===$?X:0);if(P===0)return null;if((P&30)!==0||(P&e.expiredLanes)!==0||p)p=qr(e,P);else{p=P;var r=S;S|=2;var a=F3();($!==e||X!==p)&&(Ge=null,kn=A()+500,Sp(e,p));do try{h4();break}catch(i){W3(e,i)}while(!0);Da(),hr.current=a,S=r,j!==null?p=0:($=null,X=0,p=V)}if(p!==0){if(p===2&&(r=j1(e),r!==0&&(P=r,p=fa(e,r))),p===1)throw n=cP,Sp(e,0),dp(e,P),be(e,A()),n;if(p===6)dp(e,P);else{if(r=e.current.alternate,(P&30)===0&&!R4(r)&&(p=qr(e,P),p===2&&(a=j1(e),a!==0&&(P=a,p=fa(e,a))),p===1))throw n=cP,Sp(e,0),dp(e,P),be(e,A()),n;switch(e.finishedWork=r,e.finishedLanes=P,p){case 0:case 1:throw Error(s(345));case 2:yp(e,ce,Ge);break;case 3:if(dp(e,P),(P&130023424)===P&&(p=nt+500-A(),10<p)){if(ir(e,0)!==0)break;if(r=e.suspendedLanes,(r&P)!==P){te(),e.pingedLanes|=e.suspendedLanes&r;break}e.timeoutHandle=J1(yp.bind(null,e,ce,Ge),p);break}yp(e,ce,Ge);break;case 4:if(dp(e,P),(P&4194240)===P)break;for(p=e.eventTimes,r=-1;0<P;){var t=31-Ee(P);a=1<<t,t=p[t],t>r&&(r=t),P&=~a}if(P=r,P=A()-P,P=(120>P?120:480>P?480:1080>P?1080:1920>P?1920:3e3>P?3e3:4320>P?4320:1960*f4(P/1960))-P,10<P){e.timeoutHandle=J1(yp.bind(null,e,ce,Ge),P);break}yp(e,ce,Ge);break;case 5:yp(e,ce,Ge);break;default:throw Error(s(329))}}}return be(e,A()),e.callbackNode===n?C3.bind(null,e):null}function fa(e,p){var n=Un;return e.current.memoizedState.isDehydrated&&(Sp(e,p).flags|=256),e=qr(e,p),e!==2&&(p=ce,ce=n,p!==null&&Ra(p)),e}function Ra(e){ce===null?ce=e:ce.push.apply(ce,e)}function R4(e){for(var p=e;;){if(p.flags&16384){var n=p.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var P=0;P<n.length;P++){var r=n[P],a=r.getSnapshot;r=r.value;try{if(!We(a(),r))return!1}catch{return!1}}}if(n=p.child,p.subtreeFlags&16384&&n!==null)n.return=p,p=n;else{if(p===e)break;for(;p.sibling===null;){if(p.return===null||p.return===e)return!0;p=p.return}p.sibling.return=p.return,p=p.sibling}}return!0}function dp(e,p){for(p&=~pt,p&=~Fr,e.suspendedLanes|=p,e.pingedLanes&=~p,e=e.expirationTimes;0<p;){var n=31-Ee(p),P=1<<n;e[n]=-1,p&=~P}}function Ai(e){if((S&6)!==0)throw Error(s(327));cn();var p=ir(e,0);if((p&1)===0)return be(e,A()),null;var n=qr(e,p);if(e.tag!==0&&n===2){var P=j1(e);P!==0&&(p=P,n=fa(e,P))}if(n===1)throw n=cP,Sp(e,0),dp(e,p),be(e,A()),n;if(n===6)throw Error(s(345));return e.finishedWork=e.current.alternate,e.finishedLanes=p,yp(e,ce,Ge),be(e,A()),null}function Pt(e,p){var n=S;S|=1;try{return e(p)}finally{S=n,S===0&&(kn=A()+500,Ir&&Qp())}}function _p(e){cp!==null&&cp.tag===0&&(S&6)===0&&cn();var p=S;S|=1;var n=qe.transition,P=C;try{if(qe.transition=null,C=1,e)return e()}finally{C=P,qe.transition=n,S=p,(S&6)===0&&Qp()}}function rt(){ge=Pn.current,z(Pn)}function Sp(e,p){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,YN(n)),j!==null)for(n=j.return;n!==null;){var P=n;switch(za(P),P.tag){case 1:P=P.type.childContextTypes,P!=null&&or();break;case 3:gn(),z(oe),z(Pe),Va();break;case 5:Ua(P);break;case 4:gn();break;case 13:z(L);break;case 19:z(L);break;case 10:Ma(P.type._context);break;case 22:case 23:rt()}n=n.return}if($=e,j=e=up(e.current,null),X=ge=p,V=0,cP=null,pt=Fr=Fp=0,ce=Un=null,vp!==null){for(p=0;p<vp.length;p++)if(n=vp[p],P=n.interleaved,P!==null){n.interleaved=null;var r=P.next,a=n.pending;if(a!==null){var t=a.next;a.next=r,P.next=t}n.pending=P}vp=null}return e}function W3(e,p){do{var n=j;try{if(Da(),XP.current=wr,Rr){for(var P=D.memoizedState;P!==null;){var r=P.queue;r!==null&&(r.pending=null),P=P.next}Rr=!1}if(Wp=0,H=U=D=null,An=!1,iP=0,et.current=null,n===null||n.return===null){V=1,cP=p,j=null;break}e:{var a=e,t=n.return,i=n,d=p;if(p=X,i.flags|=32768,d!==null&&typeof d=="object"&&typeof d.then=="function"){var c=d,B=i,g=B.tag;if((B.mode&1)===0&&(g===0||g===11||g===15)){var b=B.alternate;b?(B.updateQueue=b.updateQueue,B.memoizedState=b.memoizedState,B.lanes=b.lanes):(B.updateQueue=null,B.memoizedState=null)}var u=Si(t);if(u!==null){u.flags&=-257,Ii(u,t,i,a,p),u.mode&1&&Oi(a,c,p),p=u,d=c;var f=p.updateQueue;if(f===null){var R=new Set;R.add(d),p.updateQueue=R}else f.add(d);break e}else{if((p&1)===0){Oi(a,c,p),at();break e}d=Error(s(426))}}else if(T&&i.mode&1){var E=Si(t);if(E!==null){(E.flags&65536)===0&&(E.flags|=256),Ii(E,t,i,a,p),Ta(sn(d,i));break e}}a=d=sn(d,i),V!==4&&(V=2),Un===null?Un=[a]:Un.push(a),a=t;do{switch(a.tag){case 3:a.flags|=65536,p&=-p,a.lanes|=p;var l=u3(a,d,p);Ki(a,l);break e;case 1:i=d;var N=a.type,o=a.stateNode;if((a.flags&128)===0&&(typeof N.getDerivedStateFromError=="function"||o!==null&&typeof o.componentDidCatch=="function"&&(sp===null||!sp.has(o)))){a.flags|=65536,p&=-p,a.lanes|=p;var k=f3(a,i,p);Ki(a,k);break e}}a=a.return}while(a!==null)}z3(n)}catch(h){p=h,j===n&&n!==null&&(j=n=n.return);continue}break}while(!0)}function F3(){var e=hr.current;return hr.current=wr,e===null?wr:e}function at(){(V===0||V===3||V===2)&&(V=4),$===null||(Fp&268435455)===0&&(Fr&268435455)===0||dp($,X)}function qr(e,p){var n=S;S|=2;var P=F3();($!==e||X!==p)&&(Ge=null,Sp(e,p));do try{w4();break}catch(r){W3(e,r)}while(!0);if(Da(),S=n,hr.current=P,j!==null)throw Error(s(261));return $=null,X=0,V}function w4(){for(;j!==null;)_3(j)}function h4(){for(;j!==null&&!$d();)_3(j)}function _3(e){var p=L3(e.alternate,e,ge);e.memoizedProps=e.pendingProps,p===null?z3(e):j=p,et.current=null}function z3(e){var p=e;do{var n=p.alternate;if(e=p.return,(p.flags&32768)===0){if(n=b4(n,p,ge),n!==null){j=n;return}}else{if(n=g4(n,p),n!==null){n.flags&=32767,j=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{V=6,j=null;return}}if(p=p.sibling,p!==null){j=p;return}j=p=e}while(p!==null);V===0&&(V=5)}function yp(e,p,n){var P=C,r=qe.transition;try{qe.transition=null,C=1,Q4(e,p,n,P)}finally{qe.transition=r,C=P}return null}function Q4(e,p,n,P){do cn();while(cp!==null);if((S&6)!==0)throw Error(s(327));n=e.finishedWork;var r=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(s(177));e.callbackNode=null,e.callbackPriority=0;var a=n.lanes|n.childLanes;if(aN(e,a),e===$&&(j=$=null,X=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||UP||(UP=!0,D3(tr,function(){return cn(),null})),a=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||a){a=qe.transition,qe.transition=null;var t=C;C=1;var i=S;S|=4,et.current=null,k4(e,n),I3(n,e),jN(X1),dr=!!Y1,X1=Y1=null,e.current=n,u4(n,e,r),Yd(),S=i,C=t,qe.transition=a}else e.current=n;if(UP&&(UP=!1,cp=e,Kr=r),a=e.pendingLanes,a===0&&(sp=null),Jd(n.stateNode,P),be(e,A()),p!==null)for(P=e.onRecoverableError,n=0;n<p.length;n++)r=p[n],P(r.value,{componentStack:r.stack,digest:r.digest});if(Qr)throw Qr=!1,e=ka,ka=null,e;return(Kr&1)!==0&&e.tag!==0&&cn(),a=e.pendingLanes,(a&1)!==0?e===ua?Vn++:(Vn=0,ua=e):Vn=0,Qp(),null}function cn(){if(cp!==null){var e=u2(Kr),p=qe.transition,n=C;try{if(qe.transition=null,C=16>e?16:e,cp===null)var P=!1;else{if(e=cp,cp=null,Kr=0,(S&6)!==0)throw Error(s(331));var r=S;for(S|=4,w=e.current;w!==null;){var a=w,t=a.child;if((w.flags&16)!==0){var i=a.deletions;if(i!==null){for(var d=0;d<i.length;d++){var c=i[d];for(w=c;w!==null;){var B=w;switch(B.tag){case 0:case 11:case 15:jn(8,B,a)}var g=B.child;if(g!==null)g.return=B,w=g;else for(;w!==null;){B=w;var b=B.sibling,u=B.return;if(v3(B),B===c){w=null;break}if(b!==null){b.return=u,w=b;break}w=u}}}var f=a.alternate;if(f!==null){var R=f.child;if(R!==null){f.child=null;do{var E=R.sibling;R.sibling=null,R=E}while(R!==null)}}w=a}}if((a.subtreeFlags&2064)!==0&&t!==null)t.return=a,w=t;else e:for(;w!==null;){if(a=w,(a.flags&2048)!==0)switch(a.tag){case 0:case 11:case 15:jn(9,a,a.return)}var l=a.sibling;if(l!==null){l.return=a.return,w=l;break e}w=a.return}}var N=e.current;for(w=N;w!==null;){t=w;var o=t.child;if((t.subtreeFlags&2064)!==0&&o!==null)o.return=t,w=o;else e:for(t=N;w!==null;){if(i=w,(i.flags&2048)!==0)try{switch(i.tag){case 0:case 11:case 15:Wr(9,i)}}catch(h){G(i,i.return,h)}if(i===t){w=null;break e}var k=i.sibling;if(k!==null){k.return=i.return,w=k;break e}w=i.return}}if(S=r,Qp(),Le&&typeof Le.onPostCommitFiberRoot=="function")try{Le.onPostCommitFiberRoot(yr,e)}catch{}P=!0}return P}finally{C=n,qe.transition=p}}return!1}function ji(e,p,n){p=sn(n,p),p=u3(e,p,1),e=gp(e,p,1),p=te(),e!==null&&(lP(e,1,p),be(e,p))}function G(e,p,n){if(e.tag===3)ji(e,e,n);else for(;p!==null;){if(p.tag===3){ji(p,e,n);break}else if(p.tag===1){var P=p.stateNode;if(typeof p.type.getDerivedStateFromError=="function"||typeof P.componentDidCatch=="function"&&(sp===null||!sp.has(P))){e=sn(n,e),e=f3(p,e,1),p=gp(p,e,1),e=te(),p!==null&&(lP(p,1,e),be(p,e));break}}p=p.return}}function K4(e,p,n){var P=e.pingCache;P!==null&&P.delete(p),p=te(),e.pingedLanes|=e.suspendedLanes&n,$===e&&(X&n)===n&&(V===4||V===3&&(X&130023424)===X&&500>A()-nt?Sp(e,0):pt|=n),be(e,p)}function T3(e,p){p===0&&((e.mode&1)===0?p=1:(p=IP,IP<<=1,(IP&130023424)===0&&(IP=4194304)));var n=te();e=Ye(e,p),e!==null&&(lP(e,p,n),be(e,n))}function q4(e){var p=e.memoizedState,n=0;p!==null&&(n=p.retryLane),T3(e,n)}function m4(e,p){var n=0;switch(e.tag){case 13:var P=e.stateNode,r=e.memoizedState;r!==null&&(n=r.retryLane);break;case 19:P=e.stateNode;break;default:throw Error(s(314))}P!==null&&P.delete(p),T3(e,n)}var L3;L3=function(e,p,n){if(e!==null)if(e.memoizedProps!==p.pendingProps||oe.current)le=!0;else{if((e.lanes&n)===0&&(p.flags&128)===0)return le=!1,B4(e,p,n);le=(e.flags&131072)!==0}else le=!1,T&&(p.flags&1048576)!==0&&A2(p,gr,p.index);switch(p.lanes=0,p.tag){case 2:var P=p.type;JP(e,p),e=p.pendingProps;var r=on(p,Pe.current);Nn(p,n),r=$a(null,p,P,e,r,n);var a=Ya();return p.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(p.tag=1,p.memoizedState=null,p.updateQueue=null,Be(P)?(a=!0,Br(p)):a=!1,p.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Aa(p),r.updater=Cr,p.stateNode=r,r._reactInternals=p,ta(p,P,e,n),p=Na(null,p,P,!0,a,n)):(p.tag=0,T&&a&&_a(p),ae(null,p,r,n),p=p.child),p;case 16:P=p.elementType;e:{switch(JP(e,p),e=p.pendingProps,r=P._init,P=r(P._payload),p.type=P,r=p.tag=x4(P),e=Oe(P,e),r){case 0:p=da(null,p,P,e,n);break e;case 1:p=Wi(null,p,P,e,n);break e;case 11:p=Ei(null,p,P,e,n);break e;case 14:p=Ci(null,p,P,Oe(P.type,e),n);break e}throw Error(s(306,P,""))}return p;case 0:return P=p.type,r=p.pendingProps,r=p.elementType===P?r:Oe(P,r),da(e,p,P,r,n);case 1:return P=p.type,r=p.pendingProps,r=p.elementType===P?r:Oe(P,r),Wi(e,p,P,r,n);case 3:e:{if(Q3(p),e===null)throw Error(s(387));P=p.pendingProps,a=p.memoizedState,r=a.element,Y2(e,p),ur(p,P,null,n);var t=p.memoizedState;if(P=t.element,a.isDehydrated)if(a={element:P,isDehydrated:!1,cache:t.cache,pendingSuspenseBoundaries:t.pendingSuspenseBoundaries,transitions:t.transitions},p.updateQueue.baseState=a,p.memoizedState=a,p.flags&256){r=sn(Error(s(423)),p),p=Fi(e,p,P,n,r);break e}else if(P!==r){r=sn(Error(s(424)),p),p=Fi(e,p,P,n,r);break e}else for(se=bp(p.stateNode.containerInfo.firstChild),ke=p,T=!0,Ie=null,n=H2(p,null,P,n),p.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Bn(),P===r){p=Xe(e,p,n);break e}ae(e,p,P,n)}p=p.child}return p;case 5:return X2(p),e===null&&Pa(p),P=p.type,r=p.pendingProps,a=e!==null?e.memoizedProps:null,t=r.children,Z1(P,r)?t=null:a!==null&&Z1(P,a)&&(p.flags|=32),h3(e,p),ae(e,p,t,n),p.child;case 6:return e===null&&Pa(p),null;case 13:return K3(e,p,n);case 4:return ja(p,p.stateNode.containerInfo),P=p.pendingProps,e===null?p.child=bn(p,null,P,n):ae(e,p,P,n),p.child;case 11:return P=p.type,r=p.pendingProps,r=p.elementType===P?r:Oe(P,r),Ei(e,p,P,r,n);case 7:return ae(e,p,p.pendingProps,n),p.child;case 8:return ae(e,p,p.pendingProps.children,n),p.child;case 12:return ae(e,p,p.pendingProps.children,n),p.child;case 10:e:{if(P=p.type._context,r=p.pendingProps,a=p.memoizedProps,t=r.value,F(sr,P._currentValue),P._currentValue=t,a!==null)if(We(a.value,t)){if(a.children===r.children&&!oe.current){p=Xe(e,p,n);break e}}else for(a=p.child,a!==null&&(a.return=p);a!==null;){var i=a.dependencies;if(i!==null){t=a.child;for(var d=i.firstContext;d!==null;){if(d.context===P){if(a.tag===1){d=Ve(-1,n&-n),d.tag=2;var c=a.updateQueue;if(c!==null){c=c.shared;var B=c.pending;B===null?d.next=d:(d.next=B.next,B.next=d),c.pending=d}}a.lanes|=n,d=a.alternate,d!==null&&(d.lanes|=n),ra(a.return,n,p),i.lanes|=n;break}d=d.next}}else if(a.tag===10)t=a.type===p.type?null:a.child;else if(a.tag===18){if(t=a.return,t===null)throw Error(s(341));t.lanes|=n,i=t.alternate,i!==null&&(i.lanes|=n),ra(t,n,p),t=a.sibling}else t=a.child;if(t!==null)t.return=a;else for(t=a;t!==null;){if(t===p){t=null;break}if(a=t.sibling,a!==null){a.return=t.return,t=a;break}t=t.return}a=t}ae(e,p,r.children,n),p=p.child}return p;case 9:return r=p.type,P=p.pendingProps.children,Nn(p,n),r=me(r),P=P(r),p.flags|=1,ae(e,p,P,n),p.child;case 14:return P=p.type,r=Oe(P,p.pendingProps),r=Oe(P.type,r),Ci(e,p,P,r,n);case 15:return R3(e,p,p.type,p.pendingProps,n);case 17:return P=p.type,r=p.pendingProps,r=p.elementType===P?r:Oe(P,r),JP(e,p),p.tag=1,Be(P)?(e=!0,Br(p)):e=!1,Nn(p,n),k3(p,P,r),ta(p,P,r,n),Na(null,p,P,!0,e,n);case 19:return q3(e,p,n);case 22:return w3(e,p,n)}throw Error(s(156,p.tag))};function D3(e,p){return b2(e,p)}function y4(e,p,n,P){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=p,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=P,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ke(e,p,n,P){return new y4(e,p,n,P)}function tt(e){return e=e.prototype,!(!e||!e.isReactComponent)}function x4(e){if(typeof e=="function")return tt(e)?1:0;if(e!=null){if(e=e.$$typeof,e===qa)return 11;if(e===ma)return 14}return 2}function up(e,p){var n=e.alternate;return n===null?(n=Ke(e.tag,p,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=p,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,p=e.dependencies,n.dependencies=p===null?null:{lanes:p.lanes,firstContext:p.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function nr(e,p,n,P,r,a){var t=2;if(P=e,typeof e=="function")tt(e)&&(t=1);else if(typeof e=="string")t=5;else e:switch(e){case Vp:return Ip(n.children,r,a,p);case Ka:t=8,r|=8;break;case O1:return e=Ke(12,n,p,r|2),e.elementType=O1,e.lanes=a,e;case S1:return e=Ke(13,n,p,r),e.elementType=S1,e.lanes=a,e;case I1:return e=Ke(19,n,p,r),e.elementType=I1,e.lanes=a,e;case Xi:return _r(n,r,a,p);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case $i:t=10;break e;case Yi:t=9;break e;case qa:t=11;break e;case ma:t=14;break e;case ap:t=16,P=null;break e}throw Error(s(130,e==null?e:typeof e,""))}return p=Ke(t,n,p,r),p.elementType=e,p.type=P,p.lanes=a,p}function Ip(e,p,n,P){return e=Ke(7,e,P,p),e.lanes=n,e}function _r(e,p,n,P){return e=Ke(22,e,P,p),e.elementType=Xi,e.lanes=n,e.stateNode={isHidden:!1},e}function y1(e,p,n){return e=Ke(6,e,null,p),e.lanes=n,e}function x1(e,p,n){return p=Ke(4,e.children!==null?e.children:[],e.key,p),p.lanes=n,p.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},p}function v4(e,p,n,P,r){this.tag=p,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=l1(0),this.expirationTimes=l1(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=l1(0),this.identifierPrefix=P,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function it(e,p,n,P,r,a,t,i,d){return e=new v4(e,p,n,i,d),p===1?(p=1,a===!0&&(p|=8)):p=0,a=Ke(3,null,null,p),e.current=a,a.stateNode=e,a.memoizedState={element:P,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Aa(a),e}function O4(e,p,n){var P=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Up,key:P==null?null:""+P,children:e,containerInfo:p,implementation:n}}function M3(e){if(!e)return Rp;e=e._reactInternals;e:{if(Tp(e)!==e||e.tag!==1)throw Error(s(170));var p=e;do{switch(p.tag){case 3:p=p.stateNode.context;break e;case 1:if(Be(p.type)){p=p.stateNode.__reactInternalMemoizedMergedChildContext;break e}}p=p.return}while(p!==null);throw Error(s(171))}if(e.tag===1){var n=e.type;if(Be(n))return M2(e,n,p)}return p}function G3(e,p,n,P,r,a,t,i,d){return e=it(n,P,!0,e,r,a,t,i,d),e.context=M3(null),n=e.current,P=te(),r=kp(n),a=Ve(P,r),a.callback=p!=null?p:null,gp(n,a,r),e.current.lanes=r,lP(e,r,P),be(e,P),e}function zr(e,p,n,P){var r=p.current,a=te(),t=kp(r);return n=M3(n),p.context===null?p.context=n:p.pendingContext=n,p=Ve(a,t),p.payload={element:e},P=P===void 0?null:P,P!==null&&(p.callback=P),e=gp(r,p,t),e!==null&&(Ce(e,r,t,a),YP(e,r,t)),t}function mr(e){return e=e.current,e.child?(e.child.tag===5,e.child.stateNode):null}function Ui(e,p){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<p?n:p}}function dt(e,p){Ui(e,p),(e=e.alternate)&&Ui(e,p)}function S4(){return null}var A3=typeof reportError=="function"?reportError:function(e){console.error(e)};function Nt(e){this._internalRoot=e}Tr.prototype.render=Nt.prototype.render=function(e){var p=this._internalRoot;if(p===null)throw Error(s(409));zr(e,p,null,null)};Tr.prototype.unmount=Nt.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var p=e.containerInfo;_p(function(){zr(null,e,null,null)}),p[$e]=null}};function Tr(e){this._internalRoot=e}Tr.prototype.unstable_scheduleHydration=function(e){if(e){var p=w2();e={blockedOn:null,target:e,priority:p};for(var n=0;n<ip.length&&p!==0&&p<ip[n].priority;n++);ip.splice(n,0,e),n===0&&Q2(e)}};function ct(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Lr(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Vi(){}function I4(e,p,n,P,r){if(r){if(typeof P=="function"){var a=P;P=function(){var c=mr(t);a.call(c)}}var t=G3(p,P,e,0,null,!1,!1,"",Vi);return e._reactRootContainer=t,e[$e]=t.current,nP(e.nodeType===8?e.parentNode:e),_p(),t}for(;r=e.lastChild;)e.removeChild(r);if(typeof P=="function"){var i=P;P=function(){var c=mr(d);i.call(c)}}var d=it(e,0,!1,null,null,!1,!1,"",Vi);return e._reactRootContainer=d,e[$e]=d.current,nP(e.nodeType===8?e.parentNode:e),_p(function(){zr(p,d,n,P)}),d}function Dr(e,p,n,P,r){var a=n._reactRootContainer;if(a){var t=a;if(typeof r=="function"){var i=r;r=function(){var d=mr(t);i.call(d)}}zr(p,t,e,r)}else t=I4(n,p,e,r,P);return mr(t)}f2=function(e){switch(e.tag){case 3:var p=e.stateNode;if(p.current.memoizedState.isDehydrated){var n=_n(p.pendingLanes);n!==0&&(va(p,n|1),be(p,A()),(S&6)===0&&(kn=A()+500,Qp()))}break;case 13:_p(function(){var P=Ye(e,1);if(P!==null){var r=te();Ce(P,e,1,r)}}),dt(e,1)}};Oa=function(e){if(e.tag===13){var p=Ye(e,134217728);if(p!==null){var n=te();Ce(p,e,134217728,n)}dt(e,134217728)}};R2=function(e){if(e.tag===13){var p=kp(e),n=Ye(e,p);if(n!==null){var P=te();Ce(n,e,p,P)}dt(e,p)}};w2=function(){return C};h2=function(e,p){var n=C;try{return C=e,p()}finally{C=n}};M1=function(e,p,n){switch(p){case"input":if(W1(e,n),p=n.name,n.type==="radio"&&p!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+p)+'][type="radio"]'),p=0;p<n.length;p++){var P=n[p];if(P!==e&&P.form===e.form){var r=Sr(P);if(!r)throw Error(s(90));Ji(P),W1(P,r)}}}break;case"textarea":p2(e,n);break;case"select":p=n.value,p!=null&&rn(e,!!n.multiple,p,!1)}};d2=Pt;N2=_p;var E4={usingClientEntryPoint:!1,Events:[BP,Xp,Sr,t2,i2,Pt]},En={findFiberByHostInstance:xp,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},C4={bundleType:En.bundleType,version:En.version,rendererPackageName:En.rendererPackageName,rendererConfig:En.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Ze.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=o2(e),e===null?null:e.stateNode},findFiberByHostInstance:En.findFiberByHostInstance||S4,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__!="undefined"&&(Cn=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Cn.isDisabled&&Cn.supportsFiber))try{yr=Cn.inject(C4),Le=Cn}catch{}var Cn;Re.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=E4;Re.createPortal=function(e,p){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!ct(p))throw Error(s(200));return O4(e,p,null,n)};Re.createRoot=function(e,p){if(!ct(e))throw Error(s(299));var n=!1,P="",r=A3;return p!=null&&(p.unstable_strictMode===!0&&(n=!0),p.identifierPrefix!==void 0&&(P=p.identifierPrefix),p.onRecoverableError!==void 0&&(r=p.onRecoverableError)),p=it(e,1,!1,null,null,n,!1,P,r),e[$e]=p.current,nP(e.nodeType===8?e.parentNode:e),new Nt(p)};Re.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var p=e._reactInternals;if(p===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=o2(p),e=e===null?null:e.stateNode,e};Re.flushSync=function(e){return _p(e)};Re.hydrate=function(e,p,n){if(!Lr(p))throw Error(s(200));return Dr(null,e,p,!0,n)};Re.hydrateRoot=function(e,p,n){if(!ct(e))throw Error(s(405));var P=n!=null&&n.hydratedSources||null,r=!1,a="",t=A3;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onRecoverableError!==void 0&&(t=n.onRecoverableError)),p=G3(p,null,e,1,n!=null?n:null,r,!1,a,t),e[$e]=p.current,nP(e),P)for(e=0;e<P.length;e++)n=P[e],r=n._getVersion,r=r(n._source),p.mutableSourceEagerHydrationData==null?p.mutableSourceEagerHydrationData=[n,r]:p.mutableSourceEagerHydrationData.push(n,r);return new Tr(p)};Re.render=function(e,p,n){if(!Lr(p))throw Error(s(200));return Dr(null,e,p,!1,n)};Re.unmountComponentAtNode=function(e){if(!Lr(e))throw Error(s(40));return e._reactRootContainer?(_p(function(){Dr(null,null,e,!1,function(){e._reactRootContainer=null,e[$e]=null})}),!0):!1};Re.unstable_batchedUpdates=Pt;Re.unstable_renderSubtreeIntoContainer=function(e,p,n,P){if(!Lr(n))throw Error(s(200));if(e==null||e._reactInternals===void 0)throw Error(s(38));return Dr(e,p,n,!1,P)};Re.version="18.3.1-next-f1338f8080-20240426"});var H3=Me((oc,V3)=>{"use strict";function U3(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__=="undefined"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(U3)}catch(e){console.error(e)}}U3(),V3.exports=j3()});var Y3=Me(lt=>{"use strict";var $3=H3();lt.createRoot=$3.createRoot,lt.hydrateRoot=$3.hydrateRoot;var Bc});var Z3=Me(Mr=>{"use strict";var W4=hP(),F4=Symbol.for("react.element"),_4=Symbol.for("react.fragment"),z4=Object.prototype.hasOwnProperty,T4=W4.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,L4={key:!0,ref:!0,__self:!0,__source:!0};function X3(e,p,n){var P,r={},a=null,t=null;n!==void 0&&(a=""+n),p.key!==void 0&&(a=""+p.key),p.ref!==void 0&&(t=p.ref);for(P in p)z4.call(p,P)&&!L4.hasOwnProperty(P)&&(r[P]=p[P]);if(e&&e.defaultProps)for(P in p=e.defaultProps,p)r[P]===void 0&&(r[P]=p[P]);return{$$typeof:F4,type:e,key:a,ref:t,props:r,_owner:T4.current}}Mr.Fragment=_4;Mr.jsx=X3;Mr.jsxs=X3});var Lp=Me((sc,J3)=>{"use strict";J3.exports=Z3()});var Nd=np(Y3());var Je=np(hP()),O=np(Lp()),Kp=Je.useState,ed=Je.useMemo;function pd(e){return(0,O.jsxs)("main",{className:"page",children:[(0,O.jsxs)("header",{className:"page-head",children:[(0,O.jsx)("h1",{children:e.title}),e.summary?(0,O.jsx)("p",{className:"summary",children:e.summary}):null]}),e.children]})}function gP(e){return e.collapsible?(0,O.jsxs)("details",{className:"section collapsible",open:e.defaultOpen?!0:void 0,children:[(0,O.jsxs)("summary",{className:"section-summary",children:[(0,O.jsx)("span",{className:"chevron","aria-hidden":"true"}),(0,O.jsx)("h2",{children:e.heading})]}),(0,O.jsx)("div",{className:"section-body",children:e.children})]}):(0,O.jsxs)("section",{className:"section",children:[e.heading?(0,O.jsx)("h2",{children:e.heading}):null,(0,O.jsx)("div",{className:"section-body",children:e.children})]})}function ep(e){return(0,O.jsx)("p",{className:"text",children:e.children})}function Gr(e){return(0,O.jsxs)("div",{className:"callout callout-"+(e.tone||"info"),role:e.tone==="warning"?"alert":void 0,children:[e.lead?(0,O.jsx)("strong",{className:"callout-lead",children:e.lead}):null,(0,O.jsx)("span",{children:e.children})]})}function ot(e){return(0,O.jsx)("span",{className:"status status-"+(e.tone||"neutral"),children:e.children})}function Bt(e){let p=Je.useId();return(0,O.jsxs)("div",{className:"field",children:[e.label?(0,O.jsx)("label",{htmlFor:p,className:"field-label",children:e.label}):null,(0,O.jsx)("input",{id:p,className:"input",type:e.type||"text",inputMode:e.type==="number"?"decimal":void 0,value:e.value,placeholder:e.placeholder,onChange:n=>e.onChange(n.target.value)})]})}function nd(e){return(0,O.jsx)("button",{type:"button",className:"btn"+(e.variant==="primary"?" btn-primary":""),onClick:e.onClick,children:e.label})}function Pd(e){return(0,O.jsx)("div",{className:"segmented",role:"group",children:e.options.map(p=>(0,O.jsx)("button",{type:"button",className:"segment"+(p.value===e.value?" segment-active":""),"aria-pressed":p.value===e.value,onClick:()=>e.onChange(p.value),children:p.label},p.value))})}function rd(e){return(0,O.jsx)("div",{className:"table-wrap",children:(0,O.jsxs)("table",{className:"table",children:[(0,O.jsx)("thead",{children:(0,O.jsx)("tr",{children:e.columns.map((p,n)=>(0,O.jsx)("th",{scope:"col",children:p},n))})}),(0,O.jsx)("tbody",{children:e.rows.map((p,n)=>(0,O.jsx)("tr",{children:p.map((P,r)=>(0,O.jsx)("td",{children:P},r))},n))})]})})}function ad(e){return(0,O.jsx)("dl",{className:"props",children:e.items.map((p,n)=>(0,O.jsxs)("div",{className:"prop",children:[(0,O.jsx)("dt",{children:p.label}),(0,O.jsx)("dd",{children:p.value})]},n))})}function td(){return typeof window!="undefined"&&window.matchMedia?window.matchMedia("(prefers-color-scheme: dark)"):null}function D4(e){let p=td();return p?(p.addEventListener("change",e),()=>p.removeEventListener("change",e)):()=>{}}function M4(){let e=td();return!!e&&e.matches}function bt(){return Je.useSyncExternalStore(D4,M4,()=>!1)?{kind:"dark",border:{default:"#4A4744"},text:{primary:"#ECEAE6"}}:{kind:"light",border:{default:"#CFC9BE"},text:{primary:"#1C1B19"}}}var q=np(Lp()),G4=`Irregular opening|awkward|Na3 e5|-0.72|0|rnbqkbnr/pppp1ppp/8/4p3/8/N7/PPPPPPPP/R1BQKBNR|
Irregular opening|both-loose-gen|Nc3 d5|-0.11|0|rnbqkbnr/ppp1pppp/8/3p4/8/2N5/PPPPPPPP/R1BQKBNR|
Reti/king's-knight opening|white-awkward-gen|Nf3 Nf6|0.18|0|rnbqkb1r/pppppppp/5n2/8/8/5N2/PPPPPPPP/RNBQKB1R|
Reti/king's-knight opening|black-awkward-gen|Nf3 Nh6|1.24|0|rnbqkb1r/pppppppp/7n/8/8/5N2/PPPPPPPP/RNBQKB1R|
Reti/king's-knight opening|balanced-gen|Nf3 c5|0.39|0|rnbqkbnr/pp1ppppp/8/2p5/8/5N2/PPPPPPPP/RNBQKB1R|
Reti/king's-knight opening|balanced-gen|Nf3 d5|0.29|0|rnbqkbnr/ppp1pppp/8/3p4/8/5N2/PPPPPPPP/RNBQKB1R|
Reti/king's-knight opening|black-awkward-gen|Nf3 d6|0.52|0|rnbqkbnr/ppp1pppp/3p4/8/8/5N2/PPPPPPPP/RNBQKB1R|
Reti/king's-knight opening|balanced-gen|Nf3 e6|0.20|0|rnbqkbnr/pppp1ppp/4p3/8/8/5N2/PPPPPPPP/RNBQKB1R|
Irregular opening|both-loose-gen|Nh3 Nc6|-0.47|0|r1bqkbnr/pppppppp/2n5/8/8/7N/PPPPPPPP/RNBQKB1R|
Irregular opening|unusual|Nh3 d5|-0.56|0|rnbqkbnr/ppp1pppp/8/3p4/8/7N/PPPPPPPP/RNBQKB1R|
Irregular opening|awkward|a3 d5|0.09|0|rnbqkbnr/ppp1pppp/8/3p4/8/P7/1PPPPPPP/RNBQKBNR|
Irregular opening|unusual|a3 e5|-0.09|0|rnbqkbnr/pppp1ppp/8/4p3/8/P7/1PPPPPPP/RNBQKBNR|
Irregular opening|unusual|a4 d5|-0.16|0|rnbqkbnr/ppp1pppp/8/3p4/P7/8/1PPPPPPP/RNBQKBNR|
Irregular opening|white-awkward-gen|a4 e5|-0.18|0|rnbqkbnr/pppp1ppp/8/4p3/P7/8/1PPPPPPP/RNBQKBNR|
Irregular opening|both-loose-gen|b3 Nc6|0.15|0|r1bqkbnr/pppppppp/2n5/8/8/1P6/P1PPPPPP/RNBQKBNR|
Irregular opening|white-awkward-gen|b3 Nf6|-0.01|0|rnbqkb1r/pppppppp/5n2/8/8/1P6/P1PPPPPP/RNBQKBNR|
Irregular opening|sideline|b3 e5|-0.30|0|rnbqkbnr/pppp1ppp/8/4p3/8/1P6/P1PPPPPP/RNBQKBNR|
Irregular opening|white-awkward-gen|b4 Nf6|-0.18|0|rnbqkb1r/pppppppp/5n2/8/1P6/8/P1PPPPPP/RNBQKBNR|
Irregular opening|unusual|b4 e5|-0.32|0|rnbqkbnr/pppp1ppp/8/4p3/1P6/8/P1PPPPPP/RNBQKBNR|
Irregular opening|white-awkward-gen|c3 d5|0.17|0|rnbqkbnr/ppp1pppp/8/3p4/8/2P5/PP1PPPPP/RNBQKBNR|
Irregular opening|both-loose-gen|c3 e5|0.02|0|rnbqkbnr/pppp1ppp/8/4p3/8/2P5/PP1PPPPP/RNBQKBNR|
Irregular opening|both-loose-gen|c3 g6|0.46|0|rnbqkbnr/pppppp1p/6p1/8/8/2P5/PP1PPPPP/RNBQKBNR|
English-type|balanced-gen|c4 Nf6|0.21|0|rnbqkb1r/pppppppp/5n2/8/2P5/8/PP1PPPPP/RNBQKBNR|
English-type|black-awkward-gen|c4 b5|0.86|0|rnbqkbnr/p1pppppp/8/1p6/2P5/8/PP1PPPPP/RNBQKBNR|
English-type|mainstream|c4 c5|0.28|0|rnbqkbnr/pp1ppppp/8/2p5/2P5/8/PP1PPPPP/RNBQKBNR|
English-type|balanced-gen|c4 e5|0.00|0|rnbqkbnr/pppp1ppp/8/4p3/2P5/8/PP1PPPPP/RNBQKBNR|
English-type|balanced-gen|c4 e6|0.27|0|rnbqkbnr/pppp1ppp/4p3/8/2P5/8/PP1PPPPP/RNBQKBNR|
Irregular opening|both-loose-gen|d3 Nf6|-0.10|0|rnbqkb1r/pppppppp/5n2/8/8/3P4/PPP1PPPP/RNBQKBNR|
Irregular opening|unusual|d3 d5|-0.13|0|rnbqkbnr/ppp1pppp/8/3p4/8/3P4/PPP1PPPP/RNBQKBNR|
Irregular opening|white-awkward-gen|d3 e6|0.02|0|rnbqkbnr/pppp1ppp/4p3/8/8/3P4/PPP1PPPP/RNBQKBNR|
Indian-type|mainstream|d4 Nf6|0.30|0|rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR|
Queen's pawn game|awkward|d4 a5|0.85|0|rnbqkbnr/1ppppppp/8/p7/3P4/8/PPP1PPPP/RNBQKBNR|
Queen's pawn game|black-awkward-gen|d4 b5|1.06|0|rnbqkbnr/p1pppppp/8/1p6/3P4/8/PPP1PPPP/RNBQKBNR|
Queen's pawn game|white-awkward-gen|d4 c6|0.45|0|rnbqkbnr/pp1ppppp/2p5/8/3P4/8/PPP1PPPP/RNBQKBNR|
Queen's pawn game|balanced-gen|d4 d5|0.26|0|rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR|
Queen's pawn game|balanced-gen|d4 d6|0.62|0|rnbqkbnr/ppp1pppp/3p4/8/3P4/8/PPP1PPPP/RNBQKBNR|
Queen's pawn game|black-awkward-gen|d4 e5|1.22|0|rnbqkbnr/pppp1ppp/8/4p3/3P4/8/PPP1PPPP/RNBQKBNR|
Queen's pawn game|both-loose-gen|d4 e6|0.31|0|rnbqkbnr/pppp1ppp/4p3/8/3P4/8/PPP1PPPP/RNBQKBNR|
Queen's pawn game|mainstream|d4 f5|0.56|0|rnbqkbnr/ppppp1pp/8/5p2/3P4/8/PPP1PPPP/RNBQKBNR|
Queen's pawn game|black-awkward-gen|d4 h5|1.15|0|rnbqkbnr/ppppppp1/8/7p/3P4/8/PPP1PPPP/RNBQKBNR|
Queen's pawn game|both-loose-gen|d4 h6|0.69|0|rnbqkbnr/ppppppp1/7p/8/3P4/8/PPP1PPPP/RNBQKBNR|
Irregular opening|white-awkward-gen|e3 Nf6|0.20|0|rnbqkb1r/pppppppp/5n2/8/8/4P3/PPPP1PPP/RNBQKBNR|
Irregular opening|unusual|e3 d5|0.18|0|rnbqkbnr/ppp1pppp/8/3p4/8/4P3/PPPP1PPP/RNBQKBNR|
Irregular opening|white-awkward-gen|e3 e5|0.33|0|rnbqkbnr/pppp1ppp/8/4p3/8/4P3/PPPP1PPP/RNBQKBNR|
Irregular opening|white-awkward-gen|e3 e6|0.07|0|rnbqkbnr/pppp1ppp/4p3/8/8/4P3/PPPP1PPP/RNBQKBNR|
Irregular opening|balanced-gen|e3 g6|0.19|0|rnbqkbnr/pppppp1p/6p1/8/8/4P3/PPPP1PPP/RNBQKBNR|
Other 1.e4 defence|awkward|e4 Na6|1.19|0|r1bqkbnr/pppppppp/n7/8/4P3/8/PPPP1PPP/RNBQKBNR|
Other 1.e4 defence|unusual|e4 Nc6|0.43|0|r1bqkbnr/pppppppp/2n5/8/4P3/8/PPPP1PPP/RNBQKBNR|
Other 1.e4 defence|mainstream|e4 Nf6|0.68|0|rnbqkb1r/pppppppp/5n2/8/4P3/8/PPPP1PPP/RNBQKBNR|
Other 1.e4 defence|black-awkward-gen|e4 a5|0.89|0|rnbqkbnr/1ppppppp/8/p7/4P3/8/PPPP1PPP/RNBQKBNR|
Other 1.e4 defence|unusual|e4 a6|0.65|0|rnbqkbnr/1ppppppp/p7/8/4P3/8/PPPP1PPP/RNBQKBNR|
Other 1.e4 defence|black-awkward-gen|e4 b5|1.69|0|rnbqkbnr/p1pppppp/8/1p6/4P3/8/PPPP1PPP/RNBQKBNR|
Other 1.e4 defence|unusual|e4 b6|0.80|0|rnbqkbnr/p1pppppp/1p6/8/4P3/8/PPPP1PPP/RNBQKBNR|
Sicilian-type|balanced-gen|e4 c5|0.34|0|rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR|
Caro-Kann-type|mainstream|e4 c6|0.31|0|rnbqkbnr/pp1ppppp/2p5/8/4P3/8/PPPP1PPP/RNBQKBNR|
Other 1.e4 defence|mainstream|e4 d5|0.68|0|rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR|
Other 1.e4 defence|mainstream|e4 d6|0.42|0|rnbqkbnr/ppp1pppp/3p4/8/4P3/8/PPPP1PPP/RNBQKBNR|
Open game|white-awkward-gen|e4 e5|0.33|0|rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR|
French-type|white-awkward-gen|e4 e6|0.39|0|rnbqkbnr/pppp1ppp/4p3/8/4P3/8/PPPP1PPP/RNBQKBNR|
Other 1.e4 defence|awkward|e4 f5|1.56|0|rnbqkbnr/ppppp1pp/8/5p2/4P3/8/PPPP1PPP/RNBQKBNR|
Other 1.e4 defence|awkward|e4 f6|1.46|0|rnbqkbnr/ppppp1pp/5p2/8/4P3/8/PPPP1PPP/RNBQKBNR|
Other 1.e4 defence|awkward|e4 g5|1.91|0|rnbqkbnr/pppppp1p/8/6p1/4P3/8/PPPP1PPP/RNBQKBNR|
Other 1.e4 defence|unusual|e4 g6|0.63|0|rnbqkbnr/pppppp1p/6p1/8/4P3/8/PPPP1PPP/RNBQKBNR|
Other 1.e4 defence|awkward|e4 h5|1.22|0|rnbqkbnr/ppppppp1/8/7p/4P3/8/PPPP1PPP/RNBQKBNR|
Other 1.e4 defence|awkward|e4 h6|0.65|0|rnbqkbnr/ppppppp1/7p/8/4P3/8/PPPP1PPP/RNBQKBNR|
Irregular opening|awkward|f3 d5|-0.53|0|rnbqkbnr/ppp1pppp/8/3p4/8/5P2/PPPPP1PP/RNBQKBNR|
Irregular opening|awkward|f3 e5|-0.75|0|rnbqkbnr/pppp1ppp/8/4p3/8/5P2/PPPPP1PP/RNBQKBNR|
Irregular opening|white-awkward-gen|f4 Nf6|-0.20|0|rnbqkb1r/pppppppp/5n2/8/5P2/8/PPPPP1PP/RNBQKBNR|
Irregular opening|both-loose-gen|f4 b5|0.15|0|rnbqkbnr/p1pppppp/8/1p6/5P2/8/PPPPP1PP/RNBQKBNR|
Irregular opening|sideline|f4 d5|-0.21|0|rnbqkbnr/ppp1pppp/8/3p4/5P2/8/PPPPP1PP/RNBQKBNR|
Irregular opening|balanced-gen|g3 c5|0.28|0|rnbqkbnr/pp1ppppp/8/2p5/8/6P1/PPPPPP1P/RNBQKBNR|
Irregular opening|both-loose-gen|g3 d5|0.18|0|rnbqkbnr/ppp1pppp/8/3p4/8/6P1/PPPPPP1P/RNBQKBNR|
Irregular opening|balanced-gen|g3 e5|0.17|0|rnbqkbnr/pppp1ppp/8/4p3/8/6P1/PPPPPP1P/RNBQKBNR|
Irregular opening|black-awkward-gen|g3 g6|0.18|0|rnbqkbnr/pppppp1p/6p1/8/8/6P1/PPPPPP1P/RNBQKBNR|
Irregular opening|unusual|g4 d5|-1.17|0|rnbqkbnr/ppp1pppp/8/3p4/6P1/8/PPPPPP1P/RNBQKBNR|
Irregular opening|awkward|h3 d5|-0.01|0|rnbqkbnr/ppp1pppp/8/3p4/8/7P/PPPPPPP1/RNBQKBNR|
Irregular opening|awkward|h3 e5|-0.22|0|rnbqkbnr/pppp1ppp/8/4p3/8/7P/PPPPPPP1/RNBQKBNR|
Irregular opening|both-loose-gen|h3 g5|1.38|0|rnbqkbnr/pppppp1p/8/6p1/8/7P/PPPPPPP1/RNBQKBNR|
Irregular opening|white-awkward-gen|h4 e5|-0.38|0|rnbqkbnr/pppp1ppp/8/4p3/7P/8/PPPPPPP1/RNBQKBNR|
Irregular opening|both-loose-gen|h4 h5|0.48|0|rnbqkbnr/ppppppp1/8/7p/7P/8/PPPPPPP1/RNBQKBNR|
Irregular opening|awkward|Na3 e5 Nh3 d5|-1.22|0|rnbqkbnr/ppp2ppp/8/3pp3/8/N6N/PPPPPPPP/R1BQKB1R|
Irregular opening|both-loose-gen|Nc3 d5 d4 Be6|0.33|0|rn1qkbnr/ppp1pppp/4b3/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR|
Irregular opening|unusual|Nc3 d5 d4 Nf6|-0.08|0|rnbqkb1r/ppp1pppp/5n2/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR|
Irregular opening|both-loose-gen|Nc3 d5 g3 d4|-0.53|0|rnbqkbnr/ppp1pppp/8/8/3p4/2N3P1/PPPPPP1P/R1BQKBNR|
Reti/king's-knight opening|white-awkward-gen|Nf3 Nf6 c3 e6|0.15|0|rnbqkb1r/pppp1ppp/4pn2/8/8/2P2N2/PP1PPPPP/RNBQKB1R|
Reti/king's-knight opening|sideline|Nf3 Nf6 c4 c5|0.27|0|rnbqkb1r/pp1ppppp/5n2/2p5/2P5/5N2/PP1PPPPP/RNBQKB1R|
Reti/king's-knight opening|black-awkward-gen|Nf3 Nf6 d4 g6|0.24|0|rnbqkb1r/pppppp1p/5np1/8/3P4/5N2/PPP1PPPP/RNBQKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 Nf6 g3 c6|0.18|0|rnbqkb1r/pp1ppppp/2p2n2/8/8/5NP1/PPPPPP1P/RNBQKB1R|
Reti/king's-knight opening|black-awkward-gen|Nf3 Nh6 e4 c6|1.13|0|rnbqkb1r/pp1ppppp/2p4n/8/4P3/5N2/PPPP1PPP/RNBQKB1R|
Reti/king's-knight opening|balanced-gen|Nf3 c5 c4 g6|0.33|0|rnbqkbnr/pp1ppp1p/6p1/2p5/2P5/5N2/PP1PPPPP/RNBQKB1R|
Reti/king's-knight opening|awkward|Nf3 d5 Ng1 Nf6|-0.61|0|rnbqkb1r/ppp1pppp/5n2/3p4/8/8/PPPPPPPP/RNBQKBNR|White moved a piece out and back again
Reti/king's-knight opening|white-awkward-gen|Nf3 d5 Ng5 e5|-0.97|0|rnbqkbnr/ppp2ppp/8/3pp1N1/8/8/PPPPPPPP/RNBQKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 d5 Rg1 e6|-0.76|0|rnbqkbnr/ppp2ppp/4p3/3p4/8/5N2/PPPPPPPP/RNBQKBR1|
Reti/king's-knight opening|black-awkward-gen|Nf3 d5 c4 Nc6|1.21|0|r1bqkbnr/ppp1pppp/2n5/3p4/2P5/5N2/PP1PPPPP/RNBQKB1R|
Reti/king's-knight opening|black-awkward-gen|Nf3 d5 c4 d4|-0.01|0|rnbqkbnr/ppp1pppp/8/8/2Pp4/5N2/PP1PPPPP/RNBQKB1R|
Reti/king's-knight opening|mainstream|Nf3 d5 c4 e6|0.21|0|rnbqkbnr/ppp2ppp/4p3/3p4/2P5/5N2/PP1PPPPP/RNBQKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 d5 d4 Bf5|0.29|0|rn1qkbnr/ppp1pppp/8/3p1b2/3P4/5N2/PPP1PPPP/RNBQKB1R|
Reti/king's-knight opening|black-awkward-gen|Nf3 d5 d4 c6|0.31|0|rnbqkbnr/pp2pppp/2p5/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 d5 g3 Bf5|0.27|0|rn1qkbnr/ppp1pppp/8/3p1b2/8/5NP1/PPPPPP1P/RNBQKB1R|
Reti/king's-knight opening|balanced-gen|Nf3 d5 g3 Nf6|0.21|0|rnbqkb1r/ppp1pppp/5n2/3p4/8/5NP1/PPPPPP1P/RNBQKB1R|
Reti/king's-knight opening|balanced-gen|Nf3 d5 g3 c5|0.15|0|rnbqkbnr/pp2pppp/8/2pp4/8/5NP1/PPPPPP1P/RNBQKB1R|
Reti/king's-knight opening|black-awkward-gen|Nf3 d6 c4 e5|0.22|0|rnbqkbnr/ppp2ppp/3p4/4p3/2P5/5N2/PP1PPPPP/RNBQKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 e6 Na3 Nf6|-0.26|0|rnbqkb1r/pppp1ppp/4pn2/8/8/N4N2/PPPPPPPP/R1BQKB1R|
Reti/king's-knight opening|balanced-gen|Nf3 e6 c4 c5|0.29|0|rnbqkbnr/pp1p1ppp/4p3/2p5/2P5/5N2/PP1PPPPP/RNBQKB1R|
Reti/king's-knight opening|balanced-gen|Nf3 e6 e4 d5|0.14|0|rnbqkbnr/ppp2ppp/4p3/3p4/4P3/5N2/PPPP1PPP/RNBQKB1R|
Irregular opening|both-loose-gen|Nh3 Nc6 d4 h6|0.78|0|r1bqkbnr/ppppppp1/2n4p/8/3P4/7N/PPP1PPPP/RNBQKB1R|
Irregular opening|unusual|Nh3 d5 g3 e5|-0.72|0|rnbqkbnr/ppp2ppp/8/3pp3/8/6PN/PPPPPP1P/RNBQKB1R|
Irregular opening|awkward|a3 d5 a4 e5|-0.78|0|rnbqkbnr/ppp2ppp/8/3pp3/P7/8/1PPPPPPP/RNBQKBNR|
Irregular opening|unusual|a3 e5 c4 Nf6|0.01|0|rnbqkb1r/pppp1ppp/5n2/4p3/2P5/P7/1P1PPPPP/RNBQKBNR|
Irregular opening|both-loose-gen|a3 e5 e3 d5|-0.20|0|rnbqkbnr/ppp2ppp/8/3pp3/8/P3P3/1PPP1PPP/RNBQKBNR|
Irregular opening|unusual|a4 d5 d4 Nf6|-0.16|0|rnbqkb1r/ppp1pppp/5n2/3p4/P2P4/8/1PP1PPPP/RNBQKBNR|
Irregular opening|white-awkward-gen|a4 e5 d4 exd4|-0.64|0|rnbqkbnr/pppp1ppp/8/8/P2p4/8/1PP1PPPP/RNBQKBNR|
Irregular opening|white-awkward-gen|a4 e5 e4 Nf6|-0.08|0|rnbqkb1r/pppp1ppp/5n2/4p3/P3P3/8/1PPP1PPP/RNBQKBNR|
Irregular opening|awkward|a4 e5 h4 d5|-1.33|0|rnbqkbnr/ppp2ppp/8/3pp3/P6P/8/1PPPPPP1/RNBQKBNR|
Irregular opening|both-loose-gen|b3 Nc6 d4 e5|0.28|0|r1bqkbnr/pppp1ppp/2n5/4p3/3P4/1P6/P1P1PPPP/RNBQKBNR|
Irregular opening|white-awkward-gen|b3 Nf6 d4 c5|-0.29|0|rnbqkb1r/pp1ppppp/5n2/2p5/3P4/1P6/P1P1PPPP/RNBQKBNR|
Irregular opening|sideline|b3 e5 Bb2 Nc6|-0.25|0|r1bqkbnr/pppp1ppp/2n5/4p3/8/1P6/PBPPPPPP/RN1QKBNR|
Irregular opening|white-awkward-gen|b4 Nf6 Nf3 d6|0.04|0|rnbqkb1r/ppp1pppp/3p1n2/8/1P6/5N2/P1PPPPPP/RNBQKB1R|
Irregular opening|white-awkward-gen|b4 Nf6 a4 e5|-0.74|0|rnbqkb1r/pppp1ppp/5n2/4p3/PP6/8/2PPPPPP/RNBQKBNR|
Irregular opening|unusual|b4 e5 Bb2 Bxb4|-0.32|0|rnbqk1nr/pppp1ppp/8/4p3/1b6/8/PBPPPPPP/RN1QKBNR|
Irregular opening|white-awkward-gen|c3 d5 d4 c5|0.37|0|rnbqkbnr/pp2pppp/8/2pp4/3P4/2P5/PP2PPPP/RNBQKBNR|
Irregular opening|both-loose-gen|c3 e5 e3 Bc5|0.41|0|rnbqk1nr/pppp1ppp/8/2b1p3/8/2P1P3/PP1P1PPP/RNBQKBNR|
Irregular opening|both-loose-gen|c3 g6 e3 d6|0.20|0|rnbqkbnr/ppp1pp1p/3p2p1/8/8/2P1P3/PP1P1PPP/RNBQKBNR|
English-type|black-awkward-gen|c4 b5 cxb5 Bb7|1.20|0|rn1qkbnr/pbpppppp/8/1P6/8/8/PP1PPPPP/RNBQKBNR|
English-type|mainstream|c4 c5 Nc3 Nc6|0.25|0|r1bqkbnr/pp1ppppp/2n5/2p5/2P5/2N5/PP1PPPPP/R1BQKBNR|
English-type|both-loose-gen|c4 c5 Qa4 b6|-0.19|0|rnbqkbnr/p2ppppp/1p6/2p5/Q1P5/8/PP1PPPPP/RNB1KBNR|White brought its queen out early
English-type|sideline|c4 e5 Nc3 Nc6|0.39|0|r1bqkbnr/pppp1ppp/2n5/4p3/2P5/2N5/PP1PPPPP/R1BQKBNR|
English-type|mainstream|c4 e5 Nc3 Nf6|0.15|0|rnbqkb1r/pppp1ppp/5n2/4p3/2P5/2N5/PP1PPPPP/R1BQKBNR|
English-type|both-loose-gen|c4 e5 Nc3 Qf6|1.10|0|rnb1kbnr/pppp1ppp/5q2/4p3/2P5/2N5/PP1PPPPP/R1BQKBNR|Black brought its queen out early
English-type|both-loose-gen|c4 e5 Nf3 Qe7|0.71|0|rnb1kbnr/ppppqppp/8/4p3/2P5/5N2/PP1PPPPP/RNBQKB1R|Black brought its queen out early
English-type|both-loose-gen|c4 e5 b3 a6|0.09|0|rnbqkbnr/1ppp1ppp/p7/4p3/2P5/1P6/P2PPPPP/RNBQKBNR|
English-type|balanced-gen|c4 e5 d3 Nc6|0.10|0|r1bqkbnr/pppp1ppp/2n5/4p3/2P5/3P4/PP2PPPP/RNBQKBNR|
English-type|balanced-gen|c4 e5 g3 Nc6|0.23|0|r1bqkbnr/pppp1ppp/2n5/4p3/2P5/6P1/PP1PPP1P/RNBQKBNR|
English-type|balanced-gen|c4 e5 g3 Nf6|0.20|0|rnbqkb1r/pppp1ppp/5n2/4p3/2P5/6P1/PP1PPP1P/RNBQKBNR|
English-type|white-awkward-gen|c4 e5 g3 c6|0.21|0|rnbqkbnr/pp1p1ppp/2p5/4p3/2P5/6P1/PP1PPP1P/RNBQKBNR|
English-type|black-awkward-gen|c4 e5 g3 g5|1.18|0|rnbqkbnr/pppp1p1p/8/4p1p1/2P5/6P1/PP1PPP1P/RNBQKBNR|
English-type|balanced-gen|c4 e6 Nf3 Nf6|0.26|0|rnbqkb1r/pppp1ppp/4pn2/8/2P5/5N2/PP1PPPPP/RNBQKB1R|
Irregular opening|both-loose-gen|d3 Nf6 e4 e6|0.37|0|rnbqkb1r/pppp1ppp/4pn2/8/4P3/3P4/PPP2PPP/RNBQKBNR|
Irregular opening|unusual|d3 d5 Nd2 e5|-0.27|0|rnbqkbnr/ppp2ppp/8/3pp3/8/3P4/PPPNPPPP/R1BQKBNR|
Irregular opening|white-awkward-gen|d3 e6 Nf3 d5|0.05|0|rnbqkbnr/ppp2ppp/4p3/3p4/8/3P1N2/PPP1PPPP/RNBQKB1R|
Indian-type|sideline|d4 Nf6 Bf4 g6|0.12|0|rnbqkb1r/pppppp1p/5np1/8/3P1B2/8/PPP1PPPP/RN1QKBNR|
Indian-type|sideline|d4 Nf6 Bg5 Ne4|0.17|0|rnbqkb1r/pppppppp/8/6B1/3Pn3/8/PPP1PPPP/RN1QKBNR|
Indian-type|sideline|d4 Nf6 Nf3 e6|0.33|0|rnbqkb1r/pppp1ppp/4pn2/8/3P4/5N2/PPP1PPPP/RNBQKB1R|
Indian-type|unusual|d4 Nf6 c4 Nc6|0.56|0|r1bqkb1r/pppppppp/2n2n2/8/2PP4/8/PP2PPPP/RNBQKBNR|
Indian-type|mainstream|d4 Nf6 c4 c5|0.79|0|rnbqkb1r/pp1ppppp/5n2/2p5/2PP4/8/PP2PPPP/RNBQKBNR|
Indian-type|balanced-gen|d4 Nf6 c4 c6|0.31|0|rnbqkb1r/pp1ppppp/2p2n2/8/2PP4/8/PP2PPPP/RNBQKBNR|
Indian-type|unusual|d4 Nf6 c4 d6|0.55|0|rnbqkb1r/ppp1pppp/3p1n2/8/2PP4/8/PP2PPPP/RNBQKBNR|
Indian-type|sideline|d4 Nf6 c4 e5|0.60|0|rnbqkb1r/pppp1ppp/5n2/4p3/2PP4/8/PP2PPPP/RNBQKBNR|
Indian-type|mainstream|d4 Nf6 c4 e6|0.24|0|rnbqkb1r/pppp1ppp/4pn2/8/2PP4/8/PP2PPPP/RNBQKBNR|
Indian-type|mainstream|d4 Nf6 c4 g6|0.29|0|rnbqkb1r/pppppp1p/5np1/8/2PP4/8/PP2PPPP/RNBQKBNR|
Queen's pawn game|black-awkward-gen|d4 b5 e4 e6|1.73|0|rnbqkbnr/p1pp1ppp/4p3/1p6/3PP3/8/PPP2PPP/RNBQKBNR|
Queen's pawn game|white-awkward-gen|d4 c6 h3 d5|0.02|0|rnbqkbnr/pp2pppp/2p5/3p4/3P4/7P/PPP1PPP1/RNBQKBNR|
Queen's pawn game|awkward|d4 d5 Bf4 Nf6|0.17|0|rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR|
Queen's pawn game|balanced-gen|d4 d5 Nf3 Nf6|0.19|0|rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R|
Queen's pawn game|awkward|d4 d5 Nf3 c5|0.32|0|rnbqkbnr/pp2pppp/8/2pp4/3P4/5N2/PPP1PPPP/RNBQKB1R|
Queen's pawn game|balanced-gen|d4 d5 Nf3 e6|0.35|0|rnbqkbnr/ppp2ppp/4p3/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R|
Queen's pawn game|black-awkward-gen|d4 d5 Nf3 f5|0.96|0|rnbqkbnr/ppp1p1pp/8/3p1p2/3P4/5N2/PPP1PPPP/RNBQKB1R|
Queen's pawn game|white-awkward-gen|d4 d5 Nh3 c5|-0.58|0|rnbqkbnr/pp2pppp/8/2pp4/3P4/7N/PPP1PPPP/RNBQKB1R|
Queen's Gambit-type|black-awkward-gen|d4 d5 c4 Bd7|1.67|0|rn1qkbnr/pppbpppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR|
Queen's Gambit-type|balanced-gen|d4 d5 c4 Nf6|0.53|0|rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/8/PP2PPPP/RNBQKBNR|
Queen's Gambit-type|awkward|d4 d5 c4 Qd7|1.43|0|rnb1kbnr/pppqpppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR|Black brought its queen out early
Queen's Gambit-type|mainstream|d4 d5 c4 c6|0.29|0|rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR|
Queen's Gambit-type|balanced-gen|d4 d5 c4 dxc4|0.31|0|rnbqkbnr/ppp1pppp/8/8/2pP4/8/PP2PPPP/RNBQKBNR|
Queen's Gambit-type|balanced-gen|d4 d5 c4 e6|0.23|0|rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR|
Queen's pawn game|awkward|d4 d5 e4 dxe4|-0.47|0|rnbqkbnr/ppp1pppp/8/8/3Pp3/8/PPP2PPP/RNBQKBNR|
Queen's pawn game|balanced-gen|d4 d5 g3 g6|0.12|0|rnbqkbnr/ppp1pp1p/6p1/3p4/3P4/6P1/PPP1PP1P/RNBQKBNR|
Queen's pawn game|balanced-gen|d4 d6 Nf3 d5|0.58|0|rnbqkbnr/ppp1pppp/8/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R|
Queen's pawn game|awkward|d4 e5 dxe5 Ke7|2.68|0|rnbq1bnr/ppppkppp/8/4P3/8/8/PPP1PPPP/RNBQKBNR|Black moved its king once early and it sits on e7
Queen's pawn game|unusual|d4 e5 dxe5 Nc6|1.38|0|r1bqkbnr/pppp1ppp/2n5/4P3/8/8/PPP1PPPP/RNBQKBNR|
Queen's pawn game|black-awkward-gen|d4 e5 dxe5 d6|1.48|0|rnbqkbnr/ppp2ppp/3p4/4P3/8/8/PPP1PPPP/RNBQKBNR|
Queen's pawn game|black-awkward-gen|d4 e5 dxe5 f6|1.43|0|rnbqkbnr/pppp2pp/5p2/4P3/8/8/PPP1PPPP/RNBQKBNR|
Queen's pawn game|both-loose-gen|d4 e6 c3 d5|0.25|0|rnbqkbnr/ppp2ppp/4p3/3p4/3P4/2P5/PP2PPPP/RNBQKBNR|
Queen's pawn game|both-loose-gen|d4 e6 c4 b6|0.69|0|rnbqkbnr/p1pp1ppp/1p2p3/8/2PP4/8/PP2PPPP/RNBQKBNR|
Queen's pawn game|mainstream|d4 f5 g3 Nf6|0.48|0|rnbqkb1r/ppppp1pp/5n2/5p2/3P4/6P1/PPP1PP1P/RNBQKBNR|
Queen's pawn game|both-loose-gen|d4 f5 g3 e6|0.53|0|rnbqkbnr/pppp2pp/4p3/5p2/3P4/6P1/PPP1PP1P/RNBQKBNR|
Queen's pawn game|black-awkward-gen|d4 h5 e4 d6|1.38|0|rnbqkbnr/ppp1ppp1/3p4/7p/3PP3/8/PPP2PPP/RNBQKBNR|
Queen's pawn game|both-loose-gen|d4 h6 e4 c6|0.88|0|rnbqkbnr/pp1pppp1/2p4p/8/3PP3/8/PPP2PPP/RNBQKBNR|
Irregular opening|white-awkward-gen|e3 Nf6 Qe2 e5|-0.53|0|rnbqkb1r/pppp1ppp/5n2/4p3/8/4P3/PPPPQPPP/RNB1KBNR|White brought its queen out early
Irregular opening|balanced-gen|e3 d5 c4 e5|0.38|0|rnbqkbnr/ppp2ppp/8/3pp3/2P5/4P3/PP1P1PPP/RNBQKBNR|
Irregular opening|unusual|e3 d5 d4 Nf6|0.11|0|rnbqkb1r/ppp1pppp/5n2/3p4/3P4/4P3/PPP2PPP/RNBQKBNR|
Irregular opening|white-awkward-gen|e3 e5 c4 c5|0.24|0|rnbqkbnr/pp1p1ppp/8/2p1p3/2P5/4P3/PP1P1PPP/RNBQKBNR|
Irregular opening|white-awkward-gen|e3 e6 Bd3 c5|-0.15|0|rnbqkbnr/pp1p1ppp/4p3/2p5/8/3BP3/PPPP1PPP/RNBQK1NR|
Irregular opening|black-awkward-gen|e3 e6 Be2 c5|0.11|0|rnbqkbnr/pp1p1ppp/4p3/2p5/8/4P3/PPPPBPPP/RNBQK1NR|
Irregular opening|balanced-gen|e3 g6 Be2 c5|0.19|0|rnbqkbnr/pp1ppp1p/6p1/2p5/8/4P3/PPPPBPPP/RNBQK1NR|
Other 1.e4 defence|awkward|e4 Na6 d4 Nh6|1.96|0|r1bqkb1r/pppppppp/n6n/8/3PP3/8/PPP2PPP/RNBQKBNR|
Other 1.e4 defence|awkward|e4 Nc6 d4 Nb8|1.49|0|rnbqkbnr/pppppppp/8/8/3PP3/8/PPP2PPP/RNBQKBNR|Black moved a piece out and back again
Other 1.e4 defence|unusual|e4 Nc6 d4 d5|0.61|0|r1bqkbnr/ppp1pppp/2n5/3p4/3PP3/8/PPP2PPP/RNBQKBNR|
Other 1.e4 defence|mainstream|e4 Nf6 e5 Nd5|0.69|0|rnbqkb1r/pppppppp/8/3nP3/8/8/PPPP1PPP/RNBQKBNR|
Other 1.e4 defence|awkward|e4 Nf6 e5 Ng8|1.19|0|rnbqkbnr/pppppppp/8/4P3/8/8/PPPP1PPP/RNBQKBNR|Black moved a piece out and back again
Other 1.e4 defence|black-awkward-gen|e4 a5 Nf3 g6|1.01|0|rnbqkbnr/1ppppp1p/6p1/p7/4P3/5N2/PPPP1PPP/RNBQKB1R|
Other 1.e4 defence|black-awkward-gen|e4 a5 d4 e6|0.97|0|rnbqkbnr/1ppp1ppp/4p3/p7/3PP3/8/PPP2PPP/RNBQKBNR|
Other 1.e4 defence|black-awkward-gen|e4 a5 d4 g5|2.71|0|rnbqkbnr/1ppppp1p/8/p5p1/3PP3/8/PPP2PPP/RNBQKBNR|
Other 1.e4 defence|unusual|e4 a6 d4 b5|1.15|0|rnbqkbnr/2pppppp/p7/1p6/3PP3/8/PPP2PPP/RNBQKBNR|
Other 1.e4 defence|black-awkward-gen|e4 a6 d4 f6|1.76|0|rnbqkbnr/1pppp1pp/p4p2/8/3PP3/8/PPP2PPP/RNBQKBNR|
Other 1.e4 defence|awkward|e4 a6 d4 h6|0.95|0|rnbqkbnr/1pppppp1/p6p/8/3PP3/8/PPP2PPP/RNBQKBNR|
Other 1.e4 defence|black-awkward-gen|e4 b5 Bxb5 f6|2.87|0|rnbqkbnr/p1ppp1pp/5p2/1B6/4P3/8/PPPP1PPP/RNBQK1NR|
Other 1.e4 defence|unusual|e4 b6 d4 Bb7|0.93|0|rn1qkbnr/pbpppppp/1p6/8/3PP3/8/PPP2PPP/RNBQKBNR|
Sicilian-type|both-loose-gen|e4 c5 Ba6 e6|-0.22|0|rnbqkbnr/pp1p1ppp/B3p3/2p5/4P3/8/PPPP1PPP/RNBQK1NR|
Sicilian-type|white-awkward-gen|e4 c5 Bd3 Nc6|-0.05|0|r1bqkbnr/pp1ppppp/2n5/2p5/4P3/3B4/PPPP1PPP/RNBQK1NR|
Sicilian-type|awkward|e4 c5 Ke2 Nc6|-0.93|0|r1bqkbnr/pp1ppppp/2n5/2p5/4P3/8/PPPPKPPP/RNBQ1BNR|White moved its king once early and it sits on e2
Sicilian-type|balanced-gen|e4 c5 Nc3 Nc6|0.31|0|r1bqkbnr/pp1ppppp/2n5/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR|
Sicilian-type|black-awkward-gen|e4 c5 Nc3 Qb6|0.76|0|rnb1kbnr/pp1ppppp/1q6/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR|Black brought its queen out early
Sicilian-type|balanced-gen|e4 c5 Nc3 a6|0.29|0|rnbqkbnr/1p1ppppp/p7/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR|
Sicilian-type|balanced-gen|e4 c5 Nc3 d6|0.22|0|rnbqkbnr/pp2pppp/3p4/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR|
Sicilian-type|white-awkward-gen|e4 c5 Nc3 e6|0.47|0|rnbqkbnr/pp1p1ppp/4p3/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR|
Sicilian-type|white-awkward-gen|e4 c5 Nc3 g6|0.30|0|rnbqkbnr/pp1ppp1p/6p1/2p5/4P3/2N5/PPPP1PPP/R1BQKBNR|
Sicilian-type|black-awkward-gen|e4 c5 Ne2 Nf6|0.16|0|rnbqkb1r/pp1ppppp/5n2/2p5/4P3/8/PPPPNPPP/RNBQKB1R|
Sicilian-type|balanced-gen|e4 c5 Nf3 Nc6|0.29|0|r1bqkbnr/pp1ppppp/2n5/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R|
Sicilian-type|black-awkward-gen|e4 c5 Nf3 Qc7|0.72|0|rnb1kbnr/ppqppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R|Black brought its queen out early
Sicilian-type|black-awkward-gen|e4 c5 Nf3 a6|0.56|0|rnbqkbnr/1p1ppppp/p7/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R|
Sicilian-type|black-awkward-gen|e4 c5 Nf3 d5|1.07|0|rnbqkbnr/pp2pppp/8/2pp4/4P3/5N2/PPPP1PPP/RNBQKB1R|
Sicilian-type|black-awkward-gen|e4 c5 Nf3 d6|0.41|0|rnbqkbnr/pp2pppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R|
Sicilian-type|mainstream|e4 c5 Nf3 e6|0.50|0|rnbqkbnr/pp1p1ppp/4p3/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R|
Sicilian-type|balanced-gen|e4 c5 Nf3 g6|0.35|0|rnbqkbnr/pp1ppp1p/6p1/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R|
Sicilian-type|awkward|e4 c5 Qh5 Nc6|-0.38|0|r1bqkbnr/pp1ppppp/2n5/2p4Q/4P3/8/PPPP1PPP/RNB1KBNR|White brought its queen out early
Sicilian-type|both-loose-gen|e4 c5 a4 g6|0.08|0|rnbqkbnr/pp1ppp1p/6p1/2p5/P3P3/8/1PPP1PPP/RNBQKBNR|
Sicilian-type|mainstream|e4 c5 c3 Nf6|0.28|0|rnbqkb1r/pp1ppppp/5n2/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR|
Sicilian-type|balanced-gen|e4 c5 c3 e5|0.62|0|rnbqkbnr/pp1p1ppp/8/2p1p3/4P3/2P5/PP1P1PPP/RNBQKBNR|
Sicilian-type|balanced-gen|e4 c5 c3 e6|0.25|0|rnbqkbnr/pp1p1ppp/4p3/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR|
Sicilian-type|balanced-gen|e4 c5 d4 cxd4|0.22|0|rnbqkbnr/pp1ppppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR|
Caro-Kann-type|awkward|e4 c6 Ke2 d5|-0.99|0|rnbqkbnr/pp2pppp/2p5/3p4/4P3/8/PPPPKPPP/RNBQ1BNR|White moved its king once early and it sits on e2
Caro-Kann-type|balanced-gen|e4 c6 Nf3 d5|0.26|0|rnbqkbnr/pp2pppp/2p5/3p4/4P3/5N2/PPPP1PPP/RNBQKB1R|
Caro-Kann-type|black-awkward-gen|e4 c6 Nf3 h6|0.68|0|rnbqkbnr/pp1pppp1/2p4p/8/4P3/5N2/PPPP1PPP/RNBQKB1R|
Caro-Kann-type|balanced-gen|e4 c6 c3 d6|0.64|0|rnbqkbnr/pp2pppp/2pp4/8/4P3/2P5/PP1P1PPP/RNBQKBNR|
Caro-Kann-type|black-awkward-gen|e4 c6 c4 e5|0.47|0|rnbqkbnr/pp1p1ppp/2p5/4p3/2P1P3/8/PP1P1PPP/RNBQKBNR|
Caro-Kann-type|mainstream|e4 c6 d4 d5|0.31|0|rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPP2PPP/RNBQKBNR|
Other 1.e4 defence|awkward|e4 d5 exd5 Kd7|2.64|0|rnbq1bnr/pppkpppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR|Black moved its king once early and it sits on d7
Other 1.e4 defence|mainstream|e4 d5 exd5 Qxd5|0.73|0|rnb1kbnr/ppp1pppp/8/3q4/8/8/PPPP1PPP/RNBQKBNR|Black brought its queen out early
Other 1.e4 defence|black-awkward-gen|e4 d5 exd5 c6|0.90|0|rnbqkbnr/pp2pppp/2p5/3P4/8/8/PPPP1PPP/RNBQKBNR|
Other 1.e4 defence|balanced-gen|e4 d6 Nc3 e5|0.44|0|rnbqkbnr/ppp2ppp/3p4/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR|
Other 1.e4 defence|unusual|e4 d6 d4 Nd7|0.58|0|r1bqkbnr/pppnpppp/3p4/8/3PP3/8/PPP2PPP/RNBQKBNR|
Other 1.e4 defence|mainstream|e4 d6 d4 Nf6|0.49|0|rnbqkb1r/ppp1pppp/3p1n2/8/3PP3/8/PPP2PPP/RNBQKBNR|
Open game|white-awkward-gen|e4 e5 Ba6 Nxa6|-4.93|0|r1bqkbnr/pppp1ppp/n7/4p3/4P3/8/PPPP1PPP/RNBQK1NR|White is down 3 points of material
Open game|black-awkward-gen|e4 e5 Bc4 Bc5|0.11|0|rnbqk1nr/pppp1ppp/8/2b1p3/2B1P3/8/PPPP1PPP/RNBQK1NR|
Open game|white-awkward-gen|e4 e5 Bc4 Nc6|0.25|0|r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR|
Open game|sideline|e4 e5 Bc4 Nf6|0.10|0|rnbqkb1r/pppp1ppp/5n2/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR|
Open game|black-awkward-gen|e4 e5 Bc4 a6|0.73|0|rnbqkbnr/1ppp1ppp/p7/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR|
Open game|white-awkward-gen|e4 e5 Bd3 Nf6|-0.20|0|rnbqkb1r/pppp1ppp/5n2/4p3/4P3/3B4/PPPP1PPP/RNBQK1NR|
Open game|white-awkward-gen|e4 e5 Be2 Nf6|-0.16|0|rnbqkb1r/pppp1ppp/5n2/4p3/4P3/8/PPPPBPPP/RNBQK1NR|
Open game|awkward|e4 e5 Ke2 Nc6|-1.31|0|r1bqkbnr/pppp1ppp/2n5/4p3/4P3/8/PPPPKPPP/RNBQ1BNR|White moved its king once early and it sits on e2
Open game|awkward|e4 e5 Ke2 d6|-0.62|0|rnbqkbnr/ppp2ppp/3p4/4p3/4P3/8/PPPPKPPP/RNBQ1BNR|White moved its king once early and it sits on e2
Open game|balanced-gen|e4 e5 Nc3 Nc6|0.24|0|r1bqkbnr/pppp1ppp/2n5/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR|
Open game|mainstream|e4 e5 Nc3 Nf6|0.18|0|rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR|
Open game|both-loose-gen|e4 e5 Nc3 a5|0.82|0|rnbqkbnr/1ppp1ppp/8/p3p3/4P3/2N5/PPPP1PPP/R1BQKBNR|
Open game|black-awkward-gen|e4 e5 Nf3 Bd6|0.91|0|rnbqk1nr/pppp1ppp/3b4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R|
Open game|both-loose-gen|e4 e5 Nf3 Be7|1.19|0|rnbqk1nr/ppppbppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R|
Open game|awkward|e4 e5 Nf3 Ke7|3.13|0|rnbq1bnr/ppppkppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R|Black moved its king once early and it sits on e7
Open game|mainstream|e4 e5 Nf3 Nc6|0.41|0|r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R|
Open game|white-awkward-gen|e4 e5 Nf3 Nf6|0.48|0|rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R|
Open game|black-awkward-gen|e4 e5 Nf3 Qe7|0.90|0|rnb1kbnr/ppppqppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R|Black brought its queen out early
Open game|awkward|e4 e5 Nf3 Qh4|6.82|1|rnb1kbnr/pppp1ppp/8/4p3/4P2q/5N2/PPPP1PPP/RNBQKB1R|Black brought its queen out early
Open game|balanced-gen|e4 e5 Nf3 d5|1.10|0|rnbqkbnr/ppp2ppp/8/3pp3/4P3/5N2/PPPP1PPP/RNBQKB1R|
Open game|balanced-gen|e4 e5 Nf3 d6|0.47|0|rnbqkbnr/ppp2ppp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R|
Open game|white-awkward-gen|e4 e5 Nh3 Nf6|-0.60|0|rnbqkb1r/pppp1ppp/5n2/4p3/4P3/7N/PPPP1PPP/RNBQKB1R|
Open game|awkward|e4 e5 Qe2 Nc6|-0.37|0|r1bqkbnr/pppp1ppp/2n5/4p3/4P3/8/PPPPQPPP/RNB1KBNR|White brought its queen out early
Open game|both-loose-gen|e4 e5 Qe2 f5|0.67|0|rnbqkbnr/pppp2pp/8/4pp2/4P3/8/PPPPQPPP/RNB1KBNR|White brought its queen out early
Open game|awkward|e4 e5 Qh5 Nc6|-0.31|0|r1bqkbnr/pppp1ppp/2n5/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR|White brought its queen out early
Open game|white-awkward-gen|e4 e5 c4 Nc6|-0.47|0|r1bqkbnr/pppp1ppp/2n5/4p3/2P1P3/8/PP1P1PPP/RNBQKBNR|
Open game|black-awkward-gen|e4 e5 d4 d6|0.43|0|rnbqkbnr/ppp2ppp/3p4/4p3/3PP3/8/PPP2PPP/RNBQKBNR|
Open game|sideline|e4 e5 d4 exd4|0.00|0|rnbqkbnr/pppp1ppp/8/8/3pP3/8/PPP2PPP/RNBQKBNR|
Open game|white-awkward-gen|e4 e5 f3 Nf6|-0.73|0|rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5P2/PPPP2PP/RNBQKBNR|
Open game|sideline|e4 e5 f4 Bc5|-0.01|0|rnbqk1nr/pppp1ppp/8/2b1p3/4PP2/8/PPPP2PP/RNBQKBNR|
Open game|mainstream|e4 e5 f4 exf4|-0.57|0|rnbqkbnr/pppp1ppp/8/8/4Pp2/8/PPPP2PP/RNBQKBNR|
Open game|awkward|e4 e5 h4 d5|-0.30|0|rnbqkbnr/ppp2ppp/8/3pp3/4P2P/8/PPPP1PP1/RNBQKBNR|
French-type|white-awkward-gen|e4 e6 Ba6 Nxa6|-4.77|0|r1bqkbnr/pppp1ppp/n3p3/8/4P3/8/PPPP1PPP/RNBQK1NR|White is down 3 points of material
French-type|awkward|e4 e6 Ke2 d5|-0.97|0|rnbqkbnr/ppp2ppp/4p3/3p4/4P3/8/PPPPKPPP/RNBQ1BNR|White moved its king once early and it sits on e2
French-type|black-awkward-gen|e4 e6 Nc3 d5|0.36|0|rnbqkbnr/ppp2ppp/4p3/3p4/4P3/2N5/PPPP1PPP/R1BQKBNR|
French-type|black-awkward-gen|e4 e6 Nf3 d6|0.78|0|rnbqkbnr/ppp2ppp/3pp3/8/4P3/5N2/PPPP1PPP/RNBQKB1R|
French-type|white-awkward-gen|e4 e6 Nh3 c5|-0.17|0|rnbqkbnr/pp1p1ppp/4p3/2p5/4P3/7N/PPPP1PPP/RNBQKB1R|
French-type|white-awkward-gen|e4 e6 a3 c5|0.21|0|rnbqkbnr/pp1p1ppp/4p3/2p5/4P3/P7/1PPP1PPP/RNBQKBNR|
French-type|white-awkward-gen|e4 e6 a3 d5|-0.13|0|rnbqkbnr/ppp2ppp/4p3/3p4/4P3/P7/1PPP1PPP/RNBQKBNR|
French-type|awkward|e4 e6 d4 Ke7|1.84|0|rnbq1bnr/ppppkppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR|Black moved its king once early and it sits on e7
French-type|black-awkward-gen|e4 e6 d4 Nf6|1.11|0|rnbqkb1r/pppp1ppp/4pn2/8/3PP3/8/PPP2PPP/RNBQKBNR|
French-type|white-awkward-gen|e4 e6 d4 a6|0.55|0|rnbqkbnr/1ppp1ppp/p3p3/8/3PP3/8/PPP2PPP/RNBQKBNR|
French-type|balanced-gen|e4 e6 d4 c5|0.64|0|rnbqkbnr/pp1p1ppp/4p3/2p5/3PP3/8/PPP2PPP/RNBQKBNR|
French-type|mainstream|e4 e6 d4 d5|0.45|0|rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/8/PPP2PPP/RNBQKBNR|
French-type|black-awkward-gen|e4 e6 g3 c5|0.09|0|rnbqkbnr/pp1p1ppp/4p3/2p5/4P3/6P1/PPPP1P1P/RNBQKBNR|
French-type|balanced-gen|e4 e6 h3 c5|0.19|0|rnbqkbnr/pp1p1ppp/4p3/2p5/4P3/7P/PPPP1PP1/RNBQKBNR|
Other 1.e4 defence|awkward|e4 f5 exf5 Kf7|3.24|0|rnbq1bnr/pppppkpp/8/5P2/8/8/PPPP1PPP/RNBQKBNR|Black moved its king once early and it sits on f7
Other 1.e4 defence|awkward|e4 f6 d4 Kf7|2.02|0|rnbq1bnr/pppppkpp/5p2/8/3PP3/8/PPP2PPP/RNBQKBNR|Black moved its king once early and it sits on f7
Other 1.e4 defence|black-awkward-gen|e4 f6 d4 c6|1.70|0|rnbqkbnr/pp1pp1pp/2p2p2/8/3PP3/8/PPP2PPP/RNBQKBNR|
Other 1.e4 defence|awkward|e4 f6 d4 g5|M1|1|rnbqkbnr/ppppp2p/5p2/6p1/3PP3/8/PPP2PPP/RNBQKBNR|
Other 1.e4 defence|awkward|e4 g5 d4 Bg7|2.10|0|rnbqk1nr/ppppppbp/8/6p1/3PP3/8/PPP2PPP/RNBQKBNR|
Other 1.e4 defence|unusual|e4 g6 d4 Bg7|0.71|0|rnbqk1nr/ppppppbp/6p1/8/3PP3/8/PPP2PPP/RNBQKBNR|
Other 1.e4 defence|black-awkward-gen|e4 g6 d4 d6|0.82|0|rnbqkbnr/ppp1pp1p/3p2p1/8/3PP3/8/PPP2PPP/RNBQKBNR|
Other 1.e4 defence|awkward|e4 h5 d4 a5|1.55|0|rnbqkbnr/1pppppp1/8/p6p/3PP3/8/PPP2PPP/RNBQKBNR|
Irregular opening|awkward|f3 d5 g4 e5|-2.46|0|rnbqkbnr/ppp2ppp/8/3pp3/6P1/5P2/PPPPP2P/RNBQKBNR|
Irregular opening|awkward|f3 e5 Kf2 d5|-1.72|0|rnbqkbnr/ppp2ppp/8/3pp3/8/5P2/PPPPPKPP/RNBQ1BNR|White moved its king once early and it sits on f2
Irregular opening|white-awkward-gen|f4 Nf6 c4 e6|-0.37|0|rnbqkb1r/pppp1ppp/4pn2/8/2P2P2/8/PP1PP1PP/RNBQKBNR|
Irregular opening|both-loose-gen|f4 b5 c3 Bb7|-0.04|0|rn1qkbnr/pbpppppp/8/1p6/5P2/2P5/PP1PP1PP/RNBQKBNR|
Irregular opening|sideline|f4 d5 Nf3 Nf6|-0.32|0|rnbqkb1r/ppp1pppp/5n2/3p4/5P2/5N2/PPPPP1PP/RNBQKB1R|
Irregular opening|balanced-gen|g3 c5 Nf3 g6|0.24|0|rnbqkbnr/pp1ppp1p/6p1/2p5/8/5NP1/PPPPPP1P/RNBQKB1R|
Irregular opening|white-awkward-gen|g3 c5 h3 d5|-0.50|0|rnbqkbnr/pp2pppp/8/2pp4/8/6PP/PPPPPP2/RNBQKBNR|
Irregular opening|balanced-gen|g3 d5 d4 c5|-0.07|0|rnbqkbnr/pp2pppp/8/2pp4/3P4/6P1/PPP1PP1P/RNBQKBNR|
Irregular opening|both-loose-gen|g3 d5 g4 e6|-1.25|0|rnbqkbnr/ppp2ppp/4p3/3p4/6P1/8/PPPPPP1P/RNBQKBNR|
Irregular opening|balanced-gen|g3 e5 d4 exd4|-0.34|0|rnbqkbnr/pppp1ppp/8/8/3p4/6P1/PPP1PP1P/RNBQKBNR|
Irregular opening|black-awkward-gen|g3 g6 Bg2 Bg7|0.16|0|rnbqk1nr/ppppppbp/6p1/8/8/6P1/PPPPPPBP/RNBQK1NR|
Irregular opening|both-loose-gen|g3 g6 c4 c6|0.17|0|rnbqkbnr/pp1ppp1p/2p3p1/8/2P5/6P1/PP1PPP1P/RNBQKBNR|
Irregular opening|unusual|g4 d5 Bg2 c6|-1.09|0|rnbqkbnr/pp2pppp/2p5/3p4/6P1/8/PPPPPPBP/RNBQK1NR|
Irregular opening|awkward|h3 d5 g3 e5|-0.74|0|rnbqkbnr/ppp2ppp/8/3pp3/8/6PP/PPPPPP2/RNBQKBNR|
Irregular opening|awkward|h3 e5 a3 d5|-0.43|0|rnbqkbnr/ppp2ppp/8/3pp3/8/P6P/1PPPPPP1/RNBQKBNR|
Irregular opening|both-loose-gen|h3 g5 c4 c5|0.70|0|rnbqkbnr/pp1ppp1p/8/2p3p1/2P5/7P/PP1PPPP1/RNBQKBNR|
Irregular opening|white-awkward-gen|h4 e5 e4 Nf6|-0.55|0|rnbqkb1r/pppp1ppp/5n2/4p3/4P2P/8/PPPP1PP1/RNBQKBNR|
Irregular opening|both-loose-gen|h4 h5 c4 c5|0.25|0|rnbqkbnr/pp1pppp1/8/2p4p/2P4P/8/PP1PPPP1/RNBQKBNR|
Irregular opening|awkward|Na3 e5 Nh3 d5 d3 Nc6|-1.42|0|r1bqkbnr/ppp2ppp/2n5/3pp3/8/N2P3N/PPP1PPPP/R1BQKB1R|
Irregular opening|both-loose-gen|Nc3 d5 d4 Be6 Bf4 Qc8|1.30|0|rnq1kbnr/ppp1pppp/4b3/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR|Black brought its queen out early
Irregular opening|unusual|Nc3 d5 d4 Nf6 Bf4 e6|-0.01|0|rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2N5/PPP1PPPP/R2QKBNR|
Irregular opening|both-loose-gen|Nc3 d5 g3 d4 Na4 Qd5|-0.89|0|rnb1kbnr/ppp1pppp/8/3q4/N2p4/6P1/PPPPPP1P/R1BQKBNR|Black brought its queen out early
Reti/king's-knight opening|white-awkward-gen|Nf3 Nf6 c3 e6 d4 c5|0.20|0|rnbqkb1r/pp1p1ppp/4pn2/2p5/3P4/2P2N2/PP2PPPP/RNBQKB1R|
Reti/king's-knight opening|both-loose-gen|Nf3 Nf6 c4 c5 Nc3 d6|0.34|0|rnbqkb1r/pp2pppp/3p1n2/2p5/2P5/2N2N2/PP1PPPPP/R1BQKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 Nf6 c4 c5 Rg1 Nc6|-0.81|0|r1bqkb1r/pp1ppppp/2n2n2/2p5/2P5/5N2/PP1PPPPP/RNBQKBR1|
Reti/king's-knight opening|sideline|Nf3 Nf6 c4 c5 g3 b6|0.18|0|rnbqkb1r/p2ppppp/1p3n2/2p5/2P5/5NP1/PP1PPP1P/RNBQKB1R|
Reti/king's-knight opening|balanced-gen|Nf3 Nf6 d4 d5 g3 c5|0.06|0|rnbqkb1r/pp2pppp/5n2/2pp4/3P4/5NP1/PPP1PP1P/RNBQKB1R|
Reti/king's-knight opening|black-awkward-gen|Nf3 Nf6 d4 g6 c4 e6|0.79|0|rnbqkb1r/pppp1p1p/4pnp1/8/2PP4/5N2/PP2PPPP/RNBQKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 Nf6 g3 c6 Bg2 a5|0.47|0|rnbqkb1r/1p1ppppp/2p2n2/p7/8/5NP1/PPPPPPBP/RNBQK2R|
Reti/king's-knight opening|black-awkward-gen|Nf3 Nh6 e4 c6 Nc3 d5|1.04|0|rnbqkb1r/pp2pppp/2p4n/3p4/4P3/2N2N2/PPPP1PPP/R1BQKB1R|
Reti/king's-knight opening|balanced-gen|Nf3 c5 c4 g6 e3 Nf6|0.24|0|rnbqkb1r/pp1ppp1p/5np1/2p5/2P5/4PN2/PP1P1PPP/RNBQKB1R|
Reti/king's-knight opening|black-awkward-gen|Nf3 c5 e4 e6 d4 a6|0.77|0|rnbqkbnr/1p1p1ppp/p3p3/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R|
Reti/king's-knight opening|awkward|Nf3 d5 Ng1 Nf6 Nf3 e6|-0.44|0|rnbqkb1r/ppp2ppp/4pn2/3p4/8/5N2/PPPPPPPP/RNBQKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 d5 Ng5 e5 c4 Qxg5|-4.06|0|rnb1kbnr/ppp2ppp/8/3pp1q1/2P5/8/PP1PPPPP/RNBQKB1R|Black brought its queen out early; White is down 3 points of material
Reti/king's-knight opening|white-awkward-gen|Nf3 d5 Rg1 e6 g3 Nf6|-1.03|0|rnbqkb1r/ppp2ppp/4pn2/3p4/8/5NP1/PPPPPP1P/RNBQKBR1|
Reti/king's-knight opening|black-awkward-gen|Nf3 d5 c4 Nc6 cxd5 Nf6|4.78|0|r1bqkb1r/ppp1pppp/2n2n2/3P4/8/5N2/PP1PPPPP/RNBQKB1R|
Reti/king's-knight opening|black-awkward-gen|Nf3 d5 c4 d4 b4 c6|0.07|0|rnbqkbnr/pp2pppp/2p5/8/1PPp4/5N2/P2PPPPP/RNBQKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 d5 c4 e6 Nd4 e5|-1.18|0|rnbqkbnr/ppp2ppp/8/3pp3/2PN4/8/PP1PPPPP/RNBQKB1R|
Reti/king's-knight opening|mainstream|Nf3 d5 c4 e6 g3 Nf6|0.38|0|rnbqkb1r/ppp2ppp/4pn2/3p4/2P5/5NP1/PP1PPP1P/RNBQKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 d5 d4 Bf5 e3 c6|0.08|0|rn1qkbnr/pp2pppp/2p5/3p1b2/3P4/4PN2/PPP2PPP/RNBQKB1R|
Reti/king's-knight opening|balanced-gen|Nf3 d5 d4 c5 dxc5 Nf6|0.23|0|rnbqkb1r/pp2pppp/5n2/2Pp4/8/5N2/PPP1PPPP/RNBQKB1R|
Reti/king's-knight opening|black-awkward-gen|Nf3 d5 d4 c6 Bf4 Nf6|0.35|0|rnbqkb1r/pp2pppp/2p2n2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R|
Reti/king's-knight opening|balanced-gen|Nf3 d5 d4 e6 c4 dxc4|0.26|0|rnbqkbnr/ppp2ppp/4p3/8/2pP4/5N2/PP2PPPP/RNBQKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 d5 g3 Bf5 c4 e6|0.27|0|rn1qkbnr/ppp2ppp/4p3/3p1b2/2P5/5NP1/PP1PPP1P/RNBQKB1R|
Reti/king's-knight opening|black-awkward-gen|Nf3 d5 g3 Nf6 Bg2 Ng4|0.80|0|rnbqkb1r/ppp1pppp/8/3p4/6n1/5NP1/PPPPPPBP/RNBQK2R|
Reti/king's-knight opening|sideline|Nf3 d5 g3 Nf6 Bg2 e6|0.28|0|rnbqkb1r/ppp2ppp/4pn2/3p4/8/5NP1/PPPPPPBP/RNBQK2R|
Reti/king's-knight opening|balanced-gen|Nf3 d5 g3 Nf6 Bg2 g6|0.20|0|rnbqkb1r/ppp1pp1p/5np1/3p4/8/5NP1/PPPPPPBP/RNBQK2R|
Reti/king's-knight opening|balanced-gen|Nf3 d5 g3 Nf6 d4 Bf5|-0.06|0|rn1qkb1r/ppp1pppp/5n2/3p1b2/3P4/5NP1/PPP1PP1P/RNBQKB1R|
Reti/king's-knight opening|balanced-gen|Nf3 d5 g3 c5 Bg2 Nf6|0.11|0|rnbqkb1r/pp2pppp/5n2/2pp4/8/5NP1/PPPPPPBP/RNBQK2R|
Reti/king's-knight opening|black-awkward-gen|Nf3 d6 c4 e5 g3 b5|0.99|0|rnbqkbnr/p1p2ppp/3p4/1p2p3/2P5/5NP1/PP1PPP1P/RNBQKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 e6 Na3 Nf6 Nd4 e5|-1.01|0|rnbqkb1r/pppp1ppp/5n2/4p3/3N4/N7/PPPPPPPP/R1BQKB1R|
Reti/king's-knight opening|balanced-gen|Nf3 e6 c4 c5 g3 Nc6|0.27|0|r1bqkbnr/pp1p1ppp/2n1p3/2p5/2P5/5NP1/PP1PPP1P/RNBQKB1R|
Reti/king's-knight opening|balanced-gen|Nf3 e6 e4 d5 e5 d4|0.40|0|rnbqkbnr/ppp2ppp/4p3/4P3/3p4/5N2/PPPP1PPP/RNBQKB1R|
Irregular opening|both-loose-gen|Nh3 Nc6 d4 h6 f4 Nb8|0.74|0|rnbqkbnr/ppppppp1/7p/8/3P1P2/7N/PPP1P1PP/RNBQKB1R|Black moved a piece out and back again
Irregular opening|white-awkward-gen|Nh3 d5 d4 c5 Rg1 cxd4|-2.43|0|rnbqkbnr/pp2pppp/8/3p4/3p4/7N/PPP1PPPP/RNBQKBR1|
Irregular opening|unusual|Nh3 d5 g3 e5 f4 exf4|-0.93|0|rnbqkbnr/ppp2ppp/8/3p4/5p2/6PN/PPPPP2P/RNBQKB1R|
Irregular opening|awkward|a3 d5 a4 e5 e3 Nf6|-0.79|0|rnbqkb1r/ppp2ppp/5n2/3pp3/P7/4P3/1PPP1PPP/RNBQKBNR|
Irregular opening|unusual|a3 e5 c4 Nf6 Nc3 d5|-0.05|0|rnbqkb1r/ppp2ppp/5n2/3pp3/2P5/P1N5/1P1PPPPP/R1BQKBNR|
Irregular opening|both-loose-gen|a3 e5 e3 d5 d4 Qd6|0.60|0|rnb1kbnr/ppp2ppp/3q4/3pp3/3P4/P3P3/1PP2PPP/RNBQKBNR|Black brought its queen out early
Irregular opening|unusual|a4 d5 d4 Nf6 Nf3 e6|-0.06|0|rnbqkb1r/ppp2ppp/4pn2/3p4/P2P4/5N2/1PP1PPPP/RNBQKB1R|
Irregular opening|white-awkward-gen|a4 e5 d4 exd4 a5 Nc6|-1.06|0|r1bqkbnr/pppp1ppp/2n5/P7/3p4/8/1PP1PPPP/RNBQKBNR|
Irregular opening|white-awkward-gen|a4 e5 e4 Nf6 Qe2 Bc5|-0.77|0|rnbqk2r/pppp1ppp/5n2/2b1p3/P3P3/8/1PPPQPPP/RNB1KBNR|White brought its queen out early
Irregular opening|awkward|a4 e5 h4 d5 Ra3 Nc6|-2.02|0|r1bqkbnr/ppp2ppp/2n5/3pp3/P6P/R7/1PPPPPP1/1NBQKBNR|
Irregular opening|both-loose-gen|b3 Nc6 d4 e5 c3 a6|-0.12|0|r1bqkbnr/1ppp1ppp/p1n5/4p3/3P4/1PP5/P3PPPP/RNBQKBNR|
Irregular opening|white-awkward-gen|b3 Nf6 d4 c5 Nf3 cxd4|-0.92|0|rnbqkb1r/pp1ppppp/5n2/8/3p4/1P3N2/P1P1PPPP/RNBQKB1R|
Irregular opening|sideline|b3 e5 Bb2 Nc6 e3 Nf6|-0.21|0|r1bqkb1r/pppp1ppp/2n2n2/4p3/8/1P2P3/PBPP1PPP/RN1QKBNR|
Irregular opening|white-awkward-gen|b4 Nf6 Nf3 d6 c4 c6|-0.09|0|rnbqkb1r/pp2pppp/2pp1n2/8/1PP5/5N2/P2PPPPP/RNBQKB1R|
Irregular opening|white-awkward-gen|b4 Nf6 a4 e5 e3 Bxb4|-1.62|0|rnbqk2r/pppp1ppp/5n2/4p3/Pb6/4P3/2PP1PPP/RNBQKBNR|
Irregular opening|unusual|b4 e5 Bb2 Bxb4 Bxe5 Nf6|-0.39|0|rnbqk2r/pppp1ppp/5n2/4B3/1b6/8/P1PPPPPP/RN1QKBNR|
Irregular opening|white-awkward-gen|c3 d5 d4 c5 e3 Qc7|0.37|0|rnb1kbnr/ppq1pppp/8/2pp4/3P4/2P1P3/PP3PPP/RNBQKBNR|Black brought its queen out early
Irregular opening|both-loose-gen|c3 e5 e3 Bc5 d4 d6|4.31|0|rnbqk1nr/ppp2ppp/3p4/2b1p3/3P4/2P1P3/PP3PPP/RNBQKBNR|
Irregular opening|both-loose-gen|c3 g6 e3 d6 Nh3 Bg7|-0.60|0|rnbqk1nr/ppp1ppbp/3p2p1/8/8/2P1P2N/PP1P1PPP/RNBQKB1R|
English-type|balanced-gen|c4 Nf6 d4 e6 Bg5 h6|-0.14|0|rnbqkb1r/pppp1pp1/4pn1p/6B1/2PP4/8/PP2PPPP/RN1QKBNR|
English-type|black-awkward-gen|c4 b5 cxb5 Bb7 Nc3 d6|1.48|0|rn1qkbnr/pbp1pppp/3p4/1P6/8/2N5/PP1PPPPP/R1BQKBNR|
English-type|mainstream|c4 c5 Nc3 Nc6 g3 g6|0.20|0|r1bqkbnr/pp1ppp1p/2n3p1/2p5/2P5/2N3P1/PP1PPP1P/R1BQKBNR|
English-type|balanced-gen|c4 c5 Nf3 Nf6 Nc3 d5|0.27|0|rnbqkb1r/pp2pppp/5n2/2pp4/2P5/2N2N2/PP1PPPPP/R1BQKB1R|
English-type|both-loose-gen|c4 c5 Qa4 b6 b4 h6|0.28|0|rnbqkbnr/p2pppp1/1p5p/2p5/QPP5/8/P2PPPPP/RNB1KBNR|White brought its queen out early
English-type|mainstream|c4 e5 Nc3 Nf6 Nf3 Nc6|-0.02|0|r1bqkb1r/pppp1ppp/2n2n2/4p3/2P5/2N2N2/PP1PPPPP/R1BQKB1R|
English-type|both-loose-gen|c4 e5 Nc3 Qf6 f3 Qd8|0.22|0|rnbqkbnr/pppp1ppp/8/4p3/2P5/2N2P2/PP1PP1PP/R1BQKBNR|Black brought its queen out early; Black moved a piece out and back again
English-type|both-loose-gen|c4 e5 Nf3 Qe7 Ng1 g6|0.00|0|rnb1kbnr/ppppqp1p/6p1/4p3/2P5/8/PP1PPPPP/RNBQKBNR|White moved a piece out and back again; Black brought its queen out early
English-type|both-loose-gen|c4 e5 b3 a6 Bb2 Nf6|0.71|0|rnbqkb1r/1ppp1ppp/p4n2/4p3/2P5/1P6/PB1PPPPP/RN1QKBNR|
English-type|balanced-gen|c4 e5 d3 Nc6 Nf3 Nge7|0.07|0|r1bqkb1r/ppppnppp/2n5/4p3/2P5/3P1N2/PP2PPPP/RNBQKB1R|
English-type|black-awkward-gen|c4 e5 g3 Nc6 Bg2 Nge7|0.33|0|r1bqkb1r/ppppnppp/2n5/4p3/2P5/6P1/PP1PPPBP/RNBQK1NR|
English-type|balanced-gen|c4 e5 g3 Nc6 a3 Nge7|-0.21|0|r1bqkb1r/ppppnppp/2n5/4p3/2P5/P5P1/1P1PPP1P/RNBQKBNR|
English-type|balanced-gen|c4 e5 g3 Nf6 Nc3 c6|0.14|0|rnbqkb1r/pp1p1ppp/2p2n2/4p3/2P5/2N3P1/PP1PPP1P/R1BQKBNR|
English-type|balanced-gen|c4 e5 g3 Nf6 d3 d5|-0.03|0|rnbqkb1r/ppp2ppp/5n2/3pp3/2P5/3P2P1/PP2PP1P/RNBQKBNR|
English-type|white-awkward-gen|c4 e5 g3 c6 d4 Bb4+|0.34|0|rnbqk1nr/pp1p1ppp/2p5/4p3/1bPP4/6P1/PP2PP1P/RNBQKBNR|
English-type|black-awkward-gen|c4 e5 g3 g5 d4 g4|1.36|0|rnbqkbnr/pppp1p1p/8/4p3/2PP2p1/6P1/PP2PP1P/RNBQKBNR|
English-type|balanced-gen|c4 e6 Nf3 Nf6 g3 Be7|0.34|0|rnbqk2r/ppppbppp/4pn2/8/2P5/5NP1/PP1PPP1P/RNBQKB1R|
Irregular opening|both-loose-gen|d3 Nf6 e4 e6 e5 c6|4.18|0|rnbqkb1r/pp1p1ppp/2p1pn2/4P3/8/3P4/PPP2PPP/RNBQKBNR|
Irregular opening|unusual|d3 d5 Nd2 e5 e4 Nf6|-0.32|0|rnbqkb1r/ppp2ppp/5n2/3pp3/4P3/3P4/PPPN1PPP/R1BQKBNR|
Irregular opening|white-awkward-gen|d3 e6 Nf3 d5 c4 dxc4|-0.15|0|rnbqkbnr/ppp2ppp/4p3/8/2p5/3P1N2/PP2PPPP/RNBQKB1R|
Indian-type|white-awkward-gen|d4 Nf6 Bf4 d5 e3 c5|0.16|0|rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR|
Indian-type|sideline|d4 Nf6 Bf4 g6 e3 Bg7|0.16|0|rnbqk2r/ppppppbp/5np1/8/3P1B2/4P3/PPP2PPP/RN1QKBNR|
Indian-type|sideline|d4 Nf6 Bg5 Ne4 Bf4 c5|0.53|0|rnbqkb1r/pp1ppppp/8/2p5/3PnB2/8/PPP1PPPP/RN1QKBNR|
Indian-type|sideline|d4 Nf6 Nf3 e6 Bg5 c5|0.30|0|rnbqkb1r/pp1p1ppp/4pn2/2p3B1/3P4/5N2/PPP1PPPP/RN1QKB1R|
Indian-type|unusual|d4 Nf6 c4 Nc6 Nf3 e6|0.48|0|r1bqkb1r/pppp1ppp/2n1pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R|
Indian-type|sideline|d4 Nf6 c4 c5 d5 b5|0.68|0|rnbqkb1r/p2ppppp/5n2/1ppP4/2P5/8/PP2PPPP/RNBQKBNR|
Indian-type|mainstream|d4 Nf6 c4 c5 d5 e6|0.76|0|rnbqkb1r/pp1p1ppp/4pn2/2pP4/2P5/8/PP2PPPP/RNBQKBNR|
Indian-type|balanced-gen|d4 Nf6 c4 c6 Nc3 d5|0.35|0|rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR|
Indian-type|black-awkward-gen|d4 Nf6 c4 c6 Nc3 e6|1.04|0|rnbqkb1r/pp1p1ppp/2p1pn2/8/2PP4/2N5/PP2PPPP/R1BQKBNR|
Indian-type|balanced-gen|d4 Nf6 c4 c6 Qc2 d5|0.12|0|rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/8/PPQ1PPPP/RNB1KBNR|White brought its queen out early
Indian-type|unusual|d4 Nf6 c4 d6 Nc3 e5|0.70|0|rnbqkb1r/ppp2ppp/3p1n2/4p3/2PP4/2N5/PP2PPPP/R1BQKBNR|
Indian-type|sideline|d4 Nf6 c4 e5 dxe5 Ng4|0.80|0|rnbqkb1r/pppp1ppp/8/4P3/2P3n1/8/PP2PPPP/RNBQKBNR|
Indian-type|mainstream|d4 Nf6 c4 e6 Nc3 Bb4|0.20|0|rnbqk2r/pppp1ppp/4pn2/8/1bPP4/2N5/PP2PPPP/R1BQKBNR|
Indian-type|mainstream|d4 Nf6 c4 e6 Nf3 Bb4+|0.35|0|rnbqk2r/pppp1ppp/4pn2/8/1bPP4/5N2/PP2PPPP/RNBQKB1R|
Indian-type|black-awkward-gen|d4 Nf6 c4 e6 Nf3 Ne4|0.54|0|rnbqkb1r/pppp1ppp/4p3/8/2PPn3/5N2/PP2PPPP/RNBQKB1R|
Indian-type|mainstream|d4 Nf6 c4 e6 Nf3 b6|0.32|0|rnbqkb1r/p1pp1ppp/1p2pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R|
Indian-type|mainstream|d4 Nf6 c4 e6 g3 d5|0.36|0|rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/6P1/PP2PP1P/RNBQKBNR|
Indian-type|mainstream|d4 Nf6 c4 g6 Nc3 Bg7|0.44|0|rnbqk2r/ppppppbp/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR|
Indian-type|mainstream|d4 Nf6 c4 g6 Nc3 d5|0.32|0|rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR|
Indian-type|both-loose-gen|d4 Nf6 c4 g6 Nf3 Ne4|0.76|0|rnbqkb1r/pppppp1p/6p1/8/2PPn3/5N2/PP2PPPP/RNBQKB1R|
Queen's pawn game|black-awkward-gen|d4 b5 e4 e6 Bxb5 Be7|2.13|0|rnbqk1nr/p1ppbppp/4p3/1B6/3PP3/8/PPP2PPP/RNBQK1NR|
Queen's pawn game|white-awkward-gen|d4 c6 h3 d5 Nf3 Bf5|0.16|0|rn1qkbnr/pp2pppp/2p5/3p1b2/3P4/5N1P/PPP1PPP1/RNBQKB1R|
Queen's pawn game|awkward|d4 d5 Bf4 Nf6 Bc1 e6|-0.41|0|rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/8/PPP1PPPP/RNBQKBNR|White moved a piece out and back again
Queen's pawn game|mainstream|d4 d5 Nf3 Nf6 Bf4 e6|0.18|0|rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/5N2/PPP1PPPP/RN1QKB1R|
Queen's pawn game|sideline|d4 d5 Nf3 Nf6 e3 e6|0.14|0|rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R|
Queen's pawn game|black-awkward-gen|d4 d5 Nf3 c5 Bf4 g6|0.31|0|rnbqkbnr/pp2pp1p/6p1/2pp4/3P1B2/5N2/PPP1PPPP/RN1QKB1R|
Queen's pawn game|awkward|d4 d5 Nf3 c5 e4 dxe4|-1.01|0|rnbqkbnr/pp2pppp/8/2p5/3Pp3/5N2/PPP2PPP/RNBQKB1R|
Queen's pawn game|white-awkward-gen|d4 d5 Nf3 e6 Bf4 c5|0.16|0|rnbqkbnr/pp3ppp/4p3/2pp4/3P1B2/5N2/PPP1PPPP/RN1QKB1R|
Queen's pawn game|balanced-gen|d4 d5 Nf3 e6 c4 a6|0.42|0|rnbqkbnr/1pp2ppp/p3p3/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R|
Queen's pawn game|black-awkward-gen|d4 d5 Nf3 f5 c4 e6|0.89|0|rnbqkbnr/ppp3pp/4p3/3p1p2/2PP4/5N2/PP2PPPP/RNBQKB1R|
Queen's pawn game|white-awkward-gen|d4 d5 Nh3 c5 e4 Bxh3|-0.31|0|rn1qkbnr/pp2pppp/8/2pp4/3PP3/7b/PPP2PPP/RNBQKB1R|
Queen's Gambit-type|black-awkward-gen|d4 d5 c4 Bd7 cxd5 c5|1.91|0|rn1qkbnr/pp1bpppp/8/2pP4/3P4/8/PP2PPPP/RNBQKBNR|
Queen's Gambit-type|balanced-gen|d4 d5 c4 Nf6 cxd5 c6|0.73|0|rnbqkb1r/pp2pppp/2p2n2/3P4/3P4/8/PP2PPPP/RNBQKBNR|
Queen's Gambit-type|awkward|d4 d5 c4 Qd7 Nf3 Qd8|1.75|0|rnbqkbnr/ppp1pppp/8/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R|Black brought its queen out early; Black moved a piece out and back again
Queen's Gambit-type|white-awkward-gen|d4 d5 c4 c6 Nc3 dxc4|0.22|0|rnbqkbnr/pp2pppp/2p5/8/2pP4/2N5/PP2PPPP/R1BQKBNR|
Queen's Gambit-type|both-loose-gen|d4 d5 c4 c6 Nc3 h6|0.44|0|rnbqkbnr/pp2ppp1/2p4p/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR|
Queen's Gambit-type|mainstream|d4 d5 c4 c6 Nf3 Nf6|0.35|0|rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R|
Queen's Gambit-type|both-loose-gen|d4 d5 c4 c6 cxd5 Qb6|1.65|0|rnb1kbnr/pp2pppp/1qp5/3P4/3P4/8/PP2PPPP/RNBQKBNR|Black brought its queen out early
Queen's Gambit-type|sideline|d4 d5 c4 c6 cxd5 cxd5|0.34|0|rnbqkbnr/pp2pppp/8/3p4/3P4/8/PP2PPPP/RNBQKBNR|
Queen's Gambit-type|balanced-gen|d4 d5 c4 dxc4 Nc3 a6|-0.02|0|rnbqkbnr/1pp1pppp/p7/8/2pP4/2N5/PP2PPPP/R1BQKBNR|
Queen's Gambit-type|mainstream|d4 d5 c4 dxc4 Nf3 Nf6|0.27|0|rnbqkb1r/ppp1pppp/5n2/8/2pP4/5N2/PP2PPPP/RNBQKB1R|
Queen's Gambit-type|black-awkward-gen|d4 d5 c4 dxc4 Qa4+ c6|0.14|0|rnbqkbnr/pp2pppp/2p5/8/Q1pP4/8/PP2PPPP/RNB1KBNR|White brought its queen out early
Queen's Gambit-type|balanced-gen|d4 d5 c4 dxc4 e3 e5|0.25|0|rnbqkbnr/ppp2ppp/8/4p3/2pP4/4P3/PP3PPP/RNBQKBNR|
Queen's Gambit-type|mainstream|d4 d5 c4 e6 Nc3 Nf6|0.34|0|rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR|
Queen's Gambit-type|balanced-gen|d4 d5 c4 e6 Nc3 c5|0.36|0|rnbqkbnr/pp3ppp/4p3/2pp4/2PP4/2N5/PP2PPPP/R1BQKBNR|
Queen's Gambit-type|black-awkward-gen|d4 d5 c4 e6 Nc3 dxc4|0.54|0|rnbqkbnr/ppp2ppp/4p3/8/2pP4/2N5/PP2PPPP/R1BQKBNR|
Queen's Gambit-type|black-awkward-gen|d4 d5 c4 e6 Nf3 Nc6|0.45|0|r1bqkbnr/ppp2ppp/2n1p3/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R|
Queen's Gambit-type|balanced-gen|d4 d5 c4 e6 cxd5 Bb4+|0.32|0|rnbqk1nr/ppp2ppp/4p3/3P4/1b1P4/8/PP2PPPP/RNBQKBNR|
Queen's Gambit-type|balanced-gen|d4 d5 c4 e6 e3 Be7|0.08|0|rnbqk1nr/ppp1bppp/4p3/3p4/2PP4/4P3/PP3PPP/RNBQKBNR|
Queen's Gambit-type|black-awkward-gen|d4 d5 c4 e6 g3 dxc4|0.09|0|rnbqkbnr/ppp2ppp/4p3/8/2pP4/6P1/PP2PP1P/RNBQKBNR|
Queen's pawn game|balanced-gen|d4 d5 e3 Nf6 c4 c5|0.22|0|rnbqkb1r/pp2pppp/5n2/2pp4/2PP4/4P3/PP3PPP/RNBQKBNR|
Queen's pawn game|awkward|d4 d5 e4 dxe4 Ke2 Nf6|-2.36|0|rnbqkb1r/ppp1pppp/5n2/8/3Pp3/8/PPP1KPPP/RNBQ1BNR|White moved its king once early and it sits on e2
Queen's pawn game|balanced-gen|d4 d5 g3 g6 c3 c5|0.32|0|rnbqkbnr/pp2pp1p/6p1/2pp4/3P4/2P3P1/PP2PP1P/RNBQKBNR|
Queen's pawn game|balanced-gen|d4 d6 Nf3 d5 Bg5 Nf6|0.48|0|rnbqkb1r/ppp1pppp/5n2/3p2B1/3P4/5N2/PPP1PPPP/RN1QKB1R|
Queen's pawn game|awkward|d4 e5 dxe5 Ke7 Nf3 Nc6|2.73|0|r1bq1bnr/ppppkppp/2n5/4P3/8/5N2/PPP1PPPP/RNBQKB1R|Black moved its king once early and it sits on e7
Queen's pawn game|unusual|d4 e5 dxe5 Nc6 Nf3 Qe7|1.59|0|r1b1kbnr/ppppqppp/2n5/4P3/8/5N2/PPP1PPPP/RNBQKB1R|Black brought its queen out early
Queen's pawn game|black-awkward-gen|d4 e5 dxe5 d6 Nf3 Bg4|1.72|0|rn1qkbnr/ppp2ppp/3p4/4P3/6b1/5N2/PPP1PPPP/RNBQKB1R|
Queen's pawn game|black-awkward-gen|d4 e5 dxe5 f6 Bf4 Nc6|1.28|0|r1bqkbnr/pppp2pp/2n2p2/4P3/5B2/8/PPP1PPPP/RN1QKBNR|
Queen's pawn game|both-loose-gen|d4 e6 c3 d5 Bf4 Nf6|0.15|0|rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2P5/PP2PPPP/RN1QKBNR|
Queen's pawn game|both-loose-gen|d4 e6 c4 b6 e4 Bb7|0.78|0|rn1qkbnr/pbpp1ppp/1p2p3/8/2PPP3/8/PP3PPP/RNBQKBNR|
Queen's pawn game|mainstream|d4 f5 g3 Nf6 Bg2 e6|0.48|0|rnbqkb1r/pppp2pp/4pn2/5p2/3P4/6P1/PPP1PPBP/RNBQK1NR|
Queen's pawn game|both-loose-gen|d4 f5 g3 e6 a3 a5|0.54|0|rnbqkbnr/1ppp2pp/4p3/p4p2/3P4/P5P1/1PP1PP1P/RNBQKBNR|
Queen's pawn game|black-awkward-gen|d4 h5 e4 d6 Bg5 c6|1.27|0|rnbqkbnr/pp2ppp1/2pp4/6Bp/3PP3/8/PPP2PPP/RN1QKBNR|
Queen's pawn game|both-loose-gen|d4 h6 e4 c6 Nc3 d5|0.72|0|rnbqkbnr/pp2ppp1/2p4p/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR|
Irregular opening|white-awkward-gen|e3 Nf6 Qe2 e5 d4 Nc6|-0.48|0|r1bqkb1r/pppp1ppp/2n2n2/4p3/3P4/4P3/PPP1QPPP/RNB1KBNR|White brought its queen out early
Irregular opening|balanced-gen|e3 d5 c4 e5 cxd5 Qxd5|0.45|0|rnb1kbnr/ppp2ppp/8/3qp3/8/4P3/PP1P1PPP/RNBQKBNR|Black brought its queen out early
Irregular opening|white-awkward-gen|e3 e5 c4 c5 Bd3 d5|-0.67|0|rnbqkbnr/pp3ppp/8/2ppp3/2P5/3BP3/PP1P1PPP/RNBQK1NR|
Irregular opening|white-awkward-gen|e3 e6 Bd3 c5 Be2 d5|-0.21|0|rnbqkbnr/pp3ppp/4p3/2pp4/8/4P3/PPPPBPPP/RNBQK1NR|
Irregular opening|black-awkward-gen|e3 e6 Be2 c5 b3 Be7|0.12|0|rnbqk1nr/pp1pbppp/4p3/2p5/8/1P2P3/P1PPBPPP/RNBQK1NR|
Irregular opening|white-awkward-gen|e3 g6 Be2 c5 d4 Bg7|0.30|0|rnbqk1nr/pp1pppbp/6p1/2p5/3P4/4P3/PPP1BPPP/RNBQK1NR|
Irregular opening|balanced-gen|e3 g6 Be2 c5 d4 cxd4|0.36|0|rnbqkbnr/pp1ppp1p/6p1/8/3p4/4P3/PPP1BPPP/RNBQK1NR|
Other 1.e4 defence|awkward|e4 Na6 d4 Nh6 Nf3 e6|2.02|0|r1bqkb1r/pppp1ppp/n3p2n/8/3PP3/5N2/PPP2PPP/RNBQKB1R|
Other 1.e4 defence|awkward|e4 Nc6 d4 Nb8 Nf3 d6|1.38|0|rnbqkbnr/ppp1pppp/3p4/8/3PP3/5N2/PPP2PPP/RNBQKB1R|Black moved a piece out and back again
Other 1.e4 defence|unusual|e4 Nc6 d4 d5 Nc3 dxe4|0.18|0|r1bqkbnr/ppp1pppp/2n5/8/3Pp3/2N5/PPP2PPP/R1BQKBNR|
Other 1.e4 defence|balanced-gen|e4 Nc6 d4 d5 Nc3 e6|0.73|0|r1bqkbnr/ppp2ppp/2n1p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR|
Other 1.e4 defence|mainstream|e4 Nf6 e5 Nd5 d4 d6|0.65|0|rnbqkb1r/ppp1pppp/3p4/3nP3/3P4/8/PPP2PPP/RNBQKBNR|
Other 1.e4 defence|awkward|e4 Nf6 e5 Ng8 d4 d6|1.06|0|rnbqkbnr/ppp1pppp/3p4/4P3/3P4/8/PPP2PPP/RNBQKBNR|Black moved a piece out and back again
Other 1.e4 defence|black-awkward-gen|e4 a5 Nf3 g6 Bc4 f5|1.47|0|rnbqkbnr/1pppp2p/6p1/p4p2/2B1P3/5N2/PPPP1PPP/RNBQK2R|
Other 1.e4 defence|black-awkward-gen|e4 a5 d4 e6 c3 d5|0.83|0|rnbqkbnr/1pp2ppp/4p3/p2p4/3PP3/2P5/PP3PPP/RNBQKBNR|
Other 1.e4 defence|black-awkward-gen|e4 a5 d4 g5 Bxg5 Bg7|3.00|0|rnbqk1nr/1pppppbp/8/p5B1/3PP3/8/PPP2PPP/RN1QKBNR|
Other 1.e4 defence|unusual|e4 a6 d4 b5 Nf3 Bb7|0.96|0|rn1qkbnr/1bpppppp/p7/1p6/3PP3/5N2/PPP2PPP/RNBQKB1R|
Other 1.e4 defence|black-awkward-gen|e4 a6 d4 f6 Nf3 h5|2.81|0|rnbqkbnr/1pppp1p1/p4p2/7p/3PP3/5N2/PPP2PPP/RNBQKB1R|
Other 1.e4 defence|awkward|e4 a6 d4 h6 Nf3 e6|1.15|0|rnbqkbnr/1ppp1pp1/p3p2p/8/3PP3/5N2/PPP2PPP/RNBQKB1R|
Other 1.e4 defence|black-awkward-gen|e4 b5 Bxb5 f6 d4 c6|2.82|0|rnbqkbnr/p2pp1pp/2p2p2/1B6/3PP3/8/PPP2PPP/RNBQK1NR|
Other 1.e4 defence|unusual|e4 b6 d4 Bb7 Bd3 e6|0.94|0|rn1qkbnr/pbpp1ppp/1p2p3/8/3PP3/3B4/PPP2PPP/RNBQK1NR|
Other 1.e4 defence|black-awkward-gen|e4 b6 d4 Bb7 Nc3 d6|1.06|0|rn1qkbnr/pbp1pppp/1p1p4/8/3PP3/2N5/PPP2PPP/R1BQKBNR|
Sicilian-type|both-loose-gen|e4 c5 Ba6 e6 Be2 h5|0.29|0|rnbqkbnr/pp1p1pp1/4p3/2p4p/4P3/8/PPPPBPPP/RNBQK1NR|
Sicilian-type|white-awkward-gen|e4 c5 Bd3 Nc6 Nf3 e6|-0.13|0|r1bqkbnr/pp1p1ppp/2n1p3/2p5/4P3/3B1N2/PPPP1PPP/RNBQK2R|
Sicilian-type|awkward|e4 c5 Ke2 Nc6 c3 Nf6|-1.57|0|r1bqkb1r/pp1ppppp/2n2n2/2p5/4P3/2P5/PP1PKPPP/RNBQ1BNR|White moved its king once early and it sits on e2
Sicilian-type|balanced-gen|e4 c5 Nc3 Nc6 Nge2 g6|0.27|0|r1bqkbnr/pp1ppp1p/2n3p1/2p5/4P3/2N5/PPPPNPPP/R1BQKB1R|
Sicilian-type|balanced-gen|e4 c5 Nc3 Nc6 g3 Nf6|0.09|0|r1bqkb1r/pp1ppppp/2n2n2/2p5/4P3/2N3P1/PPPP1P1P/R1BQKBNR|
Sicilian-type|mainstream|e4 c5 Nc3 Nc6 g3 g6|-0.09|0|r1bqkbnr/pp1ppp1p/2n3p1/2p5/4P3/2N3P1/PPPP1P1P/R1BQKBNR|
Sicilian-type|black-awkward-gen|e4 c5 Nc3 Qb6 Be2 e6|0.45|0|rnb1kbnr/pp1p1ppp/1q2p3/2p5/4P3/2N5/PPPPBPPP/R1BQK1NR|Black brought its queen out early
Sicilian-type|black-awkward-gen|e4 c5 Nc3 a6 Nf3 d6|0.49|0|rnbqkbnr/1p2pppp/p2p4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R|
Sicilian-type|balanced-gen|e4 c5 Nc3 d6 Nge2 e5|0.44|0|rnbqkbnr/pp3ppp/3p4/2p1p3/4P3/2N5/PPPPNPPP/R1BQKB1R|
Sicilian-type|white-awkward-gen|e4 c5 Nc3 e6 d4 cxd4|0.07|0|rnbqkbnr/pp1p1ppp/4p3/8/3pP3/2N5/PPP2PPP/R1BQKBNR|
Sicilian-type|white-awkward-gen|e4 c5 Nc3 g6 d4 Bg7|0.77|0|rnbqk1nr/pp1pppbp/6p1/2p5/3PP3/2N5/PPP2PPP/R1BQKBNR|
Sicilian-type|black-awkward-gen|e4 c5 Ne2 Nf6 Nbc3 h6|1.41|0|rnbqkb1r/pp1pppp1/5n1p/2p5/4P3/2N5/PPPPNPPP/R1BQKB1R|
Sicilian-type|white-awkward-gen|e4 c5 Nf3 Nc6 Bb5 Nf6|0.44|0|r1bqkb1r/pp1ppppp/2n2n2/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R|
Sicilian-type|balanced-gen|e4 c5 Nf3 Nc6 Bb5 d6|0.48|0|r1bqkbnr/pp2pppp/2np4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R|
Sicilian-type|sideline|e4 c5 Nf3 Nc6 Bb5 g6|0.30|0|r1bqkbnr/pp1ppp1p/2n3p1/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R|
Sicilian-type|mainstream|e4 c5 Nf3 Nc6 d4 cxd4|0.38|0|r1bqkbnr/pp1ppppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R|
Sicilian-type|black-awkward-gen|e4 c5 Nf3 Qc7 c3 d6|0.90|0|rnb1kbnr/ppq1pppp/3p4/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R|Black brought its queen out early
Sicilian-type|black-awkward-gen|e4 c5 Nf3 a6 c4 d6|0.55|0|rnbqkbnr/1p2pppp/p2p4/2p5/2P1P3/5N2/PP1P1PPP/RNBQKB1R|
Sicilian-type|black-awkward-gen|e4 c5 Nf3 d5 exd5 e6|2.33|0|rnbqkbnr/pp3ppp/4p3/2pP4/8/5N2/PPPP1PPP/RNBQKB1R|
Sicilian-type|white-awkward-gen|e4 c5 Nf3 d6 Ba6 Nxa6|-4.80|0|r1bqkbnr/pp2pppp/n2p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R|White is down 3 points of material
Sicilian-type|sideline|e4 c5 Nf3 d6 Bb5+ Bd7|0.04|0|rn1qkbnr/pp1bpppp/3p4/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R|
Sicilian-type|black-awkward-gen|e4 c5 Nf3 d6 d4 Qa5+|1.08|0|rnb1kbnr/pp2pppp/3p4/q1p5/3PP3/5N2/PPP2PPP/RNBQKB1R|Black brought its queen out early
Sicilian-type|black-awkward-gen|e4 c5 Nf3 d6 d4 Qc7|1.14|0|rnb1kbnr/ppq1pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R|Black brought its queen out early
Sicilian-type|mainstream|e4 c5 Nf3 d6 d4 cxd4|0.27|0|rnbqkbnr/pp2pppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R|
Sicilian-type|mainstream|e4 c5 Nf3 e6 d4 cxd4|0.49|0|rnbqkbnr/pp1p1ppp/4p3/8/3pP3/5N2/PPP2PPP/RNBQKB1R|
Sicilian-type|balanced-gen|e4 c5 Nf3 g6 c3 Nf6|0.67|0|rnbqkb1r/pp1ppp1p/5np1/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R|
Sicilian-type|balanced-gen|e4 c5 Nf3 g6 c3 d5|0.38|0|rnbqkbnr/pp2pp1p/6p1/2pp4/4P3/2P2N2/PP1P1PPP/RNBQKB1R|
Sicilian-type|black-awkward-gen|e4 c5 Nf3 g6 d4 Qc7|2.13|0|rnb1kbnr/ppqppp1p/6p1/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R|Black brought its queen out early
Sicilian-type|awkward|e4 c5 Qh5 Nc6 Nf3 g6|0.60|0|r1bqkbnr/pp1ppp1p/2n3p1/2p4Q/4P3/5N2/PPPP1PPP/RNB1KB1R|White brought its queen out early
Sicilian-type|both-loose-gen|e4 c5 a4 g6 h3 h6|0.40|0|rnbqkbnr/pp1ppp2/6pp/2p5/P3P3/7P/1PPP1PP1/RNBQKBNR|
Sicilian-type|mainstream|e4 c5 c3 Nf6 e5 Nd5|0.19|0|rnbqkb1r/pp1ppppp/8/2pnP3/8/2P5/PP1P1PPP/RNBQKBNR|
Sicilian-type|balanced-gen|e4 c5 c3 e5 Nf3 Nc6|0.37|0|r1bqkbnr/pp1p1ppp/2n5/2p1p3/4P3/2P2N2/PP1P1PPP/RNBQKB1R|
Sicilian-type|white-awkward-gen|e4 c5 c3 e5 c4 d6|0.04|0|rnbqkbnr/pp3ppp/3p4/2p1p3/2P1P3/8/PP1P1PPP/RNBQKBNR|
Sicilian-type|balanced-gen|e4 c5 c3 e6 d4 d5|0.30|0|rnbqkbnr/pp3ppp/4p3/2pp4/3PP3/2P5/PP3PPP/RNBQKBNR|
Sicilian-type|balanced-gen|e4 c5 d4 cxd4 Qxd4 Nc6|0.17|0|r1bqkbnr/pp1ppppp/2n5/8/3QP3/8/PPP2PPP/RNB1KBNR|White brought its queen out early
Sicilian-type|balanced-gen|e4 c5 d4 cxd4 Qxd4 Nf6|0.20|0|rnbqkb1r/pp1ppppp/5n2/8/3QP3/8/PPP2PPP/RNB1KBNR|White brought its queen out early
Sicilian-type|balanced-gen|e4 c5 d4 cxd4 c3 dxc3|-0.30|0|rnbqkbnr/pp1ppppp/8/8/4P3/2p5/PP3PPP/RNBQKBNR|
Sicilian-type|white-awkward-gen|e4 c5 d4 cxd4 f4 d5|-0.32|0|rnbqkbnr/pp2pppp/8/3p4/3pPP2/8/PPP3PP/RNBQKBNR|
Sicilian-type|balanced-gen|e4 c5 d4 e6 d5 Nf6|0.76|0|rnbqkb1r/pp1p1ppp/4pn2/2pP4/4P3/8/PPP2PPP/RNBQKBNR|
Sicilian-type|black-awkward-gen|e4 c5 h3 e6 Nc3 h5|0.60|0|rnbqkbnr/pp1p1pp1/4p3/2p4p/4P3/2N4P/PPPP1PP1/R1BQKBNR|
Caro-Kann-type|awkward|e4 c6 Ke2 d5 d3 e5|-1.30|0|rnbqkbnr/pp3ppp/2p5/3pp3/4P3/3P4/PPP1KPPP/RNBQ1BNR|White moved its king once early and it sits on e2
Caro-Kann-type|white-awkward-gen|e4 c6 Ke2 d5 f3 e5|-2.05|0|rnbqkbnr/pp3ppp/2p5/3pp3/4P3/5P2/PPPPK1PP/RNBQ1BNR|White moved its king once early and it sits on e2
Caro-Kann-type|balanced-gen|e4 c6 Nf3 d5 Nc3 d4|0.82|0|rnbqkbnr/pp2pppp/2p5/8/3pP3/2N2N2/PPPP1PPP/R1BQKB1R|
Caro-Kann-type|black-awkward-gen|e4 c6 Nf3 h6 e5 c5|0.80|0|rnbqkbnr/pp1pppp1/7p/2p1P3/8/5N2/PPPP1PPP/RNBQKB1R|
Caro-Kann-type|balanced-gen|e4 c6 c3 d6 Qc2 Nf6|0.48|0|rnbqkb1r/pp2pppp/2pp1n2/8/4P3/2P5/PPQP1PPP/RNB1KBNR|White brought its queen out early
Caro-Kann-type|black-awkward-gen|e4 c6 c4 e5 Nf3 Nf6|0.47|0|rnbqkb1r/pp1p1ppp/2p2n2/4p3/2P1P3/5N2/PP1P1PPP/RNBQKB1R|
Caro-Kann-type|white-awkward-gen|e4 c6 d4 d5 Bh6 Nxh6|-4.94|0|rnbqkb1r/pp2pppp/2p4n/3p4/3PP3/8/PPP2PPP/RN1QKBNR|White is down 3 points of material
Caro-Kann-type|mainstream|e4 c6 d4 d5 Nc3 dxe4|0.41|0|rnbqkbnr/pp2pppp/2p5/8/3Pp3/2N5/PPP2PPP/R1BQKBNR|
Caro-Kann-type|mainstream|e4 c6 d4 d5 e5 Bf5|0.47|0|rn1qkbnr/pp2pppp/2p5/3pPb2/3P4/8/PPP2PPP/RNBQKBNR|
Caro-Kann-type|black-awkward-gen|e4 c6 d4 d5 e5 c5|0.37|0|rnbqkbnr/pp2pppp/8/2ppP3/3P4/8/PPP2PPP/RNBQKBNR|
Caro-Kann-type|mainstream|e4 c6 d4 d5 exd5 cxd5|0.34|0|rnbqkbnr/pp2pppp/8/3p4/3P4/8/PPP2PPP/RNBQKBNR|
Other 1.e4 defence|awkward|e4 d5 exd5 Kd7 d4 Nf6|3.02|0|rnbq1b1r/pppkpppp/5n2/3P4/3P4/8/PPP2PPP/RNBQKBNR|Black moved its king once early and it sits on d7
Other 1.e4 defence|mainstream|e4 d5 exd5 Qxd5 Nc3 Qa5|0.66|0|rnb1kbnr/ppp1pppp/8/q7/8/2N5/PPPP1PPP/R1BQKBNR|Black brought its queen out early
Other 1.e4 defence|black-awkward-gen|e4 d5 exd5 c6 dxc6 b6|2.41|0|rnbqkbnr/p3pppp/1pP5/8/8/8/PPPP1PPP/RNBQKBNR|Black is down 2 points of material
Other 1.e4 defence|balanced-gen|e4 d6 Nc3 e5 d4 Nf6|0.51|0|rnbqkb1r/ppp2ppp/3p1n2/4p3/3PP3/2N5/PPP2PPP/R1BQKBNR|
Other 1.e4 defence|unusual|e4 d6 d4 Nd7 Nf3 g6|0.66|0|r1bqkbnr/pppnpp1p/3p2p1/8/3PP3/5N2/PPP2PPP/RNBQKB1R|
Other 1.e4 defence|mainstream|e4 d6 d4 Nf6 Nc3 g6|0.66|0|rnbqkb1r/ppp1pp1p/3p1np1/8/3PP3/2N5/PPP2PPP/R1BQKBNR|
Open game|white-awkward-gen|e4 e5 Ba6 Nxa6 Qe2 d6|-5.00|1|r1bqkbnr/ppp2ppp/n2p4/4p3/4P3/8/PPPPQPPP/RNB1K1NR|White brought its queen out early; White is down 3 points of material
Open game|black-awkward-gen|e4 e5 Bc4 Bc5 Nf3 d6|0.35|0|rnbqk1nr/ppp2ppp/3p4/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R|
Open game|sideline|e4 e5 Bc4 Nf6 d3 c6|0.21|0|rnbqkb1r/pp1p1ppp/2p2n2/4p3/2B1P3/3P4/PPP2PPP/RNBQK1NR|
Open game|balanced-gen|e4 e5 Bc4 Nf6 d4 exd4|-0.37|0|rnbqkb1r/pppp1ppp/5n2/8/2BpP3/8/PPP2PPP/RNBQK1NR|
Open game|black-awkward-gen|e4 e5 Bc4 a6 d4 d6|0.78|0|rnbqkbnr/1pp2ppp/p2p4/4p3/2BPP3/8/PPP2PPP/RNBQK1NR|
Open game|white-awkward-gen|e4 e5 Bd3 Nf6 a3 c6|-0.62|0|rnbqkb1r/pp1p1ppp/2p2n2/4p3/4P3/P2B4/1PPP1PPP/RNBQK1NR|
Open game|white-awkward-gen|e4 e5 Be2 Nf6 c3 Nxe4|-0.71|0|rnbqkb1r/pppp1ppp/8/4p3/4n3/2P5/PP1PBPPP/RNBQK1NR|
Open game|awkward|e4 e5 Ke2 Nc6 Kd3 d5|-3.32|0|r1bqkbnr/ppp2ppp/2n5/3pp3/4P3/3K4/PPPP1PPP/RNBQ1BNR|White moved its king 2 times early and it sits on d3
Open game|awkward|e4 e5 Ke2 Nc6 c3 Nf6|-1.41|0|r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2P5/PP1PKPPP/RNBQ1BNR|White moved its king once early and it sits on e2
Open game|awkward|e4 e5 Ke2 d6 d3 Nf6|-1.06|0|rnbqkb1r/ppp2ppp/3p1n2/4p3/4P3/3P4/PPP1KPPP/RNBQ1BNR|White moved its king once early and it sits on e2
Open game|white-awkward-gen|e4 e5 Nc3 Nc6 Bd3 f5|0.14|0|r1bqkbnr/pppp2pp/2n5/4pp2/4P3/2NB4/PPPP1PPP/R1BQK1NR|
Open game|black-awkward-gen|e4 e5 Nc3 Nc6 Nf3 Bd6|0.92|0|r1bqk1nr/pppp1ppp/2nb4/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R|
Open game|balanced-gen|e4 e5 Nc3 Nc6 Nf3 h6|0.70|0|r1bqkbnr/pppp1pp1/2n4p/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R|
Open game|white-awkward-gen|e4 e5 Nc3 Nf6 Nce2 Nxe4|-1.74|0|rnbqkb1r/pppp1ppp/8/4p3/4n3/8/PPPPNPPP/R1BQKBNR|
Open game|mainstream|e4 e5 Nc3 Nf6 f4 d5|-0.12|0|rnbqkb1r/ppp2ppp/5n2/3pp3/4PP2/2N5/PPPP2PP/R1BQKBNR|
Open game|both-loose-gen|e4 e5 Nc3 a5 Nb1 d5|-0.11|0|rnbqkbnr/1pp2ppp/8/p2pp3/4P3/8/PPPP1PPP/RNBQKBNR|White moved a piece out and back again
Open game|black-awkward-gen|e4 e5 Nc3 d6 d4 exd4|0.58|0|rnbqkbnr/ppp2ppp/3p4/8/3pP3/2N5/PPP2PPP/R1BQKBNR|
Open game|both-loose-gen|e4 e5 Nf3 Bd6 d4 Ne7|2.19|0|rnbqk2r/ppppnppp/3b4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R|
Open game|black-awkward-gen|e4 e5 Nf3 Bd6 d4 Qf6|1.97|0|rnb1k1nr/pppp1ppp/3b1q2/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R|Black brought its queen out early
Open game|black-awkward-gen|e4 e5 Nf3 Bd6 d4 exd4|1.01|0|rnbqk1nr/pppp1ppp/3b4/8/3pP3/5N2/PPP2PPP/RNBQKB1R|
Open game|both-loose-gen|e4 e5 Nf3 Be7 Ng1 Nf6|-0.73|0|rnbqk2r/ppppbppp/5n2/4p3/4P3/8/PPPP1PPP/RNBQKBNR|White moved a piece out and back again
Open game|awkward|e4 e5 Nf3 Ke7 Bc4 d6|2.34|0|rnbq1bnr/ppp1kppp/3p4/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R|Black moved its king once early and it sits on e7
Open game|mainstream|e4 e5 Nf3 Nc6 Bb5 Nf6|0.20|0|r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R|
Open game|mainstream|e4 e5 Nf3 Nc6 Bb5 a6|0.36|0|r1bqkbnr/1ppp1ppp/p1n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R|
Open game|mainstream|e4 e5 Nf3 Nc6 Bc4 Bc5|0.15|0|r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R|
Open game|balanced-gen|e4 e5 Nf3 Nc6 Bc4 Nf6|0.38|0|r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R|
Open game|balanced-gen|e4 e5 Nf3 Nc6 Bc4 d6|0.39|0|r1bqkbnr/ppp2ppp/2np4/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R|
Open game|mainstream|e4 e5 Nf3 Nc6 Nc3 Nf6|0.13|0|r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R|
Open game|white-awkward-gen|e4 e5 Nf3 Nc6 Nxe5 Nxe5|-2.81|0|r1bqkbnr/pppp1ppp/8/4n3/4P3/8/PPPP1PPP/RNBQKB1R|White is down 2 points of material
Open game|sideline|e4 e5 Nf3 Nc6 c3 Nf6|-0.24|0|r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2P2N2/PP1P1PPP/RNBQKB1R|
Open game|mainstream|e4 e5 Nf3 Nc6 d4 exd4|0.32|0|r1bqkbnr/pppp1ppp/2n5/8/3pP3/5N2/PPP2PPP/RNBQKB1R|
Open game|mainstream|e4 e5 Nf3 Nf6 Nxe5 d6|0.43|0|rnbqkb1r/ppp2ppp/3p1n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R|
Open game|white-awkward-gen|e4 e5 Nf3 Nf6 c3 Nxe4|-0.28|0|rnbqkb1r/pppp1ppp/8/4p3/4n3/2P2N2/PP1P1PPP/RNBQKB1R|
Open game|sideline|e4 e5 Nf3 Nf6 d4 Nxe4|0.32|0|rnbqkb1r/pppp1ppp/8/4p3/3Pn3/5N2/PPP2PPP/RNBQKB1R|
Open game|black-awkward-gen|e4 e5 Nf3 Qe7 Bc4 Qg5|7.42|1|rnb1kbnr/pppp1ppp/8/4p1q1/2B1P3/5N2/PPPP1PPP/RNBQK2R|Black brought its queen out early
Open game|both-loose-gen|e4 e5 Nf3 Qe7 Bc4 d6|1.06|0|rnb1kbnr/ppp1qppp/3p4/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R|Black brought its queen out early
Open game|both-loose-gen|e4 e5 Nf3 Qe7 Be2 Nc6|1.28|0|r1b1kbnr/ppppqppp/2n5/4p3/4P3/5N2/PPPPBPPP/RNBQK2R|Black brought its queen out early
Open game|black-awkward-gen|e4 e5 Nf3 Qe7 Nc3 Nc6|1.35|0|r1b1kbnr/ppppqppp/2n5/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R|Black brought its queen out early
Open game|black-awkward-gen|e4 e5 Nf3 Qe7 d4 exd4|1.18|0|rnb1kbnr/ppppqppp/8/8/3pP3/5N2/PPP2PPP/RNBQKB1R|Black brought its queen out early
Open game|awkward|e4 e5 Nf3 Qh4 Nxh4 Nf6|6.71|1|rnb1kb1r/pppp1ppp/5n2/4p3/4P2N/8/PPPP1PPP/RNBQKB1R|Black brought its queen out early; Black is down 9 points of material
Open game|balanced-gen|e4 e5 Nf3 d5 exd5 e4|0.89|0|rnbqkbnr/ppp2ppp/8/3P4/4p3/5N2/PPPP1PPP/RNBQKB1R|
Open game|black-awkward-gen|e4 e5 Nf3 d6 Be2 a5|0.78|0|rnbqkbnr/1pp2ppp/3p4/p3p3/4P3/5N2/PPPPBPPP/RNBQK2R|
Open game|balanced-gen|e4 e5 Nf3 d6 d4 exd4|0.45|0|rnbqkbnr/ppp2ppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R|
Open game|white-awkward-gen|e4 e5 Nh3 Nf6 Be2 Nxe4|-1.52|0|rnbqkb1r/pppp1ppp/8/4p3/4n3/7N/PPPPBPPP/RNBQK2R|
Open game|awkward|e4 e5 Qe2 Nc6 c3 Nf6|-0.65|0|r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2P5/PP1PQPPP/RNB1KBNR|White brought its queen out early
Open game|both-loose-gen|e4 e5 Qe2 f5 g3 Be7|0.09|0|rnbqk1nr/ppppb1pp/8/4pp2/4P3/6P1/PPPPQP1P/RNB1KBNR|White brought its queen out early
Open game|awkward|e4 e5 Qh5 Nc6 Bc4 g6|-0.38|0|r1bqkbnr/pppp1p1p/2n3p1/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR|White brought its queen out early
Open game|white-awkward-gen|e4 e5 c4 Nc6 Nf3 Bc5|-0.46|0|r1bqk1nr/pppp1ppp/2n5/2b1p3/2P1P3/5N2/PP1P1PPP/RNBQKB1R|
Open game|black-awkward-gen|e4 e5 d4 d6 Nf3 Qe7|0.96|0|rnb1kbnr/ppp1qppp/3p4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R|Black brought its queen out early
Open game|black-awkward-gen|e4 e5 d4 exd4 Nf3 Bb4+|-0.01|0|rnbqk1nr/pppp1ppp/8/8/1b1pP3/5N2/PPP2PPP/RNBQKB1R|
Open game|sideline|e4 e5 d4 exd4 Qxd4 Nc6|-0.23|0|r1bqkbnr/pppp1ppp/2n5/8/3QP3/8/PPP2PPP/RNB1KBNR|White brought its queen out early
Open game|white-awkward-gen|e4 e5 d4 exd4 Qxd4 Nf6|-0.18|0|rnbqkb1r/pppp1ppp/5n2/8/3QP3/8/PPP2PPP/RNB1KBNR|White brought its queen out early
Open game|white-awkward-gen|e4 e5 f3 Nf6 d4 exd4|-0.62|0|rnbqkb1r/pppp1ppp/5n2/8/3pP3/5P2/PPP3PP/RNBQKBNR|
Open game|sideline|e4 e5 f4 Bc5 Nf3 d6|0.14|0|rnbqk1nr/ppp2ppp/3p4/2b1p3/4PP2/5N2/PPPP2PP/RNBQKB1R|
Open game|mainstream|e4 e5 f4 exf4 Nf3 g5|-0.60|0|rnbqkbnr/pppp1p1p/8/6p1/4Pp2/5N2/PPPP2PP/RNBQKB1R|
Open game|white-awkward-gen|e4 e5 f4 exf4 Qf3 Nc6|-0.97|0|r1bqkbnr/pppp1ppp/2n5/8/4Pp2/5Q2/PPPP2PP/RNB1KBNR|White brought its queen out early
Open game|awkward|e4 e5 h4 d5 Rh3 Nf6|-2.63|0|rnbqkb1r/ppp2ppp/5n2/3pp3/4P2P/7R/PPPP1PP1/RNBQKBN1|
French-type|white-awkward-gen|e4 e6 Ba6 Nxa6 Qe2 d5|-4.96|0|r1bqkbnr/ppp2ppp/n3p3/3p4/4P3/8/PPPPQPPP/RNB1K1NR|White brought its queen out early; White is down 3 points of material
French-type|awkward|e4 e6 Ke2 d5 d3 Nf6|-0.80|0|rnbqkb1r/ppp2ppp/4pn2/3p4/4P3/3P4/PPP1KPPP/RNBQ1BNR|White moved its king once early and it sits on e2
French-type|white-awkward-gen|e4 e6 Nc3 c5 Nf3 Nf6|0.61|0|rnbqkb1r/pp1p1ppp/4pn2/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R|
French-type|black-awkward-gen|e4 e6 Nf3 d5 e5 Bd6|5.01|1|rnbqk1nr/ppp2ppp/3bp3/3pP3/8/5N2/PPPP1PPP/RNBQKB1R|
French-type|black-awkward-gen|e4 e6 Nf3 d6 d4 Nf6|0.73|0|rnbqkb1r/ppp2ppp/3ppn2/8/3PP3/5N2/PPP2PPP/RNBQKB1R|
French-type|white-awkward-gen|e4 e6 Nh3 c5 g3 d5|-0.01|0|rnbqkbnr/pp3ppp/4p3/2pp4/4P3/6PN/PPPP1P1P/RNBQKB1R|
French-type|white-awkward-gen|e4 e6 a3 c5 Nf3 Nc6|0.29|0|r1bqkbnr/pp1p1ppp/2n1p3/2p5/4P3/P4N2/1PPP1PPP/RNBQKB1R|
French-type|white-awkward-gen|e4 e6 a3 d5 e5 c5|-0.50|0|rnbqkbnr/pp3ppp/4p3/2ppP3/8/P7/1PPP1PPP/RNBQKBNR|
French-type|white-awkward-gen|e4 e6 a3 d5 exd5 exd5|-0.18|0|rnbqkbnr/ppp2ppp/8/3p4/8/P7/1PPP1PPP/RNBQKBNR|
French-type|awkward|e4 e6 d4 Ke7 Nf3 d6|1.93|0|rnbq1bnr/ppp1kppp/3pp3/8/3PP3/5N2/PPP2PPP/RNBQKB1R|Black moved its king once early and it sits on e7
French-type|black-awkward-gen|e4 e6 d4 Nf6 e5 Ng8|1.07|0|rnbqkbnr/pppp1ppp/4p3/4P3/3P4/8/PPP2PPP/RNBQKBNR|Black moved a piece out and back again
French-type|white-awkward-gen|e4 e6 d4 a6 c3 c5|0.66|0|rnbqkbnr/1p1p1ppp/p3p3/2p5/3PP3/2P5/PP3PPP/RNBQKBNR|
French-type|mainstream|e4 e6 d4 d5 Nc3 Bb4|0.58|0|rnbqk1nr/ppp2ppp/4p3/3p4/1b1PP3/2N5/PPP2PPP/R1BQKBNR|
French-type|mainstream|e4 e6 d4 d5 Nc3 Nf6|0.46|0|rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR|
French-type|white-awkward-gen|e4 e6 d4 d5 Nc3 a6|0.50|0|rnbqkbnr/1pp2ppp/p3p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR|
French-type|white-awkward-gen|e4 e6 d4 d5 Nc3 dxe4|0.46|0|rnbqkbnr/ppp2ppp/4p3/8/3Pp3/2N5/PPP2PPP/R1BQKBNR|
French-type|mainstream|e4 e6 d4 d5 Nd2 c5|0.25|0|rnbqkbnr/pp3ppp/4p3/2pp4/3PP3/8/PPPN1PPP/R1BQKBNR|
French-type|balanced-gen|e4 e6 d4 d5 e5 Bd7|0.29|0|rn1qkbnr/pppb1ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR|
French-type|mainstream|e4 e6 d4 d5 e5 c5|0.29|0|rnbqkbnr/pp3ppp/4p3/2ppP3/3P4/8/PPP2PPP/RNBQKBNR|
French-type|sideline|e4 e6 d4 d5 exd5 exd5|0.22|0|rnbqkbnr/ppp2ppp/8/3p4/3P4/8/PPP2PPP/RNBQKBNR|
French-type|black-awkward-gen|e4 e6 g3 c5 Nf3 Nc6|0.09|0|r1bqkbnr/pp1p1ppp/2n1p3/2p5/4P3/5NP1/PPPP1P1P/RNBQKB1R|
French-type|balanced-gen|e4 e6 h3 c5 Nf3 Nc6|0.16|0|r1bqkbnr/pp1p1ppp/2n1p3/2p5/4P3/5N1P/PPPP1PP1/RNBQKB1R|
Other 1.e4 defence|awkward|e4 f5 exf5 Kf7 d4 d5|3.64|0|rnbq1bnr/ppp1pkpp/8/3p1P2/3P4/8/PPP2PPP/RNBQKBNR|Black moved its king once early and it sits on f7
Other 1.e4 defence|awkward|e4 f6 d4 Kf7 Nc3 e6|2.02|0|rnbq1bnr/pppp1kpp/4pp2/8/3PP3/2N5/PPP2PPP/R1BQKBNR|Black moved its king once early and it sits on f7
Other 1.e4 defence|black-awkward-gen|e4 f6 d4 c6 Nc3 e6|1.59|0|rnbqkbnr/pp1p2pp/2p1pp2/8/3PP3/2N5/PPP2PPP/R1BQKBNR|
Other 1.e4 defence|awkward|e4 f6 d4 g5 g4 d6|1.63|0|rnbqkbnr/ppp1p2p/3p1p2/6p1/3PP1P1/8/PPP2P1P/RNBQKBNR|
Other 1.e4 defence|awkward|e4 g5 d4 Bg7 h4 gxh4|1.52|0|rnbqk1nr/ppppppbp/8/8/3PP2p/8/PPP2PP1/RNBQKBNR|
Other 1.e4 defence|unusual|e4 g6 d4 Bg7 Nc3 d6|0.67|0|rnbqk1nr/ppp1ppbp/3p2p1/8/3PP3/2N5/PPP2PPP/R1BQKBNR|
Other 1.e4 defence|black-awkward-gen|e4 g6 d4 d6 h3 Nf6|0.41|0|rnbqkb1r/ppp1pp1p/3p1np1/8/3PP3/7P/PPP2PP1/RNBQKBNR|
Other 1.e4 defence|awkward|e4 h5 d4 a5 Nf3 e6|1.73|0|rnbqkbnr/1ppp1pp1/4p3/p6p/3PP3/5N2/PPP2PPP/RNBQKB1R|
Other 1.e4 defence|awkward|e4 h6 d4 a6 Nf3 b6|1.24|0|rnbqkbnr/2ppppp1/pp5p/8/3PP3/5N2/PPP2PPP/RNBQKB1R|
Irregular opening|awkward|f3 d5 g4 e5 h3 Nc6|-2.58|0|r1bqkbnr/ppp2ppp/2n5/3pp3/6P1/5P1P/PPPPP3/RNBQKBNR|
Irregular opening|awkward|f3 e5 Kf2 d5 d3 Nc6|-2.19|0|r1bqkbnr/ppp2ppp/2n5/3pp3/8/3P1P2/PPP1PKPP/RNBQ1BNR|White moved its king once early and it sits on f2
Irregular opening|white-awkward-gen|f4 Nf6 c4 e6 f5 exf5|-2.25|0|rnbqkb1r/pppp1ppp/5n2/5p2/2P5/8/PP1PP1PP/RNBQKBNR|
Irregular opening|both-loose-gen|f4 b5 c3 Bb7 d3 Nh6|0.07|0|rn1qkb1r/pbpppppp/7n/1p6/5P2/2PP4/PP2P1PP/RNBQKBNR|
Irregular opening|sideline|f4 d5 Nf3 Nf6 e3 g6|-0.18|0|rnbqkb1r/ppp1pp1p/5np1/3p4/5P2/4PN2/PPPP2PP/RNBQKB1R|
Irregular opening|balanced-gen|g3 c5 Nf3 g6 Bg2 Nf6|0.31|0|rnbqkb1r/pp1ppp1p/5np1/2p5/8/5NP1/PPPPPPBP/RNBQK2R|
Irregular opening|white-awkward-gen|g3 c5 h3 d5 d3 g6|-0.24|0|rnbqkbnr/pp2pp1p/6p1/2pp4/8/3P2PP/PPP1PP2/RNBQKBNR|
Irregular opening|both-loose-gen|g3 d5 d4 c5 Bf4 cxd4|-0.41|0|rnbqkbnr/pp2pppp/8/3p4/3p1B2/6P1/PPP1PP1P/RN1QKBNR|
Irregular opening|balanced-gen|g3 d5 d4 c5 Bg2 Nf6|-0.02|0|rnbqkb1r/pp2pppp/5n2/2pp4/3P4/6P1/PPP1PPBP/RNBQK1NR|
Irregular opening|both-loose-gen|g3 d5 g4 e6 Nf3 c5|-1.11|0|rnbqkbnr/pp3ppp/4p3/2pp4/6P1/5N2/PPPPPP1P/RNBQKB1R|
Irregular opening|balanced-gen|g3 e5 d4 exd4 Nf3 c5|0.12|0|rnbqkbnr/pp1p1ppp/8/2p5/3p4/5NP1/PPP1PP1P/RNBQKB1R|
Irregular opening|black-awkward-gen|g3 g6 Bg2 Bg7 c4 c6|0.26|0|rnbqk1nr/pp1pppbp/2p3p1/8/2P5/6P1/PP1PPPBP/RNBQK1NR|
Irregular opening|both-loose-gen|g3 g6 c4 c6 a4 d5|0.19|0|rnbqkbnr/pp2pp1p/2p3p1/3p4/P1P5/6P1/1P1PPP1P/RNBQKBNR|
Irregular opening|unusual|g4 d5 Bg2 c6 h3 e5|-1.05|0|rnbqkbnr/pp3ppp/2p5/3pp3/6P1/7P/PPPPPPB1/RNBQK1NR|
Irregular opening|awkward|h3 d5 g3 e5 Bg2 Nf6|-0.77|0|rnbqkb1r/ppp2ppp/5n2/3pp3/8/6PP/PPPPPPB1/RNBQK1NR|
Irregular opening|awkward|h3 e5 a3 d5 e3 Nf6|-0.51|0|rnbqkb1r/ppp2ppp/5n2/3pp3/8/P3P2P/1PPP1PP1/RNBQKBNR|
Irregular opening|both-loose-gen|h3 g5 c4 c5 Nf3 b6|1.49|0|rnbqkbnr/p2ppp1p/1p6/2p3p1/2P5/5N1P/PP1PPPP1/RNBQKB1R|
Irregular opening|white-awkward-gen|h4 e5 e4 Nf6 Nc3 d5|-0.30|0|rnbqkb1r/ppp2ppp/5n2/3pp3/4P2P/2N5/PPPP1PP1/R1BQKBNR|
Irregular opening|both-loose-gen|h4 h5 c4 c5 Qc2 g6|-0.17|0|rnbqkbnr/pp1ppp2/6p1/2p4p/2P4P/8/PPQPPPP1/RNB1KBNR|White brought its queen out early
Irregular opening|awkward|Na3 e5 Nh3 d5 d3 Nc6 e3 Nf6|-1.59|0|r1bqkb1r/ppp2ppp/2n2n2/3pp3/8/N2PP2N/PPP2PPP/R1BQKB1R|
Irregular opening|both-loose-gen|Nc3 d5 d4 Be6 Bf4 Qc8 Nf3 f5|1.41|0|rnq1kbnr/ppp1p1pp/4b3/3p1p2/3P1B2/2N2N2/PPP1PPPP/R2QKB1R|Black brought its queen out early
Irregular opening|unusual|Nc3 d5 d4 Nf6 Bf4 e6 e3 Bd6|0.20|0|rnbqk2r/ppp2ppp/3bpn2/3p4/3P1B2/2N1P3/PPP2PPP/R2QKBNR|
Irregular opening|both-loose-gen|Nc3 d5 g3 d4 Na4 Qd5 Nc3 Qc6|-3.55|0|rnb1kbnr/ppp1pppp/2q5/8/3p4/2N3P1/PPPPPP1P/R1BQKBNR|Black brought its queen out early
Reti/king's-knight opening|white-awkward-gen|Nf3 Nf6 c3 e6 d4 c5 Kd2 cxd4|-1.54|0|rnbqkb1r/pp1p1ppp/4pn2/8/3p4/2P2N2/PP1KPPPP/RNBQ1B1R|White moved its king once early and it sits on d2
Reti/king's-knight opening|both-loose-gen|Nf3 Nf6 c4 c5 Nc3 d6 Rb1 Bd7|0.44|0|rn1qkb1r/pp1bpppp/3p1n2/2p5/2P5/2N2N2/PP1PPPPP/1RBQKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 Nf6 c4 c5 Rg1 Nc6 g4 e6|-0.52|0|r1bqkb1r/pp1p1ppp/2n1pn2/2p5/2P3P1/5N2/PP1PPP1P/RNBQKBR1|
Reti/king's-knight opening|sideline|Nf3 Nf6 c4 c5 g3 b6 Bg2 Bb7|0.35|0|rn1qkb1r/pb1ppppp/1p3n2/2p5/2P5/5NP1/PP1PPPBP/RNBQK2R|
Reti/king's-knight opening|balanced-gen|Nf3 Nf6 d4 d5 g3 c5 c4 dxc4|0.01|0|rnbqkb1r/pp2pppp/5n2/2p5/2pP4/5NP1/PP2PP1P/RNBQKB1R|
Reti/king's-knight opening|black-awkward-gen|Nf3 Nf6 d4 g6 c4 e6 Nc3 d5|0.68|0|rnbqkb1r/ppp2p1p/4pnp1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 Nf6 g3 c6 Bg2 a5 Ng5 e5|-0.32|0|rnbqkb1r/1p1p1ppp/2p2n2/p3p1N1/8/6P1/PPPPPPBP/RNBQK2R|
Reti/king's-knight opening|black-awkward-gen|Nf3 Nh6 e4 c6 Nc3 d5 d4 e6|1.84|0|rnbqkb1r/pp3ppp/2p1p2n/3p4/3PP3/2N2N2/PPP2PPP/R1BQKB1R|
Reti/king's-knight opening|balanced-gen|Nf3 c5 c4 g6 e3 Nf6 d4 cxd4|0.16|0|rnbqkb1r/pp1ppp1p/5np1/8/2Pp4/4PN2/PP3PPP/RNBQKB1R|
Reti/king's-knight opening|black-awkward-gen|Nf3 c5 e4 e6 d4 a6 c4 h6|1.15|0|rnbqkbnr/1p1p1pp1/p3p2p/2p5/2PPP3/5N2/PP3PPP/RNBQKB1R|
Reti/king's-knight opening|awkward|Nf3 d5 Ng1 Nf6 Nf3 e6 Ng1 c5|-1.31|0|rnbqkb1r/pp3ppp/4pn2/2pp4/8/8/PPPPPPPP/RNBQKBNR|White moved a piece out and back again
Reti/king's-knight opening|white-awkward-gen|Nf3 d5 Ng5 e5 c4 Qxg5 cxd5 Bd6|-3.89|0|rnb1k1nr/ppp2ppp/3b4/3Pp1q1/8/8/PP1PPPPP/RNBQKB1R|Black brought its queen out early; White is down 2 points of material
Reti/king's-knight opening|white-awkward-gen|Nf3 d5 Rg1 e6 g3 Nf6 Bg2 h6|-1.01|0|rnbqkb1r/ppp2pp1/4pn1p/3p4/8/5NP1/PPPPPPBP/RNBQK1R1|
Reti/king's-knight opening|black-awkward-gen|Nf3 d5 c4 Nc6 cxd5 Nf6 dxc6 e5|4.78|0|r1bqkb1r/ppp2ppp/2P2n2/4p3/8/5N2/PP1PPPPP/RNBQKB1R|Black is down 4 points of material
Reti/king's-knight opening|black-awkward-gen|Nf3 d5 c4 d4 b4 c6 Bb2 a5|1.13|0|rnbqkbnr/1p2pppp/2p5/p7/1PPp4/5N2/PB1PPPPP/RN1QKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 d5 c4 e6 Nd4 e5 Qa4+ Bd7|-3.31|0|rn1qkbnr/pppb1ppp/8/3pp3/Q1PN4/8/PP1PPPPP/RNB1KB1R|
Reti/king's-knight opening|mainstream|Nf3 d5 c4 e6 g3 Nf6 Bg2 Be7|0.26|0|rnbqk2r/ppp1bppp/4pn2/3p4/2P5/5NP1/PP1PPPBP/RNBQK2R|
Reti/king's-knight opening|white-awkward-gen|Nf3 d5 d4 Bf5 e3 c6 c4 Nf6|0.32|0|rn1qkb1r/pp2pppp/2p2n2/3p1b2/2PP4/4PN2/PP3PPP/RNBQKB1R|
Reti/king's-knight opening|balanced-gen|Nf3 d5 d4 c5 dxc5 Nf6 a3 e6|0.07|0|rnbqkb1r/pp3ppp/4pn2/2Pp4/8/P4N2/1PP1PPPP/RNBQKB1R|
Reti/king's-knight opening|black-awkward-gen|Nf3 d5 d4 c6 Bf4 Nf6 e3 Bf5|0.36|0|rn1qkb1r/pp2pppp/2p2n2/3p1b2/3P1B2/4PN2/PPP2PPP/RN1QKB1R|
Reti/king's-knight opening|balanced-gen|Nf3 d5 d4 e6 c4 dxc4 e3 a6|0.30|0|rnbqkbnr/1pp2ppp/p3p3/8/2pP4/4PN2/PP3PPP/RNBQKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 d5 g3 Bf5 c4 e6 Na3 Bxa3|-0.11|0|rn1qk1nr/ppp2ppp/4p3/3p1b2/2P5/b4NP1/PP1PPP1P/R1BQKB1R|
Reti/king's-knight opening|black-awkward-gen|Nf3 d5 g3 Nf6 Bg2 Ng4 O-O c6|0.81|0|rnbqkb1r/pp2pppp/2p5/3p4/6n1/5NP1/PPPPPPBP/RNBQ1RK1|
Reti/king's-knight opening|sideline|Nf3 d5 g3 Nf6 Bg2 e6 O-O Be7|0.34|0|rnbqk2r/ppp1bppp/4pn2/3p4/8/5NP1/PPPPPPBP/RNBQ1RK1|
Reti/king's-knight opening|balanced-gen|Nf3 d5 g3 Nf6 Bg2 g6 O-O c5|0.26|0|rnbqkb1r/pp2pp1p/5np1/2pp4/8/5NP1/PPPPPPBP/RNBQ1RK1|
Reti/king's-knight opening|balanced-gen|Nf3 d5 g3 Nf6 d4 Bf5 Nh4 Be4|0.07|0|rn1qkb1r/ppp1pppp/5n2/3p4/3Pb2N/6P1/PPP1PP1P/RNBQKB1R|
Reti/king's-knight opening|balanced-gen|Nf3 d5 g3 c5 Bg2 Nf6 d4 cxd4|-0.06|0|rnbqkb1r/pp2pppp/5n2/3p4/3p4/5NP1/PPP1PPBP/RNBQK2R|
Reti/king's-knight opening|black-awkward-gen|Nf3 d6 c4 e5 g3 b5 Bg2 d5|2.33|0|rnbqkbnr/p1p2ppp/8/1p1pp3/2P5/5NP1/PP1PPPBP/RNBQK2R|
Reti/king's-knight opening|white-awkward-gen|Nf3 e6 Na3 Nf6 Nd4 e5 Nf3 e4|-1.48|0|rnbqkb1r/pppp1ppp/5n2/8/4p3/N4N2/PPPPPPPP/R1BQKB1R|
Reti/king's-knight opening|balanced-gen|Nf3 e6 c4 Nf6 g3 d5 d4 c6|0.35|0|rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/5NP1/PP2PP1P/RNBQKB1R|
Reti/king's-knight opening|balanced-gen|Nf3 e6 c4 c5 g3 Nc6 d4 d5|0.35|0|r1bqkbnr/pp3ppp/2n1p3/2pp4/2PP4/5NP1/PP2PP1P/RNBQKB1R|
Reti/king's-knight opening|balanced-gen|Nf3 e6 e4 d5 e5 d4 d3 b6|0.53|0|rnbqkbnr/p1p2ppp/1p2p3/4P3/3p4/3P1N2/PPP2PPP/RNBQKB1R|
Irregular opening|both-loose-gen|Nh3 Nc6 d4 h6 f4 Nb8 Nf2 a6|1.11|0|rnbqkbnr/1pppppp1/p6p/8/3P1P2/8/PPP1PNPP/RNBQKB1R|Black moved a piece out and back again
Irregular opening|white-awkward-gen|Nh3 d5 d4 c5 Rg1 cxd4 f4 Nc6|-3.09|0|r1bqkbnr/pp2pppp/2n5/3p4/3p1P2/7N/PPP1P1PP/RNBQKBR1|
Irregular opening|unusual|Nh3 d5 g3 e5 f4 exf4 gxf4 Nf6|-1.65|0|rnbqkb1r/ppp2ppp/5n2/3p4/5P2/7N/PPPPP2P/RNBQKB1R|
Irregular opening|awkward|a3 d5 a4 e5 e3 Nf6 d3 Nc6|-1.11|0|r1bqkb1r/ppp2ppp/2n2n2/3pp3/P7/3PP3/1PP2PPP/RNBQKBNR|
Irregular opening|unusual|a3 e5 c4 Nf6 Nc3 d5 cxd5 Nxd5|-0.12|0|rnbqkb1r/ppp2ppp/8/3np3/8/P1N5/1P1PPPPP/R1BQKBNR|
Irregular opening|both-loose-gen|a3 e5 e3 d5 d4 Qd6 dxe5 Qe7|2.18|0|rnb1kbnr/ppp1qppp/8/3pP3/8/P3P3/1PP2PPP/RNBQKBNR|Black brought its queen out early
Irregular opening|unusual|a4 d5 d4 Nf6 Nf3 e6 e3 c5|-0.13|0|rnbqkb1r/pp3ppp/4pn2/2pp4/P2P4/4PN2/1PP2PPP/RNBQKB1R|
Irregular opening|white-awkward-gen|a4 e5 d4 exd4 a5 Nc6 Ra4 Nf6|-1.20|0|r1bqkb1r/pppp1ppp/2n2n2/P7/R2p4/8/1PP1PPPP/1NBQKBNR|
Irregular opening|white-awkward-gen|a4 e5 e4 Nf6 Qe2 Bc5 h3 d5|-1.10|0|rnbqk2r/ppp2ppp/5n2/2bpp3/P3P3/7P/1PPPQPP1/RNB1KBNR|White brought its queen out early
Irregular opening|awkward|a4 e5 h4 d5 Ra3 Nc6 Rg3 Nf6|-2.45|0|r1bqkb1r/ppp2ppp/2n2n2/3pp3/P6P/6R1/1PPPPPP1/1NBQKBNR|
Irregular opening|both-loose-gen|b3 Nc6 d4 e5 c3 a6 Bh6 exd4|-2.06|0|r1bqkbnr/1ppp1ppp/p1n4B/8/3p4/1PP5/P3PPPP/RN1QKBNR|
Irregular opening|white-awkward-gen|b3 Nf6 d4 c5 Nf3 cxd4 Bb2 e5|-1.53|0|rnbqkb1r/pp1p1ppp/5n2/4p3/3p4/1P3N2/PBP1PPPP/RN1QKB1R|
Irregular opening|sideline|b3 e5 Bb2 Nc6 e3 Nf6 Bb5 Bd6|-0.34|0|r1bqk2r/pppp1ppp/2nb1n2/1B2p3/8/1P2P3/PBPP1PPP/RN1QK1NR|
Irregular opening|white-awkward-gen|b4 Nf6 Nf3 d6 c4 c6 d4 a5|-0.12|0|rnbqkb1r/1p2pppp/2pp1n2/p7/1PPP4/5N2/P3PPPP/RNBQKB1R|
Irregular opening|white-awkward-gen|b4 Nf6 a4 e5 e3 Bxb4 c3 Ba5|-1.67|0|rnbqk2r/pppp1ppp/5n2/b3p3/P7/2P1P3/3P1PPP/RNBQKBNR|
Irregular opening|unusual|b4 e5 Bb2 Bxb4 Bxe5 Nf6 c4 O-O|-0.32|0|rnbq1rk1/pppp1ppp/5n2/4B3/1bP5/8/P2PPPPP/RN1QKBNR|
Irregular opening|white-awkward-gen|c3 d5 d4 c5 e3 Qc7 dxc5 Qxc5|0.41|0|rnb1kbnr/pp2pppp/8/2qp4/8/2P1P3/PP3PPP/RNBQKBNR|Black brought its queen out early
Irregular opening|both-loose-gen|c3 e5 e3 Bc5 d4 d6 dxc5 Nd7|4.24|0|r1bqk1nr/pppn1ppp/3p4/2P1p3/8/2P1P3/PP3PPP/RNBQKBNR|Black is down 3 points of material
Irregular opening|both-loose-gen|c3 g6 e3 d6 Nh3 Bg7 d4 Nf6|-0.52|0|rnbqk2r/ppp1ppbp/3p1np1/8/3P4/2P1P2N/PP3PPP/RNBQKB1R|
English-type|balanced-gen|c4 Nf6 d4 e6 Bg5 h6 Bxf6 Bb4+|0.09|0|rnbqk2r/pppp1pp1/4pB1p/8/1bPP4/8/PP2PPPP/RN1QKBNR|Black is down 3 points of material
English-type|black-awkward-gen|c4 b5 cxb5 Bb7 Nc3 d6 e3 g6|1.42|0|rn1qkbnr/pbp1pp1p/3p2p1/1P6/8/2N1P3/PP1P1PPP/R1BQKBNR|
English-type|mainstream|c4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7|0.19|0|r1bqk1nr/pp1pppbp/2n3p1/2p5/2P5/2N3P1/PP1PPPBP/R1BQK1NR|
English-type|balanced-gen|c4 c5 Nf3 Nf6 Nc3 d5 cxd5 Nxd5|0.21|0|rnbqkb1r/pp2pppp/8/2pn4/8/2N2N2/PP1PPPPP/R1BQKB1R|
English-type|both-loose-gen|c4 c5 Qa4 b6 b4 h6 Ba3 e5|0.09|0|rnbqkbnr/p2p1pp1/1p5p/2p1p3/QPP5/B7/P2PPPPP/RN2KBNR|White brought its queen out early
English-type|sideline|c4 e5 Nc3 Nc6 Nf3 Nf6 e3 Bb4|-0.10|0|r1bqk2r/pppp1ppp/2n2n2/4p3/1bP5/2N1PN2/PP1P1PPP/R1BQKB1R|
English-type|mainstream|c4 e5 Nc3 Nf6 Nf3 Nc6 g3 d5|0.17|0|r1bqkb1r/ppp2ppp/2n2n2/3pp3/2P5/2N2NP1/PP1PPP1P/R1BQKB1R|
English-type|both-loose-gen|c4 e5 Nc3 Qf6 f3 Qd8 a3 d6|0.16|0|rnbqkbnr/ppp2ppp/3p4/4p3/2P5/P1N2P2/1P1PP1PP/R1BQKBNR|Black brought its queen out early; Black moved a piece out and back again
English-type|both-loose-gen|c4 e5 Nf3 Qe7 Ng1 g6 d3 f5|-0.08|0|rnb1kbnr/ppppq2p/6p1/4pp2/2P5/3P4/PP2PPPP/RNBQKBNR|White moved a piece out and back again; Black brought its queen out early
English-type|both-loose-gen|c4 e5 b3 a6 Bb2 Nf6 Nf3 g6|1.54|0|rnbqkb1r/1ppp1p1p/p4np1/4p3/2P5/1P3N2/PB1PPPPP/RN1QKB1R|
English-type|balanced-gen|c4 e5 d3 Nc6 Nf3 Nge7 e4 d6|0.07|0|r1bqkb1r/ppp1nppp/2np4/4p3/2P1P3/3P1N2/PP3PPP/RNBQKB1R|
English-type|black-awkward-gen|c4 e5 g3 Nc6 Bg2 Nge7 Nc3 g6|0.39|0|r1bqkb1r/ppppnp1p/2n3p1/4p3/2P5/2N3P1/PP1PPPBP/R1BQK1NR|
English-type|balanced-gen|c4 e5 g3 Nc6 a3 Nge7 d3 a5|-0.21|0|r1bqkb1r/1pppnppp/2n5/p3p3/2P5/P2P2P1/1P2PP1P/RNBQKBNR|
English-type|balanced-gen|c4 e5 g3 Nf6 Nc3 c6 d4 e4|0.18|0|rnbqkb1r/pp1p1ppp/2p2n2/8/2PPp3/2N3P1/PP2PP1P/R1BQKBNR|
English-type|balanced-gen|c4 e5 g3 Nf6 d3 d5 Nf3 dxc4|-0.34|0|rnbqkb1r/ppp2ppp/5n2/4p3/2p5/3P1NP1/PP2PP1P/RNBQKB1R|
English-type|white-awkward-gen|c4 e5 g3 c6 d4 Bb4+ Nc3 e4|-0.07|0|rnbqk1nr/pp1p1ppp/2p5/8/1bPPp3/2N3P1/PP2PP1P/R1BQKBNR|
English-type|black-awkward-gen|c4 e5 g3 g5 d4 g4 h3 exd4|2.21|0|rnbqkbnr/pppp1p1p/8/8/2Pp2p1/6PP/PP2PP2/RNBQKBNR|
English-type|balanced-gen|c4 e6 Nf3 Nf6 g3 Be7 Nc3 d5|0.22|0|rnbqk2r/ppp1bppp/4pn2/3p4/2P5/2N2NP1/PP1PPP1P/R1BQKB1R|
Irregular opening|both-loose-gen|d3 Nf6 e4 e6 e5 c6 d4 Nd5|1.53|0|rnbqkb1r/pp1p1ppp/2p1p3/3nP3/3P4/8/PPP2PPP/RNBQKBNR|
Irregular opening|unusual|d3 d5 Nd2 e5 e4 Nf6 Ngf3 Nc6|-0.24|0|r1bqkb1r/ppp2ppp/2n2n2/3pp3/4P3/3P1N2/PPPN1PPP/R1BQKB1R|
Irregular opening|white-awkward-gen|d3 e6 Nf3 d5 c4 dxc4 Qa4+ Bd7|-0.15|0|rn1qkbnr/pppb1ppp/4p3/8/Q1p5/3P1N2/PP2PPPP/RNB1KB1R|
Indian-type|white-awkward-gen|d4 Nf6 Bf4 d5 e3 c5 Be2 Nc6|0.03|0|r1bqkb1r/pp2pppp/2n2n2/2pp4/3P1B2/4P3/PPP1BPPP/RN1QK1NR|
Indian-type|sideline|d4 Nf6 Bf4 g6 e3 Bg7 Nf3 O-O|0.00|0|rnbq1rk1/ppppppbp/5np1/8/3P1B2/4PN2/PPP2PPP/RN1QKB1R|
Indian-type|sideline|d4 Nf6 Bg5 Ne4 Bf4 c5 f3 Qa5+|0.54|0|rnb1kb1r/pp1ppppp/8/q1p5/3PnB2/5P2/PPP1P1PP/RN1QKBNR|
Indian-type|balanced-gen|d4 Nf6 Nf3 d5 c4 dxc4 Qa4+ Nc6|0.20|0|r1bqkb1r/ppp1pppp/2n2n2/8/Q1pP4/5N2/PP2PPPP/RNB1KB1R|
Indian-type|balanced-gen|d4 Nf6 Nf3 d5 e3 e6 c4 c5|0.13|0|rnbqkb1r/pp3ppp/4pn2/2pp4/2PP4/4PN2/PP3PPP/RNBQKB1R|
Indian-type|sideline|d4 Nf6 Nf3 e6 Bg5 c5 e3 Be7|0.17|0|rnbqk2r/pp1pbppp/4pn2/2p3B1/3P4/4PN2/PPP2PPP/RN1QKB1R|
Indian-type|unusual|d4 Nf6 c4 Nc6 Nf3 e6 Nc3 Bb4|0.41|0|r1bqk2r/pppp1ppp/2n1pn2/8/1bPP4/2N2N2/PP2PPPP/R1BQKB1R|
Indian-type|sideline|d4 Nf6 c4 c5 d5 b5 cxb5 a6|0.56|0|rnbqkb1r/3ppppp/p4n2/1PpP4/8/8/PP2PPPP/RNBQKBNR|
Indian-type|mainstream|d4 Nf6 c4 c5 d5 e6 Nc3 exd5|0.69|0|rnbqkb1r/pp1p1ppp/5n2/2pp4/2P5/2N5/PP2PPPP/R1BQKBNR|
Indian-type|balanced-gen|d4 Nf6 c4 c6 Nc3 d5 e3 Nbd7|0.22|0|r1bqkb1r/pp1npppp/2p2n2/3p4/2PP4/2N1P3/PP3PPP/R1BQKBNR|
Indian-type|black-awkward-gen|d4 Nf6 c4 c6 Nc3 e6 e4 Ng8|1.91|0|rnbqkbnr/pp1p1ppp/2p1p3/8/2PPP3/2N5/PP3PPP/R1BQKBNR|Black moved a piece out and back again
Indian-type|balanced-gen|d4 Nf6 c4 c6 Qc2 d5 e3 g6|0.09|0|rnbqkb1r/pp2pp1p/2p2np1/3p4/2PP4/4P3/PPQ2PPP/RNB1KBNR|White brought its queen out early
Indian-type|unusual|d4 Nf6 c4 d6 Nc3 e5 Nf3 Nbd7|0.69|0|r1bqkb1r/pppn1ppp/3p1n2/4p3/2PP4/2N2N2/PP2PPPP/R1BQKB1R|
Indian-type|sideline|d4 Nf6 c4 e5 dxe5 Ng4 Bf4 Nc6|0.36|0|r1bqkb1r/pppp1ppp/2n5/4P3/2P2Bn1/8/PP2PPPP/RN1QKBNR|
Indian-type|mainstream|d4 Nf6 c4 e6 Nc3 Bb4 Qc2 O-O|0.42|0|rnbq1rk1/pppp1ppp/4pn2/8/1bPP4/2N5/PPQ1PPPP/R1B1KBNR|
Indian-type|mainstream|d4 Nf6 c4 e6 Nf3 Bb4+ Bd2 Qe7|0.40|0|rnb1k2r/ppppqppp/4pn2/8/1bPP4/5N2/PP1BPPPP/RN1QKB1R|
Indian-type|black-awkward-gen|d4 Nf6 c4 e6 Nf3 Ne4 g3 Bb4+|0.46|0|rnbqk2r/pppp1ppp/4p3/8/1bPPn3/5NP1/PP2PP1P/RNBQKB1R|
Indian-type|mainstream|d4 Nf6 c4 e6 Nf3 b6 g3 Ba6|0.40|0|rn1qkb1r/p1pp1ppp/bp2pn2/8/2PP4/5NP1/PP2PP1P/RNBQKB1R|
Indian-type|mainstream|d4 Nf6 c4 e6 g3 d5 Bg2 Be7|0.24|0|rnbqk2r/ppp1bppp/4pn2/3p4/2PP4/6P1/PP2PPBP/RNBQK1NR|
Indian-type|mainstream|d4 Nf6 c4 g6 Nc3 Bg7 e4 d6|0.46|0|rnbqk2r/ppp1ppbp/3p1np1/8/2PPP3/2N5/PP3PPP/R1BQKBNR|
Indian-type|mainstream|d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5|0.19|0|rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/2N5/PP2PPPP/R1BQKBNR|
Indian-type|both-loose-gen|d4 Nf6 c4 g6 Nf3 Ne4 Qc2 Nc6|4.23|0|r1bqkb1r/pppppp1p/2n3p1/8/2PPn3/5N2/PPQ1PPPP/RNB1KB1R|
Queen's pawn game|awkward|d4 a5 e4 h5 Nf3 e6 Bd3 d5|1.84|0|rnbqkbnr/1pp2pp1/4p3/p2p3p/3PP3/3B1N2/PPP2PPP/RNBQK2R|
Queen's pawn game|black-awkward-gen|d4 b5 e4 e6 Bxb5 Be7 Nf3 Bb4+|2.67|0|rnbqk1nr/p1pp1ppp/4p3/1B6/1b1PP3/5N2/PPP2PPP/RNBQK2R|
Queen's pawn game|black-awkward-gen|d4 c6 e4 d5 e5 Bf5 c3 e6|0.26|0|rn1qkbnr/pp3ppp/2p1p3/3pPb2/3P4/2P5/PP3PPP/RNBQKBNR|
Queen's pawn game|white-awkward-gen|d4 c6 h3 d5 Nf3 Bf5 c4 e6|0.17|0|rn1qkbnr/pp3ppp/2p1p3/3p1b2/2PP4/5N1P/PP2PPP1/RNBQKB1R|
Queen's pawn game|awkward|d4 d5 Bf4 Nf6 Bc1 e6 Nf3 c5|-0.39|0|rnbqkb1r/pp3ppp/4pn2/2pp4/3P4/5N2/PPP1PPPP/RNBQKB1R|White moved a piece out and back again
Queen's pawn game|mainstream|d4 d5 Nf3 Nf6 Bf4 e6 e3 c5|0.13|0|rnbqkb1r/pp3ppp/4pn2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R|
Queen's pawn game|black-awkward-gen|d4 d5 Nf3 Nf6 c4 dxc4 Qa4+ Bd7|0.28|0|rn1qkb1r/pppbpppp/5n2/8/Q1pP4/5N2/PP2PPPP/RNB1KB1R|
Queen's pawn game|sideline|d4 d5 Nf3 Nf6 e3 e6 Bd3 c5|0.20|0|rnbqkb1r/pp3ppp/4pn2/2pp4/3P4/3BPN2/PPP2PPP/RNBQK2R|
Queen's pawn game|black-awkward-gen|d4 d5 Nf3 c5 Bf4 g6 Nc3 c4|1.59|0|rnbqkbnr/pp2pp1p/6p1/3p4/2pP1B2/2N2N2/PPP1PPPP/R2QKB1R|
Queen's pawn game|white-awkward-gen|d4 d5 Nf3 c5 e4 dxe4 Ne5 Qxd4|-1.70|0|rnb1kbnr/pp2pppp/8/2p1N3/3qp3/8/PPP2PPP/RNBQKB1R|
Queen's pawn game|awkward|d4 d5 Nf3 c5 e4 dxe4 Ne5 cxd4|-0.26|0|rnbqkbnr/pp2pppp/8/4N3/3pp3/8/PPP2PPP/RNBQKB1R|
Queen's pawn game|white-awkward-gen|d4 d5 Nf3 e6 Bf4 c5 Nbd2 Nc6|0.14|0|r1bqkbnr/pp3ppp/2n1p3/2pp4/3P1B2/5N2/PPPNPPPP/R2QKB1R|
Queen's pawn game|balanced-gen|d4 d5 Nf3 e6 c4 a6 cxd5 Bb4+|0.49|0|rnbqk1nr/1pp2ppp/p3p3/3P4/1b1P4/5N2/PP2PPPP/RNBQKB1R|
Queen's pawn game|black-awkward-gen|d4 d5 Nf3 f5 c4 e6 Nc3 c5|1.47|0|rnbqkbnr/pp4pp/4p3/2pp1p2/2PP4/2N2N2/PP2PPPP/R1BQKB1R|
Queen's pawn game|white-awkward-gen|d4 d5 Nh3 c5 e4 Bxh3 dxc5 Be6|-3.36|0|rn1qkbnr/pp2pppp/4b3/2Pp4/4P3/8/PPP2PPP/RNBQKB1R|White is down 2 points of material
Queen's Gambit-type|black-awkward-gen|d4 d5 c4 Bd7 cxd5 c5 dxc5 e6|1.96|0|rn1qkbnr/pp1b1ppp/4p3/2PP4/8/8/PP2PPPP/RNBQKBNR|Black is down 2 points of material
Queen's Gambit-type|balanced-gen|d4 d5 c4 Nf6 cxd5 c6 dxc6 Nxc6|0.74|0|r1bqkb1r/pp2pppp/2n2n2/8/3P4/8/PP2PPPP/RNBQKBNR|
Queen's Gambit-type|awkward|d4 d5 c4 Qd7 Nf3 Qd8 Nc3 Nf6|1.33|0|rnbqkb1r/ppp1pppp/5n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R|Black brought its queen out early; Black moved a piece out and back again
Queen's Gambit-type|white-awkward-gen|d4 d5 c4 c6 Nc3 dxc4 Bf4 Nf6|-0.16|0|rnbqkb1r/pp2pppp/2p2n2/8/2pP1B2/2N5/PP2PPPP/R2QKBNR|
Queen's Gambit-type|both-loose-gen|d4 d5 c4 c6 Nc3 h6 Nf3 g5|1.57|0|rnbqkbnr/pp2pp2/2p4p/3p2p1/2PP4/2N2N2/PP2PPPP/R1BQKB1R|
Queen's Gambit-type|mainstream|d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4|0.41|0|rnbqkb1r/pp2pppp/2p2n2/8/2pP4/2N2N2/PP2PPPP/R1BQKB1R|
Queen's Gambit-type|mainstream|d4 d5 c4 c6 Nf3 Nf6 Nc3 e6|0.37|0|rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R|
Queen's Gambit-type|both-loose-gen|d4 d5 c4 c6 cxd5 Qb6 Nc3 h6|2.43|0|rnb1kbnr/pp2ppp1/1qp4p/3P4/3P4/2N5/PP2PPPP/R1BQKBNR|Black brought its queen out early
Queen's Gambit-type|sideline|d4 d5 c4 c6 cxd5 cxd5 Nc3 Nf6|0.30|0|rnbqkb1r/pp2pppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR|
Queen's Gambit-type|balanced-gen|d4 d5 c4 dxc4 Nc3 a6 e4 b5|-0.25|0|rnbqkbnr/2p1pppp/p7/1p6/2pPP3/2N5/PP3PPP/R1BQKBNR|
Queen's Gambit-type|mainstream|d4 d5 c4 dxc4 Nf3 Nf6 e3 e6|0.28|0|rnbqkb1r/ppp2ppp/4pn2/8/2pP4/4PN2/PP3PPP/RNBQKB1R|
Queen's Gambit-type|black-awkward-gen|d4 d5 c4 dxc4 Qa4+ c6 Qxc4 Nf6|0.18|0|rnbqkb1r/pp2pppp/2p2n2/8/2QP4/8/PP2PPPP/RNB1KBNR|White brought its queen out early
Queen's Gambit-type|balanced-gen|d4 d5 c4 dxc4 e3 e5 Nf3 exd4|0.31|0|rnbqkbnr/ppp2ppp/8/8/2pp4/4PN2/PP3PPP/RNBQKB1R|
Queen's Gambit-type|mainstream|d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7|0.26|0|rnbqk2r/ppp1bppp/4pn2/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR|
Queen's Gambit-type|balanced-gen|d4 d5 c4 e6 Nc3 c5 dxc5 Bxc5|-0.01|0|rnbqk1nr/pp3ppp/4p3/2bp4/2P5/2N5/PP2PPPP/R1BQKBNR|
Queen's Gambit-type|black-awkward-gen|d4 d5 c4 e6 Nc3 dxc4 e3 Bb4|0.51|0|rnbqk1nr/ppp2ppp/4p3/8/1bpP4/2N1P3/PP3PPP/R1BQKBNR|
Queen's Gambit-type|black-awkward-gen|d4 d5 c4 e6 Nf3 Nc6 e3 Nf6|0.48|0|r1bqkb1r/ppp2ppp/2n1pn2/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R|
Queen's Gambit-type|black-awkward-gen|d4 d5 c4 e6 Nf3 dxc4 Nc3 Qg5|7.44|1|rnb1kbnr/ppp2ppp/4p3/6q1/2pP4/2N2N2/PP2PPPP/R1BQKB1R|
Queen's Gambit-type|balanced-gen|d4 d5 c4 e6 Nf3 dxc4 e4 Bb4+|0.34|0|rnbqk1nr/ppp2ppp/4p3/8/1bpPP3/5N2/PP3PPP/RNBQKB1R|
Queen's Gambit-type|balanced-gen|d4 d5 c4 e6 cxd5 Bb4+ Bd2 Bxd2+|0.39|0|rnbqk1nr/ppp2ppp/4p3/3P4/3P4/8/PP1bPPPP/RN1QKBNR|
Queen's Gambit-type|balanced-gen|d4 d5 c4 e6 e3 Be7 Be2 Nf6|0.10|0|rnbqk2r/ppp1bppp/4pn2/3p4/2PP4/4P3/PP2BPPP/RNBQK1NR|
Queen's Gambit-type|black-awkward-gen|d4 d5 c4 e6 g3 dxc4 Nf3 Nf6|0.30|0|rnbqkb1r/ppp2ppp/4pn2/8/2pP4/5NP1/PP2PP1P/RNBQKB1R|
Queen's pawn game|balanced-gen|d4 d5 e3 Nf6 c4 c5 cxd5 g6|0.63|0|rnbqkb1r/pp2pp1p/5np1/2pP4/3P4/4P3/PP3PPP/RNBQKBNR|
Queen's pawn game|awkward|d4 d5 e4 dxe4 Ke2 Nf6 Nc3 Bf5|-2.04|0|rn1qkb1r/ppp1pppp/5n2/5b2/3Pp3/2N5/PPP1KPPP/R1BQ1BNR|White moved its king once early and it sits on e2
Queen's pawn game|balanced-gen|d4 d5 g3 g6 c3 c5 Nf3 cxd4|0.22|0|rnbqkbnr/pp2pp1p/6p1/3p4/3p4/2P2NP1/PP2PP1P/RNBQKB1R|
Queen's pawn game|balanced-gen|d4 d6 Nf3 d5 Bg5 Nf6 e3 c6|0.59|0|rnbqkb1r/pp2pppp/2p2n2/3p2B1/3P4/4PN2/PPP2PPP/RN1QKB1R|
Queen's pawn game|awkward|d4 e5 dxe5 Ke7 Nf3 Nc6 Nc3 Nxe5|5.67|1|r1bq1bnr/ppppkppp/8/4n3/8/2N2N2/PPP1PPPP/R1BQKB1R|Black moved its king once early and it sits on e7
Queen's pawn game|unusual|d4 e5 dxe5 Nc6 Nf3 Qe7 Nc3 Nxe5|1.48|0|r1b1kbnr/ppppqppp/8/4n3/8/2N2N2/PPP1PPPP/R1BQKB1R|Black brought its queen out early
Queen's pawn game|black-awkward-gen|d4 e5 dxe5 d6 Nf3 Bg4 Qd4 Nd7|4.62|0|r2qkbnr/pppn1ppp/3p4/4P3/3Q2b1/5N2/PPP1PPPP/RNB1KB1R|
Queen's pawn game|black-awkward-gen|d4 e5 dxe5 f6 Bf4 Nc6 Nf3 g5|1.28|0|r1bqkbnr/pppp3p/2n2p2/4P1p1/5B2/5N2/PPP1PPPP/RN1QKB1R|
Queen's pawn game|both-loose-gen|d4 e6 c3 d5 Bf4 Nf6 Nf3 a6|0.34|0|rnbqkb1r/1pp2ppp/p3pn2/3p4/3P1B2/2P2N2/PP2PPPP/RN1QKB1R|
Queen's pawn game|both-loose-gen|d4 e6 c4 b6 e4 Bb7 Qe2 Nf6|0.15|0|rn1qkb1r/pbpp1ppp/1p2pn2/8/2PPP3/8/PP2QPPP/RNB1KBNR|
Queen's pawn game|mainstream|d4 f5 g3 Nf6 Bg2 e6 Nf3 Be7|0.47|0|rnbqk2r/ppppb1pp/4pn2/5p2/3P4/5NP1/PPP1PPBP/RNBQK2R|
Queen's pawn game|both-loose-gen|d4 f5 g3 e6 a3 a5 c4 d5|0.82|0|rnbqkbnr/1pp3pp/4p3/p2p1p2/2PP4/P5P1/1P2PP1P/RNBQKBNR|
Queen's pawn game|black-awkward-gen|d4 h5 e4 d6 Bg5 c6 Nf3 g6|1.20|0|rnbqkbnr/pp2pp2/2pp2p1/6Bp/3PP3/5N2/PPP2PPP/RN1QKB1R|
Queen's pawn game|both-loose-gen|d4 h6 e4 c6 Nc3 d5 Bf4 Qa5|0.86|0|rnb1kbnr/pp2ppp1/2p4p/q2p4/3PPB2/2N5/PPP2PPP/R2QKBNR|
Irregular opening|white-awkward-gen|e3 Nf6 Qe2 e5 d4 Nc6 dxe5 Nxe5|-0.77|0|r1bqkb1r/pppp1ppp/5n2/4n3/8/4P3/PPP1QPPP/RNB1KBNR|White brought its queen out early
Irregular opening|balanced-gen|e3 d5 c4 e5 cxd5 Qxd5 Nc3 Qe6|0.44|0|rnb1kbnr/ppp2ppp/4q3/4p3/8/2N1P3/PP1P1PPP/R1BQKBNR|Black brought its queen out early
Irregular opening|white-awkward-gen|e3 e5 c4 c5 Bd3 d5 Bxh7 Rxh7|-5.11|1|rnbqkbn1/pp3ppr/8/2ppp3/2P5/4P3/PP1P1PPP/RNBQK1NR|White is down 2 points of material
Irregular opening|white-awkward-gen|e3 e6 Bd3 c5 Be2 d5 d4 Be7|-0.19|0|rnbqk1nr/pp2bppp/4p3/2pp4/3P4/4P3/PPP1BPPP/RNBQK1NR|
Irregular opening|black-awkward-gen|e3 e6 Be2 c5 b3 Be7 Nf3 Nh6|0.37|0|rnbqk2r/pp1pbppp/4p2n/2p5/8/1P2PN2/P1PPBPPP/RNBQK2R|
Irregular opening|white-awkward-gen|e3 g6 Be2 c5 d4 Bg7 c4 Nf6|0.21|0|rnbqk2r/pp1pppbp/5np1/2p5/2PP4/4P3/PP2BPPP/RNBQK1NR|
Irregular opening|balanced-gen|e3 g6 Be2 c5 d4 cxd4 exd4 d5|0.47|0|rnbqkbnr/pp2pp1p/6p1/3p4/3P4/8/PPP1BPPP/RNBQK1NR|
Other 1.e4 defence|awkward|e4 Na6 d4 Nh6 Nf3 e6 Bd3 Be7|1.93|0|r1bqk2r/ppppbppp/n3p2n/8/3PP3/3B1N2/PPP2PPP/RNBQK2R|
Other 1.e4 defence|awkward|e4 Nc6 d4 Nb8 Nf3 d6 Bd3 Nf6|1.55|0|rnbqkb1r/ppp1pppp/3p1n2/8/3PP3/3B1N2/PPP2PPP/RNBQK2R|Black moved a piece out and back again
Other 1.e4 defence|unusual|e4 Nc6 d4 d5 Nc3 dxe4 d5 Nb8|0.27|0|rnbqkbnr/ppp1pppp/8/3P4/4p3/2N5/PPP2PPP/R1BQKBNR|Black moved a piece out and back again
Other 1.e4 defence|balanced-gen|e4 Nc6 d4 d5 Nc3 e6 Nf3 Nf6|0.55|0|r1bqkb1r/ppp2ppp/2n1pn2/3p4/3PP3/2N2N2/PPP2PPP/R1BQKB1R|
Other 1.e4 defence|mainstream|e4 Nf6 e5 Nd5 d4 d6 Nf3 g6|0.69|0|rnbqkb1r/ppp1pp1p/3p2p1/3nP3/3P4/5N2/PPP2PPP/RNBQKB1R|
Other 1.e4 defence|awkward|e4 Nf6 e5 Ng8 d4 d6 Nf3 Nc6|1.06|0|r1bqkbnr/ppp1pppp/2np4/4P3/3P4/5N2/PPP2PPP/RNBQKB1R|Black moved a piece out and back again
Other 1.e4 defence|black-awkward-gen|e4 a5 Nf3 g6 Bc4 f5 Ne5 Nh6|0.69|0|rnbqkb1r/1pppp2p/6pn/p3Np2/2B1P3/8/PPPP1PPP/RNBQK2R|
Other 1.e4 defence|black-awkward-gen|e4 a5 d4 e6 c3 d5 e5 Be7|0.87|0|rnbqk1nr/1pp1bppp/4p3/p2pP3/3P4/2P5/PP3PPP/RNBQKBNR|
Other 1.e4 defence|black-awkward-gen|e4 a5 d4 g5 Bxg5 Bg7 Nf3 c5|3.28|0|rnbqk1nr/1p1pppbp/8/p1p3B1/3PP3/5N2/PPP2PPP/RN1QKB1R|
Other 1.e4 defence|unusual|e4 a6 d4 b5 Nf3 Bb7 Bd3 e6|0.93|0|rn1qkbnr/1bpp1ppp/p3p3/1p6/3PP3/3B1N2/PPP2PPP/RNBQK2R|
Other 1.e4 defence|black-awkward-gen|e4 a6 d4 f6 Nf3 h5 Nh4 c6|3.47|0|rnbqkbnr/1p1pp1p1/p1p2p2/7p/3PP2N/8/PPP2PPP/RNBQKB1R|
Other 1.e4 defence|awkward|e4 a6 d4 h6 Nf3 e6 Bd3 Nf6|1.39|0|rnbqkb1r/1ppp1pp1/p3pn1p/8/3PP3/3B1N2/PPP2PPP/RNBQK2R|
Other 1.e4 defence|black-awkward-gen|e4 b5 Bxb5 f6 d4 c6 Bd3 e6|3.11|0|rnbqkbnr/p2p2pp/2p1pp2/8/3PP3/3B4/PPP2PPP/RNBQK1NR|
Other 1.e4 defence|unusual|e4 b6 d4 Bb7 Bd3 e6 Nf3 c5|0.81|0|rn1qkbnr/pb1p1ppp/1p2p3/2p5/3PP3/3B1N2/PPP2PPP/RNBQK2R|
Other 1.e4 defence|black-awkward-gen|e4 b6 d4 Bb7 Nc3 d6 Nf3 Nf6|1.15|0|rn1qkb1r/pbp1pppp/1p1p1n2/8/3PP3/2N2N2/PPP2PPP/R1BQKB1R|
Sicilian-type|both-loose-gen|e4 c5 Ba6 e6 Be2 h5 Nf3 e5|2.08|0|rnbqkbnr/pp1p1pp1/8/2p1p2p/4P3/5N2/PPPPBPPP/RNBQK2R|
Sicilian-type|white-awkward-gen|e4 c5 Bd3 Nc6 Nf3 e6 Bb5 Bd6|0.21|0|r1bqk1nr/pp1p1ppp/2nbp3/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R|
Sicilian-type|awkward|e4 c5 Ke2 Nc6 c3 Nf6 d3 d5|-1.45|0|r1bqkb1r/pp2pppp/2n2n2/2pp4/4P3/2PP4/PP2KPPP/RNBQ1BNR|White moved its king once early and it sits on e2
Sicilian-type|balanced-gen|e4 c5 Nc3 Nc6 Nge2 g6 d3 Bg7|-0.20|0|r1bqk1nr/pp1pppbp/2n3p1/2p5/4P3/2NP4/PPP1NPPP/R1BQKB1R|
Sicilian-type|balanced-gen|e4 c5 Nc3 Nc6 g3 Nf6 Bg2 d6|0.10|0|r1bqkb1r/pp2pppp/2np1n2/2p5/4P3/2N3P1/PPPP1PBP/R1BQK1NR|
Sicilian-type|mainstream|e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7|-0.07|0|r1bqk1nr/pp1pppbp/2n3p1/2p5/4P3/2N3P1/PPPP1PBP/R1BQK1NR|
Sicilian-type|black-awkward-gen|e4 c5 Nc3 Qb6 Be2 e6 a4 Ne7|0.79|0|rnb1kb1r/pp1pnppp/1q2p3/2p5/P3P3/2N5/1PPPBPPP/R1BQK1NR|Black brought its queen out early
Sicilian-type|balanced-gen|e4 c5 Nc3 a6 Nf3 d6 a4 Bg4|0.04|0|rn1qkbnr/1p2pppp/p2p4/2p5/P3P1b1/2N2N2/1PPP1PPP/R1BQKB1R|
Sicilian-type|black-awkward-gen|e4 c5 Nc3 d6 Nf3 a6 d4 cxd4|0.38|0|rnbqkbnr/1p2pppp/p2p4/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R|
Sicilian-type|both-loose-gen|e4 c5 Nc3 d6 Nge2 e5 Nd5 a6|0.48|0|rnbqkbnr/1p3ppp/p2p4/2pNp3/4P3/8/PPPPNPPP/R1BQKB1R|
Sicilian-type|balanced-gen|e4 c5 Nc3 d6 Nge2 e5 Ng3 a6|0.28|0|rnbqkbnr/1p3ppp/p2p4/2p1p3/4P3/2N3N1/PPPP1PPP/R1BQKB1R|
Sicilian-type|balanced-gen|e4 c5 Nc3 d6 Nge2 e5 g3 Nc6|-0.07|0|r1bqkbnr/pp3ppp/2np4/2p1p3/4P3/2N3P1/PPPPNP1P/R1BQKB1R|
Sicilian-type|white-awkward-gen|e4 c5 Nc3 e6 d4 cxd4 Nb5 e5|-1.66|0|rnbqkbnr/pp1p1ppp/8/1N2p3/3pP3/8/PPP2PPP/R1BQKBNR|
Sicilian-type|white-awkward-gen|e4 c5 Nc3 g6 d4 Bg7 Nce2 cxd4|-0.60|0|rnbqk1nr/pp1pppbp/6p1/8/3pP3/8/PPP1NPPP/R1BQKBNR|
Sicilian-type|black-awkward-gen|e4 c5 Ne2 Nf6 Nbc3 h6 d4 Qa5|1.60|0|rnb1kb1r/pp1pppp1/5n1p/q1p5/3PP3/2N5/PPP1NPPP/R1BQKB1R|
Sicilian-type|white-awkward-gen|e4 c5 Nf3 Nc6 Bb5 Nf6 Bd3 g5|-0.55|0|r1bqkb1r/pp1ppp1p/2n2n2/2p3p1/4P3/3B1N2/PPPP1PPP/RNBQK2R|
Sicilian-type|balanced-gen|e4 c5 Nf3 Nc6 Bb5 d6 O-O Bd7|0.47|0|r2qkbnr/pp1bpppp/2np4/1Bp5/4P3/5N2/PPPP1PPP/RNBQ1RK1|
Sicilian-type|balanced-gen|e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 dxc6|0.42|0|r1bqkbnr/pp2pp1p/2p3p1/2p5/4P3/5N2/PPPP1PPP/RNBQK2R|
Sicilian-type|sideline|e4 c5 Nf3 Nc6 Bb5 g6 O-O Bg7|0.33|0|r1bqk1nr/pp1pppbp/2n3p1/1Bp5/4P3/5N2/PPPP1PPP/RNBQ1RK1|
Sicilian-type|mainstream|e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6|0.30|0|r1bqkb1r/pp1ppppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R|
Sicilian-type|black-awkward-gen|e4 c5 Nf3 Qc7 c3 d6 Na3 f5|1.92|0|rnb1kbnr/ppq1p1pp/3p4/2p2p2/4P3/N1P2N2/PP1P1PPP/R1BQKB1R|Black brought its queen out early
Sicilian-type|black-awkward-gen|e4 c5 Nf3 a6 c4 d6 d4 Nc6|1.38|0|r1bqkbnr/1p2pppp/p1np4/2p5/2PPP3/5N2/PP3PPP/RNBQKB1R|
Sicilian-type|black-awkward-gen|e4 c5 Nf3 d5 exd5 e6 Bb5+ Qd7|6.14|1|rnb1kbnr/pp1q1ppp/4p3/1BpP4/8/5N2/PPPP1PPP/RNBQK2R|
Sicilian-type|white-awkward-gen|e4 c5 Nf3 d6 Ba6 Nxa6 Nc3 h6|-4.55|0|r1bqkbnr/pp2ppp1/n2p3p/2p5/4P3/2N2N2/PPPP1PPP/R1BQK2R|White is down 3 points of material
Sicilian-type|sideline|e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Qxd7|0.19|0|rn2kbnr/pp1qpppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R|
Sicilian-type|black-awkward-gen|e4 c5 Nf3 d6 d4 Qa5+ c3 g6|1.74|0|rnb1kbnr/pp2pp1p/3p2p1/q1p5/3PP3/2P2N2/PP3PPP/RNBQKB1R|Black brought its queen out early
Sicilian-type|black-awkward-gen|e4 c5 Nf3 d6 d4 Qc7 Nc3 cxd4|1.11|0|rnb1kbnr/ppq1pppp/3p4/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R|Black brought its queen out early
Sicilian-type|mainstream|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6|0.49|0|rnbqkb1r/pp2pppp/3p1n2/8/3NP3/8/PPP2PPP/RNBQKB1R|
Sicilian-type|balanced-gen|e4 c5 Nf3 d6 d4 cxd4 Nxd4 e5|0.57|0|rnbqkbnr/pp3ppp/3p4/4p3/3NP3/8/PPP2PPP/RNBQKB1R|
Sicilian-type|white-awkward-gen|e4 c5 Nf3 d6 d4 cxd4 c3 Nf6|-0.17|0|rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2P2N2/PP3PPP/RNBQKB1R|
Sicilian-type|white-awkward-gen|e4 c5 Nf3 e6 a3 Nc6 d4 d5|0.21|0|r1bqkbnr/pp3ppp/2n1p3/2pp4/3PP3/P4N2/1PP2PPP/RNBQKB1R|
Sicilian-type|mainstream|e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6|0.55|0|r1bqkbnr/pp1p1ppp/2n1p3/8/3NP3/8/PPP2PPP/RNBQKB1R|
Sicilian-type|balanced-gen|e4 c5 Nf3 g6 c3 Nf6 e5 Nd5|0.49|0|rnbqkb1r/pp1ppp1p/6p1/2pnP3/8/2P2N2/PP1P1PPP/RNBQKB1R|
Sicilian-type|balanced-gen|e4 c5 Nf3 g6 c3 d5 exd5 Qxd5|0.49|0|rnb1kbnr/pp2pp1p/6p1/2pq4/8/2P2N2/PP1P1PPP/RNBQKB1R|
Sicilian-type|black-awkward-gen|e4 c5 Nf3 g6 d4 Qc7 Nc3 Qa5|2.07|0|rnb1kbnr/pp1ppp1p/6p1/q1p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R|Black brought its queen out early
Sicilian-type|awkward|e4 c5 Qh5 Nc6 Nf3 g6 Qh4 Bg7|-0.63|0|r1bqk1nr/pp1pppbp/2n3p1/2p5/4P2Q/5N2/PPPP1PPP/RNB1KB1R|White brought its queen out early
Sicilian-type|both-loose-gen|e4 c5 a4 g6 h3 h6 c3 e5|0.29|0|rnbqkbnr/pp1p1p2/6pp/2p1p3/P3P3/2P4P/1P1P1PP1/RNBQKBNR|
Sicilian-type|mainstream|e4 c5 c3 Nf6 e5 Nd5 d4 cxd4|0.23|0|rnbqkb1r/pp1ppppp/8/3nP3/3p4/2P5/PP3PPP/RNBQKBNR|
Sicilian-type|balanced-gen|e4 c5 c3 e5 Nf3 Nc6 Bc4 Nf6|0.22|0|r1bqkb1r/pp1p1ppp/2n2n2/2p1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R|
Sicilian-type|white-awkward-gen|e4 c5 c3 e5 c4 d6 Qe2 f5|-0.81|0|rnbqkbnr/pp4pp/3p4/2p1pp2/2P1P3/8/PP1PQPPP/RNB1KBNR|
Sicilian-type|balanced-gen|e4 c5 c3 e6 d4 d5 exd5 exd5|0.29|0|rnbqkbnr/pp3ppp/8/2pp4/3P4/2P5/PP3PPP/RNBQKBNR|
Sicilian-type|balanced-gen|e4 c5 d4 cxd4 Qxd4 Nc6 Qd2 e5|-0.20|0|r1bqkbnr/pp1p1ppp/2n5/4p3/4P3/8/PPPQ1PPP/RNB1KBNR|White brought its queen out early
Sicilian-type|balanced-gen|e4 c5 d4 cxd4 Qxd4 Nf6 Nf3 Nc6|-0.03|0|r1bqkb1r/pp1ppppp/2n2n2/8/3QP3/5N2/PPP2PPP/RNB1KB1R|White brought its queen out early
Sicilian-type|balanced-gen|e4 c5 d4 cxd4 c3 dxc3 Nxc3 d6|-0.18|0|rnbqkbnr/pp2pppp/3p4/8/4P3/2N5/PP3PPP/R1BQKBNR|
Sicilian-type|white-awkward-gen|e4 c5 d4 cxd4 f4 d5 Nd2 Nf6|-0.11|0|rnbqkb1r/pp2pppp/5n2/3p4/3pPP2/8/PPPN2PP/R1BQKBNR|
Sicilian-type|balanced-gen|e4 c5 d4 e6 d5 Nf6 Nc3 d6|0.83|0|rnbqkb1r/pp3ppp/3ppn2/2pP4/4P3/2N5/PPP2PPP/R1BQKBNR|
Sicilian-type|black-awkward-gen|e4 c5 h3 e6 Nc3 h5 Nf3 Be7|1.41|0|rnbqk1nr/pp1pbpp1/4p3/2p4p/4P3/2N2N1P/PPPP1PP1/R1BQKB1R|
Caro-Kann-type|awkward|e4 c6 Ke2 d5 d3 e5 Nd2 Nf6|-1.69|0|rnbqkb1r/pp3ppp/2p2n2/3pp3/4P3/3P4/PPPNKPPP/R1BQ1BNR|White moved its king once early and it sits on e2
Caro-Kann-type|white-awkward-gen|e4 c6 Ke2 d5 f3 e5 Ke1 Bc5|-2.01|0|rnbqk1nr/pp3ppp/2p5/2bpp3/4P3/5P2/PPPP2PP/RNBQKBNR|White moved its king 2 times early and it sits on e1
Caro-Kann-type|balanced-gen|e4 c6 Nf3 d5 Nc3 d4 Ne2 c5|0.79|0|rnbqkbnr/pp2pppp/8/2p5/3pP3/5N2/PPPPNPPP/R1BQKB1R|
Caro-Kann-type|black-awkward-gen|e4 c6 Nf3 h6 e5 c5 d4 Na6|2.20|0|r1bqkbnr/pp1pppp1/n6p/2p1P3/3P4/5N2/PPP2PPP/RNBQKB1R|
Caro-Kann-type|balanced-gen|e4 c6 c3 d6 Qc2 Nf6 d4 e5|0.53|0|rnbqkb1r/pp3ppp/2pp1n2/4p3/3PP3/2P5/PPQ2PPP/RNB1KBNR|White brought its queen out early
Caro-Kann-type|black-awkward-gen|e4 c6 c4 e5 Nf3 Nf6 Nc3 Bd6|0.83|0|rnbqk2r/pp1p1ppp/2pb1n2/4p3/2P1P3/2N2N2/PP1P1PPP/R1BQKB1R|
Caro-Kann-type|white-awkward-gen|e4 c6 d4 d5 Bh6 Nxh6 Qd2 e6|-4.79|0|rnbqkb1r/pp3ppp/2p1p2n/3p4/3PP3/8/PPPQ1PPP/RN2KBNR|White is down 3 points of material
Caro-Kann-type|mainstream|e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5|0.38|0|rn1qkbnr/pp2pppp/2p5/5b2/3PN3/8/PPP2PPP/R1BQKBNR|
Caro-Kann-type|mainstream|e4 c6 d4 d5 e5 Bf5 Nf3 e6|0.49|0|rn1qkbnr/pp3ppp/2p1p3/3pPb2/3P4/5N2/PPP2PPP/RNBQKB1R|
Caro-Kann-type|black-awkward-gen|e4 c6 d4 d5 e5 c5 Nf3 cxd4|0.55|0|rnbqkbnr/pp2pppp/8/3pP3/3p4/5N2/PPP2PPP/RNBQKB1R|
Caro-Kann-type|mainstream|e4 c6 d4 d5 exd5 cxd5 Bd3 Nc6|0.23|0|r1bqkbnr/pp2pppp/2n5/3p4/3P4/3B4/PPP2PPP/RNBQK1NR|
Caro-Kann-type|sideline|e4 c6 d4 d5 exd5 cxd5 c4 Nf6|0.30|0|rnbqkb1r/pp2pppp/5n2/3p4/2PP4/8/PP3PPP/RNBQKBNR|
Other 1.e4 defence|awkward|e4 d5 exd5 Kd7 d4 Nf6 c4 e6|3.14|0|rnbq1b1r/pppk1ppp/4pn2/3P4/2PP4/8/PP3PPP/RNBQKBNR|Black moved its king once early and it sits on d7
Other 1.e4 defence|mainstream|e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6|0.83|0|rnb1kb1r/ppp1pppp/5n2/q7/3P4/2N5/PPP2PPP/R1BQKBNR|Black brought its queen out early
Other 1.e4 defence|black-awkward-gen|e4 d5 exd5 c6 dxc6 b6 Qf3 Nf6|3.15|0|rnbqkb1r/p3pppp/1pP2n2/8/8/5Q2/PPPP1PPP/RNB1KBNR|Black is down 2 points of material
Other 1.e4 defence|balanced-gen|e4 d6 Nc3 e5 d4 Nf6 f4 Bg4|0.53|0|rn1qkb1r/ppp2ppp/3p1n2/4p3/3PPPb1/2N5/PPP3PP/R1BQKBNR|
Other 1.e4 defence|unusual|e4 d6 d4 Nd7 Nf3 g6 Nc3 Bg7|0.80|0|r1bqk1nr/pppnppbp/3p2p1/8/3PP3/2N2N2/PPP2PPP/R1BQKB1R|
Other 1.e4 defence|mainstream|e4 d6 d4 Nf6 Nc3 g6 Nf3 Bg7|0.58|0|rnbqk2r/ppp1ppbp/3p1np1/8/3PP3/2N2N2/PPP2PPP/R1BQKB1R|
Open game|white-awkward-gen|e4 e5 Ba6 Nxa6 Qe2 d6 a4 c5|-5.44|1|r1bqkbnr/pp3ppp/n2p4/2p1p3/P3P3/8/1PPPQPPP/RNB1K1NR|White brought its queen out early; White is down 3 points of material
Open game|black-awkward-gen|e4 e5 Bc4 Bc5 Nf3 d6 O-O Nf6|0.32|0|rnbqk2r/ppp2ppp/3p1n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQ1RK1|
Open game|sideline|e4 e5 Bc4 Nf6 d3 c6 Nf3 d5|0.03|0|rnbqkb1r/pp3ppp/2p2n2/3pp3/2B1P3/3P1N2/PPP2PPP/RNBQK2R|
Open game|balanced-gen|e4 e5 Bc4 Nf6 d4 exd4 Nd2 Bb4|-0.90|0|rnbqk2r/pppp1ppp/5n2/8/1bBpP3/8/PPPN1PPP/R1BQK1NR|
Open game|black-awkward-gen|e4 e5 Bc4 a6 d4 d6 c3 Qe7|0.68|0|rnb1kbnr/1pp1qppp/p2p4/4p3/2BPP3/2P5/PP3PPP/RNBQK1NR|
Open game|white-awkward-gen|e4 e5 Bd3 Nf6 a3 c6 f4 exf4|-1.16|0|rnbqkb1r/pp1p1ppp/2p2n2/8/4Pp2/P2B4/1PPP2PP/RNBQK1NR|
Open game|white-awkward-gen|e4 e5 Be2 Nf6 c3 Nxe4 a3 d5|-1.79|0|rnbqkb1r/ppp2ppp/8/3pp3/4n3/P1P5/1P1PBPPP/RNBQK1NR|
Open game|awkward|e4 e5 Ke2 Nc6 Kd3 d5 Kc3 Nf6|-5.52|1|r1bqkb1r/ppp2ppp/2n2n2/3pp3/4P3/2K5/PPPP1PPP/RNBQ1BNR|White moved its king 3 times early and it sits on c3
Open game|awkward|e4 e5 Ke2 Nc6 c3 Nf6 d3 d5|-1.58|0|r1bqkb1r/ppp2ppp/2n2n2/3pp3/4P3/2PP4/PP2KPPP/RNBQ1BNR|White moved its king once early and it sits on e2
Open game|awkward|e4 e5 Ke2 d6 d3 Nf6 Nf3 Nc6|-0.69|0|r1bqkb1r/ppp2ppp/2np1n2/4p3/4P3/3P1N2/PPP1KPPP/RNBQ1B1R|White moved its king once early and it sits on e2
Open game|white-awkward-gen|e4 e5 Nc3 Nc6 Bd3 f5 Nf3 Be7|0.24|0|r1bqk1nr/ppppb1pp/2n5/4pp2/4P3/2NB1N2/PPPP1PPP/R1BQK2R|
Open game|black-awkward-gen|e4 e5 Nc3 Nc6 Nf3 Bd6 Bc4 Nf6|0.39|0|r1bqk2r/pppp1ppp/2nb1n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R|
Open game|balanced-gen|e4 e5 Nc3 Nc6 Nf3 h6 d4 exd4|0.64|0|r1bqkbnr/pppp1pp1/2n4p/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R|
Open game|white-awkward-gen|e4 e5 Nc3 Nf6 Nce2 Nxe4 g3 d5|-2.22|0|rnbqkb1r/ppp2ppp/8/3pp3/4n3/6P1/PPPPNP1P/R1BQKBNR|
Open game|balanced-gen|e4 e5 Nc3 Nf6 Nf3 Nc6 d4 exd4|0.04|0|r1bqkb1r/pppp1ppp/2n2n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R|
Open game|mainstream|e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4|-0.24|0|rnbqkb1r/ppp2ppp/8/3pP3/4n3/2N5/PPPP2PP/R1BQKBNR|
Open game|both-loose-gen|e4 e5 Nc3 a5 Nb1 d5 exd5 b6|1.20|0|rnbqkbnr/2p2ppp/1p6/p2Pp3/8/8/PPPP1PPP/RNBQKBNR|White moved a piece out and back again
Open game|black-awkward-gen|e4 e5 Nc3 d6 d4 exd4 Qxd4 Ne7|1.18|0|rnbqkb1r/ppp1nppp/3p4/8/3QP3/2N5/PPP2PPP/R1B1KBNR|
Open game|both-loose-gen|e4 e5 Nf3 Bd6 d4 Ne7 Nxe5 a6|3.29|0|rnbqk2r/1pppnppp/p2b4/4N3/3PP3/8/PPP2PPP/RNBQKB1R|
Open game|black-awkward-gen|e4 e5 Nf3 Bd6 d4 Qf6 Nc3 Ba3|6.16|1|rnb1k1nr/pppp1ppp/5q2/4p3/3PP3/b1N2N2/PPP2PPP/R1BQKB1R|Black brought its queen out early
Open game|black-awkward-gen|e4 e5 Nf3 Bd6 d4 exd4 Bc4 c5|1.30|0|rnbqk1nr/pp1p1ppp/3b4/2p5/2BpP3/5N2/PPP2PPP/RNBQK2R|
Open game|both-loose-gen|e4 e5 Nf3 Be7 Ng1 Nf6 d3 c6|-0.67|0|rnbqk2r/pp1pbppp/2p2n2/4p3/4P3/3P4/PPP2PPP/RNBQKBNR|White moved a piece out and back again
Open game|awkward|e4 e5 Nf3 Ke7 Bc4 d6 d4 Nc6|2.69|0|r1bq1bnr/ppp1kppp/2np4/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R|Black moved its king once early and it sits on e7
Open game|mainstream|e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4|0.22|0|r1bqkb1r/pppp1ppp/2n5/1B2p3/4n3/5N2/PPPP1PPP/RNBQ1RK1|
Open game|mainstream|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6|0.37|0|r1bqkb1r/1ppp1ppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQK2R|
Open game|white-awkward-gen|e4 e5 Nf3 Nc6 Bb5 a6 Bd3 f5|-1.33|0|r1bqkbnr/1ppp2pp/p1n5/4pp2/4P3/3B1N2/PPPP1PPP/RNBQK2R|
Open game|mainstream|e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6|0.16|0|r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R|
Open game|balanced-gen|e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5|0.10|0|r1bqkb1r/ppp2ppp/2n2n2/3pp1N1/2B1P3/8/PPPP1PPP/RNBQK2R|
Open game|balanced-gen|e4 e5 Nf3 Nc6 Bc4 d6 Nc3 Be7|0.42|0|r1bqk1nr/ppp1bppp/2np4/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R|
Open game|mainstream|e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4|0.14|0|r1bqk2r/pppp1ppp/2n2n2/1B2p3/1b2P3/2N2N2/PPPP1PPP/R1BQK2R|
Open game|white-awkward-gen|e4 e5 Nf3 Nc6 Nxe5 Nxe5 Be2 Nc6|-3.16|0|r1bqkbnr/pppp1ppp/2n5/8/4P3/8/PPPPBPPP/RNBQK2R|White is down 2 points of material
Open game|sideline|e4 e5 Nf3 Nc6 c3 Nf6 d4 Nxe4|-0.22|0|r1bqkb1r/pppp1ppp/2n5/4p3/3Pn3/2P2N2/PP3PPP/RNBQKB1R|
Open game|white-awkward-gen|e4 e5 Nf3 Nc6 c4 Bc5 a3 d6|-0.42|0|r1bqk1nr/ppp2ppp/2np4/2b1p3/2P1P3/P4N2/1P1P1PPP/RNBQKB1R|
Open game|sideline|e4 e5 Nf3 Nc6 d4 exd4 Bc4 Bc5|0.10|0|r1bqk1nr/pppp1ppp/2n5/2b5/2BpP3/5N2/PPP2PPP/RNBQK2R|
Open game|mainstream|e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6|0.12|0|r1bqkb1r/pppp1ppp/2n2n2/8/3NP3/8/PPP2PPP/RNBQKB1R|
Open game|white-awkward-gen|e4 e5 Nf3 Nf6 Nxe5 d6 Bb5+ c6|-2.41|0|rnbqkb1r/pp3ppp/2pp1n2/1B2N3/4P3/8/PPPP1PPP/RNBQK2R|
Open game|mainstream|e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4|0.45|0|rnbqkb1r/ppp2ppp/3p4/8/4n3/5N2/PPPP1PPP/RNBQKB1R|
Open game|white-awkward-gen|e4 e5 Nf3 Nf6 c3 Nxe4 d3 Nc5|-0.11|0|rnbqkb1r/pppp1ppp/8/2n1p3/8/2PP1N2/PP3PPP/RNBQKB1R|
Open game|white-awkward-gen|e4 e5 Nf3 Nf6 c3 Nxe4 d4 exd4|-1.15|0|rnbqkb1r/pppp1ppp/8/8/3pn3/2P2N2/PP3PPP/RNBQKB1R|
Open game|sideline|e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 d5|0.28|0|rnbqkb1r/ppp2ppp/8/3pp3/3Pn3/3B1N2/PPP2PPP/RNBQK2R|
Open game|black-awkward-gen|e4 e5 Nf3 Qe7 Bc4 Qg5 Nxg5 d5|7.71|1|rnb1kbnr/ppp2ppp/8/3pp1N1/2B1P3/8/PPPP1PPP/RNBQK2R|Black brought its queen out early; Black is down 9 points of material
Open game|both-loose-gen|e4 e5 Nf3 Qe7 Bc4 d6 O-O Nd7|1.41|0|r1b1kbnr/pppnqppp/3p4/4p3/2B1P3/5N2/PPPP1PPP/RNBQ1RK1|Black brought its queen out early
Open game|both-loose-gen|e4 e5 Nf3 Qe7 Be2 Nc6 Bc4 Nf6|0.52|0|r1b1kb1r/ppppqppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R|Black brought its queen out early
Open game|black-awkward-gen|e4 e5 Nf3 Qe7 Nc3 Nc6 d4 h6|2.33|0|r1b1kbnr/ppppqpp1/2n4p/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R|Black brought its queen out early
Open game|black-awkward-gen|e4 e5 Nf3 Qe7 d4 exd4 Bd3 c6|1.38|0|rnb1kbnr/pp1pqppp/2p5/8/3pP3/3B1N2/PPP2PPP/RNBQK2R|Black brought its queen out early
Open game|black-awkward-gen|e4 e5 Nf3 Qe7 d4 exd4 Be2 Qe5|7.05|1|rnb1kbnr/pppp1ppp/8/4q3/3pP3/5N2/PPP1BPPP/RNBQK2R|Black brought its queen out early
Open game|awkward|e4 e5 Nf3 Qh4 Nxh4 Nf6 Nc3 Bc5|6.83|1|rnb1k2r/pppp1ppp/5n2/2b1p3/4P2N/2N5/PPPP1PPP/R1BQKB1R|Black brought its queen out early; Black is down 9 points of material
Open game|balanced-gen|e4 e5 Nf3 d5 exd5 e4 Qe2 Nf6|0.91|0|rnbqkb1r/ppp2ppp/5n2/3P4/4p3/5N2/PPPPQPPP/RNB1KB1R|
Open game|black-awkward-gen|e4 e5 Nf3 d6 Be2 a5 h3 g6|0.94|0|rnbqkbnr/1pp2p1p/3p2p1/p3p3/4P3/5N1P/PPPPBPP1/RNBQK2R|
Open game|balanced-gen|e4 e5 Nf3 d6 d4 exd4 Bc4 Be7|0.38|0|rnbqk1nr/ppp1bppp/3p4/8/2BpP3/5N2/PPP2PPP/RNBQK2R|
Open game|white-awkward-gen|e4 e5 Nh3 Nf6 Be2 Nxe4 f3 Nf6|-2.15|0|rnbqkb1r/pppp1ppp/5n2/4p3/8/5P1N/PPPPB1PP/RNBQK2R|
Open game|awkward|e4 e5 Qe2 Nc6 c3 Nf6 d3 d5|-0.54|0|r1bqkb1r/ppp2ppp/2n2n2/3pp3/4P3/2PP4/PP2QPPP/RNB1KBNR|White brought its queen out early
Open game|both-loose-gen|e4 e5 Qe2 f5 g3 Be7 exf5 Nc6|0.53|0|r1bqk1nr/ppppb1pp/2n5/4pP2/8/6P1/PPPPQP1P/RNB1KBNR|White brought its queen out early
Open game|awkward|e4 e5 Qh5 Nc6 Bc4 g6 Qf3 Nf6|-0.41|0|r1bqkb1r/pppp1p1p/2n2np1/4p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR|White brought its queen out early
Open game|white-awkward-gen|e4 e5 c4 Nc6 Nf3 Bc5 a3 a5|-0.48|0|r1bqk1nr/1ppp1ppp/2n5/p1b1p3/2P1P3/P4N2/1P1P1PPP/RNBQKB1R|
Open game|black-awkward-gen|e4 e5 d4 d6 Nf3 Qe7 Be3 exd4|1.31|0|rnb1kbnr/ppp1qppp/3p4/8/3pP3/4BN2/PPP2PPP/RN1QKB1R|Black brought its queen out early
Open game|black-awkward-gen|e4 e5 d4 exd4 Nf3 Bb4+ c3 Ba5|1.11|0|rnbqk1nr/pppp1ppp/8/b7/3pP3/2P2N2/PP3PPP/RNBQKB1R|
Open game|sideline|e4 e5 d4 exd4 Qxd4 Nc6 Qe3 Nf6|-0.16|0|r1bqkb1r/pppp1ppp/2n2n2/8/4P3/4Q3/PPP2PPP/RNB1KBNR|White brought its queen out early
Open game|white-awkward-gen|e4 e5 d4 exd4 Qxd4 Nf6 e5 Nc6|-0.50|0|r1bqkb1r/pppp1ppp/2n2n2/4P3/3Q4/8/PPP2PPP/RNB1KBNR|White brought its queen out early
Open game|white-awkward-gen|e4 e5 f3 Nf6 d4 exd4 Ne2 c5|-1.54|0|rnbqkb1r/pp1p1ppp/5n2/2p5/3pP3/5P2/PPP1N1PP/RNBQKB1R|
Open game|sideline|e4 e5 f4 Bc5 Nf3 d6 c3 Nf6|0.10|0|rnbqk2r/ppp2ppp/3p1n2/2b1p3/4PP2/2P2N2/PP1P2PP/RNBQKB1R|
Open game|mainstream|e4 e5 f4 exf4 Nf3 g5 h4 g4|-0.76|0|rnbqkbnr/pppp1p1p/8/8/4PppP/5N2/PPPP2P1/RNBQKB1R|
Open game|white-awkward-gen|e4 e5 f4 exf4 Qf3 Nc6 Be2 Qh4+|-1.24|0|r1b1kbnr/pppp1ppp/2n5/8/4Pp1q/5Q2/PPPPB1PP/RNB1K1NR|White brought its queen out early
Open game|awkward|e4 e5 h4 d5 Rh3 Nf6 d3 Nc6|-2.27|0|r1bqkb1r/ppp2ppp/2n2n2/3pp3/4P2P/3P3R/PPP2PP1/RNBQKBN1|
French-type|white-awkward-gen|e4 e6 Ba6 Nxa6 Qe2 d5 Qxa6 bxa6|-7.03|1|r1bqkbnr/p1p2ppp/p3p3/3p4/4P3/8/PPPP1PPP/RNB1K1NR|White brought its queen out early; White is down 9 points of material
French-type|awkward|e4 e6 Ke2 d5 d3 Nf6 Nd2 c5|-1.20|0|rnbqkb1r/pp3ppp/4pn2/2pp4/4P3/3P4/PPPNKPPP/R1BQ1BNR|White moved its king once early and it sits on e2
French-type|white-awkward-gen|e4 e6 Nc3 c5 Nf3 Nf6 a4 d6|0.26|0|rnbqkb1r/pp3ppp/3ppn2/2p5/P3P3/2N2N2/1PPP1PPP/R1BQKB1R|
French-type|black-awkward-gen|e4 e6 Nc3 d5 d4 dxe4 Nxe4 Nd7|0.38|0|r1bqkbnr/pppn1ppp/4p3/8/3PN3/8/PPP2PPP/R1BQKBNR|
French-type|black-awkward-gen|e4 e6 Nf3 d5 e5 Bd6 exd6 Qh4|8.21|1|rnb1k1nr/ppp2ppp/3Pp3/3p4/7q/5N2/PPPP1PPP/RNBQKB1R|Black is down 3 points of material
French-type|black-awkward-gen|e4 e6 Nf3 d6 d4 Nf6 Nc3 Be7|0.71|0|rnbqk2r/ppp1bppp/3ppn2/8/3PP3/2N2N2/PPP2PPP/R1BQKB1R|
French-type|white-awkward-gen|e4 e6 Nh3 c5 g3 d5 Bg2 Nc6|-0.11|0|r1bqkbnr/pp3ppp/2n1p3/2pp4/4P3/6PN/PPPP1PBP/RNBQK2R|
French-type|white-awkward-gen|e4 e6 a3 c5 Nf3 Nc6 d4 cxd4|0.34|0|r1bqkbnr/pp1p1ppp/2n1p3/8/3pP3/P4N2/1PP2PPP/RNBQKB1R|
French-type|white-awkward-gen|e4 e6 a3 d5 e5 c5 Nf3 Ne7|-0.37|0|rnbqkb1r/pp2nppp/4p3/2ppP3/8/P4N2/1PPP1PPP/RNBQKB1R|
French-type|white-awkward-gen|e4 e6 a3 d5 exd5 exd5 Nf3 Nf6|-0.12|0|rnbqkb1r/ppp2ppp/5n2/3p4/8/P4N2/1PPP1PPP/RNBQKB1R|
French-type|awkward|e4 e6 d4 Ke7 Nf3 d6 Bd3 Nf6|2.30|0|rnbq1b1r/ppp1kppp/3ppn2/8/3PP3/3B1N2/PPP2PPP/RNBQK2R|Black moved its king once early and it sits on e7
French-type|black-awkward-gen|e4 e6 d4 Nf6 e5 Ng8 Bd3 c5|0.83|0|rnbqkbnr/pp1p1ppp/4p3/2p1P3/3P4/3B4/PPP2PPP/RNBQK1NR|Black moved a piece out and back again
French-type|white-awkward-gen|e4 e6 d4 a6 c3 c5 Qg4 Nf6|-0.50|0|rnbqkb1r/1p1p1ppp/p3pn2/2p5/3PP1Q1/2P5/PP3PPP/RNB1KBNR|
French-type|balanced-gen|e4 e6 d4 c5 Nf3 cxd4 Nxd4 Nf6|0.49|0|rnbqkb1r/pp1p1ppp/4pn2/8/3NP3/8/PPP2PPP/RNBQKB1R|
French-type|mainstream|e4 e6 d4 d5 Nc3 Bb4 e5 c5|0.55|0|rnbqk1nr/pp3ppp/4p3/2ppP3/1b1P4/2N5/PPP2PPP/R1BQKBNR|
French-type|mainstream|e4 e6 d4 d5 Nc3 Nf6 Bg5 Be7|0.62|0|rnbqk2r/ppp1bppp/4pn2/3p2B1/3PP3/2N5/PPP2PPP/R2QKBNR|
French-type|balanced-gen|e4 e6 d4 d5 Nc3 Nf6 e5 Nfd7|0.34|0|rnbqkb1r/pppn1ppp/4p3/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR|
French-type|white-awkward-gen|e4 e6 d4 d5 Nc3 a6 Nf3 dxe4|0.65|0|rnbqkbnr/1pp2ppp/p3p3/8/3Pp3/2N2N2/PPP2PPP/R1BQKB1R|
French-type|white-awkward-gen|e4 e6 d4 d5 Nc3 dxe4 f3 Bb4|-0.75|0|rnbqk1nr/ppp2ppp/4p3/8/1b1Pp3/2N2P2/PPP3PP/R1BQKBNR|
French-type|mainstream|e4 e6 d4 d5 Nd2 c5 exd5 exd5|0.13|0|rnbqkbnr/pp3ppp/8/2pp4/3P4/8/PPPN1PPP/R1BQKBNR|
French-type|balanced-gen|e4 e6 d4 d5 e5 Bd7 Be2 a6|0.29|0|rn1qkbnr/1ppb1ppp/p3p3/3pP3/3P4/8/PPP1BPPP/RNBQK1NR|
French-type|mainstream|e4 e6 d4 d5 e5 c5 c3 Nc6|0.26|0|r1bqkbnr/pp3ppp/2n1p3/2ppP3/3P4/2P5/PP3PPP/RNBQKBNR|
French-type|sideline|e4 e6 d4 d5 exd5 exd5 Nf3 Nf6|0.22|0|rnbqkb1r/ppp2ppp/5n2/3p4/3P4/5N2/PPP2PPP/RNBQKB1R|
French-type|black-awkward-gen|e4 e6 g3 c5 Nf3 Nc6 d4 Qe7|1.19|0|r1b1kbnr/pp1pqppp/2n1p3/2p5/3PP3/5NP1/PPP2P1P/RNBQKB1R|
French-type|balanced-gen|e4 e6 h3 c5 Nf3 Nc6 Nc3 Be7|0.32|0|r1bqk1nr/pp1pbppp/2n1p3/2p5/4P3/2N2N1P/PPPP1PP1/R1BQKB1R|
Other 1.e4 defence|awkward|e4 f5 exf5 Kf7 d4 d5 Nf3 Nf6|3.19|0|rnbq1b1r/ppp1pkpp/5n2/3p1P2/3P4/5N2/PPP2PPP/RNBQKB1R|Black moved its king once early and it sits on f7
Other 1.e4 defence|awkward|e4 f6 d4 Kf7 Nc3 e6 Nf3 d5|2.11|0|rnbq1bnr/ppp2kpp/4pp2/3p4/3PP3/2N2N2/PPP2PPP/R1BQKB1R|Black moved its king once early and it sits on f7
Other 1.e4 defence|black-awkward-gen|e4 f6 d4 c6 Nc3 e6 d5 Bb4|1.69|0|rnbqk1nr/pp1p2pp/2p1pp2/3P4/1b2P3/2N5/PPP2PPP/R1BQKBNR|
Other 1.e4 defence|awkward|e4 f6 d4 g5 g4 d6 Nc3 e6|2.29|0|rnbqkbnr/ppp4p/3ppp2/6p1/3PP1P1/2N5/PPP2P1P/R1BQKBNR|
Other 1.e4 defence|awkward|e4 g5 d4 Bg7 h4 gxh4 Nc3 d6|1.66|0|rnbqk1nr/ppp1ppbp/3p4/8/3PP2p/2N5/PPP2PP1/R1BQKBNR|
Other 1.e4 defence|unusual|e4 g6 d4 Bg7 Nc3 d6 Nf3 a6|0.80|0|rnbqk1nr/1pp1ppbp/p2p2p1/8/3PP3/2N2N2/PPP2PPP/R1BQKB1R|
Other 1.e4 defence|unusual|e4 g6 d4 Bg7 Nc3 d6 f4 a6|0.89|0|rnbqk1nr/1pp1ppbp/p2p2p1/8/3PPP2/2N5/PPP3PP/R1BQKBNR|
Other 1.e4 defence|black-awkward-gen|e4 g6 d4 d6 h3 Nf6 Nc3 Nc6|0.79|0|r1bqkb1r/ppp1pp1p/2np1np1/8/3PP3/2N4P/PPP2PP1/R1BQKBNR|
Other 1.e4 defence|awkward|e4 h5 d4 a5 Nf3 e6 Bd3 d6|1.76|0|rnbqkbnr/1pp2pp1/3pp3/p6p/3PP3/3B1N2/PPP2PPP/RNBQK2R|
Other 1.e4 defence|awkward|e4 h6 d4 a6 Nf3 b6 Bd3 Bb7|1.22|0|rn1qkbnr/1bppppp1/pp5p/8/3PP3/3B1N2/PPP2PPP/RNBQK2R|
Irregular opening|awkward|f3 d5 g4 e5 h3 Nc6 e3 Bd6|-2.29|0|r1bqk1nr/ppp2ppp/2nb4/3pp3/6P1/4PP1P/PPPP4/RNBQKBNR|
Irregular opening|awkward|f3 e5 Kf2 d5 d3 Nc6 e3 Nf6|-2.15|0|r1bqkb1r/ppp2ppp/2n2n2/3pp3/8/3PPP2/PPP2KPP/RNBQ1BNR|White moved its king once early and it sits on f2
Irregular opening|white-awkward-gen|f4 Nf6 c4 e6 f5 exf5 Nc3 c6|-1.91|0|rnbqkb1r/pp1p1ppp/2p2n2/5p2/2P5/2N5/PP1PP1PP/R1BQKBNR|
Irregular opening|both-loose-gen|f4 b5 c3 Bb7 d3 Nh6 Kf2 e6|-0.83|0|rn1qkb1r/pbpp1ppp/4p2n/1p6/5P2/2PP4/PP2PKPP/RNBQ1BNR|White moved its king once early and it sits on f2
Irregular opening|sideline|f4 d5 Nf3 Nf6 e3 g6 Be2 Bg7|-0.38|0|rnbqk2r/ppp1ppbp/5np1/3p4/5P2/4PN2/PPPPB1PP/RNBQK2R|
Irregular opening|balanced-gen|g3 c5 Nf3 g6 Bg2 Nf6 d4 Bg7|0.32|0|rnbqk2r/pp1pppbp/5np1/2p5/3P4/5NP1/PPP1PPBP/RNBQK2R|
Irregular opening|white-awkward-gen|g3 c5 h3 d5 d3 g6 c3 Nc6|-0.37|0|r1bqkbnr/pp2pp1p/2n3p1/2pp4/8/2PP2PP/PP2PP2/RNBQKBNR|
Irregular opening|both-loose-gen|g3 d5 d4 c5 Bf4 cxd4 Qxd4 a6|-0.13|0|rnbqkbnr/1p2pppp/p7/3p4/3Q1B2/6P1/PPP1PP1P/RN2KBNR|
Irregular opening|both-loose-gen|g3 d5 g4 e6 Nf3 c5 Bg2 a5|-0.58|0|rnbqkbnr/1p3ppp/4p3/p1pp4/6P1/5N2/PPPPPPBP/RNBQK2R|
Irregular opening|balanced-gen|g3 e5 d4 exd4 Nf3 c5 e3 Qa5+|0.00|0|rnb1kbnr/pp1p1ppp/8/q1p5/3p4/4PNP1/PPP2P1P/RNBQKB1R|
Irregular opening|black-awkward-gen|g3 g6 Bg2 Bg7 c4 c6 e4 Bc3|6.60|1|rnbqk1nr/pp1ppp1p/2p3p1/8/2P1P3/2b3P1/PP1P1PBP/RNBQK1NR|
Irregular opening|both-loose-gen|g3 g6 c4 c6 a4 d5 Nf3 a5|0.26|0|rnbqkbnr/1p2pp1p/2p3p1/p2p4/P1P5/5NP1/1P1PPP1P/RNBQKB1R|
Irregular opening|unusual|g4 d5 Bg2 c6 h3 e5 d3 Bd6|-0.67|0|rnbqk1nr/pp3ppp/2pb4/3pp3/6P1/3P3P/PPP1PPB1/RNBQK1NR|
Irregular opening|awkward|h3 d5 g3 e5 Bg2 Nf6 d3 Nc6|-0.70|0|r1bqkb1r/ppp2ppp/2n2n2/3pp3/8/3P2PP/PPP1PPB1/RNBQK1NR|
Irregular opening|awkward|h3 e5 a3 d5 e3 Nf6 d3 Nc6|-0.63|0|r1bqkb1r/ppp2ppp/2n2n2/3pp3/8/P2PP2P/1PP2PP1/RNBQKBNR|
Irregular opening|both-loose-gen|h3 g5 c4 c5 Nf3 b6 Nxg5 Bh6|1.71|0|rnbqk1nr/p2ppp1p/1p5b/2p3N1/2P5/7P/PP1PPPP1/RNBQKB1R|
Irregular opening|white-awkward-gen|h4 e5 e4 Nf6 Nc3 d5 Qe2 Nc6|-1.30|0|r1bqkb1r/ppp2ppp/2n2n2/3pp3/4P2P/2N5/PPPPQPP1/R1B1KBNR|
Irregular opening|both-loose-gen|h4 h5 c4 c5 Qc2 g6 Nf3 d6|-0.26|0|rnbqkbnr/pp2pp2/3p2p1/2p4p/2P4P/5N2/PPQPPPP1/RNB1KB1R|White brought its queen out early
Na3 and Nh3|awkward|Na3 e5 Nh3 d5 d3 Nc6 e3 Nf6 Be2 Bd6|-1.42|0|r1bqk2r/ppp2ppp/2nb1n2/3pp3/8/N2PP2N/PPP1BPPP/R1BQK2R|
Irregular opening|both-loose-gen|Nc3 d5 d4 Be6 Bf4 Qc8 Nf3 f5 Nb5 Na6|1.69|0|r1q1kbnr/ppp1p1pp/n3b3/1N1p1p2/3P1B2/5N2/PPP1PPPP/R2QKB1R|Black brought its queen out early
Dunst/Van Geet|unusual|Nc3 d5 d4 Nf6 Bf4 e6 e3 Bd6 Bxd6 Qxd6|0.21|0|rnb1k2r/ppp2ppp/3qpn2/3p4/3P4/2N1P3/PPP2PPP/R2QKBNR|
Irregular opening|both-loose-gen|Nc3 d5 g3 d4 Na4 Qd5 Nc3 Qc6 a3 dxc3|-4.33|0|rnb1kbnr/ppp1pppp/2q5/8/8/P1p3P1/1PPPPP1P/R1BQKBNR|Black brought its queen out early
Reti/king's-knight opening (White king walks)|white-awkward-gen|Nf3 Nf6 c3 e6 d4 c5 Kd2 cxd4 Ne5 dxc3+|-2.59|0|rnbqkb1r/pp1p1ppp/4pn2/4N3/8/2p5/PP1KPPPP/RNBQ1B1R|White moved its king once early and it sits on d2
Reti/king's-knight opening|both-loose-gen|Nf3 Nf6 c4 c5 Nc3 d6 Rb1 Bd7 Na4 e6|-0.34|0|rn1qkb1r/pp1b1ppp/3ppn2/2p5/N1P5/5N2/PP1PPPPP/1RBQKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 Nf6 c4 c5 Rg1 Nc6 g4 e6 d4 d5|-0.94|0|r1bqkb1r/pp3ppp/2n1pn2/2pp4/2PP2P1/5N2/PP2PP1P/RNBQKBR1|
Reti vs d5, c4|sideline|Nf3 Nf6 c4 c5 g3 b6 Bg2 Bb7 O-O e6|0.47|0|rn1qkb1r/pb1p1ppp/1p2pn2/2p5/2P5/5NP1/PP1PPPBP/RNBQ1RK1|
Reti/king's-knight opening|balanced-gen|Nf3 Nf6 d4 d5 g3 c5 c4 dxc4 Qa4+ Nbd7|0.24|0|r1bqkb1r/pp1npppp/5n2/2p5/Q1pP4/5NP1/PP2PP1P/RNB1KB1R|
Reti/king's-knight opening|black-awkward-gen|Nf3 Nf6 d4 g6 c4 e6 Nc3 d5 Bf4 Qe7|1.10|0|rnb1kb1r/ppp1qp1p/4pnp1/3p4/2PP1B2/2N2N2/PP2PPPP/R2QKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 Nf6 g3 c6 Bg2 a5 Ng5 e5 b4 axb4|-2.06|0|rnbqkb1r/1p1p1ppp/2p2n2/4p1N1/1p6/6P1/P1PPPPBP/RNBQK2R|
Reti/king's-knight opening (Black king walks)|black-awkward-gen|Nf3 Nh6 e4 c6 Nc3 d5 d4 e6 Bd2 Ke7|2.55|0|rnbq1b1r/pp2kppp/2p1p2n/3p4/3PP3/2N2N2/PPPB1PPP/R2QKB1R|Black moved its king once early and it sits on e7
Reti/king's-knight opening|balanced-gen|Nf3 c5 c4 g6 e3 Nf6 d4 cxd4 Nxd4 Nc6|0.00|0|r1bqkb1r/pp1ppp1p/2n2np1/8/2PN4/4P3/PP3PPP/RNBQKB1R|
Reti/king's-knight opening|black-awkward-gen|Nf3 c5 e4 e6 d4 a6 c4 h6 d5 d6|1.11|0|rnbqkbnr/1p3pp1/p2pp2p/2pP4/2P1P3/5N2/PP3PPP/RNBQKB1R|
Knight shuffle Nf3-g1-f3|awkward|Nf3 d5 Ng1 Nf6 Nf3 e6 Ng1 c5 e3 Nc6|-1.32|0|r1bqkb1r/pp3ppp/2n1pn2/2pp4/8/4P3/PPPP1PPP/RNBQKBNR|White moved a piece out and back again
Reti/king's-knight opening|white-awkward-gen|Nf3 d5 Ng5 e5 c4 Qxg5 cxd5 Bd6 e4 Nd7|-4.18|0|r1b1k1nr/pppn1ppp/3b4/3Pp1q1/4P3/8/PP1P1PPP/RNBQKB1R|Black brought its queen out early; White is down 2 points of material
Reti/king's-knight opening|white-awkward-gen|Nf3 d5 Rg1 e6 g3 Nf6 Bg2 h6 d3 Bd6|-0.85|0|rnbqk2r/ppp2pp1/3bpn1p/3p4/8/3P1NP1/PPP1PPBP/RNBQK1R1|
Reti/king's-knight opening|black-awkward-gen|Nf3 d5 c4 Nc6 cxd5 Nf6 dxc6 e5 e3 e4|4.16|0|r1bqkb1r/ppp2ppp/2P2n2/8/4p3/4PN2/PP1P1PPP/RNBQKB1R|Black is down 4 points of material
Reti/king's-knight opening|black-awkward-gen|Nf3 d5 c4 d4 b4 c6 Bb2 a5 b5 f6|1.64|0|rnbqkbnr/1p2p1pp/2p2p2/pP6/2Pp4/5N2/PB1PPPPP/RN1QKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 d5 c4 e6 Nd4 e5 Qa4+ Bd7 Qb3 exd4|-4.75|0|rn1qkbnr/pppb1ppp/8/3p4/2Pp4/1Q6/PP1PPPPP/RNB1KB1R|White is down 3 points of material
Reti Opening|mainstream|Nf3 d5 c4 e6 g3 Nf6 Bg2 Be7 O-O O-O|0.18|0|rnbq1rk1/ppp1bppp/4pn2/3p4/2P5/5NP1/PP1PPPBP/RNBQ1RK1|
Reti/king's-knight opening|white-awkward-gen|Nf3 d5 d4 Bf5 e3 c6 c4 Nf6 Nh4 Be4|0.36|0|rn1qkb1r/pp2pppp/2p2n2/3p4/2PPb2N/4P3/PP3PPP/RNBQKB1R|
Reti/king's-knight opening|balanced-gen|Nf3 d5 d4 c5 dxc5 Nf6 a3 e6 b4 a5|0.04|0|rnbqkb1r/1p3ppp/4pn2/p1Pp4/1P6/P4N2/2P1PPPP/RNBQKB1R|
Reti/king's-knight opening|black-awkward-gen|Nf3 d5 d4 c6 Bf4 Nf6 e3 Bf5 c4 Nbd7|0.36|0|r2qkb1r/pp1npppp/2p2n2/3p1b2/2PP1B2/4PN2/PP3PPP/RN1QKB1R|
Reti/king's-knight opening|balanced-gen|Nf3 d5 d4 e6 c4 dxc4 e3 a6 a4 Be7|0.22|0|rnbqk1nr/1pp1bppp/p3p3/8/P1pP4/4PN2/1P3PPP/RNBQKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 d5 g3 Bf5 c4 e6 Na3 Bxa3 g4 Bxg4|-2.59|0|rn1qk1nr/ppp2ppp/4p3/3p4/2P3b1/b4N2/PP1PPP1P/R1BQKB1R|White is down 4 points of material
Reti/king's-knight opening|black-awkward-gen|Nf3 d5 g3 Nf6 Bg2 Ng4 O-O c6 c4 g6|0.73|0|rnbqkb1r/pp2pp1p/2p3p1/3p4/2P3n1/5NP1/PP1PPPBP/RNBQ1RK1|
King's Indian Attack|sideline|Nf3 d5 g3 Nf6 Bg2 e6 O-O Be7 d3 O-O|-0.11|0|rnbq1rk1/ppp1bppp/4pn2/3p4/8/3P1NP1/PPP1PPBP/RNBQ1RK1|
Reti/king's-knight opening|balanced-gen|Nf3 d5 g3 Nf6 Bg2 g6 O-O c5 c4 Bg7|0.33|0|rnbqk2r/pp2ppbp/5np1/2pp4/2P5/5NP1/PP1PPPBP/RNBQ1RK1|
Reti/king's-knight opening|balanced-gen|Nf3 d5 g3 Nf6 d4 Bf5 Nh4 Be4 f3 Bg6|-0.18|0|rn1qkb1r/ppp1pppp/5nb1/3p4/3P3N/5PP1/PPP1P2P/RNBQKB1R|
Reti/king's-knight opening|balanced-gen|Nf3 d5 g3 c5 Bg2 Nf6 d4 cxd4 Nxd4 e5|-0.55|0|rnbqkb1r/pp3ppp/5n2/3pp3/3N4/6P1/PPP1PPBP/RNBQK2R|
Reti/king's-knight opening|black-awkward-gen|Nf3 d6 c4 e5 g3 b5 Bg2 d5 Nxe5 bxc4|1.90|0|rnbqkbnr/p1p2ppp/8/3pN3/2p5/6P1/PP1PPPBP/RNBQK2R|
Reti/king's-knight opening|white-awkward-gen|Nf3 e6 Na3 Nf6 Nd4 e5 Nf3 e4 Nh4 Bxa3|-2.99|0|rnbqk2r/pppp1ppp/5n2/8/4p2N/b7/PPPPPPPP/R1BQKB1R|
Reti/king's-knight opening|balanced-gen|Nf3 e6 c4 Nf6 g3 d5 d4 c6 Qc2 Nbd7|0.46|0|r1bqkb1r/pp1n1ppp/2p1pn2/3p4/2PP4/5NP1/PPQ1PP1P/RNB1KB1R|
Reti/king's-knight opening|balanced-gen|Nf3 e6 c4 c5 g3 Nc6 d4 d5 cxd5 Qxd5|0.55|0|r1b1kbnr/pp3ppp/2n1p3/2pq4/3P4/5NP1/PP2PP1P/RNBQKB1R|
Reti/king's-knight opening|balanced-gen|Nf3 e6 e4 d5 e5 d4 d3 b6 g3 Nc6|0.43|0|r1bqkbnr/p1p2ppp/1pn1p3/4P3/3p4/3P1NP1/PPP2P1P/RNBQKB1R|
Irregular opening|both-loose-gen|Nh3 Nc6 d4 h6 f4 Nb8 Nf2 a6 Be3 d5|0.01|0|rnbqkbnr/1pp1ppp1/p6p/3p4/3P1P2/4B3/PPP1PNPP/RN1QKB1R|Black moved a piece out and back again
Irregular opening|white-awkward-gen|Nh3 d5 d4 c5 Rg1 cxd4 f4 Nc6 c3 e5|-3.47|0|r1bqkbnr/pp3ppp/2n5/3pp3/3p1P2/2P4N/PP2P1PP/RNBQKBR1|
Amar/Paris-ish|unusual|Nh3 d5 g3 e5 f4 exf4 gxf4 Nf6 Bg2 Bd6|-1.62|0|rnbqk2r/ppp2ppp/3b1n2/3p4/5P2/7N/PPPPP1BP/RNBQK2R|
Double rook-pawn push a3 a4|awkward|a3 d5 a4 e5 e3 Nf6 d3 Nc6 Nd2 Bd6|-1.09|0|r1bqk2r/ppp2ppp/2nb1n2/3pp3/P7/3PP3/1PPN1PPP/R1BQKBNR|
Anderssen Opening|unusual|a3 e5 c4 Nf6 Nc3 d5 cxd5 Nxd5 Nf3 Nc6|-0.11|0|r1bqkb1r/ppp2ppp/2n5/3np3/8/P1N2N2/1P1PPPPP/R1BQKB1R|
Irregular opening|both-loose-gen|a3 e5 e3 d5 d4 Qd6 dxe5 Qe7 c4 dxc4|1.03|0|rnb1kbnr/ppp1qppp/8/4P3/2p5/P3P3/1P3PPP/RNBQKBNR|Black brought its queen out early
Ware Opening|unusual|a4 d5 d4 Nf6 Nf3 e6 e3 c5 c4 Nc6|-0.28|0|r1bqkb1r/pp3ppp/2n1pn2/2pp4/P1PP4/4PN2/1P3PPP/RNBQKB1R|
Irregular opening|white-awkward-gen|a4 e5 d4 exd4 a5 Nc6 Ra4 Nf6 Nf3 d5|-1.37|0|r1bqkb1r/ppp2ppp/2n2n2/P2p4/R2p4/5N2/1PP1PPPP/1NBQKB1R|
Irregular opening|white-awkward-gen|a4 e5 e4 Nf6 Qe2 Bc5 h3 d5 b4 Bxb4|-3.00|0|rnbqk2r/ppp2ppp/5n2/3pp3/Pb2P3/7P/2PPQPP1/RNB1KBNR|White brought its queen out early
a4 and h4, rook lifts|awkward|a4 e5 h4 d5 Ra3 Nc6 Rg3 Nf6 d3 Bd6|-1.99|0|r1bqk2r/ppp2ppp/2nb1n2/3pp3/P6P/3P2R1/1PP1PPP1/1NBQKBNR|
Irregular opening|both-loose-gen|b3 Nc6 d4 e5 c3 a6 Bh6 exd4 Bc1 d5|-1.31|0|r1bqkbnr/1pp2ppp/p1n5/3p4/3p4/1PP5/P3PPPP/RNBQKBNR|White moved a piece out and back again
Irregular opening|white-awkward-gen|b3 Nf6 d4 c5 Nf3 cxd4 Bb2 e5 c3 Nc6|-1.26|0|r1bqkb1r/pp1p1ppp/2n2n2/4p3/3p4/1PP2N2/PB2PPPP/RN1QKB1R|
Larsen's Opening|sideline|b3 e5 Bb2 Nc6 e3 Nf6 Bb5 Bd6 Nf3 Qe7|0.17|0|r1b1k2r/ppppqppp/2nb1n2/1B2p3/8/1P2PN2/PBPP1PPP/RN1QK2R|
Irregular opening|white-awkward-gen|b4 Nf6 Nf3 d6 c4 c6 d4 a5 Qb3 axb4|-0.68|0|rnbqkb1r/1p2pppp/2pp1n2/8/1pPP4/1Q3N2/P3PPPP/RNB1KB1R|
Irregular opening|white-awkward-gen|b4 Nf6 a4 e5 e3 Bxb4 c3 Ba5 Qc2 O-O|-2.08|0|rnbq1rk1/pppp1ppp/5n2/b3p3/P7/2P1P3/2QP1PPP/RNB1KBNR|
Polish Opening|unusual|b4 e5 Bb2 Bxb4 Bxe5 Nf6 c4 O-O Nf3 d5|-0.29|0|rnbq1rk1/ppp2ppp/5n2/3pB3/1bP5/5N2/P2PPPPP/RN1QKB1R|
Irregular opening|white-awkward-gen|c3 d5 d4 c5 e3 Qc7 dxc5 Qxc5 Bd2 e5|-0.14|0|rnb1kbnr/pp3ppp/8/2qpp3/8/2P1P3/PP1B1PPP/RN1QKBNR|Black brought its queen out early
Irregular opening|both-loose-gen|c3 e5 e3 Bc5 d4 d6 dxc5 Nd7 Nd2 d5|4.49|0|r1bqk1nr/pppn1ppp/8/2Ppp3/8/2P1P3/PP1N1PPP/R1BQKBNR|Black is down 3 points of material
Irregular opening|both-loose-gen|c3 g6 e3 d6 Nh3 Bg7 d4 Nf6 Ng1 d5|-0.47|0|rnbqk2r/ppp1ppbp/5np1/3p4/3P4/2P1P3/PP3PPP/RNBQKBNR|White moved a piece out and back again
English-type|balanced-gen|c4 Nf6 d4 e6 Bg5 h6 Bxf6 Bb4+ Nd2 Bxd2+|0.42|0|rnbqk2r/pppp1pp1/4pB1p/8/2PP4/8/PP1bPPPP/R2QKBNR|
English-type|black-awkward-gen|c4 b5 cxb5 Bb7 Nc3 d6 e3 g6 Nf3 Bg7|1.40|0|rn1qk1nr/pbp1ppbp/3p2p1/1P6/8/2N1PN2/PP1P1PPP/R1BQKB1R|
English, Symmetrical|mainstream|c4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 Nf3 Nf6|0.38|0|r1bqk2r/pp1pppbp/2n2np1/2p5/2P5/2N2NP1/PP1PPPBP/R1BQK2R|
English-type|balanced-gen|c4 c5 Nf3 Nf6 Nc3 d5 cxd5 Nxd5 e4 Nb4|0.25|0|rnbqkb1r/pp2pppp/8/2p5/1n2P3/2N2N2/PP1P1PPP/R1BQKB1R|
English-type|both-loose-gen|c4 c5 Qa4 b6 b4 h6 Ba3 e5 bxc5 bxc5|0.31|0|rnbqkbnr/p2p1pp1/7p/2p1p3/Q1P5/B7/P2PPPPP/RN2KBNR|White brought its queen out early
English, Four Knights|sideline|c4 e5 Nc3 Nc6 Nf3 Nf6 e3 Bb4 Qc2 O-O|0.04|0|r1bq1rk1/pppp1ppp/2n2n2/4p3/1bP5/2N1PN2/PPQP1PPP/R1B1KB1R|
English Opening|mainstream|c4 e5 Nc3 Nf6 Nf3 Nc6 g3 d5 cxd5 Nxd5|0.17|0|r1bqkb1r/ppp2ppp/2n5/3np3/8/2N2NP1/PP1PPP1P/R1BQKB1R|
English-type|both-loose-gen|c4 e5 Nc3 Qf6 f3 Qd8 a3 d6 Nd5 a5|-0.36|0|rnbqkbnr/1pp2ppp/3p4/p2Np3/2P5/P4P2/1P1PP1PP/R1BQKBNR|Black brought its queen out early; Black moved a piece out and back again
English-type|both-loose-gen|c4 e5 Nf3 Qe7 Ng1 g6 d3 f5 Bh6 d6|-0.24|0|rnb1kbnr/ppp1q2p/3p2pB/4pp2/2P5/3P4/PP2PPPP/RN1QKBNR|White moved a piece out and back again; Black brought its queen out early
English-type|both-loose-gen|c4 e5 b3 a6 Bb2 Nf6 Nf3 g6 d4 Nc6|1.75|0|r1bqkb1r/1ppp1p1p/p1n2np1/4p3/2PP4/1P3N2/PB2PPPP/RN1QKB1R|
English-type|balanced-gen|c4 e5 d3 Nc6 Nf3 Nge7 e4 d6 Be3 Bg4|0.15|0|r2qkb1r/ppp1nppp/2np4/4p3/2P1P1b1/3PBN2/PP3PPP/RN1QKB1R|
English-type|black-awkward-gen|c4 e5 g3 Nc6 Bg2 Nge7 Nc3 g6 e3 a5|0.63|0|r1bqkb1r/1pppnp1p/2n3p1/p3p3/2P5/2N1P1P1/PP1P1PBP/R1BQK1NR|
English-type|balanced-gen|c4 e5 g3 Nc6 a3 Nge7 d3 a5 Bg2 d5|-0.17|0|r1bqkb1r/1pp1nppp/2n5/p2pp3/2P5/P2P2P1/1P2PPBP/RNBQK1NR|
English-type|balanced-gen|c4 e5 g3 Nf6 Nc3 c6 d4 e4 Qa4 d5|0.09|0|rnbqkb1r/pp3ppp/2p2n2/3p4/Q1PPp3/2N3P1/PP2PP1P/R1B1KBNR|
English-type|balanced-gen|c4 e5 g3 Nf6 d3 d5 Nf3 dxc4 Bg2 Nc6|-0.54|0|r1bqkb1r/ppp2ppp/2n2n2/4p3/2p5/3P1NP1/PP2PPBP/RNBQK2R|
English-type|white-awkward-gen|c4 e5 g3 c6 d4 Bb4+ Nc3 e4 h3 h6|-0.38|0|rnbqk1nr/pp1p1pp1/2p4p/8/1bPPp3/2N3PP/PP2PP2/R1BQKBNR|
English-type|black-awkward-gen|c4 e5 g3 g5 d4 g4 h3 exd4 Qxd4 f6|2.86|0|rnbqkbnr/pppp3p/5p2/8/2PQ2p1/6PP/PP2PP2/RNB1KBNR|
English-type|balanced-gen|c4 e6 Nf3 Nf6 g3 Be7 Nc3 d5 cxd5 exd5|-0.22|0|rnbqk2r/ppp1bppp/5n2/3p4/8/2N2NP1/PP1PPP1P/R1BQKB1R|
Irregular opening|both-loose-gen|d3 Nf6 e4 e6 e5 c6 d4 Nd5 Nf3 d6|1.31|0|rnbqkb1r/pp3ppp/2ppp3/3nP3/3P4/5N2/PPP2PPP/RNBQKB1R|
Mieses Opening|unusual|d3 d5 Nd2 e5 e4 Nf6 Ngf3 Nc6 Be2 Bc5|-0.29|0|r1bqk2r/ppp2ppp/2n2n2/2bpp3/4P3/3P1N2/PPPNBPPP/R1BQK2R|
Irregular opening|white-awkward-gen|d3 e6 Nf3 d5 c4 dxc4 Qa4+ Bd7 Nd4 Bxa4|-7.73|1|rn1qkbnr/ppp2ppp/4p3/8/b1pN4/3P4/PP2PPPP/RNB1KB1R|White is down 10 points of material
Indian-type|white-awkward-gen|d4 Nf6 Bf4 d5 e3 c5 Be2 Nc6 c3 Qb6|-0.25|0|r1b1kb1r/pp2pppp/1qn2n2/2pp4/3P1B2/2P1P3/PP2BPPP/RN1QK1NR|
Queen's Pawn, London vs KID setup|sideline|d4 Nf6 Bf4 g6 e3 Bg7 Nf3 O-O Be2 d6|0.14|0|rnbq1rk1/ppp1ppbp/3p1np1/8/3P1B2/4PN2/PPP1BPPP/RN1QK2R|
Trompowsky|sideline|d4 Nf6 Bg5 Ne4 Bf4 c5 f3 Qa5+ c3 Nf6|0.49|0|rnb1kb1r/pp1ppppp/5n2/q1p5/3P1B2/2P2P2/PP2P1PP/RN1QKBNR|
Indian-type|balanced-gen|d4 Nf6 Nf3 d5 c4 dxc4 Qa4+ Nc6 a3 g6|-0.16|0|r1bqkb1r/ppp1pp1p/2n2np1/8/Q1pP4/P4N2/1P2PPPP/RNB1KB1R|
Indian-type|balanced-gen|d4 Nf6 Nf3 d5 e3 e6 c4 c5 cxd5 exd5|0.13|0|rnbqkb1r/pp3ppp/5n2/2pp4/3P4/4PN2/PP3PPP/RNBQKB1R|
Torre Attack|sideline|d4 Nf6 Nf3 e6 Bg5 c5 e3 Be7 Nbd2 b6|0.09|0|rnbqk2r/p2pbppp/1p2pn2/2p3B1/3P4/4PN2/PPPN1PPP/R2QKB1R|
Black Knights' Tango|unusual|d4 Nf6 c4 Nc6 Nf3 e6 Nc3 Bb4 Bg5 h6|0.18|0|r1bqk2r/pppp1pp1/2n1pn1p/6B1/1bPP4/2N2N2/PP2PPPP/R2QKB1R|
Benko Gambit|sideline|d4 Nf6 c4 c5 d5 b5 cxb5 a6 bxa6 g6|0.85|0|rnbqkb1r/3ppp1p/P4np1/2pP4/8/8/PP2PPPP/RNBQKBNR|Black is down 2 points of material
Benoni|mainstream|d4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6|0.64|0|rnbqkb1r/pp3ppp/3p1n2/2pP4/8/2N5/PP2PPPP/R1BQKBNR|
Indian-type|balanced-gen|d4 Nf6 c4 c6 Nc3 d5 e3 Nbd7 a3 e5|-0.02|0|r1bqkb1r/pp1n1ppp/2p2n2/3pp3/2PP4/P1N1P3/1P3PPP/R1BQKBNR|
Indian-type|black-awkward-gen|d4 Nf6 c4 c6 Nc3 e6 e4 Ng8 Bf4 f6|2.13|0|rnbqkbnr/pp1p2pp/2p1pp2/8/2PPPB2/2N5/PP3PPP/R2QKBNR|Black moved a piece out and back again
Indian-type|balanced-gen|d4 Nf6 c4 c6 Qc2 d5 e3 g6 Nf3 Bg7|0.06|0|rnbqk2r/pp2ppbp/2p2np1/3p4/2PP4/4PN2/PPQ2PPP/RNB1KB1R|White brought its queen out early
Old Indian|unusual|d4 Nf6 c4 d6 Nc3 e5 Nf3 Nbd7 e4 Be7|0.85|0|r1bqk2r/pppnbppp/3p1n2/4p3/2PPP3/2N2N2/PP3PPP/R1BQKB1R|
Budapest Gambit|sideline|d4 Nf6 c4 e5 dxe5 Ng4 Bf4 Nc6 Nf3 Bb4+|0.44|0|r1bqk2r/pppp1ppp/2n5/4P3/1bP2Bn1/5N2/PP2PPPP/RN1QKB1R|
Nimzo-Indian|mainstream|d4 Nf6 c4 e6 Nc3 Bb4 Qc2 O-O a3 Bxc3+|0.14|0|rnbq1rk1/pppp1ppp/4pn2/8/2PP4/P1b5/1PQ1PPPP/R1B1KBNR|
Bogo-Indian|mainstream|d4 Nf6 c4 e6 Nf3 Bb4+ Bd2 Qe7 g3 Nc6|0.36|0|r1b1k2r/ppppqppp/2n1pn2/8/1bPP4/5NP1/PP1BPP1P/RN1QKB1R|
Indian-type|black-awkward-gen|d4 Nf6 c4 e6 Nf3 Ne4 g3 Bb4+ Bd2 Bf8|0.67|0|rnbqkb1r/pppp1ppp/4p3/8/2PPn3/5NP1/PP1BPP1P/RN1QKB1R|Black moved a piece out and back again
Queen's Indian|mainstream|d4 Nf6 c4 e6 Nf3 b6 g3 Ba6 b3 Bb4+|0.32|0|rn1qk2r/p1pp1ppp/bp2pn2/8/1bPP4/1P3NP1/P3PP1P/RNBQKB1R|
Catalan|mainstream|d4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O|0.31|0|rnbq1rk1/ppp1bppp/4pn2/3p4/2PP4/5NP1/PP2PPBP/RNBQK2R|
King's Indian|mainstream|d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O|0.40|0|rnbq1rk1/ppp1ppbp/3p1np1/8/2PPP3/2N2N2/PP3PPP/R1BQKB1R|
Grunfeld|mainstream|d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3|0.25|0|rnbqkb1r/ppp1pp1p/6p1/8/3PP3/2n5/PP3PPP/R1BQKBNR|
Indian-type|both-loose-gen|d4 Nf6 c4 g6 Nf3 Ne4 Qc2 Nc6 a3 Nxf2|3.64|0|r1bqkb1r/pppppp1p/2n3p1/8/2PP4/P4N2/1PQ1PnPP/RNB1KB1R|
Black rook-pawn pushes ...a5 ...h5|awkward|d4 a5 e4 h5 Nf3 e6 Bd3 d5 e5 c5|1.27|0|rnbqkbnr/1p3pp1/4p3/p1ppP2p/3P4/3B1N2/PPP2PPP/RNBQK2R|
Queen's pawn game|black-awkward-gen|d4 b5 e4 e6 Bxb5 Be7 Nf3 Bb4+ Nbd2 Nf6|2.72|0|rnbqk2r/p1pp1ppp/4pn2/1B6/1b1PP3/5N2/PPPN1PPP/R1BQK2R|
Queen's pawn game|black-awkward-gen|d4 c6 e4 d5 e5 Bf5 c3 e6 Be2 c5|0.32|0|rn1qkbnr/pp3ppp/4p3/2ppPb2/3P4/2P5/PP2BPPP/RNBQK1NR|
Queen's pawn game|white-awkward-gen|d4 c6 h3 d5 Nf3 Bf5 c4 e6 Qb3 Qb6|0.16|0|rn2kbnr/pp3ppp/1qp1p3/3p1b2/2PP4/1Q3N1P/PP2PPP1/RNB1KB1R|
Bishop shuffle Bf4-c1|awkward|d4 d5 Bf4 Nf6 Bc1 e6 Nf3 c5 e3 Nc6|-0.49|0|r1bqkb1r/pp3ppp/2n1pn2/2pp4/3P4/4PN2/PPP2PPP/RNBQKB1R|White moved a piece out and back again
London System|mainstream|d4 d5 Nf3 Nf6 Bf4 e6 e3 c5 c3 Nc6|0.14|0|r1bqkb1r/pp3ppp/2n1pn2/2pp4/3P1B2/2P1PN2/PP3PPP/RN1QKB1R|
Queen's pawn game|black-awkward-gen|d4 d5 Nf3 Nf6 c4 dxc4 Qa4+ Bd7 Qxc4 e6|0.34|0|rn1qkb1r/pppb1ppp/4pn2/8/2QP4/5N2/PP2PPPP/RNB1KB1R|
Colle System|sideline|d4 d5 Nf3 Nf6 e3 e6 Bd3 c5 c3 Nc6|0.12|0|r1bqkb1r/pp3ppp/2n1pn2/2pp4/3P4/2PBPN2/PP3PPP/RNBQK2R|
Queen's pawn game|black-awkward-gen|d4 d5 Nf3 c5 Bf4 g6 Nc3 c4 b3 f5|2.44|0|rnbqkbnr/pp2p2p/6p1/3p1p2/2pP1B2/1PN2N2/P1P1PPPP/R2QKB1R|
Queen's pawn game|white-awkward-gen|d4 d5 Nf3 c5 e4 dxe4 Ne5 Qxd4 Nc4 Qxd1+|-2.35|0|rnb1kbnr/pp2pppp/8/2p5/2N1p3/8/PPP2PPP/RNBqKB1R|
White queen lost after ...cxd4|awkward|d4 d5 Nf3 c5 e4 dxe4 Ne5 cxd4 Qxd4 Qxd4|-5.67|1|rnb1kbnr/pp2pppp/8/4N3/3qp3/8/PPP2PPP/RNB1KB1R|White is down 10 points of material
Queen's pawn game|white-awkward-gen|d4 d5 Nf3 e6 Bf4 c5 Nbd2 Nc6 e3 cxd4|0.26|0|r1bqkbnr/pp3ppp/2n1p3/3p4/3p1B2/4PN2/PPPN1PPP/R2QKB1R|
Queen's pawn game|balanced-gen|d4 d5 Nf3 e6 c4 a6 cxd5 Bb4+ Nbd2 exd5|0.22|0|rnbqk1nr/1pp2ppp/p7/3p4/1b1P4/5N2/PP1NPPPP/R1BQKB1R|
Queen's pawn game|black-awkward-gen|d4 d5 Nf3 f5 c4 e6 Nc3 c5 cxd5 exd5|1.56|0|rnbqkbnr/pp4pp/8/2pp1p2/3P4/2N2N2/PP2PPPP/R1BQKB1R|
Queen's pawn game|white-awkward-gen|d4 d5 Nh3 c5 e4 Bxh3 dxc5 Be6 Bb5+ Nc6|-3.99|0|r2qkbnr/pp2pppp/2n1b3/1BPp4/4P3/8/PPP2PPP/RNBQK2R|White is down 2 points of material
Queen's Gambit-type|black-awkward-gen|d4 d5 c4 Bd7 cxd5 c5 dxc5 e6 c6 Bc8|1.97|0|rnbqkbnr/pp3ppp/2P1p3/3P4/8/8/PP2PPPP/RNBQKBNR|Black moved a piece out and back again; Black is down 2 points of material
Queen's Gambit-type|balanced-gen|d4 d5 c4 Nf6 cxd5 c6 dxc6 Nxc6 Nf3 Bg4|0.91|0|r2qkb1r/pp2pppp/2n2n2/8/3P2b1/5N2/PP2PPPP/RNBQKB1R|
Black queen shuffle ...Qd7-d8|awkward|d4 d5 c4 Qd7 Nf3 Qd8 Nc3 Nf6 Bf4 e6|1.05|0|rnbqkb1r/ppp2ppp/4pn2/3p4/2PP1B2/2N2N2/PP2PPPP/R2QKB1R|Black brought its queen out early; Black moved a piece out and back again
Queen's Gambit-type|white-awkward-gen|d4 d5 c4 c6 Nc3 dxc4 Bf4 Nf6 Be5 Nbd7|-1.27|0|r1bqkb1r/pp1npppp/2p2n2/4B3/2pP4/2N5/PP2PPPP/R2QKBNR|
Queen's Gambit-type|both-loose-gen|d4 d5 c4 c6 Nc3 h6 Nf3 g5 g3 Be6|1.47|0|rn1qkbnr/pp2pp2/2p1b2p/3p2p1/2PP4/2N2NP1/PP2PP1P/R1BQKB1R|
Slav Defence|mainstream|d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5|0.24|0|rn1qkb1r/pp2pppp/2p2n2/5b2/P1pP4/2N2N2/1P2PPPP/R1BQKB1R|
Semi-Slav|mainstream|d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 e3 Nbd7|0.28|0|r1bqkb1r/pp1n1ppp/2p1pn2/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R|
Queen's Gambit-type|both-loose-gen|d4 d5 c4 c6 cxd5 Qb6 Nc3 h6 Qc2 Nf6|2.28|0|rnb1kb1r/pp2ppp1/1qp2n1p/3P4/3P4/2N5/PPQ1PPPP/R1B1KBNR|Black brought its queen out early
Slav, Exchange|sideline|d4 d5 c4 c6 cxd5 cxd5 Nc3 Nf6 Nf3 Nc6|0.26|0|r1bqkb1r/pp2pppp/2n2n2/3p4/3P4/2N2N2/PP2PPPP/R1BQKB1R|
Queen's Gambit-type|balanced-gen|d4 d5 c4 dxc4 Nc3 a6 e4 b5 a4 b4|-0.10|0|rnbqkbnr/2p1pppp/p7/8/PppPP3/2N5/1P3PPP/R1BQKBNR|
Queen's Gambit Accepted|mainstream|d4 d5 c4 dxc4 Nf3 Nf6 e3 e6 Bxc4 c5|0.34|0|rnbqkb1r/pp3ppp/4pn2/2p5/2BP4/4PN2/PP3PPP/RNBQK2R|
Queen's Gambit-type|black-awkward-gen|d4 d5 c4 dxc4 Qa4+ c6 Qxc4 Nf6 Nf3 Bf5|0.13|0|rn1qkb1r/pp2pppp/2p2n2/5b2/2QP4/5N2/PP2PPPP/RNB1KB1R|White brought its queen out early
Queen's Gambit-type|balanced-gen|d4 d5 c4 dxc4 e3 e5 Nf3 exd4 Bxc4 Bb4+|0.23|0|rnbqk1nr/ppp2ppp/8/8/1bBp4/4PN2/PP3PPP/RNBQK2R|
Queen's Gambit Declined|mainstream|d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O|0.29|0|rnbq1rk1/ppp1bppp/4pn2/3p2B1/2PP4/2N1P3/PP3PPP/R2QKBNR|
Queen's Gambit-type|balanced-gen|d4 d5 c4 e6 Nc3 c5 dxc5 Bxc5 cxd5 Nf6|0.09|0|rnbqk2r/pp3ppp/4pn2/2bP4/8/2N5/PP2PPPP/R1BQKBNR|
Queen's Gambit-type|black-awkward-gen|d4 d5 c4 e6 Nc3 dxc4 e3 Bb4 Bxc4 Qd5|5.91|1|rnb1k1nr/ppp2ppp/4p3/3q4/1bBP4/2N1P3/PP3PPP/R1BQK1NR|
Queen's Gambit-type|black-awkward-gen|d4 d5 c4 e6 Nf3 Nc6 e3 Nf6 Nbd2 Ne4|0.48|0|r1bqkb1r/ppp2ppp/2n1p3/3p4/2PPn3/4PN2/PP1N1PPP/R1BQKB1R|
Queen's Gambit-type|black-awkward-gen|d4 d5 c4 e6 Nf3 dxc4 Nc3 Qg5 Bxg5 Nd7|7.65|1|r1b1kbnr/pppn1ppp/4p3/6B1/2pP4/2N2N2/PP2PPPP/R2QKB1R|Black is down 8 points of material
Queen's Gambit-type|balanced-gen|d4 d5 c4 e6 Nf3 dxc4 e4 Bb4+ Nc3 b5|0.16|0|rnbqk1nr/p1p2ppp/4p3/1p6/1bpPP3/2N2N2/PP3PPP/R1BQKB1R|
Queen's Gambit-type|balanced-gen|d4 d5 c4 e6 cxd5 Bb4+ Bd2 Bxd2+ Qxd2 exd5|0.27|0|rnbqk1nr/ppp2ppp/8/3p4/3P4/8/PP1QPPPP/RN2KBNR|
Queen's Gambit-type|balanced-gen|d4 d5 c4 e6 e3 Be7 Be2 Nf6 Qc2 dxc4|-0.27|0|rnbqk2r/ppp1bppp/4pn2/8/2pP4/4P3/PPQ1BPPP/RNB1K1NR|
Queen's Gambit-type|black-awkward-gen|d4 d5 c4 e6 g3 dxc4 Nf3 Nf6 Bg2 Bb4+|0.31|0|rnbqk2r/ppp2ppp/4pn2/8/1bpP4/5NP1/PP2PPBP/RNBQK2R|
Queen's pawn game|balanced-gen|d4 d5 e3 Nf6 c4 c5 cxd5 g6 Bb5+ Bd7|0.56|0|rn1qkb1r/pp1bpp1p/5np1/1BpP4/3P4/4P3/PP3PPP/RNBQK1NR|
King to e2 vs ...d5|awkward|d4 d5 e4 dxe4 Ke2 Nf6 Nc3 Bf5 h3 e6|-2.13|0|rn1qkb1r/ppp2ppp/4pn2/5b2/3Pp3/2N4P/PPP1KPP1/R1BQ1BNR|White moved its king once early and it sits on e2
Queen's pawn game|balanced-gen|d4 d5 g3 g6 c3 c5 Nf3 cxd4 cxd4 Nf6|0.13|0|rnbqkb1r/pp2pp1p/5np1/3p4/3P4/5NP1/PP2PP1P/RNBQKB1R|
Queen's pawn game|balanced-gen|d4 d6 Nf3 d5 Bg5 Nf6 e3 c6 c4 Ne4|0.80|0|rnbqkb1r/pp2pppp/2p5/3p2B1/2PPn3/4PN2/PP3PPP/RN1QKB1R|
Black king walk ...Ke7|awkward|d4 e5 dxe5 Ke7 Nf3 Nc6 Nc3 Nxe5 Nxe5 d6|6.04|1|r1bq1bnr/ppp1kppp/3p4/4N3/8/2N5/PPP1PPPP/R1BQKB1R|Black moved its king once early and it sits on e7; Black is down 3 points of material
Englund Gambit (declined-ish)|unusual|d4 e5 dxe5 Nc6 Nf3 Qe7 Nc3 Nxe5 e4 Nxf3+|1.69|0|r1b1kbnr/ppppqppp/8/8/4P3/2N2n2/PPP2PPP/R1BQKB1R|Black brought its queen out early
Queen's pawn game|black-awkward-gen|d4 e5 dxe5 d6 Nf3 Bg4 Qd4 Nd7 Qxg4 Nxe5|5.45|1|r2qkbnr/ppp2ppp/3p4/4n3/6Q1/5N2/PPP1PPPP/RNB1KB1R|
Queen's pawn game|black-awkward-gen|d4 e5 dxe5 f6 Bf4 Nc6 Nf3 g5 Bg3 a6|1.91|0|r1bqkbnr/1ppp3p/p1n2p2/4P1p1/8/5NB1/PPP1PPPP/RN1QKB1R|
Queen's pawn game|both-loose-gen|d4 e6 c3 d5 Bf4 Nf6 Nf3 a6 Qc2 Bd7|0.20|0|rn1qkb1r/1ppb1ppp/p3pn2/3p4/3P1B2/2P2N2/PPQ1PPPP/RN2KB1R|
Queen's pawn game|both-loose-gen|d4 e6 c4 b6 e4 Bb7 Qe2 Nf6 Bg5 d6|0.49|0|rn1qkb1r/pbp2ppp/1p1ppn2/6B1/2PPP3/8/PP2QPPP/RN2KBNR|
Dutch Defence|mainstream|d4 f5 g3 Nf6 Bg2 e6 Nf3 Be7 O-O O-O|0.44|0|rnbq1rk1/ppppb1pp/4pn2/5p2/3P4/5NP1/PPP1PPBP/RNBQ1RK1|
Queen's pawn game|both-loose-gen|d4 f5 g3 e6 a3 a5 c4 d5 e4 dxe4|-0.99|0|rnbqkbnr/1pp3pp/4p3/p4p2/2PPp3/P5P1/1P3P1P/RNBQKBNR|
Queen's pawn game|black-awkward-gen|d4 h5 e4 d6 Bg5 c6 Nf3 g6 Nc3 Qc7|1.34|0|rnb1kbnr/ppq1pp2/2pp2p1/6Bp/3PP3/2N2N2/PPP2PPP/R2QKB1R|
Queen's pawn game|both-loose-gen|d4 h6 e4 c6 Nc3 d5 Bf4 Qa5 Ne2 a6|1.18|0|rnb1kbnr/1p2ppp1/p1p4p/q2p4/3PPB2/2N5/PPP1NPPP/R2QKB1R|
Irregular opening|white-awkward-gen|e3 Nf6 Qe2 e5 d4 Nc6 dxe5 Nxe5 b3 c6|-0.63|0|r1bqkb1r/pp1p1ppp/2p2n2/4n3/8/1P2P3/P1P1QPPP/RNB1KBNR|White brought its queen out early
Irregular opening|balanced-gen|e3 d5 c4 e5 cxd5 Qxd5 Nc3 Qe6 Be2 Bd6|0.33|0|rnb1k1nr/ppp2ppp/3bq3/4p3/8/2N1P3/PP1PBPPP/R1BQK1NR|Black brought its queen out early
Van't Kruijs|unusual|e3 d5 d4 Nf6 Nf3 e6 Bd3 c5 b3 Nc6|0.17|0|r1bqkb1r/pp3ppp/2n1pn2/2pp4/3P4/1P1BPN2/P1P2PPP/RNBQK2R|
Irregular opening|white-awkward-gen|e3 e5 c4 c5 Bd3 d5 Bxh7 Rxh7 d4 Be7|-4.33|0|rnbqk1n1/pp2bppr/8/2ppp3/2PP4/4P3/PP3PPP/RNBQK1NR|White is down 2 points of material
Irregular opening|white-awkward-gen|e3 e6 Bd3 c5 Be2 d5 d4 Be7 Qd3 a6|-0.43|0|rnbqk1nr/1p2bppp/p3p3/2pp4/3P4/3QP3/PPP1BPPP/RNB1K1NR|
Irregular opening|black-awkward-gen|e3 e6 Be2 c5 b3 Be7 Nf3 Nh6 O-O Nc6|0.26|0|r1bqk2r/pp1pbppp/2n1p2n/2p5/8/1P2PN2/P1PPBPPP/RNBQ1RK1|
Irregular opening|white-awkward-gen|e3 g6 Be2 c5 d4 Bg7 c4 Nf6 Bg4 Nxg4|-2.44|0|rnbqk2r/pp1pppbp/6p1/2p5/2PP2n1/4P3/PP3PPP/RNBQK1NR|
Irregular opening|balanced-gen|e3 g6 Be2 c5 d4 cxd4 exd4 d5 a4 Bg7|0.42|0|rnbqk1nr/pp2ppbp/6p1/3p4/P2P4/8/1PP1BPPP/RNBQK1NR|
Black ...Na6 and ...Nh6|awkward|e4 Na6 d4 Nh6 Nf3 e6 Bd3 Be7 O-O O-O|1.76|0|r1bq1rk1/ppppbppp/n3p2n/8/3PP3/3B1N2/PPP2PPP/RNBQ1RK1|
Black ...Nc6 and retreat ...Nb8|awkward|e4 Nc6 d4 Nb8 Nf3 d6 Bd3 Nf6 O-O e6|1.78|0|rnbqkb1r/ppp2ppp/3ppn2/8/3PP3/3B1N2/PPP2PPP/RNBQ1RK1|Black moved a piece out and back again
Nimzowitsch Defence|unusual|e4 Nc6 d4 d5 Nc3 dxe4 d5 Nb8 Bf4 Nf6|0.11|0|rnbqkb1r/ppp1pppp/5n2/3P4/4pB2/2N5/PPP2PPP/R2QKBNR|Black moved a piece out and back again
Other 1.e4 defence|balanced-gen|e4 Nc6 d4 d5 Nc3 e6 Nf3 Nf6 e5 Ne4|0.49|0|r1bqkb1r/ppp2ppp/2n1p3/3pP3/3Pn3/2N2N2/PPP2PPP/R1BQKB1R|
Alekhine Defence|mainstream|e4 Nf6 e5 Nd5 d4 d6 Nf3 g6 Bc4 Nb6|1.05|0|rnbqkb1r/ppp1pp1p/1n1p2p1/4P3/2BP4/5N2/PPP2PPP/RNBQK2R|
Black knight shuffle ...Nf6-g8|awkward|e4 Nf6 e5 Ng8 d4 d6 Nf3 Nc6 Bd3 Bg4|1.21|0|r2qkbnr/ppp1pppp/2np4/4P3/3P2b1/3B1N2/PPP2PPP/RNBQK2R|Black moved a piece out and back again
Other 1.e4 defence|black-awkward-gen|e4 a5 Nf3 g6 Bc4 f5 Ne5 Nh6 d4 d6|0.26|0|rnbqkb1r/1pp1p2p/3p2pn/p3Np2/2BPP3/8/PPP2PPP/RNBQK2R|
Other 1.e4 defence|black-awkward-gen|e4 a5 d4 e6 c3 d5 e5 Be7 a4 Bd7|0.84|0|rn1qk1nr/1ppbbppp/4p3/p2pP3/P2P4/2P5/1P3PPP/RNBQKBNR|
Other 1.e4 defence|black-awkward-gen|e4 a5 d4 g5 Bxg5 Bg7 Nf3 c5 a4 cxd4|2.68|0|rnbqk1nr/1p1pppbp/8/p5B1/P2pP3/5N2/1PP2PPP/RN1QKB1R|
St George Defence|unusual|e4 a6 d4 b5 Nf3 Bb7 Bd3 e6 O-O c5|0.91|0|rn1qkbnr/1b1p1ppp/p3p3/1pp5/3PP3/3B1N2/PPP2PPP/RNBQ1RK1|
Other 1.e4 defence|black-awkward-gen|e4 a6 d4 f6 Nf3 h5 Nh4 c6 Be2 d5|4.08|0|rnbqkbnr/1p2p1p1/p1p2p2/3p3p/3PP2N/8/PPP1BPPP/RNBQK2R|
Black pawn pushes ...a6 ...h6|awkward|e4 a6 d4 h6 Nf3 e6 Bd3 Nf6 O-O d5|1.17|0|rnbqkb1r/1pp2pp1/p3pn1p/3p4/3PP3/3B1N2/PPP2PPP/RNBQ1RK1|
Other 1.e4 defence|black-awkward-gen|e4 b5 Bxb5 f6 d4 c6 Bd3 e6 Nf3 a5|3.33|0|rnbqkbnr/3p2pp/2p1pp2/p7/3PP3/3B1N2/PPP2PPP/RNBQK2R|
Owen's Defence|unusual|e4 b6 d4 Bb7 Bd3 e6 Nf3 c5 c3 Nf6|1.14|0|rn1qkb1r/pb1p1ppp/1p2pn2/2p5/3PP3/2PB1N2/PP3PPP/RNBQK2R|
Other 1.e4 defence|black-awkward-gen|e4 b6 d4 Bb7 Nc3 d6 Nf3 Nf6 Bd3 b5|2.70|0|rn1qkb1r/pbp1pppp/3p1n2/1p6/3PP3/2NB1N2/PPP2PPP/R1BQK2R|
Sicilian-type|both-loose-gen|e4 c5 Ba6 e6 Be2 h5 Nf3 e5 d3 d6|0.52|0|rnbqkbnr/pp3pp1/3p4/2p1p2p/4P3/3P1N2/PPP1BPPP/RNBQK2R|
Sicilian-type|white-awkward-gen|e4 c5 Bd3 Nc6 Nf3 e6 Bb5 Bd6 Bxc6 bxc6|0.12|0|r1bqk1nr/p2p1ppp/2pbp3/2p5/4P3/5N2/PPPP1PPP/RNBQK2R|
Bongcloud vs Sicilian|awkward|e4 c5 Ke2 Nc6 c3 Nf6 d3 d5 Nd2 e5|-1.58|0|r1bqkb1r/pp3ppp/2n2n2/2ppp3/4P3/2PP4/PP1NKPPP/R1BQ1BNR|White moved its king once early and it sits on e2
Sicilian-type|balanced-gen|e4 c5 Nc3 Nc6 Nge2 g6 d3 Bg7 g3 b6|-0.16|0|r1bqk1nr/p2pppbp/1pn3p1/2p5/4P3/2NP2P1/PPP1NP1P/R1BQKB1R|
Sicilian-type|balanced-gen|e4 c5 Nc3 Nc6 g3 Nf6 Bg2 d6 Nge2 g6|-0.04|0|r1bqkb1r/pp2pp1p/2np1np1/2p5/4P3/2N3P1/PPPPNPBP/R1BQK2R|
Sicilian, Closed|mainstream|e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 d6|-0.08|0|r1bqk1nr/pp2ppbp/2np2p1/2p5/4P3/2NP2P1/PPP2PBP/R1BQK1NR|
Sicilian-type|black-awkward-gen|e4 c5 Nc3 Qb6 Be2 e6 a4 Ne7 a5 Qd8|0.85|0|rnbqkb1r/pp1pnppp/4p3/P1p5/4P3/2N5/1PPPBPPP/R1BQK1NR|Black brought its queen out early; Black moved a piece out and back again
Sicilian-type|balanced-gen|e4 c5 Nc3 a6 Nf3 d6 a4 Bg4 h3 Bd7|0.53|0|rn1qkbnr/1p1bpppp/p2p4/2p5/P3P3/2N2N1P/1PPP1PP1/R1BQKB1R|
Sicilian-type|black-awkward-gen|e4 c5 Nc3 d6 Nf3 a6 d4 cxd4 Nxd4 e6|0.64|0|rnbqkbnr/1p3ppp/p2pp3/8/3NP3/2N5/PPP2PPP/R1BQKB1R|
Sicilian-type|both-loose-gen|e4 c5 Nc3 d6 Nge2 e5 Nd5 a6 Ne7 Qxe7|-4.79|0|rnb1kbnr/1p2qppp/p2p4/2p1p3/4P3/8/PPPPNPPP/R1BQKB1R|White is down 3 points of material
Sicilian-type|balanced-gen|e4 c5 Nc3 d6 Nge2 e5 Ng3 a6 Nd5 Be6|0.16|0|rn1qkbnr/1p3ppp/p2pb3/2pNp3/4P3/6N1/PPPP1PPP/R1BQKB1R|
Sicilian-type|balanced-gen|e4 c5 Nc3 d6 Nge2 e5 g3 Nc6 Bg2 Nf6|0.26|0|r1bqkb1r/pp3ppp/2np1n2/2p1p3/4P3/2N3P1/PPPPNPBP/R1BQK2R|
Sicilian-type|white-awkward-gen|e4 c5 Nc3 e6 d4 cxd4 Nb5 e5 Bc4 Nf6|-2.10|0|rnbqkb1r/pp1p1ppp/5n2/1N2p3/2BpP3/8/PPP2PPP/R1BQK1NR|
Sicilian-type|white-awkward-gen|e4 c5 Nc3 g6 d4 Bg7 Nce2 cxd4 Nxd4 Nf6|-0.68|0|rnbqk2r/pp1pppbp/5np1/8/3NP3/8/PPP2PPP/R1BQKBNR|
Sicilian-type|black-awkward-gen|e4 c5 Ne2 Nf6 Nbc3 h6 d4 Qa5 Bd2 e6|1.79|0|rnb1kb1r/pp1p1pp1/4pn1p/q1p5/3PP3/2N5/PPPBNPPP/R2QKB1R|
Sicilian-type|white-awkward-gen|e4 c5 Nf3 Nc6 Bb5 Nf6 Bd3 g5 Be2 Rg8|-0.83|0|r1bqkbr1/pp1ppp1p/2n2n2/2p3p1/4P3/5N2/PPPPBPPP/RNBQK2R|
Sicilian-type|balanced-gen|e4 c5 Nf3 Nc6 Bb5 d6 O-O Bd7 Re1 a6|0.33|0|r2qkbnr/1p1bpppp/p1np4/1Bp5/4P3/5N2/PPPP1PPP/RNBQR1K1|
Sicilian-type|balanced-gen|e4 c5 Nf3 Nc6 Bb5 g6 Bxc6 dxc6 O-O Nf6|0.30|0|r1bqkb1r/pp2pp1p/2p2np1/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1|
Sicilian, Rossolimo|sideline|e4 c5 Nf3 Nc6 Bb5 g6 O-O Bg7 Re1 e5|0.20|0|r1bqk1nr/pp1p1pbp/2n3p1/1Bp1p3/4P3/5N2/PPPP1PPP/RNBQR1K1|
Sicilian, Sveshnikov|mainstream|e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5|0.36|0|r1bqkb1r/pp1p1ppp/2n2n2/4p3/3NP3/2N5/PPP2PPP/R1BQKB1R|
Sicilian-type|black-awkward-gen|e4 c5 Nf3 Qc7 c3 d6 Na3 f5 Bc4 e5|2.01|0|rnb1kbnr/ppq3pp/3p4/2p1pp2/2B1P3/N1P2N2/PP1P1PPP/R1BQK2R|Black brought its queen out early
Sicilian-type|black-awkward-gen|e4 c5 Nf3 a6 c4 d6 d4 Nc6 d5 f5|4.19|0|r1bqkbnr/1p2p1pp/p1np4/2pP1p2/2P1P3/5N2/PP3PPP/RNBQKB1R|
Sicilian-type|black-awkward-gen|e4 c5 Nf3 d5 exd5 e6 Bb5+ Qd7 Bxd7+ Nxd7|6.31|1|r1b1kbnr/pp1n1ppp/4p3/2pP4/8/5N2/PPPP1PPP/RNBQK2R|Black is down 7 points of material
Sicilian-type|white-awkward-gen|e4 c5 Nf3 d6 Ba6 Nxa6 Nc3 h6 d4 cxd4|-4.55|0|r1bqkbnr/pp2ppp1/n2p3p/8/3pP3/2N2N2/PPP2PPP/R1BQK2R|
Sicilian, Moscow|sideline|e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Qxd7 O-O Nc6|0.19|0|r3kbnr/pp1qpppp/2np4/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1|
Sicilian-type|black-awkward-gen|e4 c5 Nf3 d6 Nc3 a6 a4 Bg4 h3 Bxf3|0.19|0|rn1qkbnr/1p2pppp/p2p4/2p5/P3P3/2N2b1P/1PPP1PP1/R1BQKB1R|
Sicilian-type|black-awkward-gen|e4 c5 Nf3 d6 d4 Qa5+ c3 g6 Na3 Nc6|1.84|0|r1b1kbnr/pp2pp1p/2np2p1/q1p5/3PP3/N1P2N2/PP3PPP/R1BQKB1R|Black brought its queen out early
Sicilian-type|black-awkward-gen|e4 c5 Nf3 d6 d4 Qc7 Nc3 cxd4 Qxd4 Bd7|1.00|0|rn2kbnr/ppqbpppp/3p4/8/3QP3/2N2N2/PPP2PPP/R1B1KB1R|Black brought its queen out early
Sicilian, Open Najdorf|mainstream|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6|0.47|0|rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R|
Sicilian, Dragon|mainstream|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6|0.61|0|rnbqkb1r/pp2pp1p/3p1np1/8/3NP3/2N5/PPP2PPP/R1BQKB1R|
Sicilian-type|balanced-gen|e4 c5 Nf3 d6 d4 cxd4 Nxd4 e5 Nf5 Bxf5|0.42|0|rn1qkbnr/pp3ppp/3p4/4pb2/4P3/8/PPP2PPP/RNBQKB1R|
Sicilian-type|white-awkward-gen|e4 c5 Nf3 d6 d4 cxd4 c3 Nf6 e5 dxe5|-0.34|0|rnbqkb1r/pp2pppp/5n2/4p3/3p4/2P2N2/PP3PPP/RNBQKB1R|
Sicilian-type|white-awkward-gen|e4 c5 Nf3 e6 a3 Nc6 d4 d5 g3 dxe4|-2.22|0|r1bqkbnr/pp3ppp/2n1p3/2p5/3Pp3/P4NP1/1PP2P1P/RNBQKB1R|
Sicilian, Taimanov|mainstream|e4 c5 Nf3 e6 d4 cxd4 Nxd4 Nc6 Nc3 Qc7|0.40|0|r1b1kbnr/ppqp1ppp/2n1p3/8/3NP3/2N5/PPP2PPP/R1BQKB1R|
Sicilian-type|balanced-gen|e4 c5 Nf3 g6 c3 Nf6 e5 Nd5 d4 cxd4|0.52|0|rnbqkb1r/pp1ppp1p/6p1/3nP3/3p4/2P2N2/PP3PPP/RNBQKB1R|
Sicilian-type|balanced-gen|e4 c5 Nf3 g6 c3 d5 exd5 Qxd5 Qb3 Be6|-0.01|0|rn2kbnr/pp2pp1p/4b1p1/2pq4/8/1QP2N2/PP1P1PPP/RNB1KB1R|
Sicilian-type|black-awkward-gen|e4 c5 Nf3 g6 d4 Qc7 Nc3 Qa5 Bd2 Qd8|2.86|0|rnbqkbnr/pp1ppp1p/6p1/2p5/3PP3/2N2N2/PPPB1PPP/R2QKB1R|Black brought its queen out early; Black moved a piece out and back again
Queen raid Qh5 vs ...g6|awkward|e4 c5 Qh5 Nc6 Nf3 g6 Qh4 Bg7 c3 Nf6|-0.61|0|r1bqk2r/pp1pppbp/2n2np1/2p5/4P2Q/2P2N2/PP1P1PPP/RNB1KB1R|White brought its queen out early
Sicilian-type|both-loose-gen|e4 c5 a4 g6 h3 h6 c3 e5 Ne2 d6|0.36|0|rnbqkbnr/pp3p2/3p2pp/2p1p3/P3P3/2P4P/1P1PNPP1/RNBQKB1R|
Sicilian, Alapin|mainstream|e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 Nf3 Nc6|0.22|0|r1bqkb1r/pp1ppppp/2n5/3nP3/3p4/2P2N2/PP3PPP/RNBQKB1R|
Sicilian-type|balanced-gen|e4 c5 c3 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5|0.43|0|r1bqkb1r/pp3ppp/2n2n2/2ppp1N1/2B1P3/2P5/PP1P1PPP/RNBQK2R|
Sicilian-type|white-awkward-gen|e4 c5 c3 e5 c4 d6 Qe2 f5 d3 Nf6|-0.98|0|rnbqkb1r/pp4pp/3p1n2/2p1pp2/2P1P3/3P4/PP2QPPP/RNB1KBNR|
Sicilian-type|balanced-gen|e4 c5 c3 e6 d4 d5 exd5 exd5 Nf3 Nc6|0.26|0|r1bqkbnr/pp3ppp/2n5/2pp4/3P4/2P2N2/PP3PPP/RNBQKB1R|
Sicilian-type|balanced-gen|e4 c5 d4 cxd4 Qxd4 Nc6 Qd2 e5 Nc3 Nf6|-0.28|0|r1bqkb1r/pp1p1ppp/2n2n2/4p3/4P3/2N5/PPPQ1PPP/R1B1KBNR|White brought its queen out early
Sicilian-type|balanced-gen|e4 c5 d4 cxd4 Qxd4 Nf6 Nf3 Nc6 Qd3 d6|0.17|0|r1bqkb1r/pp2pppp/2np1n2/8/4P3/3Q1N2/PPP2PPP/RNB1KB1R|White brought its queen out early
Sicilian-type|balanced-gen|e4 c5 d4 cxd4 c3 dxc3 Nxc3 d6 Bb5+ Nd7|-0.16|0|r1bqkbnr/pp1npppp/3p4/1B6/4P3/2N5/PP3PPP/R1BQK1NR|
Sicilian-type|white-awkward-gen|e4 c5 d4 cxd4 f4 d5 Nd2 Nf6 Qf3 Nxe4|-1.84|0|rnbqkb1r/pp2pppp/8/3p4/3pnP2/5Q2/PPPN2PP/R1B1KBNR|
Sicilian-type|balanced-gen|e4 c5 d4 e6 d5 Nf6 Nc3 d6 h3 h6|0.89|0|rnbqkb1r/pp3pp1/3ppn1p/2pP4/4P3/2N4P/PPP2PP1/R1BQKBNR|
Sicilian-type|black-awkward-gen|e4 c5 h3 e6 Nc3 h5 Nf3 Be7 d4 d6|2.06|0|rnbqk1nr/pp2bpp1/3pp3/2p4p/3PP3/2N2N1P/PPP2PP1/R1BQKB1R|
Bongcloud vs Caro-Kann|awkward|e4 c6 Ke2 d5 d3 e5 Nd2 Nf6 Ngf3 Bd6|-1.57|0|rnbqk2r/pp3ppp/2pb1n2/3pp3/4P3/3P1N2/PPPNKPPP/R1BQ1B1R|White moved its king once early and it sits on e2
Caro-Kann-type (White king walks)|white-awkward-gen|e4 c6 Ke2 d5 f3 e5 Ke1 Bc5 b4 Bb6|-2.51|0|rnbqk1nr/pp3ppp/1bp5/3pp3/1P2P3/5P2/P1PP2PP/RNBQKBNR|White moved its king 2 times early and it sits on e1
Caro-Kann-type|balanced-gen|e4 c6 Nf3 d5 Nc3 d4 Ne2 c5 b4 Qc7|1.24|0|rnb1kbnr/ppq1pppp/8/2p5/1P1pP3/5N2/P1PPNPPP/R1BQKB1R|
Caro-Kann-type|black-awkward-gen|e4 c6 Nf3 h6 e5 c5 d4 Na6 Nc3 e6|2.05|0|r1bqkbnr/pp1p1pp1/n3p2p/2p1P3/3P4/2N2N2/PPP2PPP/R1BQKB1R|
Caro-Kann-type|balanced-gen|e4 c6 c3 d6 Qc2 Nf6 d4 e5 f4 Be7|0.46|0|rnbqk2r/pp2bppp/2pp1n2/4p3/3PPP2/2P5/PPQ3PP/RNB1KBNR|White brought its queen out early
Caro-Kann-type|black-awkward-gen|e4 c6 c4 e5 Nf3 Nf6 Nc3 Bd6 d4 Bb4|0.96|0|rnbqk2r/pp1p1ppp/2p2n2/4p3/1bPPP3/2N2N2/PP3PPP/R1BQKB1R|
Caro-Kann-type|white-awkward-gen|e4 c6 d4 d5 Bh6 Nxh6 Qd2 e6 Qf4 f6|-4.95|0|rnbqkb1r/pp4pp/2p1pp1n/3p4/3PPQ2/8/PPP2PPP/RN2KBNR|White is down 3 points of material
Caro-Kann, Classical|mainstream|e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6|0.25|0|rn1qkbnr/pp2pppp/2p3b1/8/3P4/6N1/PPP2PPP/R1BQKBNR|
Caro-Kann, Advance|mainstream|e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 c5|0.59|0|rn1qkbnr/pp3ppp/4p3/2ppPb2/3P4/5N2/PPP1BPPP/RNBQK2R|
Caro-Kann-type|black-awkward-gen|e4 c6 d4 d5 e5 c5 Nf3 cxd4 Qxd4 Nc6|0.41|0|r1bqkbnr/pp2pppp/2n5/3pP3/3Q4/5N2/PPP2PPP/RNB1KB1R|
Caro-Kann, Exchange|mainstream|e4 c6 d4 d5 exd5 cxd5 Bd3 Nc6 c3 Nf6|0.22|0|r1bqkb1r/pp2pppp/2n2n2/3p4/3P4/2PB4/PP3PPP/RNBQK1NR|
Caro-Kann, Panov|sideline|e4 c6 d4 d5 exd5 cxd5 c4 Nf6 Nc3 e6|0.25|0|rnbqkb1r/pp3ppp/4pn2/3p4/2PP4/2N5/PP3PPP/R1BQKBNR|
Black ...Kd7 in the Scandinavian|awkward|e4 d5 exd5 Kd7 d4 Nf6 c4 e6 Nc3 Bb4|5.84|1|rnbq3r/pppk1ppp/4pn2/3P4/1bPP4/2N5/PP3PPP/R1BQKBNR|Black moved its king once early and it sits on d7
Scandinavian|mainstream|e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6|0.67|0|rnb1kb1r/pp2pppp/2p2n2/q7/3P4/2N2N2/PPP2PPP/R1BQKB1R|Black brought its queen out early
Other 1.e4 defence|black-awkward-gen|e4 d5 exd5 c6 dxc6 b6 Qf3 Nf6 c7 Qd4|5.40|1|rnb1kb1r/p1P1pppp/1p3n2/8/3q4/5Q2/PPPP1PPP/RNB1KBNR|Black is down 2 points of material
Other 1.e4 defence|balanced-gen|e4 d6 Nc3 e5 d4 Nf6 f4 Bg4 Nf3 Bxf3|0.32|0|rn1qkb1r/ppp2ppp/3p1n2/4p3/3PPP2/2N2b2/PPP3PP/R1BQKB1R|
Rat Defence|unusual|e4 d6 d4 Nd7 Nf3 g6 Nc3 Bg7 Be2 e6|0.79|0|r1bqk1nr/pppn1pbp/3pp1p1/8/3PP3/2N2N2/PPP1BPPP/R1BQK2R|
Pirc Defence|mainstream|e4 d6 d4 Nf6 Nc3 g6 Nf3 Bg7 Be2 O-O|0.39|0|rnbq1rk1/ppp1ppbp/3p1np1/8/3PP3/2N2N2/PPP1BPPP/R1BQK2R|
Open game|white-awkward-gen|e4 e5 Ba6 Nxa6 Qe2 d6 a4 c5 f4 Nf6|-4.94|0|r1bqkb1r/pp3ppp/n2p1n2/2p1p3/P3PP2/8/1PPPQ1PP/RNB1K1NR|White brought its queen out early; White is down 3 points of material
Open game|black-awkward-gen|e4 e5 Bc4 Bc5 Nf3 d6 O-O Nf6 c3 Rf8|1.98|0|rnbqkr2/ppp2ppp/3p1n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQ1RK1|
Open game|white-awkward-gen|e4 e5 Bc4 Nc6 Nf3 Nf6 Ng5 d5 Be2 dxe4|-2.27|0|r1bqkb1r/ppp2ppp/2n2n2/4p1N1/4p3/8/PPPPBPPP/RNBQK2R|
Bishop's Opening|sideline|e4 e5 Bc4 Nf6 d3 c6 Nf3 d5 Bb3 Bd6|0.03|0|rnbqk2r/pp3ppp/2pb1n2/3pp3/4P3/1B1P1N2/PPP2PPP/RNBQK2R|
Open game|balanced-gen|e4 e5 Bc4 Nf6 d4 exd4 Nd2 Bb4 Nf3 Nxe4|-1.15|0|rnbqk2r/pppp1ppp/8/8/1bBpn3/5N2/PPPN1PPP/R1BQK2R|
Open game|black-awkward-gen|e4 e5 Bc4 a6 d4 d6 c3 Qe7 Be3 Nf6|0.75|0|rnb1kb1r/1pp1qppp/p2p1n2/4p3/2BPP3/2P1B3/PP3PPP/RN1QK1NR|
Open game|white-awkward-gen|e4 e5 Bd3 Nf6 a3 c6 f4 exf4 c4 d5|-2.05|0|rnbqkb1r/pp3ppp/2p2n2/3p4/2P1Pp2/P2B4/1P1P2PP/RNBQK1NR|
Open game|white-awkward-gen|e4 e5 Be2 Nf6 c3 Nxe4 a3 d5 a4 Bc5|-3.15|0|rnbqk2r/ppp2ppp/8/2bpp3/P3n3/2P5/1P1PBPPP/RNBQK1NR|
Bongcloud, king walk to d3|awkward|e4 e5 Ke2 Nc6 Kd3 d5 Kc3 Nf6 d3 Bc5+|-5.47|1|r1bqk2r/ppp2ppp/2n2n2/2bpp3/4P3/2KP4/PPP2PPP/RNBQ1BNR|White moved its king 3 times early and it sits on c3
Bongcloud|awkward|e4 e5 Ke2 Nc6 c3 Nf6 d3 d5 Nd2 Bc5|-1.72|0|r1bqk2r/ppp2ppp/2n2n2/2bpp3/4P3/2PP4/PP1NKPPP/R1BQ1BNR|White moved its king once early and it sits on e2
Bongcloud, slow d3 setup|awkward|e4 e5 Ke2 d6 d3 Nf6 Nf3 Nc6 c3 Be7|-1.08|0|r1bqk2r/ppp1bppp/2np1n2/4p3/4P3/2PP1N2/PP2KPPP/RNBQ1B1R|White moved its king once early and it sits on e2
Open game|white-awkward-gen|e4 e5 Nc3 Nc6 Bd3 f5 Nf3 Be7 b4 fxe4|-0.46|0|r1bqk1nr/ppppb1pp/2n5/4p3/1P2p3/2NB1N2/P1PP1PPP/R1BQK2R|
Open game|black-awkward-gen|e4 e5 Nc3 Nc6 Nf3 Bd6 Bc4 Nf6 a4 Ng4|1.12|0|r1bqk2r/pppp1ppp/2nb4/4p3/P1B1P1n1/2N2N2/1PPP1PPP/R1BQK2R|
Open game|balanced-gen|e4 e5 Nc3 Nc6 Nf3 h6 d4 exd4 Nxd4 Nf6|0.64|0|r1bqkb1r/pppp1pp1/2n2n1p/8/3NP3/2N5/PPP2PPP/R1BQKB1R|
Open game|white-awkward-gen|e4 e5 Nc3 Nf6 Nce2 Nxe4 g3 d5 Bg2 Nc6|-2.11|0|r1bqkb1r/ppp2ppp/2n5/3pp3/4n3/6P1/PPPPNPBP/R1BQK1NR|
Open game|balanced-gen|e4 e5 Nc3 Nf6 Nf3 Nc6 d4 exd4 Nxd4 Be7|0.67|0|r1bqk2r/ppppbppp/2n2n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R|
Vienna Game|mainstream|e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 Nf3 Be7|-0.20|0|rnbqk2r/ppp1bppp/8/3pP3/4n3/2N2N2/PPPP2PP/R1BQKB1R|
Open game|both-loose-gen|e4 e5 Nc3 a5 Nb1 d5 exd5 b6 Bc4 Nf6|0.96|0|rnbqkb1r/2p2ppp/1p3n2/p2Pp3/2B5/8/PPPP1PPP/RNBQK1NR|White moved a piece out and back again
Open game|black-awkward-gen|e4 e5 Nc3 d6 d4 exd4 Qxd4 Ne7 Be3 Ng6|2.17|0|rnbqkb1r/ppp2ppp/3p2n1/8/3QP3/2N1B3/PPP2PPP/R3KBNR|
Open game|both-loose-gen|e4 e5 Nf3 Bd6 d4 Ne7 Nxe5 a6 Na3 Bxa3|1.40|0|rnbqk2r/1pppnppp/p7/4N3/3PP3/b7/PPP2PPP/R1BQKB1R|
Open game|black-awkward-gen|e4 e5 Nf3 Bd6 d4 Qf6 Nc3 Ba3 bxa3 Nc6|6.15|1|r1b1k1nr/pppp1ppp/2n2q2/4p3/3PP3/P1N2N2/P1P2PPP/R1BQKB1R|Black brought its queen out early; Black is down 3 points of material
Open game|black-awkward-gen|e4 e5 Nf3 Bd6 d4 exd4 Bc4 c5 O-O h6|1.62|0|rnbqk1nr/pp1p1pp1/3b3p/2p5/2BpP3/5N2/PPP2PPP/RNBQ1RK1|
Open game|both-loose-gen|e4 e5 Nf3 Be7 Ng1 Nf6 d3 c6 Nf3 Qa5+|-0.14|0|rnb1k2r/pp1pbppp/2p2n2/q3p3/4P3/3P1N2/PPP2PPP/RNBQKB1R|
Black Bongcloud ...Ke7|awkward|e4 e5 Nf3 Ke7 Bc4 d6 d4 Nc6 Nc3 Nf6|3.11|0|r1bq1b1r/ppp1kppp/2np1n2/4p3/2BPP3/2N2N2/PPP2PPP/R1BQK2R|Black moved its king once early and it sits on e7
Ruy Lopez, Berlin|mainstream|e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6|0.16|0|r1bqkb1r/pppp1ppp/2nn4/1B2p3/3P4/5N2/PPP2PPP/RNBQ1RK1|
Ruy Lopez, Morphy|mainstream|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7|0.40|0|r1bqk2r/1pppbppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQ1RK1|
Open game|white-awkward-gen|e4 e5 Nf3 Nc6 Bb5 a6 Bd3 f5 c4 Nf6|-1.39|0|r1bqkb1r/1ppp2pp/p1n2n2/4pp2/2P1P3/3B1N2/PP1P1PPP/RNBQK2R|
Open game|white-awkward-gen|e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 O-O Nxe4|-0.39|0|r1bqk2r/pppp1ppp/2n5/2b1p3/2B1n3/2P2N2/PP1P1PPP/RNBQ1RK1|
Italian Game|mainstream|e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6|0.22|0|r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQK2R|
Open game|balanced-gen|e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5|-0.01|0|r1bqkb1r/ppp2ppp/5n2/n2Pp1N1/2B5/8/PPPP1PPP/RNBQK2R|
Open game|balanced-gen|e4 e5 Nf3 Nc6 Bc4 d6 Nc3 Be7 d4 Bg4|0.69|0|r2qk1nr/ppp1bppp/2np4/4p3/2BPP1b1/2N2N2/PPP2PPP/R1BQK2R|
Four Knights|mainstream|e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O|0.15|0|r1bq1rk1/pppp1ppp/2n2n2/1B2p3/1b2P3/2N2N2/PPPP1PPP/R1BQ1RK1|
Open game|white-awkward-gen|e4 e5 Nf3 Nc6 Nxe5 Nxe5 Be2 Nc6 Nc3 Nd4|-3.23|0|r1bqkbnr/pppp1ppp/8/8/3nP3/2N5/PPPPBPPP/R1BQK2R|White is down 2 points of material
Ponziani|sideline|e4 e5 Nf3 Nc6 c3 Nf6 d4 Nxe4 d5 Nb8|0.25|0|rnbqkb1r/pppp1ppp/8/3Pp3/4n3/2P2N2/PP3PPP/RNBQKB1R|Black moved a piece out and back again
Open game|white-awkward-gen|e4 e5 Nf3 Nc6 c4 Bc5 a3 d6 Qe2 Nge7|-1.20|0|r1bqk2r/ppp1nppp/2np4/2b1p3/2P1P3/P4N2/1P1PQPPP/RNB1KB1R|
Scotch Gambit|sideline|e4 e5 Nf3 Nc6 d4 exd4 Bc4 Bc5 c3 Nf6|0.00|0|r1bqk2r/pppp1ppp/2n2n2/2b5/2BpP3/2P2N2/PP3PPP/RNBQK2R|
Scotch Game|mainstream|e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6 bxc6|0.12|0|r1bqkb1r/p1pp1ppp/2p2n2/8/4P3/8/PPP2PPP/RNBQKB1R|
Open game|white-awkward-gen|e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 h3 Nxe4|-1.09|0|r1bqkb1r/pppp1ppp/2n5/8/3Nn3/7P/PPP2PP1/RNBQKB1R|
Open game (Black king walks)|white-awkward-gen|e4 e5 Nf3 Nf6 Nxe5 d6 Bb5+ c6 Nxf7 Kxf7|-2.37|0|rnbq1b1r/pp3kpp/2pp1n2/1B6/4P3/8/PPPP1PPP/RNBQK2R|Black moved its king once early and it sits on f7
Petroff Defence|mainstream|e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5|0.36|0|rnbqkb1r/ppp2ppp/8/3p4/3Pn3/5N2/PPP2PPP/RNBQKB1R|
Open game|white-awkward-gen|e4 e5 Nf3 Nf6 c3 Nxe4 d3 Nc5 Nxe5 Qe7|-0.24|0|rnb1kb1r/ppppqppp/8/2n1N3/8/2PP4/PP3PPP/RNBQKB1R|
Open game|white-awkward-gen|e4 e5 Nf3 Nf6 c3 Nxe4 d4 exd4 b3 d5|-2.13|0|rnbqkb1r/ppp2ppp/8/3p4/3pn3/1PP2N2/P4PPP/RNBQKB1R|White is down 2 points of material
Petroff, Steinitz-like sideline|sideline|e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 d5 Nxe5 Nd7|0.26|0|r1bqkb1r/pppn1ppp/8/3pN3/3Pn3/3B4/PPP2PPP/RNBQK2R|
Open game|black-awkward-gen|e4 e5 Nf3 Qe7 Bc4 Qg5 Nxg5 d5 exd5 Bc5|7.55|1|rnb1k1nr/ppp2ppp/8/2bPp1N1/2B5/8/PPPP1PPP/RNBQK2R|Black brought its queen out early; Black is down 10 points of material
Open game|both-loose-gen|e4 e5 Nf3 Qe7 Bc4 d6 O-O Nd7 Bxf7+ Qxf7|-3.37|0|r1b1kbnr/pppn1qpp/3p4/4p3/4P3/5N2/PPPP1PPP/RNBQ1RK1|Black brought its queen out early; White is down 2 points of material
Open game|both-loose-gen|e4 e5 Nf3 Qe7 Be2 Nc6 Bc4 Nf6 O-O Na5|1.12|0|r1b1kb1r/ppppqppp/5n2/n3p3/2B1P3/5N2/PPPP1PPP/RNBQ1RK1|Black brought its queen out early
Open game|black-awkward-gen|e4 e5 Nf3 Qe7 Nc3 Nc6 d4 h6 dxe5 g6|3.32|0|r1b1kbnr/ppppqp2/2n3pp/4P3/4P3/2N2N2/PPP2PPP/R1BQKB1R|Black brought its queen out early
Open game|black-awkward-gen|e4 e5 Nf3 Qe7 d4 exd4 Bd3 c6 O-O Nh6|2.52|0|rnb1kb1r/pp1pqppp/2p4n/8/3pP3/3B1N2/PPP2PPP/RNBQ1RK1|Black brought its queen out early
Open game|black-awkward-gen|e4 e5 Nf3 Qe7 d4 exd4 Be2 Qe5 Nxe5 Ne7|7.21|1|rnb1kb1r/ppppnppp/8/4N3/3pP3/8/PPP1BPPP/RNBQK2R|Black brought its queen out early; Black is down 8 points of material
Black early queen raid ...Qh4|awkward|e4 e5 Nf3 Qh4 Nxh4 Nf6 Nc3 Bc5 d3 d6|6.92|1|rnb1k2r/ppp2ppp/3p1n2/2b1p3/4P2N/2NP4/PPP2PPP/R1BQKB1R|Black brought its queen out early; Black is down 9 points of material
Open game|balanced-gen|e4 e5 Nf3 d5 exd5 e4 Qe2 Nf6 Nc3 Be7|0.93|0|rnbqk2r/ppp1bppp/5n2/3P4/4p3/2N2N2/PPPPQPPP/R1B1KB1R|
Open game|black-awkward-gen|e4 e5 Nf3 d6 Be2 a5 h3 g6 d4 f6|1.94|0|rnbqkbnr/1pp4p/3p1pp1/p3p3/3PP3/5N1P/PPP1BPP1/RNBQK2R|
Open game|balanced-gen|e4 e5 Nf3 d6 d4 exd4 Bc4 Be7 Nxd4 c6|0.36|0|rnbqk1nr/pp2bppp/2pp4/8/2BNP3/8/PPP2PPP/RNBQK2R|
Open game|white-awkward-gen|e4 e5 Nh3 Nf6 Be2 Nxe4 f3 Nf6 b3 Bc5|-2.62|0|rnbqk2r/pppp1ppp/5n2/2b1p3/8/1P3P1N/P1PPB1PP/RNBQK2R|
Early queen to e2|awkward|e4 e5 Qe2 Nc6 c3 Nf6 d3 d5 Nd2 Bc5|-0.82|0|r1bqk2r/ppp2ppp/2n2n2/2bpp3/4P3/2PP4/PP1NQPPP/R1B1KBNR|White brought its queen out early
Open game|both-loose-gen|e4 e5 Qe2 f5 g3 Be7 exf5 Nc6 Nf3 Nd4|1.72|0|r1bqk1nr/ppppb1pp/8/4pP2/3n4/5NP1/PPPPQP1P/RNB1KB1R|White brought its queen out early
Wayward Queen Attack mishandled|awkward|e4 e5 Qh5 Nc6 Bc4 g6 Qf3 Nf6 Ne2 Bg7|-0.34|0|r1bqk2r/pppp1pbp/2n2np1/4p3/2B1P3/5Q2/PPPPNPPP/RNB1K2R|White brought its queen out early
Open game|white-awkward-gen|e4 e5 c4 Nc6 Nf3 Bc5 a3 a5 d4 exd4|-1.85|0|r1bqk1nr/1ppp1ppp/2n5/p1b5/2PpP3/P4N2/1P3PPP/RNBQKB1R|
Open game|black-awkward-gen|e4 e5 d4 d6 Nf3 Qe7 Be3 exd4 Qxd4 c6|1.91|0|rnb1kbnr/pp2qppp/2pp4/8/3QP3/4BN2/PPP2PPP/RN2KB1R|Black brought its queen out early
Open game|black-awkward-gen|e4 e5 d4 exd4 Nf3 Bb4+ c3 Ba5 Bc4 Na6|2.90|0|r1bqk1nr/pppp1ppp/n7/b7/2BpP3/2P2N2/PP3PPP/RNBQK2R|
Centre Game|sideline|e4 e5 d4 exd4 Qxd4 Nc6 Qe3 Nf6 Nc3 Bb4|-0.36|0|r1bqk2r/pppp1ppp/2n2n2/8/1b2P3/2N1Q3/PPP2PPP/R1B1KBNR|White brought its queen out early
Open game|white-awkward-gen|e4 e5 d4 exd4 Qxd4 Nf6 e5 Nc6 Qf4 Qe7|-0.48|0|r1b1kb1r/ppppqppp/2n2n2/4P3/5Q2/8/PPP2PPP/RNB1KBNR|White brought its queen out early
Open game|white-awkward-gen|e4 e5 f3 Nf6 d4 exd4 Ne2 c5 h3 d5|-2.24|0|rnbqkb1r/pp3ppp/5n2/2pp4/3pP3/5P1P/PPP1N1P1/RNBQKB1R|
King's Gambit Declined|sideline|e4 e5 f4 Bc5 Nf3 d6 c3 Nf6 d4 exd4|0.15|0|rnbqk2r/ppp2ppp/3p1n2/2b5/3pPP2/2P2N2/PP4PP/RNBQKB1R|
King's Gambit|mainstream|e4 e5 f4 exf4 Nf3 g5 h4 g4 Ne5 Nf6|-0.85|0|rnbqkb1r/pppp1p1p/5n2/4N3/4PppP/8/PPPP2P1/RNBQKB1R|
Open game|white-awkward-gen|e4 e5 f4 exf4 Qf3 Nc6 Be2 Qh4+ Qf2 Qxf2+|-1.86|0|r1b1kbnr/pppp1ppp/2n5/8/4Pp2/8/PPPPBqPP/RNB1K1NR|White brought its queen out early
h4 and Rh3|awkward|e4 e5 h4 d5 Rh3 Nf6 d3 Nc6 Nd2 Bc5|-2.31|0|r1bqk2r/ppp2ppp/2n2n2/2bpp3/4P2P/3P3R/PPPN1PP1/R1BQKBN1|
French-type|white-awkward-gen|e4 e6 Ba6 Nxa6 Qe2 d5 Qxa6 bxa6 Nc3 Ne7|-7.25|1|r1bqkb1r/p1p1nppp/p3p3/3p4/4P3/2N5/PPPP1PPP/R1B1K1NR|White brought its queen out early; White is down 9 points of material
Bongcloud vs French|awkward|e4 e6 Ke2 d5 d3 Nf6 Nd2 c5 Ngf3 Nc6|-0.90|0|r1bqkb1r/pp3ppp/2n1pn2/2pp4/4P3/3P1N2/PPPNKPPP/R1BQ1B1R|White moved its king once early and it sits on e2
French-type|white-awkward-gen|e4 e6 Nc3 c5 Nf3 Nf6 a4 d6 a5 a6|0.30|0|rnbqkb1r/1p3ppp/p2ppn2/P1p5/4P3/2N2N2/1PPP1PPP/R1BQKB1R|
French-type|black-awkward-gen|e4 e6 Nc3 d5 d4 dxe4 Nxe4 Nd7 Nf3 Nb8|1.67|0|rnbqkbnr/ppp2ppp/4p3/8/3PN3/5N2/PPP2PPP/R1BQKB1R|Black moved a piece out and back again
French-type (Black king walks)|black-awkward-gen|e4 e6 Nf3 d5 e5 Bd6 exd6 Qh4 Bb5+ Kf8|8.43|1|rnb2knr/ppp2ppp/3Pp3/1B1p4/7q/5N2/PPPP1PPP/RNBQK2R|Black moved its king once early and it sits on f8; Black is down 3 points of material
French-type|black-awkward-gen|e4 e6 Nf3 d6 d4 Nf6 Nc3 Be7 Bd3 Nc6|0.74|0|r1bqk2r/ppp1bppp/2nppn2/8/3PP3/2NB1N2/PPP2PPP/R1BQK2R|
French-type|white-awkward-gen|e4 e6 Nh3 c5 g3 d5 Bg2 Nc6 Rf1 c4|-1.38|0|r1bqkbnr/pp3ppp/2n1p3/3p4/2p1P3/6PN/PPPP1PBP/RNBQKR2|
French-type|white-awkward-gen|e4 e6 a3 c5 Nf3 Nc6 d4 cxd4 g3 Nf6|-0.76|0|r1bqkb1r/pp1p1ppp/2n1pn2/8/3pP3/P4NP1/1PP2P1P/RNBQKB1R|
French-type|white-awkward-gen|e4 e6 a3 d5 e5 c5 Nf3 Ne7 Ng5 Nbc6|-1.64|0|r1bqkb1r/pp2nppp/2n1p3/2ppP1N1/8/P7/1PPP1PPP/RNBQKB1R|
French-type|white-awkward-gen|e4 e6 a3 d5 exd5 exd5 Nf3 Nf6 c3 Bd6|-0.39|0|rnbqk2r/ppp2ppp/3b1n2/3p4/8/P1P2N2/1P1P1PPP/RNBQKB1R|
Black king to e7 after ...e6|awkward|e4 e6 d4 Ke7 Nf3 d6 Bd3 Nf6 O-O Nc6|2.46|0|r1bq1b1r/ppp1kppp/2nppn2/8/3PP3/3B1N2/PPP2PPP/RNBQ1RK1|Black moved its king once early and it sits on e7
French-type|black-awkward-gen|e4 e6 d4 Nf6 e5 Ng8 Bd3 c5 dxc5 a5|1.78|0|rnbqkbnr/1p1p1ppp/4p3/p1P1P3/8/3B4/PPP2PPP/RNBQK1NR|Black moved a piece out and back again
French-type|white-awkward-gen|e4 e6 d4 a6 c3 c5 Qg4 Nf6 Qxe6+ dxe6|-6.93|1|rnbqkb1r/1p3ppp/p3pn2/2p5/3PP3/2P5/PP3PPP/RNB1KBNR|White is down 8 points of material
French-type|balanced-gen|e4 e6 d4 c5 Nf3 cxd4 Nxd4 Nf6 Nc3 Nc6|0.48|0|r1bqkb1r/pp1p1ppp/2n1pn2/8/3NP3/2N5/PPP2PPP/R1BQKB1R|
French, Winawer|mainstream|e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+|0.65|0|rnbqk1nr/pp3ppp/4p3/2ppP3/3P4/P1b5/1PP2PPP/R1BQKBNR|
French Defence, Classical|mainstream|e4 e6 d4 d5 Nc3 Nf6 Bg5 Be7 e5 Nfd7|0.62|0|rnbqk2r/pppnbppp/4p3/3pP1B1/3P4/2N5/PPP2PPP/R2QKBNR|
French-type|balanced-gen|e4 e6 d4 d5 Nc3 Nf6 e5 Nfd7 Nf3 h6|0.47|0|rnbqkb1r/pppn1pp1/4p2p/3pP3/3P4/2N2N2/PPP2PPP/R1BQKB1R|
French-type|white-awkward-gen|e4 e6 d4 d5 Nc3 a6 Nf3 dxe4 Nd2 f5|-0.94|0|rnbqkbnr/1pp3pp/p3p3/5p2/3Pp3/2N5/PPPN1PPP/R1BQKB1R|
French-type|white-awkward-gen|e4 e6 d4 d5 Nc3 dxe4 f3 Bb4 fxe4 e5|0.28|0|rnbqk1nr/ppp2ppp/8/4p3/1b1PP3/2N5/PPP3PP/R1BQKBNR|
French, Tarrasch|mainstream|e4 e6 d4 d5 Nd2 c5 exd5 exd5 Ngf3 Nc6|0.28|0|r1bqkbnr/pp3ppp/2n5/2pp4/3P4/5N2/PPPN1PPP/R1BQKB1R|
French-type|balanced-gen|e4 e6 d4 d5 e5 Bd7 Be2 a6 c4 Bb4+|0.14|0|rn1qk1nr/1ppb1ppp/p3p3/3pP3/1bPP4/8/PP2BPPP/RNBQK1NR|
French-type|balanced-gen|e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Nh6|0.71|0|r1bqkb1r/pp3ppp/2n1p2n/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R|
French, Advance|mainstream|e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6|0.32|0|r1b1kbnr/pp3ppp/1qn1p3/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R|
French, Exchange|sideline|e4 e6 d4 d5 exd5 exd5 Nf3 Nf6 Bd3 Bd6|0.18|0|rnbqk2r/ppp2ppp/3b1n2/3p4/3P4/3B1N2/PPP2PPP/RNBQK2R|
French-type|black-awkward-gen|e4 e6 g3 c5 Nf3 Nc6 d4 Qe7 Bg5 Qxg5|5.05|1|r1b1kbnr/pp1p1ppp/2n1p3/2p3q1/3PP3/5NP1/PPP2P1P/RN1QKB1R|
French-type|balanced-gen|e4 e6 h3 c5 Nf3 Nc6 Nc3 Be7 Bc4 a6|0.03|0|r1bqk1nr/1p1pbppp/p1n1p3/2p5/2B1P3/2N2N1P/PPPP1PP1/R1BQK2R|
Black ...f5 and king to f7|awkward|e4 f5 exf5 Kf7 d4 d5 Nf3 Nf6 Bd3 e6|3.65|0|rnbq1b1r/ppp2kpp/4pn2/3p1P2/3P4/3B1N2/PPP2PPP/RNBQK2R|Black moved its king once early and it sits on f7
Black ...f6 and king to f7|awkward|e4 f6 d4 Kf7 Nc3 e6 Nf3 d5 Bd3 Nc6|2.07|0|r1bq1bnr/ppp2kpp/2n1pp2/3p4/3PP3/2NB1N2/PPP2PPP/R1BQK2R|Black moved its king once early and it sits on f7
Other 1.e4 defence|black-awkward-gen|e4 f6 d4 c6 Nc3 e6 d5 Bb4 d6 Bxc3+|1.31|0|rnbqk1nr/pp1p2pp/2pPpp2/8/4P3/2b5/PPP2PPP/R1BQKBNR|
Black ...f6 and ...g5|awkward|e4 f6 d4 g5 g4 d6 Nc3 e6 Nf3 Nc6|2.17|0|r1bqkbnr/ppp4p/2nppp2/6p1/3PP1P1/2N2N2/PPP2P1P/R1BQKB1R|
Black ...g5 and ...Bg7 loosened|awkward|e4 g5 d4 Bg7 h4 gxh4 Nc3 d6 Nf3 Bg4|1.56|0|rn1qk1nr/ppp1ppbp/3p4/8/3PP1bp/2N2N2/PPP2PP1/R1BQKB1R|
Modern Defence|unusual|e4 g6 d4 Bg7 Nc3 d6 Nf3 a6 a4 Nf6|0.60|0|rnbqk2r/1pp1ppbp/p2p1np1/8/P2PP3/2N2N2/1PP2PPP/R1BQKB1R|
Hippopotamus-ish|unusual|e4 g6 d4 Bg7 Nc3 d6 f4 a6 Nf3 b5|0.67|0|rnbqk1nr/2p1ppbp/p2p2p1/1p6/3PPP2/2N2N2/PPP3PP/R1BQKB1R|
Other 1.e4 defence|black-awkward-gen|e4 g6 d4 d6 h3 Nf6 Nc3 Nc6 Be3 Bg7|0.77|0|r1bqk2r/ppp1ppbp/2np1np1/8/3PP3/2N1B2P/PPP2PP1/R2QKBNR|
Black ...h5 and ...a5|awkward|e4 h5 d4 a5 Nf3 e6 Bd3 d6 O-O Nd7|1.74|0|r1bqkbnr/1ppn1pp1/3pp3/p6p/3PP3/3B1N2/PPP2PPP/RNBQ1RK1|
Black pawn parade ...h6 ...a6 ...b6|awkward|e4 h6 d4 a6 Nf3 b6 Bd3 Bb7 O-O e6|1.25|0|rn1qkbnr/1bpp1pp1/pp2p2p/8/3PP3/3B1N2/PPP2PPP/RNBQ1RK1|
f3 and g4 loosening|awkward|f3 d5 g4 e5 h3 Nc6 e3 Bd6 d3 Nf6|-2.03|0|r1bqk2r/ppp2ppp/2nb1n2/3pp3/6P1/3PPP1P/PPP5/RNBQKBNR|
Barnes Opening f3, king to f2|awkward|f3 e5 Kf2 d5 d3 Nc6 e3 Nf6 Ne2 Bc5|-1.81|0|r1bqk2r/ppp2ppp/2n2n2/2bpp3/8/3PPP2/PPP1NKPP/RNBQ1B1R|White moved its king once early and it sits on f2
Irregular opening|white-awkward-gen|f4 Nf6 c4 e6 f5 exf5 Nc3 c6 d4 d5|-2.20|0|rnbqkb1r/pp3ppp/2p2n2/3p1p2/2PP4/2N5/PP2P1PP/R1BQKBNR|
Irregular opening (White king walks)|both-loose-gen|f4 b5 c3 Bb7 d3 Nh6 Kf2 e6 Nf3 c5|-0.79|0|rn1qkb1r/pb1p1ppp/4p2n/1pp5/5P2/2PP1N2/PP2PKPP/RNBQ1B1R|White moved its king once early and it sits on f2
Bird's Opening|sideline|f4 d5 Nf3 Nf6 e3 g6 Be2 Bg7 O-O O-O|-0.31|0|rnbq1rk1/ppp1ppbp/5np1/3p4/5P2/4PN2/PPPPB1PP/RNBQ1RK1|
Irregular opening|balanced-gen|g3 c5 Nf3 g6 Bg2 Nf6 d4 Bg7 dxc5 Qa5+|0.15|0|rnb1k2r/pp1pppbp/5np1/q1P5/8/5NP1/PPP1PPBP/RNBQK2R|
Irregular opening|white-awkward-gen|g3 c5 h3 d5 d3 g6 c3 Nc6 Bf4 h6|-1.09|0|r1bqkbnr/pp2pp2/2n3pp/2pp4/5B2/2PP2PP/PP2PP2/RN1QKBNR|
Irregular opening|both-loose-gen|g3 d5 d4 c5 Bf4 cxd4 Qxd4 a6 Qb6 d4|1.66|0|rnbqkbnr/1p2pppp/pQ6/8/3p1B2/6P1/PPP1PP1P/RN2KBNR|
Irregular opening|balanced-gen|g3 d5 d4 c5 Bg2 Nf6 Nf3 cxd4 O-O h6|-0.07|0|rnbqkb1r/pp2ppp1/5n1p/3p4/3p4/5NP1/PPP1PPBP/RNBQ1RK1|
Irregular opening (White king walks)|both-loose-gen|g3 d5 g4 e6 Nf3 c5 Bg2 a5 Kf1 Qf6|-0.26|0|rnb1kbnr/1p3ppp/4pq2/p1pp4/6P1/5N2/PPPPPPBP/RNBQ1K1R|White moved its king once early and it sits on f1
Irregular opening|balanced-gen|g3 e5 d4 exd4 Nf3 c5 e3 Qa5+ c3 dxc3|-0.01|0|rnb1kbnr/pp1p1ppp/8/q1p5/8/2p1PNP1/PP3P1P/RNBQKB1R|
Irregular opening|black-awkward-gen|g3 g6 Bg2 Bg7 c4 c6 e4 Bc3 bxc3 Qb6|6.38|1|rnb1k1nr/pp1ppp1p/1qp3p1/8/2P1P3/2P3P1/P2P1PBP/RNBQK1NR|Black is down 3 points of material
Irregular opening|both-loose-gen|g3 g6 c4 c6 a4 d5 Nf3 a5 d4 Bg7|0.15|0|rnbqk1nr/1p2ppbp/2p3p1/p2p4/P1PP4/5NP1/1P2PP1P/RNBQKB1R|
Grob, cautious setup|unusual|g4 d5 Bg2 c6 h3 e5 d3 Bd6 Nd2 Ne7|-0.99|0|rnbqk2r/pp2nppp/2pb4/3pp3/6P1/3P3P/PPPNPPB1/R1BQK1NR|
Pawn parade h3 and g3|awkward|h3 d5 g3 e5 Bg2 Nf6 d3 Nc6 Nd2 Bc5|-0.50|0|r1bqk2r/ppp2ppp/2n2n2/2bpp3/8/3P2PP/PPPNPPB1/R1BQK1NR|
h3 and a3 tempo losses|awkward|h3 e5 a3 d5 e3 Nf6 d3 Nc6 Nd2 Bd6|-0.78|0|r1bqk2r/ppp2ppp/2nb1n2/3pp3/8/P2PP2P/1PPN1PP1/R1BQKBNR|
Irregular opening|both-loose-gen|h3 g5 c4 c5 Nf3 b6 Nxg5 Bh6 d3 e6|1.41|0|rnbqk1nr/p2p1p1p/1p2p2b/2p3N1/2P5/3P3P/PP2PPP1/RNBQKB1R|
Irregular opening|white-awkward-gen|h4 e5 e4 Nf6 Nc3 d5 Qe2 Nc6 Nxd5 Nxd5|-1.54|0|r1bqkb1r/ppp2ppp/2n5/3np3/4P2P/8/PPPPQPP1/R1B1KBNR|
Irregular opening|both-loose-gen|h4 h5 c4 c5 Qc2 g6 Nf3 d6 g3 Bg4|-0.09|0|rn1qkbnr/pp2pp2/3p2p1/2p4p/2P3bP/5NP1/PPQPPP2/RNB1KB1R|White brought its queen out early
Both sides rim knights|both-loose-gen|Na3 Na6|0.39|0|r1bqkbnr/pppppppp/n7/8/8/N7/PPPPPPPP/R1BQKBNR|
White knight to a3 and c4|awkward|Na3 d5|-0.29|0|rnbqkbnr/ppp1pppp/8/3p4/8/N7/PPPPPPPP/R1BQKBNR|
Irregular opening|black-awkward-gen|Nc3 Nf6|0.12|0|rnbqkb1r/pppppppp/5n2/8/8/2N5/PPPPPPPP/R1BQKBNR|
Irregular opening|both-loose-gen|Nc3 c6|0.31|0|rnbqkbnr/pp1ppppp/2p5/8/8/2N5/PPPPPPPP/R1BQKBNR|
Knight out and back Nb1-c3-b1|awkward|Nc3 e5|0.36|0|rnbqkbnr/pppp1ppp/8/4p3/8/2N5/PPPPPPPP/R1BQKBNR|
Reti/king's-knight opening|black-awkward-gen|Nf3 c6|0.32|0|rnbqkbnr/pp1ppppp/2p5/8/8/5N2/PPPPPPPP/RNBQKB1R|
Irregular opening|white-awkward-gen|Nh3 Nf6|-0.57|0|rnbqkb1r/pppppppp/5n2/8/8/7N/PPPPPPPP/RNBQKB1R|
Irregular opening|both-loose-gen|Nh3 h6|-0.16|0|rnbqkbnr/ppppppp1/7p/8/8/7N/PPPPPPPP/RNBQKB1R|
Nimzo-Larsen, ...d5 ...c5|sideline|b3 d5|0.14|0|rnbqkbnr/ppp1pppp/8/3p4/8/1P6/P1PPPPPP/RNBQKBNR|
Irregular opening|both-loose-gen|b3 e6|0.00|0|rnbqkbnr/pppp1ppp/4p3/8/8/1P6/P1PPPPPP/RNBQKBNR|
Irregular opening|white-awkward-gen|c3 Nf6|0.07|0|rnbqkb1r/pppppppp/5n2/8/8/2P5/PP1PPPPP/RNBQKBNR|
English-type|black-awkward-gen|c4 d5|0.67|0|rnbqkbnr/ppp1pppp/8/3p4/2P5/8/PP1PPPPP/RNBQKBNR|
Old Benoni|unusual|d4 c5|0.63|0|rnbqkbnr/pp1ppppp/8/2p5/3P4/8/PPP1PPPP/RNBQKBNR|
Queen's pawn game|both-loose-gen|d4 g5|2.28|0|rnbqkbnr/pppppp1p/8/6p1/3P4/8/PPP1PPPP/RNBQKBNR|
Queen's pawn game|black-awkward-gen|d4 g6|0.68|0|rnbqkbnr/pppppp1p/6p1/8/3P4/8/PPP1PPPP/RNBQKBNR|
Irregular opening|white-awkward-gen|f3 Nc6|-0.37|0|r1bqkbnr/pppppppp/2n5/8/8/5P2/PPPPP1PP/RNBQKBNR|
Both sides loosen: f3 and ...f6|both-loose-gen|f3 f6|0.30|0|rnbqkbnr/ppppp1pp/5p2/8/8/5P2/PPPPP1PP/RNBQKBNR|
Bird's, From Gambit|unusual|f4 e5|0.40|0|rnbqkbnr/pppp1ppp/8/4p3/5P2/8/PPPPP1PP/RNBQKBNR|
Irregular opening|white-awkward-gen|g3 Nf6|0.04|0|rnbqkb1r/pppppppp/5n2/8/8/6P1/PPPPPP1P/RNBQKBNR|
Irregular opening|both-loose-gen|g3 h5|0.40|0|rnbqkbnr/ppppppp1/8/7p/8/6P1/PPPPPP1P/RNBQKBNR|
White pawn parade h4 g4|awkward|h4 d5|-0.40|0|rnbqkbnr/ppp1pppp/8/3p4/7P/8/PPPPPPP1/RNBQKBNR|
Both sides rim knights|both-loose-gen|Na3 Na6 Nc4 Nc5|0.72|0|r1bqkbnr/pppppppp/8/2n5/2N5/8/PPPPPPPP/R1BQKBNR|
White knight to a3 and c4|awkward|Na3 d5 Nc4 dxc4|-4.06|0|rnbqkbnr/ppp1pppp/8/8/2p5/8/PPPPPPPP/R1BQKBNR|White is down 3 points of material
Irregular opening|white-awkward-gen|Na3 e5 e4 Nc6|-0.75|0|r1bqkbnr/pppp1ppp/2n5/4p3/4P3/N7/PPPP1PPP/R1BQKBNR|
Irregular opening|both-loose-gen|Nc3 c6 d3 a5|0.55|0|rnbqkbnr/1p1ppppp/2p5/p7/8/2NP4/PPP1PPPP/R1BQKBNR|
Knight out and back Nb1-c3-b1|awkward|Nc3 e5 Nb1 d5|-0.96|0|rnbqkbnr/ppp2ppp/8/3pp3/8/8/PPPPPPPP/RNBQKBNR|White moved a piece out and back again
Irregular opening|white-awkward-gen|Nc3 e5 Nf3 Nc6|0.16|0|r1bqkbnr/pppp1ppp/2n5/4p3/8/2N2N2/PPPPPPPP/R1BQKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 Nf6 Nd4 e5|-1.11|0|rnbqkb1r/pppp1ppp/5n2/4p3/3N4/8/PPPPPPPP/RNBQKB1R|
Reti/king's-knight opening (Black king walks)|white-awkward-gen|Nf3 Nf6 Ng5 e5|-0.63|0|rnbqkb1r/pppp1ppp/5n2/4p1N1/8/8/PPPPPPPP/RNBQKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 Nf6 c3 c5|0.11|0|rnbqkb1r/pp1ppppp/5n2/2p5/8/2P2N2/PP1PPPPP/RNBQKB1R|
Reti/king's-knight opening|balanced-gen|Nf3 Nf6 c4 c6|0.26|0|rnbqkb1r/pp1ppppp/2p2n2/8/2P5/5N2/PP1PPPPP/RNBQKB1R|
Reti/king's-knight opening|balanced-gen|Nf3 Nf6 c4 g6|0.48|0|rnbqkb1r/pppppp1p/5np1/8/2P5/5N2/PP1PPPPP/RNBQKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 Nf6 d3 d5|-0.19|0|rnbqkb1r/ppp1pppp/5n2/3p4/8/3P1N2/PPP1PPPP/RNBQKB1R|
Reti/king's-knight opening|black-awkward-gen|Nf3 Nf6 d4 Nd5|1.49|0|rnbqkb1r/pppppppp/8/3n4/3P4/5N2/PPP1PPPP/RNBQKB1R|
Reti/king's-knight opening|black-awkward-gen|Nf3 Nf6 d4 a6|0.40|0|rnbqkb1r/1ppppppp/p4n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R|
Reti/king's-knight opening|both-loose-gen|Nf3 Nf6 d4 h6|0.37|0|rnbqkb1r/ppppppp1/5n1p/8/3P4/5N2/PPP1PPPP/RNBQKB1R|
Reti/king's-knight opening|black-awkward-gen|Nf3 c6 d4 Nf6|0.24|0|rnbqkb1r/pp1ppppp/2p2n2/8/3P4/5N2/PPP1PPPP/RNBQKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 d5 Ne5 f6|-0.74|0|rnbqkbnr/ppp1p1pp/5p2/3pN3/8/8/PPPPPPPP/RNBQKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 d5 Nh4 e5|-1.17|0|rnbqkbnr/ppp2ppp/8/3pp3/7N/8/PPPPPPPP/RNBQKB1R|
Reti/king's-knight opening|black-awkward-gen|Nf3 d5 c3 c5|0.15|0|rnbqkbnr/pp2pppp/8/2pp4/8/2P2N2/PP1PPPPP/RNBQKB1R|
Reti, Slav setup|sideline|Nf3 d5 c4 c6|0.30|0|rnbqkbnr/pp2pppp/2p5/3p4/2P5/5N2/PP1PPPPP/RNBQKB1R|
Reti/king's-knight opening|black-awkward-gen|Nf3 d5 d4 Bh3|5.33|1|rn1qkbnr/ppp1pppp/8/3p4/3P4/5N1b/PPP1PPPP/RNBQKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 d5 e3 Bf5|0.43|0|rn1qkbnr/ppp1pppp/8/3p1b2/8/4PN2/PPPP1PPP/RNBQKB1R|
Reti/king's-knight opening|black-awkward-gen|Nf3 d5 e3 e6|0.09|0|rnbqkbnr/ppp2ppp/4p3/3p4/8/4PN2/PPPP1PPP/RNBQKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 d5 e4 dxe4|-1.13|0|rnbqkbnr/ppp1pppp/8/8/4p3/5N2/PPPP1PPP/RNBQKB1R|
Reti/king's-knight opening|balanced-gen|Nf3 d5 g3 c6|0.17|0|rnbqkbnr/pp2pppp/2p5/3p4/8/5NP1/PPPPPP1P/RNBQKB1R|
Reti/king's-knight opening|black-awkward-gen|Nf3 d5 g3 g6|0.23|0|rnbqkbnr/ppp1pp1p/6p1/3p4/8/5NP1/PPPPPP1P/RNBQKB1R|
Reti/king's-knight opening|both-loose-gen|Nf3 e6 e3 Nf6|0.06|0|rnbqkb1r/pppp1ppp/4pn2/8/8/4PN2/PPPP1PPP/RNBQKB1R|
Reti/king's-knight opening|balanced-gen|Nf3 e6 g3 d5|0.17|0|rnbqkbnr/ppp2ppp/4p3/3p4/8/5NP1/PPPPPP1P/RNBQKB1R|
Irregular opening|white-awkward-gen|Nh3 Nc6 g3 e5|-0.75|0|r1bqkbnr/pppp1ppp/2n5/4p3/8/6PN/PPPPPP1P/RNBQKB1R|
Irregular opening|white-awkward-gen|Nh3 Nf6 f4 b6|-0.43|0|rnbqkb1r/p1pppppp/1p3n2/8/5P2/7N/PPPPP1PP/RNBQKB1R|
Irregular opening|both-loose-gen|Nh3 d5 e3 Nc6|-0.99|0|r1bqkbnr/ppp1pppp/2n5/3p4/8/4P2N/PPPP1PPP/RNBQKB1R|
Irregular opening|both-loose-gen|Nh3 h6 g3 e5|-0.24|0|rnbqkbnr/pppp1pp1/7p/4p3/8/6PN/PPPPPP1P/RNBQKB1R|
White rook lift Ra3|awkward|a4 d5 Ra3 e5|-1.38|0|rnbqkbnr/ppp2ppp/8/3pp3/P7/R7/1PPPPPPP/1NBQKBNR|
Nimzo-Larsen, ...d5 ...c5|sideline|b3 d5 Bb2 c5|0.13|0|rnbqkbnr/pp2pppp/8/2pp4/8/1P6/PBPPPPPP/RN1QKBNR|
Irregular opening|both-loose-gen|b3 e6 Nh3 e5|-0.60|0|rnbqkbnr/pppp1ppp/8/4p3/8/1P5N/P1PPPPPP/RNBQKB1R|
Irregular opening|white-awkward-gen|c3 Nf6 b3 e5|-0.76|0|rnbqkb1r/pppp1ppp/5n2/4p3/8/1PP5/P2PPPPP/RNBQKBNR|
Irregular opening|white-awkward-gen|c3 e5 d4 e4|0.12|0|rnbqkbnr/pppp1ppp/8/8/3Pp3/2P5/PP2PPPP/RNBQKBNR|
Irregular opening|both-loose-gen|c3 e5 e4 d5|-0.30|0|rnbqkbnr/ppp2ppp/8/3pp3/4P3/2P5/PP1P1PPP/RNBQKBNR|
English, Mikenas|sideline|c4 Nf6 Nc3 e6|0.40|0|rnbqkb1r/pppp1ppp/4pn2/8/2P5/2N5/PP1PPPPP/R1BQKBNR|
English-type (Black king walks)|both-loose-gen|c4 c5 Nc3 Nf6|0.27|0|rnbqkb1r/pp1ppppp/5n2/2p5/2P5/2N5/PP1PPPPP/R1BQKBNR|
English-type|white-awkward-gen|c4 c5 g3 Nc6|0.07|0|r1bqkbnr/pp1ppppp/2n5/2p5/2P5/6P1/PP1PPP1P/RNBQKBNR|
English-type|black-awkward-gen|c4 d5 d4 Na6|1.54|0|r1bqkbnr/ppp1pppp/n7/3p4/2PP4/8/PP2PPPP/RNBQKBNR|
English-type|both-loose-gen|c4 e5 Na3 Nc6|-0.78|0|r1bqkbnr/pppp1ppp/2n5/4p3/2P5/N7/PP1PPPPP/R1BQKBNR|
English-type|both-loose-gen|c4 e5 d3 Bb4+|0.17|0|rnbqk1nr/pppp1ppp/8/4p3/1bP5/3P4/PP2PPPP/RNBQKBNR|
English-type|black-awkward-gen|c4 e5 d3 Nh6|0.55|0|rnbqkb1r/pppp1ppp/7n/4p3/2P5/3P4/PP2PPPP/RNBQKBNR|
English-type (Black king walks)|both-loose-gen|c4 e5 f4 d6|-0.26|0|rnbqkbnr/ppp2ppp/3p4/4p3/2P2P2/8/PP1PP1PP/RNBQKBNR|
English-type|white-awkward-gen|c4 e6 g3 Nf6|0.34|0|rnbqkb1r/pppp1ppp/4pn2/8/2P5/6P1/PP1PPP1P/RNBQKBNR|
Indian-type|white-awkward-gen|d4 Nf6 Be3 e6|-0.14|0|rnbqkb1r/pppp1ppp/4pn2/8/3P4/4B3/PPP1PPPP/RN1QKBNR|
Indian-type (White king walks)|both-loose-gen|d4 Nf6 Bf4 b6|0.18|0|rnbqkb1r/p1pppppp/1p3n2/8/3P1B2/8/PPP1PPPP/RN1QKBNR|
Indian-type|balanced-gen|d4 Nf6 Bf4 c5|0.37|0|rnbqkb1r/pp1ppppp/5n2/2p5/3P1B2/8/PPP1PPPP/RN1QKBNR|
Trompowsky, ...d5|sideline|d4 Nf6 Bg5 d5|0.10|0|rnbqkb1r/ppp1pppp/5n2/3p2B1/3P4/8/PPP1PPPP/RN1QKBNR|
Indian-type|black-awkward-gen|d4 Nf6 c4 Ne4|1.15|0|rnbqkb1r/pppppppp/8/8/2PPn3/8/PP2PPPP/RNBQKBNR|
Indian-type|black-awkward-gen|d4 Nf6 c4 Ng4|1.25|0|rnbqkb1r/pppppppp/8/8/2PP2n1/8/PP2PPPP/RNBQKBNR|
Black knight shuffle ...Ng8-f6-g8|awkward|d4 Nf6 c4 Ng8|1.30|0|rnbqkbnr/pppppppp/8/8/2PP4/8/PP2PPPP/RNBQKBNR|Black moved a piece out and back again
Indian-type|black-awkward-gen|d4 Nf6 c4 Nh5|1.53|0|rnbqkb1r/pppppppp/8/7n/2PP4/8/PP2PPPP/RNBQKBNR|
Indian-type|black-awkward-gen|d4 Nf6 c4 a5|0.82|0|rnbqkb1r/1ppppppp/5n2/p7/2PP4/8/PP2PPPP/RNBQKBNR|
Indian-type|balanced-gen|d4 Nf6 g3 a5|0.44|0|rnbqkb1r/1ppppppp/5n2/p7/3P4/6P1/PPP1PP1P/RNBQKBNR|
Indian-type|balanced-gen|d4 Nf6 g3 d5|0.05|0|rnbqkb1r/ppp1pppp/5n2/3p4/3P4/6P1/PPP1PP1P/RNBQKBNR|
Queen's pawn game|both-loose-gen|d4 a5 e4 d6|0.99|0|rnbqkbnr/1pp1pppp/3p4/p7/3PP3/8/PPP2PPP/RNBQKBNR|
Polish Defence|unusual|d4 b5 e4 Bb7|1.21|0|rn1qkbnr/pbpppppp/8/1p6/3PP3/8/PPP2PPP/RNBQKBNR|
Old Benoni|unusual|d4 c5 d5 e5|1.19|0|rnbqkbnr/pp1p1ppp/8/2pPp3/8/8/PPP1PPPP/RNBQKBNR|
Queen's pawn game|balanced-gen|d4 c6 e4 d6|0.62|0|rnbqkbnr/pp2pppp/2pp4/8/3PP3/8/PPP2PPP/RNBQKBNR|
Queen's pawn game|white-awkward-gen|d4 d5 Bd2 Nf6|-0.20|0|rnbqkb1r/ppp1pppp/5n2/3p4/3P4/8/PPPBPPPP/RN1QKBNR|
London vs ...c5|sideline|d4 d5 Bf4 c5|0.16|0|rnbqkbnr/pp2pppp/8/2pp4/3P1B2/8/PPP1PPPP/RN1QKBNR|
Bishop to h6 offered|awkward|d4 d5 Bh6 gxh6|-4.79|0|rnbqkbnr/ppp1pp1p/7p/3p4/3P4/8/PPP1PPPP/RN1QKBNR|White is down 3 points of material
Queen's pawn game|white-awkward-gen|d4 d5 Qd2 Nf6|-0.38|0|rnbqkb1r/ppp1pppp/5n2/3p4/3P4/8/PPPQPPPP/RNB1KBNR|White brought its queen out early
Queen's pawn game|white-awkward-gen|d4 d5 a3 Nf6|-0.02|0|rnbqkb1r/ppp1pppp/5n2/3p4/3P4/P7/1PP1PPPP/RNBQKBNR|
Baltic Defence|unusual|d4 d5 c4 Bf5|0.75|0|rn1qkbnr/ppp1pppp/8/3p1b2/2PP4/8/PP2PPPP/RNBQKBNR|
Chigorin Defence|unusual|d4 d5 c4 Nc6|0.53|0|r1bqkbnr/ppp1pppp/2n5/3p4/2PP4/8/PP2PPPP/RNBQKBNR|
Queen's Gambit-type|black-awkward-gen|d4 d5 c4 Nh6|2.01|0|rnbqkb1r/ppp1pppp/7n/3p4/2PP4/8/PP2PPPP/RNBQKBNR|
Albin Countergambit|unusual|d4 d5 c4 e5|0.71|0|rnbqkbnr/ppp2ppp/8/3pp3/2PP4/8/PP2PPPP/RNBQKBNR|
Queen's pawn game|black-awkward-gen|d4 d5 e3 e6|0.15|0|rnbqkbnr/ppp2ppp/4p3/3p4/3P4/4P3/PPP2PPP/RNBQKBNR|
Queen's pawn game|white-awkward-gen|d4 d5 g3 c6|0.23|0|rnbqkbnr/pp2pppp/2p5/3p4/3P4/6P1/PPP1PP1P/RNBQKBNR|
Queen's pawn game|black-awkward-gen|d4 d6 e4 Bf5|6.01|1|rn1qkbnr/ppp1pppp/3p4/5b2/3PP3/8/PPP2PPP/RNBQKBNR|
Queen's pawn game|balanced-gen|d4 e6 Nc3 Nf6|0.39|0|rnbqkb1r/pppp1ppp/4pn2/8/3P4/2N5/PPP1PPPP/R1BQKBNR|
Queen's pawn game|balanced-gen|d4 e6 Nc3 d5|0.42|0|rnbqkbnr/ppp2ppp/4p3/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR|
Queen's pawn game|balanced-gen|d4 e6 e4 h6|0.78|0|rnbqkbnr/pppp1pp1/4p2p/8/3PP3/8/PPP2PPP/RNBQKBNR|
Dutch, Stonewall|sideline|d4 f5 c4 Nf6|0.45|0|rnbqkb1r/ppppp1pp/5n2/5p2/2PP4/8/PP2PPPP/RNBQKBNR|
Black ...f5 and ...Kf7|awkward|d4 f5 e4 fxe4|0.16|0|rnbqkbnr/ppppp1pp/8/8/3Pp3/8/PPP2PPP/RNBQKBNR|
Queen's pawn game|black-awkward-gen|d4 g5 Bxg5 c5|2.25|0|rnbqkbnr/pp1ppp1p/8/2p3B1/3P4/8/PPP1PPPP/RN1QKBNR|
Queen's pawn game|both-loose-gen|d4 g5 a3 Bg7|1.53|0|rnbqk1nr/ppppppbp/8/6p1/3P4/P7/1PP1PPPP/RNBQKBNR|
Queen's pawn game|both-loose-gen|d4 g5 a4 g4|1.28|0|rnbqkbnr/pppppp1p/8/8/P2P2p1/8/1PP1PPPP/RNBQKBNR|
Black ...h5 and ...Rh6|awkward|d4 h5 e4 Rh6|3.49|0|rnbqkbn1/ppppppp1/7r/7p/3PP3/8/PPP2PPP/RNBQKBNR|
Queen's pawn game|black-awkward-gen|d4 h6 Nc3 d5|0.50|0|rnbqkbnr/ppp1ppp1/7p/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR|
Irregular opening|both-loose-gen|e3 Nf6 b4 e5|-0.30|0|rnbqkb1r/pppp1ppp/5n2/4p3/1P6/4P3/P1PP1PPP/RNBQKBNR|
Irregular opening|white-awkward-gen|e3 Nf6 e4 Nxe4|-1.52|0|rnbqkb1r/pppppppp/8/8/4n3/8/PPPP1PPP/RNBQKBNR|
Irregular opening|black-awkward-gen|e3 d5 d4 Bh3|5.70|1|rn1qkbnr/ppp1pppp/8/3p4/3P4/4P2b/PPP2PPP/RNBQKBNR|
Irregular opening|white-awkward-gen|e3 d5 g4 Nc6|-1.38|0|r1bqkbnr/ppp1pppp/2n5/3p4/6P1/4P3/PPPP1P1P/RNBQKBNR|
Irregular opening|white-awkward-gen|e3 e5 d3 Nc6|-0.22|0|r1bqkbnr/pppp1ppp/2n5/4p3/8/3PP3/PPP2PPP/RNBQKBNR|
Irregular opening|white-awkward-gen|e3 e5 d4 exd4|0.21|0|rnbqkbnr/pppp1ppp/8/8/3p4/4P3/PPP2PPP/RNBQKBNR|
Irregular opening (White king walks)|white-awkward-gen|e3 e5 f4 Nc6|-0.27|0|r1bqkbnr/pppp1ppp/2n5/4p3/5P2/4P3/PPPP2PP/RNBQKBNR|
Irregular opening|balanced-gen|e3 e6 c4 c5|0.10|0|rnbqkbnr/pp1p1ppp/4p3/2p5/2P5/4P3/PP1P1PPP/RNBQKBNR|
Other 1.e4 defence|black-awkward-gen|e4 Na6 Nf3 d6|1.18|0|r1bqkbnr/ppp1pppp/n2p4/8/4P3/5N2/PPPP1PPP/RNBQKB1R|
Other 1.e4 defence|black-awkward-gen|e4 Na6 d4 b6|1.58|0|r1bqkbnr/p1pppppp/np6/8/3PP3/8/PPP2PPP/RNBQKBNR|
Other 1.e4 defence|both-loose-gen|e4 Nc6 Nf3 d6|0.64|0|r1bqkbnr/ppp1pppp/2np4/8/4P3/5N2/PPPP1PPP/RNBQKB1R|
Other 1.e4 defence|black-awkward-gen|e4 Nc6 d4 e5|0.63|0|r1bqkbnr/pppp1ppp/2n5/4p3/3PP3/8/PPP2PPP/RNBQKBNR|
Other 1.e4 defence|black-awkward-gen|e4 Nf6 Nc3 c6|0.98|0|rnbqkb1r/pp1ppppp/2p2n2/8/4P3/2N5/PPPP1PPP/R1BQKBNR|
Other 1.e4 defence|black-awkward-gen|e4 a5 Nf3 d6|0.85|0|rnbqkbnr/1pp1pppp/3p4/p7/4P3/5N2/PPPP1PPP/RNBQKB1R|
Black ...a5 and ...Ra6|awkward|e4 a5 d4 Ra6|3.18|0|1nbqkbnr/1ppppppp/r7/p7/3PP3/8/PPP2PPP/RNBQKBNR|
Other 1.e4 defence|black-awkward-gen|e4 b5 Bxb5 a6|2.01|0|rnbqkbnr/2pppppp/p7/1B6/4P3/8/PPPP1PPP/RNBQK1NR|
Sicilian-type|white-awkward-gen|e4 c5 Ba6 Nxa6|-4.85|0|r1bqkbnr/pp1ppppp/n7/2p5/4P3/8/PPPP1PPP/RNBQK1NR|White is down 3 points of material
Sicilian-type|white-awkward-gen|e4 c5 Ba6 bxa6|-4.31|0|rnbqkbnr/p2ppppp/p7/2p5/4P3/8/PPPP1PPP/RNBQK1NR|White is down 3 points of material
King steps to e2 early|awkward|e4 c5 Ke2 d6|-0.68|0|rnbqkbnr/pp2pppp/3p4/2p5/4P3/8/PPPPKPPP/RNBQ1BNR|White moved its king once early and it sits on e2
Sicilian-type (Black king walks)|black-awkward-gen|e4 c5 Nf3 Qa5|0.96|0|rnb1kbnr/pp1ppppp/8/q1p5/4P3/5N2/PPPP1PPP/RNBQKB1R|Black brought its queen out early
Sicilian-type|white-awkward-gen|e4 c5 a3 Nc6|0.06|0|r1bqkbnr/pp1ppppp/2n5/2p5/4P3/P7/1PPP1PPP/RNBQKBNR|
Sicilian-type|black-awkward-gen|e4 c5 c3 b5|1.55|0|rnbqkbnr/p2ppppp/8/1pp5/4P3/2P5/PP1P1PPP/RNBQKBNR|
Sicilian-type|both-loose-gen|e4 c5 c3 d5|0.26|0|rnbqkbnr/pp2pppp/8/2pp4/4P3/2P5/PP1P1PPP/RNBQKBNR|
Sicilian-type|black-awkward-gen|e4 c5 d4 d5|0.83|0|rnbqkbnr/pp2pppp/8/2pp4/3PP3/8/PPP2PPP/RNBQKBNR|
Sicilian-type|both-loose-gen|e4 c5 g3 g6|-0.13|0|rnbqkbnr/pp1ppp1p/6p1/2p5/4P3/6P1/PPPP1P1P/RNBQKBNR|
Caro-Kann, Two Knights|sideline|e4 c6 Nc3 d5|0.36|0|rnbqkbnr/pp2pppp/2p5/3p4/4P3/2N5/PPPP1PPP/R1BQKBNR|
Caro-Kann-type|balanced-gen|e4 c6 Nf3 d6|0.66|0|rnbqkbnr/pp2pppp/2pp4/8/4P3/5N2/PPPP1PPP/RNBQKB1R|
Caro-Kann-type|balanced-gen|e4 c6 c3 a6|0.62|0|rnbqkbnr/1p1ppppp/p1p5/8/4P3/2P5/PP1P1PPP/RNBQKBNR|
Caro-Kann-type|both-loose-gen|e4 c6 c4 d5|0.14|0|rnbqkbnr/pp2pppp/2p5/3p4/2P1P3/8/PP1P1PPP/RNBQKBNR|
Caro-Kann-type|black-awkward-gen|e4 c6 d4 f5|2.18|0|rnbqkbnr/pp1pp1pp/2p5/5p2/3PP3/8/PPP2PPP/RNBQKBNR|
Other 1.e4 defence|black-awkward-gen|e4 d5 exd5 Bf5|1.32|0|rn1qkbnr/ppp1pppp/8/3P1b2/8/8/PPPP1PPP/RNBQKBNR|
Other 1.e4 defence|sideline|e4 d5 exd5 Nf6|0.72|0|rnbqkb1r/ppp1pppp/5n2/3P4/8/8/PPPP1PPP/RNBQKBNR|
Other 1.e4 defence|black-awkward-gen|e4 d5 exd5 e5|1.03|0|rnbqkbnr/ppp2ppp/8/3Pp3/8/8/PPPP1PPP/RNBQKBNR|
Bishop to a6 offered|awkward|e4 e5 Ba6 bxa6|-4.15|0|rnbqkbnr/p1pp1ppp/p7/4p3/4P3/8/PPPP1PPP/RNBQK1NR|White is down 3 points of material
Black king walk ...Kf7|awkward|e4 e5 Bc4 Ke7|2.36|0|rnbq1bnr/ppppkppp/8/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR|Black moved its king once early and it sits on e7
Open game|balanced-gen|e4 e5 Bc4 c6|0.24|0|rnbqkbnr/pp1p1ppp/2p5/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR|
Both kings walk|awkward|e4 e5 Ke2 Ke7|0.32|0|rnbq1bnr/ppppkppp/8/4p3/4P3/8/PPPPKPPP/RNBQ1BNR|White moved its king once early and it sits on e2; Black moved its king once early and it sits on e7
Open game|black-awkward-gen|e4 e5 Nc3 Qh4|2.16|0|rnb1kbnr/pppp1ppp/8/4p3/4P2q/2N5/PPPP1PPP/R1BQKBNR|Black brought its queen out early
Open game|black-awkward-gen|e4 e5 Nc3 c5|0.76|0|rnbqkbnr/pp1p1ppp/8/2p1p3/4P3/2N5/PPPP1PPP/R1BQKBNR|
Open game|black-awkward-gen|e4 e5 Nc3 h6|0.71|0|rnbqkbnr/pppp1pp1/7p/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR|
Latvian Gambit|unusual|e4 e5 Nf3 f5|1.57|0|rnbqkbnr/pppp2pp/8/4pp2/4P3/5N2/PPPP1PPP/RNBQKB1R|
King's Knight, Damiano|unusual|e4 e5 Nf3 f6|1.72|0|rnbqkbnr/pppp2pp/5p2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R|
Open game (Black king walks)|black-awkward-gen|e4 e5 Nf3 g5|2.24|0|rnbqkbnr/pppp1p1p/8/4p1p1/4P3/5N2/PPPP1PPP/RNBQKB1R|
Open game|black-awkward-gen|e4 e5 Nf3 h6|1.29|0|rnbqkbnr/pppp1pp1/7p/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R|
Open game|white-awkward-gen|e4 e5 Nh3 d5|-1.00|0|rnbqkbnr/ppp2ppp/8/3pp3/4P3/7N/PPPP1PPP/RNBQKB1R|
Early queen raid Qf3|awkward|e4 e5 Qf3 Nc6|-0.18|0|r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5Q2/PPPP1PPP/RNB1KBNR|White brought its queen out early
Greco-style queen hunt|awkward|e4 e5 Qh5 g6|4.25|0|rnbqkbnr/pppp1p1p/6p1/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR|White brought its queen out early
Open game|white-awkward-gen|e4 e5 b4 Bxb4|-1.48|0|rnbqk1nr/pppp1ppp/8/4p3/1b2P3/8/P1PP1PPP/RNBQKBNR|
Open game|white-awkward-gen|e4 e5 c4 Bc5|-0.39|0|rnbqk1nr/pppp1ppp/8/2b1p3/2P1P3/8/PP1P1PPP/RNBQKBNR|
Open game|black-awkward-gen|e4 e5 d4 Bc5|5.48|1|rnbqk1nr/pppp1ppp/8/2b1p3/3PP3/8/PPP2PPP/RNBQKBNR|
Open game|black-awkward-gen|e4 e5 d4 Qe7|1.03|0|rnb1kbnr/ppppqppp/8/4p3/3PP3/8/PPP2PPP/RNBQKBNR|Black brought its queen out early
King's Gambit, Falkbeer|sideline|e4 e5 f4 d5|-0.34|0|rnbqkbnr/ppp2ppp/8/3pp3/4PP2/8/PPPP2PP/RNBQKBNR|
French-type|black-awkward-gen|e4 e6 Nc3 Ba3|5.07|1|rnbqk1nr/pppp1ppp/4p3/8/4P3/b1N5/PPPP1PPP/R1BQKBNR|
French-type|black-awkward-gen|e4 e6 Nc3 Bd6|1.33|0|rnbqk1nr/pppp1ppp/3bp3/8/4P3/2N5/PPPP1PPP/R1BQKBNR|
French-type|black-awkward-gen|e4 e6 Nf3 Be7|0.66|0|rnbqk1nr/ppppbppp/4p3/8/4P3/5N2/PPPP1PPP/RNBQKB1R|
French-type|white-awkward-gen|e4 e6 c4 e5|0.36|0|rnbqkbnr/pppp1ppp/8/4p3/2P1P3/8/PP1P1PPP/RNBQKBNR|
King's Indian Attack vs French|sideline|e4 e6 d3 d5|0.10|0|rnbqkbnr/ppp2ppp/4p3/3p4/4P3/3P4/PPP2PPP/RNBQKBNR|
French-type|black-awkward-gen|e4 e6 d4 Ba3|6.08|1|rnbqk1nr/pppp1ppp/4p3/8/3PP3/b7/PPP2PPP/RNBQKBNR|
French-type|black-awkward-gen|e4 e6 d4 Bb4+|1.06|0|rnbqk1nr/pppp1ppp/4p3/8/1b1PP3/8/PPP2PPP/RNBQKBNR|
French-type|black-awkward-gen|e4 e6 d4 Nc6|0.87|0|r1bqkbnr/pppp1ppp/2n1p3/8/3PP3/8/PPP2PPP/RNBQKBNR|
Black queen to h4 early|awkward|e4 e6 d4 Qh4|1.59|0|rnb1kbnr/pppp1ppp/4p3/8/3PP2q/8/PPP2PPP/RNBQKBNR|Black brought its queen out early
Other 1.e4 defence|both-loose-gen|e4 f5 d3 d6|0.44|0|rnbqkbnr/ppp1p1pp/3p4/5p2/4P3/3P4/PPP2PPP/RNBQKBNR|
Other 1.e4 defence|black-awkward-gen|e4 f5 exf5 Nf6|1.43|0|rnbqkb1r/ppppp1pp/5n2/5P2/8/8/PPPP1PPP/RNBQKBNR|
Other 1.e4 defence|black-awkward-gen|e4 g5 Nc3 d5|1.98|0|rnbqkbnr/ppp1pp1p/8/3p2p1/4P3/2N5/PPPP1PPP/R1BQKBNR|
Other 1.e4 defence|black-awkward-gen|e4 g6 h3 c5|0.25|0|rnbqkbnr/pp1ppp1p/6p1/2p5/4P3/7P/PPPP1PP1/RNBQKBNR|
Other 1.e4 defence|both-loose-gen|e4 h5 a3 Rh6|2.08|0|rnbqkbn1/ppppppp1/7r/7p/4P3/P7/1PPP1PPP/RNBQKBNR|
Other 1.e4 defence|black-awkward-gen|e4 h6 Nf3 Na6|1.43|0|r1bqkbnr/ppppppp1/n6p/8/4P3/5N2/PPPP1PPP/RNBQKB1R|
Irregular opening|white-awkward-gen|f3 Nc6 d4 e6|-0.08|0|r1bqkbnr/pppp1ppp/2n1p3/8/3P4/5P2/PPP1P1PP/RNBQKBNR|
Irregular opening (White king walks)|white-awkward-gen|f3 d5 b4 e5|-1.80|0|rnbqkbnr/ppp2ppp/8/3pp3/1P6/5P2/P1PPP1PP/RNBQKBNR|
Both sides loosen: f3 and ...f6|both-loose-gen|f3 f6 e4 e5|0.62|0|rnbqkbnr/pppp2pp/5p2/4p3/4P3/5P2/PPPP2PP/RNBQKBNR|
Irregular opening|both-loose-gen|f4 Nf6 b3 d6|-0.49|0|rnbqkb1r/ppp1pppp/3p1n2/8/5P2/1P6/P1PPP1PP/RNBQKBNR|
Irregular opening|white-awkward-gen|f4 d5 e3 a6|-0.26|0|rnbqkbnr/1pp1pppp/p7/3p4/5P2/4P3/PPPP2PP/RNBQKBNR|
Bird's, From Gambit|unusual|f4 e5 fxe5 d6|0.27|0|rnbqkbnr/ppp2ppp/3p4/4P3/8/8/PPPPP1PP/RNBQKBNR|
Irregular opening|white-awkward-gen|g3 d5 Bg2 e5|-0.27|0|rnbqkbnr/ppp2ppp/8/3pp3/8/6P1/PPPPPPBP/RNBQK1NR|
Irregular opening|both-loose-gen|g3 h5 d4 d5|0.40|0|rnbqkbnr/ppp1ppp1/8/3p3p/3P4/6P1/PPP1PP1P/RNBQKBNR|
Grob Attack|unusual|g4 d5 Bg2 Bxg4|-1.33|0|rn1qkbnr/ppp1pppp/8/3p4/6b1/8/PPPPPPBP/RNBQK1NR|
Irregular opening|white-awkward-gen|g4 d5 e4 dxe4|-1.59|0|rnbqkbnr/ppp1pppp/8/8/4p1P1/8/PPPP1P1P/RNBQKBNR|
White pawn parade h4 g4|awkward|h4 d5 g4 e5|-1.68|0|rnbqkbnr/ppp2ppp/8/3pp3/6PP/8/PPPPPP2/RNBQKBNR|
Both sides rim knights|both-loose-gen|Na3 Na6 Nc4 Nc5 e3 e6|0.22|0|r1bqkbnr/pppp1ppp/4p3/2n5/2N5/4P3/PPPP1PPP/R1BQKBNR|
White knight to a3 and c4|awkward|Na3 d5 Nc4 dxc4 e3 Nf6|-4.16|0|rnbqkb1r/ppp1pppp/5n2/8/2p5/4P3/PPPP1PPP/R1BQKBNR|White is down 3 points of material
Irregular opening|white-awkward-gen|Na3 e5 e4 Nc6 Ne2 Bxa3|-1.01|0|r1bqk1nr/pppp1ppp/2n5/4p3/4P3/b7/PPPPNPPP/R1BQKB1R|
Irregular opening|both-loose-gen|Nc3 c6 d3 a5 a4 d5|0.18|0|rnbqkbnr/1p2pppp/2p5/p2p4/P7/2NP4/1PP1PPPP/R1BQKBNR|
Knight out and back Nb1-c3-b1|awkward|Nc3 e5 Nb1 d5 d4 exd4|-1.33|0|rnbqkbnr/ppp2ppp/8/3p4/3p4/8/PPP1PPPP/RNBQKBNR|White moved a piece out and back again
Irregular opening|white-awkward-gen|Nc3 e5 Nf3 Nc6 a3 f5|0.00|0|r1bqkbnr/pppp2pp/2n5/4pp2/8/P1N2N2/1PPPPPPP/R1BQKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 Nf6 Nd4 e5 Nb3 d5|-1.10|0|rnbqkb1r/ppp2ppp/5n2/3pp3/8/1N6/PPPPPPPP/RNBQKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 Nf6 Ng1 d5 Nf3 Bg4|-0.34|0|rn1qkb1r/ppp1pppp/5n2/3p4/6b1/5N2/PPPPPPPP/RNBQKB1R|
Reti/king's-knight opening (Black king walks)|white-awkward-gen|Nf3 Nf6 Ng5 e5 Nxf7 Kxf7|-3.63|0|rnbq1b1r/pppp1kpp/5n2/4p3/8/8/PPPPPPPP/RNBQKB1R|Black moved its king once early and it sits on f7; White is down 2 points of material
Reti/king's-knight opening|white-awkward-gen|Nf3 Nf6 c3 e6 d3 c5|0.06|0|rnbqkb1r/pp1p1ppp/4pn2/2p5/8/2PP1N2/PP2PPPP/RNBQKB1R|
Reti/king's-knight opening|black-awkward-gen|Nf3 Nf6 c4 c5 g3 g5|1.43|0|rnbqkb1r/pp1ppp1p/5n2/2p3p1/2P5/5NP1/PP1PPP1P/RNBQKB1R|
Reti/king's-knight opening|balanced-gen|Nf3 Nf6 c4 c6 e3 g6|0.39|0|rnbqkb1r/pp1ppp1p/2p2np1/8/2P5/4PN2/PP1P1PPP/RNBQKB1R|
Reti/king's-knight opening|balanced-gen|Nf3 Nf6 c4 e6 d4 Be7|0.30|0|rnbqk2r/ppppbppp/4pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 Nf6 d3 d5 a4 Nc6|-0.34|0|r1bqkb1r/ppp1pppp/2n2n2/3p4/P7/3P1N2/1PP1PPPP/RNBQKB1R|
Reti/king's-knight opening|black-awkward-gen|Nf3 Nf6 d4 Nd5 e4 Nc3|6.36|1|rnbqkb1r/pppppppp/8/8/3PP3/2n2N2/PPP2PPP/RNBQKB1R|
Reti/king's-knight opening|black-awkward-gen|Nf3 Nf6 d4 a6 c4 e6|0.37|0|rnbqkb1r/1ppp1ppp/p3pn2/8/2PP4/5N2/PP2PPPP/RNBQKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 Nf6 d4 d5 Ng5 Bg4|-0.40|0|rn1qkb1r/ppp1pppp/5n2/3p2N1/3P2b1/8/PPP1PPPP/RNBQKB1R|
Reti/king's-knight opening|both-loose-gen|Nf3 Nf6 d4 h6 g3 c6|0.26|0|rnbqkb1r/pp1pppp1/2p2n1p/8/3P4/5NP1/PPP1PP1P/RNBQKB1R|
Reti/king's-knight opening|balanced-gen|Nf3 c5 c4 g6 Nc3 Bg7|0.26|0|rnbqk1nr/pp1pppbp/6p1/2p5/2P5/2N2N2/PP1PPPPP/R1BQKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 c5 e4 d6 c3 Nf6|-0.04|0|rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2P2N2/PP1P1PPP/RNBQKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 c5 e4 e6 Ng5 Qxg5|-3.74|0|rnb1kbnr/pp1p1ppp/4p3/2p3q1/4P3/8/PPPP1PPP/RNBQKB1R|Black brought its queen out early; White is down 3 points of material
Reti/king's-knight opening|white-awkward-gen|Nf3 d5 Ne5 f6 Nf3 e5|-0.57|0|rnbqkbnr/ppp3pp/5p2/3pp3/8/5N2/PPPPPPPP/RNBQKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 d5 Ng5 e5 d3 Nf6|-0.87|0|rnbqkb1r/ppp2ppp/5n2/3pp1N1/8/3P4/PPP1PPPP/RNBQKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 d5 Nh4 e5 c3 Qxh4|-5.08|1|rnb1kbnr/ppp2ppp/8/3pp3/7q/2P5/PP1PPPPP/RNBQKB1R|Black brought its queen out early; White is down 3 points of material
Reti/king's-knight opening|black-awkward-gen|Nf3 d5 c3 c5 d4 Nf6|0.10|0|rnbqkb1r/pp2pppp/5n2/2pp4/3P4/2P2N2/PP2PPPP/RNBQKB1R|
Reti, Slav setup|sideline|Nf3 d5 c4 c6 b3 Nf6|0.15|0|rnbqkb1r/pp2pppp/2p2n2/3p4/2P5/1P3N2/P2PPPPP/RNBQKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 d5 c4 d4 b4 f6|-0.23|0|rnbqkbnr/ppp1p1pp/5p2/8/1PPp4/5N2/P2PPPPP/RNBQKB1R|
Reti/king's-knight opening|both-loose-gen|Nf3 d5 d4 Bf5 Ne5 c5|1.39|0|rn1qkbnr/pp2pppp/8/2ppNb2/3P4/8/PPP1PPPP/RNBQKB1R|
Reti/king's-knight opening|black-awkward-gen|Nf3 d5 d4 Bh3 gxh3 c5|5.43|1|rn1qkbnr/pp2pppp/8/2pp4/3P4/5N1P/PPP1PP1P/RNBQKB1R|Black is down 3 points of material
Reti/king's-knight opening|white-awkward-gen|Nf3 d5 d4 Nf6 Bh6 gxh6|-4.81|0|rnbqkb1r/ppp1pp1p/5n1p/3p4/3P4/5N2/PPP1PPPP/RN1QKB1R|White is down 3 points of material
Reti/king's-knight opening|white-awkward-gen|Nf3 d5 d4 Nf6 c4 c5|0.36|0|rnbqkb1r/pp2pppp/5n2/2pp4/2PP4/5N2/PP2PPPP/RNBQKB1R|
Reti/king's-knight opening|balanced-gen|Nf3 d5 d4 c5 Bf4 cxd4|0.19|0|rnbqkbnr/pp2pppp/8/3p4/3p1B2/5N2/PPP1PPPP/RN1QKB1R|
Reti/king's-knight opening (White king walks)|white-awkward-gen|Nf3 d5 d4 c6 c4 e6|0.39|0|rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R|
Reti/king's-knight opening|balanced-gen|Nf3 d5 d4 e6 c4 c5|0.30|0|rnbqkbnr/pp3ppp/4p3/2pp4/2PP4/5N2/PP2PPPP/RNBQKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 d5 e3 Bf5 c4 e6|0.71|0|rn1qkbnr/ppp2ppp/4p3/3p1b2/2P5/4PN2/PP1P1PPP/RNBQKB1R|
Reti/king's-knight opening|black-awkward-gen|Nf3 d5 e3 e6 c4 a6|0.19|0|rnbqkbnr/1pp2ppp/p3p3/3p4/2P5/4PN2/PP1P1PPP/RNBQKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 d5 e4 dxe4 Ng5 Bf5|-0.97|0|rn1qkbnr/ppp1pppp/8/5bN1/4p3/8/PPPP1PPP/RNBQKB1R|
Reti/king's-knight opening|balanced-gen|Nf3 d5 g3 c5 Bg2 Nc6|0.30|0|r1bqkbnr/pp2pppp/2n5/2pp4/8/5NP1/PPPPPPBP/RNBQK2R|
Reti/king's-knight opening|balanced-gen|Nf3 d5 g3 c6 b3 Bg4|-0.12|0|rn1qkbnr/pp2pppp/2p5/3p4/6b1/1P3NP1/P1PPPP1P/RNBQKB1R|
Reti/king's-knight opening|balanced-gen|Nf3 d5 g3 c6 c4 Bf5|0.27|0|rn1qkbnr/pp2pppp/2p5/3p1b2/2P5/5NP1/PP1PPP1P/RNBQKB1R|
Reti/king's-knight opening|black-awkward-gen|Nf3 d5 g3 g6 Bg2 h6|0.41|0|rnbqkbnr/ppp1pp2/6pp/3p4/8/5NP1/PPPPPPBP/RNBQK2R|
Reti/king's-knight opening|white-awkward-gen|Nf3 e6 e4 d5 d3 dxe4|-0.02|0|rnbqkbnr/ppp2ppp/4p3/8/4p3/3P1N2/PPP2PPP/RNBQKB1R|
Reti/king's-knight opening|balanced-gen|Nf3 e6 g3 d5 d4 c5|0.16|0|rnbqkbnr/pp3ppp/4p3/2pp4/3P4/5NP1/PPP1PP1P/RNBQKB1R|
Irregular opening|white-awkward-gen|Nh3 Nc6 g3 e5 Bg2 d5|-1.09|0|r1bqkbnr/ppp2ppp/2n5/3pp3/8/6PN/PPPPPPBP/RNBQK2R|
Irregular opening|white-awkward-gen|Nh3 Nf6 f4 b6 d3 d5|-0.56|0|rnbqkb1r/p1p1pppp/1p3n2/3p4/5P2/3P3N/PPP1P1PP/RNBQKB1R|
Irregular opening|both-loose-gen|Nh3 d5 e3 Nc6 Bd3 Bxh3|-1.85|0|r2qkbnr/ppp1pppp/2n5/3p4/8/3BP2b/PPPP1PPP/RNBQK2R|
Irregular opening|both-loose-gen|Nh3 h6 g3 e5 e3 g5|-0.34|0|rnbqkbnr/pppp1p2/7p/4p1p1/8/4P1PN/PPPP1P1P/RNBQKB1R|
White rook lift Ra3|awkward|a4 d5 Ra3 e5 Rg3 Nf6|-2.07|0|rnbqkb1r/ppp2ppp/5n2/3pp3/P7/6R1/1PPPPPPP/1NBQKBNR|
Irregular opening|white-awkward-gen|a4 e5 d4 exd4 a5 Nf6|-0.85|0|rnbqkb1r/pppp1ppp/5n2/P7/3p4/8/1PP1PPPP/RNBQKBNR|
Nimzo-Larsen, ...d5 ...c5|sideline|b3 d5 Bb2 c5 e3 Nc6|0.16|0|r1bqkbnr/pp2pppp/2n5/2pp4/8/1P2P3/PBPP1PPP/RN1QKBNR|
Irregular opening|white-awkward-gen|b3 e5 Bb2 Nc6 c4 Nf6|-0.10|0|r1bqkb1r/pppp1ppp/2n2n2/4p3/2P5/1P6/PB1PPPPP/RN1QKBNR|
Irregular opening|both-loose-gen|b3 e6 Nh3 e5 c4 Qf6|0.30|0|rnb1kbnr/pppp1ppp/5q2/4p3/2P5/1P5N/P2PPPPP/RNBQKB1R|Black brought its queen out early
Irregular opening|white-awkward-gen|c3 Nf6 b3 e5 c4 d5|-0.77|0|rnbqkb1r/ppp2ppp/5n2/3pp3/2P5/1P6/P2PPPPP/RNBQKBNR|
Irregular opening|white-awkward-gen|c3 e5 d4 e4 Bf4 c6|0.29|0|rnbqkbnr/pp1p1ppp/2p5/8/3PpB2/2P5/PP2PPPP/RN1QKBNR|
Irregular opening|both-loose-gen|c3 e5 e4 d5 Nf3 a6|0.54|0|rnbqkbnr/1pp2ppp/p7/3pp3/4P3/2P2N2/PP1P1PPP/RNBQKB1R|
English, Mikenas|sideline|c4 Nf6 Nc3 e6 e4 d5|0.43|0|rnbqkb1r/ppp2ppp/4pn2/3p4/2P1P3/2N5/PP1P1PPP/R1BQKBNR|
English-type (Black king walks)|both-loose-gen|c4 c5 Nc3 Nf6 Nf3 Nc6|0.29|0|r1bqkb1r/pp1ppppp/2n2n2/2p5/2P5/2N2N2/PP1PPPPP/R1BQKB1R|
English-type|white-awkward-gen|c4 c5 Nf3 Nf6 g3 Nc6|0.20|0|r1bqkb1r/pp1ppppp/2n2n2/2p5/2P5/5NP1/PP1PPP1P/RNBQKB1R|
English-type|white-awkward-gen|c4 c5 g3 Nc6 Bg2 g6|0.18|0|r1bqkbnr/pp1ppp1p/2n3p1/2p5/2P5/6P1/PP1PPPBP/RNBQK1NR|
English-type|black-awkward-gen|c4 d5 d4 Na6 cxd5 Nf6|1.62|0|r1bqkb1r/ppp1pppp/n4n2/3P4/3P4/8/PP2PPPP/RNBQKBNR|
English-type|both-loose-gen|c4 e5 Na3 Nc6 Nb5 f5|-0.28|0|r1bqkbnr/pppp2pp/2n5/1N2pp2/2P5/8/PP1PPPPP/R1BQKBNR|
English-type|balanced-gen|c4 e5 Nc3 Nf6 g3 Bb4|0.23|0|rnbqk2r/pppp1ppp/5n2/4p3/1bP5/2N3P1/PP1PPP1P/R1BQKBNR|
English-type|both-loose-gen|c4 e5 d3 Bb4+ Bd2 a5|0.10|0|rnbqk1nr/1ppp1ppp/8/p3p3/1bP5/3P4/PP1BPPPP/RN1QKBNR|
English-type|white-awkward-gen|c4 e5 d3 Nc6 Nf3 Nf6|-0.06|0|r1bqkb1r/pppp1ppp/2n2n2/4p3/2P5/3P1N2/PP2PPPP/RNBQKB1R|
English-type|black-awkward-gen|c4 e5 d3 Nh6 Nf3 d6|0.73|0|rnbqkb1r/ppp2ppp/3p3n/4p3/2P5/3P1N2/PP2PPPP/RNBQKB1R|
English-type (Black king walks)|both-loose-gen|c4 e5 f4 d6 Qc2 exf4|-0.97|0|rnbqkbnr/ppp2ppp/3p4/8/2P2p2/8/PPQPP1PP/RNB1KBNR|White brought its queen out early
Indian-type|white-awkward-gen|d4 Nf6 Be3 e6 g3 d5|-0.23|0|rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/4B1P1/PPP1PP1P/RN1QKBNR|
Indian-type (White king walks)|both-loose-gen|d4 Nf6 Bf4 b6 Kd2 g5|-0.66|0|rnbqkb1r/p1pppp1p/1p3n2/6p1/3P1B2/8/PPPKPPPP/RN1Q1BNR|White moved its king once early and it sits on d2
Indian-type|balanced-gen|d4 Nf6 Bf4 c5 dxc5 Nc6|0.23|0|r1bqkb1r/pp1ppppp/2n2n2/2P5/5B2/8/PPP1PPPP/RN1QKBNR|
Trompowsky, ...d5|sideline|d4 Nf6 Bg5 d5 e3 c5|0.15|0|rnbqkb1r/pp2pppp/5n2/2pp2B1/3P4/4P3/PPP2PPP/RN1QKBNR|
Indian-type|both-loose-gen|d4 Nf6 Nf3 e6 g3 Ng4|0.98|0|rnbqkb1r/pppp1ppp/4p3/8/3P2n1/5NP1/PPP1PP1P/RNBQKB1R|
Torre vs King's Indian setup|sideline|d4 Nf6 Nf3 g6 Bg5 Bg7|0.09|0|rnbqk2r/ppppppbp/5np1/6B1/3P4/5N2/PPP1PPPP/RN1QKB1R|
Indian-type|white-awkward-gen|d4 Nf6 Nf3 g6 a4 Bg7|0.14|0|rnbqk2r/ppppppbp/5np1/8/P2P4/5N2/1PP1PPPP/RNBQKB1R|
Indian-type|black-awkward-gen|d4 Nf6 c4 Ne4 Qc2 e6|4.88|0|rnbqkb1r/pppp1ppp/4p3/8/2PPn3/8/PPQ1PPPP/RNB1KBNR|White brought its queen out early
Indian-type|black-awkward-gen|d4 Nf6 c4 Ng4 Nf3 c5|1.36|0|rnbqkb1r/pp1ppppp/8/2p5/2PP2n1/5N2/PP2PPPP/RNBQKB1R|
Black knight shuffle ...Ng8-f6-g8|awkward|d4 Nf6 c4 Ng8 Nc3 Nf6|1.51|0|rnbqkb1r/pppppppp/5n2/8/2PP4/2N5/PP2PPPP/R1BQKBNR|
Indian-type|black-awkward-gen|d4 Nf6 c4 Nh5 g4 Nf6|1.01|0|rnbqkb1r/pppppppp/5n2/8/2PP2P1/8/PP2PP1P/RNBQKBNR|
Indian-type|black-awkward-gen|d4 Nf6 c4 a5 Nf3 g6|0.82|0|rnbqkb1r/1ppppp1p/5np1/p7/2PP4/5N2/PP2PPPP/RNBQKB1R|
Indian-type|unusual|d4 Nf6 c4 c5 d5 e5|1.24|0|rnbqkb1r/pp1p1ppp/5n2/2pPp3/2P5/8/PP2PPPP/RNBQKBNR|
Indian-type|white-awkward-gen|d4 Nf6 c4 c6 Nf3 g6|0.48|0|rnbqkb1r/pp1ppp1p/2p2np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R|
Indian-type|white-awkward-gen|d4 Nf6 c4 c6 c5 d5|-0.31|0|rnbqkb1r/pp2pppp/2p2n2/2Pp4/3P4/8/PP2PPPP/RNBQKBNR|
Indian-type|balanced-gen|d4 Nf6 c4 d6 Nf3 Nbd7|0.55|0|r1bqkb1r/pppnpppp/3p1n2/8/2PP4/5N2/PP2PPPP/RNBQKB1R|
Indian-type|black-awkward-gen|d4 Nf6 c4 e6 Nc3 c5|0.89|0|rnbqkb1r/pp1p1ppp/4pn2/2p5/2PP4/2N5/PP2PPPP/R1BQKBNR|
Indian-type|white-awkward-gen|d4 Nf6 c4 e6 Nf3 d5|0.36|0|rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R|
Indian-type|balanced-gen|d4 Nf6 c4 e6 g3 Bb4+|0.29|0|rnbqk2r/pppp1ppp/4pn2/8/1bPP4/6P1/PP2PP1P/RNBQKBNR|
Indian-type|white-awkward-gen|d4 Nf6 c4 e6 g3 Be7|0.24|0|rnbqk2r/ppppbppp/4pn2/8/2PP4/6P1/PP2PP1P/RNBQKBNR|
King's Indian, Fianchetto|mainstream|d4 Nf6 c4 g6 Nf3 Bg7|0.36|0|rnbqk2r/ppppppbp/5np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R|
Indian-type|balanced-gen|d4 Nf6 c4 g6 Nf3 b6|0.82|0|rnbqkb1r/p1pppp1p/1p3np1/8/2PP4/5N2/PP2PPPP/RNBQKB1R|
Indian-type|black-awkward-gen|d4 Nf6 c4 g6 Qc2 d5|0.12|0|rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/8/PPQ1PPPP/RNB1KBNR|White brought its queen out early
Indian-type|balanced-gen|d4 Nf6 g3 a5 Bg2 g6|0.58|0|rnbqkb1r/1ppppp1p/5np1/p7/3P4/6P1/PPP1PPBP/RNBQK1NR|
Indian-type|balanced-gen|d4 Nf6 g3 d5 c3 e6|-0.12|0|rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/2P3P1/PP2PP1P/RNBQKBNR|
Queen's pawn game|both-loose-gen|d4 a5 e4 d6 Be2 e5|0.62|0|rnbqkbnr/1pp2ppp/3p4/p3p3/3PP3/8/PPP1BPPP/RNBQK1NR|
Polish Defence|unusual|d4 b5 e4 Bb7 Bxb5 Bxe4|0.88|0|rn1qkbnr/p1pppppp/8/1B6/3Pb3/8/PPP2PPP/RNBQK1NR|
Old Benoni|unusual|d4 c5 d5 e5 e4 d6|1.26|0|rnbqkbnr/pp3ppp/3p4/2pPp3/4P3/8/PPP2PPP/RNBQKBNR|
Queen's pawn game|balanced-gen|d4 c6 c4 Nf6 e3 e6|0.36|0|rnbqkb1r/pp1p1ppp/2p1pn2/8/2PP4/4P3/PP3PPP/RNBQKBNR|
Queen's pawn game|balanced-gen|d4 c6 e4 d6 f4 d5|0.46|0|rnbqkbnr/pp2pppp/2p5/3p4/3PPP2/8/PPP3PP/RNBQKBNR|
Queen's pawn game|white-awkward-gen|d4 d5 Bd2 Nf6 c4 g6|0.30|0|rnbqkb1r/ppp1pp1p/5np1/3p4/2PP4/8/PP1BPPPP/RN1QKBNR|
Queen's pawn game|white-awkward-gen|d4 d5 Bf4 Nf6 Nd2 Nh5|0.31|0|rnbqkb1r/ppp1pppp/8/3p3n/3P1B2/8/PPPNPPPP/R2QKBNR|
London vs ...c5|sideline|d4 d5 Bf4 c5 e3 Nc6|0.18|0|r1bqkbnr/pp2pppp/2n5/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR|
Bishop to h6 offered|awkward|d4 d5 Bh6 gxh6 e3 Nf6|-4.84|0|rnbqkb1r/ppp1pp1p/5n1p/3p4/3P4/4P3/PPP2PPP/RN1QKBNR|White is down 3 points of material
Veresov|sideline|d4 d5 Nc3 Nf6 Bg5 Nbd7|-0.22|0|r1bqkb1r/pppnpppp/5n2/3p2B1/3P4/2N5/PPP1PPPP/R2QKBNR|
Queen's pawn game|white-awkward-gen|d4 d5 Nf3 Nf6 Na3 e6|-0.23|0|rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/N4N2/PPP1PPPP/R1BQKB1R|
Queen's pawn game|black-awkward-gen|d4 d5 Nf3 e6 Bg5 Be7|0.07|0|rnbqk1nr/ppp1bppp/4p3/3p2B1/3P4/5N2/PPP1PPPP/RN1QKB1R|
Queen's pawn game|white-awkward-gen|d4 d5 Qd2 Nf6 a4 c5|-0.79|0|rnbqkb1r/pp2pppp/5n2/2pp4/P2P4/8/1PPQPPPP/RNB1KBNR|White brought its queen out early
Queen's pawn game|white-awkward-gen|d4 d5 a3 Nf6 f3 e6|-0.77|0|rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/P4P2/1PP1P1PP/RNBQKBNR|
Queen's pawn game|both-loose-gen|d4 d5 c3 e6 Qd2 c5|-0.50|0|rnbqkbnr/pp3ppp/4p3/2pp4/3P4/2P5/PP1QPPPP/RNB1KBNR|White brought its queen out early
Baltic Defence|unusual|d4 d5 c4 Bf5 cxd5 Bxb1|0.82|0|rn1qkbnr/ppp1pppp/8/3P4/3P4/8/PP2PPPP/RbBQKBNR|
Chigorin Defence|unusual|d4 d5 c4 Nc6 Nc3 Nf6|0.58|0|r1bqkb1r/ppp1pppp/2n2n2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR|
Queen's Gambit-type|black-awkward-gen|d4 d5 c4 Nf6 cxd5 Nc6|4.32|0|r1bqkb1r/ppp1pppp/2n2n2/3P4/3P4/8/PP2PPPP/RNBQKBNR|
Queen's Gambit-type|black-awkward-gen|d4 d5 c4 Nh6 cxd5 c6|2.13|0|rnbqkb1r/pp2pppp/2p4n/3P4/3P4/8/PP2PPPP/RNBQKBNR|
Queen's Gambit-type|white-awkward-gen|d4 d5 c4 c6 e3 e6|0.30|0|rnbqkbnr/pp3ppp/2p1p3/3p4/2PP4/4P3/PP3PPP/RNBQKBNR|
Queen's Gambit-type|balanced-gen|d4 d5 c4 dxc4 e3 c5|0.20|0|rnbqkbnr/pp2pppp/8/2p5/2pP4/4P3/PP3PPP/RNBQKBNR|
Albin Countergambit|unusual|d4 d5 c4 e5 dxe5 d4|0.61|0|rnbqkbnr/ppp2ppp/8/4P3/2Pp4/8/PP2PPPP/RNBQKBNR|
Queen's Gambit-type|white-awkward-gen|d4 d5 c4 e6 Nc3 Bb4|0.27|0|rnbqk1nr/ppp2ppp/4p3/3p4/1bPP4/2N5/PP2PPPP/R1BQKBNR|
Queen's Gambit-type|black-awkward-gen|d4 d5 c4 e6 Nf3 g5|2.45|0|rnbqkbnr/ppp2p1p/4p3/3p2p1/2PP4/5N2/PP2PPPP/RNBQKB1R|
Queen's Gambit-type|white-awkward-gen|d4 d5 c4 e6 e4 dxe4|-0.84|0|rnbqkbnr/ppp2ppp/4p3/8/2PPp3/8/PP3PPP/RNBQKBNR|
Queen's pawn game|white-awkward-gen|d4 d5 e3 Nf6 Nf3 c5|0.12|0|rnbqkb1r/pp2pppp/5n2/2pp4/3P4/4PN2/PPP2PPP/RNBQKB1R|
Queen's pawn game|black-awkward-gen|d4 d5 e3 e6 Nf3 b5|1.96|0|rnbqkbnr/p1p2ppp/4p3/1p1p4/3P4/4PN2/PPP2PPP/RNBQKB1R|
Queen's pawn game|black-awkward-gen|d4 d5 e3 e6 c4 Nh6|0.66|0|rnbqkb1r/ppp2ppp/4p2n/3p4/2PP4/4P3/PP3PPP/RNBQKBNR|
Blackmar-Diemer Gambit|unusual|d4 d5 e4 dxe4 Nc3 Nf6|-0.47|0|rnbqkb1r/ppp1pppp/5n2/8/3Pp3/2N5/PPP2PPP/R1BQKBNR|
Queen's pawn game (White king walks)|white-awkward-gen|d4 d5 g3 c5 a3 cxd4|-0.36|0|rnbqkbnr/pp2pppp/8/3p4/3p4/P5P1/1PP1PP1P/RNBQKBNR|
Queen's pawn game|both-loose-gen|d4 d5 g3 c6 Nf3 e5|1.37|0|rnbqkbnr/pp3ppp/2p5/3pp3/3P4/5NP1/PPP1PP1P/RNBQKB1R|
Queen's pawn game|white-awkward-gen|d4 d5 g3 c6 Nf3 g6|0.20|0|rnbqkbnr/pp2pp1p/2p3p1/3p4/3P4/5NP1/PPP1PP1P/RNBQKB1R|
Queen's pawn game|black-awkward-gen|d4 d6 e4 Bf5 exf5 Nh6|6.31|1|rn1qkb1r/ppp1pppp/3p3n/5P2/3P4/8/PPP2PPP/RNBQKBNR|Black is down 3 points of material
Queen's pawn game|black-awkward-gen|d4 d6 e4 e5 dxe5 Be6|1.38|0|rn1qkbnr/ppp2ppp/3pb3/4P3/4P3/8/PPP2PPP/RNBQKBNR|
Queen's pawn game|balanced-gen|d4 e6 e4 h6 Bd3 d5|0.74|0|rnbqkbnr/ppp2pp1/4p2p/3p4/3PP3/3B4/PPP2PPP/RNBQK1NR|
Queen's pawn game|white-awkward-gen|d4 e6 e4 h6 Bxh6 Nxh6|-3.85|0|rnbqkb1r/pppp1pp1/4p2n/8/3PP3/8/PPP2PPP/RN1QKBNR|White is down 2 points of material
Dutch, Stonewall|sideline|d4 f5 c4 Nf6 g3 e6|0.43|0|rnbqkb1r/pppp2pp/4pn2/5p2/2PP4/6P1/PP2PP1P/RNBQKBNR|
Black ...f5 and ...Kf7|awkward|d4 f5 e4 fxe4 Nc3 Kf7|2.36|0|rnbq1bnr/pppppkpp/8/8/3Pp3/2N5/PPP2PPP/R1BQKBNR|Black moved its king once early and it sits on f7
Dutch, Leningrad|sideline|d4 f5 g3 Nf6 Bg2 g6|0.60|0|rnbqkb1r/ppppp2p/5np1/5p2/3P4/6P1/PPP1PPBP/RNBQK1NR|
Queen's pawn game|black-awkward-gen|d4 g5 Bxg5 c5 Nf3 Qb6|2.41|0|rnb1kbnr/pp1ppp1p/1q6/2p3B1/3P4/5N2/PPP1PPPP/RN1QKB1R|Black brought its queen out early
Queen's pawn game|both-loose-gen|d4 g5 a3 Bg7 c4 d6|1.24|0|rnbqk1nr/ppp1ppbp/3p4/6p1/2PP4/P7/1P2PPPP/RNBQKBNR|
Queen's pawn game|both-loose-gen|d4 g5 a4 g4 e4 d5|1.49|0|rnbqkbnr/ppp1pp1p/8/3p4/P2PP1p1/8/1PP2PPP/RNBQKBNR|
Queen's pawn game|black-awkward-gen|d4 g6 e4 d6 f4 Nf6|0.70|0|rnbqkb1r/ppp1pp1p/3p1np1/8/3PPP2/8/PPP3PP/RNBQKBNR|
Black ...h5 and ...Rh6|awkward|d4 h5 e4 Rh6 Bxh6 Nxh6|3.22|0|rnbqkb2/ppppppp1/7n/7p/3PP3/8/PPP2PPP/RN1QKBNR|Black is down 2 points of material
Queen's pawn game|black-awkward-gen|d4 h6 Nc3 d5 e4 dxe4|0.53|0|rnbqkbnr/ppp1ppp1/7p/8/3Pp3/2N5/PPP2PPP/R1BQKBNR|
Black pawn parade ...h6 ...a6|awkward|d4 h6 e4 a6 Nf3 b5|1.53|0|rnbqkbnr/2ppppp1/p6p/1p6/3PP3/5N2/PPP2PPP/RNBQKB1R|
Irregular opening|both-loose-gen|e3 Nf6 b4 e5 c3 d5|-0.86|0|rnbqkb1r/ppp2ppp/5n2/3pp3/1P6/2P1P3/P2P1PPP/RNBQKBNR|
Irregular opening|white-awkward-gen|e3 Nf6 e4 Nxe4 Nf3 e6|-1.27|0|rnbqkb1r/pppp1ppp/4p3/8/4n3/5N2/PPPP1PPP/RNBQKB1R|
Irregular opening|black-awkward-gen|e3 d5 d4 Bh3 Nxh3 e6|5.93|1|rn1qkbnr/ppp2ppp/4p3/3p4/3P4/4P2N/PPP2PPP/RNBQKB1R|Black is down 3 points of material
Irregular opening|white-awkward-gen|e3 d5 g4 Nc6 Nc3 e5|-1.53|0|r1bqkbnr/ppp2ppp/2n5/3pp3/6P1/2N1P3/PPPP1P1P/R1BQKBNR|
Irregular opening|white-awkward-gen|e3 e5 d3 Nc6 d4 d5|-0.38|0|r1bqkbnr/ppp2ppp/2n5/3pp3/3P4/4P3/PPP2PPP/RNBQKBNR|
Irregular opening|white-awkward-gen|e3 e5 d4 exd4 Bc4 dxe3|-1.10|0|rnbqkbnr/pppp1ppp/8/8/2B5/4p3/PPP2PPP/RNBQK1NR|
Irregular opening|balanced-gen|e3 e5 d4 exd4 exd4 Nf6|0.25|0|rnbqkb1r/pppp1ppp/5n2/8/3P4/8/PPP2PPP/RNBQKBNR|
Irregular opening (White king walks)|white-awkward-gen|e3 e5 f4 Nc6 Kf2 exf4|-2.31|0|r1bqkbnr/pppp1ppp/2n5/8/5p2/4P3/PPPP1KPP/RNBQ1BNR|White moved its king once early and it sits on f2
Irregular opening|balanced-gen|e3 e6 c4 c5 Nf3 Nf6|0.20|0|rnbqkb1r/pp1p1ppp/4pn2/2p5/2P5/4PN2/PP1P1PPP/RNBQKB1R|
Other 1.e4 defence|black-awkward-gen|e4 Na6 Nf3 d6 Bb5+ Bd7|1.15|0|r2qkbnr/pppbpppp/n2p4/1B6/4P3/5N2/PPPP1PPP/RNBQK2R|
Other 1.e4 defence|black-awkward-gen|e4 Na6 d4 b6 c3 c5|1.22|0|r1bqkbnr/p2ppppp/np6/2p5/3PP3/2P5/PP3PPP/RNBQKBNR|
Other 1.e4 defence|both-loose-gen|e4 Nc6 Nf3 d6 h3 Nf6|0.62|0|r1bqkb1r/ppp1pppp/2np1n2/8/4P3/5N1P/PPPP1PP1/RNBQKB1R|
Other 1.e4 defence|balanced-gen|e4 Nc6 d4 d5 e5 f6|0.60|0|r1bqkbnr/ppp1p1pp/2n2p2/3pP3/3P4/8/PPP2PPP/RNBQKBNR|
Other 1.e4 defence|balanced-gen|e4 Nc6 d4 e5 d5 Nb8|0.96|0|rnbqkbnr/pppp1ppp/8/3Pp3/4P3/8/PPP2PPP/RNBQKBNR|Black moved a piece out and back again
Other 1.e4 defence|black-awkward-gen|e4 Nc6 d4 e5 d5 Nce7|0.68|0|r1bqkbnr/ppppnppp/8/3Pp3/4P3/8/PPP2PPP/RNBQKBNR|
Other 1.e4 defence|black-awkward-gen|e4 Nf6 Nc3 c6 Nf3 e6|1.33|0|rnbqkb1r/pp1p1ppp/2p1pn2/8/4P3/2N2N2/PPPP1PPP/R1BQKB1R|
Other 1.e4 defence|black-awkward-gen|e4 a5 Nf3 d6 d4 c6|0.97|0|rnbqkbnr/1p2pppp/2pp4/p7/3PP3/5N2/PPP2PPP/RNBQKB1R|
Black ...a5 and ...Ra6|awkward|e4 a5 d4 Ra6 Bxa6 Nxa6|3.10|0|2bqkbnr/1ppppppp/n7/p7/3PP3/8/PPP2PPP/RNBQK1NR|Black is down 2 points of material
Other 1.e4 defence|black-awkward-gen|e4 b5 Bxb5 a6 Bd3 e5|1.77|0|rnbqkbnr/2pp1ppp/p7/4p3/4P3/3B4/PPPP1PPP/RNBQK1NR|
Sicilian-type|white-awkward-gen|e4 c5 Ba6 Nxa6 Qg4 g6|-5.43|1|r1bqkbnr/pp1ppp1p/n5p1/2p5/4P1Q1/8/PPPP1PPP/RNB1K1NR|White brought its queen out early; White is down 3 points of material
Sicilian-type|white-awkward-gen|e4 c5 Ba6 bxa6 Nf3 d6|-4.61|0|rnbqkbnr/p3pppp/p2p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R|White is down 3 points of material
King steps to e2 early|awkward|e4 c5 Ke2 d6 d3 Nc6|-0.78|0|r1bqkbnr/pp2pppp/2np4/2p5/4P3/3P4/PPP1KPPP/RNBQ1BNR|White moved its king once early and it sits on e2
Sicilian-type|black-awkward-gen|e4 c5 Nc3 Nc6 Nf3 e5|0.29|0|r1bqkbnr/pp1p1ppp/2n5/2p1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R|
Sicilian-type|black-awkward-gen|e4 c5 Nc3 Nc6 Nge2 Nd4|0.26|0|r1bqkbnr/pp1ppppp/8/2p5/3nP3/2N5/PPPPNPPP/R1BQKB1R|
Sicilian, Grand Prix|sideline|e4 c5 Nc3 Nc6 f4 g6|-0.11|0|r1bqkbnr/pp1ppp1p/2n3p1/2p5/4PP2/2N5/PPPP2PP/R1BQKBNR|
Sicilian-type|black-awkward-gen|e4 c5 Nc3 a6 Nf3 Nh6|1.33|0|rnbqkb1r/1p1ppppp/p6n/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R|
Sicilian-type|balanced-gen|e4 c5 Nc3 d6 Nf3 Nc6|0.45|0|r1bqkbnr/pp2pppp/2np4/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R|
Sicilian-type|white-awkward-gen|e4 c5 Nc3 d6 e5 a6|-0.11|0|rnbqkbnr/1p2pppp/p2p4/2p1P3/8/2N5/PPPP1PPP/R1BQKBNR|
Sicilian, Grand Prix vs ...d6|sideline|e4 c5 Nc3 d6 f4 Nc6|0.06|0|r1bqkbnr/pp2pppp/2np4/2p5/4PP2/2N5/PPPP2PP/R1BQKBNR|
Sicilian-type|balanced-gen|e4 c5 Nc3 e6 Nf3 a6|0.36|0|rnbqkbnr/1p1p1ppp/p3p3/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R|
Sicilian-type|balanced-gen|e4 c5 Nc3 e6 g3 Nc6|0.11|0|r1bqkbnr/pp1p1ppp/2n1p3/2p5/4P3/2N3P1/PPPP1P1P/R1BQKBNR|
Sicilian-type|white-awkward-gen|e4 c5 Ne2 Nf6 Nbc3 e5|0.25|0|rnbqkb1r/pp1p1ppp/5n2/2p1p3/4P3/2N5/PPPPNPPP/R1BQKB1R|
Sicilian-type|both-loose-gen|e4 c5 Ne2 Nf6 f3 e6|-0.35|0|rnbqkb1r/pp1p1ppp/4pn2/2p5/4P3/5P2/PPPPN1PP/RNBQKB1R|
Sicilian-type|black-awkward-gen|e4 c5 Nf3 Nc6 Bb5 e5|0.44|0|r1bqkbnr/pp1p1ppp/2n5/1Bp1p3/4P3/5N2/PPPP1PPP/RNBQK2R|
Sicilian, Rossolimo ...e6|mainstream|e4 c5 Nf3 Nc6 Bb5 e6|0.37|0|r1bqkbnr/pp1p1ppp/2n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R|
Sicilian-type (Black king walks)|black-awkward-gen|e4 c5 Nf3 Qa5 Bc4 Kd8|2.63|0|rnbk1bnr/pp1ppppp/8/q1p5/2B1P3/5N2/PPPP1PPP/RNBQK2R|Black moved its king once early and it sits on d8; Black brought its queen out early
Sicilian, O'Kelly|sideline|e4 c5 Nf3 a6 c3 d5|0.47|0|rnbqkbnr/1p2pppp/p7/2pp4/4P3/2P2N2/PP1P1PPP/RNBQKB1R|
Sicilian-type|white-awkward-gen|e4 c5 Nf3 d6 Bc4 Nf6|0.15|0|rnbqkb1r/pp2pppp/3p1n2/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R|
Sicilian-type|balanced-gen|e4 c5 Nf3 d6 Nc3 Nf6|0.49|0|rnbqkb1r/pp2pppp/3p1n2/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R|
Sicilian-type|white-awkward-gen|e4 c5 Nf3 d6 d3 g6|-0.19|0|rnbqkbnr/pp2pp1p/3p2p1/2p5/4P3/3P1N2/PPP2PPP/RNBQKB1R|
Sicilian-type|both-loose-gen|e4 c5 Nf3 d6 d4 Bd7|1.36|0|rn1qkbnr/pp1bpppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R|
Sicilian-type|both-loose-gen|e4 c5 Nf3 d6 d4 Nd7|0.86|0|r1bqkbnr/pp1npppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R|
Sicilian-type|white-awkward-gen|e4 c5 Nf3 d6 d4 Nf6|0.38|0|rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R|
Sicilian-type|balanced-gen|e4 c5 Nf3 e6 Be2 Nc6|0.17|0|r1bqkbnr/pp1p1ppp/2n1p3/2p5/4P3/5N2/PPPPBPPP/RNBQK2R|
Sicilian-type|balanced-gen|e4 c5 Nf3 e6 Nc3 d6|0.51|0|rnbqkbnr/pp3ppp/3pp3/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R|
Sicilian-type|black-awkward-gen|e4 c5 Nf3 e6 c3 d5|0.16|0|rnbqkbnr/pp3ppp/4p3/2pp4/4P3/2P2N2/PP1P1PPP/RNBQKB1R|
Sicilian-type|black-awkward-gen|e4 c5 Nf3 g6 Be2 f6|1.92|0|rnbqkbnr/pp1pp2p/5pp1/2p5/4P3/5N2/PPPPBPPP/RNBQK2R|
Sicilian, Hyperaccelerated Dragon|sideline|e4 c5 Nf3 g6 d4 Bg7|0.77|0|rnbqk1nr/pp1pppbp/6p1/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R|
Sicilian-type|white-awkward-gen|e4 c5 a3 Nc6 Bb5 Nd4|-0.17|0|r1bqkbnr/pp1ppppp/8/1Bp5/3nP3/P7/1PPP1PPP/RNBQK1NR|
Sicilian-type|black-awkward-gen|e4 c5 c3 b5 Bxb5 e6|1.67|0|rnbqkbnr/p2p1ppp/4p3/1Bp5/4P3/2P5/PP1P1PPP/RNBQK1NR|
Sicilian-type|both-loose-gen|e4 c5 c3 d5 Bd3 Bh3|5.59|1|rn1qkbnr/pp2pppp/8/2pp4/4P3/2PB3b/PP1P1PPP/RNBQK1NR|
Sicilian-type|black-awkward-gen|e4 c5 c3 e5 Bc4 Nf6|0.38|0|rnbqkb1r/pp1p1ppp/5n2/2p1p3/2B1P3/2P5/PP1P1PPP/RNBQK1NR|
Sicilian-type|balanced-gen|e4 c5 c3 e5 Bc4 Qc7|0.77|0|rnb1kbnr/ppqp1ppp/8/2p1p3/2B1P3/2P5/PP1P1PPP/RNBQK1NR|Black brought its queen out early
Sicilian-type|balanced-gen|e4 c5 c3 e6 d3 Qc7|0.23|0|rnb1kbnr/ppqp1ppp/4p3/2p5/4P3/2PP4/PP3PPP/RNBQKBNR|Black brought its queen out early
Sicilian-type|black-awkward-gen|e4 c5 c3 e6 d4 cxd4|0.43|0|rnbqkbnr/pp1p1ppp/4p3/8/3pP3/2P5/PP3PPP/RNBQKBNR|
Sicilian-type|white-awkward-gen|e4 c5 c3 e6 f4 d5|-0.11|0|rnbqkbnr/pp3ppp/4p3/2pp4/4PP2/2P5/PP1P2PP/RNBQKBNR|
Sicilian-type|white-awkward-gen|e4 c5 d4 cxd4 Bf4 Nc6|-1.38|0|r1bqkbnr/pp1ppppp/2n5/8/3pPB2/8/PPP2PPP/RN1QKBNR|
Sicilian-type|balanced-gen|e4 c5 d4 cxd4 Nf3 a6|0.32|0|rnbqkbnr/1p1ppppp/p7/8/3pP3/5N2/PPP2PPP/RNBQKB1R|
Sicilian-type|black-awkward-gen|e4 c5 d4 cxd4 Qxd4 d5|1.53|0|rnbqkbnr/pp2pppp/8/3p4/3QP3/8/PPP2PPP/RNB1KBNR|White brought its queen out early
Sicilian-type|white-awkward-gen|e4 c5 d4 cxd4 b3 e5|-1.56|0|rnbqkbnr/pp1p1ppp/8/4p3/3pP3/1P6/P1P2PPP/RNBQKBNR|
Sicilian-type|black-awkward-gen|e4 c5 d4 d5 exd5 cxd4|1.80|0|rnbqkbnr/pp2pppp/8/3P4/3p4/8/PPP2PPP/RNBQKBNR|
Sicilian-type|balanced-gen|e4 c5 d4 e6 d5 d6|0.80|0|rnbqkbnr/pp3ppp/3pp3/2pP4/4P3/8/PPP2PPP/RNBQKBNR|
Sicilian-type|both-loose-gen|e4 c5 g3 g6 Nf3 Bh6|0.35|0|rnbqk1nr/pp1ppp1p/6pb/2p5/4P3/5NP1/PPPP1P1P/RNBQKB1R|
Caro-Kann, Two Knights|sideline|e4 c6 Nc3 d5 Nf3 Bg4|0.35|0|rn1qkbnr/pp2pppp/2p5/3p4/4P1b1/2N2N2/PPPP1PPP/R1BQKB1R|
Caro-Kann-type|balanced-gen|e4 c6 Nf3 d6 c4 e5|0.78|0|rnbqkbnr/pp3ppp/2pp4/4p3/2P1P3/5N2/PP1P1PPP/RNBQKB1R|
Caro-Kann-type|balanced-gen|e4 c6 c3 a6 d4 d5|0.62|0|rnbqkbnr/1p2pppp/p1p5/3p4/3PP3/2P5/PP3PPP/RNBQKBNR|
Caro-Kann-type|both-loose-gen|e4 c6 c4 d5 d3 a5|0.34|0|rnbqkbnr/1p2pppp/2p5/p2p4/2P1P3/3P4/PP3PPP/RNBQKBNR|
Caro-Kann-type|white-awkward-gen|e4 c6 d4 d5 Nc3 Be6|1.04|0|rn1qkbnr/pp2pppp/2p1b3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR|
Caro-Kann-type|black-awkward-gen|e4 c6 d4 d5 Nd2 Qc7|0.61|0|rnb1kbnr/ppq1pppp/2p5/3p4/3PP3/8/PPPN1PPP/R1BQKBNR|Black brought its queen out early
Caro-Kann, Karpov|mainstream|e4 c6 d4 d5 Nd2 dxe4|0.28|0|rnbqkbnr/pp2pppp/2p5/8/3Pp3/8/PPPN1PPP/R1BQKBNR|
Caro-Kann, Fantasy|sideline|e4 c6 d4 d5 f3 e6|0.30|0|rnbqkbnr/pp3ppp/2p1p3/3p4/3PP3/5P2/PPP3PP/RNBQKBNR|
Caro-Kann-type|balanced-gen|e4 c6 d4 d6 Nc3 Nf6|0.96|0|rnbqkb1r/pp2pppp/2pp1n2/8/3PP3/2N5/PPP2PPP/R1BQKBNR|
Caro-Kann-type|black-awkward-gen|e4 c6 d4 f5 exf5 Nf6|2.55|0|rnbqkb1r/pp1pp1pp/2p2n2/5P2/3P4/8/PPP2PPP/RNBQKBNR|
Other 1.e4 defence|black-awkward-gen|e4 d5 exd5 Bf5 Bb5+ Nc6|4.73|0|r2qkbnr/ppp1pppp/2n5/1B1P1b2/8/8/PPPP1PPP/RNBQK1NR|
Scandinavian, Icelandic Gambit|unusual|e4 d5 exd5 Nf6 c4 e6|0.52|0|rnbqkb1r/ppp2ppp/4pn2/3P4/2P5/8/PP1P1PPP/RNBQKBNR|
Scandinavian, Modern|sideline|e4 d5 exd5 Nf6 d4 Nxd5|0.70|0|rnbqkb1r/ppp1pppp/8/3n4/3P4/8/PPP2PPP/RNBQKBNR|
Other 1.e4 defence|black-awkward-gen|e4 d5 exd5 e5 dxe6 fxe6|2.38|0|rnbqkbnr/ppp3pp/4p3/8/8/8/PPPP1PPP/RNBQKBNR|
Other 1.e4 defence|both-loose-gen|e4 d6 d4 Nf6 Qe2 c5|0.13|0|rnbqkb1r/pp2pppp/3p1n2/2p5/3PP3/8/PPP1QPPP/RNB1KBNR|White brought its queen out early
Bishop to a6 offered|awkward|e4 e5 Ba6 bxa6 d4 exd4|-4.12|0|rnbqkbnr/p1pp1ppp/p7/8/3pP3/8/PPP2PPP/RNBQK1NR|
Bishop shuffle Bc4-b3-c4|awkward|e4 e5 Bc4 Nc6 Bb3 Nf6|-0.15|0|r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/1B6/PPPP1PPP/RNBQK1NR|
Open game|balanced-gen|e4 e5 Bc4 Nf6 Nc3 Nxe4|0.13|0|rnbqkb1r/pppp1ppp/8/4p3/2B1n3/2N5/PPPP1PPP/R1BQK1NR|
Open game|balanced-gen|e4 e5 Bc4 c6 d4 d5|0.21|0|rnbqkbnr/pp3ppp/2p5/3pp3/2BPP3/8/PPP2PPP/RNBQK1NR|
Both kings walk|awkward|e4 e5 Ke2 Ke7 d3 d6|0.12|0|rnbq1bnr/ppp1kppp/3p4/4p3/4P3/3P4/PPP1KPPP/RNBQ1BNR|White moved its king once early and it sits on e2; Black moved its king once early and it sits on e7
Vienna, Vienna Gambit declined|sideline|e4 e5 Nc3 Nc6 f4 exf4|-0.40|0|r1bqkbnr/pppp1ppp/2n5/8/4Pp2/2N5/PPPP2PP/R1BQKBNR|
Open game|white-awkward-gen|e4 e5 Nc3 Nf6 Ba6 Nxa6|-5.04|1|r1bqkb1r/pppp1ppp/n4n2/4p3/4P3/2N5/PPPP1PPP/R1BQK1NR|White is down 3 points of material
Open game|balanced-gen|e4 e5 Nc3 Nf6 Bc4 Nc6|-0.07|0|r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR|
Open game|black-awkward-gen|e4 e5 Nc3 Nf6 Nf3 d6|0.48|0|rnbqkb1r/ppp2ppp/3p1n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R|
Open game|balanced-gen|e4 e5 Nc3 Nf6 d4 exd4|-0.19|0|rnbqkb1r/pppp1ppp/5n2/8/3pP3/2N5/PPP2PPP/R1BQKBNR|
Open game|both-loose-gen|e4 e5 Nc3 Nf6 f4 Nc6|1.55|0|r1bqkb1r/pppp1ppp/2n2n2/4p3/4PP2/2N5/PPPP2PP/R1BQKBNR|
Open game|black-awkward-gen|e4 e5 Nc3 Qh4 Nf3 Qf6|2.44|0|rnb1kbnr/pppp1ppp/5q2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R|Black brought its queen out early
Open game|black-awkward-gen|e4 e5 Nc3 c5 f4 d5|1.71|0|rnbqkbnr/pp3ppp/8/2ppp3/4PP2/2N5/PPPP2PP/R1BQKBNR|
Open game|black-awkward-gen|e4 e5 Nc3 h6 f4 Nc6|1.07|0|r1bqkbnr/pppp1pp1/2n4p/4p3/4PP2/2N5/PPPP2PP/R1BQKBNR|
Open game|both-loose-gen|e4 e5 Nf3 Bd6 a4 Nc6|0.41|0|r1bqk1nr/pppp1ppp/2nb4/4p3/P3P3/5N2/1PPP1PPP/RNBQKB1R|
Ruy Lopez, Classical|mainstream|e4 e5 Nf3 Nc6 Bb5 Bc5|0.58|0|r1bqk1nr/pppp1ppp/2n5/1Bb1p3/4P3/5N2/PPPP1PPP/RNBQK2R|
Open game|white-awkward-gen|e4 e5 Nf3 Nc6 Bb5 Nd4|0.50|0|r1bqkbnr/pppp1ppp/8/1B2p3/3nP3/5N2/PPPP1PPP/RNBQK2R|
Ruy Lopez, Cozio-ish|sideline|e4 e5 Nf3 Nc6 Bb5 Nge7|0.49|0|r1bqkb1r/ppppnppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R|
Ruy Lopez, Schliemann|sideline|e4 e5 Nf3 Nc6 Bb5 f5|0.55|0|r1bqkbnr/pppp2pp/2n5/1B2pp2/4P3/5N2/PPPP1PPP/RNBQK2R|
Italian, Hungarian Defence|sideline|e4 e5 Nf3 Nc6 Bc4 Be7|0.43|0|r1bqk1nr/ppppbppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R|
Three Knights|sideline|e4 e5 Nf3 Nc6 Nc3 g6|0.94|0|r1bqkbnr/pppp1p1p/2n3p1/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R|
Open game|white-awkward-gen|e4 e5 Nf3 Nc6 b3 Nf6|-0.32|0|r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/1P3N2/P1PP1PPP/RNBQKB1R|
Open game|white-awkward-gen|e4 e5 Nf3 Nc6 d4 Nxd4|0.56|0|r1bqkbnr/pppp1ppp/8/4p3/3nP3/5N2/PPP2PPP/RNBQKB1R|
Open game|balanced-gen|e4 e5 Nf3 Nc6 d4 d6|0.79|0|r1bqkbnr/ppp2ppp/2np4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R|
Open game|black-awkward-gen|e4 e5 Nf3 Nf6 Nxe5 c6|1.15|0|rnbqkb1r/pp1p1ppp/2p2n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R|
Open game|white-awkward-gen|e4 e5 Nf3 Nf6 b4 Nxe4|-1.36|0|rnbqkb1r/pppp1ppp/8/4p3/1P2n3/5N2/P1PP1PPP/RNBQKB1R|
Open game|white-awkward-gen|e4 e5 Nf3 Nf6 d3 d5|0.12|0|rnbqkb1r/ppp2ppp/5n2/3pp3/4P3/3P1N2/PPP2PPP/RNBQKB1R|
Open game|balanced-gen|e4 e5 Nf3 Nf6 d4 exd4|0.47|0|rnbqkb1r/pppp1ppp/5n2/8/3pP3/5N2/PPP2PPP/RNBQKB1R|
Open game|black-awkward-gen|e4 e5 Nf3 Qe7 Bc4 Nc6|1.06|0|r1b1kbnr/ppppqppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R|Black brought its queen out early
Open game|black-awkward-gen|e4 e5 Nf3 Qe7 Bc4 b5|2.27|0|rnb1kbnr/p1ppqppp/8/1p2p3/2B1P3/5N2/PPPP1PPP/RNBQK2R|Black brought its queen out early
Open game|black-awkward-gen|e4 e5 Nf3 Qe7 Nc3 c5|1.80|0|rnb1kbnr/pp1pqppp/8/2p1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R|Black brought its queen out early
Open game|black-awkward-gen|e4 e5 Nf3 Qe7 Nc3 f6|2.13|0|rnb1kbnr/ppppq1pp/5p2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R|Black brought its queen out early
Open game|black-awkward-gen|e4 e5 Nf3 Qe7 Nc3 g5|3.17|0|rnb1kbnr/ppppqp1p/8/4p1p1/4P3/2N2N2/PPPP1PPP/R1BQKB1R|Black brought its queen out early
Open game|black-awkward-gen|e4 e5 Nf3 Qe7 d4 d5|1.74|0|rnb1kbnr/ppp1qppp/8/3pp3/3PP3/5N2/PPP2PPP/RNBQKB1R|Black brought its queen out early
Open game|black-awkward-gen|e4 e5 Nf3 Qe7 d4 f6|2.08|0|rnb1kbnr/ppppq1pp/5p2/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R|Black brought its queen out early
Elephant Gambit|unusual|e4 e5 Nf3 d5 exd5 Bd6|1.33|0|rnbqk1nr/ppp2ppp/3b4/3Pp3/8/5N2/PPPP1PPP/RNBQKB1R|
Open game|balanced-gen|e4 e5 Nf3 d6 Nc3 c5|0.31|0|rnbqkbnr/pp3ppp/3p4/2p1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R|
Open game|balanced-gen|e4 e5 Nf3 d6 a4 Nf6|0.13|0|rnbqkb1r/ppp2ppp/3p1n2/4p3/P3P3/5N2/1PPP1PPP/RNBQKB1R|
Open game|white-awkward-gen|e4 e5 Nf3 d6 d3 c5|0.10|0|rnbqkbnr/pp3ppp/3p4/2p1p3/4P3/3P1N2/PPP2PPP/RNBQKB1R|
Philidor, Hanham|sideline|e4 e5 Nf3 d6 d4 Nd7|0.60|0|r1bqkbnr/pppn1ppp/3p4/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R|
Philidor Defence|sideline|e4 e5 Nf3 d6 d4 Nf6|0.50|0|rnbqkb1r/ppp2ppp/3p1n2/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R|
Latvian Gambit|unusual|e4 e5 Nf3 f5 Nxe5 Qf6|1.57|0|rnb1kbnr/pppp2pp/5q2/4Np2/4P3/8/PPPP1PPP/RNBQKB1R|Black brought its queen out early
King's Knight, Damiano|unusual|e4 e5 Nf3 f6 Nxe5 fxe5|3.09|0|rnbqkbnr/pppp2pp/8/4p3/4P3/8/PPPP1PPP/RNBQKB1R|White is down 2 points of material
Open game (Black king walks)|black-awkward-gen|e4 e5 Nf3 g5 d4 Ke7|4.37|0|rnbq1bnr/ppppkp1p/8/4p1p1/3PP3/5N2/PPP2PPP/RNBQKB1R|Black moved its king once early and it sits on e7
Open game|black-awkward-gen|e4 e5 Nf3 h6 Nxe5 d6|1.92|0|rnbqkbnr/ppp2pp1/3p3p/4N3/4P3/8/PPPP1PPP/RNBQKB1R|
Open game|white-awkward-gen|e4 e5 Nh3 d5 exd5 Bxh3|-1.01|0|rn1qkbnr/ppp2ppp/8/3Pp3/8/7b/PPPP1PPP/RNBQKB1R|
Early queen raid Qf3|awkward|e4 e5 Qf3 Nc6 Bc4 Nf6|-0.19|0|r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR|White brought its queen out early
Queen out and back Qd1-h5-d1|awkward|e4 e5 Qh5 Nc6 Qd1 Nf6|-1.02|0|r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/8/PPPP1PPP/RNBQKBNR|White brought its queen out early; White moved a piece out and back again
Greco-style queen hunt|awkward|e4 e5 Qh5 g6 Qxe5+ Qe7|4.53|0|rnb1kbnr/ppppqp1p/6p1/4Q3/4P3/8/PPPP1PPP/RNB1KBNR|White brought its queen out early; Black brought its queen out early
Open game|white-awkward-gen|e4 e5 b4 Bxb4 Nf3 d6|-1.64|0|rnbqk1nr/ppp2ppp/3p4/4p3/1b2P3/5N2/P1PP1PPP/RNBQKB1R|
Open game|white-awkward-gen|e4 e5 c4 Bc5 g3 h5|-0.62|0|rnbqk1nr/pppp1pp1/8/2b1p2p/2P1P3/6P1/PP1P1P1P/RNBQKBNR|
Open game|black-awkward-gen|e4 e5 d4 Bc5 dxc5 Nf6|5.45|1|rnbqk2r/pppp1ppp/5n2/2P1p3/4P3/8/PPP2PPP/RNBQKBNR|Black is down 3 points of material
Open game|black-awkward-gen|e4 e5 d4 Qe7 dxe5 f5|2.72|0|rnb1kbnr/ppppq1pp/8/4Pp2/4P3/8/PPP2PPP/RNBQKBNR|Black brought its queen out early
Open game|white-awkward-gen|e4 e5 f4 Bc5 Qf3 exf4|-0.61|0|rnbqk1nr/pppp1ppp/8/2b5/4Pp2/5Q2/PPPP2PP/RNB1KBNR|White brought its queen out early
King's Gambit, Falkbeer|sideline|e4 e5 f4 d5 exd5 e4|0.54|0|rnbqkbnr/ppp2ppp/8/3P4/4pP2/8/PPPP2PP/RNBQKBNR|
French-type|black-awkward-gen|e4 e6 Nc3 Ba3 bxa3 Nf6|5.47|1|rnbqk2r/pppp1ppp/4pn2/8/4P3/P1N5/P1PP1PPP/R1BQKBNR|Black is down 3 points of material
French-type|black-awkward-gen|e4 e6 Nc3 Bd6 d4 Be7|1.41|0|rnbqk1nr/ppppbppp/4p3/8/3PP3/2N5/PPP2PPP/R1BQKBNR|
French-type|balanced-gen|e4 e6 Nc3 c5 Nf3 Nc6|0.44|0|r1bqkbnr/pp1p1ppp/2n1p3/2p5/4P3/2N2N2/PPPP1PPP/R1BQKB1R|
French-type|white-awkward-gen|e4 e6 Nc3 d5 Nb1 dxe4|-1.13|0|rnbqkbnr/ppp2ppp/4p3/8/4p3/8/PPPP1PPP/RNBQKBNR|White moved a piece out and back again
French-type|black-awkward-gen|e4 e6 Nf3 Be7 h4 d5|0.24|0|rnbqk1nr/ppp1bppp/4p3/3p4/4P2P/5N2/PPPP1PP1/RNBQKB1R|
French-type|black-awkward-gen|e4 e6 Nf3 c5 d4 e5|3.42|0|rnbqkbnr/pp1p1ppp/8/2p1p3/3PP3/5N2/PPP2PPP/RNBQKB1R|
French-type|white-awkward-gen|e4 e6 Nf3 d5 e5 c5|0.12|0|rnbqkbnr/pp3ppp/4p3/2ppP3/8/5N2/PPPP1PPP/RNBQKB1R|
French-type|white-awkward-gen|e4 e6 Nf3 d5 exd5 exd5|0.13|0|rnbqkbnr/ppp2ppp/8/3p4/8/5N2/PPPP1PPP/RNBQKB1R|
French-type|white-awkward-gen|e4 e6 c3 c5 Ba6 Nxa6|-4.82|0|r1bqkbnr/pp1p1ppp/n3p3/2p5/4P3/2P5/PP1P1PPP/RNBQK1NR|White is down 3 points of material
French-type|white-awkward-gen|e4 e6 c4 e5 Nf3 Nf6|0.39|0|rnbqkb1r/pppp1ppp/5n2/4p3/2P1P3/5N2/PP1P1PPP/RNBQKB1R|
King's Indian Attack vs French|sideline|e4 e6 d3 d5 Nd2 Nf6|-0.18|0|rnbqkb1r/ppp2ppp/4pn2/3p4/4P3/3P4/PPPN1PPP/R1BQKBNR|
French-type|black-awkward-gen|e4 e6 d4 Ba3 Nxa3 d5|6.10|1|rnbqk1nr/ppp2ppp/4p3/3p4/3PP3/N7/PPP2PPP/R1BQKBNR|Black is down 3 points of material
French-type|black-awkward-gen|e4 e6 d4 Ba3 Nxa3 d6|6.13|1|rnbqk1nr/ppp2ppp/3pp3/8/3PP3/N7/PPP2PPP/R1BQKBNR|Black is down 3 points of material
French-type|black-awkward-gen|e4 e6 d4 Bb4+ c3 Be7|1.09|0|rnbqk1nr/ppppbppp/4p3/8/3PP3/2P5/PP3PPP/RNBQKBNR|
French-type|black-awkward-gen|e4 e6 d4 Nc6 Nf3 d6|0.98|0|r1bqkbnr/ppp2ppp/2npp3/8/3PP3/5N2/PPP2PPP/RNBQKB1R|
Black queen to h4 early|awkward|e4 e6 d4 Qh4 Nc3 Bb4|1.65|0|rnb1k1nr/pppp1ppp/4p3/8/1b1PP2q/2N5/PPP2PPP/R1BQKBNR|Black brought its queen out early
French-type|white-awkward-gen|e4 e6 d4 a6 b4 Bxb4+|-0.51|0|rnbqk1nr/1ppp1ppp/p3p3/8/1b1PP3/8/P1P2PPP/RNBQKBNR|
French-type|both-loose-gen|e4 e6 d4 a6 g4 d5|-0.06|0|rnbqkbnr/1pp2ppp/p3p3/3p4/3PP1P1/8/PPP2P1P/RNBQKBNR|
French-type|balanced-gen|e4 e6 d4 c5 Ne2 d5|0.35|0|rnbqkbnr/pp3ppp/4p3/2pp4/3PP3/8/PPP1NPPP/RNBQKB1R|
French-type (Black king walks)|black-awkward-gen|e4 e6 d4 c5 d5 f6|2.13|0|rnbqkbnr/pp1p2pp/4pp2/2pP4/4P3/8/PPP2PPP/RNBQKBNR|
French-type|white-awkward-gen|e4 e6 d4 d5 Ba6 bxa6|-4.05|0|rnbqkbnr/p1p2ppp/p3p3/3p4/3PP3/8/PPP2PPP/RNBQK1NR|White is down 3 points of material
French-type (White king walks)|white-awkward-gen|e4 e6 d4 d5 Ke2 dxe4|-1.95|0|rnbqkbnr/ppp2ppp/4p3/8/3Pp3/8/PPP1KPPP/RNBQ1BNR|White moved its king once early and it sits on e2
French, Tarrasch Closed|sideline|e4 e6 d4 d5 Nd2 Nf6|0.59|0|rnbqkb1r/ppp2ppp/4pn2/3p4/3PP3/8/PPPN1PPP/R1BQKBNR|
French-type|balanced-gen|e4 e6 d4 d5 e5 Ne7|0.48|0|rnbqkb1r/ppp1nppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR|
French-type (Black king walks)|black-awkward-gen|e4 e6 g3 c5 c3 Nc6|0.06|0|r1bqkbnr/pp1p1ppp/2n1p3/2p5/4P3/2P3P1/PP1P1P1P/RNBQKBNR|
Other 1.e4 defence|both-loose-gen|e4 f5 d3 d6 Nf3 a6|0.85|0|rnbqkbnr/1pp1p1pp/p2p4/5p2/4P3/3P1N2/PPP2PPP/RNBQKB1R|
Other 1.e4 defence|black-awkward-gen|e4 f5 exf5 Nf6 d4 Nc6|2.19|0|r1bqkb1r/ppppp1pp/2n2n2/5P2/3P4/8/PPP2PPP/RNBQKBNR|
Other 1.e4 defence|black-awkward-gen|e4 g5 Nc3 d5 Nxd5 Nf6|1.92|0|rnbqkb1r/ppp1pp1p/5n2/3N2p1/4P3/8/PPPP1PPP/R1BQKBNR|
Modern, Averbakh|sideline|e4 g6 d4 Bg7 c4 d6|0.58|0|rnbqk1nr/ppp1ppbp/3p2p1/8/2PPP3/8/PP3PPP/RNBQKBNR|
Other 1.e4 defence|black-awkward-gen|e4 g6 h3 c5 d4 cxd4|-0.17|0|rnbqkbnr/pp1ppp1p/6p1/8/3pP3/7P/PPP2PP1/RNBQKBNR|
Other 1.e4 defence|both-loose-gen|e4 h5 a3 Rh6 c4 f5|3.75|0|rnbqkbn1/ppppp1p1/7r/5p1p/2P1P3/P7/1P1P1PPP/RNBQKBNR|
Other 1.e4 defence|black-awkward-gen|e4 h6 Nf3 Na6 h3 e6|1.11|0|r1bqkbnr/pppp1pp1/n3p2p/8/4P3/5N1P/PPPP1PP1/RNBQKB1R|
Irregular opening|white-awkward-gen|f3 Nc6 d4 e6 b3 Qh4+|-2.20|0|r1b1kbnr/pppp1ppp/2n1p3/8/3P3q/1P3P2/P1P1P1PP/RNBQKBNR|Black brought its queen out early
Irregular opening (White king walks)|white-awkward-gen|f3 d5 b4 e5 h4 Bxb4|-3.15|0|rnbqk1nr/ppp2ppp/8/3pp3/1b5P/5P2/P1PPP1P1/RNBQKBNR|
Both sides loosen: f3 and ...f6|both-loose-gen|f3 f6 e4 e5 Nh3 Nc6|-0.13|0|r1bqkbnr/pppp2pp/2n2p2/4p3/4P3/5P1N/PPPP2PP/RNBQKB1R|
Irregular opening|both-loose-gen|f4 Nf6 b3 d6 d4 e5|-0.12|0|rnbqkb1r/ppp2ppp/3p1n2/4p3/3P1P2/1P6/P1P1P1PP/RNBQKBNR|
Irregular opening|white-awkward-gen|f4 d5 e3 a6 b3 c5|-0.26|0|rnbqkbnr/1p2pppp/p7/2pp4/5P2/1P2P3/P1PP2PP/RNBQKBNR|
Bird's, From Gambit|unusual|f4 e5 fxe5 d6 exd6 Bxd6|0.30|0|rnbqk1nr/ppp2ppp/3b4/8/8/8/PPPPP1PP/RNBQKBNR|
Irregular opening|white-awkward-gen|g3 d5 Bg2 e5 d4 exd4|-0.29|0|rnbqkbnr/ppp2ppp/8/3p4/3p4/6P1/PPP1PPBP/RNBQK1NR|
Irregular opening|both-loose-gen|g3 h5 d4 d5 c4 c6|0.37|0|rnbqkbnr/pp2ppp1/2p5/3p3p/2PP4/6P1/PP2PP1P/RNBQKBNR|
Grob Attack|unusual|g4 d5 Bg2 Bxg4 c4 c6|-1.51|0|rn1qkbnr/pp2pppp/2p5/3p4/2P3b1/8/PP1PPPBP/RNBQK1NR|
Irregular opening|white-awkward-gen|g4 d5 e4 dxe4 Bg2 Nc6|-1.45|0|r1bqkbnr/ppp1pppp/2n5/8/4p1P1/8/PPPP1PBP/RNBQK1NR|
White pawn parade h4 g4|awkward|h4 d5 g4 e5 g5 Nc6|-1.64|0|r1bqkbnr/ppp2ppp/2n5/3pp1P1/7P/8/PPPPPP2/RNBQKBNR|
Both sides rim knights|both-loose-gen|Na3 Na6 Nc4 Nc5 e3 e6 Nf3 Nf6|0.21|0|r1bqkb1r/pppp1ppp/4pn2/2n5/2N5/4PN2/PPPP1PPP/R1BQKB1R|
White knight to a3 and c4|awkward|Na3 d5 Nc4 dxc4 e3 Nf6 Bxc4 e6|-3.97|0|rnbqkb1r/ppp2ppp/4pn2/8/2B5/4P3/PPPP1PPP/R1BQK1NR|White is down 2 points of material
Irregular opening|white-awkward-gen|Na3 e5 e4 Nc6 Ne2 Bxa3 Ng3 Bc5|-4.26|0|r1bqk1nr/pppp1ppp/2n5/2b1p3/4P3/6N1/PPPP1PPP/R1BQKB1R|White is down 3 points of material
Irregular opening|black-awkward-gen|Nc3 Nf6 e4 e5 Nf3 Nc6 Bb5 Nh5|1.66|0|r1bqkb1r/pppp1ppp/2n5/1B2p2n/4P3/2N2N2/PPPP1PPP/R1BQK2R|
Irregular opening|both-loose-gen|Nc3 c6 d3 a5 a4 d5 g4 Bxg4|-2.14|0|rn1qkbnr/1p2pppp/2p5/p2p4/P5b1/2NP4/1PP1PP1P/R1BQKBNR|
Knight out and back Nb1-c3-b1|awkward|Nc3 e5 Nb1 d5 d4 exd4 Qxd4 Nc6|-1.24|0|r1bqkbnr/ppp2ppp/2n5/3p4/3Q4/8/PPP1PPPP/RNB1KBNR|White moved a piece out and back again
Irregular opening|white-awkward-gen|Nc3 e5 Nf3 Nc6 a3 f5 b4 e4|-0.61|0|r1bqkbnr/pppp2pp/2n5/5p2/1P2p3/P1N2N2/2PPPPPP/R1BQKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 Nf6 Nd4 e5 Nb3 d5 g3 Be7|-1.02|0|rnbqk2r/ppp1bppp/5n2/3pp3/8/1N4P1/PPPPPP1P/RNBQKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 Nf6 Ng1 d5 Nf3 Bg4 Nd4 e5|-1.50|0|rn1qkb1r/ppp2ppp/5n2/3pp3/3N2b1/8/PPPPPPPP/RNBQKB1R|
Reti/king's-knight opening (Black king walks)|white-awkward-gen|Nf3 Nf6 Ng5 e5 Nxf7 Kxf7 e4 d5|-3.91|0|rnbq1b1r/ppp2kpp/5n2/3pp3/4P3/8/PPPP1PPP/RNBQKB1R|Black moved its king once early and it sits on f7; White is down 2 points of material
Reti/king's-knight opening|white-awkward-gen|Nf3 Nf6 c3 c5 d4 e6 e4 Nxe4|-0.83|0|rnbqkb1r/pp1p1ppp/4p3/2p5/3Pn3/2P2N2/PP3PPP/RNBQKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 Nf6 c3 e6 d3 c5 Qb3 Nc6|-0.47|0|r1bqkb1r/pp1p1ppp/2n1pn2/2p5/8/1QPP1N2/PP2PPPP/RNB1KB1R|
Reti/king's-knight opening|black-awkward-gen|Nf3 Nf6 c4 c5 g3 g5 Nxg5 d5|1.74|0|rnbqkb1r/pp2pp1p/5n2/2pp2N1/2P5/6P1/PP1PPP1P/RNBQKB1R|
Reti/king's-knight opening|balanced-gen|Nf3 Nf6 c4 c6 e3 g6 Be2 Bg7|0.35|0|rnbqk2r/pp1pppbp/2p2np1/8/2P5/4PN2/PP1PBPPP/RNBQK2R|
Reti/king's-knight opening|white-awkward-gen|Nf3 Nf6 c4 e6 d4 d5 g3 Be7|0.35|0|rnbqk2r/ppp1bppp/4pn2/3p4/2PP4/5NP1/PP2PP1P/RNBQKB1R|
Reti/king's-knight opening|balanced-gen|Nf3 Nf6 c4 g6 d4 Bg7 Qc2 O-O|-0.02|0|rnbq1rk1/ppppppbp/5np1/8/2PP4/5N2/PPQ1PPPP/RNB1KB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 Nf6 d3 d5 a4 Nc6 b4 Nxb4|-1.45|0|r1bqkb1r/ppp1pppp/5n2/3p4/Pn6/3P1N2/2P1PPPP/RNBQKB1R|
Reti/king's-knight opening|black-awkward-gen|Nf3 Nf6 d4 Nd5 e4 Nc3 Nxc3 d5|6.45|1|rnbqkb1r/ppp1pppp/8/3p4/3PP3/2N2N2/PPP2PPP/R1BQKB1R|Black is down 3 points of material
Reti/king's-knight opening|black-awkward-gen|Nf3 Nf6 d4 a6 c4 e6 Qc2 c5|0.13|0|rnbqkb1r/1p1p1ppp/p3pn2/2p5/2PP4/5N2/PPQ1PPPP/RNB1KB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 Nf6 d4 d5 Ng5 Bg4 h3 Bf5|-0.33|0|rn1qkb1r/ppp1pppp/5n2/3p1bN1/3P4/7P/PPP1PPP1/RNBQKB1R|
Reti/king's-knight opening|both-loose-gen|Nf3 Nf6 d4 h6 g3 c6 c3 Nd5|0.92|0|rnbqkb1r/pp1pppp1/2p4p/3n4/3P4/2P2NP1/PP2PP1P/RNBQKB1R|
Reti/king's-knight opening|balanced-gen|Nf3 c5 c4 g6 Nc3 Bg7 h3 Nc6|-0.08|0|r1bqk1nr/pp1pppbp/2n3p1/2p5/2P5/2N2N1P/PP1PPPP1/R1BQKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 c5 e4 d6 c3 Nf6 Bd3 Nc6|0.05|0|r1bqkb1r/pp2pppp/2np1n2/2p5/4P3/2PB1N2/PP1P1PPP/RNBQK2R|
Reti/king's-knight opening|white-awkward-gen|Nf3 c5 e4 e6 Ng5 Qxg5 d4 Qd8|-3.73|0|rnbqkbnr/pp1p1ppp/4p3/2p5/3PP3/8/PPP2PPP/RNBQKB1R|Black brought its queen out early; Black moved a piece out and back again; White is down 3 points of material
Reti/king's-knight opening|black-awkward-gen|Nf3 c6 d4 Nf6 c4 g6 Qc2 Qa5+|0.57|0|rnb1kb1r/pp1ppp1p/2p2np1/q7/2PP4/5N2/PPQ1PPPP/RNB1KB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 d5 Ne5 f6 Nf3 e5 a3 Be6|-0.82|0|rn1qkbnr/ppp3pp/4bp2/3pp3/8/P4N2/1PPPPPPP/RNBQKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 d5 Ng5 e5 d3 Nf6 Nf3 Qd6|-0.86|0|rnb1kb1r/ppp2ppp/3q1n2/3pp3/8/3P1N2/PPP1PPPP/RNBQKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 d5 Nh4 e5 c3 Qxh4 d4 exd4|-4.97|0|rnb1kbnr/ppp2ppp/8/3p4/3p3q/2P5/PP2PPPP/RNBQKB1R|Black brought its queen out early
Reti/king's-knight opening|black-awkward-gen|Nf3 d5 c3 c5 d4 Nf6 dxc5 g6|0.49|0|rnbqkb1r/pp2pp1p/5np1/2Pp4/8/2P2N2/PP2PPPP/RNBQKB1R|
Reti, Slav setup|sideline|Nf3 d5 c4 c6 b3 Nf6 g3 Bf5|-0.06|0|rn1qkb1r/pp2pppp/2p2n2/3p1b2/2P5/1P3NP1/P2PPP1P/RNBQKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 d5 c4 d4 b4 f6 a3 g5|0.24|0|rnbqkbnr/ppp1p2p/5p2/6p1/1PPp4/P4N2/3PPPPP/RNBQKB1R|
Reti/king's-knight opening|both-loose-gen|Nf3 d5 d4 Bf5 Ne5 c5 e4 Bd7|2.74|0|rn1qkbnr/pp1bpppp/8/2ppN3/3PP3/8/PPP2PPP/RNBQKB1R|
Reti/king's-knight opening|black-awkward-gen|Nf3 d5 d4 Bh3 gxh3 c5 Bg2 Nc6|5.32|1|r2qkbnr/pp2pppp/2n5/2pp4/3P4/5N1P/PPP1PPBP/RNBQK2R|Black is down 3 points of material
Reti/king's-knight opening|white-awkward-gen|Nf3 d5 d4 Nf6 Bh6 gxh6 Nc3 Bg7|-4.85|0|rnbqk2r/ppp1ppbp/5n1p/3p4/3P4/2N2N2/PPP1PPPP/R2QKB1R|White is down 3 points of material
Reti/king's-knight opening|white-awkward-gen|Nf3 d5 d4 Nf6 c4 c5 cxd5 cxd4|0.53|0|rnbqkb1r/pp2pppp/5n2/3P4/3p4/5N2/PP2PPPP/RNBQKB1R|
Reti/king's-knight opening|balanced-gen|Nf3 d5 d4 c5 Bf4 cxd4 c3 Qb6|0.32|0|rnb1kbnr/pp2pppp/1q6/3p4/3p1B2/2P2N2/PP2PPPP/RN1QKB1R|
Reti/king's-knight opening (White king walks)|white-awkward-gen|Nf3 d5 d4 c6 c4 e6 e3 Nf6|0.31|0|rnbqkb1r/pp3ppp/2p1pn2/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R|
Reti/king's-knight opening|black-awkward-gen|Nf3 d5 d4 c6 e3 Bf5 Bd3 e6|-0.01|0|rn1qkbnr/pp3ppp/2p1p3/3p1b2/3P4/3BPN2/PPP2PPP/RNBQK2R|
Reti/king's-knight opening|balanced-gen|Nf3 d5 d4 e6 c4 c5 e3 a6|0.24|0|rnbqkbnr/1p3ppp/p3p3/2pp4/2PP4/4PN2/PP3PPP/RNBQKB1R|
Reti/king's-knight opening|balanced-gen|Nf3 d5 d4 e6 c4 dxc4 Nc3 Bb4|0.22|0|rnbqk1nr/ppp2ppp/4p3/8/1bpP4/2N2N2/PP2PPPP/R1BQKB1R|
Reti/king's-knight opening|black-awkward-gen|Nf3 d5 d4 e6 c4 dxc4 e4 a6|1.06|0|rnbqkbnr/1pp2ppp/p3p3/8/2pPP3/5N2/PP3PPP/RNBQKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 d5 e3 Bf5 c4 e6 Ng1 d4|-0.45|0|rn1qkbnr/ppp2ppp/4p3/5b2/2Pp4/4P3/PP1P1PPP/RNBQKBNR|White moved a piece out and back again
Reti/king's-knight opening|black-awkward-gen|Nf3 d5 e3 e6 c4 a6 d4 Ba3|5.77|1|rnbqk1nr/1pp2ppp/p3p3/3p4/2PP4/b3PN2/PP3PPP/RNBQKB1R|
Reti/king's-knight opening|black-awkward-gen|Nf3 d5 e3 e6 d4 Nf6 c4 Be7|0.05|0|rnbqk2r/ppp1bppp/4pn2/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 d5 e4 dxe4 Ng5 Bf5 Qe2 Nc6|-2.12|0|r2qkbnr/ppp1pppp/2n5/5bN1/4p3/8/PPPPQPPP/RNB1KB1R|
Reti, King's Indian Attack setup|sideline|Nf3 d5 g3 Nf6 Bg2 g6 O-O Bg7|0.20|0|rnbqk2r/ppp1ppbp/5np1/3p4/8/5NP1/PPPPPPBP/RNBQ1RK1|
Reti/king's-knight opening (Black king walks)|black-awkward-gen|Nf3 d5 g3 Nf6 d4 c5 c4 Kd7|2.31|0|rnbq1b1r/pp1kpppp/5n2/2pp4/2PP4/5NP1/PP2PP1P/RNBQKB1R|Black moved its king once early and it sits on d7
Reti/king's-knight opening|balanced-gen|Nf3 d5 g3 c5 Bg2 Nc6 d4 Nf6|0.38|0|r1bqkb1r/pp2pppp/2n2n2/2pp4/3P4/5NP1/PPP1PPBP/RNBQK2R|
Reti/king's-knight opening|balanced-gen|Nf3 d5 g3 c6 b3 Bg4 Bb2 e6|0.05|0|rn1qkbnr/pp3ppp/2p1p3/3p4/6b1/1P3NP1/PBPPPP1P/RN1QKB1R|
Reti/king's-knight opening|balanced-gen|Nf3 d5 g3 c6 c4 Bf5 Qb3 Qb6|0.30|0|rn2kbnr/pp2pppp/1qp5/3p1b2/2P5/1Q3NP1/PP1PPP1P/RNB1KB1R|
Reti/king's-knight opening|black-awkward-gen|Nf3 d5 g3 g6 Bg2 h6 Ne5 c5|0.23|0|rnbqkbnr/pp2pp2/6pp/2ppN3/8/6P1/PPPPPPBP/RNBQK2R|
Reti/king's-knight opening|balanced-gen|Nf3 e6 c4 c5 g3 Nc6 Bg2 e5|0.57|0|r1bqkbnr/pp1p1ppp/2n5/2p1p3/2P5/5NP1/PP1PPPBP/RNBQK2R|
Reti/king's-knight opening|white-awkward-gen|Nf3 e6 e4 d5 d3 dxe4 Nfd2 exd3|-0.92|0|rnbqkbnr/ppp2ppp/4p3/8/8/3p4/PPPN1PPP/RNBQKB1R|
Reti/king's-knight opening|balanced-gen|Nf3 e6 g3 d5 c4 Nf6 Bg2 c5|0.35|0|rnbqkb1r/pp3ppp/4pn2/2pp4/2P5/5NP1/PP1PPPBP/RNBQK2R|
Reti/king's-knight opening|balanced-gen|Nf3 e6 g3 d5 d4 c5 Bg2 cxd4|0.23|0|rnbqkbnr/pp3ppp/4p3/3p4/3p4/5NP1/PPP1PPBP/RNBQK2R|
Irregular opening|white-awkward-gen|Nh3 Nc6 g3 e5 Bg2 d5 Ng1 Nf6|-1.17|0|r1bqkb1r/ppp2ppp/2n2n2/3pp3/8/6P1/PPPPPPBP/RNBQK1NR|White moved a piece out and back again
Irregular opening|white-awkward-gen|Nh3 Nf6 f4 b6 d3 d5 e4 dxe4|-0.98|0|rnbqkb1r/p1p1pppp/1p3n2/8/4pP2/3P3N/PPP3PP/RNBQKB1R|
Irregular opening|both-loose-gen|Nh3 d5 e3 Nc6 Bd3 Bxh3 e4 Nf6|-2.90|0|r2qkb1r/ppp1pppp/2n2n2/3p4/4P3/3B3b/PPPP1PPP/RNBQK2R|White is down 3 points of material
Irregular opening|both-loose-gen|Nh3 h6 g3 e5 e3 g5 Bd3 Nc6|-1.29|0|r1bqkbnr/pppp1p2/2n4p/4p1p1/8/3BP1PN/PPPP1P1P/RNBQK2R|
White rook lift Ra3|awkward|a4 d5 Ra3 e5 Rg3 Nf6 d3 Nc6|-2.01|0|r1bqkb1r/ppp2ppp/2n2n2/3pp3/P7/3P2R1/1PP1PPPP/1NBQKBNR|
Irregular opening|white-awkward-gen|a4 e5 d4 exd4 a5 Nf6 h3 c5|-1.75|0|rnbqkb1r/pp1p1ppp/5n2/P1p5/3p4/7P/1PP1PPP1/RNBQKBNR|
Nimzo-Larsen, ...d5 ...c5|sideline|b3 d5 Bb2 c5 e3 Nc6 Bb5 Bd7|0.18|0|r2qkbnr/pp1bpppp/2n5/1Bpp4/8/1P2P3/PBPP1PPP/RN1QK1NR|
Irregular opening|white-awkward-gen|b3 e5 Bb2 Nc6 c4 Nf6 Nf3 e4|-0.32|0|r1bqkb1r/pppp1ppp/2n2n2/8/2P1p3/1P3N2/PB1PPPPP/RN1QKB1R|
Irregular opening|both-loose-gen|b3 e6 Nh3 e5 c4 Qf6 Nc3 Nh6|0.83|0|rnb1kb1r/pppp1ppp/5q1n/4p3/2P5/1PN4N/P2PPPPP/R1BQKB1R|Black brought its queen out early
Sokolsky|unusual|b4 e5 Bb2 Bxb4 Bxe5 Nf6 Nf3 O-O|-0.39|0|rnbq1rk1/pppp1ppp/5n2/4B3/1b6/5N2/P1PPPPPP/RN1QKB1R|
Irregular opening|white-awkward-gen|c3 Nf6 b3 e5 c4 d5 cxd5 Qxd5|-0.48|0|rnb1kb1r/ppp2ppp/5n2/3qp3/8/1P6/P2PPPPP/RNBQKBNR|
Irregular opening|white-awkward-gen|c3 e5 d4 e4 Bf4 c6 f3 f5|0.24|0|rnbqkbnr/pp1p2pp/2p5/5p2/3PpB2/2P2P2/PP2P1PP/RN1QKBNR|
Irregular opening|both-loose-gen|c3 e5 e4 d5 Nf3 a6 Qe2 dxe4|-0.52|0|rnbqkbnr/1pp2ppp/p7/4p3/4p3/2P2N2/PP1PQPPP/RNB1KB1R|
English, Mikenas|sideline|c4 Nf6 Nc3 e6 e4 d5 e5 d4|0.28|0|rnbqkb1r/ppp2ppp/4pn2/4P3/2Pp4/2N5/PP1P1PPP/R1BQKBNR|
English-type (Black king walks)|both-loose-gen|c4 c5 Nc3 Nf6 Nf3 Nc6 d3 e6|-0.22|0|r1bqkb1r/pp1p1ppp/2n1pn2/2p5/2P5/2NP1N2/PP2PPPP/R1BQKB1R|
English-type|white-awkward-gen|c4 c5 Nf3 Nf6 g3 Nc6 h3 e5|-0.76|0|r1bqkb1r/pp1p1ppp/2n2n2/2p1p3/2P5/5NPP/PP1PPP2/RNBQKB1R|
English-type|white-awkward-gen|c4 c5 g3 Nc6 Bg2 g6 e4 d6|-0.33|0|r1bqkbnr/pp2pp1p/2np2p1/2p5/2P1P3/6P1/PP1P1PBP/RNBQK1NR|
English-type|black-awkward-gen|c4 d5 d4 Na6 cxd5 Nf6 Nf3 Nxd5|1.88|0|r1bqkb1r/ppp1pppp/n7/3n4/3P4/5N2/PP2PPPP/RNBQKB1R|
English-type|both-loose-gen|c4 e5 Na3 Nc6 Nb5 f5 d3 Nf6|-0.56|0|r1bqkb1r/pppp2pp/2n2n2/1N2pp2/2P5/3P4/PP2PPPP/R1BQKBNR|
English, Reversed Sicilian|mainstream|c4 e5 Nc3 Nf6 Nf3 Nc6 g3 Bb4|0.16|0|r1bqk2r/pppp1ppp/2n2n2/4p3/1bP5/2N2NP1/PP1PPP1P/R1BQKB1R|
English-type|balanced-gen|c4 e5 Nc3 Nf6 g3 Bb4 Nf3 Bxc3|0.11|0|rnbqk2r/pppp1ppp/5n2/4p3/2P5/2b2NP1/PP1PPP1P/R1BQKB1R|
English-type|balanced-gen|c4 e5 Nc3 Nf6 g3 c6 Nf3 d6|0.41|0|rnbqkb1r/pp3ppp/2pp1n2/4p3/2P5/2N2NP1/PP1PPP1P/R1BQKB1R|
English-type|both-loose-gen|c4 e5 d3 Bb4+ Bd2 a5 a3 b5|5.19|1|rnbqk1nr/2pp1ppp/8/pp2p3/1bP5/P2P4/1P1BPPPP/RN1QKBNR|
English-type|white-awkward-gen|c4 e5 d3 Nc6 Nf3 Nf6 Bg5 h6|-0.24|0|r1bqkb1r/pppp1pp1/2n2n1p/4p1B1/2P5/3P1N2/PP2PPPP/RN1QKB1R|
English-type|black-awkward-gen|c4 e5 d3 Nh6 Nf3 d6 e4 Qd7|0.94|0|rnb1kb1r/pppq1ppp/3p3n/4p3/2P1P3/3P1N2/PP3PPP/RNBQKB1R|
English-type (Black king walks)|both-loose-gen|c4 e5 f4 d6 Qc2 exf4 Qe4+ Kd7|0.38|0|rnbq1bnr/pppk1ppp/3p4/8/2P1Qp2/8/PP1PP1PP/RNB1KBNR|White brought its queen out early; Black moved its king once early and it sits on d7
Indian-type|white-awkward-gen|d4 Nf6 Be3 e6 g3 d5 Qc1 c5|-0.63|0|rnbqkb1r/pp3ppp/4pn2/2pp4/3P4/4B1P1/PPP1PP1P/RNQ1KBNR|
Indian-type (White king walks)|both-loose-gen|d4 Nf6 Bf4 b6 Kd2 g5 Bxg5 e5|1.51|0|rnbqkb1r/p1pp1p1p/1p3n2/4p1B1/3P4/8/PPPKPPPP/RN1Q1BNR|White moved its king once early and it sits on d2
Indian-type|balanced-gen|d4 Nf6 Bf4 c5 dxc5 Nc6 Nf3 e6|0.30|0|r1bqkb1r/pp1p1ppp/2n1pn2/2P5/5B2/5N2/PPP1PPPP/RN1QKB1R|
Trompowsky, ...d5|sideline|d4 Nf6 Bg5 d5 e3 c5 Bxf6 gxf6|0.12|0|rnbqkb1r/pp2pp1p/5p2/2pp4/3P4/4P3/PPP2PPP/RN1QKBNR|
Indian-type|balanced-gen|d4 Nf6 Nf3 d5 c4 dxc4 e3 c5|0.29|0|rnbqkb1r/pp2pppp/5n2/2p5/2pP4/4PN2/PP3PPP/RNBQKB1R|
Indian-type|both-loose-gen|d4 Nf6 Nf3 e6 g3 Ng4 Nc3 Nf6|1.00|0|rnbqkb1r/pppp1ppp/4pn2/8/3P4/2N2NP1/PPP1PP1P/R1BQKB1R|
Torre vs King's Indian setup|sideline|d4 Nf6 Nf3 g6 Bg5 Bg7 Nbd2 O-O|0.20|0|rnbq1rk1/ppppppbp/5np1/6B1/3P4/5N2/PPPNPPPP/R2QKB1R|
Indian-type|white-awkward-gen|d4 Nf6 Nf3 g6 a4 Bg7 c4 d5|-0.11|0|rnbqk2r/ppp1ppbp/5np1/3p4/P1PP4/5N2/1P2PPPP/RNBQKB1R|
Indian-type|black-awkward-gen|d4 Nf6 c4 Ne4 Qc2 e6 Qxe4 b5|5.93|1|rnbqkb1r/p1pp1ppp/4p3/1p6/2PPQ3/8/PP2PPPP/RNB1KBNR|White brought its queen out early; Black is down 3 points of material
Indian-type|black-awkward-gen|d4 Nf6 c4 Ng4 Nf3 c5 d5 e6|1.59|0|rnbqkb1r/pp1p1ppp/4p3/2pP4/2P3n1/5N2/PP2PPPP/RNBQKB1R|
Indian-type|black-awkward-gen|d4 Nf6 c4 Nh5 g4 Nf6 g5 Nh5|1.06|0|rnbqkb1r/pppppppp/8/6Pn/2PP4/8/PP2PP1P/RNBQKBNR|
Indian-type|black-awkward-gen|d4 Nf6 c4 a5 Nf3 g6 Nc3 Rg8|2.16|0|rnbqkbr1/1ppppp1p/5np1/p7/2PP4/2N2N2/PP2PPPP/R1BQKB1R|
Czech Benoni|unusual|d4 Nf6 c4 c5 d5 e5 Nc3 d6|1.16|0|rnbqkb1r/pp3ppp/3p1n2/2pPp3/2P5/2N5/PP2PPPP/R1BQKBNR|
Black king walk ...Ke7 vs the Benoni|awkward|d4 Nf6 c4 c5 d5 e5 dxe6 fxe6|-0.16|0|rnbqkb1r/pp1p2pp/4pn2/2p5/2P5/8/PP2PPPP/RNBQKBNR|
Indian-type|balanced-gen|d4 Nf6 c4 c6 Nc3 d5 cxd5 Nxd5|0.73|0|rnbqkb1r/pp2pppp/2p5/3n4/3P4/2N5/PP2PPPP/R1BQKBNR|
Indian-type|white-awkward-gen|d4 Nf6 c4 c6 Nf3 d5 Qc2 Bg4|0.37|0|rn1qkb1r/pp2pppp/2p2n2/3p4/2PP2b1/5N2/PPQ1PPPP/RNB1KB1R|
Indian-type|white-awkward-gen|d4 Nf6 c4 c6 Nf3 g6 d5 cxd5|-0.42|0|rnbqkb1r/pp1ppp1p/5np1/3p4/2P5/5N2/PP2PPPP/RNBQKB1R|
Indian-type|white-awkward-gen|d4 Nf6 c4 c6 c5 d5 g3 e5|-1.30|0|rnbqkb1r/pp3ppp/2p2n2/2Ppp3/3P4/6P1/PP2PP1P/RNBQKBNR|
Indian-type|white-awkward-gen|d4 Nf6 c4 d5 Nf3 dxc4 Qa4+ Nbd7|0.27|0|r1bqkb1r/pppnpppp/5n2/8/Q1pP4/5N2/PP2PPPP/RNB1KB1R|
Indian-type|balanced-gen|d4 Nf6 c4 d6 Nf3 Nbd7 h3 e5|0.53|0|r1bqkb1r/pppn1ppp/3p1n2/4p3/2PP4/5N1P/PP2PPP1/RNBQKB1R|
Nimzo-Indian, Samisch|sideline|d4 Nf6 c4 e6 Nc3 Bb4 a3 Bxc3+|0.24|0|rnbqk2r/pppp1ppp/4pn2/8/2PP4/P1b5/1P2PPPP/R1BQKBNR|
Indian-type (Black king walks)|black-awkward-gen|d4 Nf6 c4 e6 Nc3 Bb4 a3 Kf8|6.50|1|rnbq1k1r/pppp1ppp/4pn2/8/1bPP4/P1N5/1P2PPPP/R1BQKBNR|Black moved its king once early and it sits on f8
Nimzo-Indian, Rubinstein|mainstream|d4 Nf6 c4 e6 Nc3 Bb4 e3 O-O|0.23|0|rnbq1rk1/pppp1ppp/4pn2/8/1bPP4/2N1P3/PP3PPP/R1BQKBNR|
Indian-type|black-awkward-gen|d4 Nf6 c4 e6 Nc3 d5 Bg5 Nbd7|0.37|0|r1bqkb1r/pppn1ppp/4pn2/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR|
Queen's Indian, Petrosian|mainstream|d4 Nf6 c4 e6 Nf3 b6 a3 Ba6|0.35|0|rn1qkb1r/p1pp1ppp/bp2pn2/8/2PP4/P4N2/1P2PPPP/RNBQKB1R|
Indian-type|white-awkward-gen|d4 Nf6 c4 e6 Nf3 d5 Bg5 Bb4+|0.22|0|rnbqk2r/ppp2ppp/4pn2/3p2B1/1bPP4/5N2/PP2PPPP/RN1QKB1R|
Indian-type|balanced-gen|d4 Nf6 c4 e6 g3 Bb4+ Nc3 O-O|0.13|0|rnbq1rk1/pppp1ppp/4pn2/8/1bPP4/2N3P1/PP2PP1P/R1BQKBNR|
Indian-type|white-awkward-gen|d4 Nf6 c4 e6 g3 Be7 Nf3 O-O|0.25|0|rnbq1rk1/ppppbppp/4pn2/8/2PP4/5NP1/PP2PP1P/RNBQKB1R|
Catalan, Open|mainstream|d4 Nf6 c4 e6 g3 d5 Bg2 dxc4|0.30|0|rnbqkb1r/ppp2ppp/4pn2/8/2pP4/6P1/PP2PPBP/RNBQK1NR|
Grunfeld, Russian|sideline|d4 Nf6 c4 g6 Nc3 d5 Nf3 Bg7|0.26|0|rnbqk2r/ppp1ppbp/5np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R|
Indian-type|black-awkward-gen|d4 Nf6 c4 g6 Nc3 d5 Nf3 Nc6|1.18|0|r1bqkb1r/ppp1pp1p/2n2np1/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R|
King's Indian, Fianchetto|mainstream|d4 Nf6 c4 g6 Nf3 Bg7 g3 O-O|0.23|0|rnbq1rk1/ppppppbp/5np1/8/2PP4/5NP1/PP2PP1P/RNBQKB1R|
Indian-type|balanced-gen|d4 Nf6 c4 g6 Nf3 b6 Nc3 Bg7|0.78|0|rnbqk2r/p1ppppbp/1p3np1/8/2PP4/2N2N2/PP2PPPP/R1BQKB1R|
Indian-type|black-awkward-gen|d4 Nf6 c4 g6 Qc2 d5 cxd5 Ne4|4.36|0|rnbqkb1r/ppp1pp1p/6p1/3P4/3Pn3/8/PPQ1PPPP/RNB1KBNR|White brought its queen out early
Indian-type|balanced-gen|d4 Nf6 e3 d5 Nf3 c5 dxc5 a5|0.40|0|rnbqkb1r/1p2pppp/5n2/p1Pp4/8/4PN2/PPP2PPP/RNBQKB1R|
Indian-type|black-awkward-gen|d4 Nf6 e3 d5 Nf3 e6 Bd3 Be7|0.06|0|rnbqk2r/ppp1bppp/4pn2/3p4/3P4/3BPN2/PPP2PPP/RNBQK2R|
Indian-type|balanced-gen|d4 Nf6 g3 a5 Bg2 g6 e4 c6|0.99|0|rnbqkb1r/1p1ppp1p/2p2np1/p7/3PP3/6P1/PPP2PBP/RNBQK1NR|
Indian-type|balanced-gen|d4 Nf6 g3 d5 c3 e6 Bg2 h6|0.02|0|rnbqkb1r/ppp2pp1/4pn1p/3p4/3P4/2P3P1/PP2PPBP/RNBQK1NR|
Queen's pawn game|both-loose-gen|d4 a5 e4 d6 Be2 e5 dxe5 Be7|1.97|0|rnbqk1nr/1pp1bppp/3p4/p3P3/4P3/8/PPP1BPPP/RNBQK1NR|
Polish Defence|unusual|d4 b5 e4 Bb7 Bxb5 Bxe4 Nf3 Nf6|0.80|0|rn1qkb1r/p1pppppp/5n2/1B6/3Pb3/5N2/PPP2PPP/RNBQK2R|
Old Benoni|unusual|d4 c5 d5 e5 e4 d6 Nc3 Be7|1.26|0|rnbqk1nr/pp2bppp/3p4/2pPp3/4P3/2N5/PPP2PPP/R1BQKBNR|
Queen's pawn game|balanced-gen|d4 c6 c4 Nf6 e3 e6 Nf3 a6|0.44|0|rnbqkb1r/1p1p1ppp/p1p1pn2/8/2PP4/4PN2/PP3PPP/RNBQKB1R|
Queen's pawn game|balanced-gen|d4 c6 e4 d6 f4 d5 e5 Bf5|0.47|0|rn1qkbnr/pp2pppp/2p5/3pPb2/3P1P2/8/PPP3PP/RNBQKBNR|
Queen's pawn game|white-awkward-gen|d4 d5 Bd2 Nf6 c4 g6 Nf3 c6|0.18|0|rnbqkb1r/pp2pp1p/2p2np1/3p4/2PP4/5N2/PP1BPPPP/RN1QKB1R|
Queen's pawn game|white-awkward-gen|d4 d5 Bf4 Nf6 Nd2 Nh5 a3 Nxf4|-4.39|0|rnbqkb1r/ppp1pppp/8/3p4/3P1n2/P7/1PPNPPPP/R2QKBNR|White is down 3 points of material
London vs ...c5|sideline|d4 d5 Bf4 c5 e3 Nc6 c3 Nf6|-0.03|0|r1bqkb1r/pp2pppp/2n2n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR|
Bishop to h6 offered|awkward|d4 d5 Bh6 gxh6 e3 Nf6 Nf3 e6|-4.31|0|rnbqkb1r/ppp2p1p/4pn1p/3p4/3P4/4PN2/PPP2PPP/RN1QKB1R|White is down 3 points of material
Veresov|sideline|d4 d5 Nc3 Nf6 Bg5 Nbd7 Nf3 e6|-0.07|0|r1bqkb1r/pppn1ppp/4pn2/3p2B1/3P4/2N2N2/PPP1PPPP/R2QKB1R|
Queen's pawn game|white-awkward-gen|d4 d5 Nf3 Nf6 Na3 e6 e3 c5|-0.31|0|rnbqkb1r/pp3ppp/4pn2/2pp4/3P4/N3PN2/PPP2PPP/R1BQKB1R|
Queen's pawn game|black-awkward-gen|d4 d5 Nf3 Nf6 c4 e6 Bg5 dxc4|0.22|0|rnbqkb1r/ppp2ppp/4pn2/6B1/2pP4/5N2/PP2PPPP/RN1QKB1R|
Queen's pawn game|balanced-gen|d4 d5 Nf3 c5 dxc5 Nf6 b4 a5|-0.06|0|rnbqkb1r/1p2pppp/5n2/p1Pp4/1P6/5N2/P1P1PPPP/RNBQKB1R|
Queen's pawn game|black-awkward-gen|d4 d5 Nf3 e6 Bg5 Be7 Bf4 g5|0.37|0|rnbqk1nr/ppp1bp1p/4p3/3p2p1/3P1B2/5N2/PPP1PPPP/RN1QKB1R|
Queen's pawn game|white-awkward-gen|d4 d5 Qd2 Nf6 a4 c5 Nf3 cxd4|-1.57|0|rnbqkb1r/pp2pppp/5n2/3p4/P2p4/5N2/1PPQPPPP/RNB1KB1R|White brought its queen out early
Queen's pawn game|white-awkward-gen|d4 d5 a3 Nf6 f3 e6 c3 Bd6|-0.78|0|rnbqk2r/ppp2ppp/3bpn2/3p4/3P4/P1P2P2/1P2P1PP/RNBQKBNR|
Queen's pawn game|both-loose-gen|d4 d5 c3 e6 Qd2 c5 g3 Qb6|-0.34|0|rnb1kbnr/pp3ppp/1q2p3/2pp4/3P4/2P3P1/PP1QPP1P/RNB1KBNR|White brought its queen out early
Baltic Defence|unusual|d4 d5 c4 Bf5 cxd5 Bxb1 Rxb1 Qxd5|0.82|0|rn2kbnr/ppp1pppp/8/3q4/3P4/8/PP2PPPP/1RBQKBNR|
Chigorin Defence|unusual|d4 d5 c4 Nc6 Nc3 Nf6 Nf3 Bg4|1.15|0|r2qkb1r/ppp1pppp/2n2n2/3p4/2PP2b1/2N2N2/PP2PPPP/R1BQKB1R|
Queen's Gambit-type|black-awkward-gen|d4 d5 c4 Nf6 cxd5 Nc6 dxc6 bxc6|5.24|1|r1bqkb1r/p1p1pppp/2p2n2/8/3P4/8/PP2PPPP/RNBQKBNR|Black is down 3 points of material
Queen's Gambit-type|white-awkward-gen|d4 d5 c4 Nf6 cxd5 c6 Na3 cxd5|-0.55|0|rnbqkb1r/pp2pppp/5n2/3p4/3P4/N7/PP2PPPP/R1BQKBNR|
Queen's Gambit-type|black-awkward-gen|d4 d5 c4 Nh6 cxd5 c6 e4 cxd5|1.35|0|rnbqkb1r/pp2pppp/7n/3p4/3PP3/8/PP3PPP/RNBQKBNR|
Queen's Gambit-type|white-awkward-gen|d4 d5 c4 c6 e3 e6 Nf3 Bd6|0.35|0|rnbqk1nr/pp3ppp/2pbp3/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R|
Queen's Gambit-type|balanced-gen|d4 d5 c4 dxc4 e3 c5 Nc3 e6|0.30|0|rnbqkbnr/pp3ppp/4p3/2p5/2pP4/2N1P3/PP3PPP/R1BQKBNR|
Albin Countergambit|unusual|d4 d5 c4 e5 dxe5 d4 Nf3 Nc6|0.73|0|r1bqkbnr/ppp2ppp/2n5/4P3/2Pp4/5N2/PP2PPPP/RNBQKB1R|
Queen's Gambit-type|white-awkward-gen|d4 d5 c4 e6 Nc3 Bb4 e3 Nf6|0.23|0|rnbqk2r/ppp2ppp/4pn2/3p4/1bPP4/2N1P3/PP3PPP/R1BQKBNR|
QGD, Ragozin|mainstream|d4 d5 c4 e6 Nc3 Nf6 Nf3 Bb4|0.24|0|rnbqk2r/ppp2ppp/4pn2/3p4/1bPP4/2N2N2/PP2PPPP/R1BQKB1R|
Queen's Gambit Declined, Tartakower|mainstream|d4 d5 c4 e6 Nc3 Nf6 Nf3 Be7|0.27|0|rnbqk2r/ppp1bppp/4pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R|
QGD, Exchange|mainstream|d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5|0.31|0|rnbqkb1r/ppp2ppp/5n2/3p4/3P4/2N5/PP2PPPP/R1BQKBNR|
Queen's Gambit-type|black-awkward-gen|d4 d5 c4 e6 Nc3 c5 cxd5 Be7|1.72|0|rnbqk1nr/pp2bppp/4p3/2pP4/3P4/2N5/PP2PPPP/R1BQKBNR|
Queen's Gambit-type|black-awkward-gen|d4 d5 c4 e6 Nf3 a6 Nc3 Nf6|0.36|0|rnbqkb1r/1pp2ppp/p3pn2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R|
Queen's Gambit-type|white-awkward-gen|d4 d5 c4 e6 Nf3 c5 Nh4 Qxh4|-4.60|0|rnb1kbnr/pp3ppp/4p3/2pp4/2PP3q/8/PP2PPPP/RNBQKB1R|White is down 3 points of material
Queen's Gambit-type|black-awkward-gen|d4 d5 c4 e6 Nf3 g5 Bxg5 Be7|2.68|0|rnbqk1nr/ppp1bp1p/4p3/3p2B1/2PP4/5N2/PP2PPPP/RN1QKB1R|
Queen's Gambit-type|white-awkward-gen|d4 d5 c4 e6 e4 dxe4 Be3 Nc6|-0.76|0|r1bqkbnr/ppp2ppp/2n1p3/8/2PPp3/4B3/PP3PPP/RN1QKBNR|
Queen's pawn game|white-awkward-gen|d4 d5 e3 Nf6 Nf3 c5 dxc5 e6|-0.08|0|rnbqkb1r/pp3ppp/4pn2/2Pp4/8/4PN2/PPP2PPP/RNBQKB1R|
Queen's pawn game|black-awkward-gen|d4 d5 e3 e6 Nf3 b5 Bxb5+ c6|1.93|0|rnbqkbnr/p4ppp/2p1p3/1B1p4/3P4/4PN2/PPP2PPP/RNBQK2R|
Queen's pawn game|black-awkward-gen|d4 d5 e3 e6 c4 Nh6 Nf3 c6|0.53|0|rnbqkb1r/pp3ppp/2p1p2n/3p4/2PP4/4PN2/PP3PPP/RNBQKB1R|
Blackmar-Diemer Gambit|unusual|d4 d5 e4 dxe4 Nc3 Nf6 f3 exf3|-0.67|0|rnbqkb1r/ppp1pppp/5n2/8/3P4/2N2p2/PPP3PP/R1BQKBNR|
Queen's pawn game (White king walks)|white-awkward-gen|d4 d5 g3 c5 a3 cxd4 b4 e5|-1.44|0|rnbqkbnr/pp3ppp/8/3pp3/1P1p4/P5P1/2P1PP1P/RNBQKBNR|
Queen's pawn game|both-loose-gen|d4 d5 g3 c6 Nf3 e5 a3 Nf6|1.24|0|rnbqkb1r/pp3ppp/2p2n2/3pp3/3P4/P4NP1/1PP1PP1P/RNBQKB1R|
Queen's pawn game|white-awkward-gen|d4 d5 g3 c6 Nf3 g6 g4 Bxg4|-2.06|0|rn1qkbnr/pp2pp1p/2p3p1/3p4/3P2b1/5N2/PPP1PP1P/RNBQKB1R|
Queen's pawn game|black-awkward-gen|d4 d6 e4 Bf5 exf5 Nh6 Bd3 c6|6.83|1|rn1qkb1r/pp2pppp/2pp3n/5P2/3P4/3B4/PPP2PPP/RNBQK1NR|Black is down 3 points of material
Queen's pawn game|black-awkward-gen|d4 d6 e4 e5 dxe5 Be6 Bf4 a6|1.45|0|rn1qkbnr/1pp2ppp/p2pb3/4P3/4PB2/8/PPP2PPP/RN1QKBNR|
Englund Gambit|unusual|d4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+|1.32|0|r1b1kbnr/pppp1ppp/2n5/4P3/1q3B2/5N2/PPP1PPPP/RN1QKB1R|Black brought its queen out early
Queen's pawn game|balanced-gen|d4 e6 Nc3 Nf6 e4 d5 Bg5 h6|0.34|0|rnbqkb1r/ppp2pp1/4pn1p/3p2B1/3PP3/2N5/PPP2PPP/R2QKBNR|
Queen's pawn game|balanced-gen|d4 e6 Nc3 d5 e4 Nf6 e5 Ne4|0.94|0|rnbqkb1r/ppp2ppp/4p3/3pP3/3Pn3/2N5/PPP2PPP/R1BQKBNR|
Queen's pawn game|black-awkward-gen|d4 e6 e4 Ba3 Nxa3 d5 e5 b6|6.19|1|rnbqk1nr/p1p2ppp/1p2p3/3pP3/3P4/N7/PPP2PPP/R1BQKBNR|Black is down 3 points of material
Queen's pawn game|balanced-gen|d4 e6 e4 d5 Nc3 dxe4 Nxe4 Be7|0.62|0|rnbqk1nr/ppp1bppp/4p3/8/3PN3/8/PPP2PPP/R1BQKBNR|
Queen's pawn game|balanced-gen|d4 e6 e4 h6 Bd3 d5 Nc3 Nc6|0.69|0|r1bqkbnr/ppp2pp1/2n1p2p/3p4/3PP3/2NB4/PPP2PPP/R1BQK1NR|
Queen's pawn game|white-awkward-gen|d4 e6 e4 h6 Bxh6 Nxh6 Nc3 Bb4|-3.70|0|rnbqk2r/pppp1pp1/4p2n/8/1b1PP3/2N5/PPP2PPP/R2QKBNR|White is down 2 points of material
Dutch, Stonewall|sideline|d4 f5 c4 Nf6 g3 e6 Bg2 d5|0.46|0|rnbqkb1r/ppp3pp/4pn2/3p1p2/2PP4/6P1/PP2PPBP/RNBQK1NR|
Black ...f5 and ...Kf7|awkward|d4 f5 e4 fxe4 Nc3 Kf7 Nxe4 Nf6|1.98|0|rnbq1b1r/pppppkpp/5n2/8/3PN3/8/PPP2PPP/R1BQKBNR|Black moved its king once early and it sits on f7
Dutch, Leningrad|sideline|d4 f5 g3 Nf6 Bg2 g6 Nf3 Bg7|0.59|0|rnbqk2r/ppppp1bp/5np1/5p2/3P4/5NP1/PPP1PPBP/RNBQK2R|
Queen's pawn game|black-awkward-gen|d4 g5 Bxg5 c5 Nf3 Qb6 Nc3 Qa5|3.00|0|rnb1kbnr/pp1ppp1p/8/q1p3B1/3P4/2N2N2/PPP1PPPP/R2QKB1R|Black brought its queen out early
Queen's pawn game|both-loose-gen|d4 g5 a3 Bg7 c4 d6 c5 a6|-0.13|0|rnbqk1nr/1pp1ppbp/p2p4/2P3p1/3P4/P7/1P2PPPP/RNBQKBNR|
Queen's pawn game|both-loose-gen|d4 g5 a4 g4 e4 d5 Ne2 dxe4|0.59|0|rnbqkbnr/ppp1pp1p/8/8/P2Pp1p1/8/1PP1NPPP/RNBQKB1R|
Queen's pawn game|black-awkward-gen|d4 g6 e4 d6 f4 Nf6 Nc3 a5|0.97|0|rnbqkb1r/1pp1pp1p/3p1np1/p7/3PPP2/2N5/PPP3PP/R1BQKBNR|
Black ...h5 and ...Rh6|awkward|d4 h5 e4 Rh6 Bxh6 Nxh6 Nf3 d6|3.11|0|rnbqkb2/ppp1ppp1/3p3n/7p/3PP3/5N2/PPP2PPP/RN1QKB1R|Black is down 2 points of material
Queen's pawn game|black-awkward-gen|d4 h6 Nc3 d5 e4 dxe4 Nxe4 g5|1.45|0|rnbqkbnr/ppp1pp2/7p/6p1/3PN3/8/PPP2PPP/R1BQKBNR|
Black pawn parade ...h6 ...a6|awkward|d4 h6 e4 a6 Nf3 b5 Bd3 Bb7|1.46|0|rn1qkbnr/1bppppp1/p6p/1p6/3PP3/3B1N2/PPP2PPP/RNBQK2R|
Irregular opening|both-loose-gen|e3 Nf6 b4 e5 c3 d5 Ba3 g6|-0.96|0|rnbqkb1r/ppp2p1p/5np1/3pp3/1P6/B1P1P3/P2P1PPP/RN1QKBNR|
Irregular opening|white-awkward-gen|e3 Nf6 e4 Nxe4 Nf3 e6 d4 c5|-1.44|0|rnbqkb1r/pp1p1ppp/4p3/2p5/3Pn3/5N2/PPP2PPP/RNBQKB1R|
Irregular opening|black-awkward-gen|e3 d5 d4 Bh3 Nxh3 e6 c4 c5|5.90|1|rn1qkbnr/pp3ppp/4p3/2pp4/2PP4/4P2N/PP3PPP/RNBQKB1R|Black is down 3 points of material
Irregular opening|white-awkward-gen|e3 d5 g4 Nc6 Nc3 e5 d4 e4|-0.97|0|r1bqkbnr/ppp2ppp/2n5/3p4/3Pp1P1/2N1P3/PPP2P1P/R1BQKBNR|
Irregular opening|white-awkward-gen|e3 e5 d3 Nc6 d4 d5 Nd2 exd4|-1.68|0|r1bqkbnr/ppp2ppp/2n5/3p4/3p4/4P3/PPPN1PPP/R1BQKBNR|
Irregular opening|white-awkward-gen|e3 e5 d4 exd4 Bc4 dxe3 Bxe3 Nf6|-1.11|0|rnbqkb1r/pppp1ppp/5n2/8/2B5/4B3/PPP2PPP/RN1QK1NR|
Irregular opening|balanced-gen|e3 e5 d4 exd4 exd4 Nf6 Bd3 c5|0.11|0|rnbqkb1r/pp1p1ppp/5n2/2p5/3P4/3B4/PPP2PPP/RNBQK1NR|
Irregular opening (White king walks)|white-awkward-gen|e3 e5 f4 Nc6 Kf2 exf4 exf4 Bc5+|-2.34|0|r1bqk1nr/pppp1ppp/2n5/2b5/5P2/8/PPPP1KPP/RNBQ1BNR|White moved its king once early and it sits on f2
Irregular opening|balanced-gen|e3 e6 c4 c5 Nf3 Nf6 Be2 Be7|0.08|0|rnbqk2r/pp1pbppp/4pn2/2p5/2P5/4PN2/PP1PBPPP/RNBQK2R|
Irregular opening|white-awkward-gen|e3 e6 d4 d5 Nf3 Nf6 Rg1 c5|-0.66|0|rnbqkb1r/pp3ppp/4pn2/2pp4/3P4/4PN2/PPP2PPP/RNBQKBR1|
Other 1.e4 defence|black-awkward-gen|e4 Na6 Nf3 d6 Bb5+ Bd7 Bxa6 bxa6|1.07|0|r2qkbnr/p1pbpppp/p2p4/8/4P3/5N2/PPPP1PPP/RNBQK2R|
Other 1.e4 defence|black-awkward-gen|e4 Na6 d4 b6 c3 c5 Nf3 e6|1.41|0|r1bqkbnr/p2p1ppp/np2p3/2p5/3PP3/2P2N2/PP3PPP/RNBQKB1R|
Other 1.e4 defence|both-loose-gen|e4 Nc6 Nf3 d6 h3 Nf6 Ng1 g6|-0.34|0|r1bqkb1r/ppp1pp1p/2np1np1/8/4P3/7P/PPPP1PP1/RNBQKBNR|White moved a piece out and back again
Other 1.e4 defence|balanced-gen|e4 Nc6 d4 d5 e5 f6 Bb5 a6|0.78|0|r1bqkbnr/1pp1p1pp/p1n2p2/1B1pP3/3P4/8/PPP2PPP/RNBQK1NR|
Other 1.e4 defence|balanced-gen|e4 Nc6 d4 e5 d5 Nb8 Nf3 d6|0.87|0|rnbqkbnr/ppp2ppp/3p4/3Pp3/4P3/5N2/PPP2PPP/RNBQKB1R|Black moved a piece out and back again
Other 1.e4 defence|black-awkward-gen|e4 Nc6 d4 e5 d5 Nce7 a4 Nf6|0.71|0|r1bqkb1r/ppppnppp/5n2/3Pp3/P3P3/8/1PP2PPP/RNBQKBNR|
Other 1.e4 defence|black-awkward-gen|e4 Nf6 Nc3 c6 Nf3 e6 e5 Ng8|1.45|0|rnbqkbnr/pp1p1ppp/2p1p3/4P3/8/2N2N2/PPPP1PPP/R1BQKB1R|Black moved a piece out and back again
Other 1.e4 defence|sideline|e4 Nf6 e5 Nd5 d4 d6 c4 Nb6|0.61|0|rnbqkb1r/ppp1pppp/1n1p4/4P3/2PP4/8/PP3PPP/RNBQKBNR|
Other 1.e4 defence|black-awkward-gen|e4 a5 Nf3 d6 d4 c6 Bf4 Na6|1.14|0|r1bqkbnr/1p2pppp/n1pp4/p7/3PPB2/5N2/PPP2PPP/RN1QKB1R|
Black ...a5 and ...Ra6|awkward|e4 a5 d4 Ra6 Bxa6 Nxa6 Nf3 d6|3.20|0|2bqkbnr/1pp1pppp/n2p4/p7/3PP3/5N2/PPP2PPP/RNBQK2R|Black is down 2 points of material
Other 1.e4 defence|black-awkward-gen|e4 b5 Bxb5 a6 Bd3 e5 Bc4 c6|2.04|0|rnbqkbnr/3p1ppp/p1p5/4p3/2B1P3/8/PPPP1PPP/RNBQK1NR|
Sicilian-type|white-awkward-gen|e4 c5 Ba6 Nxa6 Qg4 g6 Qe2 d5|-5.59|1|r1bqkbnr/pp2pp1p/n5p1/2pp4/4P3/8/PPPPQPPP/RNB1K1NR|White brought its queen out early; White is down 3 points of material
Sicilian-type|white-awkward-gen|e4 c5 Ba6 bxa6 Nf3 d6 Rg1 Nf6|-5.22|1|rnbqkb1r/p3pppp/p2p1n2/2p5/4P3/5N2/PPPP1PPP/RNBQK1R1|White is down 3 points of material
King steps to e2 early|awkward|e4 c5 Ke2 d6 d3 Nc6 c3 Nf6|-0.67|0|r1bqkb1r/pp2pppp/2np1n2/2p5/4P3/2PP4/PP2KPPP/RNBQ1BNR|White moved its king once early and it sits on e2
Sicilian-type|black-awkward-gen|e4 c5 Nc3 Nc6 Nf3 e5 Bc4 Qb6|2.25|0|r1b1kbnr/pp1p1ppp/1qn5/2p1p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R|
Sicilian-type|balanced-gen|e4 c5 Nc3 Nc6 Nf3 e5 Bc4 d6|0.29|0|r1bqkbnr/pp3ppp/2np4/2p1p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R|
Sicilian-type|black-awkward-gen|e4 c5 Nc3 Nc6 Nge2 Nd4 b4 e6|0.78|0|r1bqkbnr/pp1p1ppp/4p3/2p5/1P1nP3/2N5/P1PPNPPP/R1BQKB1R|
Sicilian, Grand Prix|sideline|e4 c5 Nc3 Nc6 f4 g6 Nf3 Bg7|-0.22|0|r1bqk1nr/pp1pppbp/2n3p1/2p5/4PP2/2N2N2/PPPP2PP/R1BQKB1R|
Sicilian-type|black-awkward-gen|e4 c5 Nc3 a6 Nf3 Nh6 d4 d6|2.20|0|rnbqkb1r/1p2pppp/p2p3n/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R|
Sicilian-type|balanced-gen|e4 c5 Nc3 d6 Nf3 Nc6 d4 cxd4|0.38|0|r1bqkbnr/pp2pppp/2np4/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R|
Sicilian-type|balanced-gen|e4 c5 Nc3 d6 Nge2 e5 Nd5 Nf6|0.36|0|rnbqkb1r/pp3ppp/3p1n2/2pNp3/4P3/8/PPPPNPPP/R1BQKB1R|
Sicilian-type|white-awkward-gen|e4 c5 Nc3 d6 e5 a6 Nf3 Nc6|-0.35|0|r1bqkbnr/1p2pppp/p1np4/2p1P3/8/2N2N2/PPPP1PPP/R1BQKB1R|
Sicilian, Grand Prix vs ...d6|sideline|e4 c5 Nc3 d6 f4 Nc6 Nf3 g6|0.14|0|r1bqkbnr/pp2pp1p/2np2p1/2p5/4PP2/2N2N2/PPPP2PP/R1BQKB1R|
Sicilian-type|balanced-gen|e4 c5 Nc3 e6 Nf3 Nc6 d4 cxd4|0.40|0|r1bqkbnr/pp1p1ppp/2n1p3/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R|
Sicilian-type|balanced-gen|e4 c5 Nc3 e6 Nf3 a6 g3 b5|0.38|0|rnbqkbnr/3p1ppp/p3p3/1pp5/4P3/2N2NP1/PPPP1P1P/R1BQKB1R|
Sicilian-type|balanced-gen|e4 c5 Nc3 e6 g3 Nc6 Bg2 g6|-0.01|0|r1bqkbnr/pp1p1p1p/2n1p1p1/2p5/4P3/2N3P1/PPPP1PBP/R1BQK1NR|
Sicilian-type|white-awkward-gen|e4 c5 Ne2 Nf6 Nbc3 e5 h4 Nc6|-0.38|0|r1bqkb1r/pp1p1ppp/2n2n2/2p1p3/4P2P/2N5/PPPPNPP1/R1BQKB1R|
Sicilian-type|both-loose-gen|e4 c5 Ne2 Nf6 f3 e6 Nbc3 d5|-0.52|0|rnbqkb1r/pp3ppp/4pn2/2pp4/4P3/2N2P2/PPPPN1PP/R1BQKB1R|
Sicilian-type|black-awkward-gen|e4 c5 Nf3 Nc6 Bb5 e5 O-O Nd4|1.28|0|r1bqkbnr/pp1p1ppp/8/1Bp1p3/3nP3/5N2/PPPP1PPP/RNBQ1RK1|
Sicilian, Rossolimo ...e6|mainstream|e4 c5 Nf3 Nc6 Bb5 e6 O-O Nge7|0.41|0|r1bqkb1r/pp1pnppp/2n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQ1RK1|
Sicilian-type|white-awkward-gen|e4 c5 Nf3 Nc6 Bb5 g6 Nd4 cxd4|-5.22|1|r1bqkbnr/pp1ppp1p/2n3p1/1B6/3pP3/8/PPPP1PPP/RNBQK2R|White is down 3 points of material
Sicilian-type|balanced-gen|e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 e5|0.48|0|r1bqkbnr/pp1p1ppp/2n5/4p3/3NP3/8/PPP2PPP/RNBQKB1R|
Sicilian, Accelerated Dragon|mainstream|e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6|0.26|0|r1bqkbnr/pp1ppp1p/2n3p1/8/3NP3/8/PPP2PPP/RNBQKB1R|
Sicilian-type (Black king walks)|black-awkward-gen|e4 c5 Nf3 Qa5 Bc4 Kd8 Bxf7 h6|4.80|0|rnbk1bnr/pp1ppBp1/7p/q1p5/4P3/5N2/PPPP1PPP/RNBQK2R|Black moved its king once early and it sits on d8; Black brought its queen out early
Sicilian, O'Kelly|sideline|e4 c5 Nf3 a6 c3 d5 exd5 Qxd5|0.40|0|rnb1kbnr/1p2pppp/p7/2pq4/8/2P2N2/PP1P1PPP/RNBQKB1R|
Sicilian, Moscow ...Bd7|sideline|e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Nxd7|0.21|0|r2qkbnr/pp1npppp/3p4/2p5/4P3/5N2/PPPP1PPP/RNBQK2R|
Sicilian-type|white-awkward-gen|e4 c5 Nf3 d6 Bc4 Nf6 Nc3 e6|0.27|0|rnbqkb1r/pp3ppp/3ppn2/2p5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R|
Sicilian-type|balanced-gen|e4 c5 Nf3 d6 Nc3 e5 Bc4 Be7|0.31|0|rnbqk1nr/pp2bppp/3p4/2p1p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R|
Sicilian-type|balanced-gen|e4 c5 Nf3 d6 Nc3 e5 h3 a6|0.20|0|rnbqkbnr/1p3ppp/p2p4/2p1p3/4P3/2N2N1P/PPPP1PP1/R1BQKB1R|
Sicilian-type|white-awkward-gen|e4 c5 Nf3 d6 d3 g6 d4 cxd4|-0.09|0|rnbqkbnr/pp2pp1p/3p2p1/8/3pP3/5N2/PPP2PPP/RNBQKB1R|
Sicilian-type|both-loose-gen|e4 c5 Nf3 d6 d4 Bd7 c3 h6|1.09|0|rn1qkbnr/pp1bppp1/3p3p/2p5/3PP3/2P2N2/PP3PPP/RNBQKB1R|
Sicilian-type|both-loose-gen|e4 c5 Nf3 d6 d4 Nd7 Be2 Qa5+|1.32|0|r1b1kbnr/pp1npppp/3p4/q1p5/3PP3/5N2/PPP1BPPP/RNBQK2R|
Sicilian-type|white-awkward-gen|e4 c5 Nf3 d6 d4 Nf6 Nc3 cxd4|0.32|0|rnbqkb1r/pp2pppp/3p1n2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R|
Sicilian-type|balanced-gen|e4 c5 Nf3 d6 d4 Nf6 e5 dxe5|-0.12|0|rnbqkb1r/pp2pppp/5n2/2p1p3/3P4/5N2/PPP2PPP/RNBQKB1R|
Sicilian-type|white-awkward-gen|e4 c5 Nf3 d6 d4 cxd4 e5 dxe5|-1.19|0|rnbqkbnr/pp2pppp/8/4p3/3p4/5N2/PPP2PPP/RNBQKB1R|
Sicilian-type|balanced-gen|e4 c5 Nf3 e6 Be2 Nc6 d4 cxd4|0.44|0|r1bqkbnr/pp1p1ppp/2n1p3/8/3pP3/5N2/PPP1BPPP/RNBQK2R|
Sicilian-type|balanced-gen|e4 c5 Nf3 e6 Nc3 d6 d4 Nd7|1.34|0|r1bqkbnr/pp1n1ppp/3pp3/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R|
Sicilian-type|black-awkward-gen|e4 c5 Nf3 e6 c3 d5 exd5 f6|1.97|0|rnbqkbnr/pp4pp/4pp2/2pP4/8/2P2N2/PP1P1PPP/RNBQKB1R|
Sicilian, Kan|mainstream|e4 c5 Nf3 e6 d4 cxd4 Nxd4 a6|0.49|0|rnbqkbnr/1p1p1ppp/p3p3/8/3NP3/8/PPP2PPP/RNBQKB1R|
Sicilian-type|black-awkward-gen|e4 c5 Nf3 g6 Be2 f6 d4 e6|2.05|0|rnbqkbnr/pp1p3p/4ppp1/2p5/3PP3/5N2/PPP1BPPP/RNBQK2R|
Sicilian, Hyperaccelerated Dragon|sideline|e4 c5 Nf3 g6 d4 Bg7 dxc5 Qa5+|0.92|0|rnb1k1nr/pp1pppbp/6p1/q1P5/4P3/5N2/PPP2PPP/RNBQKB1R|
Sicilian-type|white-awkward-gen|e4 c5 a3 Nc6 Bb5 Nd4 Bc4 e6|0.00|0|r1bqkbnr/pp1p1ppp/4p3/2p5/2BnP3/P7/1PPP1PPP/RNBQK1NR|
Sicilian-type|black-awkward-gen|e4 c5 c3 b5 Bxb5 e6 c4 Be7|1.45|0|rnbqk1nr/p2pbppp/4p3/1Bp5/2P1P3/8/PP1P1PPP/RNBQK1NR|
Sicilian-type|both-loose-gen|e4 c5 c3 d5 Bd3 Bh3 f3 Bxg2|-3.98|0|rn1qkbnr/pp2pppp/8/2pp4/4P3/2PB1P2/PP1P2bP/RNBQK1NR|
Sicilian-type|black-awkward-gen|e4 c5 c3 e5 Bc4 Nf6 Qb3 d5|0.47|0|rnbqkb1r/pp3ppp/5n2/2ppp3/2B1P3/1QP5/PP1P1PPP/RNB1K1NR|
Sicilian-type|balanced-gen|e4 c5 c3 e5 Bc4 Qc7 Nf3 h6|1.22|0|rnb1kbnr/ppqp1pp1/7p/2p1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R|Black brought its queen out early
Sicilian-type|black-awkward-gen|e4 c5 c3 e5 Nf3 Nc6 d4 d6|1.09|0|r1bqkbnr/pp3ppp/2np4/2p1p3/3PP3/2P2N2/PP3PPP/RNBQKB1R|
Sicilian-type|balanced-gen|e4 c5 c3 e6 d3 Qc7 Nf3 d5|0.37|0|rnb1kbnr/ppq2ppp/4p3/2pp4/4P3/2PP1N2/PP3PPP/RNBQKB1R|Black brought its queen out early
Sicilian-type|black-awkward-gen|e4 c5 c3 e6 d4 cxd4 cxd4 Ba3|5.94|1|rnbqk1nr/pp1p1ppp/4p3/8/3PP3/b7/PP3PPP/RNBQKBNR|
Sicilian-type|black-awkward-gen|e4 c5 c3 e6 d4 d5 Bd3 Bd7|0.39|0|rn1qkbnr/pp1b1ppp/4p3/2pp4/3PP3/2PB4/PP3PPP/RNBQK1NR|
Sicilian-type|white-awkward-gen|e4 c5 c3 e6 f4 d5 Nh3 dxe4|-0.94|0|rnbqkbnr/pp3ppp/4p3/2p5/4pP2/2P4N/PP1P2PP/RNBQKB1R|
Sicilian-type|white-awkward-gen|e4 c5 d4 cxd4 Bf4 Nc6 Qg4 e5|-3.49|0|r1bqkbnr/pp1p1ppp/2n5/4p3/3pPBQ1/8/PPP2PPP/RN2KBNR|
Sicilian-type|black-awkward-gen|e4 c5 d4 cxd4 Nf3 Nc6 c3 h5|1.77|0|r1bqkbnr/pp1pppp1/2n5/7p/3pP3/2P2N2/PP3PPP/RNBQKB1R|
Sicilian-type|balanced-gen|e4 c5 d4 cxd4 Nf3 a6 Nxd4 Nf6|0.18|0|rnbqkb1r/1p1ppppp/p4n2/8/3NP3/8/PPP2PPP/RNBQKB1R|
Sicilian-type|white-awkward-gen|e4 c5 d4 cxd4 b3 e5 c3 Nc6|-1.48|0|r1bqkbnr/pp1p1ppp/2n5/4p3/3pP3/1PP5/P4PPP/RNBQKBNR|
Sicilian, Smith-Morra Gambit|sideline|e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6|-0.31|0|r1bqkbnr/pp1ppppp/2n5/8/4P3/2N5/PP3PPP/R1BQKBNR|
Sicilian-type (White king walks)|white-awkward-gen|e4 c5 d4 cxd4 f4 d5 Ke2 dxe4|-4.49|0|rnbqkbnr/pp2pppp/8/8/3ppP2/8/PPP1K1PP/RNBQ1BNR|White moved its king once early and it sits on e2; White is down 2 points of material
Sicilian-type|black-awkward-gen|e4 c5 d4 d5 exd5 cxd4 Qxd4 Nf6|1.71|0|rnbqkb1r/pp2pppp/5n2/3P4/3Q4/8/PPP2PPP/RNB1KBNR|
Sicilian-type|balanced-gen|e4 c5 d4 e6 d5 d6 c4 Be7|1.04|0|rnbqk1nr/pp2bppp/3pp3/2pP4/2P1P3/8/PP3PPP/RNBQKBNR|
Sicilian-type|both-loose-gen|e4 c5 g3 g6 Nf3 Bh6 Nc3 Na6|1.41|0|r1bqk1nr/pp1ppp1p/n5pb/2p5/4P3/2N2NP1/PPPP1P1P/R1BQKB1R|
Caro-Kann, Two Knights|sideline|e4 c6 Nc3 d5 Nf3 Bg4 h3 Bxf3|0.24|0|rn1qkbnr/pp2pppp/2p5/3p4/4P3/2N2b1P/PPPP1PP1/R1BQKB1R|
Caro-Kann-type|balanced-gen|e4 c6 Nf3 d6 c4 e5 d4 Bg4|0.83|0|rn1qkbnr/pp3ppp/2pp4/4p3/2PPP1b1/5N2/PP3PPP/RNBQKB1R|
Caro-Kann-type|balanced-gen|e4 c6 c3 a6 d4 d5 Nd2 e6|0.82|0|rnbqkbnr/1p3ppp/p1p1p3/3p4/3PP3/2P5/PP1N1PPP/R1BQKBNR|
Caro-Kann-type|both-loose-gen|e4 c6 c4 d5 d3 a5 exd5 cxd5|0.13|0|rnbqkbnr/1p2pppp/8/p2p4/2P5/3P4/PP3PPP/RNBQKBNR|
Caro-Kann-type|white-awkward-gen|e4 c6 d4 d5 Nc3 Be6 e5 Bf5|0.98|0|rn1qkbnr/pp2pppp/2p5/3pPb2/3P4/2N5/PPP2PPP/R1BQKBNR|
Caro-Kann-type|black-awkward-gen|e4 c6 d4 d5 Nd2 Qc7 Ngf3 dxe4|0.58|0|rnb1kbnr/ppq1pppp/2p5/8/3Pp3/5N2/PPPN1PPP/R1BQKB1R|Black brought its queen out early
Caro-Kann-type|balanced-gen|e4 c6 d4 d5 e5 Bf5 c4 h6|0.39|0|rn1qkbnr/pp2ppp1/2p4p/3pPb2/2PP4/8/PP3PPP/RNBQKBNR|
Caro-Kann, Fantasy|sideline|e4 c6 d4 d5 f3 e6 Nc3 Bb4|0.21|0|rnbqk1nr/pp3ppp/2p1p3/3p4/1b1PP3/2N2P2/PPP3PP/R1BQKBNR|
Caro-Kann-type|balanced-gen|e4 c6 d4 d6 Nc3 Nf6 Nf3 a5|0.94|0|rnbqkb1r/1p2pppp/2pp1n2/p7/3PP3/2N2N2/PPP2PPP/R1BQKB1R|
Caro-Kann-type|black-awkward-gen|e4 c6 d4 f5 exf5 Nf6 Bd3 e6|2.51|0|rnbqkb1r/pp1p2pp/2p1pn2/5P2/3P4/3B4/PPP2PPP/RNBQK1NR|
Other 1.e4 defence|black-awkward-gen|e4 d5 exd5 Bf5 Bb5+ Nc6 dxc6 a6|5.12|1|r2qkbnr/1pp1pppp/p1P5/1B3b2/8/8/PPPP1PPP/RNBQK1NR|Black is down 4 points of material
Scandinavian, Icelandic Gambit|unusual|e4 d5 exd5 Nf6 c4 e6 dxe6 Bxe6|0.65|0|rn1qkb1r/ppp2ppp/4bn2/8/2P5/8/PP1P1PPP/RNBQKBNR|
Scandinavian, Modern|sideline|e4 d5 exd5 Nf6 d4 Nxd5 Nf3 g6|0.86|0|rnbqkb1r/ppp1pp1p/6p1/3n4/3P4/5N2/PPP2PPP/RNBQKB1R|
Black bishop to a6 then back|awkward|e4 d5 exd5 Qxd5 Nc3 Qa5 Nf3 Bg4|1.04|0|rn2kbnr/ppp1pppp/8/q7/6b1/2N2N2/PPPP1PPP/R1BQKB1R|Black brought its queen out early
Other 1.e4 defence|black-awkward-gen|e4 d5 exd5 e5 dxe6 fxe6 Nf3 Nf6|2.40|0|rnbqkb1r/ppp3pp/4pn2/8/8/5N2/PPPP1PPP/RNBQKB1R|
Other 1.e4 defence|black-awkward-gen|e4 d6 Nf3 c5 Nc3 e6 d4 Bd7|1.26|0|rn1qkbnr/pp1b1ppp/3pp3/2p5/3PP3/2N2N2/PPP2PPP/R1BQKB1R|
Other 1.e4 defence|black-awkward-gen|e4 d6 d4 Nf6 Nc3 e5 Nf3 Ng4|1.61|0|rnbqkb1r/ppp2ppp/3p4/4p3/3PP1n1/2N2N2/PPP2PPP/R1BQKB1R|
Pirc, Austrian Attack|mainstream|e4 d6 d4 Nf6 Nc3 g6 f4 Bg7|0.78|0|rnbqk2r/ppp1ppbp/3p1np1/8/3PPP2/2N5/PPP3PP/R1BQKBNR|
Other 1.e4 defence|both-loose-gen|e4 d6 d4 Nf6 Qe2 c5 dxc5 dxc5|0.28|0|rnbqkb1r/pp2pppp/5n2/2p5/4P3/8/PPP1QPPP/RNB1KBNR|White brought its queen out early
Bishop to a6 offered|awkward|e4 e5 Ba6 bxa6 d4 exd4 Qxd4 Nc6|-4.11|0|r1bqkbnr/p1pp1ppp/p1n5/8/3QP3/8/PPP2PPP/RNB1K1NR|White is down 3 points of material
Black king walk ...Kf7|awkward|e4 e5 Bc4 Ke7 Nf3 d6 d4 Bg4|3.66|0|rn1q1bnr/ppp1kppp/3p4/4p3/2BPP1b1/5N2/PPP2PPP/RNBQK2R|Black moved its king once early and it sits on e7
Bishop shuffle Bc4-b3-c4|awkward|e4 e5 Bc4 Nc6 Bb3 Nf6 Bc4 Bc5|-0.75|0|r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/8/PPPP1PPP/RNBQK1NR|
Open game|balanced-gen|e4 e5 Bc4 Nf6 Nc3 Nxe4 Qh5 Nd6|0.12|0|rnbqkb1r/pppp1ppp/3n4/4p2Q/2B5/2N5/PPPP1PPP/R1B1K1NR|
Bishop's Opening, Berlin Defence|sideline|e4 e5 Bc4 Nf6 d3 c6 Bb3 d5|0.12|0|rnbqkb1r/pp3ppp/2p2n2/3pp3/4P3/1B1P4/PPP2PPP/RNBQK1NR|
Open game|balanced-gen|e4 e5 Bc4 c6 d4 d5 exd5 cxd5|0.16|0|rnbqkbnr/pp3ppp/8/3pp3/2BP4/8/PPP2PPP/RNBQK1NR|
Both kings walk|awkward|e4 e5 Ke2 Ke7 d3 d6 Nf3 Nf6|0.11|0|rnbq1b1r/ppp1kppp/3p1n2/4p3/4P3/3P1N2/PPP1KPPP/RNBQ1B1R|White moved its king once early and it sits on e2; Black moved its king once early and it sits on e7
Open game|balanced-gen|e4 e5 Nc3 Nc6 Nf3 Nf6 h3 Bb4|0.02|0|r1bqk2r/pppp1ppp/2n2n2/4p3/1b2P3/2N2N1P/PPPP1PP1/R1BQKB1R|
Open game|balanced-gen|e4 e5 Nc3 Nc6 Nf3 g6 h4 Bg7|0.32|0|r1bqk1nr/pppp1pbp/2n3p1/4p3/4P2P/2N2N2/PPPP1PP1/R1BQKB1R|
Vienna, Vienna Gambit declined|sideline|e4 e5 Nc3 Nc6 f4 exf4 Nf3 g5|-0.57|0|r1bqkbnr/pppp1p1p/2n5/6p1/4Pp2/2N2N2/PPPP2PP/R1BQKB1R|
Open game|white-awkward-gen|e4 e5 Nc3 Nf6 Ba6 Nxa6 Nf3 d6|-4.76|0|r1bqkb1r/ppp2ppp/n2p1n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQK2R|White is down 3 points of material
Open game|balanced-gen|e4 e5 Nc3 Nf6 Bc4 Nc6 Nf3 Nxe4|-0.19|0|r1bqkb1r/pppp1ppp/2n5/4p3/2B1n3/2N2N2/PPPP1PPP/R1BQK2R|
Open game|white-awkward-gen|e4 e5 Nc3 Nf6 Nf3 Nc6 d4 Bb4|0.48|0|r1bqk2r/pppp1ppp/2n2n2/4p3/1b1PP3/2N2N2/PPP2PPP/R1BQKB1R|
Open game|black-awkward-gen|e4 e5 Nc3 Nf6 Nf3 d6 d4 Bg4|1.23|0|rn1qkb1r/ppp2ppp/3p1n2/4p3/3PP1b1/2N2N2/PPP2PPP/R1BQKB1R|
Open game|balanced-gen|e4 e5 Nc3 Nf6 d4 exd4 Qxd4 Nc6|-0.20|0|r1bqkb1r/pppp1ppp/2n2n2/8/3QP3/2N5/PPP2PPP/R1B1KBNR|
Open game|both-loose-gen|e4 e5 Nc3 Nf6 f4 Nc6 Bb5 d6|0.43|0|r1bqkb1r/ppp2ppp/2np1n2/1B2p3/4PP2/2N5/PPPP2PP/R1BQK1NR|
Open game|black-awkward-gen|e4 e5 Nc3 Qh4 Nf3 Qf6 d4 exd4|2.28|0|rnb1kbnr/pppp1ppp/5q2/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R|Black brought its queen out early
Open game|black-awkward-gen|e4 e5 Nc3 c5 f4 d5 exd5 Qb6|3.73|0|rnb1kbnr/pp3ppp/1q6/2pPp3/5P2/2N5/PPPP2PP/R1BQKBNR|
Open game|black-awkward-gen|e4 e5 Nc3 h6 f4 Nc6 fxe5 d6|0.84|0|r1bqkbnr/ppp2pp1/2np3p/4P3/4P3/2N5/PPPP2PP/R1BQKBNR|
Open game|both-loose-gen|e4 e5 Nf3 Bd6 a4 Nc6 Bc4 Be7|0.58|0|r1bqk1nr/ppppbppp/2n5/4p3/P1B1P3/5N2/1PPP1PPP/RNBQK2R|
Ruy Lopez, Classical|mainstream|e4 e5 Nf3 Nc6 Bb5 Bc5 c3 Nf6|0.59|0|r1bqk2r/pppp1ppp/2n2n2/1Bb1p3/4P3/2P2N2/PP1P1PPP/RNBQK2R|
Open game|white-awkward-gen|e4 e5 Nf3 Nc6 Bb5 Nd4 Nxd4 a6|0.99|0|r1bqkbnr/1ppp1ppp/p7/1B2p3/3NP3/8/PPPP1PPP/RNBQK2R|Black is down 3 points of material
Ruy Lopez, Cozio-ish|sideline|e4 e5 Nf3 Nc6 Bb5 Nge7 c3 d6|0.77|0|r1bqkb1r/ppp1nppp/2np4/1B2p3/4P3/2P2N2/PP1P1PPP/RNBQK2R|
Open game|balanced-gen|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Bc5|0.47|0|r1bqk1nr/1ppp1ppp/p1n5/2b1p3/B3P3/5N2/PPPP1PPP/RNBQK2R|
Ruy Lopez, Steinitz Deferred|mainstream|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6|0.44|0|r1bqkbnr/1pp2ppp/p1np4/4p3/B3P3/5N2/PPPP1PPP/RNBQK2R|
Open game|black-awkward-gen|e4 e5 Nf3 Nc6 Bb5 a6 Bc4 Be7|0.35|0|r1bqk1nr/1pppbppp/p1n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R|
Ruy Lopez, Exchange|mainstream|e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6|-0.03|0|r1bqkbnr/1pp2ppp/p1p5/4p3/4P3/5N2/PPPP1PPP/RNBQK2R|
Ruy Lopez, Schliemann|sideline|e4 e5 Nf3 Nc6 Bb5 f5 Nc3 fxe4|0.55|0|r1bqkbnr/pppp2pp/2n5/1B2p3/4p3/2N2N2/PPPP1PPP/R1BQK2R|
Italian, Evans Gambit|sideline|e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4|-0.01|0|r1bqk1nr/pppp1ppp/2n5/4p3/1bB1P3/5N2/P1PP1PPP/RNBQK2R|
Italian, Giuoco Pianissimo|mainstream|e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6|0.09|0|r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R|
Italian, Hungarian Defence|sideline|e4 e5 Nf3 Nc6 Bc4 Be7 d4 d6|0.65|0|r1bqk1nr/ppp1bppp/2np4/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R|
Open game|balanced-gen|e4 e5 Nf3 Nc6 Nc3 Nf6 a3 d5|0.01|0|r1bqkb1r/ppp2ppp/2n2n2/3pp3/4P3/P1N2N2/1PPP1PPP/R1BQKB1R|
Three Knights|sideline|e4 e5 Nf3 Nc6 Nc3 g6 d4 exd4|1.05|0|r1bqkbnr/pppp1p1p/2n3p1/8/3pP3/2N2N2/PPP2PPP/R1BQKB1R|
Open game|white-awkward-gen|e4 e5 Nf3 Nc6 b3 Nf6 Qe2 Bc5|-1.26|0|r1bqk2r/pppp1ppp/2n2n2/2b1p3/4P3/1P3N2/P1PPQPPP/RNB1KB1R|
Open game|white-awkward-gen|e4 e5 Nf3 Nc6 d4 Nxd4 Nc3 Nxf3+|-0.72|0|r1bqkbnr/pppp1ppp/8/4p3/4P3/2N2n2/PPP2PPP/R1BQKB1R|
Open game|balanced-gen|e4 e5 Nf3 Nc6 d4 d6 d5 Nce7|0.86|0|r1bqkbnr/ppp1nppp/3p4/3Pp3/4P3/5N2/PPP2PPP/RNBQKB1R|
Open game|white-awkward-gen|e4 e5 Nf3 Nc6 d4 exd4 Nbd2 Nf6|-0.17|0|r1bqkb1r/pppp1ppp/2n2n2/8/3pP3/5N2/PPPN1PPP/R1BQKB1R|
Open game|mainstream|e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5|0.34|0|r1bqk1nr/pppp1ppp/2n5/2b5/3NP3/8/PPP2PPP/RNBQKB1R|
Open game|black-awkward-gen|e4 e5 Nf3 Nf6 Nxe5 c6 Nc3 Qe7|0.94|0|rnb1kb1r/pp1pqppp/2p2n2/4N3/4P3/2N5/PPPP1PPP/R1BQKB1R|
Open game (Black king walks)|white-awkward-gen|e4 e5 Nf3 Nf6 Nxe5 d6 Nxf7 Kxf7|-0.97|0|rnbq1b1r/ppp2kpp/3p1n2/8/4P3/8/PPPP1PPP/RNBQKB1R|Black moved its king once early and it sits on f7
Open game|white-awkward-gen|e4 e5 Nf3 Nf6 b4 Nxe4 Qe2 d5|-1.62|0|rnbqkb1r/ppp2ppp/8/3pp3/1P2n3/5N2/P1PPQPPP/RNB1KB1R|
Open game|white-awkward-gen|e4 e5 Nf3 Nf6 d3 d5 exd5 Qxd5|0.13|0|rnb1kb1r/ppp2ppp/5n2/3qp3/8/3P1N2/PPP2PPP/RNBQKB1R|
Open game|balanced-gen|e4 e5 Nf3 Nf6 d4 Nxe4 dxe5 Bc5|0.52|0|rnbqk2r/pppp1ppp/8/2b1P3/4n3/5N2/PPP2PPP/RNBQKB1R|
Open game|balanced-gen|e4 e5 Nf3 Nf6 d4 exd4 e5 Ne4|0.66|0|rnbqkb1r/pppp1ppp/8/4P3/3pn3/5N2/PPP2PPP/RNBQKB1R|
Open game|black-awkward-gen|e4 e5 Nf3 Qe7 Bc4 Nc6 O-O b6|2.11|0|r1b1kbnr/p1ppqppp/1pn5/4p3/2B1P3/5N2/PPPP1PPP/RNBQ1RK1|Black brought its queen out early
Open game|black-awkward-gen|e4 e5 Nf3 Qe7 Bc4 b5 Bxb5 c6|2.44|0|rnb1kbnr/p2pqppp/2p5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R|Black brought its queen out early
Open game|black-awkward-gen|e4 e5 Nf3 Qe7 Nc3 c5 Nd5 Qd6|1.81|0|rnb1kbnr/pp1p1ppp/3q4/2pNp3/4P3/5N2/PPPP1PPP/R1BQKB1R|Black brought its queen out early
Open game|black-awkward-gen|e4 e5 Nf3 Qe7 Nc3 c5 Nd5 Qd8|3.20|0|rnbqkbnr/pp1p1ppp/8/2pNp3/4P3/5N2/PPPP1PPP/R1BQKB1R|Black brought its queen out early; Black moved a piece out and back again
Open game|black-awkward-gen|e4 e5 Nf3 Qe7 Nc3 c5 Nd5 d6|5.90|1|rnb1kbnr/pp2qppp/3p4/2pNp3/4P3/5N2/PPPP1PPP/R1BQKB1R|Black brought its queen out early
Open game|black-awkward-gen|e4 e5 Nf3 Qe7 Nc3 f6 Nd5 Qd6|2.11|0|rnb1kbnr/pppp2pp/3q1p2/3Np3/4P3/5N2/PPPP1PPP/R1BQKB1R|Black brought its queen out early
Open game|black-awkward-gen|e4 e5 Nf3 Qe7 Nc3 g5 Nd5 Qc5|4.48|0|rnb1kbnr/pppp1p1p/8/2qNp1p1/4P3/5N2/PPPP1PPP/R1BQKB1R|Black brought its queen out early
Open game|black-awkward-gen|e4 e5 Nf3 Qe7 d4 d5 exd5 Bf5|3.06|0|rn2kbnr/ppp1qppp/8/3Ppb2/3P4/5N2/PPP2PPP/RNBQKB1R|Black brought its queen out early
Open game|black-awkward-gen|e4 e5 Nf3 Qe7 d4 f6 Be3 exd4|2.44|0|rnb1kbnr/ppppq1pp/5p2/8/3pP3/4BN2/PPP2PPP/RN1QKB1R|Black brought its queen out early
Elephant Gambit|unusual|e4 e5 Nf3 d5 exd5 Bd6 d4 e4|1.23|0|rnbqk1nr/ppp2ppp/3b4/3P4/3Pp3/5N2/PPP2PPP/RNBQKB1R|
Open game|balanced-gen|e4 e5 Nf3 d6 Nc3 c5 a4 Nf6|0.31|0|rnbqkb1r/pp3ppp/3p1n2/2p1p3/P3P3/2N2N2/1PPP1PPP/R1BQKB1R|
Open game|white-awkward-gen|e4 e5 Nf3 d6 d3 c5 g3 Ne7|0.00|0|rnbqkb1r/pp2nppp/3p4/2p1p3/4P3/3P1NP1/PPP2P1P/RNBQKB1R|
Philidor, Hanham|sideline|e4 e5 Nf3 d6 d4 Nd7 Bc4 c6|0.83|0|r1bqkbnr/pp1n1ppp/2pp4/4p3/2BPP3/5N2/PPP2PPP/RNBQK2R|
Open game|white-awkward-gen|e4 e5 Nf3 d6 d4 Nf6 Bd3 exd4|0.39|0|rnbqkb1r/ppp2ppp/3p1n2/8/3pP3/3B1N2/PPP2PPP/RNBQK2R|
Philidor Defence|sideline|e4 e5 Nf3 d6 d4 Nf6 Nc3 Nbd7|0.46|0|r1bqkb1r/pppn1ppp/3p1n2/4p3/3PP3/2N2N2/PPP2PPP/R1BQKB1R|
Open game|balanced-gen|e4 e5 Nf3 d6 d4 exd4 Bf4 c5|0.50|0|rnbqkbnr/pp3ppp/3p4/2p5/3pPB2/5N2/PPP2PPP/RN1QKB1R|
Latvian Gambit|unusual|e4 e5 Nf3 f5 Nxe5 Qf6 d4 d6|1.40|0|rnb1kbnr/ppp3pp/3p1q2/4Np2/3PP3/8/PPP2PPP/RNBQKB1R|Black brought its queen out early
King's Knight, Damiano|unusual|e4 e5 Nf3 f6 Nxe5 fxe5 Qh5+ Ke7|3.18|0|rnbq1bnr/ppppk1pp/8/4p2Q/4P3/8/PPPP1PPP/RNB1KB1R|Black moved its king once early and it sits on e7; White is down 2 points of material
Open game (Black king walks)|black-awkward-gen|e4 e5 Nf3 g5 d4 Ke7 Bxg5+ f6|4.14|0|rnbq1bnr/ppppk2p/5p2/4p1B1/3PP3/5N2/PPP2PPP/RN1QKB1R|Black moved its king once early and it sits on e7
Open game|black-awkward-gen|e4 e5 Nf3 h6 Nxe5 d6 Nf3 Nf6|1.95|0|rnbqkb1r/ppp2pp1/3p1n1p/8/4P3/5N2/PPPP1PPP/RNBQKB1R|
Open game|white-awkward-gen|e4 e5 Nh3 d5 exd5 Bxh3 d4 Qxd5|-3.88|0|rn2kbnr/ppp2ppp/8/3qp3/3P4/7b/PPP2PPP/RNBQKB1R|White is down 3 points of material
Early queen raid Qf3|awkward|e4 e5 Qf3 Nc6 Bc4 Nf6 Qb3 Nd4|-3.71|0|r1bqkb1r/pppp1ppp/5n2/4p3/2BnP3/1Q6/PPPP1PPP/RNB1K1NR|White brought its queen out early
Queen out and back Qd1-h5-d1|awkward|e4 e5 Qh5 Nc6 Qd1 Nf6 Nc3 Bc5|-0.66|0|r1bqk2r/pppp1ppp/2n2n2/2b1p3/4P3/2N5/PPPP1PPP/R1BQKBNR|White brought its queen out early; White moved a piece out and back again
Greco-style queen hunt|awkward|e4 e5 Qh5 g6 Qxe5+ Qe7 Qxh8 Nf6|4.58|0|rnb1kb1Q/ppppqp1p/5np1/8/4P3/8/PPPP1PPP/RNB1KBNR|White brought its queen out early; Black brought its queen out early; Black is down 6 points of material
Open game|white-awkward-gen|e4 e5 b4 Bxb4 Nf3 d6 c3 Ba5|-1.52|0|rnbqk1nr/ppp2ppp/3p4/b3p3/4P3/2P2N2/P2P1PPP/RNBQKB1R|
Open game|white-awkward-gen|e4 e5 c4 Bc5 g3 h5 d3 h4|-0.82|0|rnbqk1nr/pppp1pp1/8/2b1p3/2P1P2p/3P2P1/PP3P1P/RNBQKBNR|
Open game|black-awkward-gen|e4 e5 d4 Bc5 dxc5 Nf6 Nc3 d5|5.75|1|rnbqk2r/ppp2ppp/5n2/2Ppp3/4P3/2N5/PPP2PPP/R1BQKBNR|Black is down 3 points of material
Open game|black-awkward-gen|e4 e5 d4 Qe7 dxe5 f5 Nc3 Qe6|3.97|0|rnb1kbnr/pppp2pp/4q3/4Pp2/4P3/2N5/PPP2PPP/R1BQKBNR|Black brought its queen out early
Open game (Black king walks)|black-awkward-gen|e4 e5 d4 exd4 Nf3 Bb4+ Bd2 Bxd2+|-0.10|0|rnbqk1nr/pppp1ppp/8/8/3pP3/5N2/PPPb1PPP/RN1QKB1R|
Open game|balanced-gen|e4 e5 d4 exd4 Qxd4 Nc6 Qd3 d5|-0.20|0|r1bqkbnr/ppp2ppp/2n5/3p4/4P3/3Q4/PPP2PPP/RNB1KBNR|White brought its queen out early
Open game|white-awkward-gen|e4 e5 f4 Bc5 Qf3 exf4 Qxf4 Ne7|-0.63|0|rnbqk2r/ppppnppp/8/2b5/4PQ2/8/PPPP2PP/RNB1KBNR|White brought its queen out early
King's Gambit, Falkbeer|sideline|e4 e5 f4 d5 exd5 e4 d3 Nf6|0.49|0|rnbqkb1r/ppp2ppp/5n2/3P4/4pP2/3P4/PPP3PP/RNBQKBNR|
French-type|black-awkward-gen|e4 e6 Nc3 Ba3 bxa3 Nf6 Rb1 Nh5|6.68|1|rnbqk2r/pppp1ppp/4p3/7n/4P3/P1N5/P1PP1PPP/1RBQKBNR|Black is down 3 points of material
French-type|black-awkward-gen|e4 e6 Nc3 Bd6 d4 Be7 Qg4 h5|2.44|0|rnbqk1nr/ppppbpp1/4p3/7p/3PP1Q1/2N5/PPP2PPP/R1B1KBNR|
French-type|balanced-gen|e4 e6 Nc3 c5 Nf3 Nc6 a3 Nf6|0.08|0|r1bqkb1r/pp1p1ppp/2n1pn2/2p5/4P3/P1N2N2/1PPP1PPP/R1BQKB1R|
French-type (White king walks)|white-awkward-gen|e4 e6 Nc3 c5 Nf3 d6 Ke2 Nf6|-0.85|0|rnbqkb1r/pp3ppp/3ppn2/2p5/4P3/2N2N2/PPPPKPPP/R1BQ1B1R|White moved its king once early and it sits on e2
French-type|white-awkward-gen|e4 e6 Nc3 d5 Nb1 dxe4 b4 Bxb4|-3.26|0|rnbqk1nr/ppp2ppp/4p3/8/1b2p3/8/P1PP1PPP/RNBQKBNR|White moved a piece out and back again; White is down 2 points of material
French-type|black-awkward-gen|e4 e6 Nf3 Be7 h4 d5 e5 f6|0.18|0|rnbqk1nr/ppp1b1pp/4pp2/3pP3/7P/5N2/PPPP1PP1/RNBQKB1R|
French-type|black-awkward-gen|e4 e6 Nf3 c5 d4 e5 dxe5 Qe7|4.73|0|rnb1kbnr/pp1pqppp/8/2p1P3/4P3/5N2/PPP2PPP/RNBQKB1R|
French-type|white-awkward-gen|e4 e6 Nf3 d5 e5 c5 Na3 Bd7|0.08|0|rn1qkbnr/pp1b1ppp/4p3/2ppP3/8/N4N2/PPPP1PPP/R1BQKB1R|
French-type|black-awkward-gen|e4 e6 Nf3 d5 e5 c5 c3 Bd7|0.40|0|rn1qkbnr/pp1b1ppp/4p3/2ppP3/8/2P2N2/PP1P1PPP/RNBQKB1R|
French-type|white-awkward-gen|e4 e6 Nf3 d5 exd5 exd5 Bc4 dxc4|-4.62|0|rnbqkbnr/ppp2ppp/8/8/2p5/5N2/PPPP1PPP/RNBQK2R|White is down 3 points of material
French-type|white-awkward-gen|e4 e6 c3 c5 Ba6 Nxa6 e5 b6|-5.14|1|r1bqkbnr/p2p1ppp/np2p3/2p1P3/8/2P5/PP1P1PPP/RNBQK1NR|White is down 3 points of material
French-type|white-awkward-gen|e4 e6 c4 e5 Nf3 Nf6 c5 Bxc5|-1.50|0|rnbqk2r/pppp1ppp/5n2/2b1p3/4P3/5N2/PP1P1PPP/RNBQKB1R|
King's Indian Attack vs French|sideline|e4 e6 d3 d5 Nd2 Nf6 Ngf3 c5|0.04|0|rnbqkb1r/pp3ppp/4pn2/2pp4/4P3/3P1N2/PPPN1PPP/R1BQKB1R|
French-type|black-awkward-gen|e4 e6 d4 Ba3 Nxa3 d5 e5 Bd7|5.88|1|rn1qk1nr/pppb1ppp/4p3/3pP3/3P4/N7/PPP2PPP/R1BQKBNR|Black is down 3 points of material
French-type|black-awkward-gen|e4 e6 d4 Ba3 Nxa3 d6 Bd3 f5|6.00|1|rnbqk1nr/ppp3pp/3pp3/5p2/3PP3/N2B4/PPP2PPP/R1BQK1NR|Black is down 3 points of material
French-type|black-awkward-gen|e4 e6 d4 Bb4+ c3 Be7 Bd3 Bh4|1.98|0|rnbqk1nr/pppp1ppp/4p3/8/3PP2b/2PB4/PP3PPP/RNBQK1NR|
French-type|black-awkward-gen|e4 e6 d4 Nc6 Nf3 d6 Bd3 a5|1.20|0|r1bqkbnr/1pp2ppp/2npp3/p7/3PP3/3B1N2/PPP2PPP/RNBQK2R|
Black queen to h4 early|awkward|e4 e6 d4 Qh4 Nc3 Bb4 Bd3 Bxc3+|1.82|0|rnb1k1nr/pppp1ppp/4p3/8/3PP2q/2bB4/PPP2PPP/R1BQK1NR|Black brought its queen out early
French-type|black-awkward-gen|e4 e6 d4 Qh4 Nc3 Bb4 Bd3 b6|1.83|0|rnb1k1nr/p1pp1ppp/1p2p3/8/1b1PP2q/2NB4/PPP2PPP/R1BQK1NR|Black brought its queen out early
French-type|white-awkward-gen|e4 e6 d4 a6 b4 Bxb4+ Qd2 Bxd2+|-5.45|1|rnbqk1nr/1ppp1ppp/p3p3/8/3PP3/8/P1Pb1PPP/RNB1KBNR|
French-type|both-loose-gen|e4 e6 d4 a6 g4 d5 exd5 h5|-0.26|0|rnbqkbnr/1pp2pp1/p3p3/3P3p/3P2P1/8/PPP2P1P/RNBQKBNR|
French-type|balanced-gen|e4 e6 d4 c5 Ne2 d5 Nbc3 Nf6|0.59|0|rnbqkb1r/pp3ppp/4pn2/2pp4/3PP3/2N5/PPP1NPPP/R1BQKB1R|
French-type (Black king walks)|balanced-gen|e4 e6 d4 c5 d5 Nf6 dxe6 dxe6|0.49|0|rnbqkb1r/pp3ppp/4pn2/2p5/4P3/8/PPP2PPP/RNBQKBNR|
French-type (Black king walks)|black-awkward-gen|e4 e6 d4 c5 d5 f6 a4 Ke7|2.97|0|rnbq1bnr/pp1pk1pp/4pp2/2pP4/P3P3/8/1PP2PPP/RNBQKBNR|Black moved its king once early and it sits on e7
French-type|white-awkward-gen|e4 e6 d4 d5 Ba6 bxa6 c4 Bb4+|-4.07|0|rnbqk1nr/p1p2ppp/p3p3/3p4/1bPPP3/8/PP3PPP/RNBQK1NR|White is down 3 points of material
French-type (White king walks)|white-awkward-gen|e4 e6 d4 d5 Ke2 dxe4 Nc3 Nf6|-1.80|0|rnbqkb1r/ppp2ppp/4pn2/8/3Pp3/2N5/PPP1KPPP/R1BQ1BNR|White moved its king once early and it sits on e2
French, Classical MacCutcheon|sideline|e4 e6 d4 d5 Nc3 Nf6 Bg5 Bb4|0.61|0|rnbqk2r/ppp2ppp/4pn2/3p2B1/1b1PP3/2N5/PPP2PPP/R2QKBNR|
French-type|balanced-gen|e4 e6 d4 d5 Nc3 Nf6 e5 Ng8|0.96|0|rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/2N5/PPP2PPP/R1BQKBNR|Black moved a piece out and back again
French-type|balanced-gen|e4 e6 d4 d5 Nc3 a6 Bd3 Be7|0.80|0|rnbqk1nr/1pp1bppp/p3p3/3p4/3PP3/2NB4/PPP2PPP/R1BQK1NR|
French-type|black-awkward-gen|e4 e6 d4 d5 Nc3 a6 a3 Qh4|2.23|0|rnb1kbnr/1pp2ppp/p3p3/3p4/3PP2q/P1N5/1PP2PPP/R1BQKBNR|
French, Tarrasch Closed|sideline|e4 e6 d4 d5 Nd2 Nf6 e5 Nfd7|0.49|0|rnbqkb1r/pppn1ppp/4p3/3pP3/3P4/8/PPPN1PPP/R1BQKBNR|
French-type|balanced-gen|e4 e6 d4 d5 e5 Ne7 Bd3 c5|0.27|0|rnbqkb1r/pp2nppp/4p3/2ppP3/3P4/3B4/PPP2PPP/RNBQK1NR|
French-type|balanced-gen|e4 e6 d4 d5 exd5 exd5 Nf3 Bb4+|0.35|0|rnbqk1nr/ppp2ppp/8/3p4/1b1P4/5N2/PPP2PPP/RNBQKB1R|
French-type (Black king walks)|black-awkward-gen|e4 e6 g3 c5 c3 Nc6 Bg2 d5|0.01|0|r1bqkbnr/pp3ppp/2n1p3/2pp4/4P3/2P3P1/PP1P1PBP/RNBQK1NR|
Other 1.e4 defence|both-loose-gen|e4 f5 d3 d6 Nf3 a6 exf5 c5|1.51|0|rnbqkbnr/1p2p1pp/p2p4/2p2P2/8/3P1N2/PPP2PPP/RNBQKB1R|
Other 1.e4 defence|black-awkward-gen|e4 f5 exf5 Nf6 d4 Nc6 d5 e5|3.49|0|r1bqkb1r/pppp2pp/2n2n2/3PpP2/8/8/PPP2PPP/RNBQKBNR|
Other 1.e4 defence|black-awkward-gen|e4 g5 Nc3 d5 Nxd5 Nf6 Nxf6+ exf6|2.31|0|rnbqkb1r/ppp2p1p/5p2/6p1/4P3/8/PPPP1PPP/R1BQKBNR|
Pterodactyl-ish|unusual|e4 g6 d4 Bg7 Nc3 c5 dxc5 Qa5|1.34|0|rnb1k1nr/pp1pppbp/6p1/q1P5/4P3/2N5/PPP2PPP/R1BQKBNR|
Modern, Averbakh|sideline|e4 g6 d4 Bg7 c4 d6 Nc3 e5|0.37|0|rnbqk1nr/ppp2pbp/3p2p1/4p3/2PPP3/2N5/PP3PPP/R1BQKBNR|
Other 1.e4 defence|black-awkward-gen|e4 g6 h3 c5 d4 cxd4 c3 Nf6|0.08|0|rnbqkb1r/pp1ppp1p/5np1/8/3pP3/2P4P/PP3PP1/RNBQKBNR|
Other 1.e4 defence|both-loose-gen|e4 h5 a3 Rh6 c4 f5 exf5 Rc6|4.15|0|rnbqkbn1/ppppp1p1/2r5/5P1p/2P5/P7/1P1P1PPP/RNBQKBNR|
Other 1.e4 defence|black-awkward-gen|e4 h6 Nf3 Na6 h3 e6 Nc3 Nf6|1.31|0|r1bqkb1r/pppp1pp1/n3pn1p/8/4P3/2N2N1P/PPPP1PP1/R1BQKB1R|
Irregular opening|white-awkward-gen|f3 Nc6 d4 e6 b3 Qh4+ g3 Qxd4|-2.26|0|r1b1kbnr/pppp1ppp/2n1p3/8/3q4/1P3PP1/P1P1P2P/RNBQKBNR|Black brought its queen out early
King to f2 after f3|awkward|f3 d5 Kf2 e5 d3 Nc6 e3 Bd6|-2.07|0|r1bqk1nr/ppp2ppp/2nb4/3pp3/8/3PPP2/PPP2KPP/RNBQ1BNR|White moved its king once early and it sits on f2
Irregular opening (White king walks)|white-awkward-gen|f3 d5 b4 e5 h4 Bxb4 Kf2 Nf6|-2.98|0|rnbqk2r/ppp2ppp/5n2/3pp3/1b5P/5P2/P1PPPKP1/RNBQ1BNR|White moved its king once early and it sits on f2
Both sides loosen: f3 and ...f6|both-loose-gen|f3 f6 e4 e5 Nh3 Nc6 Bc4 Bc5|-0.26|0|r1bqk1nr/pppp2pp/2n2p2/2b1p3/2B1P3/5P1N/PPPP2PP/RNBQK2R|
Irregular opening|both-loose-gen|f4 Nf6 b3 d6 d4 e5 e4 Nh5|3.91|0|rnbqkb1r/ppp2ppp/3p4/4p2n/3PPP2/1P6/P1P3PP/RNBQKBNR|
Irregular opening|both-loose-gen|f4 d5 Nf3 Nf6 e3 g6 Ba6 d4|-0.12|0|rnbqkb1r/ppp1pp1p/B4np1/8/3p1P2/4PN2/PPPP2PP/RNBQK2R|
Irregular opening|white-awkward-gen|f4 d5 e3 a6 b3 c5 Ba3 Qc7|-0.27|0|rnb1kbnr/1pq1pppp/p7/2pp4/5P2/BP2P3/P1PP2PP/RN1QKBNR|
Bird's, From Gambit|unusual|f4 e5 fxe5 d6 exd6 Bxd6 Nf3 g5|0.80|0|rnbqk1nr/ppp2p1p/3b4/6p1/8/5N2/PPPPP1PP/RNBQKB1R|
Irregular opening|white-awkward-gen|g3 Nf6 Nf3 d5 Bg2 g6 Na3 c6|-0.11|0|rnbqkb1r/pp2pp1p/2p2np1/3p4/8/N4NP1/PPPPPPBP/R1BQK2R|
Irregular opening|white-awkward-gen|g3 d5 Bg2 e5 d4 exd4 Nf3 c5|-0.31|0|rnbqkbnr/pp3ppp/8/2pp4/3p4/5NP1/PPP1PPBP/RNBQK2R|
Irregular opening|both-loose-gen|g3 h5 d4 d5 c4 c6 Bh6 gxh6|-4.54|0|rnbqkbnr/pp2pp2/2p4p/3p3p/2PP4/6P1/PP2PP1P/RN1QKBNR|White is down 3 points of material
Grob Attack|unusual|g4 d5 Bg2 Bxg4 c4 c6 cxd5 cxd5|-1.66|0|rn1qkbnr/pp2pppp/8/3p4/6b1/8/PP1PPPBP/RNBQK1NR|
Irregular opening|white-awkward-gen|g4 d5 e4 dxe4 Bg2 Nc6 a3 h5|-2.13|0|r1bqkbnr/ppp1ppp1/2n5/7p/4p1P1/P7/1PPP1PBP/RNBQK1NR|
White pawn parade h4 g4|awkward|h4 d5 g4 e5 g5 Nc6 d3 Bd6|-0.98|0|r1bqk1nr/ppp2ppp/2nb4/3pp1P1/7P/3P4/PPP1PP2/RNBQKBNR|
Both sides rim knights|both-loose-gen|Na3 Na6 Nc4 Nc5 e3 e6 Nf3 Nf6 d4 Nce4|-0.12|0|r1bqkb1r/pppp1ppp/4pn2/8/2NPn3/4PN2/PPP2PPP/R1BQKB1R|
White knight to a3 and c4|awkward|Na3 d5 Nc4 dxc4 e3 Nf6 Bxc4 e6 Nf3 c5|-3.88|0|rnbqkb1r/pp3ppp/4pn2/2p5/2B5/4PN2/PPPP1PPP/R1BQK2R|White is down 2 points of material
Irregular opening|white-awkward-gen|Na3 e5 e4 Nc6 Ne2 Bxa3 Ng3 Bc5 Bc4 Qe7|-3.68|0|r1b1k1nr/ppppqppp/2n5/2b1p3/2B1P3/6N1/PPPP1PPP/R1BQK2R|White is down 3 points of material
Irregular opening|black-awkward-gen|Nc3 Nf6 e4 e5 Nf3 Nc6 Bb5 Nh5 Nxe5 Nf4|1.70|0|r1bqkb1r/pppp1ppp/2n5/1B2N3/4Pn2/2N5/PPPP1PPP/R1BQK2R|
Irregular opening|both-loose-gen|Nc3 c6 d3 a5 a4 d5 g4 Bxg4 Bf4 Bh5|-2.34|0|rn1qkbnr/1p2pppp/2p5/p2p3b/P4B2/2NP4/1PP1PP1P/R2QKBNR|
Knight out and back Nb1-c3-b1|awkward|Nc3 e5 Nb1 d5 d4 exd4 Qxd4 Nc6 Qa4 Nf6|-1.40|0|r1bqkb1r/ppp2ppp/2n2n2/3p4/Q7/8/PPP1PPPP/RNB1KBNR|White moved a piece out and back again
Irregular opening|white-awkward-gen|Nc3 e5 Nf3 Nc6 a3 f5 b4 e4 e3 exf3|-2.95|0|r1bqkbnr/pppp2pp/2n5/5p2/1P6/P1N1Pp2/2PP1PPP/R1BQKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 Nf6 Nd4 e5 Nb3 d5 g3 Be7 Bg2 h5|-0.84|0|rnbqk2r/ppp1bpp1/5n2/3pp2p/8/1N4P1/PPPPPPBP/RNBQK2R|
Reti/king's-knight opening|white-awkward-gen|Nf3 Nf6 Ng1 d5 Nf3 Bg4 Nd4 e5 Nf3 Bd6|-1.82|0|rn1qk2r/ppp2ppp/3b1n2/3pp3/6b1/5N2/PPPPPPPP/RNBQKB1R|
Reti/king's-knight opening (Black king walks)|white-awkward-gen|Nf3 Nf6 Ng5 e5 Nxf7 Kxf7 e4 d5 Nc3 Be6|-3.59|0|rn1q1b1r/ppp2kpp/4bn2/3pp3/4P3/2N5/PPPP1PPP/R1BQKB1R|Black moved its king once early and it sits on f7; White is down 2 points of material
Reti/king's-knight opening|white-awkward-gen|Nf3 Nf6 c3 c5 d4 e6 e4 Nxe4 Bd3 Nf6|-0.77|0|rnbqkb1r/pp1p1ppp/4pn2/2p5/3P4/2PB1N2/PP3PPP/RNBQK2R|
Reti/king's-knight opening|white-awkward-gen|Nf3 Nf6 c3 e6 d3 c5 Qb3 Nc6 h4 Qc7|-0.85|0|r1b1kb1r/ppqp1ppp/2n1pn2/2p5/7P/1QPP1N2/PP2PPP1/RNB1KB1R|
Reti/king's-knight opening|black-awkward-gen|Nf3 Nf6 c4 c5 g3 g5 Nxg5 d5 Bg2 Ng8|3.97|0|rnbqkbnr/pp2pp1p/8/2pp2N1/2P5/6P1/PP1PPPBP/RNBQK2R|Black moved a piece out and back again
Reti/king's-knight opening|balanced-gen|Nf3 Nf6 c4 c6 e3 g6 Be2 Bg7 d4 d6|0.52|0|rnbqk2r/pp2ppbp/2pp1np1/8/2PP4/4PN2/PP2BPPP/RNBQK2R|
Reti/king's-knight opening|white-awkward-gen|Nf3 Nf6 c4 e6 d4 d5 g3 Be7 Qc2 c5|0.03|0|rnbqk2r/pp2bppp/4pn2/2pp4/2PP4/5NP1/PPQ1PP1P/RNB1KB1R|
Reti/king's-knight opening|balanced-gen|Nf3 Nf6 c4 g6 d4 Bg7 Qc2 O-O Nc3 Nc6|0.11|0|r1bq1rk1/ppppppbp/2n2np1/8/2PP4/2N2N2/PPQ1PPPP/R1B1KB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 Nf6 d3 d5 a4 Nc6 b4 Nxb4 Bb2 c5|-1.35|0|r1bqkb1r/pp2pppp/5n2/2pp4/Pn6/3P1N2/1BP1PPPP/RN1QKB1R|
Reti/king's-knight opening|black-awkward-gen|Nf3 Nf6 d4 Nd5 e4 Nc3 Nxc3 d5 Be3 e5|6.14|1|rnbqkb1r/ppp2ppp/8/3pp3/3PP3/2N1BN2/PPP2PPP/R2QKB1R|Black is down 3 points of material
Reti/king's-knight opening|black-awkward-gen|Nf3 Nf6 d4 a6 c4 e6 Qc2 c5 e4 d6|0.80|0|rnbqkb1r/1p3ppp/p2ppn2/2p5/2PPP3/5N2/PPQ2PPP/RNB1KB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 Nf6 d4 d5 Ng5 Bg4 h3 Bf5 e3 Nc6|-0.20|0|r2qkb1r/ppp1pppp/2n2n2/3p1bN1/3P4/4P2P/PPP2PP1/RNBQKB1R|
Reti/king's-knight opening|both-loose-gen|Nf3 Nf6 d4 h6 g3 c6 c3 Nd5 Nbd2 b6|1.54|0|rnbqkb1r/p2pppp1/1pp4p/3n4/3P4/2P2NP1/PP1NPP1P/R1BQKB1R|
Reti/king's-knight opening|balanced-gen|Nf3 c5 c4 g6 Nc3 Bg7 h3 Nc6 e3 e5|-0.02|0|r1bqk1nr/pp1p1pbp/2n3p1/2p1p3/2P5/2N1PN1P/PP1P1PP1/R1BQKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 c5 e4 d6 c3 Nf6 Bd3 Nc6 Bc2 Bg4|-0.01|0|r2qkb1r/pp2pppp/2np1n2/2p5/4P1b1/2P2N2/PPBP1PPP/RNBQK2R|
Reti/king's-knight opening|white-awkward-gen|Nf3 c5 e4 e6 Ng5 Qxg5 d4 Qd8 Bg5 Qxg5|-5.53|1|rnb1kbnr/pp1p1ppp/4p3/2p3q1/3PP3/8/PPP2PPP/RN1QKB1R|Black brought its queen out early; White is down 6 points of material
Reti/king's-knight opening|black-awkward-gen|Nf3 c6 d4 Nf6 c4 g6 Qc2 Qa5+ Bd2 Qh5|1.69|0|rnb1kb1r/pp1ppp1p/2p2np1/7q/2PP4/5N2/PPQBPPPP/RN2KB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 d5 Ne5 f6 Nf3 e5 a3 Be6 e3 c5|-0.62|0|rn1qkbnr/pp4pp/4bp2/2ppp3/8/P3PN2/1PPP1PPP/RNBQKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 d5 Ng5 e5 d3 Nf6 Nf3 Qd6 g3 Nc6|-0.81|0|r1b1kb1r/ppp2ppp/2nq1n2/3pp3/8/3P1NP1/PPP1PP1P/RNBQKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 d5 Nh4 e5 c3 Qxh4 d4 exd4 g3 Qe4|-4.83|0|rnb1kbnr/ppp2ppp/8/3p4/3pq3/2P3P1/PP2PP1P/RNBQKB1R|Black brought its queen out early; White is down 4 points of material
Reti/king's-knight opening|black-awkward-gen|Nf3 d5 c3 c5 d4 Nf6 dxc5 g6 e3 Bg7|0.41|0|rnbqk2r/pp2ppbp/5np1/2Pp4/8/2P1PN2/PP3PPP/RNBQKB1R|
Reti, Slav setup|sideline|Nf3 d5 c4 c6 b3 Nf6 g3 Bf5 Bg2 e6|-0.17|0|rn1qkb1r/pp3ppp/2p1pn2/3p1b2/2P5/1P3NP1/P2PPPBP/RNBQK2R|
Reti/king's-knight opening|white-awkward-gen|Nf3 d5 c4 d4 b4 f6 a3 g5 Qc2 a5|-0.46|0|rnbqkbnr/1pp1p2p/5p2/p5p1/1PPp4/P4N2/2QPPPPP/RNB1KB1R|
Reti/king's-knight opening|both-loose-gen|Nf3 d5 d4 Bf5 Ne5 c5 e4 Bd7 Nxd7 Nc6|5.43|1|r2qkbnr/pp1Npppp/2n5/2pp4/3PP3/8/PPP2PPP/RNBQKB1R|Black is down 3 points of material
Reti/king's-knight opening|black-awkward-gen|Nf3 d5 d4 Bh3 gxh3 c5 Bg2 Nc6 O-O g6|5.52|1|r2qkbnr/pp2pp1p/2n3p1/2pp4/3P4/5N1P/PPP1PPBP/RNBQ1RK1|Black is down 3 points of material
Reti/king's-knight opening|white-awkward-gen|Nf3 d5 d4 Nf6 Bh6 gxh6 Nc3 Bg7 e4 dxe4|-4.81|0|rnbqk2r/ppp1ppbp/5n1p/8/3Pp3/2N2N2/PPP2PPP/R2QKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 d5 d4 Nf6 c4 c5 cxd5 cxd4 Ne5 Qxd5|-2.33|0|rnb1kb1r/pp2pppp/5n2/3qN3/3p4/8/PP2PPPP/RNBQKB1R|
Reti/king's-knight opening|balanced-gen|Nf3 d5 d4 c5 Bf4 cxd4 c3 Qb6 cxd4 Nf6|0.14|0|rnb1kb1r/pp2pppp/1q3n2/3p4/3P1B2/5N2/PP2PPPP/RN1QKB1R|
Reti/king's-knight opening (White king walks)|white-awkward-gen|Nf3 d5 d4 c6 c4 e6 e3 Nf6 Ke2 dxc4|-1.01|0|rnbqkb1r/pp3ppp/2p1pn2/8/2pP4/4PN2/PP2KPPP/RNBQ1B1R|White moved its king once early and it sits on e2
Reti/king's-knight opening|black-awkward-gen|Nf3 d5 d4 c6 e3 Bf5 Bd3 e6 Bxf5 exf5|-0.10|0|rn1qkbnr/pp3ppp/2p5/3p1p2/3P4/4PN2/PPP2PPP/RNBQK2R|
Reti/king's-knight opening|balanced-gen|Nf3 d5 d4 e6 c4 c5 e3 a6 dxc5 Nf6|0.46|0|rnbqkb1r/1p3ppp/p3pn2/2Pp4/2P5/4PN2/PP3PPP/RNBQKB1R|
Reti/king's-knight opening|balanced-gen|Nf3 d5 d4 e6 c4 c5 g3 Nc6 Bg2 Nf6|0.36|0|r1bqkb1r/pp3ppp/2n1pn2/2pp4/2PP4/5NP1/PP2PPBP/RNBQK2R|
Reti/king's-knight opening|black-awkward-gen|Nf3 d5 d4 e6 c4 dxc4 e4 a6 Bxc4 Nf6|1.00|0|rnbqkb1r/1pp2ppp/p3pn2/8/2BPP3/5N2/PP3PPP/RNBQK2R|
Reti/king's-knight opening|white-awkward-gen|Nf3 d5 e3 Bf5 c4 e6 Ng1 d4 d3 dxe3|-0.39|0|rn1qkbnr/ppp2ppp/4p3/5b2/2P5/3Pp3/PP3PPP/RNBQKBNR|White moved a piece out and back again
Reti/king's-knight opening|black-awkward-gen|Nf3 d5 e3 e6 c4 a6 d4 Ba3 Nxa3 e5|5.77|1|rnbqk1nr/1pp2ppp/p7/3pp3/2PP4/N3PN2/PP3PPP/R1BQKB1R|Black is down 3 points of material
Reti/king's-knight opening|black-awkward-gen|Nf3 d5 e3 e6 d4 Nf6 c4 Be7 cxd5 O-O|1.08|0|rnbq1rk1/ppp1bppp/4pn2/3P4/3P4/4PN2/PP3PPP/RNBQKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 d5 e4 dxe4 Ng5 Bf5 Qe2 Nc6 Qb5 Qd7|-2.44|0|r3kbnr/pppqpppp/2n5/1Q3bN1/4p3/8/PPPP1PPP/RNB1KB1R|
Reti, King's Indian Attack setup|sideline|Nf3 d5 g3 Nf6 Bg2 g6 O-O Bg7 d3 O-O|-0.15|0|rnbq1rk1/ppp1ppbp/5np1/3p4/8/3P1NP1/PPP1PPBP/RNBQ1RK1|
Reti/king's-knight opening (Black king walks)|black-awkward-gen|Nf3 d5 g3 Nf6 d4 c5 c4 Kd7 Qa4+ Kd6|7.78|1|rnbq1b1r/pp2pppp/3k1n2/2pp4/Q1PP4/5NP1/PP2PP1P/RNB1KB1R|Black moved its king 2 times early and it sits on d6
Reti/king's-knight opening|balanced-gen|Nf3 d5 g3 c5 Bg2 Nc6 d4 Nf6 O-O h6|0.52|0|r1bqkb1r/pp2ppp1/2n2n1p/2pp4/3P4/5NP1/PPP1PPBP/RNBQ1RK1|
Reti/king's-knight opening|balanced-gen|Nf3 d5 g3 c6 b3 Bg4 Bb2 e6 h3 Bh5|-0.04|0|rn1qkbnr/pp3ppp/2p1p3/3p3b/8/1P3NPP/PBPPPP2/RN1QKB1R|
Reti/king's-knight opening|balanced-gen|Nf3 d5 g3 c6 c4 Bf5 Qb3 Qb6 Qxb6 axb6|0.22|0|rn2kbnr/1p2pppp/1pp5/3p1b2/2P5/5NP1/PP1PPP1P/RNB1KB1R|
Reti/king's-knight opening|black-awkward-gen|Nf3 d5 g3 g6 Bg2 h6 Ne5 c5 c4 Qd6|1.32|0|rnb1kbnr/pp2pp2/3q2pp/2ppN3/2P5/6P1/PP1PPPBP/RNBQK2R|
Reti/king's-knight opening|balanced-gen|Nf3 e6 c4 c5 g3 Nc6 Bg2 e5 d3 Be7|0.64|0|r1bqk1nr/pp1pbppp/2n5/2p1p3/2P5/3P1NP1/PP2PPBP/RNBQK2R|
Reti/king's-knight opening|both-loose-gen|Nf3 e6 e3 Nf6 d4 d5 c4 c5 cxd5 Nxd5|0.31|0|rnbqkb1r/pp3ppp/4p3/2pn4/3P4/4PN2/PP3PPP/RNBQKB1R|
Reti/king's-knight opening|white-awkward-gen|Nf3 e6 e4 d5 d3 dxe4 Nfd2 exd3 Nc3 dxc2|-2.01|0|rnbqkbnr/ppp2ppp/4p3/8/8/2N5/PPpN1PPP/R1BQKB1R|
Reti/king's-knight opening|balanced-gen|Nf3 e6 g3 d5 d4 c5 Bg2 cxd4 O-O Nf6|0.10|0|rnbqkb1r/pp3ppp/4pn2/3p4/3p4/5NP1/PPP1PPBP/RNBQ1RK1|
Irregular opening|white-awkward-gen|Nh3 Nc6 g3 e5 Bg2 d5 Ng1 Nf6 e4 dxe4|-2.98|0|r1bqkb1r/ppp2ppp/2n2n2/4p3/4p3/6P1/PPPP1PBP/RNBQK1NR|White moved a piece out and back again
Irregular opening|white-awkward-gen|Nh3 Nf6 f4 b6 d3 d5 e4 dxe4 Ng5 exd3|-0.92|0|rnbqkb1r/p1p1pppp/1p3n2/6N1/5P2/3p4/PPP3PP/RNBQKB1R|
Irregular opening|both-loose-gen|Nh3 d5 e3 Nc6 Bd3 Bxh3 e4 Nf6 b4 Bc8|-5.31|1|r1bqkb1r/ppp1pppp/2n2n2/3p4/1P2P3/3B4/P1PP1PPP/RNBQK2R|Black moved a piece out and back again; White is down 3 points of material
Irregular opening|both-loose-gen|Nh3 h6 g3 e5 e3 g5 Bd3 Nc6 f3 Bg7|-1.27|0|r1bqk1nr/pppp1pb1/2n4p/4p1p1/8/3BPPPN/PPPP3P/RNBQK2R|
White rook lift Ra3|awkward|a4 d5 Ra3 e5 Rg3 Nf6 d3 Nc6 Nd2 Bd6|-1.28|0|r1bqk2r/ppp2ppp/2nb1n2/3pp3/P7/3P2R1/1PPNPPPP/2BQKBNR|
Irregular opening|white-awkward-gen|a4 e5 d4 exd4 a5 Nf6 h3 c5 c4 d5|-1.99|0|rnbqkb1r/pp3ppp/5n2/P1pp4/2Pp4/7P/1P2PPP1/RNBQKBNR|
Nimzo-Larsen, ...d5 ...c5|sideline|b3 d5 Bb2 c5 e3 Nc6 Bb5 Bd7 Nf3 Nf6|0.16|0|r2qkb1r/pp1bpppp/2n2n2/1Bpp4/8/1P2PN2/PBPP1PPP/RN1QK2R|
Irregular opening|white-awkward-gen|b3 e5 Bb2 Nc6 c4 Nf6 Nf3 e4 e3 exf3|-3.73|0|r1bqkb1r/pppp1ppp/2n2n2/8/2P5/1P2Pp2/PB1P1PPP/RN1QKB1R|
Irregular opening|both-loose-gen|b3 e6 Nh3 e5 c4 Qf6 Nc3 Nh6 Ne4 Qg6|-0.15|0|rnb1kb1r/pppp1ppp/6qn/4p3/2P1N3/1P5N/P2PPPPP/R1BQKB1R|Black brought its queen out early
Sokolsky|unusual|b4 e5 Bb2 Bxb4 Bxe5 Nf6 Nf3 O-O e3 d5|-0.40|0|rnbq1rk1/ppp2ppp/5n2/3pB3/1b6/4PN2/P1PP1PPP/RN1QKB1R|
Irregular opening|white-awkward-gen|c3 Nf6 b3 e5 c4 d5 cxd5 Qxd5 Nc3 Qc5|-0.20|0|rnb1kb1r/ppp2ppp/5n2/2q1p3/8/1PN5/P2PPPPP/R1BQKBNR|
Irregular opening|white-awkward-gen|c3 e5 d4 e4 Bf4 c6 f3 f5 e3 Be7|0.16|0|rnbqk1nr/pp1pb1pp/2p5/5p2/3PpB2/2P1PP2/PP4PP/RN1QKBNR|
Irregular opening|both-loose-gen|c3 e5 e4 d5 Nf3 a6 Qe2 dxe4 d4 exf3|-4.23|0|rnbqkbnr/1pp2ppp/p7/4p3/3P4/2P2p2/PP2QPPP/RNB1KB1R|
English, Mikenas|sideline|c4 Nf6 Nc3 e6 e4 d5 e5 d4 exf6 dxc3|0.34|0|rnbqkb1r/ppp2ppp/4pP2/8/2P5/2p5/PP1P1PPP/R1BQKBNR|
English-type (Black king walks)|both-loose-gen|c4 c5 Nc3 Nf6 Nf3 Nc6 d3 e6 Bg5 Ke7|1.09|0|r1bq1b1r/pp1pkppp/2n1pn2/2p3B1/2P5/2NP1N2/PP2PPPP/R2QKB1R|Black moved its king once early and it sits on e7
English-type|white-awkward-gen|c4 c5 Nf3 Nf6 g3 Nc6 h3 e5 b4 cxb4|-1.99|0|r1bqkb1r/pp1p1ppp/2n2n2/4p3/1pP5/5NPP/P2PPP2/RNBQKB1R|
English-type|white-awkward-gen|c4 c5 g3 Nc6 Bg2 g6 e4 d6 a4 h5|-0.49|0|r1bqkbnr/pp2pp2/2np2p1/2p4p/P1P1P3/6P1/1P1P1PBP/RNBQK1NR|
English-type|black-awkward-gen|c4 d5 d4 Na6 cxd5 Nf6 Nf3 Nxd5 e4 Ndb4|3.37|0|r1bqkb1r/ppp1pppp/n7/8/1n1PP3/5N2/PP3PPP/RNBQKB1R|
English-type|both-loose-gen|c4 e5 Na3 Nc6 Nb5 f5 d3 Nf6 Nd4 exd4|-5.03|1|r1bqkb1r/pppp2pp/2n2n2/5p2/2Pp4/3P4/PP2PPPP/R1BQKBNR|White is down 3 points of material
English, Four Knights ...Bb4|sideline|c4 e5 Nc3 Nf6 Nf3 Nc6 e3 Bb4 Qc2 Bxc3|0.00|0|r1bqk2r/pppp1ppp/2n2n2/4p3/2P5/2b1PN2/PPQP1PPP/R1B1KB1R|
English, Reversed Sicilian|mainstream|c4 e5 Nc3 Nf6 Nf3 Nc6 g3 Bb4 Bg2 O-O|0.11|0|r1bq1rk1/pppp1ppp/2n2n2/4p3/1bP5/2N2NP1/PP1PPPBP/R1BQK2R|
English-type|balanced-gen|c4 e5 Nc3 Nf6 g3 Bb4 Nf3 Bxc3 dxc3 d6|-0.29|0|rnbqk2r/ppp2ppp/3p1n2/4p3/2P5/2P2NP1/PP2PP1P/R1BQKB1R|
English-type|balanced-gen|c4 e5 Nc3 Nf6 g3 c6 Nf3 d6 Bg2 h6|0.50|0|rnbqkb1r/pp3pp1/2pp1n1p/4p3/2P5/2N2NP1/PP1PPPBP/R1BQK2R|
English-type|both-loose-gen|c4 e5 d3 Bb4+ Bd2 a5 a3 b5 axb4 h6|5.46|1|rnbqk1nr/2pp1pp1/7p/pp2p3/1PP5/3P4/1P1BPPPP/RN1QKBNR|Black is down 3 points of material
English-type|white-awkward-gen|c4 e5 d3 Nc6 Nf3 Nf6 Bg5 h6 Bd2 Be7|-0.29|0|r1bqk2r/ppppbpp1/2n2n1p/4p3/2P5/3P1N2/PP1BPPPP/RN1QKB1R|
English-type|black-awkward-gen|c4 e5 d3 Nh6 Nf3 d6 e4 Qd7 Nc3 Qf5|7.18|1|rnb1kb1r/ppp2ppp/3p3n/4pq2/2P1P3/2NP1N2/PP3PPP/R1BQKB1R|
English-type (Black king walks)|both-loose-gen|c4 e5 f4 d6 Qc2 exf4 Qe4+ Kd7 Qg6 hxg6|-7.31|1|rnbq1bnr/pppk1pp1/3p2p1/8/2P2p2/8/PP1PP1PP/RNB1KBNR|White brought its queen out early; Black moved its king once early and it sits on d7; White is down 10 points of material
English-type|white-awkward-gen|c4 e6 g3 Nf6 d4 Be7 Bg2 d5 Nc3 O-O|0.21|0|rnbq1rk1/ppp1bppp/4pn2/3p4/2PP4/2N3P1/PP2PPBP/R1BQK1NR|
Indian-type|white-awkward-gen|d4 Nf6 Be3 e6 g3 d5 Qc1 c5 c3 Nc6|-0.32|0|r1bqkb1r/pp3ppp/2n1pn2/2pp4/3P4/2P1B1P1/PP2PP1P/RNQ1KBNR|
Indian-type (White king walks)|both-loose-gen|d4 Nf6 Bf4 b6 Kd2 g5 Bxg5 e5 f4 Rg8|0.72|0|rnbqkbr1/p1pp1p1p/1p3n2/4p1B1/3P1P2/8/PPPKP1PP/RN1Q1BNR|White moved its king once early and it sits on d2
Indian-type|balanced-gen|d4 Nf6 Bf4 c5 dxc5 Nc6 Nf3 e6 c3 Bxc5|-0.27|0|r1bqk2r/pp1p1ppp/2n1pn2/2b5/5B2/2P2N2/PP2PPPP/RN1QKB1R|
Trompowsky, ...d5|sideline|d4 Nf6 Bg5 d5 e3 c5 Bxf6 gxf6 c4 dxc4|-0.21|0|rnbqkb1r/pp2pp1p/5p2/2p5/2pP4/4P3/PP3PPP/RN1QKBNR|
Indian-type|balanced-gen|d4 Nf6 Nf3 d5 c4 dxc4 e3 c5 Bxc4 a6|0.32|0|rnbqkb1r/1p2pppp/p4n2/2p5/2BP4/4PN2/PP3PPP/RNBQK2R|
Indian-type|both-loose-gen|d4 Nf6 Nf3 e6 g3 Ng4 Nc3 Nf6 Nd5 c5|0.64|0|rnbqkb1r/pp1p1ppp/4pn2/2pN4/3P4/5NP1/PPP1PP1P/R1BQKB1R|
Torre vs King's Indian setup|sideline|d4 Nf6 Nf3 g6 Bg5 Bg7 Nbd2 O-O e3 d6|0.07|0|rnbq1rk1/ppp1ppbp/3p1np1/6B1/3P4/4PN2/PPPN1PPP/R2QKB1R|
Indian-type|white-awkward-gen|d4 Nf6 Nf3 g6 a4 Bg7 c4 d5 cxd5 O-O|0.04|0|rnbq1rk1/ppp1ppbp/5np1/3P4/P2P4/5N2/1P2PPPP/RNBQKB1R|
Indian-type|black-awkward-gen|d4 Nf6 c4 Ne4 Qc2 e6 Qxe4 b5 Qxa8 Bb7|7.31|1|Qn1qkb1r/pbpp1ppp/4p3/1p6/2PP4/8/PP2PPPP/RNB1KBNR|White brought its queen out early; Black is down 8 points of material
Indian-type|black-awkward-gen|d4 Nf6 c4 Ng4 Nf3 c5 d5 e6 h3 Nf6|1.50|0|rnbqkb1r/pp1p1ppp/4pn2/2pP4/2P5/5N1P/PP2PPP1/RNBQKB1R|
Black knight shuffle ...Ng8-f6-g8|awkward|d4 Nf6 c4 Ng8 Nc3 Nf6 Nf3 d5 cxd5 Nxd5|1.39|0|rnbqkb1r/ppp1pppp/8/3n4/3P4/2N2N2/PP2PPPP/R1BQKB1R|
Indian-type|black-awkward-gen|d4 Nf6 c4 Nh5 g4 Nf6 g5 Nh5 e4 g6|1.19|0|rnbqkb1r/pppppp1p/6p1/6Pn/2PPP3/8/PP3P1P/RNBQKBNR|
Indian-type|black-awkward-gen|d4 Nf6 c4 a5 Nf3 g6 Nc3 Rg8 c5 a4|2.72|0|rnbqkbr1/1ppppp1p/5np1/2P5/p2P4/2N2N2/PP2PPPP/R1BQKB1R|
Benko, Accepted|sideline|d4 Nf6 c4 c5 d5 b5 cxb5 a6 bxa6 Bxa6|0.74|0|rn1qkb1r/3ppppp/b4n2/2pP4/8/8/PP2PPPP/RNBQKBNR|
Czech Benoni|unusual|d4 Nf6 c4 c5 d5 e5 Nc3 d6 e4 Be7|1.28|0|rnbqk2r/pp2bppp/3p1n2/2pPp3/2P1P3/2N5/PP3PPP/R1BQKBNR|
Black king walk ...Ke7 vs the Benoni|awkward|d4 Nf6 c4 c5 d5 e5 dxe6 fxe6 Nc3 Ke7|1.45|0|rnbq1b1r/pp1pk1pp/4pn2/2p5/2P5/2N5/PP2PPPP/R1BQKBNR|Black moved its king once early and it sits on e7
Indian-type|balanced-gen|d4 Nf6 c4 c6 Nc3 d5 cxd5 Nxd5 e4 Nxc3|0.85|0|rnbqkb1r/pp2pppp/2p5/8/3PP3/2n5/PP3PPP/R1BQKBNR|
Indian-type|balanced-gen|d4 Nf6 c4 c6 Nc3 d5 cxd5 cxd5 Bf4 Nc6|0.38|0|r1bqkb1r/pp2pppp/2n2n2/3p4/3P1B2/2N5/PP2PPPP/R2QKBNR|
Indian-type|white-awkward-gen|d4 Nf6 c4 c6 Nf3 d5 Qc2 Bg4 Ne5 e6|0.33|0|rn1qkb1r/pp3ppp/2p1pn2/3pN3/2PP2b1/8/PPQ1PPPP/RNB1KB1R|
Indian-type|white-awkward-gen|d4 Nf6 c4 c6 Nf3 g6 d5 cxd5 e3 dxc4|-1.59|0|rnbqkb1r/pp1ppp1p/5np1/8/2p5/4PN2/PP3PPP/RNBQKB1R|
Indian-type|white-awkward-gen|d4 Nf6 c4 c6 c5 d5 g3 e5 Bg2 exd4|-1.60|0|rnbqkb1r/pp3ppp/2p2n2/2Pp4/3p4/6P1/PP2PPBP/RNBQK1NR|
Indian-type|white-awkward-gen|d4 Nf6 c4 d5 Nf3 dxc4 Qa4+ Nbd7 Bd2 a6|-0.51|0|r1bqkb1r/1ppnpppp/p4n2/8/Q1pP4/5N2/PP1BPPPP/RN2KB1R|
Indian-type|balanced-gen|d4 Nf6 c4 d6 Nf3 Nbd7 h3 e5 Nc3 e4|0.21|0|r1bqkb1r/pppn1ppp/3p1n2/8/2PPp3/2N2N1P/PP2PPP1/R1BQKB1R|
Nimzo-Indian, Samisch|sideline|d4 Nf6 c4 e6 Nc3 Bb4 a3 Bxc3+ bxc3 c5|0.23|0|rnbqk2r/pp1p1ppp/4pn2/2p5/2PP4/P1P5/4PPPP/R1BQKBNR|
Indian-type (Black king walks)|black-awkward-gen|d4 Nf6 c4 e6 Nc3 Bb4 a3 Kf8 axb4 c5|6.46|1|rnbq1k1r/pp1p1ppp/4pn2/2p5/1PPP4/2N5/1P2PPPP/R1BQKBNR|Black moved its king once early and it sits on f8; Black is down 3 points of material
Nimzo-Indian, Rubinstein|mainstream|d4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 d5|0.15|0|rnbq1rk1/ppp2ppp/4pn2/3p4/1bPP4/2NBP3/PP3PPP/R1BQK1NR|
Indian-type|black-awkward-gen|d4 Nf6 c4 e6 Nc3 c5 d5 exd5 cxd5 c4|1.66|0|rnbqkb1r/pp1p1ppp/5n2/3P4/2p5/2N5/PP2PPPP/R1BQKBNR|
Indian-type|black-awkward-gen|d4 Nf6 c4 e6 Nc3 d5 Bg5 Nbd7 cxd5 e5|1.69|0|r1bqkb1r/pppn1ppp/5n2/3Pp1B1/3P4/2N5/PP2PPPP/R2QKBNR|
Queen's Indian, Petrosian|mainstream|d4 Nf6 c4 e6 Nf3 b6 a3 Ba6 Qc2 Bb7|0.31|0|rn1qkb1r/pbpp1ppp/1p2pn2/8/2PP4/P4N2/1PQ1PPPP/RNB1KB1R|
Indian-type|white-awkward-gen|d4 Nf6 c4 e6 Nf3 d5 Bg5 Bb4+ Qd2 Bxd2+|-4.84|0|rnbqk2r/ppp2ppp/4pn2/3p2B1/2PP4/5N2/PP1bPPPP/RN2KB1R|
Indian-type|balanced-gen|d4 Nf6 c4 e6 g3 Bb4+ Nc3 O-O Bg2 d5|0.01|0|rnbq1rk1/ppp2ppp/4pn2/3p4/1bPP4/2N3P1/PP2PPBP/R1BQK1NR|
Indian-type|white-awkward-gen|d4 Nf6 c4 e6 g3 Be7 Nf3 O-O Bg2 c6|0.38|0|rnbq1rk1/pp1pbppp/2p1pn2/8/2PP4/5NP1/PP2PPBP/RNBQK2R|
Catalan, Open|mainstream|d4 Nf6 c4 e6 g3 d5 Bg2 dxc4 Nf3 c5|0.40|0|rnbqkb1r/pp3ppp/4pn2/2p5/2pP4/5NP1/PP2PPBP/RNBQK2R|
King's Indian, Samisch|mainstream|d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O|0.32|0|rnbq1rk1/ppp1ppbp/3p1np1/8/2PPP3/2N2P2/PP4PP/R1BQKBNR|
King's Indian, Four Pawns|sideline|d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f4 O-O|0.34|0|rnbq1rk1/ppp1ppbp/3p1np1/8/2PPPP2/2N5/PP4PP/R1BQKBNR|
Grunfeld, Russian|sideline|d4 Nf6 c4 g6 Nc3 d5 Nf3 Bg7 Qb3 dxc4|0.37|0|rnbqk2r/ppp1ppbp/5np1/8/2pP4/1QN2N2/PP2PPPP/R1B1KB1R|
Indian-type|black-awkward-gen|d4 Nf6 c4 g6 Nc3 d5 Nf3 Nc6 Bf4 Ng4|3.83|0|r1bqkb1r/ppp1pp1p/2n3p1/3p4/2PP1Bn1/2N2N2/PP2PPPP/R2QKB1R|
King's Indian, Fianchetto|mainstream|d4 Nf6 c4 g6 Nf3 Bg7 g3 O-O Bg2 d6|0.49|0|rnbq1rk1/ppp1ppbp/3p1np1/8/2PP4/5NP1/PP2PPBP/RNBQK2R|
Indian-type|balanced-gen|d4 Nf6 c4 g6 Nf3 b6 Nc3 Bg7 e4 d6|0.78|0|rnbqk2r/p1p1ppbp/1p1p1np1/8/2PPP3/2N2N2/PP3PPP/R1BQKB1R|
Indian-type|black-awkward-gen|d4 Nf6 c4 g6 Qc2 d5 cxd5 Ne4 Qxe4 c5|4.22|0|rnbqkb1r/pp2pp1p/6p1/2pP4/3PQ3/8/PP2PPPP/RNB1KBNR|White brought its queen out early; Black is down 4 points of material
Indian-type|balanced-gen|d4 Nf6 e3 d5 Nf3 c5 dxc5 a5 Nc3 e6|0.40|0|rnbqkb1r/1p3ppp/4pn2/p1Pp4/8/2N1PN2/PPP2PPP/R1BQKB1R|
Indian-type|black-awkward-gen|d4 Nf6 e3 d5 Nf3 e6 Bd3 Be7 O-O b5|1.57|0|rnbqk2r/p1p1bppp/4pn2/1p1p4/3P4/3BPN2/PPP2PPP/RNBQ1RK1|
Indian-type|balanced-gen|d4 Nf6 g3 a5 Bg2 g6 e4 c6 e5 Ng8|1.43|0|rnbqkbnr/1p1ppp1p/2p3p1/p3P3/3P4/6P1/PPP2PBP/RNBQK1NR|Black moved a piece out and back again
Indian-type|balanced-gen|d4 Nf6 g3 d5 c3 e6 Bg2 h6 c4 Be7|-0.02|0|rnbqk2r/ppp1bpp1/4pn1p/3p4/2PP4/6P1/PP2PPBP/RNBQK1NR|
Queen's pawn game|both-loose-gen|d4 a5 e4 d6 Be2 e5 dxe5 Be7 f4 dxe5|0.76|0|rnbqk1nr/1pp1bppp/8/p3p3/4PP2/8/PPP1B1PP/RNBQK1NR|
Polish Defence|unusual|d4 b5 e4 Bb7 Bxb5 Bxe4 Nf3 Nf6 O-O e6|1.12|0|rn1qkb1r/p1pp1ppp/4pn2/1B6/3Pb3/5N2/PPP2PPP/RNBQ1RK1|
Old Benoni|unusual|d4 c5 d5 e5 e4 d6 Nc3 Be7 Nf3 Bg4|1.44|0|rn1qk1nr/pp2bppp/3p4/2pPp3/4P1b1/2N2N2/PPP2PPP/R1BQKB1R|
Queen's pawn game|balanced-gen|d4 c6 c4 Nf6 e3 e6 Nf3 a6 Nc3 d5|0.41|0|rnbqkb1r/1p3ppp/p1p1pn2/3p4/2PP4/2N1PN2/PP3PPP/R1BQKB1R|
Queen's pawn game|balanced-gen|d4 c6 e4 d6 f4 d5 e5 Bf5 g4 Bd7|0.43|0|rn1qkbnr/pp1bpppp/2p5/3pP3/3P1PP1/8/PPP4P/RNBQKBNR|
Queen's pawn game|white-awkward-gen|d4 d5 Bd2 Nf6 c4 g6 Nf3 c6 a3 dxc4|-0.31|0|rnbqkb1r/pp2pp1p/2p2np1/8/2pP4/P4N2/1P1BPPPP/RN1QKB1R|
Queen's pawn game|white-awkward-gen|d4 d5 Bf4 Nf6 Nd2 Nh5 a3 Nxf4 c4 e6|-3.65|0|rnbqkb1r/ppp2ppp/4p3/3p4/2PP1n2/P7/1P1NPPPP/R2QKBNR|White is down 3 points of material
London vs ...c5|sideline|d4 d5 Bf4 c5 e3 Nc6 c3 Nf6 Nd2 e6|0.20|0|r1bqkb1r/pp3ppp/2n1pn2/2pp4/3P1B2/2P1P3/PP1N1PPP/R2QKBNR|
Bishop to h6 offered|awkward|d4 d5 Bh6 gxh6 e3 Nf6 Nf3 e6 Bd3 c5|-4.29|0|rnbqkb1r/pp3p1p/4pn1p/2pp4/3P4/3BPN2/PPP2PPP/RN1QK2R|White is down 3 points of material
Veresov|sideline|d4 d5 Nc3 Nf6 Bg5 Nbd7 Nf3 e6 e3 Be7|-0.21|0|r1bqk2r/pppnbppp/4pn2/3p2B1/3P4/2N1PN2/PPP2PPP/R2QKB1R|
Queen's pawn game|white-awkward-gen|d4 d5 Nf3 Nf6 Na3 e6 e3 c5 Nb1 Bd6|-0.32|0|rnbqk2r/pp3ppp/3bpn2/2pp4/3P4/4PN2/PPP2PPP/RNBQKB1R|White moved a piece out and back again
Queen's pawn game|balanced-gen|d4 d5 Nf3 Nf6 c4 c6 Qc2 Bg4 e3 e6|0.06|0|rn1qkb1r/pp3ppp/2p1pn2/3p4/2PP2b1/4PN2/PPQ2PPP/RNB1KB1R|
Queen's pawn game|black-awkward-gen|d4 d5 Nf3 Nf6 c4 e6 Bg5 dxc4 e4 c5|0.16|0|rnbqkb1r/pp3ppp/4pn2/2p3B1/2pPP3/5N2/PP3PPP/RN1QKB1R|
Queen's pawn game|balanced-gen|d4 d5 Nf3 c5 dxc5 Nf6 b4 a5 c3 axb4|0.14|0|rnbqkb1r/1p2pppp/5n2/2Pp4/1p6/2P2N2/P3PPPP/RNBQKB1R|
Queen's pawn game|black-awkward-gen|d4 d5 Nf3 e6 Bg5 Be7 Bf4 g5 Bd2 a6|0.30|0|rnbqk1nr/1pp1bp1p/p3p3/3p2p1/3P4/5N2/PPPBPPPP/RN1QKB1R|
Queen's pawn game|white-awkward-gen|d4 d5 Qd2 Nf6 a4 c5 Nf3 cxd4 Qf4 h5|-1.51|0|rnbqkb1r/pp2ppp1/5n2/3p3p/P2p1Q2/5N2/1PP1PPPP/RNB1KB1R|White brought its queen out early
Queen's pawn game|white-awkward-gen|d4 d5 a3 Nf6 f3 e6 c3 Bd6 e4 e5|-0.83|0|rnbqk2r/ppp2ppp/3b1n2/3pp3/3PP3/P1P2P2/1P4PP/RNBQKBNR|
Queen's pawn game|both-loose-gen|d4 d5 c3 e6 Qd2 c5 g3 Qb6 Bg2 Nf6|-0.35|0|rnb1kb1r/pp3ppp/1q2pn2/2pp4/3P4/2P3P1/PP1QPPBP/RNB1K1NR|White brought its queen out early
Baltic Defence|unusual|d4 d5 c4 Bf5 cxd5 Bxb1 Rxb1 Qxd5 Nf3 Nc6|1.21|0|r3kbnr/ppp1pppp/2n5/3q4/3P4/5N2/PP2PPPP/1RBQKB1R|
Chigorin Defence|unusual|d4 d5 c4 Nc6 Nc3 Nf6 Nf3 Bg4 cxd5 Nxd5|1.12|0|r2qkb1r/ppp1pppp/2n5/3n4/3P2b1/2N2N2/PP2PPPP/R1BQKB1R|
Queen's Gambit-type|black-awkward-gen|d4 d5 c4 Nf6 cxd5 Nc6 dxc6 bxc6 g3 c5|5.64|1|r1bqkb1r/p1p1pppp/5n2/2p5/3P4/6P1/PP2PP1P/RNBQKBNR|Black is down 3 points of material
Queen's Gambit-type|white-awkward-gen|d4 d5 c4 Nf6 cxd5 c6 Na3 cxd5 Be3 e5|-1.36|0|rnbqkb1r/pp3ppp/5n2/3pp3/3P4/N3B3/PP2PPPP/R2QKBNR|
Queen's Gambit-type|balanced-gen|d4 d5 c4 Nf6 cxd5 c6 dxc6 Nxc6 Nf3 e5|0.75|0|r1bqkb1r/pp3ppp/2n2n2/4p3/3P4/5N2/PP2PPPP/RNBQKB1R|
Queen's Gambit-type|black-awkward-gen|d4 d5 c4 Nh6 cxd5 c6 e4 cxd5 exd5 g6|1.14|0|rnbqkb1r/pp2pp1p/6pn/3P4/3P4/8/PP3PPP/RNBQKBNR|
Semi-Slav, Botvinnik|sideline|d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 Bg5 dxc4|0.75|0|rnbqkb1r/pp3ppp/2p1pn2/6B1/2pP4/2N2N2/PP2PPPP/R2QKB1R|
Queen's Gambit-type|white-awkward-gen|d4 d5 c4 c6 e3 e6 Nf3 Bd6 Bd3 f5|0.40|0|rnbqk1nr/pp4pp/2pbp3/3p1p2/2PP4/3BPN2/PP3PPP/RNBQK2R|
Queen's Gambit-type|balanced-gen|d4 d5 c4 dxc4 e3 c5 Nc3 e6 Nf3 a6|0.24|0|rnbqkbnr/1p3ppp/p3p3/2p5/2pP4/2N1PN2/PP3PPP/R1BQKB1R|
Albin Countergambit|unusual|d4 d5 c4 e5 dxe5 d4 Nf3 Nc6 g3 Be6|1.19|0|r2qkbnr/ppp2ppp/2n1b3/4P3/2Pp4/5NP1/PP2PP1P/RNBQKB1R|
Queen's Gambit-type|white-awkward-gen|d4 d5 c4 e6 Nc3 Bb4 e3 Nf6 b3 Bxc3+|-5.55|1|rnbqk2r/ppp2ppp/4pn2/3p4/2PP4/1Pb1P3/P4PPP/R1BQKBNR|White is down 3 points of material
Queen's Gambit Declined, Lasker|mainstream|d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 h6|0.27|0|rnbqk2r/ppp1bpp1/4pn1p/3p2B1/2PP4/2N1P3/PP3PPP/R2QKBNR|
QGD, Ragozin|mainstream|d4 d5 c4 e6 Nc3 Nf6 Nf3 Bb4 cxd5 exd5|0.11|0|rnbqk2r/ppp2ppp/5n2/3p4/1b1P4/2N2N2/PP2PPPP/R1BQKB1R|
Queen's Gambit Declined, Tartakower|mainstream|d4 d5 c4 e6 Nc3 Nf6 Nf3 Be7 Bg5 h6|0.22|0|rnbqk2r/ppp1bpp1/4pn1p/3p2B1/2PP4/2N2N2/PP2PPPP/R2QKB1R|
QGD, Exchange|mainstream|d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Be7|0.28|0|rnbqk2r/ppp1bppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR|
Queen's Gambit-type|black-awkward-gen|d4 d5 c4 e6 Nc3 c5 cxd5 Be7 dxc5 Nd7|2.56|0|r1bqk1nr/pp1nbppp/4p3/2PP4/8/2N5/PP2PPPP/R1BQKBNR|Black is down 2 points of material
Queen's Gambit-type|black-awkward-gen|d4 d5 c4 e6 Nf3 a6 Nc3 Nf6 cxd5 Nxd5|0.70|0|rnbqkb1r/1pp2ppp/p3p3/3n4/3P4/2N2N2/PP2PPPP/R1BQKB1R|
Queen's Gambit-type|white-awkward-gen|d4 d5 c4 e6 Nf3 c5 Nh4 Qxh4 g4 cxd4|-4.82|0|rnb1kbnr/pp3ppp/4p3/3p4/2Pp2Pq/8/PP2PP1P/RNBQKB1R|
Queen's Gambit-type|black-awkward-gen|d4 d5 c4 e6 Nf3 g5 Bxg5 Be7 Bf4 c5|2.91|0|rnbqk1nr/pp2bp1p/4p3/2pp4/2PP1B2/5N2/PP2PPPP/RN1QKB1R|
Queen's Gambit-type|white-awkward-gen|d4 d5 c4 e6 e4 dxe4 Be3 Nc6 Nc3 Nh6|-0.32|0|r1bqkb1r/ppp2ppp/2n1p2n/8/2PPp3/2N1B3/PP3PPP/R2QKBNR|
Queen's pawn game|white-awkward-gen|d4 d5 e3 Nf6 Nf3 c5 dxc5 e6 Bc4 dxc4|-4.25|0|rnbqkb1r/pp3ppp/4pn2/2P5/2p5/4PN2/PPP2PPP/RNBQK2R|White is down 2 points of material
Queen's pawn game|black-awkward-gen|d4 d5 e3 e6 Nf3 b5 Bxb5+ c6 Bd3 Nd7|1.76|0|r1bqkbnr/p2n1ppp/2p1p3/3p4/3P4/3BPN2/PPP2PPP/RNBQK2R|
Queen's pawn game|black-awkward-gen|d4 d5 e3 e6 c4 Nh6 Nf3 c6 Bd2 Nd7|0.61|0|r1bqkb1r/pp1n1ppp/2p1p2n/3p4/2PP4/4PN2/PP1B1PPP/RN1QKB1R|
Blackmar-Diemer Gambit|unusual|d4 d5 e4 dxe4 Nc3 Nf6 f3 exf3 Nxf3 e6|-0.33|0|rnbqkb1r/ppp2ppp/4pn2/8/3P4/2N2N2/PPP3PP/R1BQKB1R|
Queen's pawn game (White king walks)|white-awkward-gen|d4 d5 g3 c5 a3 cxd4 b4 e5 Kd2 Nf6|-3.61|0|rnbqkb1r/pp3ppp/5n2/3pp3/1P1p4/P5P1/2PKPP1P/RNBQ1BNR|White moved its king once early and it sits on d2
Queen's pawn game|both-loose-gen|d4 d5 g3 c6 Nf3 e5 a3 Nf6 e4 Qa5+|0.18|0|rnb1kb1r/pp3ppp/2p2n2/q2pp3/3PP3/P4NP1/1PP2P1P/RNBQKB1R|
Queen's pawn game|white-awkward-gen|d4 d5 g3 c6 Nf3 g6 g4 Bxg4 Bh6 Nxh6|-5.98|1|rn1qkb1r/pp2pp1p/2p3pn/3p4/3P2b1/5N2/PPP1PP1P/RN1QKB1R|White is down 4 points of material
Queen's pawn game|black-awkward-gen|d4 d6 e4 Bf5 exf5 Nh6 Bd3 c6 Bxh6 e6|7.37|1|rn1qkb1r/pp3ppp/2ppp2B/5P2/3P4/3B4/PPP2PPP/RN1QK1NR|Black is down 6 points of material
Queen's pawn game|black-awkward-gen|d4 d6 e4 e5 dxe5 Be6 Bf4 a6 Nc3 Be7|2.10|0|rn1qk1nr/1pp1bppp/p2pb3/4P3/4PB2/2N5/PPP2PPP/R2QKBNR|
Englund Gambit|unusual|d4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Bd2 Qxb2|1.70|0|r1b1kbnr/pppp1ppp/2n5/4P3/8/5N2/PqPBPPPP/RN1QKB1R|Black brought its queen out early
Queen's pawn game|balanced-gen|d4 e6 Nc3 Nf6 e4 d5 Bg5 h6 Bxf6 Qxf6|0.43|0|rnb1kb1r/ppp2pp1/4pq1p/3p4/3PP3/2N5/PPP2PPP/R2QKBNR|
Queen's pawn game|balanced-gen|d4 e6 Nc3 d5 e4 Nf6 e5 Ne4 Nxe4 dxe4|0.86|0|rnbqkb1r/ppp2ppp/4p3/4P3/3Pp3/8/PPP2PPP/R1BQKBNR|
Queen's pawn game|black-awkward-gen|d4 e6 e4 Ba3 Nxa3 d5 e5 b6 c3 Nc6|6.28|1|r1bqk1nr/p1p2ppp/1pn1p3/3pP3/3P4/N1P5/PP3PPP/R1BQKBNR|Black is down 3 points of material
Queen's pawn game|balanced-gen|d4 e6 e4 d5 Nc3 dxe4 Nxe4 Be7 c3 Nd7|0.53|0|r1bqk1nr/pppnbppp/4p3/8/3PN3/2P5/PP3PPP/R1BQKBNR|
Queen's pawn game|balanced-gen|d4 e6 e4 h6 Bd3 d5 Nc3 Nc6 Nf3 dxe4|0.92|0|r1bqkbnr/ppp2pp1/2n1p2p/8/3Pp3/2NB1N2/PPP2PPP/R1BQK2R|
Queen's pawn game|white-awkward-gen|d4 e6 e4 h6 Bxh6 Nxh6 Nc3 Bb4 Ba6 Bxc3+|-5.72|1|rnbqk2r/pppp1pp1/B3p2n/8/3PP3/2b5/PPP2PPP/R2QK1NR|
Dutch, Stonewall|sideline|d4 f5 c4 Nf6 g3 e6 Bg2 d5 Nf3 c6|0.44|0|rnbqkb1r/pp4pp/2p1pn2/3p1p2/2PP4/5NP1/PP2PPBP/RNBQK2R|
Black ...f5 and ...Kf7|awkward|d4 f5 e4 fxe4 Nc3 Kf7 Nxe4 Nf6 Bd3 e6|2.61|0|rnbq1b1r/pppp1kpp/4pn2/8/3PN3/3B4/PPP2PPP/R1BQK1NR|Black moved its king once early and it sits on f7
Dutch, Leningrad|sideline|d4 f5 g3 Nf6 Bg2 g6 Nf3 Bg7 O-O O-O|0.62|0|rnbq1rk1/ppppp1bp/5np1/5p2/3P4/5NP1/PPP1PPBP/RNBQ1RK1|
Queen's pawn game|black-awkward-gen|d4 g5 Bxg5 c5 Nf3 Qb6 Nc3 Qa5 d5 Na6|3.77|0|r1b1kbnr/pp1ppp1p/n7/q1pP2B1/8/2N2N2/PPP1PPPP/R2QKB1R|Black brought its queen out early
Queen's pawn game|both-loose-gen|d4 g5 a3 Bg7 c4 d6 c5 a6 Qc2 Bg4|0.14|0|rn1qk1nr/1pp1ppbp/p2p4/2P3p1/3P2b1/P7/1PQ1PPPP/RNB1KBNR|
Queen's pawn game|both-loose-gen|d4 g5 a4 g4 e4 d5 Ne2 dxe4 h4 a6|-0.20|0|rnbqkbnr/1pp1pp1p/p7/8/P2Pp1pP/8/1PP1NPP1/RNBQKB1R|
Queen's pawn game|black-awkward-gen|d4 g6 e4 d6 Nc3 Bg7 Nf3 Nf6 Be3 O-O|0.50|0|rnbq1rk1/ppp1ppbp/3p1np1/8/3PP3/2N1BN2/PPP2PPP/R2QKB1R|
Queen's pawn game|black-awkward-gen|d4 g6 e4 d6 f4 Nf6 Nc3 a5 e5 dxe5|0.89|0|rnbqkb1r/1pp1pp1p/5np1/p3p3/3P1P2/2N5/PPP3PP/R1BQKBNR|
Black ...h5 and ...Rh6|awkward|d4 h5 e4 Rh6 Bxh6 Nxh6 Nf3 d6 Nc3 g6|3.10|0|rnbqkb2/ppp1pp2/3p2pn/7p/3PP3/2N2N2/PPP2PPP/R2QKB1R|Black is down 2 points of material
Queen's pawn game|black-awkward-gen|d4 h6 Nc3 d5 e4 dxe4 Nxe4 g5 h4 e5|2.29|0|rnbqkbnr/ppp2p2/7p/4p1p1/3PN2P/8/PPP2PP1/R1BQKBNR|
Black pawn parade ...h6 ...a6|awkward|d4 h6 e4 a6 Nf3 b5 Bd3 Bb7 O-O e6|1.33|0|rn1qkbnr/1bpp1pp1/p3p2p/1p6/3PP3/3B1N2/PPP2PPP/RNBQ1RK1|
Irregular opening|both-loose-gen|e3 Nf6 b4 e5 c3 d5 Ba3 g6 d4 exd4|-0.77|0|rnbqkb1r/ppp2p1p/5np1/3p4/1P1p4/B1P1P3/P4PPP/RN1QKBNR|
Irregular opening|white-awkward-gen|e3 Nf6 e4 Nxe4 Nf3 e6 d4 c5 d5 Qa5+|-0.52|0|rnb1kb1r/pp1p1ppp/4p3/q1pP4/4n3/5N2/PPP2PPP/RNBQKB1R|
Irregular opening|black-awkward-gen|e3 d5 d4 Bh3 Nxh3 e6 c4 c5 cxd5 Qc7|6.32|1|rn2kbnr/ppq2ppp/4p3/2pP4/3P4/4P2N/PP3PPP/RNBQKB1R|Black is down 4 points of material
Irregular opening|white-awkward-gen|e3 d5 g4 Nc6 Nc3 e5 d4 e4 Nh3 Nf6|-1.22|0|r1bqkb1r/ppp2ppp/2n2n2/3p4/3Pp1P1/2N1P2N/PPP2P1P/R1BQKB1R|
Irregular opening|white-awkward-gen|e3 e5 d3 Nc6 d4 d5 Nd2 exd4 exd4 Nxd4|-1.78|0|r1bqkbnr/ppp2ppp/8/3p4/3n4/8/PPPN1PPP/R1BQKBNR|
Irregular opening|white-awkward-gen|e3 e5 d4 exd4 Bc4 dxe3 Bxe3 Nf6 Nf3 d5|-1.04|0|rnbqkb1r/ppp2ppp/5n2/3p4/2B5/4BN2/PPP2PPP/RN1QK2R|
Irregular opening|balanced-gen|e3 e5 d4 exd4 exd4 Nf6 Bd3 c5 Nf3 d5|0.19|0|rnbqkb1r/pp3ppp/5n2/2pp4/3P4/3B1N2/PPP2PPP/RNBQK2R|
Irregular opening (White king walks)|white-awkward-gen|e3 e5 f4 Nc6 Kf2 exf4 exf4 Bc5+ Kf3 Nd4+|-3.88|0|r1bqk1nr/pppp1ppp/8/2b5/3n1P2/5K2/PPPP2PP/RNBQ1BNR|White moved its king 2 times early and it sits on f3
Irregular opening|balanced-gen|e3 e6 c4 c5 Nf3 Nf6 Be2 Be7 O-O O-O|0.17|0|rnbq1rk1/pp1pbppp/4pn2/2p5/2P5/4PN2/PP1PBPPP/RNBQ1RK1|
Irregular opening|white-awkward-gen|e3 e6 d4 d5 Nf3 Nf6 Rg1 c5 a3 cxd4|-0.64|0|rnbqkb1r/pp3ppp/4pn2/3p4/3p4/P3PN2/1PP2PPP/RNBQKBR1|
Other 1.e4 defence|black-awkward-gen|e4 Na6 Nf3 d6 Bb5+ Bd7 Bxa6 bxa6 Qe2 g6|1.09|0|r2qkbnr/p1pbpp1p/p2p2p1/8/4P3/5N2/PPPPQPPP/RNB1K2R|
Other 1.e4 defence|black-awkward-gen|e4 Na6 d4 b6 c3 c5 Nf3 e6 d5 Qc7|2.47|0|r1b1kbnr/p1qp1ppp/np2p3/2pP4/4P3/2P2N2/PP3PPP/RNBQKB1R|
Other 1.e4 defence|both-loose-gen|e4 Nc6 Nf3 d6 h3 Nf6 Ng1 g6 Qf3 Bf5|3.92|0|r2qkb1r/ppp1pp1p/2np1np1/5b2/4P3/5Q1P/PPPP1PP1/RNB1KBNR|White moved a piece out and back again
Other 1.e4 defence|balanced-gen|e4 Nc6 d4 d5 e5 f6 Bb5 a6 Bxc6+ bxc6|0.88|0|r1bqkbnr/2p1p1pp/p1p2p2/3pP3/3P4/8/PPP2PPP/RNBQK1NR|
Other 1.e4 defence|balanced-gen|e4 Nc6 d4 e5 d5 Nb8 Nf3 d6 c4 Nf6|1.10|0|rnbqkb1r/ppp2ppp/3p1n2/3Pp3/2P1P3/5N2/PP3PPP/RNBQKB1R|Black moved a piece out and back again
Other 1.e4 defence|black-awkward-gen|e4 Nc6 d4 e5 d5 Nce7 a4 Nf6 f3 c5|1.86|0|r1bqkb1r/pp1pnppp/5n2/2pPp3/P3P3/5P2/1PP3PP/RNBQKBNR|
Other 1.e4 defence|black-awkward-gen|e4 Nf6 Nc3 c6 Nf3 e6 e5 Ng8 d4 d6|1.73|0|rnbqkbnr/pp3ppp/2ppp3/4P3/3P4/2N2N2/PPP2PPP/R1BQKB1R|Black moved a piece out and back again
Alekhine, Exchange|sideline|e4 Nf6 e5 Nd5 d4 d6 c4 Nb6 exd6 cxd6|0.58|0|rnbqkb1r/pp2pppp/1n1p4/8/2PP4/8/PP3PPP/RNBQKBNR|
Alekhine, Four Pawns|sideline|e4 Nf6 e5 Nd5 d4 d6 c4 Nb6 f4 dxe5|0.53|0|rnbqkb1r/ppp1pppp/1n6/4p3/2PP1P2/8/PP4PP/RNBQKBNR|
Other 1.e4 defence|black-awkward-gen|e4 a5 Nf3 d6 d4 c6 Bf4 Na6 e5 dxe5|0.72|0|r1bqkbnr/1p2pppp/n1p5/p3p3/3P1B2/5N2/PPP2PPP/RN1QKB1R|
Black ...a5 and ...Ra6|awkward|e4 a5 d4 Ra6 Bxa6 Nxa6 Nf3 d6 O-O Bd7|3.47|0|3qkbnr/1ppbpppp/n2p4/p7/3PP3/5N2/PPP2PPP/RNBQ1RK1|Black is down 2 points of material
Other 1.e4 defence|black-awkward-gen|e4 b5 Bxb5 a6 Bd3 e5 Bc4 c6 Nf3 Qa5|2.68|0|rnb1kbnr/3p1ppp/p1p5/q3p3/2B1P3/5N2/PPPP1PPP/RNBQK2R|
Sicilian-type|white-awkward-gen|e4 c5 Ba6 Nxa6 Qg4 g6 Qe2 d5 Nf3 Bg7|-5.47|1|r1bqk1nr/pp2ppbp/n5p1/2pp4/4P3/5N2/PPPPQPPP/RNB1K2R|White brought its queen out early; White is down 3 points of material
Sicilian-type|white-awkward-gen|e4 c5 Ba6 bxa6 Nf3 d6 Rg1 Nf6 d4 cxd4|-5.20|1|rnbqkb1r/p3pppp/p2p1n2/8/3pP3/5N2/PPP2PPP/RNBQK1R1|
King steps to e2 early|awkward|e4 c5 Ke2 d6 d3 Nc6 c3 Nf6 Nd2 e5|-0.95|0|r1bqkb1r/pp3ppp/2np1n2/2p1p3/4P3/2PP4/PP1NKPPP/R1BQ1BNR|White moved its king once early and it sits on e2
Sicilian-type|black-awkward-gen|e4 c5 Nc3 Nc6 Nf3 e5 Bc4 Qb6 Ng5 Nh6|2.14|0|r1b1kb1r/pp1p1ppp/1qn4n/2p1p1N1/2B1P3/2N5/PPPP1PPP/R1BQK2R|
Sicilian-type|balanced-gen|e4 c5 Nc3 Nc6 Nf3 e5 Bc4 d6 d3 h6|0.43|0|r1bqkbnr/pp3pp1/2np3p/2p1p3/2B1P3/2NP1N2/PPP2PPP/R1BQK2R|
Sicilian-type|black-awkward-gen|e4 c5 Nc3 Nc6 Nge2 Nd4 b4 e6 bxc5 Nxe2|0.98|0|r1bqkbnr/pp1p1ppp/4p3/2P5/4P3/2N5/P1PPnPPP/R1BQKB1R|
Sicilian, Grand Prix|sideline|e4 c5 Nc3 Nc6 f4 g6 Nf3 Bg7 Bc4 e6|-0.24|0|r1bqk1nr/pp1p1pbp/2n1p1p1/2p5/2B1PP2/2N2N2/PPPP2PP/R1BQK2R|
Sicilian-type|black-awkward-gen|e4 c5 Nc3 a6 Nf3 Nh6 d4 d6 dxc5 Ng4|2.70|0|rnbqkb1r/1p2pppp/p2p4/2P5/4P1n1/2N2N2/PPP2PPP/R1BQKB1R|
Sicilian-type|balanced-gen|e4 c5 Nc3 d6 Nf3 Nc6 d4 cxd4 Nxd4 e5|0.54|0|r1bqkbnr/pp3ppp/2np4/4p3/3NP3/2N5/PPP2PPP/R1BQKB1R|
Sicilian-type|balanced-gen|e4 c5 Nc3 d6 Nge2 e5 Nd5 Nf6 Nec3 Be7|0.57|0|rnbqk2r/pp2bppp/3p1n2/2pNp3/4P3/2N5/PPPP1PPP/R1BQKB1R|
Sicilian-type|white-awkward-gen|e4 c5 Nc3 d6 e5 a6 Nf3 Nc6 Nb5 axb5|-4.48|0|r1bqkbnr/1p2pppp/2np4/1pp1P3/8/5N2/PPPP1PPP/R1BQKB1R|
Sicilian, Grand Prix vs ...d6|sideline|e4 c5 Nc3 d6 f4 Nc6 Nf3 g6 Bb5 Bd7|0.16|0|r2qkbnr/pp1bpp1p/2np2p1/1Bp5/4PP2/2N2N2/PPPP2PP/R1BQK2R|
Sicilian-type|balanced-gen|e4 c5 Nc3 e6 Nf3 a6 g3 b5 a3 Qc7|0.27|0|rnb1kbnr/2qp1ppp/p3p3/1pp5/4P3/P1N2NP1/1PPP1P1P/R1BQKB1R|
Sicilian-type|balanced-gen|e4 c5 Nc3 e6 g3 Nc6 Bg2 g6 Nce2 Bg7|-0.17|0|r1bqk1nr/pp1p1pbp/2n1p1p1/2p5/4P3/6P1/PPPPNPBP/R1BQK1NR|
Sicilian-type|white-awkward-gen|e4 c5 Ne2 Nf6 Nbc3 e5 h4 Nc6 Nb1 Nxe4|-2.51|0|r1bqkb1r/pp1p1ppp/2n5/2p1p3/4n2P/8/PPPPNPP1/RNBQKB1R|White moved a piece out and back again
Sicilian-type|both-loose-gen|e4 c5 Ne2 Nf6 f3 e6 Nbc3 d5 exd5 Qe7|0.29|0|rnb1kb1r/pp2qppp/4pn2/2pP4/8/2N2P2/PPPPN1PP/R1BQKB1R|
Sicilian-type|black-awkward-gen|e4 c5 Nf3 Nc6 Bb5 e5 O-O Nd4 Bc4 d5|1.27|0|r1bqkbnr/pp3ppp/8/2ppp3/2BnP3/5N2/PPPP1PPP/RNBQ1RK1|
Sicilian, Rossolimo ...e6|mainstream|e4 c5 Nf3 Nc6 Bb5 e6 O-O Nge7 Re1 a6|0.25|0|r1bqkb1r/1p1pnppp/p1n1p3/1Bp5/4P3/5N2/PPPP1PPP/RNBQR1K1|
Sicilian-type|white-awkward-gen|e4 c5 Nf3 Nc6 Bb5 g6 Nd4 cxd4 O-O Bg7|-5.08|1|r1bqk1nr/pp1pppbp/2n3p1/1B6/3pP3/8/PPPP1PPP/RNBQ1RK1|White is down 3 points of material
Sicilian-type|balanced-gen|e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nxc6 bxc6|-0.07|0|r1bqkb1r/p2ppppp/2p2n2/8/4P3/8/PPP2PPP/RNBQKB1R|
Sicilian-type|balanced-gen|e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 e5 Nb3 a6|0.38|0|r1bqkbnr/1p1p1ppp/p1n5/4p3/4P3/1N6/PPP2PPP/RNBQKB1R|
Sicilian, Accelerated Dragon|mainstream|e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 c4 Nf6|0.41|0|r1bqkb1r/pp1ppp1p/2n2np1/8/2PNP3/8/PP3PPP/RNBQKB1R|
Sicilian-type (Black king walks)|black-awkward-gen|e4 c5 Nf3 Qa5 Bc4 Kd8 Bxf7 h6 Ne5 Qb4|5.59|1|rnbk1bnr/pp1ppBp1/7p/2p1N3/1q2P3/8/PPPP1PPP/RNBQK2R|Black moved its king once early and it sits on d8; Black brought its queen out early
Sicilian, O'Kelly|sideline|e4 c5 Nf3 a6 c3 d5 exd5 Qxd5 d4 Nf6|0.44|0|rnb1kb1r/1p2pppp/p4n2/2pq4/3P4/2P2N2/PP3PPP/RNBQKB1R|
Sicilian, Moscow ...Bd7|sideline|e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Nxd7 O-O Ngf6|0.14|0|r2qkb1r/pp1npppp/3p1n2/2p5/4P3/5N2/PPPP1PPP/RNBQ1RK1|
Sicilian-type|white-awkward-gen|e4 c5 Nf3 d6 Bc4 Nf6 Nc3 e6 Qe2 a6|-0.24|0|rnbqkb1r/1p3ppp/p2ppn2/2p5/2B1P3/2N2N2/PPPPQPPP/R1B1K2R|
Sicilian-type|balanced-gen|e4 c5 Nf3 d6 Nc3 e5 h3 a6 a4 Be7|0.27|0|rnbqk1nr/1p2bppp/p2p4/2p1p3/P3P3/2N2N1P/1PPP1PP1/R1BQKB1R|
Sicilian-type|white-awkward-gen|e4 c5 Nf3 d6 d3 g6 d4 cxd4 Nxd4 Nc6|0.07|0|r1bqkbnr/pp2pp1p/2np2p1/8/3NP3/8/PPP2PPP/RNBQKB1R|
Sicilian-type|both-loose-gen|e4 c5 Nf3 d6 d4 Bd7 c3 h6 dxc5 g5|2.32|0|rn1qkbnr/pp1bpp2/3p3p/2P3p1/4P3/2P2N2/PP3PPP/RNBQKB1R|
Sicilian-type|both-loose-gen|e4 c5 Nf3 d6 d4 Nd7 Be2 Qa5+ c3 Qc7|1.20|0|r1b1kbnr/ppqnpppp/3p4/2p5/3PP3/2P2N2/PP2BPPP/RNBQK2R|
Sicilian-type|white-awkward-gen|e4 c5 Nf3 d6 d4 Nf6 Nc3 cxd4 Ne2 Nxe4|-1.41|0|rnbqkb1r/pp2pppp/3p4/8/3pn3/5N2/PPP1NPPP/R1BQKB1R|White is down 2 points of material
Sicilian-type|balanced-gen|e4 c5 Nf3 d6 d4 Nf6 e5 dxe5 dxe5 Qxd1+|-0.20|0|rnb1kb1r/pp2pppp/5n2/2p1P3/8/5N2/PPP2PPP/RNBqKB1R|
Sicilian, Classical|mainstream|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6|0.45|0|r1bqkb1r/pp2pppp/2np1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R|
Sicilian, Scheveningen|mainstream|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 e6|0.61|0|rnbqkb1r/pp3ppp/3ppn2/8/3NP3/2N5/PPP2PPP/R1BQKB1R|
Sicilian-type|white-awkward-gen|e4 c5 Nf3 d6 d4 cxd4 e5 dxe5 c3 Nc6|-1.38|0|r1bqkbnr/pp2pppp/2n5/4p3/3p4/2P2N2/PP3PPP/RNBQKB1R|White is down 2 points of material
Sicilian-type|balanced-gen|e4 c5 Nf3 e6 Be2 Nc6 d4 cxd4 c3 Nf6|0.19|0|r1bqkb1r/pp1p1ppp/2n1pn2/8/3pP3/2P2N2/PP2BPPP/RNBQK2R|
Sicilian-type|balanced-gen|e4 c5 Nf3 e6 Nc3 d6 d4 Nd7 d5 exd5|0.94|0|r1bqkbnr/pp1n1ppp/3p4/2pp4/4P3/2N2N2/PPP2PPP/R1BQKB1R|
Sicilian-type|black-awkward-gen|e4 c5 Nf3 e6 c3 d5 exd5 f6 dxe6 Bxe6|2.07|0|rn1qkbnr/pp4pp/4bp2/2p5/8/2P2N2/PP1P1PPP/RNBQKB1R|
Sicilian, Kan|mainstream|e4 c5 Nf3 e6 d4 cxd4 Nxd4 a6 Bd3 Nf6|0.58|0|rnbqkb1r/1p1p1ppp/p3pn2/8/3NP3/3B4/PPP2PPP/RNBQK2R|
Sicilian-type|black-awkward-gen|e4 c5 Nf3 g6 Be2 f6 d4 e6 dxc5 g5|4.98|0|rnbqkbnr/pp1p3p/4pp2/2P3p1/4P3/5N2/PPP1BPPP/RNBQK2R|
Sicilian, Hyperaccelerated Dragon|sideline|e4 c5 Nf3 g6 d4 Bg7 dxc5 Qa5+ c3 Qxc5|0.91|0|rnb1k1nr/pp1pppbp/6p1/2q5/4P3/2P2N2/PP3PPP/RNBQKB1R|
Sicilian-type|white-awkward-gen|e4 c5 a3 Nc6 Bb5 Nd4 Bc4 e6 Nf3 b5|-0.22|0|r1bqkbnr/p2p1ppp/4p3/1pp5/2BnP3/P4N2/1PPP1PPP/RNBQK2R|
Sicilian-type|black-awkward-gen|e4 c5 c3 b5 Bxb5 e6 c4 Be7 Nc3 a6|1.38|0|rnbqk1nr/3pbppp/p3p3/1Bp5/2P1P3/2N5/PP1P1PPP/R1BQK1NR|
Sicilian-type|both-loose-gen|e4 c5 c3 d5 Bd3 Bh3 f3 Bxg2 h3 e6|-4.69|0|rn1qkbnr/pp3ppp/4p3/2pp4/4P3/2PB1P1P/PP1P2b1/RNBQK1NR|
Sicilian-type|black-awkward-gen|e4 c5 c3 e5 Bc4 Nf6 Qb3 d5 exd5 Ng8|2.08|0|rnbqkbnr/pp3ppp/8/2pPp3/2B5/1QP5/PP1P1PPP/RNB1K1NR|Black moved a piece out and back again
Sicilian-type|balanced-gen|e4 c5 c3 e5 Bc4 Qc7 Nf3 h6 d4 d6|1.19|0|rnb1kbnr/ppq2pp1/3p3p/2p1p3/2BPP3/2P2N2/PP3PPP/RNBQK2R|Black brought its queen out early
Sicilian-type|black-awkward-gen|e4 c5 c3 e5 Nf3 Nc6 d4 d6 Bc4 exd4|0.85|0|r1bqkbnr/pp3ppp/2np4/2p5/2BpP3/2P2N2/PP3PPP/RNBQK2R|
Sicilian-type|balanced-gen|e4 c5 c3 e6 d3 Qc7 Nf3 d5 Na3 Nc6|0.41|0|r1b1kbnr/ppq2ppp/2n1p3/2pp4/4P3/N1PP1N2/PP3PPP/R1BQKB1R|Black brought its queen out early
Sicilian-type|black-awkward-gen|e4 c5 c3 e6 d4 cxd4 cxd4 Ba3 bxa3 d5|5.31|1|rnbqk1nr/pp3ppp/4p3/3p4/3PP3/P7/P4PPP/RNBQKBNR|Black is down 3 points of material
Sicilian-type|black-awkward-gen|e4 c5 c3 e6 d4 d5 Bd3 Bd7 exd5 Be7|1.25|0|rn1qk1nr/pp1bbppp/4p3/2pP4/3P4/2PB4/PP3PPP/RNBQK1NR|
Sicilian-type|white-awkward-gen|e4 c5 c3 e6 f4 d5 Nh3 dxe4 d3 Nf6|-1.25|0|rnbqkb1r/pp3ppp/4pn2/2p5/4pP2/2PP3N/PP4PP/RNBQKB1R|
Sicilian-type|white-awkward-gen|e4 c5 d4 cxd4 Bf4 Nc6 Qg4 e5 Bg5 Qa5+|-3.42|0|r1b1kbnr/pp1p1ppp/2n5/q3p1B1/3pP1Q1/8/PPP2PPP/RN2KBNR|
Sicilian-type|black-awkward-gen|e4 c5 d4 cxd4 Nf3 Nc6 c3 h5 cxd4 g5|3.24|0|r1bqkbnr/pp1ppp2/2n5/6pp/3PP3/5N2/PP3PPP/RNBQKB1R|
Sicilian-type|balanced-gen|e4 c5 d4 cxd4 Nf3 a6 Nxd4 Nf6 Bd3 Nc6|0.30|0|r1bqkb1r/1p1ppppp/p1n2n2/8/3NP3/3B4/PPP2PPP/RNBQK2R|
Sicilian-type|black-awkward-gen|e4 c5 d4 cxd4 Qxd4 d5 exd5 Nf6 Bb5+ Bd7|1.45|0|rn1qkb1r/pp1bpppp/5n2/1B1P4/3Q4/8/PPP2PPP/RNB1K1NR|White brought its queen out early
Sicilian-type|white-awkward-gen|e4 c5 d4 cxd4 b3 e5 c3 Nc6 Qe2 d5|-2.98|0|r1bqkbnr/pp3ppp/2n5/3pp3/3pP3/1PP5/P3QPPP/RNB1KBNR|
Sicilian, Smith-Morra Gambit|sideline|e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6|-0.06|0|r1bqkbnr/pp2pppp/2np4/8/4P3/2N2N2/PP3PPP/R1BQKB1R|
Sicilian-type (White king walks)|white-awkward-gen|e4 c5 d4 cxd4 f4 d5 Ke2 dxe4 Qxd4 Qxd4|-7.08|1|rnb1kbnr/pp2pppp/8/8/3qpP2/8/PPP1K1PP/RNB2BNR|White moved its king once early and it sits on e2; White is down 10 points of material
Sicilian-type|black-awkward-gen|e4 c5 d4 d5 exd5 cxd4 Qxd4 Nf6 Nc3 Nc6|2.45|0|r1bqkb1r/pp2pppp/2n2n2/3P4/3Q4/2N5/PPP2PPP/R1B1KBNR|
Sicilian-type|balanced-gen|e4 c5 d4 e6 d5 d6 c4 Be7 f4 Nh6|1.18|0|rnbqk2r/pp2bppp/3pp2n/2pP4/2P1PP2/8/PP4PP/RNBQKBNR|
Sicilian-type|both-loose-gen|e4 c5 g3 g6 Nf3 Bh6 Nc3 Na6 Bb5 Bf8|1.40|0|r1bqkbnr/pp1ppp1p/n5p1/1Bp5/4P3/2N2NP1/PPPP1P1P/R1BQK2R|Black moved a piece out and back again
Caro-Kann, Two Knights|sideline|e4 c6 Nc3 d5 Nf3 Bg4 h3 Bxf3 Qxf3 e6|0.29|0|rn1qkbnr/pp3ppp/2p1p3/3p4/4P3/2N2Q1P/PPPP1PP1/R1B1KB1R|
Caro-Kann-type|balanced-gen|e4 c6 Nf3 d6 c4 e5 d4 Bg4 Nc3 Nd7|0.88|0|r2qkbnr/pp1n1ppp/2pp4/4p3/2PPP1b1/2N2N2/PP3PPP/R1BQKB1R|
Caro-Kann-type|balanced-gen|e4 c6 c3 a6 d4 d5 Nd2 e6 Bd3 c5|0.68|0|rnbqkbnr/1p3ppp/p3p3/2pp4/3PP3/2PB4/PP1N1PPP/R1BQK1NR|
Caro-Kann-type|both-loose-gen|e4 c6 c4 d5 d3 a5 exd5 cxd5 a3 Nf6|-0.11|0|rnbqkb1r/1p2pppp/5n2/p2p4/2P5/P2P4/1P3PPP/RNBQKBNR|
Caro-Kann-type|white-awkward-gen|e4 c6 d4 d5 Nc3 Be6 e5 Bf5 Bf4 e6|0.21|0|rn1qkbnr/pp3ppp/2p1p3/3pPb2/3P1B2/2N5/PPP2PPP/R2QKBNR|
Caro-Kann-type|black-awkward-gen|e4 c6 d4 d5 Nd2 Qc7 Ngf3 dxe4 Nxe4 h6|1.59|0|rnb1kbnr/ppq1ppp1/2p4p/8/3PN3/5N2/PPP2PPP/R1BQKB1R|Black brought its queen out early
Caro-Kann-type|balanced-gen|e4 c6 d4 d5 e5 Bf5 c4 h6 Qb3 Qb6|0.19|0|rn2kbnr/pp2ppp1/1qp4p/3pPb2/2PP4/1Q6/PP3PPP/RNB1KBNR|
Caro-Kann, Fantasy|sideline|e4 c6 d4 d5 f3 e6 Nc3 Bb4 Bf4 Ne7|0.46|0|rnbqk2r/pp2nppp/2p1p3/3p4/1b1PPB2/2N2P2/PPP3PP/R2QKBNR|
Caro-Kann-type|balanced-gen|e4 c6 d4 d6 Nc3 Nf6 Nf3 a5 Bf4 Na6|0.97|0|r1bqkb1r/1p2pppp/n1pp1n2/p7/3PPB2/2N2N2/PPP2PPP/R2QKB1R|
Caro-Kann-type|black-awkward-gen|e4 c6 d4 f5 exf5 Nf6 Bd3 e6 fxe6 Bd6|2.89|0|rnbqk2r/pp1p2pp/2pbPn2/8/3P4/3B4/PPP2PPP/RNBQK1NR|Black is down 2 points of material
Other 1.e4 defence|black-awkward-gen|e4 d5 exd5 Bf5 Bb5+ Nc6 dxc6 a6 cxb7+ axb5|5.37|1|r2qkbnr/1Pp1pppp/8/1p3b2/8/8/PPPP1PPP/RNBQK1NR|Black is down 2 points of material
Scandinavian, Icelandic Gambit|unusual|e4 d5 exd5 Nf6 c4 e6 dxe6 Bxe6 Nf3 Nc6|0.86|0|r2qkb1r/ppp2ppp/2n1bn2/8/2P5/5N2/PP1P1PPP/RNBQKB1R|
Scandinavian, Modern|sideline|e4 d5 exd5 Nf6 d4 Nxd5 Nf3 g6 c4 Nb6|0.97|0|rnbqkb1r/ppp1pp1p/1n4p1/8/2PP4/5N2/PP3PPP/RNBQKB1R|
Black bishop to a6 then back|awkward|e4 d5 exd5 Qxd5 Nc3 Qa5 Nf3 Bg4 Be2 Nc6|0.77|0|r3kbnr/ppp1pppp/2n5/q7/6b1/2N2N2/PPPPBPPP/R1BQK2R|Black brought its queen out early
Centre Counter, ...Qa5|sideline|e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 Bf5|0.82|0|rn2kb1r/ppp1pppp/5n2/q4b2/3P4/2N2N2/PPP2PPP/R1BQKB1R|Black brought its queen out early
Other 1.e4 defence|black-awkward-gen|e4 d5 exd5 e5 dxe6 fxe6 Nf3 Nf6 d4 Bd7|2.65|0|rn1qkb1r/pppb2pp/4pn2/8/3P4/5N2/PPP2PPP/RNBQKB1R|
Other 1.e4 defence|black-awkward-gen|e4 d6 Nf3 c5 Nc3 e6 d4 Bd7 dxc5 Bc6|2.42|0|rn1qkbnr/pp3ppp/2bpp3/2P5/4P3/2N2N2/PPP2PPP/R1BQKB1R|
Other 1.e4 defence|black-awkward-gen|e4 d6 d4 Nf6 Nc3 e5 Nf3 Ng4 h3 exd4|1.91|0|rnbqkb1r/ppp2ppp/3p4/8/3pP1n1/2N2N1P/PPP2PP1/R1BQKB1R|
Pirc, Classical|mainstream|e4 d6 d4 Nf6 Nc3 g6 Nf3 Bg7 Be2 c6|0.80|0|rnbqk2r/pp2ppbp/2pp1np1/8/3PP3/2N2N2/PPP1BPPP/R1BQK2R|
Pirc, Austrian Attack|mainstream|e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 O-O|0.60|0|rnbq1rk1/ppp1ppbp/3p1np1/8/3PPP2/2N2N2/PPP3PP/R1BQKB1R|
Other 1.e4 defence|both-loose-gen|e4 d6 d4 Nf6 Qe2 c5 dxc5 dxc5 a4 Nc6|0.00|0|r1bqkb1r/pp2pppp/2n2n2/2p5/P3P3/8/1PP1QPPP/RNB1KBNR|White brought its queen out early
Bishop to a6 offered|awkward|e4 e5 Ba6 bxa6 d4 exd4 Qxd4 Nc6 Qe3 Nf6|-4.10|0|r1bqkb1r/p1pp1ppp/p1n2n2/8/4P3/4Q3/PPP2PPP/RNB1K1NR|White is down 3 points of material
Black king walk ...Kf7|awkward|e4 e5 Bc4 Ke7 Nf3 d6 d4 Bg4 dxe5 Bxf3|4.97|0|rn1q1bnr/ppp1kppp/3p4/4P3/2B1P3/5b2/PPP2PPP/RNBQK2R|Black moved its king once early and it sits on e7
Bishop shuffle Bc4-b3-c4|awkward|e4 e5 Bc4 Nc6 Bb3 Nf6 Bc4 Bc5 d3 d6|-0.35|0|r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/3P4/PPP2PPP/RNBQK1NR|
Open game|balanced-gen|e4 e5 Bc4 Nf6 Nc3 Nxe4 Qh5 Nd6 Qxe5+ Qe7|0.21|0|rnb1kb1r/ppppqppp/3n4/4Q3/2B5/2N5/PPPP1PPP/R1B1K1NR|
Bishop's Opening, Berlin Defence|sideline|e4 e5 Bc4 Nf6 d3 c6 Bb3 d5 exd5 cxd5|-0.29|0|rnbqkb1r/pp3ppp/5n2/3pp3/8/1B1P4/PPP2PPP/RNBQK1NR|
Open game|balanced-gen|e4 e5 Bc4 c6 d4 d5 exd5 cxd5 Bb5+ Nc6|0.53|0|r1bqkbnr/pp3ppp/2n5/1B1pp3/3P4/8/PPP2PPP/RNBQK1NR|
Both kings walk|awkward|e4 e5 Ke2 Ke7 d3 d6 Nf3 Nf6 Nc3 Nc6|0.32|0|r1bq1b1r/ppp1kppp/2np1n2/4p3/4P3/2NP1N2/PPP1KPPP/R1BQ1B1R|White moved its king once early and it sits on e2; Black moved its king once early and it sits on e7
Open game|balanced-gen|e4 e5 Nc3 Nc6 Nf3 Nf6 h3 Bb4 Bd3 Be7|0.34|0|r1bqk2r/ppppbppp/2n2n2/4p3/4P3/2NB1N1P/PPPP1PP1/R1BQK2R|
Open game|balanced-gen|e4 e5 Nc3 Nc6 Nf3 g6 h4 Bg7 Bc4 h6|-0.07|0|r1bqk1nr/pppp1pb1/2n3pp/4p3/2B1P2P/2N2N2/PPPP1PP1/R1BQK2R|
Vienna, Vienna Gambit declined|sideline|e4 e5 Nc3 Nc6 f4 exf4 Nf3 g5 d4 g4|-1.44|0|r1bqkbnr/pppp1p1p/2n5/8/3PPpp1/2N2N2/PPP3PP/R1BQKB1R|
Open game|white-awkward-gen|e4 e5 Nc3 Nf6 Ba6 Nxa6 Nf3 d6 O-O c5|-5.05|1|r1bqkb1r/pp3ppp/n2p1n2/2p1p3/4P3/2N2N2/PPPP1PPP/R1BQ1RK1|White is down 3 points of material
Open game|balanced-gen|e4 e5 Nc3 Nf6 Bc4 Nc6 Nf3 Nxe4 Nxe4 d5|-0.13|0|r1bqkb1r/ppp2ppp/2n5/3pp3/2B1N3/5N2/PPPP1PPP/R1BQK2R|Black is down 2 points of material
Open game|white-awkward-gen|e4 e5 Nc3 Nf6 Nf3 Nc6 d4 Bb4 Qd3 d5|-0.42|0|r1bqk2r/ppp2ppp/2n2n2/3pp3/1b1PP3/2NQ1N2/PPP2PPP/R1B1KB1R|
Open game|black-awkward-gen|e4 e5 Nc3 Nf6 Nf3 d6 d4 Bg4 Be3 c6|1.45|0|rn1qkb1r/pp3ppp/2pp1n2/4p3/3PP1b1/2N1BN2/PPP2PPP/R2QKB1R|
Open game|balanced-gen|e4 e5 Nc3 Nf6 d4 exd4 Qxd4 Nc6 Qe3 Be7|0.16|0|r1bqk2r/ppppbppp/2n2n2/8/4P3/2N1Q3/PPP2PPP/R1B1KBNR|
Open game|both-loose-gen|e4 e5 Nc3 Nf6 f4 Nc6 Bb5 d6 d3 exf4|0.25|0|r1bqkb1r/ppp2ppp/2np1n2/1B6/4Pp2/2NP4/PPP3PP/R1BQK1NR|
Vienna Gambit|sideline|e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 Qf3 f5|-0.40|0|rnbqkb1r/ppp3pp/8/3pPp2/4n3/2N2Q2/PPPP2PP/R1B1KBNR|
Open game|black-awkward-gen|e4 e5 Nc3 Qh4 Nf3 Qf6 d4 exd4 Bg5 Qg6|2.26|0|rnb1kbnr/pppp1ppp/6q1/6B1/3pP3/2N2N2/PPP2PPP/R2QKB1R|Black brought its queen out early
Open game|black-awkward-gen|e4 e5 Nc3 c5 f4 d5 exd5 Qb6 fxe5 Be7|4.06|0|rnb1k1nr/pp2bppp/1q6/2pPP3/8/2N5/PPPP2PP/R1BQKBNR|Black is down 2 points of material
Open game|black-awkward-gen|e4 e5 Nc3 h6 f4 Nc6 fxe5 d6 Nf3 g6|1.96|0|r1bqkbnr/ppp2p2/2np2pp/4P3/4P3/2N2N2/PPPP2PP/R1BQKB1R|
Open game|both-loose-gen|e4 e5 Nf3 Bd6 a4 Nc6 Bc4 Be7 d3 Nf6|0.44|0|r1bqk2r/ppppbppp/2n2n2/4p3/P1B1P3/3P1N2/1PP2PPP/RNBQK2R|
Ruy Lopez, Classical|mainstream|e4 e5 Nf3 Nc6 Bb5 Bc5 c3 Nf6 O-O O-O|0.57|0|r1bq1rk1/pppp1ppp/2n2n2/1Bb1p3/4P3/2P2N2/PP1P1PPP/RNBQ1RK1|
Open game|white-awkward-gen|e4 e5 Nf3 Nc6 Bb5 Nd4 Nxd4 a6 Rf1 exd4|-1.01|0|r1bqkbnr/1ppp1ppp/p7/1B6/3pP3/8/PPPP1PPP/RNBQKR2|
Ruy Lopez, Cozio-ish|sideline|e4 e5 Nf3 Nc6 Bb5 Nge7 c3 d6 d4 Bd7|1.10|0|r2qkb1r/pppbnppp/2np4/1B2p3/3PP3/2P2N2/PP3PPP/RNBQK2R|
Open game|balanced-gen|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Bc5 c3 Nf6|0.54|0|r1bqk2r/1ppp1ppp/p1n2n2/2b1p3/B3P3/2P2N2/PP1P1PPP/RNBQK2R|
Ruy Lopez, Open|mainstream|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Nxe4|0.41|0|r1bqkb1r/1ppp1ppp/p1n5/4p3/B3n3/5N2/PPPP1PPP/RNBQ1RK1|
Ruy Lopez, Steinitz Deferred|mainstream|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 c3 Bd7|0.45|0|r2qkbnr/1ppb1ppp/p1np4/4p3/B3P3/2P2N2/PP1P1PPP/RNBQK2R|
Open game|black-awkward-gen|e4 e5 Nf3 Nc6 Bb5 a6 Bc4 Be7 O-O Na7|3.82|0|r1bqk1nr/npppbppp/p7/4p3/2B1P3/5N2/PPPP1PPP/RNBQ1RK1|
Ruy Lopez, Exchange|mainstream|e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 O-O f6|0.19|0|r1bqkbnr/1pp3pp/p1p2p2/4p3/4P3/5N2/PPPP1PPP/RNBQ1RK1|
Ruy Lopez, Schliemann|sideline|e4 e5 Nf3 Nc6 Bb5 f5 Nc3 fxe4 Nxe4 d5|1.11|0|r1bqkbnr/ppp3pp/2n5/1B1pp3/4N3/5N2/PPPP1PPP/R1BQK2R|
Italian, Evans Gambit|sideline|e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5|0.30|0|r1bqk1nr/pppp1ppp/2n5/b3p3/2B1P3/2P2N2/P2P1PPP/RNBQK2R|
Italian, Hungarian Defence|sideline|e4 e5 Nf3 Nc6 Bc4 Be7 d4 d6 dxe5 dxe5|0.48|0|r1bqk1nr/ppp1bppp/2n5/4p3/2B1P3/5N2/PPP2PPP/RNBQK2R|
Open game|balanced-gen|e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 b5|0.57|0|r1bqkb1r/p1p2ppp/2n2n2/1p1Pp1N1/2B5/8/PPPP1PPP/RNBQK2R|
Open game|balanced-gen|e4 e5 Nf3 Nc6 Nc3 Nf6 a3 d5 exd5 Nxd5|-0.07|0|r1bqkb1r/ppp2ppp/2n5/3np3/8/P1N2N2/1PPP1PPP/R1BQKB1R|
Scotch Four Knights|sideline|e4 e5 Nf3 Nc6 Nc3 Nf6 d4 exd4 Nxd4 Bb4|0.06|0|r1bqk2r/pppp1ppp/2n2n2/8/1b1NP3/2N5/PPP2PPP/R1BQKB1R|
Three Knights|sideline|e4 e5 Nf3 Nc6 Nc3 g6 d4 exd4 Nxd4 Bg7|1.05|0|r1bqk1nr/pppp1pbp/2n3p1/8/3NP3/2N5/PPP2PPP/R1BQKB1R|
Open game|white-awkward-gen|e4 e5 Nf3 Nc6 b3 Nf6 Qe2 Bc5 Bb2 O-O|-1.42|0|r1bq1rk1/pppp1ppp/2n2n2/2b1p3/4P3/1P3N2/PBPPQPPP/RN2KB1R|
Open game|white-awkward-gen|e4 e5 Nf3 Nc6 d4 Nxd4 Nc3 Nxf3+ Qxf3 c6|-0.67|0|r1bqkbnr/pp1p1ppp/2p5/4p3/4P3/2N2Q2/PPP2PPP/R1B1KB1R|
Open game|balanced-gen|e4 e5 Nf3 Nc6 d4 d6 d5 Nce7 a3 g6|0.35|0|r1bqkbnr/ppp1np1p/3p2p1/3Pp3/4P3/P4N2/1PP2PPP/RNBQKB1R|
Open game|white-awkward-gen|e4 e5 Nf3 Nc6 d4 exd4 Nbd2 Nf6 Bb5 a6|-0.48|0|r1bqkb1r/1ppp1ppp/p1n2n2/1B6/3pP3/5N2/PPPN1PPP/R1BQK2R|
Scotch, Schmidt|mainstream|e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Qf6|0.22|0|r1b1k1nr/pppp1ppp/2n2q2/2b5/3NP3/4B3/PPP2PPP/RN1QKB1R|
Scotch, Classical|sideline|e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Nxc6 Qf6|0.27|0|r1b1k1nr/pppp1ppp/2N2q2/2b5/4P3/8/PPP2PPP/RNBQKB1R|Black is down 3 points of material
Open game|black-awkward-gen|e4 e5 Nf3 Nf6 Nxe5 c6 Nc3 Qe7 d4 d6|1.01|0|rnb1kb1r/pp2qppp/2pp1n2/4N3/3PP3/2N5/PPP2PPP/R1BQKB1R|
Open game|white-awkward-gen|e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 a4 d5|-0.22|0|rnbqkb1r/ppp2ppp/8/3p4/P3n3/5N2/1PPP1PPP/RNBQKB1R|
Open game|balanced-gen|e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 Be7|0.47|0|rnbqk2r/ppp1bppp/3p4/8/3Pn3/5N2/PPP2PPP/RNBQKB1R|
Open game (Black king walks)|white-awkward-gen|e4 e5 Nf3 Nf6 Nxe5 d6 Nxf7 Kxf7 a3 c5|-2.06|0|rnbq1b1r/pp3kpp/3p1n2/2p5/4P3/P7/1PPP1PPP/RNBQKB1R|Black moved its king once early and it sits on f7
Open game|white-awkward-gen|e4 e5 Nf3 Nf6 b4 Nxe4 Qe2 d5 Nc3 Nc6|-0.93|0|r1bqkb1r/ppp2ppp/2n5/3pp3/1P2n3/2N2N2/P1PPQPPP/R1B1KB1R|
Open game|white-awkward-gen|e4 e5 Nf3 Nf6 d3 d5 exd5 Qxd5 Nc3 Bb4|0.11|0|rnb1k2r/ppp2ppp/5n2/3qp3/1b6/2NP1N2/PPP2PPP/R1BQKB1R|
Open game|balanced-gen|e4 e5 Nf3 Nf6 d4 Nxe4 dxe5 Bc5 Bc4 d5|0.68|0|rnbqk2r/ppp2ppp/8/2bpP3/2B1n3/5N2/PPP2PPP/RNBQK2R|
Open game|balanced-gen|e4 e5 Nf3 Nf6 d4 exd4 e5 Ne4 Qe2 Bb4+|0.16|0|rnbqk2r/pppp1ppp/8/4P3/1b1pn3/5N2/PPP1QPPP/RNB1KB1R|
Open game|black-awkward-gen|e4 e5 Nf3 Qe7 Bc4 Nc6 O-O b6 Re1 Bb7|2.00|0|r3kbnr/pbppqppp/1pn5/4p3/2B1P3/5N2/PPPP1PPP/RNBQR1K1|Black brought its queen out early
Open game|black-awkward-gen|e4 e5 Nf3 Qe7 Bc4 b5 Bxb5 c6 Ba4 Bb7|2.70|0|rn2kbnr/pb1pqppp/2p5/4p3/B3P3/5N2/PPPP1PPP/RNBQK2R|Black brought its queen out early
Open game|black-awkward-gen|e4 e5 Nf3 Qe7 Nc3 c5 Nd5 Qd6 Bc4 Nc6|1.81|0|r1b1kbnr/pp1p1ppp/2nq4/2pNp3/2B1P3/5N2/PPPP1PPP/R1BQK2R|Black brought its queen out early
Open game|black-awkward-gen|e4 e5 Nf3 Qe7 Nc3 c5 Nd5 Qd8 Nxe5 d6|2.66|0|rnbqkbnr/pp3ppp/3p4/2pNN3/4P3/8/PPPP1PPP/R1BQKB1R|Black brought its queen out early; Black moved a piece out and back again
Open game|black-awkward-gen|e4 e5 Nf3 Qe7 Nc3 c5 Nd5 d6 Nxe7 Bxe7|6.02|1|rnb1k1nr/pp2bppp/3p4/2p1p3/4P3/5N2/PPPP1PPP/R1BQKB1R|Black brought its queen out early; Black is down 6 points of material
Open game|black-awkward-gen|e4 e5 Nf3 Qe7 Nc3 f6 Nd5 Qd6 a3 Na6|1.94|0|r1b1kbnr/pppp2pp/n2q1p2/3Np3/4P3/P4N2/1PPP1PPP/R1BQKB1R|Black brought its queen out early
Open game|black-awkward-gen|e4 e5 Nf3 Qe7 Nc3 g5 Nd5 Qc5 d4 Qxd5|6.59|1|rnb1kbnr/pppp1p1p/8/3qp1p1/3PP3/5N2/PPP2PPP/R1BQKB1R|Black brought its queen out early
Open game|black-awkward-gen|e4 e5 Nf3 Qe7 d4 d5 exd5 Bf5 dxe5 Nd7|3.04|0|r3kbnr/pppnqppp/8/3PPb2/8/5N2/PPP2PPP/RNBQKB1R|Black brought its queen out early; Black is down 2 points of material
Open game|black-awkward-gen|e4 e5 Nf3 Qe7 d4 f6 Be3 exd4 Nxd4 c6|2.79|0|rnb1kbnr/pp1pq1pp/2p2p2/8/3NP3/4B3/PPP2PPP/RN1QKB1R|Black brought its queen out early
Elephant Gambit|unusual|e4 e5 Nf3 d5 exd5 Bd6 d4 e4 Ne5 Nf6|1.17|0|rnbqk2r/ppp2ppp/3b1n2/3PN3/3Pp3/8/PPP2PPP/RNBQKB1R|
Open game|balanced-gen|e4 e5 Nf3 d6 Nc3 c5 a4 Nf6 Bc4 Be7|0.31|0|rnbqk2r/pp2bppp/3p1n2/2p1p3/P1B1P3/2N2N2/1PPP1PPP/R1BQK2R|
Open game|white-awkward-gen|e4 e5 Nf3 d6 d3 c5 g3 Ne7 Nh4 g6|-0.33|0|rnbqkb1r/pp2np1p/3p2p1/2p1p3/4P2N/3P2P1/PPP2P1P/RNBQKB1R|
Philidor, Hanham|sideline|e4 e5 Nf3 d6 d4 Nd7 Bc4 c6 O-O Be7|1.26|0|r1bqk1nr/pp1nbppp/2pp4/4p3/2BPP3/5N2/PPP2PPP/RNBQ1RK1|
Open game|white-awkward-gen|e4 e5 Nf3 d6 d4 Nf6 Bd3 exd4 g3 Nc6|-0.87|0|r1bqkb1r/ppp2ppp/2np1n2/8/3pP3/3B1NP1/PPP2P1P/RNBQK2R|
Philidor Defence|sideline|e4 e5 Nf3 d6 d4 Nf6 Nc3 Nbd7 Bc4 Be7|0.53|0|r1bqk2r/pppnbppp/3p1n2/4p3/2BPP3/2N2N2/PPP2PPP/R1BQK2R|
Open game|balanced-gen|e4 e5 Nf3 d6 d4 exd4 Bf4 c5 c3 Nf6|0.26|0|rnbqkb1r/pp3ppp/3p1n2/2p5/3pPB2/2P2N2/PP3PPP/RN1QKB1R|
Latvian Gambit|unusual|e4 e5 Nf3 f5 Nxe5 Qf6 d4 d6 Nc4 fxe4|1.59|0|rnb1kbnr/ppp3pp/3p1q2/8/2NPp3/8/PPP2PPP/RNBQKB1R|Black brought its queen out early
King's Knight, Damiano|unusual|e4 e5 Nf3 f6 Nxe5 fxe5 Qh5+ Ke7 Qxe5+ Kf7|3.30|0|rnbq1bnr/pppp1kpp/8/4Q3/4P3/8/PPPP1PPP/RNB1KB1R|Black moved its king 2 times early and it sits on f7
Open game (Black king walks)|black-awkward-gen|e4 e5 Nf3 g5 d4 Ke7 Bxg5+ f6 Be3 Qe8|4.31|0|rnb1qbnr/ppppk2p/5p2/4p3/3PP3/4BN2/PPP2PPP/RN1QKB1R|Black moved its king once early and it sits on e7
Open game|black-awkward-gen|e4 e5 Nf3 h6 Nxe5 d6 Nf3 Nf6 Nc3 b5|3.55|0|rnbqkb1r/p1p2pp1/3p1n1p/1p6/4P3/2N2N2/PPPP1PPP/R1BQKB1R|
Open game|white-awkward-gen|e4 e5 Nh3 d5 exd5 Bxh3 d4 Qxd5 Qd3 Bd7|-4.05|0|rn2kbnr/pppb1ppp/8/3qp3/3P4/3Q4/PPP2PPP/RNB1KB1R|White is down 3 points of material
Early queen raid Qf3|awkward|e4 e5 Qf3 Nc6 Bc4 Nf6 Qb3 Nd4 Qd3 d5|-4.17|0|r1bqkb1r/ppp2ppp/5n2/3pp3/2BnP3/3Q4/PPPP1PPP/RNB1K1NR|White brought its queen out early
Queen out and back Qd1-h5-d1|awkward|e4 e5 Qh5 Nc6 Qd1 Nf6 Nc3 Bc5 Nf3 d6|-0.47|0|r1bqk2r/ppp2ppp/2np1n2/2b1p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R|White brought its queen out early; White moved a piece out and back again
Greco-style queen hunt|awkward|e4 e5 Qh5 g6 Qxe5+ Qe7 Qxh8 Nf6 d4 Nc6|4.73|0|r1b1kb1Q/ppppqp1p/2n2np1/8/3PP3/8/PPP2PPP/RNB1KBNR|White brought its queen out early; Black brought its queen out early; Black is down 6 points of material
Open game|white-awkward-gen|e4 e5 b4 Bxb4 Nf3 d6 c3 Ba5 Na3 Nf6|-1.41|0|rnbqk2r/ppp2ppp/3p1n2/b3p3/4P3/N1P2N2/P2P1PPP/R1BQKB1R|
Open game|white-awkward-gen|e4 e5 c4 Bc5 g3 h5 d3 h4 h3 Qf6|-0.58|0|rnb1k1nr/pppp1pp1/5q2/2b1p3/2P1P2p/3P2PP/PP3P2/RNBQKBNR|
Open game|black-awkward-gen|e4 e5 d4 Bc5 dxc5 Nf6 Nc3 d5 cxd6 Bg4|5.75|1|rn1qk2r/ppp2ppp/3P1n2/4p3/4P1b1/2N5/PPP2PPP/R1BQKBNR|Black is down 4 points of material
Open game|black-awkward-gen|e4 e5 d4 Qe7 dxe5 f5 Nc3 Qe6 Nd5 Qg6|5.09|1|rnb1kbnr/pppp2pp/6q1/3NPp2/4P3/8/PPP2PPP/R1BQKBNR|Black brought its queen out early
Open game (Black king walks)|black-awkward-gen|e4 e5 d4 exd4 Nf3 Bb4+ Bd2 Bxd2+ Nbxd2 Ke7|1.76|0|rnbq2nr/ppppkppp/8/8/3pP3/5N2/PPPN1PPP/R2QKB1R|Black moved its king once early and it sits on e7
Open game|balanced-gen|e4 e5 d4 exd4 Qxd4 Nc6 Qd3 d5 Qxd5 Qxd5|-0.26|0|r1b1kbnr/ppp2ppp/2n5/3q4/4P3/8/PPP2PPP/RNB1KBNR|White brought its queen out early
Open game|white-awkward-gen|e4 e5 f4 Bc5 Qf3 exf4 Qxf4 Ne7 d4 Bxd4|-0.83|0|rnbqk2r/ppppnppp/8/8/3bPQ2/8/PPP3PP/RNB1KBNR|White brought its queen out early
King's Gambit, Falkbeer|sideline|e4 e5 f4 d5 exd5 e4 d3 Nf6 dxe4 Nxe4|0.58|0|rnbqkb1r/ppp2ppp/8/3P4/4nP2/8/PPP3PP/RNBQKBNR|
King's Gambit, Kieseritzky|sideline|e4 e5 f4 exf4 Nf3 g5 h4 g4 Ne5 h5|0.45|0|rnbqkbnr/pppp1p2/8/4N2p/4PppP/8/PPPP2P1/RNBQKB1R|
French-type|black-awkward-gen|e4 e6 Nc3 Ba3 bxa3 Nf6 Rb1 Nh5 e5 d6|6.17|1|rnbqk2r/ppp2ppp/3pp3/4P2n/8/P1N5/P1PP1PPP/1RBQKBNR|Black is down 3 points of material
French-type|black-awkward-gen|e4 e6 Nc3 Bd6 d4 Be7 Qg4 h5 Qxg7 Bf6|2.54|0|rnbqk1nr/pppp1pQ1/4pb2/7p/3PP3/2N5/PPP2PPP/R1B1KBNR|
French-type|balanced-gen|e4 e6 Nc3 c5 Nf3 Nc6 a3 Nf6 d4 d5|0.20|0|r1bqkb1r/pp3ppp/2n1pn2/2pp4/3PP3/P1N2N2/1PP2PPP/R1BQKB1R|
French-type (White king walks)|white-awkward-gen|e4 e6 Nc3 c5 Nf3 d6 Ke2 Nf6 b3 d5|-1.07|0|rnbqkb1r/pp3ppp/4pn2/2pp4/4P3/1PN2N2/P1PPKPPP/R1BQ1B1R|White moved its king once early and it sits on e2
French-type|white-awkward-gen|e4 e6 Nc3 d5 Nb1 dxe4 b4 Bxb4 Qg4 Nf6|-3.72|0|rnbqk2r/ppp2ppp/4pn2/8/1b2p1Q1/8/P1PP1PPP/RNB1KBNR|White moved a piece out and back again; White is down 2 points of material
French-type|black-awkward-gen|e4 e6 Nf3 Be7 h4 d5 e5 f6 d4 c5|0.16|0|rnbqk1nr/pp2b1pp/4pp2/2ppP3/3P3P/5N2/PPP2PP1/RNBQKB1R|
French-type|black-awkward-gen|e4 e6 Nf3 c5 d4 e5 dxe5 Qe7 Bf4 Nc6|4.57|0|r1b1kbnr/pp1pqppp/2n5/2p1P3/4PB2/5N2/PPP2PPP/RN1QKB1R|
French-type|white-awkward-gen|e4 e6 Nf3 d5 e5 c5 Na3 Bd7 c3 Nc6|0.16|0|r2qkbnr/pp1b1ppp/2n1p3/2ppP3/8/N1P2N2/PP1P1PPP/R1BQKB1R|
French-type|black-awkward-gen|e4 e6 Nf3 d5 e5 c5 c3 Bd7 d4 Ba4|5.31|1|rn1qkbnr/pp3ppp/4p3/2ppP3/b2P4/2P2N2/PP3PPP/RNBQKB1R|
French-type|white-awkward-gen|e4 e6 Nf3 d5 exd5 exd5 Bc4 dxc4 O-O Nc6|-4.48|0|r1bqkbnr/ppp2ppp/2n5/8/2p5/5N2/PPPP1PPP/RNBQ1RK1|White is down 3 points of material
French-type|white-awkward-gen|e4 e6 c3 c5 Ba6 Nxa6 e5 b6 d4 Nc7|-4.70|0|r1bqkbnr/p1np1ppp/1p2p3/2p1P3/3P4/2P5/PP3PPP/RNBQK1NR|White is down 3 points of material
French-type|white-awkward-gen|e4 e6 c4 e5 Nf3 Nf6 c5 Bxc5 Nc3 d6|-1.59|0|rnbqk2r/ppp2ppp/3p1n2/2b1p3/4P3/2N2N2/PP1P1PPP/R1BQKB1R|
King's Indian Attack vs French|sideline|e4 e6 d3 d5 Nd2 Nf6 Ngf3 c5 g3 Nc6|0.04|0|r1bqkb1r/pp3ppp/2n1pn2/2pp4/4P3/3P1NP1/PPPN1P1P/R1BQKB1R|
French-type|black-awkward-gen|e4 e6 d4 Ba3 Nxa3 d5 e5 Bd7 Bd3 Ne7|6.09|1|rn1qk2r/pppbnppp/4p3/3pP3/3P4/N2B4/PPP2PPP/R1BQK1NR|Black is down 3 points of material
French-type|black-awkward-gen|e4 e6 d4 Ba3 Nxa3 d6 Bd3 f5 e5 dxe5|5.70|1|rnbqk1nr/ppp3pp/4p3/4pp2/3P4/N2B4/PPP2PPP/R1BQK1NR|
French-type|black-awkward-gen|e4 e6 d4 Bb4+ c3 Be7 Bd3 Bh4 Qg4 f5|2.97|0|rnbqk1nr/pppp2pp/4p3/5p2/3PP1Qb/2PB4/PP3PPP/RNB1K1NR|
French-type|black-awkward-gen|e4 e6 d4 Nc6 Nf3 d6 Bd3 a5 Bb5 Qe7|1.80|0|r1b1kbnr/1pp1qppp/2npp3/pB6/3PP3/5N2/PPP2PPP/RNBQK2R|
Black queen to h4 early|awkward|e4 e6 d4 Qh4 Nc3 Bb4 Bd3 Bxc3+ bxc3 Qxe4+|7.32|1|rnb1k1nr/pppp1ppp/4p3/8/3Pq3/2PB4/P1P2PPP/R1BQK1NR|Black brought its queen out early
French-type|black-awkward-gen|e4 e6 d4 Qh4 Nc3 Bb4 Bd3 b6 Ne2 Nc6|1.62|0|r1b1k1nr/p1pp1ppp/1pn1p3/8/1b1PP2q/2NB4/PPP1NPPP/R1BQK2R|Black brought its queen out early
French-type|white-awkward-gen|e4 e6 d4 a6 b4 Bxb4+ Qd2 Bxd2+ Nxd2 d6|-5.53|1|rnbqk1nr/1pp2ppp/p2pp3/8/3PP3/8/P1PN1PPP/R1B1KBNR|White is down 7 points of material
French-type|both-loose-gen|e4 e6 d4 a6 g4 d5 exd5 h5 dxe6 Nc6|1.39|0|r1bqkbnr/1pp2pp1/p1n1P3/7p/3P2P1/8/PPP2P1P/RNBQKBNR|Black is down 2 points of material
French-type|balanced-gen|e4 e6 d4 c5 Ne2 d5 Nbc3 Nf6 Be3 cxd4|-0.14|0|rnbqkb1r/pp3ppp/4pn2/3p4/3pP3/2N1B3/PPP1NPPP/R2QKB1R|
French-type (Black king walks)|balanced-gen|e4 e6 d4 c5 d5 Nf6 dxe6 dxe6 Qxd8+ Kxd8|0.46|0|rnbk1b1r/pp3ppp/4pn2/2p5/4P3/8/PPP2PPP/RNB1KBNR|Black moved its king once early and it sits on d8
French-type (Black king walks)|black-awkward-gen|e4 e6 d4 c5 d5 f6 a4 Ke7 Bc4 Ke8|3.18|0|rnbqkbnr/pp1p2pp/4pp2/2pP4/P1B1P3/8/1PP2PPP/RNBQK1NR|Black moved its king 2 times early and it sits on e8
French-type|white-awkward-gen|e4 e6 d4 d5 Ba6 bxa6 c4 Bb4+ Bd2 a5|-4.33|0|rnbqk1nr/p1p2ppp/4p3/p2p4/1bPPP3/8/PP1B1PPP/RN1QK1NR|White is down 3 points of material
French-type (White king walks)|white-awkward-gen|e4 e6 d4 d5 Ke2 dxe4 Nc3 Nf6 a3 b6|-2.27|0|rnbqkb1r/p1p2ppp/1p2pn2/8/3Pp3/P1N5/1PP1KPPP/R1BQ1BNR|White moved its king once early and it sits on e2
French, Classical MacCutcheon|sideline|e4 e6 d4 d5 Nc3 Nf6 Bg5 Bb4 e5 h6|0.55|0|rnbqk2r/ppp2pp1/4pn1p/3pP1B1/1b1P4/2N5/PPP2PPP/R2QKBNR|
French-type|balanced-gen|e4 e6 d4 d5 Nc3 Nf6 e5 Ng8 a3 a6|1.17|0|rnbqkbnr/1pp2ppp/p3p3/3pP3/3P4/P1N5/1PP2PPP/R1BQKBNR|Black moved a piece out and back again
French-type|balanced-gen|e4 e6 d4 d5 Nc3 a6 Bd3 Be7 Nf3 Nc6|1.21|0|r1bqk1nr/1pp1bppp/p1n1p3/3p4/3PP3/2NB1N2/PPP2PPP/R1BQK2R|
French-type|black-awkward-gen|e4 e6 d4 d5 Nc3 a6 a3 Qh4 exd5 c6|2.63|0|rnb1kbnr/1p3ppp/p1p1p3/3P4/3P3q/P1N5/1PP2PPP/R1BQKBNR|
French, Rubinstein|sideline|e4 e6 d4 d5 Nc3 dxe4 Nxe4 Nd7 Nf3 Ngf6|0.56|0|r1bqkb1r/pppn1ppp/4pn2/8/3PN3/5N2/PPP2PPP/R1BQKB1R|
French, Tarrasch Closed|sideline|e4 e6 d4 d5 Nd2 Nf6 e5 Nfd7 Bd3 c5|0.50|0|rnbqkb1r/pp1n1ppp/4p3/2ppP3/3P4/3B4/PPPN1PPP/R1BQK1NR|
French-type|balanced-gen|e4 e6 d4 d5 e5 Ne7 Bd3 c5 c3 Nbc6|0.35|0|r1bqkb1r/pp2nppp/2n1p3/2ppP3/3P4/2PB4/PP3PPP/RNBQK1NR|
French-type|balanced-gen|e4 e6 d4 d5 exd5 exd5 Nf3 Bb4+ c3 Bd6|0.42|0|rnbqk1nr/ppp2ppp/3b4/3p4/3P4/2P2N2/PP3PPP/RNBQKB1R|
French-type (Black king walks)|black-awkward-gen|e4 e6 g3 c5 c3 Nc6 Bg2 d5 d3 Kd7|1.12|0|r1bq1bnr/pp1k1ppp/2n1p3/2pp4/4P3/2PP2P1/PP3PBP/RNBQK1NR|Black moved its king once early and it sits on d7
Other 1.e4 defence|both-loose-gen|e4 f5 d3 d6 Nf3 a6 exf5 c5 g4 e6|1.90|0|rnbqkbnr/1p4pp/p2pp3/2p2P2/6P1/3P1N2/PPP2P1P/RNBQKB1R|
Other 1.e4 defence|black-awkward-gen|e4 f5 exf5 Nf6 d4 Nc6 d5 e5 dxc6 Bc5|3.32|0|r1bqk2r/pppp2pp/2P2n2/2b1pP2/8/8/PPP2PPP/RNBQKBNR|Black is down 4 points of material
Other 1.e4 defence|black-awkward-gen|e4 g5 Nc3 d5 Nxd5 Nf6 Nxf6+ exf6 d4 f5|2.23|0|rnbqkb1r/ppp2p1p/8/5pp1/3PP3/8/PPP2PPP/R1BQKBNR|
Pterodactyl-ish|unusual|e4 g6 d4 Bg7 Nc3 c5 dxc5 Qa5 Bd2 Qxc5|1.21|0|rnb1k1nr/pp1pppbp/6p1/2q5/4P3/2N5/PPPB1PPP/R2QKBNR|
Modern, Averbakh|sideline|e4 g6 d4 Bg7 c4 d6 Nc3 e5 Nf3 Nc6|0.61|0|r1bqk1nr/ppp2pbp/2np2p1/4p3/2PPP3/2N2N2/PP3PPP/R1BQKB1R|
Other 1.e4 defence|black-awkward-gen|e4 g6 h3 c5 d4 cxd4 c3 Nf6 e5 Nh5|0.77|0|rnbqkb1r/pp1ppp1p/6p1/4P2n/3p4/2P4P/PP3PP1/RNBQKBNR|
Other 1.e4 defence|both-loose-gen|e4 h5 a3 Rh6 c4 f5 exf5 Rc6 h3 Nh6|4.08|0|rnbqkb2/ppppp1p1/2r4n/5P1p/2P5/P6P/1P1P1PP1/RNBQKBNR|
Other 1.e4 defence|black-awkward-gen|e4 h6 Nf3 Na6 h3 e6 Nc3 Nf6 d4 d5|0.68|0|r1bqkb1r/ppp2pp1/n3pn1p/3p4/3PP3/2N2N1P/PPP2PP1/R1BQKB1R|
Irregular opening|white-awkward-gen|f3 Nc6 d4 e6 b3 Qh4+ g3 Qxd4 Qxd4 Nxd4|-2.31|0|r1b1kbnr/pppp1ppp/4p3/8/3n4/1P3PP1/P1P1P2P/RNB1KBNR|Black brought its queen out early
King to f2 after f3|awkward|f3 d5 Kf2 e5 d3 Nc6 e3 Bd6 Ne2 Nf6|-2.10|0|r1bqk2r/ppp2ppp/2nb1n2/3pp3/8/3PPP2/PPP1NKPP/RNBQ1B1R|White moved its king once early and it sits on f2
Irregular opening (White king walks)|white-awkward-gen|f3 d5 b4 e5 h4 Bxb4 Kf2 Nf6 e3 d4|-3.35|0|rnbqk2r/ppp2ppp/5n2/4p3/1b1p3P/4PP2/P1PP1KP1/RNBQ1BNR|White moved its king once early and it sits on f2
Both sides loosen: f3 and ...f6|both-loose-gen|f3 f6 e4 e5 Nh3 Nc6 Bc4 Bc5 d3 d6|-0.66|0|r1bqk1nr/ppp3pp/2np1p2/2b1p3/2B1P3/3P1P1N/PPP3PP/RNBQK2R|
Irregular opening|both-loose-gen|f4 Nf6 b3 d6 d4 e5 e4 Nh5 Qxh5 Qd7|4.77|0|rnb1kb1r/pppq1ppp/3p4/4p2Q/3PPP2/1P6/P1P3PP/RNB1KBNR|Black is down 3 points of material
Irregular opening|both-loose-gen|f4 d5 Nf3 Nf6 e3 g6 Ba6 d4 Bb5+ Nfd7|1.45|0|rnbqkb1r/pppnpp1p/6p1/1B6/3p1P2/4PN2/PPPP2PP/RNBQK2R|
Irregular opening|white-awkward-gen|f4 d5 e3 a6 b3 c5 Ba3 Qc7 Bb2 Nc6|-0.44|0|r1b1kbnr/1pq1pppp/p1n5/2pp4/5P2/1P2P3/PBPP2PP/RN1QKBNR|
Bird's, From Gambit|unusual|f4 e5 fxe5 d6 exd6 Bxd6 Nf3 g5 d4 g4|0.85|0|rnbqk1nr/ppp2p1p/3b4/8/3P2p1/5N2/PPP1P1PP/RNBQKB1R|
Irregular opening|white-awkward-gen|g3 Nf6 Nf3 d5 Bg2 g6 Na3 c6 O-O Bg7|-0.13|0|rnbqk2r/pp2ppbp/2p2np1/3p4/8/N4NP1/PPPPPPBP/R1BQ1RK1|
Irregular opening|white-awkward-gen|g3 d5 Bg2 e5 d4 exd4 Nf3 c5 Qd3 Nf6|-0.92|0|rnbqkb1r/pp3ppp/5n2/2pp4/3p4/3Q1NP1/PPP1PPBP/RNB1K2R|
Irregular opening|both-loose-gen|g3 h5 d4 d5 c4 c6 Bh6 gxh6 Nf3 Be6|-4.35|0|rn1qkbnr/pp2pp2/2p1b2p/3p3p/2PP4/5NP1/PP2PP1P/RN1QKB1R|White is down 3 points of material
Grob Attack|unusual|g4 d5 Bg2 Bxg4 c4 c6 cxd5 cxd5 Qb3 Bc8|0.30|0|rnbqkbnr/pp2pppp/8/3p4/8/1Q6/PP1PPPBP/RNB1K1NR|Black moved a piece out and back again
Irregular opening|white-awkward-gen|g4 d5 e4 dxe4 Bg2 Nc6 a3 h5 Nc3 Bxg4|-2.92|0|r2qkbnr/ppp1ppp1/2n5/7p/4p1b1/P1N5/1PPP1PBP/R1BQK1NR|
White pawn parade h4 g4|awkward|h4 d5 g4 e5 g5 Nc6 d3 Bd6 Nd2 Nf6|2.91|0|r1bqk2r/ppp2ppp/2nb1n2/3pp1P1/7P/3P4/PPPNPP2/R1BQKBNR|`,A4=806,Rn=G4.split(`
`).map((e,p)=>{let n=e.split("|");return{id:p,name:n[0],kind:n[1],moves:n[2].split(" "),len:n[2].split(" ").length/2,eval:n[3].startsWith("M")?Number(n[3].slice(1))>0?100:-100:parseFloat(n[3]),mate:n[3].startsWith("M")?Number(n[3].slice(1)):null,severe:n[4]==="1",fen:n[5],notes:n[6]?n[6].split("; "):[]}}),de={pointsPerPawn:175,whiteEdge:.25,band:.4,evenGap:50,evenBand:.35,recentMemory:4},j4={mainstream:"mainstream opening",sideline:"sideline",unusual:"unusual opening",awkward:"deliberately awkward line","balanced-gen":"engine-varied opening","white-awkward-gen":"engine-varied line","black-awkward-gen":"engine-varied line","both-loose-gen":"engine-varied line"},U4={unusual:3,sideline:2.5,"balanced-gen":2,mainstream:1,awkward:1,"white-awkward-gen":1,"black-awkward-gen":1,"both-loose-gen":1.5};function V4(e,p,n){let P=e-p,r=n;r===null&&(r=P>0?"white":P<0?"black":null);let a=Math.abs(P),t=de.whiteEdge;if(a<=de.evenGap||r===null)return{gap:a,stronger:null,target:t,even:!0};let i=a/de.pointsPerPawn,d=r==="white"?t-(i+t):t+Math.max(0,i-t);return{gap:a,stronger:r,target:d,even:!1}}function H4(e){if(e.even)return{band:Rn.filter(n=>!n.severe&&Math.abs(n.eval-e.target)<=de.evenBand),width:de.evenBand};let p=Rn.filter(n=>!n.severe&&Math.abs(n.eval-e.target)<=de.band);return p.length>0?{band:p,width:de.band}:{band:Rn.filter(n=>Math.abs(n.eval-e.target)<=de.band),width:de.band}}function $4(e,p){let{band:n,width:P}=H4(e);if(n.length===0){let i=Rn[0];for(let d of Rn)Math.abs(d.eval-e.target)<Math.abs(i.eval-e.target)&&(i=d);return{line:i,matched:!1,pool:0,bandWidth:P}}let r=n.filter(i=>!p.includes(i.id)),a=r.length>0?r:n,t;if(e.even){let i=a.map(c=>{var B;return(B=U4[c.kind])!=null?B:1}),d=Math.random()*i.reduce((c,B)=>c+B,0);t=a[a.length-1];for(let c=0;c<a.length;c++)if(d-=i[c],d<=0){t=a[c];break}}else t=a[Math.floor(Math.random()*a.length)];return{line:t,matched:!0,pool:n.length,bandWidth:P}}function Y4(e){return e.mate!==null?"mate in "+Math.abs(e.mate)+(e.mate>0?" for White":" for Black"):Ar(e.eval)}function id(e,p){let n=e.split("/"),P={},r="abcdefgh";for(let c=0;c<n.length;c++){let B=8-c,g=0;for(let b of n[c])b>="1"&&b<="8"?g+=Number(b):(P[r[g]+String(B)]=b,g+=1)}let a=p?[["b1","N"],["g1","N"],["c1","B"],["f1","B"]]:[["b8","n"],["g8","n"],["c8","b"],["f8","b"]],t=p?["N","B"]:["n","b"],i=a.filter(([c,B])=>P[c]===B).length;return Object.values(P).filter(c=>t.includes(c)).length-i}function X4(e){return e===1?"1 move":e+" moves"}function Ar(e){let p=Math.abs(e).toFixed(2);return(e>0?"+":e<0?"\u2212":"")+p}var Z4={K:"\u265A",Q:"\u265B",R:"\u265C",B:"\u265D",N:"\u265E",P:"\u265F",k:"\u265A",q:"\u265B",r:"\u265C",b:"\u265D",n:"\u265E",p:"\u265F"};function J4(e){let p=[];for(let n of e)if(n!=="/")if(n>="1"&&n<="8")for(let P=0;P<Number(n);P++)p.push("");else p.push(n);return p}var ec=.368208;function pc(e,p){return p!==null?p>0?1:0:e>=100?1:e<=-100?0:1/(1+Math.exp(-ec*e))}function nc({score:e,mate:p,label:n,blackAtBottom:P}){let r=bt(),t=pc(e,p)*100,i="#F4F1EA",d="#3A3733",c=!P,B=c?t:100-t,g=100-B,b=c?i:d,u=c?d:i,f='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 100" preserveAspectRatio="none"><rect x="0" y="0" width="40" height="'+g.toFixed(3)+'" fill="'+u+'"/><rect x="0" y="'+g.toFixed(3)+'" width="40" height="'+B.toFixed(3)+'" fill="'+b+'"/><line x1="0" y1="50" x2="40" y2="50" stroke="#8A8A8A" stroke-width="0.6"/></svg>',R="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(f),E={position:"absolute",left:0,right:0,bottom:3,textAlign:"center",fontSize:9,fontWeight:600,lineHeight:"14px",whiteSpace:"nowrap",fontVariantNumeric:"tabular-nums",color:"#FFFFFF",textShadow:"0 0 2px #000, 0 0 3px #000, 1px 0 0 #000, -1px 0 0 #000, 0 1px 0 #000, 0 -1px 0 #000"};return(0,q.jsxs)("div",{role:"img","aria-label":"Evaluation bar: "+n+" (White's perspective)",title:"Evaluation "+n+" (White's perspective)",style:{position:"relative",width:40,flex:"0 0 40px",alignSelf:"stretch",border:"1px solid "+r.border.default,borderRadius:3,overflow:"hidden"},children:[(0,q.jsx)("img",{src:R,alt:"","aria-hidden":"true",style:{position:"absolute",left:0,top:0,width:"100%",height:"100%",display:"block",objectFit:"fill"}}),(0,q.jsx)("span",{style:E,children:n})]})}function Pc({fen:e,flip:p}){let n=bt(),P=J4(e),r=[];for(let d=0;d<64;d++)r.push(p?63-d:d);let a=n.kind==="dark"?"#B8B2A7":"#E9E2D3",t=n.kind==="dark"?"#6F6A62":"#A89880",i={display:"grid",gridTemplateColumns:"repeat(8, 1fr)",width:"100%",maxWidth:380,border:"1px solid "+n.border.default,borderRadius:6,overflow:"hidden"};return(0,q.jsx)("div",{style:i,role:"img","aria-label":"Resulting position",children:r.map((d,c)=>{let B=Math.floor(d/8),g=d%8,b=(B+g)%2===1,u=P[d],f=u!==""&&u===u.toUpperCase(),R={aspectRatio:"1 / 1",display:"flex",alignItems:"center",justifyContent:"center",background:b?t:a,position:"relative",fontSize:"clamp(20px, 8vw, 36px)",lineHeight:1,color:f?"#FFFFFF":"#111111",textShadow:f?"0 0 1px #000, 0 0 2px #000":"0 0 1px #fff"},E=c>=56,l=c%8===0,N="abcdefgh"[p?7-g:g],o=String(p?B+1:8-B);return(0,q.jsxs)("div",{style:R,children:[u?Z4[u]:"",l?(0,q.jsx)("span",{style:{position:"absolute",top:1,left:2,fontSize:9,color:b?a:t},children:o}):null,E?(0,q.jsx)("span",{style:{position:"absolute",bottom:0,right:2,fontSize:9,color:b?a:t},children:N}):null]},d)})})}function dd(e){let p=Number(e.trim());return e.trim()===""||!isFinite(p)||p<0||p>4e3?null:p}function gt(){var K,m;let[e,p]=Kp("1800"),[n,P]=Kp("1500"),[r,a]=Kp("1800"),[t,i]=Kp("1500"),[d,c]=Kp("white"),[B,g]=Kp([]),[b,u]=Kp(0),f=dd(r),R=dd(t),E=f!==null&&R!==null,l=r+"|"+t,N=ed(()=>{if(!E||f===null||R===null)return null;let x=Math.random()<.5?"a":"b",pp=V4(x==="a"?f:R,x==="a"?R:f,null),sP=$4(pp,B);return{t:pp,p:sP,whiteIs:x}},[l,b,E]),o=()=>{e!==r||n!==t?g([]):N&&g(y=>[...y,N.p.line.id].slice(-de.recentMemory)),a(e),i(n),u(y=>y+1)},k=x=>{p(x)},h=x=>{P(x)},Q=null;if(!E)Q=(0,q.jsx)(Gr,{tone:"warning",lead:"Check the ratings",children:"Enter both ratings as numbers between 0 and 4000."});else if(N){let{t:x,p:y}=N,I=y.line,pp=I.moves,sP=[];for(let Ne=0;Ne<pp.length;Ne+=2)sP.push([String(Ne/2+1),pp[Ne],(K=pp[Ne+1])!=null?K:""]);let wn=N.whiteIs==="a"?"Player A":"Player B",hn=N.whiteIs==="a"?"Player B":"Player A",wElo=N.whiteIs==="a"?f:R,bElo=N.whiteIs==="a"?R:f,jr="";if(x.even)jr="The players are closely matched (gap "+x.gap+"), so this is a roughly balanced opening chosen for variety.";else{let Ne=x.stronger==="white"?wn:hn,uP=x.stronger==="white"?hn:wn;jr=Ne+" is the stronger player and has "+(x.stronger==="white"?"White":"Black")+". The opening gives "+uP+", the weaker player, a head start. Gap: "+x.gap+" rating points."}let kP="";if(x.even)kP="No handicap is needed. The opening is within "+de.evenBand.toFixed(2)+" pawns of a normal opening score, and less common openings are favoured so both players see positions they do not usually play.";else{let Ne=x.stronger==="white"?"white":"black",uP=Ne==="white"?"White":"Black",rc=Ne==="white"?"Black":"White",Dp=I.notes.filter(Ur=>Ur.startsWith(uP+" ")).map(Ur=>Ur.slice(uP.length+1)),Mp=[];Dp.length===1?Mp.push("The stronger player "+Dp[0]+"."):Dp.length>1&&Mp.push("The stronger player "+Dp.slice(0,-1).join(", ")+", and "+Dp[Dp.length-1]+".");let ld=id(I.fen,Ne==="white");id(I.fen,Ne!=="white")>ld&&Mp.push("The weaker player has developed more pieces."),Mp.length===0&&Mp.push("The stronger player spent the opening on moves that leave the weaker player better placed."),kP=Mp.join(" ")}Q=(0,q.jsxs)("div",{children:[(0,q.jsxs)(gP,{heading:"Prescribed opening",children:[y.matched?null:(0,q.jsxs)(Gr,{tone:"warning",lead:"Gap too large for an opening handicap of up to five moves",children:["No opening of one to five moves each in the library lands within ",y.bandWidth.toFixed(2)," pawns of the target. The closest available opening is shown below and is not fully compensating."]}),I.severe?(0,q.jsx)(Gr,{tone:"warning",lead:"Severe position",children:"This position is close to decided (Stockfish scores it at least 5 pawns for one side). It is only offered because the rating gap is large."}):null,(0,q.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:24,alignItems:"flex-start"},children:[(0,q.jsxs)("div",{style:{flex:"1 1 340px",minWidth:280,maxWidth:428},children:[(0,q.jsxs)("div",{style:{width:"100%"},children:[(0,q.jsxs)("div",{style:{display:"flex",gap:8},children:[(0,q.jsx)("div",{style:{width:40,flex:"0 0 40px"}}),(0,q.jsx)("div",{style:{flex:"1 1 auto",minWidth:0,textAlign:"center"},children:(0,q.jsx)(ep,{children:d==="black"?wn+" ("+wElo+")":hn+" ("+bElo+")"})})]}),(0,q.jsxs)("div",{style:{display:"flex",alignItems:"stretch",gap:8},children:[(0,q.jsx)(nc,{score:I.eval,mate:I.mate,label:I.mate!==null?(I.mate>0?"M":"\u2212M")+Math.abs(I.mate):Ar(I.eval),blackAtBottom:d==="black"}),(0,q.jsx)("div",{style:{flex:"1 1 auto",minWidth:0},children:(0,q.jsx)(Pc,{fen:I.fen,flip:d==="black"})})]}),(0,q.jsxs)("div",{style:{display:"flex",gap:8},children:[(0,q.jsx)("div",{style:{width:40,flex:"0 0 40px"}}),(0,q.jsx)("div",{style:{flex:"1 1 auto",minWidth:0,textAlign:"center"},children:(0,q.jsx)(ep,{children:d==="black"?hn+" ("+bElo+")":wn+" ("+wElo+")"})})]})]}),(0,q.jsx)(Pd,{options:[{value:"white",label:"White at bottom"},{value:"black",label:"Black at bottom"}],value:d,onChange:Ne=>c(Ne==="black"?"black":"white")})]}),(0,q.jsxs)("div",{style:{flex:"1 1 280px",minWidth:240},children:[(0,q.jsxs)(ep,{children:[I.name," (",(m=j4[I.kind])!=null?m:I.kind,"). Each player is prescribed ",X4(I.len),", then both play normally."]}),(0,q.jsx)(rd,{columns:["Move",wn+" ("+wElo+")",hn+" ("+bElo+")"],rows:sP})]})]})]}),(0,q.jsxs)(gP,{heading:"Match Details",collapsible:!0,defaultOpen:!1,children:[(0,q.jsx)(ad,{items:[{label:"Evaluation after the prescribed moves",value:I.mate!==null?Y4(I):Ar(I.eval)+" pawns (White's perspective)"},{label:"Target it was matched against",value:Ar(x.target)+" pawns"},{label:"Distance from target",value:Math.abs(I.eval-x.target).toFixed(2)+" pawns"},{label:"Openings inside the band",value:y.matched?String(y.pool):"0"},{label:"Match",value:y.matched?(0,q.jsx)(ot,{tone:"success",children:"Inside the band"}):(0,q.jsx)(ot,{tone:"warning",children:"Not fully compensating"})}]}),!x.even&&kP?(0,q.jsx)(ep,{children:kP}):null]})]})}return(0,q.jsxs)(pd,{title:"Chess opening handicap generator",summary:"Enter Player A's Elo and Player B's Elo. The tool assigns colors at random, then prescribes an opening of one to five moves for each player that leaves a position meant to offset the rating gap, and it picks a different opening each time.",width:"wide",children:[(0,q.jsx)(gP,{heading:"Players",children:(0,q.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:12,alignItems:"flex-end"},children:[(0,q.jsx)("div",{style:{flex:"1 1 180px",minWidth:140},children:(0,q.jsx)(Bt,{label:"Player A Elo",value:e,onChange:k,type:"number",placeholder:"e.g. 1800"})}),(0,q.jsx)("div",{style:{flex:"1 1 180px",minWidth:140},children:(0,q.jsx)(Bt,{label:"Player B Elo",value:n,onChange:h,type:"number",placeholder:"e.g. 1500"})}),(0,q.jsx)(nd,{label:"Submit",onClick:o,variant:"primary"})]})}),Q,(0,q.jsxs)(gP,{heading:"How the target is set",collapsible:!0,defaultOpen:!1,children:[(0,q.jsxs)(ep,{children:["Prototype calibration, not a measured result. The rating gap is divided by ",de.pointsPerPawn," to get a handicap in pawns. That divisor is the middle of the 150 to 200 rating points that Kaufman's 2024 odds table gives for one pawn of odds near the 1800 level in rapid; faster games need more. An engine score is not the same thing as material odds, so treat the mapping as a starting point to tune after real games."]}),(0,q.jsxs)(ep,{children:["Balanced openings score about +",de.whiteEdge.toFixed(2)," for White, which stands in for White's first-move edge. If the stronger player has White, the target is the handicap below zero, so the handicap also cancels that edge. If the stronger player has Black, the target is the normal White edge plus whatever the handicap adds beyond it. A line matches when its score is within ",de.band.toFixed(2)," pawns of the target, and one is picked at random from those, skipping the last ",de.recentMemory," openings shown for the same ratings."]}),(0,q.jsxs)(ep,{children:["The library starts from ",A4," stored opening lines of five moves each. A prescription can stop earlier, after both players have made the same number of moves: 1, 2, 3, 4, or 5 each. Every candidate is one of those earlier positions or a five-move ending, and positions reached by more than one line count once. That gives ",Rn.length," candidates. All of them are scored by Stockfish 17.1 at depth 18. The stored lines include mainstream openings, sidelines, unusual openings, and deliberately awkward lines such as Bongcloud-style king moves, for both colours. When openings of different lengths all fit the target, one is picked at random, so the length varies too. Positions scored at 5 pawns or more are labelled severe and are only used when a large gap needs them."]})]})]})}var cd=np(Lp());(0,Nd.createRoot)(document.getElementById("root")).render((0,cd.jsx)(gt,{}));})();
