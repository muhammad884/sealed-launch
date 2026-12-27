(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const a of i.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&r(a)}).observe(document,{childList:!0,subtree:!0});function n(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(s){if(s.ep)return;s.ep=!0;const i=n(s);fetch(s.href,i)}})();const Os=globalThis||void 0||self;function Gd(t){const e=pe.compressWitnessStack(t);if(e[3])throw El(e[2]);var n=Zd(e[0],e[1]).slice();return pe.__wbindgen_free(e[0],e[1]*1,1),n}function Vd(t,e,n){const r=$d(t,pe.__wbindgen_malloc),s=Qn;return pe.executeProgram(r,s,e,n)}function qd(){return{__proto__:null,"./acvm_js_bg.js":{__proto__:null,__wbg___wbindgen_debug_string_ddde1867f49c2442:function(e,n){const r=ba(n),s=Ci(r,pe.__wbindgen_malloc,pe.__wbindgen_realloc),i=Qn;bn().setInt32(e+4,i,!0),bn().setInt32(e+0,s,!0)},__wbg___wbindgen_is_function_d633e708baf0d146:function(e){return typeof e=="function"},__wbg___wbindgen_is_string_7debe47dc1e045c2:function(e){return typeof e=="string"},__wbg___wbindgen_is_undefined_c18285b9fc34cb7d:function(e){return e===void 0},__wbg___wbindgen_number_get_5854912275df1894:function(e,n){const r=n,s=typeof r=="number"?r:void 0;bn().setFloat64(e+8,Fn(s)?0:s,!0),bn().setInt32(e+0,!Fn(s),!0)},__wbg___wbindgen_string_get_3e5751597f39a112:function(e,n){const r=n,s=typeof r=="string"?r:void 0;var i=Fn(s)?0:Ci(s,pe.__wbindgen_malloc,pe.__wbindgen_realloc),a=Qn;bn().setInt32(e+4,a,!0),bn().setInt32(e+0,i,!0)},__wbg___wbindgen_throw_39bc967c0e5a9b58:function(e,n){throw new Error(s0(e,n))},__wbg__wbg_cb_unref_b6d832240a919168:function(e){e._wbg_cb_unref()},__wbg_call_08ad0d89caa7cb79:function(){return i0(function(e,n,r){return e.call(n,r)},arguments)},__wbg_call_c974f0bf2231552e:function(){return i0(function(e,n,r,s){return e.call(n,r,s)},arguments)},__wbg_constructor_9c2bd46a7dce7d92:function(e){return new Error(e)},__wbg_constructor_dab9c5e2cb00fd27:function(e){return new Error(e)},__wbg_debug_8804c16f548276da:function(e,n,r,s){console.debug(e,n,r,s)},__wbg_debug_e69ad32e6af73f94:function(e){console.debug(e)},__wbg_error_91d10625a3b36a08:function(e,n,r,s){console.error(e,n,r,s)},__wbg_error_a6fa202b58aa1cd3:function(e,n){let r,s;try{r=e,s=n,console.error(s0(e,n))}finally{pe.__wbindgen_free(r,s,1)}},__wbg_error_ad28debb48b5c6bb:function(e){console.error(e)},__wbg_forEach_9694464cb60ea370:function(e,n,r){try{var s={a:n,b:r},i=(a,o)=>{const c=s.a;s.a=0;try{return Wd(c,s.b,a,o)}finally{s.a=c}};e.forEach(i)}finally{s.a=s.b=0}},__wbg_forEach_f33e388a24ae7d4f:function(e,n,r){try{var s={a:n,b:r},i=(a,o,c)=>{const l=s.a;s.a=0;try{return jd(l,s.b,a,o,c)}finally{s.a=l}};e.forEach(i)}finally{s.a=s.b=0}},__wbg_fromEntries_2f51c4024e2a7aa3:function(){return i0(function(e){return Object.fromEntries(e)},arguments)},__wbg_from_d7e888a2e9063b32:function(e){return Array.from(e)},__wbg_get_f09c3a16f8848381:function(e,n){return e[n>>>0]},__wbg_get_unchecked_3d0f4b91c8eca4f0:function(e,n){return e[n>>>0]},__wbg_info_28d530adaabdab8c:function(e,n,r,s){console.info(e,n,r,s)},__wbg_info_72e7e65fa3fc8b25:function(e){console.info(e)},__wbg_isArray_581b02d0060c9728:function(e){return Array.isArray(e)},__wbg_length_a31e05262e09b7f8:function(e){return e.length},__wbg_new_1213b57bccbdbb66:function(e,n){return new Error(s0(e,n))},__wbg_new_227d7c05414eb861:function(){return new Error},__wbg_new_602e1a672b1320f2:function(){return new Map},__wbg_new_92df58a8ec3bfb6b:function(){return new Map},__wbg_new_9d1883f62bc40b5c:function(){return new Array},__wbg_new_cbee8c0d5c479eac:function(){return new Array},__wbg_new_typed_8258a0d8488ef2a2:function(e,n){try{var r={a:e,b:n},s=(a,o)=>{const c=r.a;r.a=0;try{return Qd(c,r.b,a,o)}finally{r.a=c}};return new Promise(s)}finally{r.a=r.b=0}},__wbg_parse_6dfe891b5bafb5cd:function(){return i0(function(e,n){return JSON.parse(s0(e,n))},arguments)},__wbg_push_a6f9488ffd3fae3b:function(e,n){return e.push(n)},__wbg_queueMicrotask_2c8dfd1056f24fdc:function(e){return e.queueMicrotask},__wbg_queueMicrotask_8985ad63815852e7:function(e){queueMicrotask(e)},__wbg_resolve_5d61e0d10c14730a:function(e){return Promise.resolve(e)},__wbg_reverse_fcf59127ee940f96:function(e){return e.reverse()},__wbg_set_bad5c505cc70b5f8:function(){return i0(function(e,n,r){return Reflect.set(e,n,r)},arguments)},__wbg_set_cause_7f44b7881bde2bb6:function(e,n){e.cause=n},__wbg_set_cfc6de03f990decf:function(e,n,r){return e.set(n,r)},__wbg_stack_3b0d974bbf31e44f:function(e,n){const r=n.stack,s=Ci(r,pe.__wbindgen_malloc,pe.__wbindgen_realloc),i=Qn;bn().setInt32(e+4,i,!0),bn().setInt32(e+0,s,!0)},__wbg_static_accessor_GLOBAL_THIS_14325d8cca34bb77:function(){const e=typeof globalThis>"u"?null:globalThis;return Fn(e)?0:d0(e)},__wbg_static_accessor_GLOBAL_f3a1e69f9c5a7e8e:function(){const e=typeof Os>"u"?null:Os;return Fn(e)?0:d0(e)},__wbg_static_accessor_SELF_50cdb5b517789aca:function(){const e=typeof self>"u"?null:self;return Fn(e)?0:d0(e)},__wbg_static_accessor_WINDOW_d6c4126e4c244380:function(){const e=typeof window>"u"?null:window;return Fn(e)?0:d0(e)},__wbg_then_d4163530723f56f4:function(e,n,r){return e.then(n,r)},__wbg_then_f1c954fe00733701:function(e,n){return e.then(n)},__wbg_values_623449cff68c6e40:function(e){return Object.values(e)},__wbg_warn_2540fe736f19ad5c:function(e,n,r,s){console.warn(e,n,r,s)},__wbg_warn_3310c7343993c074:function(e){console.warn(e)},__wbindgen_cast_0000000000000001:function(e,n){return Jd(e,n,pe.wasm_bindgen__closure__destroy__h622bad63540236e2,Kd)},__wbindgen_cast_0000000000000002:function(e){return e},__wbindgen_cast_0000000000000003:function(e,n){return s0(e,n)},__wbindgen_init_externref_table:function(){const e=pe.__wbindgen_externrefs,n=e.grow(4);e.set(0,void 0),e.set(n+0,void 0),e.set(n+1,null),e.set(n+2,!0),e.set(n+3,!1)}}}}function Kd(t,e,n){const r=pe.wasm_bindgen__convert__closures_____invoke__h9b9b5ed547e2ba3f(t,e,n);if(r[1])throw El(r[0])}function Wd(t,e,n,r){pe.wasm_bindgen__convert__closures_____invoke__h1e56d78f2a0bfba8(t,e,n,r)}function Qd(t,e,n,r){pe.wasm_bindgen__convert__closures_____invoke__h1e56d78f2a0bfba8_21(t,e,n,r)}function jd(t,e,n,r,s){pe.wasm_bindgen__convert__closures_____invoke__h2a81a24b10fc6cea(t,e,n,r,s)}function d0(t){const e=pe.__externref_table_alloc();return pe.__wbindgen_externrefs.set(e,t),e}const Xo=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(t=>t.dtor(t.a,t.b));function ba(t){const e=typeof t;if(e=="number"||e=="boolean"||t==null)return`${t}`;if(e=="string")return`"${t}"`;if(e=="symbol"){const s=t.description;return s==null?"Symbol":`Symbol(${s})`}if(e=="function"){const s=t.name;return typeof s=="string"&&s.length>0?`Function(${s})`:"Function"}if(Array.isArray(t)){const s=t.length;let i="[";s>0&&(i+=ba(t[0]));for(let a=1;a<s;a++)i+=", "+ba(t[a]);return i+="]",i}const n=/\[object ([^\]]+)\]/.exec(toString.call(t));let r;if(n&&n.length>1)r=n[1];else return toString.call(t);if(r=="Object")try{return"Object("+JSON.stringify(t)+")"}catch{return"Object"}return t instanceof Error?`${t.name}: ${t.message}
${t.stack}`:r}function Zd(t,e){return t=t>>>0,Rr().subarray(t/1,t/1+e)}let Nn=null;function bn(){return(Nn===null||Nn.buffer.detached===!0||Nn.buffer.detached===void 0&&Nn.buffer!==pe.memory.buffer)&&(Nn=new DataView(pe.memory.buffer)),Nn}function s0(t,e){return t=t>>>0,Xd(t,e)}let h0=null;function Rr(){return(h0===null||h0.byteLength===0)&&(h0=new Uint8Array(pe.memory.buffer)),h0}function i0(t,e){try{return t.apply(this,e)}catch(n){const r=d0(n);pe.__wbindgen_exn_store(r)}}function Fn(t){return t==null}function Jd(t,e,n,r){const s={a:t,b:e,cnt:1,dtor:n},i=(...a)=>{s.cnt++;const o=s.a;s.a=0;try{return r(o,s.b,...a)}finally{s.a=o,i._wbg_cb_unref()}};return i._wbg_cb_unref=()=>{--s.cnt===0&&(s.dtor(s.a,s.b),s.a=0,Xo.unregister(s))},Xo.register(i,s,s),i}function $d(t,e){const n=e(t.length*1,1)>>>0;return Rr().set(t,n/1),Qn=t.length,n}function Ci(t,e,n){if(n===void 0){const o=y0.encode(t),c=e(o.length,1)>>>0;return Rr().subarray(c,c+o.length).set(o),Qn=o.length,c}let r=t.length,s=e(r,1)>>>0;const i=Rr();let a=0;for(;a<r;a++){const o=t.charCodeAt(a);if(o>127)break;i[s+a]=o}if(a!==r){a!==0&&(t=t.slice(a)),s=n(s,r,r=a+t.length*3,1)>>>0;const o=Rr().subarray(s+a,s+r),c=y0.encodeInto(t,o);a+=c.written,s=n(s,r,a,1)>>>0}return Qn=a,s}function El(t){const e=pe.__wbindgen_externrefs.get(t);return pe.__externref_table_dealloc(t),e}let vs=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0});vs.decode();const Yd=2146435072;let Si=0;function Xd(t,e){return Si+=e,Si>=Yd&&(vs=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}),vs.decode(),Si=e),vs.decode(Rr().subarray(t,t+e))}const y0=new TextEncoder;"encodeInto"in y0||(y0.encodeInto=function(t,e){const n=y0.encode(t);return e.set(n),{read:t.length,written:n.length}});let Qn=0,pe;function e6(t,e){return pe=t.exports,Nn=null,h0=null,pe.__wbindgen_start(),pe}async function t6(t,e){if(typeof Response=="function"&&t instanceof Response){if(typeof WebAssembly.instantiateStreaming=="function")try{return await WebAssembly.instantiateStreaming(t,e)}catch(s){if(t.ok&&n(t.type)&&t.headers.get("Content-Type")!=="application/wasm")console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n",s);else throw s}const r=await t.arrayBuffer();return await WebAssembly.instantiate(r,e)}else{const r=await WebAssembly.instantiate(t,e);return r instanceof WebAssembly.Instance?{instance:r,module:t}:r}function n(r){switch(r){case"basic":case"cors":case"default":return!0}return!1}}async function Al(t){if(pe!==void 0)return pe;t!==void 0&&(Object.getPrototypeOf(t)===Object.prototype?{module_or_path:t}=t:console.warn("using deprecated parameters for the initialization function; pass a single object instead")),t===void 0&&(t=new URL(""+new URL("acvm_js_bg-Cw3_o1NH.wasm",import.meta.url).href,import.meta.url));const e=qd();(typeof t=="string"||typeof Request=="function"&&t instanceof Request||typeof URL=="function"&&t instanceof URL)&&(t=fetch(t));const{instance:n,module:r}=await t6(await t,e);return e6(n)}function n6(t,e){const n=Se.abiDecode(t,e);if(n[2])throw Lr(n[1]);return Lr(n[0])}function r6(t,e){const n=Se.abiDecodeError(t,e);if(n[2])throw Lr(n[1]);return Lr(n[0])}function s6(t,e,n){const r=Se.abiEncode(t,e,Ss(n)?0:kl(n));if(r[2])throw Lr(r[1]);return Lr(r[0])}function i6(){return{__proto__:null,"./noirc_abi_wasm_bg.js":{__proto__:null,__wbg___wbindgen_is_undefined_c18285b9fc34cb7d:function(e){return e===void 0},__wbg___wbindgen_number_get_5854912275df1894:function(e,n){const r=n,s=typeof r=="number"?r:void 0;br().setFloat64(e+8,Ss(s)?0:s,!0),br().setInt32(e+0,!Ss(s),!0)},__wbg___wbindgen_string_get_3e5751597f39a112:function(e,n){const r=n,s=typeof r=="string"?r:void 0;var i=Ss(s)?0:t1(s,Se.__wbindgen_malloc,Se.__wbindgen_realloc),a=Ds;br().setInt32(e+4,a,!0),br().setInt32(e+0,i,!0)},__wbg___wbindgen_throw_39bc967c0e5a9b58:function(e,n){throw new Error(as(e,n))},__wbg_constructor_b938775810abe936:function(e){return new Error(e)},__wbg_error_a6fa202b58aa1cd3:function(e,n){let r,s;try{r=e,s=n,console.error(as(e,n))}finally{Se.__wbindgen_free(r,s,1)}},__wbg_forEach_9694464cb60ea370:function(e,n,r){try{var s={a:n,b:r},i=(a,o)=>{const c=s.a;s.a=0;try{return a6(c,s.b,a,o)}finally{s.a=c}};e.forEach(i)}finally{s.a=s.b=0}},__wbg_new_227d7c05414eb861:function(){return new Error},__wbg_new_96dbaebe19ad979d:function(){return new Map},__wbg_parse_6dfe891b5bafb5cd:function(){return e1(function(e,n){return JSON.parse(as(e,n))},arguments)},__wbg_set_cfc6de03f990decf:function(e,n,r){return e.set(n,r)},__wbg_stack_3b0d974bbf31e44f:function(e,n){const r=n.stack,s=t1(r,Se.__wbindgen_malloc,Se.__wbindgen_realloc),i=Ds;br().setInt32(e+4,i,!0),br().setInt32(e+0,s,!0)},__wbg_stringify_86f4ab954f88f382:function(){return e1(function(e){return JSON.stringify(e)},arguments)},__wbindgen_cast_0000000000000001:function(e){return e},__wbindgen_cast_0000000000000002:function(e,n){return as(e,n)},__wbindgen_init_externref_table:function(){const e=Se.__wbindgen_externrefs,n=e.grow(4);e.set(0,void 0),e.set(n+0,void 0),e.set(n+1,null),e.set(n+2,!0),e.set(n+3,!1)}}}}function a6(t,e,n,r){Se.wasm_bindgen__convert__closures_____invoke__h1e56d78f2a0bfba8(t,e,n,r)}function kl(t){const e=Se.__externref_table_alloc();return Se.__wbindgen_externrefs.set(e,t),e}let Hn=null;function br(){return(Hn===null||Hn.buffer.detached===!0||Hn.buffer.detached===void 0&&Hn.buffer!==Se.memory.buffer)&&(Hn=new DataView(Se.memory.buffer)),Hn}function as(t,e){return t=t>>>0,c6(t,e)}let b0=null;function Cs(){return(b0===null||b0.byteLength===0)&&(b0=new Uint8Array(Se.memory.buffer)),b0}function e1(t,e){try{return t.apply(this,e)}catch(n){const r=kl(n);Se.__wbindgen_exn_store(r)}}function Ss(t){return t==null}function t1(t,e,n){if(n===void 0){const o=w0.encode(t),c=e(o.length,1)>>>0;return Cs().subarray(c,c+o.length).set(o),Ds=o.length,c}let r=t.length,s=e(r,1)>>>0;const i=Cs();let a=0;for(;a<r;a++){const o=t.charCodeAt(a);if(o>127)break;i[s+a]=o}if(a!==r){a!==0&&(t=t.slice(a)),s=n(s,r,r=a+t.length*3,1)>>>0;const o=Cs().subarray(s+a,s+r),c=w0.encodeInto(t,o);a+=c.written,s=n(s,r,a,1)>>>0}return Ds=a,s}function Lr(t){const e=Se.__wbindgen_externrefs.get(t);return Se.__externref_table_dealloc(t),e}let Ps=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0});Ps.decode();const o6=2146435072;let Pi=0;function c6(t,e){return Pi+=e,Pi>=o6&&(Ps=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}),Ps.decode(),Pi=e),Ps.decode(Cs().subarray(t,t+e))}const w0=new TextEncoder;"encodeInto"in w0||(w0.encodeInto=function(t,e){const n=w0.encode(t);return e.set(n),{read:t.length,written:n.length}});let Ds=0,Se;function l6(t,e){return Se=t.exports,Hn=null,b0=null,Se.__wbindgen_start(),Se}async function f6(t,e){if(typeof Response=="function"&&t instanceof Response){if(typeof WebAssembly.instantiateStreaming=="function")try{return await WebAssembly.instantiateStreaming(t,e)}catch(s){if(t.ok&&n(t.type)&&t.headers.get("Content-Type")!=="application/wasm")console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n",s);else throw s}const r=await t.arrayBuffer();return await WebAssembly.instantiate(r,e)}else{const r=await WebAssembly.instantiate(t,e);return r instanceof WebAssembly.Instance?{instance:r,module:t}:r}function n(r){switch(r){case"basic":case"cors":case"default":return!0}return!1}}async function pa(t){if(Se!==void 0)return Se;t!==void 0&&(Object.getPrototypeOf(t)===Object.prototype?{module_or_path:t}=t:console.warn("using deprecated parameters for the initialization function; pass a single object instead")),t===void 0&&(t=new URL(""+new URL("noirc_abi_wasm_bg-DeaSQ9zk.wasm",import.meta.url).href,import.meta.url));const e=i6();(typeof t=="string"||typeof Request=="function"&&t instanceof Request||typeof URL=="function"&&t instanceof URL)&&(t=fetch(t));const{instance:n,module:r}=await f6(await t,e);return l6(n)}const u6=""+new URL("acvm_js_bg-Cw3_o1NH.wasm",import.meta.url).href,d6=""+new URL("noirc_abi_wasm_bg-DeaSQ9zk.wasm",import.meta.url).href;var vl={},ri={};ri.byteLength=p6;ri.toByteArray=m6;ri.fromByteArray=w6;var Ht=[],gt=[],h6=typeof Uint8Array<"u"?Uint8Array:Array,Bi="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";for(var pr=0,b6=Bi.length;pr<b6;++pr)Ht[pr]=Bi[pr],gt[Bi.charCodeAt(pr)]=pr;gt[45]=62;gt[95]=63;function Cl(t){var e=t.length;if(e%4>0)throw new Error("Invalid string. Length must be a multiple of 4");var n=t.indexOf("=");n===-1&&(n=e);var r=n===e?0:4-n%4;return[n,r]}function p6(t){var e=Cl(t),n=e[0],r=e[1];return(n+r)*3/4-r}function _6(t,e,n){return(e+n)*3/4-n}function m6(t){var e,n=Cl(t),r=n[0],s=n[1],i=new h6(_6(t,r,s)),a=0,o=s>0?r-4:r,c;for(c=0;c<o;c+=4)e=gt[t.charCodeAt(c)]<<18|gt[t.charCodeAt(c+1)]<<12|gt[t.charCodeAt(c+2)]<<6|gt[t.charCodeAt(c+3)],i[a++]=e>>16&255,i[a++]=e>>8&255,i[a++]=e&255;return s===2&&(e=gt[t.charCodeAt(c)]<<2|gt[t.charCodeAt(c+1)]>>4,i[a++]=e&255),s===1&&(e=gt[t.charCodeAt(c)]<<10|gt[t.charCodeAt(c+1)]<<4|gt[t.charCodeAt(c+2)]>>2,i[a++]=e>>8&255,i[a++]=e&255),i}function g6(t){return Ht[t>>18&63]+Ht[t>>12&63]+Ht[t>>6&63]+Ht[t&63]}function y6(t,e,n){for(var r,s=[],i=e;i<n;i+=3)r=(t[i]<<16&16711680)+(t[i+1]<<8&65280)+(t[i+2]&255),s.push(g6(r));return s.join("")}function w6(t){for(var e,n=t.length,r=n%3,s=[],i=16383,a=0,o=n-r;a<o;a+=i)s.push(y6(t,a,a+i>o?o:a+i));return r===1?(e=t[n-1],s.push(Ht[e>>2]+Ht[e<<4&63]+"==")):r===2&&(e=(t[n-2]<<8)+t[n-1],s.push(Ht[e>>10]+Ht[e>>4&63]+Ht[e<<2&63]+"=")),s.join("")}var so={};/*! ieee754. BSD-3-Clause License. Feross Aboukhadijeh <https://feross.org/opensource> */so.read=function(t,e,n,r,s){var i,a,o=s*8-r-1,c=(1<<o)-1,l=c>>1,f=-7,h=n?s-1:0,p=n?-1:1,_=t[e+h];for(h+=p,i=_&(1<<-f)-1,_>>=-f,f+=o;f>0;i=i*256+t[e+h],h+=p,f-=8);for(a=i&(1<<-f)-1,i>>=-f,f+=r;f>0;a=a*256+t[e+h],h+=p,f-=8);if(i===0)i=1-l;else{if(i===c)return a?NaN:(_?-1:1)*(1/0);a=a+Math.pow(2,r),i=i-l}return(_?-1:1)*a*Math.pow(2,i-r)};so.write=function(t,e,n,r,s,i){var a,o,c,l=i*8-s-1,f=(1<<l)-1,h=f>>1,p=s===23?Math.pow(2,-24)-Math.pow(2,-77):0,_=r?0:i-1,y=r?1:-1,g=e<0||e===0&&1/e<0?1:0;for(e=Math.abs(e),isNaN(e)||e===1/0?(o=isNaN(e)?1:0,a=f):(a=Math.floor(Math.log(e)/Math.LN2),e*(c=Math.pow(2,-a))<1&&(a--,c*=2),a+h>=1?e+=p/c:e+=p*Math.pow(2,1-h),e*c>=2&&(a++,c/=2),a+h>=f?(o=0,a=f):a+h>=1?(o=(e*c-1)*Math.pow(2,s),a=a+h):(o=e*Math.pow(2,h-1)*Math.pow(2,s),a=0));s>=8;t[n+_]=o&255,_+=y,o/=256,s-=8);for(a=a<<s|o,l+=s;l>0;t[n+_]=a&255,_+=y,a/=256,l-=8);t[n+_-y]|=g*128};/*!
 * The buffer module from node.js, for the browser.
 *
 * @author   Feross Aboukhadijeh <https://feross.org>
 * @license  MIT
 */(function(t){const e=ri,n=so,r=typeof Symbol=="function"&&typeof Symbol.for=="function"?Symbol.for("nodejs.util.inspect.custom"):null;t.Buffer=f,t.SlowBuffer=M,t.INSPECT_MAX_BYTES=50;const s=2147483647;t.kMaxLength=s;const{Uint8Array:i,ArrayBuffer:a,SharedArrayBuffer:o}=globalThis;f.TYPED_ARRAY_SUPPORT=c(),!f.TYPED_ARRAY_SUPPORT&&typeof console<"u"&&typeof console.error=="function"&&console.error("This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support.");function c(){try{const b=new i(1),u={foo:function(){return 42}};return Object.setPrototypeOf(u,i.prototype),Object.setPrototypeOf(b,u),b.foo()===42}catch{return!1}}Object.defineProperty(f.prototype,"parent",{enumerable:!0,get:function(){if(f.isBuffer(this))return this.buffer}}),Object.defineProperty(f.prototype,"offset",{enumerable:!0,get:function(){if(f.isBuffer(this))return this.byteOffset}});function l(b){if(b>s)throw new RangeError('The value "'+b+'" is invalid for option "size"');const u=new i(b);return Object.setPrototypeOf(u,f.prototype),u}function f(b,u,d){if(typeof b=="number"){if(typeof u=="string")throw new TypeError('The "string" argument must be of type string. Received type number');return y(b)}return h(b,u,d)}f.poolSize=8192;function h(b,u,d){if(typeof b=="string")return g(b,u);if(a.isView(b))return S(b);if(b==null)throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof b);if(Rt(b,a)||b&&Rt(b.buffer,a)||typeof o<"u"&&(Rt(b,o)||b&&Rt(b.buffer,o)))return D(b,u,d);if(typeof b=="number")throw new TypeError('The "value" argument must not be of type number. Received type number');const m=b.valueOf&&b.valueOf();if(m!=null&&m!==b)return f.from(m,u,d);const x=N(b);if(x)return x;if(typeof Symbol<"u"&&Symbol.toPrimitive!=null&&typeof b[Symbol.toPrimitive]=="function")return f.from(b[Symbol.toPrimitive]("string"),u,d);throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof b)}f.from=function(b,u,d){return h(b,u,d)},Object.setPrototypeOf(f.prototype,i.prototype),Object.setPrototypeOf(f,i);function p(b){if(typeof b!="number")throw new TypeError('"size" argument must be of type number');if(b<0)throw new RangeError('The value "'+b+'" is invalid for option "size"')}function _(b,u,d){return p(b),b<=0?l(b):u!==void 0?typeof d=="string"?l(b).fill(u,d):l(b).fill(u):l(b)}f.alloc=function(b,u,d){return _(b,u,d)};function y(b){return p(b),l(b<0?0:R(b)|0)}f.allocUnsafe=function(b){return y(b)},f.allocUnsafeSlow=function(b){return y(b)};function g(b,u){if((typeof u!="string"||u==="")&&(u="utf8"),!f.isEncoding(u))throw new TypeError("Unknown encoding: "+u);const d=G(b,u)|0;let m=l(d);const x=m.write(b,u);return x!==d&&(m=m.slice(0,x)),m}function C(b){const u=b.length<0?0:R(b.length)|0,d=l(u);for(let m=0;m<u;m+=1)d[m]=b[m]&255;return d}function S(b){if(Rt(b,i)){const u=new i(b);return D(u.buffer,u.byteOffset,u.byteLength)}return C(b)}function D(b,u,d){if(u<0||b.byteLength<u)throw new RangeError('"offset" is outside of buffer bounds');if(b.byteLength<u+(d||0))throw new RangeError('"length" is outside of buffer bounds');let m;return u===void 0&&d===void 0?m=new i(b):d===void 0?m=new i(b,u):m=new i(b,u,d),Object.setPrototypeOf(m,f.prototype),m}function N(b){if(f.isBuffer(b)){const u=R(b.length)|0,d=l(u);return d.length===0||b.copy(d,0,0,u),d}if(b.length!==void 0)return typeof b.length!="number"||vi(b.length)?l(0):C(b);if(b.type==="Buffer"&&Array.isArray(b.data))return C(b.data)}function R(b){if(b>=s)throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x"+s.toString(16)+" bytes");return b|0}function M(b){return+b!=b&&(b=0),f.alloc(+b)}f.isBuffer=function(u){return u!=null&&u._isBuffer===!0&&u!==f.prototype},f.compare=function(u,d){if(Rt(u,i)&&(u=f.from(u,u.offset,u.byteLength)),Rt(d,i)&&(d=f.from(d,d.offset,d.byteLength)),!f.isBuffer(u)||!f.isBuffer(d))throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');if(u===d)return 0;let m=u.length,x=d.length;for(let F=0,H=Math.min(m,x);F<H;++F)if(u[F]!==d[F]){m=u[F],x=d[F];break}return m<x?-1:x<m?1:0},f.isEncoding=function(u){switch(String(u).toLowerCase()){case"hex":case"utf8":case"utf-8":case"ascii":case"latin1":case"binary":case"base64":case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return!0;default:return!1}},f.concat=function(u,d){if(!Array.isArray(u))throw new TypeError('"list" argument must be an Array of Buffers');if(u.length===0)return f.alloc(0);let m;if(d===void 0)for(d=0,m=0;m<u.length;++m)d+=u[m].length;const x=f.allocUnsafe(d);let F=0;for(m=0;m<u.length;++m){let H=u[m];if(Rt(H,i))F+H.length>x.length?(f.isBuffer(H)||(H=f.from(H)),H.copy(x,F)):i.prototype.set.call(x,H,F);else if(f.isBuffer(H))H.copy(x,F);else throw new TypeError('"list" argument must be an Array of Buffers');F+=H.length}return x};function G(b,u){if(f.isBuffer(b))return b.length;if(a.isView(b)||Rt(b,a))return b.byteLength;if(typeof b!="string")throw new TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type '+typeof b);const d=b.length,m=arguments.length>2&&arguments[2]===!0;if(!m&&d===0)return 0;let x=!1;for(;;)switch(u){case"ascii":case"latin1":case"binary":return d;case"utf8":case"utf-8":return ki(b).length;case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return d*2;case"hex":return d>>>1;case"base64":return Yo(b).length;default:if(x)return m?-1:ki(b).length;u=(""+u).toLowerCase(),x=!0}}f.byteLength=G;function U(b,u,d){let m=!1;if((u===void 0||u<0)&&(u=0),u>this.length||((d===void 0||d>this.length)&&(d=this.length),d<=0)||(d>>>=0,u>>>=0,d<=u))return"";for(b||(b="utf8");;)switch(b){case"hex":return ne(this,u,d);case"utf8":case"utf-8":return T(this,u,d);case"ascii":return Z(this,u,d);case"latin1":case"binary":return te(this,u,d);case"base64":return B(this,u,d);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return He(this,u,d);default:if(m)throw new TypeError("Unknown encoding: "+b);b=(b+"").toLowerCase(),m=!0}}f.prototype._isBuffer=!0;function L(b,u,d){const m=b[u];b[u]=b[d],b[d]=m}f.prototype.swap16=function(){const u=this.length;if(u%2!==0)throw new RangeError("Buffer size must be a multiple of 16-bits");for(let d=0;d<u;d+=2)L(this,d,d+1);return this},f.prototype.swap32=function(){const u=this.length;if(u%4!==0)throw new RangeError("Buffer size must be a multiple of 32-bits");for(let d=0;d<u;d+=4)L(this,d,d+3),L(this,d+1,d+2);return this},f.prototype.swap64=function(){const u=this.length;if(u%8!==0)throw new RangeError("Buffer size must be a multiple of 64-bits");for(let d=0;d<u;d+=8)L(this,d,d+7),L(this,d+1,d+6),L(this,d+2,d+5),L(this,d+3,d+4);return this},f.prototype.toString=function(){const u=this.length;return u===0?"":arguments.length===0?T(this,0,u):U.apply(this,arguments)},f.prototype.toLocaleString=f.prototype.toString,f.prototype.equals=function(u){if(!f.isBuffer(u))throw new TypeError("Argument must be a Buffer");return this===u?!0:f.compare(this,u)===0},f.prototype.inspect=function(){let u="";const d=t.INSPECT_MAX_BYTES;return u=this.toString("hex",0,d).replace(/(.{2})/g,"$1 ").trim(),this.length>d&&(u+=" ... "),"<Buffer "+u+">"},r&&(f.prototype[r]=f.prototype.inspect),f.prototype.compare=function(u,d,m,x,F){if(Rt(u,i)&&(u=f.from(u,u.offset,u.byteLength)),!f.isBuffer(u))throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type '+typeof u);if(d===void 0&&(d=0),m===void 0&&(m=u?u.length:0),x===void 0&&(x=0),F===void 0&&(F=this.length),d<0||m>u.length||x<0||F>this.length)throw new RangeError("out of range index");if(x>=F&&d>=m)return 0;if(x>=F)return-1;if(d>=m)return 1;if(d>>>=0,m>>>=0,x>>>=0,F>>>=0,this===u)return 0;let H=F-x,ie=m-d;const Be=Math.min(H,ie),ke=this.slice(x,F),Re=u.slice(d,m);for(let ge=0;ge<Be;++ge)if(ke[ge]!==Re[ge]){H=ke[ge],ie=Re[ge];break}return H<ie?-1:ie<H?1:0};function q(b,u,d,m,x){if(b.length===0)return-1;if(typeof d=="string"?(m=d,d=0):d>2147483647?d=2147483647:d<-2147483648&&(d=-2147483648),d=+d,vi(d)&&(d=x?0:b.length-1),d<0&&(d=b.length+d),d>=b.length){if(x)return-1;d=b.length-1}else if(d<0)if(x)d=0;else return-1;if(typeof u=="string"&&(u=f.from(u,m)),f.isBuffer(u))return u.length===0?-1:V(b,u,d,m,x);if(typeof u=="number")return u=u&255,typeof i.prototype.indexOf=="function"?x?i.prototype.indexOf.call(b,u,d):i.prototype.lastIndexOf.call(b,u,d):V(b,[u],d,m,x);throw new TypeError("val must be string, number or Buffer")}function V(b,u,d,m,x){let F=1,H=b.length,ie=u.length;if(m!==void 0&&(m=String(m).toLowerCase(),m==="ucs2"||m==="ucs-2"||m==="utf16le"||m==="utf-16le")){if(b.length<2||u.length<2)return-1;F=2,H/=2,ie/=2,d/=2}function Be(Re,ge){return F===1?Re[ge]:Re.readUInt16BE(ge*F)}let ke;if(x){let Re=-1;for(ke=d;ke<H;ke++)if(Be(b,ke)===Be(u,Re===-1?0:ke-Re)){if(Re===-1&&(Re=ke),ke-Re+1===ie)return Re*F}else Re!==-1&&(ke-=ke-Re),Re=-1}else for(d+ie>H&&(d=H-ie),ke=d;ke>=0;ke--){let Re=!0;for(let ge=0;ge<ie;ge++)if(Be(b,ke+ge)!==Be(u,ge)){Re=!1;break}if(Re)return ke}return-1}f.prototype.includes=function(u,d,m){return this.indexOf(u,d,m)!==-1},f.prototype.indexOf=function(u,d,m){return q(this,u,d,m,!0)},f.prototype.lastIndexOf=function(u,d,m){return q(this,u,d,m,!1)};function j(b,u,d,m){d=Number(d)||0;const x=b.length-d;m?(m=Number(m),m>x&&(m=x)):m=x;const F=u.length;m>F/2&&(m=F/2);let H;for(H=0;H<m;++H){const ie=parseInt(u.substr(H*2,2),16);if(vi(ie))return H;b[d+H]=ie}return H}function he(b,u,d,m){return is(ki(u,b.length-d),b,d,m)}function k(b,u,d,m){return is(Ud(u),b,d,m)}function z(b,u,d,m){return is(Yo(u),b,d,m)}function v(b,u,d,m){return is(Ld(u,b.length-d),b,d,m)}f.prototype.write=function(u,d,m,x){if(d===void 0)x="utf8",m=this.length,d=0;else if(m===void 0&&typeof d=="string")x=d,m=this.length,d=0;else if(isFinite(d))d=d>>>0,isFinite(m)?(m=m>>>0,x===void 0&&(x="utf8")):(x=m,m=void 0);else throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");const F=this.length-d;if((m===void 0||m>F)&&(m=F),u.length>0&&(m<0||d<0)||d>this.length)throw new RangeError("Attempt to write outside buffer bounds");x||(x="utf8");let H=!1;for(;;)switch(x){case"hex":return j(this,u,d,m);case"utf8":case"utf-8":return he(this,u,d,m);case"ascii":case"latin1":case"binary":return k(this,u,d,m);case"base64":return z(this,u,d,m);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return v(this,u,d,m);default:if(H)throw new TypeError("Unknown encoding: "+x);x=(""+x).toLowerCase(),H=!0}},f.prototype.toJSON=function(){return{type:"Buffer",data:Array.prototype.slice.call(this._arr||this,0)}};function B(b,u,d){return u===0&&d===b.length?e.fromByteArray(b):e.fromByteArray(b.slice(u,d))}function T(b,u,d){d=Math.min(b.length,d);const m=[];let x=u;for(;x<d;){const F=b[x];let H=null,ie=F>239?4:F>223?3:F>191?2:1;if(x+ie<=d){let Be,ke,Re,ge;switch(ie){case 1:F<128&&(H=F);break;case 2:Be=b[x+1],(Be&192)===128&&(ge=(F&31)<<6|Be&63,ge>127&&(H=ge));break;case 3:Be=b[x+1],ke=b[x+2],(Be&192)===128&&(ke&192)===128&&(ge=(F&15)<<12|(Be&63)<<6|ke&63,ge>2047&&(ge<55296||ge>57343)&&(H=ge));break;case 4:Be=b[x+1],ke=b[x+2],Re=b[x+3],(Be&192)===128&&(ke&192)===128&&(Re&192)===128&&(ge=(F&15)<<18|(Be&63)<<12|(ke&63)<<6|Re&63,ge>65535&&ge<1114112&&(H=ge))}}H===null?(H=65533,ie=1):H>65535&&(H-=65536,m.push(H>>>10&1023|55296),H=56320|H&1023),m.push(H),x+=ie}return K(m)}const Q=4096;function K(b){const u=b.length;if(u<=Q)return String.fromCharCode.apply(String,b);let d="",m=0;for(;m<u;)d+=String.fromCharCode.apply(String,b.slice(m,m+=Q));return d}function Z(b,u,d){let m="";d=Math.min(b.length,d);for(let x=u;x<d;++x)m+=String.fromCharCode(b[x]&127);return m}function te(b,u,d){let m="";d=Math.min(b.length,d);for(let x=u;x<d;++x)m+=String.fromCharCode(b[x]);return m}function ne(b,u,d){const m=b.length;(!u||u<0)&&(u=0),(!d||d<0||d>m)&&(d=m);let x="";for(let F=u;F<d;++F)x+=Md[b[F]];return x}function He(b,u,d){const m=b.slice(u,d);let x="";for(let F=0;F<m.length-1;F+=2)x+=String.fromCharCode(m[F]+m[F+1]*256);return x}f.prototype.slice=function(u,d){const m=this.length;u=~~u,d=d===void 0?m:~~d,u<0?(u+=m,u<0&&(u=0)):u>m&&(u=m),d<0?(d+=m,d<0&&(d=0)):d>m&&(d=m),d<u&&(d=u);const x=this.subarray(u,d);return Object.setPrototypeOf(x,f.prototype),x};function ae(b,u,d){if(b%1!==0||b<0)throw new RangeError("offset is not uint");if(b+u>d)throw new RangeError("Trying to access beyond buffer length")}f.prototype.readUintLE=f.prototype.readUIntLE=function(u,d,m){u=u>>>0,d=d>>>0,m||ae(u,d,this.length);let x=this[u],F=1,H=0;for(;++H<d&&(F*=256);)x+=this[u+H]*F;return x},f.prototype.readUintBE=f.prototype.readUIntBE=function(u,d,m){u=u>>>0,d=d>>>0,m||ae(u,d,this.length);let x=this[u+--d],F=1;for(;d>0&&(F*=256);)x+=this[u+--d]*F;return x},f.prototype.readUint8=f.prototype.readUInt8=function(u,d){return u=u>>>0,d||ae(u,1,this.length),this[u]},f.prototype.readUint16LE=f.prototype.readUInt16LE=function(u,d){return u=u>>>0,d||ae(u,2,this.length),this[u]|this[u+1]<<8},f.prototype.readUint16BE=f.prototype.readUInt16BE=function(u,d){return u=u>>>0,d||ae(u,2,this.length),this[u]<<8|this[u+1]},f.prototype.readUint32LE=f.prototype.readUInt32LE=function(u,d){return u=u>>>0,d||ae(u,4,this.length),(this[u]|this[u+1]<<8|this[u+2]<<16)+this[u+3]*16777216},f.prototype.readUint32BE=f.prototype.readUInt32BE=function(u,d){return u=u>>>0,d||ae(u,4,this.length),this[u]*16777216+(this[u+1]<<16|this[u+2]<<8|this[u+3])},f.prototype.readBigUInt64LE=hn(function(u){u=u>>>0,Zt(u,"offset");const d=this[u],m=this[u+7];(d===void 0||m===void 0)&&r0(u,this.length-8);const x=d+this[++u]*2**8+this[++u]*2**16+this[++u]*2**24,F=this[++u]+this[++u]*2**8+this[++u]*2**16+m*2**24;return BigInt(x)+(BigInt(F)<<BigInt(32))}),f.prototype.readBigUInt64BE=hn(function(u){u=u>>>0,Zt(u,"offset");const d=this[u],m=this[u+7];(d===void 0||m===void 0)&&r0(u,this.length-8);const x=d*2**24+this[++u]*2**16+this[++u]*2**8+this[++u],F=this[++u]*2**24+this[++u]*2**16+this[++u]*2**8+m;return(BigInt(x)<<BigInt(32))+BigInt(F)}),f.prototype.readIntLE=function(u,d,m){u=u>>>0,d=d>>>0,m||ae(u,d,this.length);let x=this[u],F=1,H=0;for(;++H<d&&(F*=256);)x+=this[u+H]*F;return F*=128,x>=F&&(x-=Math.pow(2,8*d)),x},f.prototype.readIntBE=function(u,d,m){u=u>>>0,d=d>>>0,m||ae(u,d,this.length);let x=d,F=1,H=this[u+--x];for(;x>0&&(F*=256);)H+=this[u+--x]*F;return F*=128,H>=F&&(H-=Math.pow(2,8*d)),H},f.prototype.readInt8=function(u,d){return u=u>>>0,d||ae(u,1,this.length),this[u]&128?(255-this[u]+1)*-1:this[u]},f.prototype.readInt16LE=function(u,d){u=u>>>0,d||ae(u,2,this.length);const m=this[u]|this[u+1]<<8;return m&32768?m|4294901760:m},f.prototype.readInt16BE=function(u,d){u=u>>>0,d||ae(u,2,this.length);const m=this[u+1]|this[u]<<8;return m&32768?m|4294901760:m},f.prototype.readInt32LE=function(u,d){return u=u>>>0,d||ae(u,4,this.length),this[u]|this[u+1]<<8|this[u+2]<<16|this[u+3]<<24},f.prototype.readInt32BE=function(u,d){return u=u>>>0,d||ae(u,4,this.length),this[u]<<24|this[u+1]<<16|this[u+2]<<8|this[u+3]},f.prototype.readBigInt64LE=hn(function(u){u=u>>>0,Zt(u,"offset");const d=this[u],m=this[u+7];(d===void 0||m===void 0)&&r0(u,this.length-8);const x=this[u+4]+this[u+5]*2**8+this[u+6]*2**16+(m<<24);return(BigInt(x)<<BigInt(32))+BigInt(d+this[++u]*2**8+this[++u]*2**16+this[++u]*2**24)}),f.prototype.readBigInt64BE=hn(function(u){u=u>>>0,Zt(u,"offset");const d=this[u],m=this[u+7];(d===void 0||m===void 0)&&r0(u,this.length-8);const x=(d<<24)+this[++u]*2**16+this[++u]*2**8+this[++u];return(BigInt(x)<<BigInt(32))+BigInt(this[++u]*2**24+this[++u]*2**16+this[++u]*2**8+m)}),f.prototype.readFloatLE=function(u,d){return u=u>>>0,d||ae(u,4,this.length),n.read(this,u,!0,23,4)},f.prototype.readFloatBE=function(u,d){return u=u>>>0,d||ae(u,4,this.length),n.read(this,u,!1,23,4)},f.prototype.readDoubleLE=function(u,d){return u=u>>>0,d||ae(u,8,this.length),n.read(this,u,!0,52,8)},f.prototype.readDoubleBE=function(u,d){return u=u>>>0,d||ae(u,8,this.length),n.read(this,u,!1,52,8)};function me(b,u,d,m,x,F){if(!f.isBuffer(b))throw new TypeError('"buffer" argument must be a Buffer instance');if(u>x||u<F)throw new RangeError('"value" argument is out of bounds');if(d+m>b.length)throw new RangeError("Index out of range")}f.prototype.writeUintLE=f.prototype.writeUIntLE=function(u,d,m,x){if(u=+u,d=d>>>0,m=m>>>0,!x){const ie=Math.pow(2,8*m)-1;me(this,u,d,m,ie,0)}let F=1,H=0;for(this[d]=u&255;++H<m&&(F*=256);)this[d+H]=u/F&255;return d+m},f.prototype.writeUintBE=f.prototype.writeUIntBE=function(u,d,m,x){if(u=+u,d=d>>>0,m=m>>>0,!x){const ie=Math.pow(2,8*m)-1;me(this,u,d,m,ie,0)}let F=m-1,H=1;for(this[d+F]=u&255;--F>=0&&(H*=256);)this[d+F]=u/H&255;return d+m},f.prototype.writeUint8=f.prototype.writeUInt8=function(u,d,m){return u=+u,d=d>>>0,m||me(this,u,d,1,255,0),this[d]=u&255,d+1},f.prototype.writeUint16LE=f.prototype.writeUInt16LE=function(u,d,m){return u=+u,d=d>>>0,m||me(this,u,d,2,65535,0),this[d]=u&255,this[d+1]=u>>>8,d+2},f.prototype.writeUint16BE=f.prototype.writeUInt16BE=function(u,d,m){return u=+u,d=d>>>0,m||me(this,u,d,2,65535,0),this[d]=u>>>8,this[d+1]=u&255,d+2},f.prototype.writeUint32LE=f.prototype.writeUInt32LE=function(u,d,m){return u=+u,d=d>>>0,m||me(this,u,d,4,4294967295,0),this[d+3]=u>>>24,this[d+2]=u>>>16,this[d+1]=u>>>8,this[d]=u&255,d+4},f.prototype.writeUint32BE=f.prototype.writeUInt32BE=function(u,d,m){return u=+u,d=d>>>0,m||me(this,u,d,4,4294967295,0),this[d]=u>>>24,this[d+1]=u>>>16,this[d+2]=u>>>8,this[d+3]=u&255,d+4};function dn(b,u,d,m,x){n0(u,m,x,b,d,7);let F=Number(u&BigInt(4294967295));b[d++]=F,F=F>>8,b[d++]=F,F=F>>8,b[d++]=F,F=F>>8,b[d++]=F;let H=Number(u>>BigInt(32)&BigInt(4294967295));return b[d++]=H,H=H>>8,b[d++]=H,H=H>>8,b[d++]=H,H=H>>8,b[d++]=H,d}function kt(b,u,d,m,x){n0(u,m,x,b,d,7);let F=Number(u&BigInt(4294967295));b[d+7]=F,F=F>>8,b[d+6]=F,F=F>>8,b[d+5]=F,F=F>>8,b[d+4]=F;let H=Number(u>>BigInt(32)&BigInt(4294967295));return b[d+3]=H,H=H>>8,b[d+2]=H,H=H>>8,b[d+1]=H,H=H>>8,b[d]=H,d+8}f.prototype.writeBigUInt64LE=hn(function(u,d=0){return dn(this,u,d,BigInt(0),BigInt("0xffffffffffffffff"))}),f.prototype.writeBigUInt64BE=hn(function(u,d=0){return kt(this,u,d,BigInt(0),BigInt("0xffffffffffffffff"))}),f.prototype.writeIntLE=function(u,d,m,x){if(u=+u,d=d>>>0,!x){const Be=Math.pow(2,8*m-1);me(this,u,d,m,Be-1,-Be)}let F=0,H=1,ie=0;for(this[d]=u&255;++F<m&&(H*=256);)u<0&&ie===0&&this[d+F-1]!==0&&(ie=1),this[d+F]=(u/H>>0)-ie&255;return d+m},f.prototype.writeIntBE=function(u,d,m,x){if(u=+u,d=d>>>0,!x){const Be=Math.pow(2,8*m-1);me(this,u,d,m,Be-1,-Be)}let F=m-1,H=1,ie=0;for(this[d+F]=u&255;--F>=0&&(H*=256);)u<0&&ie===0&&this[d+F+1]!==0&&(ie=1),this[d+F]=(u/H>>0)-ie&255;return d+m},f.prototype.writeInt8=function(u,d,m){return u=+u,d=d>>>0,m||me(this,u,d,1,127,-128),u<0&&(u=255+u+1),this[d]=u&255,d+1},f.prototype.writeInt16LE=function(u,d,m){return u=+u,d=d>>>0,m||me(this,u,d,2,32767,-32768),this[d]=u&255,this[d+1]=u>>>8,d+2},f.prototype.writeInt16BE=function(u,d,m){return u=+u,d=d>>>0,m||me(this,u,d,2,32767,-32768),this[d]=u>>>8,this[d+1]=u&255,d+2},f.prototype.writeInt32LE=function(u,d,m){return u=+u,d=d>>>0,m||me(this,u,d,4,2147483647,-2147483648),this[d]=u&255,this[d+1]=u>>>8,this[d+2]=u>>>16,this[d+3]=u>>>24,d+4},f.prototype.writeInt32BE=function(u,d,m){return u=+u,d=d>>>0,m||me(this,u,d,4,2147483647,-2147483648),u<0&&(u=4294967295+u+1),this[d]=u>>>24,this[d+1]=u>>>16,this[d+2]=u>>>8,this[d+3]=u&255,d+4},f.prototype.writeBigInt64LE=hn(function(u,d=0){return dn(this,u,d,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))}),f.prototype.writeBigInt64BE=hn(function(u,d=0){return kt(this,u,d,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))});function dr(b,u,d,m,x,F){if(d+m>b.length)throw new RangeError("Index out of range");if(d<0)throw new RangeError("Index out of range")}function Bt(b,u,d,m,x){return u=+u,d=d>>>0,x||dr(b,u,d,4),n.write(b,u,d,m,23,4),d+4}f.prototype.writeFloatLE=function(u,d,m){return Bt(this,u,d,!0,m)},f.prototype.writeFloatBE=function(u,d,m){return Bt(this,u,d,!1,m)};function Wt(b,u,d,m,x){return u=+u,d=d>>>0,x||dr(b,u,d,8),n.write(b,u,d,m,52,8),d+8}f.prototype.writeDoubleLE=function(u,d,m){return Wt(this,u,d,!0,m)},f.prototype.writeDoubleBE=function(u,d,m){return Wt(this,u,d,!1,m)},f.prototype.copy=function(u,d,m,x){if(!f.isBuffer(u))throw new TypeError("argument should be a Buffer");if(m||(m=0),!x&&x!==0&&(x=this.length),d>=u.length&&(d=u.length),d||(d=0),x>0&&x<m&&(x=m),x===m||u.length===0||this.length===0)return 0;if(d<0)throw new RangeError("targetStart out of bounds");if(m<0||m>=this.length)throw new RangeError("Index out of range");if(x<0)throw new RangeError("sourceEnd out of bounds");x>this.length&&(x=this.length),u.length-d<x-m&&(x=u.length-d+m);const F=x-m;return this===u&&typeof i.prototype.copyWithin=="function"?this.copyWithin(d,m,x):i.prototype.set.call(u,this.subarray(m,x),d),F},f.prototype.fill=function(u,d,m,x){if(typeof u=="string"){if(typeof d=="string"?(x=d,d=0,m=this.length):typeof m=="string"&&(x=m,m=this.length),x!==void 0&&typeof x!="string")throw new TypeError("encoding must be a string");if(typeof x=="string"&&!f.isEncoding(x))throw new TypeError("Unknown encoding: "+x);if(u.length===1){const H=u.charCodeAt(0);(x==="utf8"&&H<128||x==="latin1")&&(u=H)}}else typeof u=="number"?u=u&255:typeof u=="boolean"&&(u=Number(u));if(d<0||this.length<d||this.length<m)throw new RangeError("Out of range index");if(m<=d)return this;d=d>>>0,m=m===void 0?this.length:m>>>0,u||(u=0);let F;if(typeof u=="number")for(F=d;F<m;++F)this[F]=u;else{const H=f.isBuffer(u)?u:f.from(u,x),ie=H.length;if(ie===0)throw new TypeError('The value "'+u+'" is invalid for argument "value"');for(F=0;F<m-d;++F)this[F+d]=H[F%ie]}return this};const Qt={};function at(b,u,d){Qt[b]=class extends d{constructor(){super(),Object.defineProperty(this,"message",{value:u.apply(this,arguments),writable:!0,configurable:!0}),this.name=`${this.name} [${b}]`,this.stack,delete this.name}get code(){return b}set code(x){Object.defineProperty(this,"code",{configurable:!0,enumerable:!0,value:x,writable:!0})}toString(){return`${this.name} [${b}]: ${this.message}`}}}at("ERR_BUFFER_OUT_OF_BOUNDS",function(b){return b?`${b} is outside of buffer bounds`:"Attempt to access memory outside buffer bounds"},RangeError),at("ERR_INVALID_ARG_TYPE",function(b,u){return`The "${b}" argument must be of type number. Received type ${typeof u}`},TypeError),at("ERR_OUT_OF_RANGE",function(b,u,d){let m=`The value of "${b}" is out of range.`,x=d;return Number.isInteger(d)&&Math.abs(d)>2**32?x=jt(String(d)):typeof d=="bigint"&&(x=String(d),(d>BigInt(2)**BigInt(32)||d<-(BigInt(2)**BigInt(32)))&&(x=jt(x)),x+="n"),m+=` It must be ${u}. Received ${x}`,m},RangeError);function jt(b){let u="",d=b.length;const m=b[0]==="-"?1:0;for(;d>=m+4;d-=3)u=`_${b.slice(d-3,d)}${u}`;return`${b.slice(0,d)}${u}`}function hr(b,u,d){Zt(u,"offset"),(b[u]===void 0||b[u+d]===void 0)&&r0(u,b.length-(d+1))}function n0(b,u,d,m,x,F){if(b>d||b<u){const H=typeof u=="bigint"?"n":"";let ie;throw u===0||u===BigInt(0)?ie=`>= 0${H} and < 2${H} ** ${(F+1)*8}${H}`:ie=`>= -(2${H} ** ${(F+1)*8-1}${H}) and < 2 ** ${(F+1)*8-1}${H}`,new Qt.ERR_OUT_OF_RANGE("value",ie,b)}hr(m,x,F)}function Zt(b,u){if(typeof b!="number")throw new Qt.ERR_INVALID_ARG_TYPE(u,"number",b)}function r0(b,u,d){throw Math.floor(b)!==b?(Zt(b,d),new Qt.ERR_OUT_OF_RANGE("offset","an integer",b)):u<0?new Qt.ERR_BUFFER_OUT_OF_BOUNDS:new Qt.ERR_OUT_OF_RANGE("offset",`>= 0 and <= ${u}`,b)}const Od=/[^+/0-9A-Za-z-_]/g;function Dd(b){if(b=b.split("=")[0],b=b.trim().replace(Od,""),b.length<2)return"";for(;b.length%4!==0;)b=b+"=";return b}function ki(b,u){u=u||1/0;let d;const m=b.length;let x=null;const F=[];for(let H=0;H<m;++H){if(d=b.charCodeAt(H),d>55295&&d<57344){if(!x){if(d>56319){(u-=3)>-1&&F.push(239,191,189);continue}else if(H+1===m){(u-=3)>-1&&F.push(239,191,189);continue}x=d;continue}if(d<56320){(u-=3)>-1&&F.push(239,191,189),x=d;continue}d=(x-55296<<10|d-56320)+65536}else x&&(u-=3)>-1&&F.push(239,191,189);if(x=null,d<128){if((u-=1)<0)break;F.push(d)}else if(d<2048){if((u-=2)<0)break;F.push(d>>6|192,d&63|128)}else if(d<65536){if((u-=3)<0)break;F.push(d>>12|224,d>>6&63|128,d&63|128)}else if(d<1114112){if((u-=4)<0)break;F.push(d>>18|240,d>>12&63|128,d>>6&63|128,d&63|128)}else throw new Error("Invalid code point")}return F}function Ud(b){const u=[];for(let d=0;d<b.length;++d)u.push(b.charCodeAt(d)&255);return u}function Ld(b,u){let d,m,x;const F=[];for(let H=0;H<b.length&&!((u-=2)<0);++H)d=b.charCodeAt(H),m=d>>8,x=d%256,F.push(x),F.push(m);return F}function Yo(b){return e.toByteArray(Dd(b))}function is(b,u,d,m){let x;for(x=0;x<m&&!(x+d>=u.length||x>=b.length);++x)u[x+d]=b[x];return x}function Rt(b,u){return b instanceof u||b!=null&&b.constructor!=null&&b.constructor.name!=null&&b.constructor.name===u.name}function vi(b){return b!==b}const Md=function(){const b="0123456789abcdef",u=new Array(256);for(let d=0;d<16;++d){const m=d*16;for(let x=0;x<16;++x)u[m+x]=b[d]+b[x]}return u}();function hn(b){return typeof BigInt>"u"?zd:b}function zd(){throw new Error("BigInt not supported")}})(vl);const qt=vl.Buffer;function Sl(t){if(typeof qt<"u")return qt.from(t,"base64");if(typeof atob=="function")return Uint8Array.from(atob(t),e=>e.charCodeAt(0));throw new Error("No implementation found for base64 decoding.")}/*! pako 2.2.0 https://github.com/nodeca/pako @license (MIT AND Zlib) */const x6=4,n1=0,r1=1,E6=2;function $r(t){let e=t.length;for(;--e>=0;)t[e]=0}const A6=0,Pl=1,k6=2,v6=3,C6=258,io=29,V0=256,C0=V0+1+io,Fr=30,ao=19,Bl=2*C0+1,Mn=15,Ri=16,S6=7,oo=256,Rl=16,Fl=17,Tl=18,_a=new Uint8Array([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0]),Bs=new Uint8Array([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13]),P6=new Uint8Array([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7]),Il=new Uint8Array([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),B6=512,Yt=new Array((C0+2)*2);$r(Yt);const x0=new Array(Fr*2);$r(x0);const S0=new Array(B6);$r(S0);const P0=new Array(C6-v6+1);$r(P0);const co=new Array(io);$r(co);const Us=new Array(Fr);$r(Us);function Fi(t,e,n,r,s){this.static_tree=t,this.extra_bits=e,this.extra_base=n,this.elems=r,this.max_length=s,this.has_stree=t&&t.length}let Nl,Hl,Ol;function Ti(t,e){this.dyn_tree=t,this.max_code=0,this.stat_desc=e}const Dl=t=>t<256?S0[t]:S0[256+(t>>>7)],B0=(t,e)=>{t.pending_buf[t.pending++]=e&255,t.pending_buf[t.pending++]=e>>>8&255},lt=(t,e,n)=>{t.bi_valid>Ri-n?(t.bi_buf|=e<<t.bi_valid&65535,B0(t,t.bi_buf),t.bi_buf=e>>Ri-t.bi_valid,t.bi_valid+=n-Ri):(t.bi_buf|=e<<t.bi_valid&65535,t.bi_valid+=n)},Ot=(t,e,n)=>{lt(t,n[e*2],n[e*2+1])},Ul=(t,e)=>{let n=0;do n|=t&1,t>>>=1,n<<=1;while(--e>0);return n>>>1},R6=t=>{t.bi_valid===16?(B0(t,t.bi_buf),t.bi_buf=0,t.bi_valid=0):t.bi_valid>=8&&(t.pending_buf[t.pending++]=t.bi_buf&255,t.bi_buf>>=8,t.bi_valid-=8)},F6=(t,e)=>{const n=e.dyn_tree,r=e.max_code,s=e.stat_desc.static_tree,i=e.stat_desc.has_stree,a=e.stat_desc.extra_bits,o=e.stat_desc.extra_base,c=e.stat_desc.max_length;let l,f,h,p,_,y,g=0;for(p=0;p<=Mn;p++)t.bl_count[p]=0;for(n[t.heap[t.heap_max]*2+1]=0,l=t.heap_max+1;l<Bl;l++)f=t.heap[l],p=n[n[f*2+1]*2+1]+1,p>c&&(p=c,g++),n[f*2+1]=p,!(f>r)&&(t.bl_count[p]++,_=0,f>=o&&(_=a[f-o]),y=n[f*2],t.opt_len+=y*(p+_),i&&(t.static_len+=y*(s[f*2+1]+_)));if(g!==0){do{for(p=c-1;t.bl_count[p]===0;)p--;t.bl_count[p]--,t.bl_count[p+1]+=2,t.bl_count[c]--,g-=2}while(g>0);for(p=c;p!==0;p--)for(f=t.bl_count[p];f!==0;)h=t.heap[--l],!(h>r)&&(n[h*2+1]!==p&&(t.opt_len+=(p-n[h*2+1])*n[h*2],n[h*2+1]=p),f--)}},Ll=(t,e,n)=>{const r=new Array(Mn+1);let s=0,i,a;for(i=1;i<=Mn;i++)s=s+n[i-1]<<1,r[i]=s;for(a=0;a<=e;a++){let o=t[a*2+1];o!==0&&(t[a*2]=Ul(r[o]++,o))}},T6=()=>{let t,e,n,r,s;const i=new Array(Mn+1);for(n=0,r=0;r<io-1;r++)for(co[r]=n,t=0;t<1<<_a[r];t++)P0[n++]=r;for(P0[n-1]=r,s=0,r=0;r<16;r++)for(Us[r]=s,t=0;t<1<<Bs[r];t++)S0[s++]=r;for(s>>=7;r<Fr;r++)for(Us[r]=s<<7,t=0;t<1<<Bs[r]-7;t++)S0[256+s++]=r;for(e=0;e<=Mn;e++)i[e]=0;for(t=0;t<=143;)Yt[t*2+1]=8,t++,i[8]++;for(;t<=255;)Yt[t*2+1]=9,t++,i[9]++;for(;t<=279;)Yt[t*2+1]=7,t++,i[7]++;for(;t<=287;)Yt[t*2+1]=8,t++,i[8]++;for(Ll(Yt,C0+1,i),t=0;t<Fr;t++)x0[t*2+1]=5,x0[t*2]=Ul(t,5);Nl=new Fi(Yt,_a,V0+1,C0,Mn),Hl=new Fi(x0,Bs,0,Fr,Mn),Ol=new Fi(new Array(0),P6,0,ao,S6)},Ml=t=>{let e;for(e=0;e<C0;e++)t.dyn_ltree[e*2]=0;for(e=0;e<Fr;e++)t.dyn_dtree[e*2]=0;for(e=0;e<ao;e++)t.bl_tree[e*2]=0;t.dyn_ltree[oo*2]=1,t.opt_len=t.static_len=0,t.sym_next=t.matches=0},zl=t=>{t.bi_valid>8?B0(t,t.bi_buf):t.bi_valid>0&&(t.pending_buf[t.pending++]=t.bi_buf),t.bi_buf=0,t.bi_valid=0},s1=(t,e,n,r)=>{const s=e*2,i=n*2;return t[s]<t[i]||t[s]===t[i]&&r[e]<=r[n]},Ii=(t,e,n)=>{const r=t.heap[n];let s=n<<1;for(;s<=t.heap_len&&(s<t.heap_len&&s1(e,t.heap[s+1],t.heap[s],t.depth)&&s++,!s1(e,r,t.heap[s],t.depth));)t.heap[n]=t.heap[s],n=s,s<<=1;t.heap[n]=r},i1=(t,e,n)=>{let r,s,i=0,a,o;if(t.sym_next!==0)do r=t.pending_buf[t.sym_buf+i++]&255,r+=(t.pending_buf[t.sym_buf+i++]&255)<<8,s=t.pending_buf[t.sym_buf+i++],r===0?Ot(t,s,e):(a=P0[s],Ot(t,a+V0+1,e),o=_a[a],o!==0&&(s-=co[a],lt(t,s,o)),r--,a=Dl(r),Ot(t,a,n),o=Bs[a],o!==0&&(r-=Us[a],lt(t,r,o)));while(i<t.sym_next);Ot(t,oo,e)},ma=(t,e)=>{const n=e.dyn_tree,r=e.stat_desc.static_tree,s=e.stat_desc.has_stree,i=e.stat_desc.elems;let a,o,c=-1,l;for(t.heap_len=0,t.heap_max=Bl,a=0;a<i;a++)n[a*2]!==0?(t.heap[++t.heap_len]=c=a,t.depth[a]=0):n[a*2+1]=0;for(;t.heap_len<2;)l=t.heap[++t.heap_len]=c<2?++c:0,n[l*2]=1,t.depth[l]=0,t.opt_len--,s&&(t.static_len-=r[l*2+1]);for(e.max_code=c,a=t.heap_len>>1;a>=1;a--)Ii(t,n,a);l=i;do a=t.heap[1],t.heap[1]=t.heap[t.heap_len--],Ii(t,n,1),o=t.heap[1],t.heap[--t.heap_max]=a,t.heap[--t.heap_max]=o,n[l*2]=n[a*2]+n[o*2],t.depth[l]=(t.depth[a]>=t.depth[o]?t.depth[a]:t.depth[o])+1,n[a*2+1]=n[o*2+1]=l,t.heap[1]=l++,Ii(t,n,1);while(t.heap_len>=2);t.heap[--t.heap_max]=t.heap[1],F6(t,e),Ll(n,c,t.bl_count)},a1=(t,e,n)=>{let r,s=-1,i,a=e[0*2+1],o=0,c=7,l=4;for(a===0&&(c=138,l=3),e[(n+1)*2+1]=65535,r=0;r<=n;r++)i=a,a=e[(r+1)*2+1],!(++o<c&&i===a)&&(o<l?t.bl_tree[i*2]+=o:i!==0?(i!==s&&t.bl_tree[i*2]++,t.bl_tree[Rl*2]++):o<=10?t.bl_tree[Fl*2]++:t.bl_tree[Tl*2]++,o=0,s=i,a===0?(c=138,l=3):i===a?(c=6,l=3):(c=7,l=4))},o1=(t,e,n)=>{let r,s=-1,i,a=e[0*2+1],o=0,c=7,l=4;for(a===0&&(c=138,l=3),r=0;r<=n;r++)if(i=a,a=e[(r+1)*2+1],!(++o<c&&i===a)){if(o<l)do Ot(t,i,t.bl_tree);while(--o!==0);else i!==0?(i!==s&&(Ot(t,i,t.bl_tree),o--),Ot(t,Rl,t.bl_tree),lt(t,o-3,2)):o<=10?(Ot(t,Fl,t.bl_tree),lt(t,o-3,3)):(Ot(t,Tl,t.bl_tree),lt(t,o-11,7));o=0,s=i,a===0?(c=138,l=3):i===a?(c=6,l=3):(c=7,l=4)}},I6=t=>{let e;for(a1(t,t.dyn_ltree,t.l_desc.max_code),a1(t,t.dyn_dtree,t.d_desc.max_code),ma(t,t.bl_desc),e=ao-1;e>=3&&t.bl_tree[Il[e]*2+1]===0;e--);return t.opt_len+=3*(e+1)+5+5+4,e},N6=(t,e,n,r)=>{let s;for(lt(t,e-257,5),lt(t,n-1,5),lt(t,r-4,4),s=0;s<r;s++)lt(t,t.bl_tree[Il[s]*2+1],3);o1(t,t.dyn_ltree,e-1),o1(t,t.dyn_dtree,n-1)},H6=t=>{let e=4093624447,n;for(n=0;n<=31;n++,e>>>=1)if(e&1&&t.dyn_ltree[n*2]!==0)return n1;if(t.dyn_ltree[9*2]!==0||t.dyn_ltree[10*2]!==0||t.dyn_ltree[13*2]!==0)return r1;for(n=32;n<V0;n++)if(t.dyn_ltree[n*2]!==0)return r1;return n1};let c1=!1;const O6=t=>{c1||(T6(),c1=!0),t.l_desc=new Ti(t.dyn_ltree,Nl),t.d_desc=new Ti(t.dyn_dtree,Hl),t.bl_desc=new Ti(t.bl_tree,Ol),t.bi_buf=0,t.bi_valid=0,Ml(t)},Gl=(t,e,n,r)=>{lt(t,(A6<<1)+(r?1:0),3),zl(t),B0(t,n),B0(t,~n),n&&t.pending_buf.set(t.window.subarray(e,e+n),t.pending),t.pending+=n},D6=t=>{lt(t,Pl<<1,3),Ot(t,oo,Yt),R6(t)},U6=(t,e,n,r)=>{let s,i,a=0;t.level>0?(t.strm.data_type===E6&&(t.strm.data_type=H6(t)),ma(t,t.l_desc),ma(t,t.d_desc),a=I6(t),s=t.opt_len+3+7>>>3,i=t.static_len+3+7>>>3,i<=s&&(s=i)):s=i=n+5,n+4<=s&&e!==-1?Gl(t,e,n,r):t.strategy===x6||i===s?(lt(t,(Pl<<1)+(r?1:0),3),i1(t,Yt,x0)):(lt(t,(k6<<1)+(r?1:0),3),N6(t,t.l_desc.max_code+1,t.d_desc.max_code+1,a+1),i1(t,t.dyn_ltree,t.dyn_dtree)),Ml(t),r&&zl(t)},L6=(t,e,n)=>(t.pending_buf[t.sym_buf+t.sym_next++]=e,t.pending_buf[t.sym_buf+t.sym_next++]=e>>8,t.pending_buf[t.sym_buf+t.sym_next++]=n,e===0?t.dyn_ltree[n*2]++:(t.matches++,e--,t.dyn_ltree[(P0[n]+V0+1)*2]++,t.dyn_dtree[Dl(e)*2]++),t.sym_next===t.sym_end);var M6=O6,z6=Gl,G6=U6,V6=L6,q6=D6,K6={_tr_init:M6,_tr_stored_block:z6,_tr_flush_block:G6,_tr_tally:V6,_tr_align:q6};const W6=(t,e,n,r)=>{let s=t&65535|0,i=t>>>16&65535|0,a=0;for(;n!==0;){a=n>2e3?2e3:n,n-=a;do s=s+e[r++]|0,i=i+s|0;while(--a);s%=65521,i%=65521}return s|i<<16|0};var R0=W6;const Q6=()=>{let t,e=[];for(var n=0;n<256;n++){t=n;for(var r=0;r<8;r++)t=t&1?3988292384^t>>>1:t>>>1;e[n]=t}return e},j6=new Uint32Array(Q6()),Z6=(t,e,n,r)=>{const s=j6,i=r+n;t^=-1;for(let a=r;a<i;a++)t=t>>>8^s[(t^e[a])&255];return t^-1};var qe=Z6,Xn={2:"need dictionary",1:"stream end",0:"","-1":"file error","-2":"stream error","-3":"data error","-4":"insufficient memory","-5":"buffer error","-6":"incompatible version"},q0={Z_NO_FLUSH:0,Z_PARTIAL_FLUSH:1,Z_SYNC_FLUSH:2,Z_FULL_FLUSH:3,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_ERRNO:-1,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_MEM_ERROR:-4,Z_BUF_ERROR:-5,Z_NO_COMPRESSION:0,Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRESSION:-1,Z_FILTERED:1,Z_HUFFMAN_ONLY:2,Z_RLE:3,Z_FIXED:4,Z_DEFAULT_STRATEGY:0,Z_BINARY:0,Z_TEXT:1,Z_UNKNOWN:2,Z_DEFLATED:8};const{_tr_init:J6,_tr_stored_block:ga,_tr_flush_block:$6,_tr_tally:Cn,_tr_align:Y6}=K6,{Z_NO_FLUSH:Sn,Z_PARTIAL_FLUSH:X6,Z_FULL_FLUSH:e5,Z_FINISH:xt,Z_BLOCK:l1,Z_OK:je,Z_STREAM_END:f1,Z_STREAM_ERROR:zt,Z_DATA_ERROR:t5,Z_BUF_ERROR:Ni,Z_DEFAULT_COMPRESSION:n5,Z_FILTERED:r5,Z_HUFFMAN_ONLY:os,Z_RLE:s5,Z_FIXED:i5,Z_DEFAULT_STRATEGY:a5,Z_UNKNOWN:o5,Z_DEFLATED:si}=q0,c5=9,l5=15,f5=8,u5=29,d5=256,ya=d5+1+u5,h5=30,b5=19,p5=2*ya+1,_5=15,de=3,kn=258,Gt=kn+de+1,m5=32,Mr=42,lo=57,wa=69,xa=73,Ea=91,Aa=103,zn=113,p0=666,tt=1,Yr=2,er=3,Xr=4,g5=3,Gn=(t,e)=>(t.msg=Xn[e],e),u1=t=>t*2-(t>4?9:0),En=t=>{let e=t.length;for(;--e>=0;)t[e]=0},y5=t=>{let e,n,r,s=t.w_size;e=t.hash_size,r=e;do n=t.head[--r],t.head[r]=n>=s?n-s:0;while(--e);e=s,r=e;do n=t.prev[--r],t.prev[r]=n>=s?n-s:0;while(--e)};let fo=(t,e,n)=>(e<<t.hash_shift^n)&t.hash_mask;const tr=(t,e)=>{let n;if(t.legacy_hash)n=t.ins_h=fo(t,t.ins_h,t.window[e+de-1]);else{const s=t.window,i=s[e]|s[e+1]<<8|s[e+2]<<16|s[e+3]<<24;n=t.ins_h=Math.imul(i,66521)+66521>>>16&t.hash_mask}const r=t.prev[e&t.w_mask]=t.head[n];return t.head[n]=e,r},dt=t=>{const e=t.state;let n=e.pending;n>t.avail_out&&(n=t.avail_out),n!==0&&(t.output.set(e.pending_buf.subarray(e.pending_out,e.pending_out+n),t.next_out),t.next_out+=n,e.pending_out+=n,t.total_out+=n,t.avail_out-=n,e.pending-=n,e.pending===0&&(e.pending_out=0))},pt=(t,e)=>{$6(t,t.block_start>=0?t.block_start:-1,t.strstart-t.block_start,e),t.block_start=t.strstart,dt(t.strm)},be=(t,e)=>{t.pending_buf[t.pending++]=e},a0=(t,e)=>{t.pending_buf[t.pending++]=e>>>8&255,t.pending_buf[t.pending++]=e&255},ka=(t,e,n,r)=>{let s=t.avail_in;return s>r&&(s=r),s===0?0:(t.avail_in-=s,e.set(t.input.subarray(t.next_in,t.next_in+s),n),t.state.wrap===1?t.adler=R0(t.adler,e,s,n):t.state.wrap===2&&(t.adler=qe(t.adler,e,s,n)),t.next_in+=s,t.total_in+=s,s)},Vl=(t,e)=>{let n=t.max_chain_length,r=t.strstart,s,i,a=t.prev_length,o=t.nice_match;const c=t.strstart>t.w_size-Gt?t.strstart-(t.w_size-Gt):0,l=t.window,f=t.w_mask,h=t.prev,p=t.strstart+kn;let _=l[r+a-1],y=l[r+a];t.prev_length>=t.good_match&&(n>>=2),o>t.lookahead&&(o=t.lookahead);do if(s=e,!(l[s+a]!==y||l[s+a-1]!==_||l[s]!==l[r]||l[++s]!==l[r+1])){r+=2,s++;do;while(l[++r]===l[++s]&&l[++r]===l[++s]&&l[++r]===l[++s]&&l[++r]===l[++s]&&l[++r]===l[++s]&&l[++r]===l[++s]&&l[++r]===l[++s]&&l[++r]===l[++s]&&r<p);if(i=kn-(p-r),r=p-kn,i>a){if(t.match_start=e,a=i,i>=o)break;_=l[r+a-1],y=l[r+a]}}while((e=h[e&f])>c&&--n!==0);return a<=t.lookahead?a:t.lookahead},zr=t=>{const e=t.w_size;let n,r,s;do{if(r=t.window_size-t.lookahead-t.strstart,t.strstart>=e+(e-Gt)&&(t.window.set(t.window.subarray(e,e+e-r),0),t.match_start-=e,t.strstart-=e,t.block_start-=e,t.insert>t.strstart&&(t.insert=t.strstart),y5(t),r+=e),t.strm.avail_in===0)break;if(n=ka(t.strm,t.window,t.strstart+t.lookahead,r),t.lookahead+=n,t.legacy_hash){if(t.lookahead+t.insert>=de)for(s=t.strstart-t.insert,t.ins_h=t.window[s],t.ins_h=fo(t,t.ins_h,t.window[s+1]);t.insert&&(tr(t,s),s++,t.insert--,!(t.lookahead+t.insert<de)););}else if(t.lookahead+t.insert>de)for(s=t.strstart-t.insert;t.insert&&(tr(t,s),s++,t.insert--,!(t.lookahead+t.insert<=de)););}while(t.lookahead<Gt&&t.strm.avail_in!==0)},ql=(t,e)=>{let n=t.pending_buf_size-5>t.w_size?t.w_size:t.pending_buf_size-5,r,s,i,a=0,o=t.strm.avail_in;do{if(r=65535,i=t.bi_valid+42>>3,t.strm.avail_out<i||(i=t.strm.avail_out-i,s=t.strstart-t.block_start,r>s+t.strm.avail_in&&(r=s+t.strm.avail_in),r>i&&(r=i),r<n&&(r===0&&e!==xt||e===Sn||r!==s+t.strm.avail_in)))break;a=e===xt&&r===s+t.strm.avail_in?1:0,ga(t,0,0,a),t.pending_buf[t.pending-4]=r,t.pending_buf[t.pending-3]=r>>8,t.pending_buf[t.pending-2]=~r,t.pending_buf[t.pending-1]=~r>>8,dt(t.strm),s&&(s>r&&(s=r),t.strm.output.set(t.window.subarray(t.block_start,t.block_start+s),t.strm.next_out),t.strm.next_out+=s,t.strm.avail_out-=s,t.strm.total_out+=s,t.block_start+=s,r-=s),r&&(ka(t.strm,t.strm.output,t.strm.next_out,r),t.strm.next_out+=r,t.strm.avail_out-=r,t.strm.total_out+=r)}while(a===0);return o-=t.strm.avail_in,o&&(o>=t.w_size?(t.matches=2,t.window.set(t.strm.input.subarray(t.strm.next_in-t.w_size,t.strm.next_in),0),t.strstart=t.w_size,t.insert=t.strstart):(t.window_size-t.strstart<=o&&(t.strstart-=t.w_size,t.window.set(t.window.subarray(t.w_size,t.w_size+t.strstart),0),t.matches<2&&t.matches++,t.insert>t.strstart&&(t.insert=t.strstart)),t.window.set(t.strm.input.subarray(t.strm.next_in-o,t.strm.next_in),t.strstart),t.strstart+=o,t.insert+=o>t.w_size-t.insert?t.w_size-t.insert:o),t.block_start=t.strstart),t.high_water<t.strstart&&(t.high_water=t.strstart),a?Xr:e!==Sn&&e!==xt&&t.strm.avail_in===0&&t.strstart===t.block_start?Yr:(i=t.window_size-t.strstart,t.strm.avail_in>i&&t.block_start>=t.w_size&&(t.block_start-=t.w_size,t.strstart-=t.w_size,t.window.set(t.window.subarray(t.w_size,t.w_size+t.strstart),0),t.matches<2&&t.matches++,i+=t.w_size,t.insert>t.strstart&&(t.insert=t.strstart)),i>t.strm.avail_in&&(i=t.strm.avail_in),i&&(ka(t.strm,t.window,t.strstart,i),t.strstart+=i,t.insert+=i>t.w_size-t.insert?t.w_size-t.insert:i),t.high_water<t.strstart&&(t.high_water=t.strstart),i=t.bi_valid+42>>3,i=t.pending_buf_size-i>65535?65535:t.pending_buf_size-i,n=i>t.w_size?t.w_size:i,s=t.strstart-t.block_start,(s>=n||(s||e===xt)&&e!==Sn&&t.strm.avail_in===0&&s<=i)&&(r=s>i?i:s,a=e===xt&&t.strm.avail_in===0&&r===s?1:0,ga(t,t.block_start,r,a),t.block_start+=r,dt(t.strm)),a?er:tt)},Hi=(t,e)=>{let n,r;for(;;){if(t.lookahead<Gt){if(zr(t),t.lookahead<Gt&&e===Sn)return tt;if(t.lookahead===0)break}if(n=0,t.lookahead>=de&&(n=tr(t,t.strstart)),n!==0&&t.strstart-n<=t.w_size-Gt&&(t.match_length=Vl(t,n)),t.match_length>=de)if(r=Cn(t,t.strstart-t.match_start,t.match_length-de),t.lookahead-=t.match_length,t.match_length<=t.max_lazy_match&&t.lookahead>=de){t.match_length--;do t.strstart++,n=tr(t,t.strstart);while(--t.match_length!==0);t.strstart++}else t.strstart+=t.match_length,t.match_length=0,t.legacy_hash&&(t.ins_h=t.window[t.strstart],t.ins_h=fo(t,t.ins_h,t.window[t.strstart+1]));else r=Cn(t,0,t.window[t.strstart]),t.lookahead--,t.strstart++;if(r&&(pt(t,!1),t.strm.avail_out===0))return tt}return t.insert=t.strstart<de-1?t.strstart:de-1,e===xt?(pt(t,!0),t.strm.avail_out===0?er:Xr):t.sym_next&&(pt(t,!1),t.strm.avail_out===0)?tt:Yr},_r=(t,e)=>{let n,r,s;for(;;){if(t.lookahead<Gt){if(zr(t),t.lookahead<Gt&&e===Sn)return tt;if(t.lookahead===0)break}if(n=0,t.lookahead>=de&&(n=tr(t,t.strstart)),t.prev_length=t.match_length,t.prev_match=t.match_start,t.match_length=de-1,n!==0&&t.prev_length<t.max_lazy_match&&t.strstart-n<=t.w_size-Gt&&(t.match_length=Vl(t,n),t.match_length<=5&&(t.strategy===r5||t.match_length===de&&t.strstart-t.match_start>4096)&&(t.match_length=de-1)),t.prev_length>=de&&t.match_length<=t.prev_length){s=t.strstart+t.lookahead-de,r=Cn(t,t.strstart-1-t.prev_match,t.prev_length-de),t.lookahead-=t.prev_length-1,t.prev_length-=2;do++t.strstart<=s&&(n=tr(t,t.strstart));while(--t.prev_length!==0);if(t.match_available=0,t.match_length=de-1,t.strstart++,r&&(pt(t,!1),t.strm.avail_out===0))return tt}else if(t.match_available){if(r=Cn(t,0,t.window[t.strstart-1]),r&&pt(t,!1),t.strstart++,t.lookahead--,t.strm.avail_out===0)return tt}else t.match_available=1,t.strstart++,t.lookahead--}return t.match_available&&(r=Cn(t,0,t.window[t.strstart-1]),t.match_available=0),t.insert=t.strstart<de-1?t.strstart:de-1,e===xt?(pt(t,!0),t.strm.avail_out===0?er:Xr):t.sym_next&&(pt(t,!1),t.strm.avail_out===0)?tt:Yr},w5=(t,e)=>{let n,r,s,i;const a=t.window;for(;;){if(t.lookahead<=kn){if(zr(t),t.lookahead<=kn&&e===Sn)return tt;if(t.lookahead===0)break}if(t.match_length=0,t.lookahead>=de&&t.strstart>0&&(s=t.strstart-1,r=a[s],r===a[++s]&&r===a[++s]&&r===a[++s])){i=t.strstart+kn;do;while(r===a[++s]&&r===a[++s]&&r===a[++s]&&r===a[++s]&&r===a[++s]&&r===a[++s]&&r===a[++s]&&r===a[++s]&&s<i);t.match_length=kn-(i-s),t.match_length>t.lookahead&&(t.match_length=t.lookahead)}if(t.match_length>=de?(n=Cn(t,1,t.match_length-de),t.lookahead-=t.match_length,t.strstart+=t.match_length,t.match_length=0):(n=Cn(t,0,t.window[t.strstart]),t.lookahead--,t.strstart++),n&&(pt(t,!1),t.strm.avail_out===0))return tt}return t.insert=0,e===xt?(pt(t,!0),t.strm.avail_out===0?er:Xr):t.sym_next&&(pt(t,!1),t.strm.avail_out===0)?tt:Yr},x5=(t,e)=>{let n;for(;;){if(t.lookahead===0&&(zr(t),t.lookahead===0)){if(e===Sn)return tt;break}if(t.match_length=0,n=Cn(t,0,t.window[t.strstart]),t.lookahead--,t.strstart++,n&&(pt(t,!1),t.strm.avail_out===0))return tt}return t.insert=0,e===xt?(pt(t,!0),t.strm.avail_out===0?er:Xr):t.sym_next&&(pt(t,!1),t.strm.avail_out===0)?tt:Yr};function Ft(t,e,n,r,s){this.good_length=t,this.max_lazy=e,this.nice_length=n,this.max_chain=r,this.func=s}const _0=[new Ft(0,0,0,0,ql),new Ft(4,4,8,4,Hi),new Ft(4,5,16,8,Hi),new Ft(4,6,32,32,Hi),new Ft(4,4,16,16,_r),new Ft(8,16,32,32,_r),new Ft(8,16,128,128,_r),new Ft(8,32,128,256,_r),new Ft(32,128,258,1024,_r),new Ft(32,258,258,4096,_r)],E5=t=>{t.window_size=2*t.w_size,En(t.head),t.max_lazy_match=_0[t.level].max_lazy,t.good_match=_0[t.level].good_length,t.nice_match=_0[t.level].nice_length,t.max_chain_length=_0[t.level].max_chain,t.strstart=0,t.block_start=0,t.lookahead=0,t.insert=0,t.match_length=t.prev_length=de-1,t.match_available=0,t.ins_h=0};function A5(){this.strm=null,this.status=0,this.pending_buf=null,this.pending_buf_size=0,this.pending_out=0,this.pending=0,this.wrap=0,this.gzhead=null,this.gzindex=0,this.method=si,this.last_flush=-1,this.w_size=0,this.w_bits=0,this.w_mask=0,this.window=null,this.window_size=0,this.prev=null,this.head=null,this.ins_h=0,this.legacy_hash=0,this.hash_size=0,this.hash_bits=0,this.hash_mask=0,this.hash_shift=0,this.block_start=0,this.match_length=0,this.prev_match=0,this.match_available=0,this.strstart=0,this.match_start=0,this.lookahead=0,this.prev_length=0,this.max_chain_length=0,this.max_lazy_match=0,this.level=0,this.strategy=0,this.good_match=0,this.nice_match=0,this.dyn_ltree=new Uint16Array(p5*2),this.dyn_dtree=new Uint16Array((2*h5+1)*2),this.bl_tree=new Uint16Array((2*b5+1)*2),En(this.dyn_ltree),En(this.dyn_dtree),En(this.bl_tree),this.l_desc=null,this.d_desc=null,this.bl_desc=null,this.bl_count=new Uint16Array(_5+1),this.heap=new Uint16Array(2*ya+1),En(this.heap),this.heap_len=0,this.heap_max=0,this.depth=new Uint16Array(2*ya+1),En(this.depth),this.sym_buf=0,this.lit_bufsize=0,this.sym_next=0,this.sym_end=0,this.opt_len=0,this.static_len=0,this.matches=0,this.insert=0,this.bi_buf=0,this.bi_valid=0}const K0=t=>{if(!t)return 1;const e=t.state;return!e||e.strm!==t||e.status!==Mr&&e.status!==lo&&e.status!==wa&&e.status!==xa&&e.status!==Ea&&e.status!==Aa&&e.status!==zn&&e.status!==p0?1:0},Kl=t=>{if(K0(t))return Gn(t,zt);t.total_in=t.total_out=0,t.data_type=o5;const e=t.state;return e.pending=0,e.pending_out=0,e.wrap<0&&(e.wrap=-e.wrap),e.status=e.wrap===2?lo:e.wrap?Mr:zn,t.adler=e.wrap===2?0:1,e.last_flush=-2,J6(e),je},Wl=t=>{const e=Kl(t);return e===je&&E5(t.state),e},k5=(t,e)=>K0(t)||t.state.wrap!==2?zt:(t.state.gzhead=e,je),Ql=(t,e,n,r,s,i,a)=>{if(!t)return zt;let o=1;if(e===n5&&(e=6),r<0?(o=0,r=-r):r>15&&(o=2,r-=16),s<1||s>c5||n!==si||r<8||r>15||e<0||e>9||i<0||i>i5||r===8&&o!==1)return Gn(t,zt);r===8&&(r=9);const c=new A5;return t.state=c,c.strm=t,c.status=Mr,c.wrap=o,c.gzhead=null,c.w_bits=r,c.w_size=1<<c.w_bits,c.w_mask=c.w_size-1,c.legacy_hash=a?1:0,c.hash_bits=s+7,!c.legacy_hash&&c.hash_bits<15&&(c.hash_bits=15),c.hash_size=1<<c.hash_bits,c.hash_mask=c.hash_size-1,c.hash_shift=~~((c.hash_bits+de-1)/de),c.window=new Uint8Array(c.w_size*2),c.head=new Uint16Array(c.hash_size),c.prev=new Uint16Array(c.w_size),c.lit_bufsize=1<<s+6,c.pending_buf_size=c.lit_bufsize*4,c.pending_buf=new Uint8Array(c.pending_buf_size),c.sym_buf=c.lit_bufsize,c.sym_end=(c.lit_bufsize-1)*3,c.level=e,c.strategy=i,c.method=n,Wl(t)},v5=(t,e)=>Ql(t,e,si,l5,f5,a5),C5=(t,e)=>{if(K0(t)||e>l1||e<0)return t?Gn(t,zt):zt;const n=t.state;if(!t.output||t.avail_in!==0&&!t.input||n.status===p0&&e!==xt)return Gn(t,t.avail_out===0?Ni:zt);const r=n.last_flush;if(n.last_flush=e,n.pending!==0){if(dt(t),t.avail_out===0)return n.last_flush=-1,je}else if(t.avail_in===0&&u1(e)<=u1(r)&&e!==xt)return Gn(t,Ni);if(n.status===p0&&t.avail_in!==0)return Gn(t,Ni);if(n.status===Mr&&n.wrap===0&&(n.status=zn),n.status===Mr){let s=si+(n.w_bits-8<<4)<<8,i=-1;if(n.strategy>=os||n.level<2?i=0:n.level<6?i=1:n.level===6?i=2:i=3,s|=i<<6,n.strstart!==0&&(s|=m5),s+=31-s%31,a0(n,s),n.strstart!==0&&(a0(n,t.adler>>>16),a0(n,t.adler&65535)),t.adler=1,n.status=zn,dt(t),n.pending!==0)return n.last_flush=-1,je}if(n.status===lo){if(t.adler=0,be(n,31),be(n,139),be(n,8),n.gzhead)be(n,(n.gzhead.text?1:0)+(n.gzhead.hcrc?2:0)+(n.gzhead.extra?4:0)+(n.gzhead.name?8:0)+(n.gzhead.comment?16:0)),be(n,n.gzhead.time&255),be(n,n.gzhead.time>>8&255),be(n,n.gzhead.time>>16&255),be(n,n.gzhead.time>>24&255),be(n,n.level===9?2:n.strategy>=os||n.level<2?4:0),be(n,n.gzhead.os&255),n.gzhead.extra&&n.gzhead.extra.length&&(be(n,n.gzhead.extra.length&255),be(n,n.gzhead.extra.length>>8&255)),n.gzhead.hcrc&&(t.adler=qe(t.adler,n.pending_buf,n.pending,0)),n.gzindex=0,n.status=wa;else if(be(n,0),be(n,0),be(n,0),be(n,0),be(n,0),be(n,n.level===9?2:n.strategy>=os||n.level<2?4:0),be(n,g5),n.status=zn,dt(t),n.pending!==0)return n.last_flush=-1,je}if(n.status===wa){if(n.gzhead.extra){let s=n.pending,i=(n.gzhead.extra.length&65535)-n.gzindex;for(;n.pending+i>n.pending_buf_size;){let o=n.pending_buf_size-n.pending;if(n.pending_buf.set(n.gzhead.extra.subarray(n.gzindex,n.gzindex+o),n.pending),n.pending=n.pending_buf_size,n.gzhead.hcrc&&n.pending>s&&(t.adler=qe(t.adler,n.pending_buf,n.pending-s,s)),n.gzindex+=o,dt(t),n.pending!==0)return n.last_flush=-1,je;s=0,i-=o}let a=new Uint8Array(n.gzhead.extra);n.pending_buf.set(a.subarray(n.gzindex,n.gzindex+i),n.pending),n.pending+=i,n.gzhead.hcrc&&n.pending>s&&(t.adler=qe(t.adler,n.pending_buf,n.pending-s,s)),n.gzindex=0}n.status=xa}if(n.status===xa){if(n.gzhead.name){let s=n.pending,i;do{if(n.pending===n.pending_buf_size){if(n.gzhead.hcrc&&n.pending>s&&(t.adler=qe(t.adler,n.pending_buf,n.pending-s,s)),dt(t),n.pending!==0)return n.last_flush=-1,je;s=0}n.gzindex<n.gzhead.name.length?i=n.gzhead.name.charCodeAt(n.gzindex++)&255:i=0,be(n,i)}while(i!==0);n.gzhead.hcrc&&n.pending>s&&(t.adler=qe(t.adler,n.pending_buf,n.pending-s,s)),n.gzindex=0}n.status=Ea}if(n.status===Ea){if(n.gzhead.comment){let s=n.pending,i;do{if(n.pending===n.pending_buf_size){if(n.gzhead.hcrc&&n.pending>s&&(t.adler=qe(t.adler,n.pending_buf,n.pending-s,s)),dt(t),n.pending!==0)return n.last_flush=-1,je;s=0}n.gzindex<n.gzhead.comment.length?i=n.gzhead.comment.charCodeAt(n.gzindex++)&255:i=0,be(n,i)}while(i!==0);n.gzhead.hcrc&&n.pending>s&&(t.adler=qe(t.adler,n.pending_buf,n.pending-s,s))}n.status=Aa}if(n.status===Aa){if(n.gzhead.hcrc){if(n.pending+2>n.pending_buf_size&&(dt(t),n.pending!==0))return n.last_flush=-1,je;be(n,t.adler&255),be(n,t.adler>>8&255),t.adler=0}if(n.status=zn,dt(t),n.pending!==0)return n.last_flush=-1,je}if(t.avail_in!==0||n.lookahead!==0||e!==Sn&&n.status!==p0){let s=n.level===0?ql(n,e):n.strategy===os?x5(n,e):n.strategy===s5?w5(n,e):_0[n.level].func(n,e);if((s===er||s===Xr)&&(n.status=p0),s===tt||s===er)return t.avail_out===0&&(n.last_flush=-1),je;if(s===Yr&&(e===X6?Y6(n):e!==l1&&(ga(n,0,0,!1),e===e5&&(En(n.head),n.lookahead===0&&(n.strstart=0,n.block_start=0,n.insert=0))),dt(t),t.avail_out===0))return n.last_flush=-1,je}return e!==xt?je:n.wrap<=0?f1:(n.wrap===2?(be(n,t.adler&255),be(n,t.adler>>8&255),be(n,t.adler>>16&255),be(n,t.adler>>24&255),be(n,t.total_in&255),be(n,t.total_in>>8&255),be(n,t.total_in>>16&255),be(n,t.total_in>>24&255)):(a0(n,t.adler>>>16),a0(n,t.adler&65535)),dt(t),n.wrap>0&&(n.wrap=-n.wrap),n.pending!==0?je:f1)},S5=t=>{if(K0(t))return zt;const e=t.state.status;return t.state=null,e===zn?Gn(t,t5):je},P5=(t,e)=>{let n=e.length;if(K0(t))return zt;const r=t.state,s=r.wrap;if(s===2||s===1&&r.status!==Mr||r.lookahead)return zt;if(s===1&&(t.adler=R0(t.adler,e,n,0)),r.wrap=0,n>=r.w_size){s===0&&(En(r.head),r.strstart=0,r.block_start=0,r.insert=0);let c=new Uint8Array(r.w_size);c.set(e.subarray(n-r.w_size,n),0),e=c,n=r.w_size}const i=t.avail_in,a=t.next_in,o=t.input;for(t.avail_in=n,t.next_in=0,t.input=e,zr(r);r.lookahead>=de;){let c=r.strstart,l=r.lookahead-(de-1);do tr(r,c),c++;while(--l);r.strstart=c,r.lookahead=de-1,zr(r)}return r.strstart+=r.lookahead,r.block_start=r.strstart,r.insert=r.lookahead,r.lookahead=0,r.match_length=r.prev_length=de-1,r.match_available=0,t.next_in=a,t.input=o,t.avail_in=i,r.wrap=s,je};var B5=v5,R5=Ql,F5=Wl,T5=Kl,I5=k5,N5=C5,H5=S5,O5=P5,D5="pako deflate (from Nodeca project)",E0={deflateInit:B5,deflateInit2:R5,deflateReset:F5,deflateResetKeep:T5,deflateSetHeader:I5,deflate:N5,deflateEnd:H5,deflateSetDictionary:O5,deflateInfo:D5};const U5=(t,e)=>Object.prototype.hasOwnProperty.call(t,e);var L5=function(t){const e=Array.prototype.slice.call(arguments,1);for(;e.length;){const n=e.shift();if(n){if(typeof n!="object")throw new TypeError(n+"must be non-object");for(const r in n)U5(n,r)&&(t[r]=n[r])}}return t},M5=t=>{let e=0;for(let r=0,s=t.length;r<s;r++)e+=t[r].length;const n=new Uint8Array(e);for(let r=0,s=0,i=t.length;r<i;r++){let a=t[r];n.set(a,s),s+=a.length}return n},ii={assign:L5,flattenChunks:M5};let jl=!0;try{String.fromCharCode.apply(null,new Uint8Array(1))}catch{jl=!1}const F0=new Uint8Array(256);for(let t=0;t<256;t++)F0[t]=t>=252?6:t>=248?5:t>=240?4:t>=224?3:t>=192?2:1;F0[254]=F0[255]=1;var z5=t=>{if(typeof TextEncoder=="function"&&TextEncoder.prototype.encode)return new TextEncoder().encode(t);let e,n,r,s,i,a=t.length,o=0;for(s=0;s<a;s++)n=t.charCodeAt(s),(n&64512)===55296&&s+1<a&&(r=t.charCodeAt(s+1),(r&64512)===56320&&(n=65536+(n-55296<<10)+(r-56320),s++)),o+=n<128?1:n<2048?2:n<65536?3:4;for(e=new Uint8Array(o),i=0,s=0;i<o;s++)n=t.charCodeAt(s),(n&64512)===55296&&s+1<a&&(r=t.charCodeAt(s+1),(r&64512)===56320&&(n=65536+(n-55296<<10)+(r-56320),s++)),n<128?e[i++]=n:n<2048?(e[i++]=192|n>>>6,e[i++]=128|n&63):n<65536?(e[i++]=224|n>>>12,e[i++]=128|n>>>6&63,e[i++]=128|n&63):(e[i++]=240|n>>>18,e[i++]=128|n>>>12&63,e[i++]=128|n>>>6&63,e[i++]=128|n&63);return e};const G5=(t,e)=>{if(e<65534&&t.subarray&&jl)return String.fromCharCode.apply(null,t.length===e?t:t.subarray(0,e));let n="";for(let r=0;r<e;r++)n+=String.fromCharCode(t[r]);return n};var V5=(t,e)=>{const n=e||t.length;if(typeof TextDecoder=="function"&&TextDecoder.prototype.decode)return new TextDecoder().decode(t.subarray(0,e));let r,s;const i=new Array(n*2);for(s=0,r=0;r<n;){let a=t[r++];if(a<128){i[s++]=a;continue}let o=F0[a];if(o>4){i[s++]=65533,r+=o-1;continue}for(a&=o===2?31:o===3?15:7;o>1&&r<n;)a=a<<6|t[r++]&63,o--;if(o>1){i[s++]=65533;continue}a<65536?i[s++]=a:(a-=65536,i[s++]=55296|a>>10&1023,i[s++]=56320|a&1023)}return G5(i,s)},q5=(t,e)=>{e=e||t.length,e>t.length&&(e=t.length);let n=e-1;for(;n>=0&&(t[n]&192)===128;)n--;return n<0||n===0?e:n+F0[t[n]]>e?n:e},T0={string2buf:z5,buf2string:V5,utf8border:q5};function K5(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg="",this.state=null,this.data_type=2,this.adler=0}var Zl=K5;const Jl=Object.prototype.toString,{Z_NO_FLUSH:W5,Z_SYNC_FLUSH:Q5,Z_FULL_FLUSH:j5,Z_FINISH:Z5,Z_OK:Ls,Z_STREAM_END:J5,Z_DEFAULT_COMPRESSION:$5,Z_DEFAULT_STRATEGY:Y5,Z_DEFLATED:X5}=q0,eh={level:$5,method:X5,chunkSize:16384,windowBits:15,memLevel:8,strategy:Y5,legacyHash:!0};function W0(t){this.options=ii.assign({},eh,t||{});let e=this.options;e.raw&&e.windowBits>0?e.windowBits=-e.windowBits:e.gzip&&e.windowBits>0&&e.windowBits<16&&(e.windowBits+=16),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new Zl,this.strm.avail_out=0;let n=E0.deflateInit2(this.strm,e.level,e.method,e.windowBits,e.memLevel,e.strategy,e.legacyHash);if(n!==Ls)throw new Error(Xn[n]);if(e.header&&E0.deflateSetHeader(this.strm,e.header),e.dictionary){let r;if(typeof e.dictionary=="string"?r=T0.string2buf(e.dictionary):Jl.call(e.dictionary)==="[object ArrayBuffer]"?r=new Uint8Array(e.dictionary):r=e.dictionary,n=E0.deflateSetDictionary(this.strm,r),n!==Ls)throw new Error(Xn[n]);this._dict_set=!0}}W0.prototype.push=function(t,e){const n=this.strm,r=this.options.chunkSize;let s,i;if(this.ended)return!1;for(e===~~e?i=e:i=e===!0?Z5:W5,typeof t=="string"?n.input=T0.string2buf(t):Jl.call(t)==="[object ArrayBuffer]"?n.input=new Uint8Array(t):n.input=t,n.next_in=0,n.avail_in=n.input.length;;){if(n.avail_out===0&&(n.output=new Uint8Array(r),n.next_out=0,n.avail_out=r),(i===Q5||i===j5)&&n.avail_out<=6){this.onData(n.output.subarray(0,n.next_out)),n.avail_out=0;continue}if(s=E0.deflate(n,i),s===J5)return n.next_out>0&&this.onData(n.output.subarray(0,n.next_out)),s=E0.deflateEnd(this.strm),this.onEnd(s),this.ended=!0,s===Ls;if(n.avail_out===0){this.onData(n.output);continue}if(i>0&&n.next_out>0){this.onData(n.output.subarray(0,n.next_out)),n.avail_out=0;continue}if(n.avail_in===0)break}return!0};W0.prototype.onData=function(t){this.chunks.push(t)};W0.prototype.onEnd=function(t){t===Ls&&(this.result=ii.flattenChunks(this.chunks)),this.chunks=[],this.err=t,this.msg=this.strm.msg};function uo(t,e){const n=new W0(e);if(n.push(t,!0),n.err)throw n.msg||Xn[n.err];return n.result}function th(t,e){return e=e||{},e.raw=!0,uo(t,e)}function nh(t,e){return e=e||{},e.gzip=!0,uo(t,e)}var rh=W0,sh=uo,ih=th,ah=nh,oh={Deflate:rh,deflate:sh,deflateRaw:ih,gzip:ah};const cs=16209,ch=16191;var lh=function(e,n){let r,s,i,a,o,c,l,f,h,p,_,y,g,C,S,D,N,R,M,G,U,L,q,V;const j=e.state;r=e.next_in,q=e.input,s=r+(e.avail_in-5),i=e.next_out,V=e.output,a=i-(n-e.avail_out),o=i+(e.avail_out-257),c=j.dmax,l=j.wsize,f=j.whave,h=j.wnext,p=j.window,_=j.hold,y=j.bits,g=j.lencode,C=j.distcode,S=(1<<j.lenbits)-1,D=(1<<j.distbits)-1;e:do{y<15&&(_+=q[r++]<<y,y+=8,_+=q[r++]<<y,y+=8),N=g[_&S];t:for(;;){if(R=N>>>24,_>>>=R,y-=R,R=N>>>16&255,R===0)V[i++]=N&65535;else if(R&16){M=N&65535,R&=15,R&&(y<R&&(_+=q[r++]<<y,y+=8),M+=_&(1<<R)-1,_>>>=R,y-=R),y<15&&(_+=q[r++]<<y,y+=8,_+=q[r++]<<y,y+=8),N=C[_&D];n:for(;;){if(R=N>>>24,_>>>=R,y-=R,R=N>>>16&255,R&16){if(G=N&65535,R&=15,y<R&&(_+=q[r++]<<y,y+=8,y<R&&(_+=q[r++]<<y,y+=8)),G+=_&(1<<R)-1,G>c){e.msg="invalid distance too far back",j.mode=cs;break e}if(_>>>=R,y-=R,R=i-a,G>R){if(R=G-R,R>f&&j.sane){e.msg="invalid distance too far back",j.mode=cs;break e}if(U=0,L=p,h===0){if(U+=l-R,R<M){M-=R;do V[i++]=p[U++];while(--R);U=i-G,L=V}}else if(h<R){if(U+=l+h-R,R-=h,R<M){M-=R;do V[i++]=p[U++];while(--R);if(U=0,h<M){R=h,M-=R;do V[i++]=p[U++];while(--R);U=i-G,L=V}}}else if(U+=h-R,R<M){M-=R;do V[i++]=p[U++];while(--R);U=i-G,L=V}for(;M>2;)V[i++]=L[U++],V[i++]=L[U++],V[i++]=L[U++],M-=3;M&&(V[i++]=L[U++],M>1&&(V[i++]=L[U++]))}else{U=i-G;do V[i++]=V[U++],V[i++]=V[U++],V[i++]=V[U++],M-=3;while(M>2);M&&(V[i++]=V[U++],M>1&&(V[i++]=V[U++]))}}else if(R&64){e.msg="invalid distance code",j.mode=cs;break e}else{N=C[(N&65535)+(_&(1<<R)-1)];continue n}break}}else if(R&64)if(R&32){j.mode=ch;break e}else{e.msg="invalid literal/length code",j.mode=cs;break e}else{N=g[(N&65535)+(_&(1<<R)-1)];continue t}break}}while(r<s&&i<o);M=y>>3,r-=M,y-=M<<3,_&=(1<<y)-1,e.next_in=r,e.next_out=i,e.avail_in=r<s?5+(s-r):5-(r-s),e.avail_out=i<o?257+(o-i):257-(i-o),j.hold=_,j.bits=y};const mr=15,d1=852,h1=592,b1=0,Oi=1,p1=2,fh=new Uint16Array([3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0]),uh=new Uint8Array([16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,199,75]),dh=new Uint16Array([1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0]),hh=new Uint8Array([16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64]),bh=(t,e,n,r,s,i,a,o)=>{const c=o.bits;let l=0,f=0,h=0,p=0,_=0,y=0,g=0,C=0,S=0,D=0,N,R,M,G,U,L=null,q;const V=new Uint16Array(mr+1),j=new Uint16Array(mr+1);let he=null,k,z,v;for(l=0;l<=mr;l++)V[l]=0;for(f=0;f<r;f++)V[e[n+f]]++;for(_=c,p=mr;p>=1&&V[p]===0;p--);if(_>p&&(_=p),p===0)return s[i++]=1<<24|64<<16|0,s[i++]=1<<24|64<<16|0,o.bits=1,0;for(h=1;h<p&&V[h]===0;h++);for(_<h&&(_=h),C=1,l=1;l<=mr;l++)if(C<<=1,C-=V[l],C<0)return-1;if(C>0&&(t===b1||p!==1))return-1;for(j[1]=0,l=1;l<mr;l++)j[l+1]=j[l]+V[l];for(f=0;f<r;f++)e[n+f]!==0&&(a[j[e[n+f]]++]=f);if(t===b1?(L=he=a,q=20):t===Oi?(L=fh,he=uh,q=257):(L=dh,he=hh,q=0),D=0,f=0,l=h,U=i,y=_,g=0,M=-1,S=1<<_,G=S-1,t===Oi&&S>d1||t===p1&&S>h1)return 1;for(;;){k=l-g,a[f]+1<q?(z=0,v=a[f]):a[f]>=q?(z=he[a[f]-q],v=L[a[f]-q]):(z=96,v=0),N=1<<l-g,R=1<<y,h=R;do R-=N,s[U+(D>>g)+R]=k<<24|z<<16|v|0;while(R!==0);for(N=1<<l-1;D&N;)N>>=1;if(N!==0?(D&=N-1,D+=N):D=0,f++,--V[l]===0){if(l===p)break;l=e[n+a[f]]}if(l>_&&(D&G)!==M){for(g===0&&(g=_),U+=h,y=l-g,C=1<<y;y+g<p&&(C-=V[y+g],!(C<=0));)y++,C<<=1;if(S+=1<<y,t===Oi&&S>d1||t===p1&&S>h1)return 1;M=D&G,s[M]=_<<24|y<<16|U-i|0}}return D!==0&&(s[U+D]=l-g<<24|64<<16|0),o.bits=_,0};var A0=bh;const ph=0,$l=1,Yl=2,{Z_FINISH:_1,Z_BLOCK:_h,Z_TREES:ls,Z_OK:nr,Z_STREAM_END:mh,Z_NEED_DICT:gh,Z_STREAM_ERROR:Et,Z_DATA_ERROR:Xl,Z_MEM_ERROR:ef,Z_BUF_ERROR:yh,Z_DEFLATED:m1}=q0,ai=16180,g1=16181,y1=16182,w1=16183,x1=16184,E1=16185,A1=16186,k1=16187,v1=16188,C1=16189,Ms=16190,Jt=16191,Di=16192,S1=16193,Ui=16194,P1=16195,B1=16196,R1=16197,F1=16198,fs=16199,us=16200,T1=16201,I1=16202,N1=16203,H1=16204,O1=16205,Li=16206,D1=16207,U1=16208,ve=16209,tf=16210,nf=16211,wh=852,xh=592,Eh=15,Ah=Eh,L1=t=>(t>>>24&255)+(t>>>8&65280)+((t&65280)<<8)+((t&255)<<24);function kh(){this.strm=null,this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new Uint16Array(320),this.work=new Uint16Array(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}const lr=t=>{if(!t)return 1;const e=t.state;return!e||e.strm!==t||e.mode<ai||e.mode>nf?1:0},rf=t=>{if(lr(t))return Et;const e=t.state;return t.total_in=t.total_out=e.total=0,t.msg="",e.wrap&&(t.adler=e.wrap&1),e.mode=ai,e.last=0,e.havedict=0,e.flags=-1,e.dmax=32768,e.head=null,e.hold=0,e.bits=0,e.lencode=e.lendyn=new Int32Array(wh),e.distcode=e.distdyn=new Int32Array(xh),e.sane=1,e.back=-1,nr},sf=t=>{if(lr(t))return Et;const e=t.state;return e.wsize=0,e.whave=0,e.wnext=0,rf(t)},af=(t,e)=>{let n;if(lr(t))return Et;const r=t.state;return e<0?(n=0,e=-e):(n=(e>>4)+5,e<48&&(e&=15)),e&&(e<8||e>15)?Et:(r.window!==null&&r.wbits!==e&&(r.window=null),r.wrap=n,r.wbits=e,sf(t))},of=(t,e)=>{if(!t)return Et;const n=new kh;t.state=n,n.strm=t,n.window=null,n.mode=ai;const r=af(t,e);return r!==nr&&(t.state=null),r},vh=t=>of(t,Ah);let M1=!0,Mi,zi;const Ch=t=>{if(M1){Mi=new Int32Array(512),zi=new Int32Array(32);let e=0;for(;e<144;)t.lens[e++]=8;for(;e<256;)t.lens[e++]=9;for(;e<280;)t.lens[e++]=7;for(;e<288;)t.lens[e++]=8;for(A0($l,t.lens,0,288,Mi,0,t.work,{bits:9}),e=0;e<32;)t.lens[e++]=5;A0(Yl,t.lens,0,32,zi,0,t.work,{bits:5}),M1=!1}t.lencode=Mi,t.lenbits=9,t.distcode=zi,t.distbits=5},cf=(t,e,n,r)=>{let s;const i=t.state;return i.window===null&&(i.window=new Uint8Array(1<<i.wbits)),i.wsize===0&&(i.wsize=1<<i.wbits,i.wnext=0,i.whave=0),r>=i.wsize?(i.window.set(e.subarray(n-i.wsize,n),0),i.wnext=0,i.whave=i.wsize):(s=i.wsize-i.wnext,s>r&&(s=r),i.window.set(e.subarray(n-r,n-r+s),i.wnext),r-=s,r?(i.window.set(e.subarray(n-r,n),0),i.wnext=r,i.whave=i.wsize):(i.wnext+=s,i.wnext===i.wsize&&(i.wnext=0),i.whave<i.wsize&&(i.whave+=s))),0},Sh=(t,e)=>{let n,r,s,i,a,o,c,l,f,h,p,_,y,g,C=0,S,D,N,R,M,G,U,L;const q=new Uint8Array(4);let V,j;const he=new Uint8Array([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]);if(lr(t)||!t.output||!t.input&&t.avail_in!==0)return Et;n=t.state,n.mode===Jt&&(n.mode=Di),a=t.next_out,s=t.output,c=t.avail_out,i=t.next_in,r=t.input,o=t.avail_in,l=n.hold,f=n.bits,h=o,p=c,L=nr;e:for(;;)switch(n.mode){case ai:if(n.wrap===0){n.mode=Di;break}for(;f<16;){if(o===0)break e;o--,l+=r[i++]<<f,f+=8}if(n.wrap&2&&l===35615){n.wbits===0&&(n.wbits=15),n.check=0,q[0]=l&255,q[1]=l>>>8&255,n.check=qe(n.check,q,2,0),l=0,f=0,n.mode=g1;break}if(n.head&&(n.head.done=!1),!(n.wrap&1)||(((l&255)<<8)+(l>>8))%31){t.msg="incorrect header check",n.mode=ve;break}if((l&15)!==m1){t.msg="unknown compression method",n.mode=ve;break}if(l>>>=4,f-=4,U=(l&15)+8,n.wbits===0&&(n.wbits=U),U>15||U>n.wbits){t.msg="invalid window size",n.mode=ve;break}n.dmax=1<<n.wbits,n.flags=0,t.adler=n.check=1,n.mode=l&512?C1:Jt,l=0,f=0;break;case g1:for(;f<16;){if(o===0)break e;o--,l+=r[i++]<<f,f+=8}if(n.flags=l,(n.flags&255)!==m1){t.msg="unknown compression method",n.mode=ve;break}if(n.flags&57344){t.msg="unknown header flags set",n.mode=ve;break}n.head&&(n.head.text=l>>8&1),n.flags&512&&n.wrap&4&&(q[0]=l&255,q[1]=l>>>8&255,n.check=qe(n.check,q,2,0)),l=0,f=0,n.mode=y1;case y1:for(;f<32;){if(o===0)break e;o--,l+=r[i++]<<f,f+=8}n.head&&(n.head.time=l),n.flags&512&&n.wrap&4&&(q[0]=l&255,q[1]=l>>>8&255,q[2]=l>>>16&255,q[3]=l>>>24&255,n.check=qe(n.check,q,4,0)),l=0,f=0,n.mode=w1;case w1:for(;f<16;){if(o===0)break e;o--,l+=r[i++]<<f,f+=8}n.head&&(n.head.xflags=l&255,n.head.os=l>>8),n.flags&512&&n.wrap&4&&(q[0]=l&255,q[1]=l>>>8&255,n.check=qe(n.check,q,2,0)),l=0,f=0,n.mode=x1;case x1:if(n.flags&1024){for(;f<16;){if(o===0)break e;o--,l+=r[i++]<<f,f+=8}n.length=l,n.head&&(n.head.extra_len=l),n.flags&512&&n.wrap&4&&(q[0]=l&255,q[1]=l>>>8&255,n.check=qe(n.check,q,2,0)),l=0,f=0}else n.head&&(n.head.extra=null);n.mode=E1;case E1:if(n.flags&1024&&(_=n.length,_>o&&(_=o),_&&(n.head&&(U=n.head.extra_len-n.length,n.head.extra||(n.head.extra=new Uint8Array(n.head.extra_len)),n.head.extra.set(r.subarray(i,i+_),U)),n.flags&512&&n.wrap&4&&(n.check=qe(n.check,r,_,i)),o-=_,i+=_,n.length-=_),n.length))break e;n.length=0,n.mode=A1;case A1:if(n.flags&2048){if(o===0)break e;_=0;do U=r[i+_++],n.head&&U&&n.length<65536&&(n.head.name+=String.fromCharCode(U));while(U&&_<o);if(n.flags&512&&n.wrap&4&&(n.check=qe(n.check,r,_,i)),o-=_,i+=_,U)break e}else n.head&&(n.head.name=null);n.length=0,n.mode=k1;case k1:if(n.flags&4096){if(o===0)break e;_=0;do U=r[i+_++],n.head&&U&&n.length<65536&&(n.head.comment+=String.fromCharCode(U));while(U&&_<o);if(n.flags&512&&n.wrap&4&&(n.check=qe(n.check,r,_,i)),o-=_,i+=_,U)break e}else n.head&&(n.head.comment=null);n.mode=v1;case v1:if(n.flags&512){for(;f<16;){if(o===0)break e;o--,l+=r[i++]<<f,f+=8}if(n.wrap&4&&l!==(n.check&65535)){t.msg="header crc mismatch",n.mode=ve;break}l=0,f=0}n.head&&(n.head.hcrc=n.flags>>9&1,n.head.done=!0),t.adler=n.check=0,n.mode=Jt;break;case C1:for(;f<32;){if(o===0)break e;o--,l+=r[i++]<<f,f+=8}t.adler=n.check=L1(l),l=0,f=0,n.mode=Ms;case Ms:if(n.havedict===0)return t.next_out=a,t.avail_out=c,t.next_in=i,t.avail_in=o,n.hold=l,n.bits=f,gh;t.adler=n.check=1,n.mode=Jt;case Jt:if(e===_h||e===ls)break e;case Di:if(n.last){l>>>=f&7,f-=f&7,n.mode=Li;break}for(;f<3;){if(o===0)break e;o--,l+=r[i++]<<f,f+=8}switch(n.last=l&1,l>>>=1,f-=1,l&3){case 0:n.mode=S1;break;case 1:if(Ch(n),n.mode=fs,e===ls){l>>>=2,f-=2;break e}break;case 2:n.mode=B1;break;case 3:t.msg="invalid block type",n.mode=ve}l>>>=2,f-=2;break;case S1:for(l>>>=f&7,f-=f&7;f<32;){if(o===0)break e;o--,l+=r[i++]<<f,f+=8}if((l&65535)!==(l>>>16^65535)){t.msg="invalid stored block lengths",n.mode=ve;break}if(n.length=l&65535,l=0,f=0,n.mode=Ui,e===ls)break e;case Ui:n.mode=P1;case P1:if(_=n.length,_){if(_>o&&(_=o),_>c&&(_=c),_===0)break e;s.set(r.subarray(i,i+_),a),o-=_,i+=_,c-=_,a+=_,n.length-=_;break}n.mode=Jt;break;case B1:for(;f<14;){if(o===0)break e;o--,l+=r[i++]<<f,f+=8}if(n.nlen=(l&31)+257,l>>>=5,f-=5,n.ndist=(l&31)+1,l>>>=5,f-=5,n.ncode=(l&15)+4,l>>>=4,f-=4,n.nlen>286||n.ndist>30){t.msg="too many length or distance symbols",n.mode=ve;break}n.have=0,n.mode=R1;case R1:for(;n.have<n.ncode;){for(;f<3;){if(o===0)break e;o--,l+=r[i++]<<f,f+=8}n.lens[he[n.have++]]=l&7,l>>>=3,f-=3}for(;n.have<19;)n.lens[he[n.have++]]=0;if(n.lencode=n.lendyn,n.lenbits=7,V={bits:n.lenbits},L=A0(ph,n.lens,0,19,n.lencode,0,n.work,V),n.lenbits=V.bits,L){t.msg="invalid code lengths set",n.mode=ve;break}n.have=0,n.mode=F1;case F1:for(;n.have<n.nlen+n.ndist;){for(;C=n.lencode[l&(1<<n.lenbits)-1],S=C>>>24,D=C>>>16&255,N=C&65535,!(S<=f);){if(o===0)break e;o--,l+=r[i++]<<f,f+=8}if(N<16)l>>>=S,f-=S,n.lens[n.have++]=N;else{if(N===16){for(j=S+2;f<j;){if(o===0)break e;o--,l+=r[i++]<<f,f+=8}if(l>>>=S,f-=S,n.have===0){t.msg="invalid bit length repeat",n.mode=ve;break}U=n.lens[n.have-1],_=3+(l&3),l>>>=2,f-=2}else if(N===17){for(j=S+3;f<j;){if(o===0)break e;o--,l+=r[i++]<<f,f+=8}l>>>=S,f-=S,U=0,_=3+(l&7),l>>>=3,f-=3}else{for(j=S+7;f<j;){if(o===0)break e;o--,l+=r[i++]<<f,f+=8}l>>>=S,f-=S,U=0,_=11+(l&127),l>>>=7,f-=7}if(n.have+_>n.nlen+n.ndist){t.msg="invalid bit length repeat",n.mode=ve;break}for(;_--;)n.lens[n.have++]=U}}if(n.mode===ve)break;if(n.lens[256]===0){t.msg="invalid code -- missing end-of-block",n.mode=ve;break}if(n.lenbits=9,V={bits:n.lenbits},L=A0($l,n.lens,0,n.nlen,n.lencode,0,n.work,V),n.lenbits=V.bits,L){t.msg="invalid literal/lengths set",n.mode=ve;break}if(n.distbits=6,n.distcode=n.distdyn,V={bits:n.distbits},L=A0(Yl,n.lens,n.nlen,n.ndist,n.distcode,0,n.work,V),n.distbits=V.bits,L){t.msg="invalid distances set",n.mode=ve;break}if(n.mode=fs,e===ls)break e;case fs:n.mode=us;case us:if(o>=6&&c>=258){t.next_out=a,t.avail_out=c,t.next_in=i,t.avail_in=o,n.hold=l,n.bits=f,lh(t,p),a=t.next_out,s=t.output,c=t.avail_out,i=t.next_in,r=t.input,o=t.avail_in,l=n.hold,f=n.bits,n.mode===Jt&&(n.back=-1);break}for(n.back=0;C=n.lencode[l&(1<<n.lenbits)-1],S=C>>>24,D=C>>>16&255,N=C&65535,!(S<=f);){if(o===0)break e;o--,l+=r[i++]<<f,f+=8}if(D&&!(D&240)){for(R=S,M=D,G=N;C=n.lencode[G+((l&(1<<R+M)-1)>>R)],S=C>>>24,D=C>>>16&255,N=C&65535,!(R+S<=f);){if(o===0)break e;o--,l+=r[i++]<<f,f+=8}l>>>=R,f-=R,n.back+=R}if(l>>>=S,f-=S,n.back+=S,n.length=N,D===0){n.mode=O1;break}if(D&32){n.back=-1,n.mode=Jt;break}if(D&64){t.msg="invalid literal/length code",n.mode=ve;break}n.extra=D&15,n.mode=T1;case T1:if(n.extra){for(j=n.extra;f<j;){if(o===0)break e;o--,l+=r[i++]<<f,f+=8}n.length+=l&(1<<n.extra)-1,l>>>=n.extra,f-=n.extra,n.back+=n.extra}n.was=n.length,n.mode=I1;case I1:for(;C=n.distcode[l&(1<<n.distbits)-1],S=C>>>24,D=C>>>16&255,N=C&65535,!(S<=f);){if(o===0)break e;o--,l+=r[i++]<<f,f+=8}if(!(D&240)){for(R=S,M=D,G=N;C=n.distcode[G+((l&(1<<R+M)-1)>>R)],S=C>>>24,D=C>>>16&255,N=C&65535,!(R+S<=f);){if(o===0)break e;o--,l+=r[i++]<<f,f+=8}l>>>=R,f-=R,n.back+=R}if(l>>>=S,f-=S,n.back+=S,D&64){t.msg="invalid distance code",n.mode=ve;break}n.offset=N,n.extra=D&15,n.mode=N1;case N1:if(n.extra){for(j=n.extra;f<j;){if(o===0)break e;o--,l+=r[i++]<<f,f+=8}n.offset+=l&(1<<n.extra)-1,l>>>=n.extra,f-=n.extra,n.back+=n.extra}if(n.offset>n.dmax){t.msg="invalid distance too far back",n.mode=ve;break}n.mode=H1;case H1:if(c===0)break e;if(_=p-c,n.offset>_){if(_=n.offset-_,_>n.whave&&n.sane){t.msg="invalid distance too far back",n.mode=ve;break}_>n.wnext?(_-=n.wnext,y=n.wsize-_):y=n.wnext-_,_>n.length&&(_=n.length),g=n.window}else g=s,y=a-n.offset,_=n.length;_>c&&(_=c),c-=_,n.length-=_;do s[a++]=g[y++];while(--_);n.length===0&&(n.mode=us);break;case O1:if(c===0)break e;s[a++]=n.length,c--,n.mode=us;break;case Li:if(n.wrap){for(;f<32;){if(o===0)break e;o--,l|=r[i++]<<f,f+=8}if(p-=c,t.total_out+=p,n.total+=p,n.wrap&4&&p&&(t.adler=n.check=n.flags?qe(n.check,s,p,a-p):R0(n.check,s,p,a-p)),p=c,n.wrap&4&&(n.flags?l:L1(l))!==n.check){t.msg="incorrect data check",n.mode=ve;break}l=0,f=0}n.mode=D1;case D1:if(n.wrap&&n.flags){for(;f<32;){if(o===0)break e;o--,l+=r[i++]<<f,f+=8}if(n.wrap&4&&l!==(n.total&4294967295)){t.msg="incorrect length check",n.mode=ve;break}l=0,f=0}n.mode=U1;case U1:L=mh;break e;case ve:L=Xl;break e;case tf:return ef;case nf:default:return Et}return t.next_out=a,t.avail_out=c,t.next_in=i,t.avail_in=o,n.hold=l,n.bits=f,(n.wsize||p!==t.avail_out&&n.mode<ve&&(n.mode<Li||e!==_1))&&cf(t,t.output,t.next_out,p-t.avail_out),h-=t.avail_in,p-=t.avail_out,t.total_in+=h,t.total_out+=p,n.total+=p,n.wrap&4&&p&&(t.adler=n.check=n.flags?qe(n.check,s,p,t.next_out-p):R0(n.check,s,p,t.next_out-p)),t.data_type=n.bits+(n.last?64:0)+(n.mode===Jt?128:0)+(n.mode===fs||n.mode===Ui?256:0),(h===0&&p===0||e===_1)&&L===nr&&(L=yh),L},Ph=t=>{if(lr(t))return Et;let e=t.state;return e.window&&(e.window=null),t.state=null,nr},Bh=(t,e)=>{if(lr(t))return Et;const n=t.state;return n.wrap&2?(n.head=e,e.done=!1,nr):Et},Rh=(t,e)=>{const n=e.length;let r,s,i;return lr(t)||(r=t.state,r.wrap!==0&&r.mode!==Ms)?Et:r.mode===Ms&&(s=1,s=R0(s,e,n,0),s!==r.check)?Xl:(i=cf(t,e,n,n),i?(r.mode=tf,ef):(r.havedict=1,nr))};var Fh=sf,Th=af,Ih=rf,Nh=vh,Hh=of,Oh=Sh,Dh=Ph,Uh=Bh,Lh=Rh,Mh="pako inflate (from Nodeca project)",It={inflateReset:Fh,inflateReset2:Th,inflateResetKeep:Ih,inflateInit:Nh,inflateInit2:Hh,inflate:Oh,inflateEnd:Dh,inflateGetHeader:Uh,inflateSetDictionary:Lh,inflateInfo:Mh};function zh(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra=null,this.extra_len=0,this.name="",this.comment="",this.hcrc=0,this.done=!1}var Gh=zh;const lf=Object.prototype.toString,{Z_NO_FLUSH:Vh,Z_FINISH:z1,Z_OK:Tr,Z_STREAM_END:Gi,Z_NEED_DICT:Vi,Z_STREAM_ERROR:qh,Z_DATA_ERROR:G1,Z_MEM_ERROR:Kh,Z_BUF_ERROR:V1}=q0,Wh={chunkSize:1024*64,windowBits:15,to:""};function Q0(t){this.options=ii.assign({},Wh,t||{});const e=this.options;e.raw&&e.windowBits>=0&&e.windowBits<16&&(e.windowBits=-e.windowBits,e.windowBits===0&&(e.windowBits=-15)),e.windowBits>=0&&e.windowBits<16&&!(t&&t.windowBits)&&(e.windowBits+=32),e.windowBits>15&&e.windowBits<48&&(e.windowBits&15||(e.windowBits|=15)),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new Zl,this.strm.avail_out=0;let n=It.inflateInit2(this.strm,e.windowBits);if(n!==Tr)throw new Error(Xn[n]);if(this.header=new Gh,It.inflateGetHeader(this.strm,this.header),e.dictionary&&(typeof e.dictionary=="string"?e.dictionary=T0.string2buf(e.dictionary):lf.call(e.dictionary)==="[object ArrayBuffer]"&&(e.dictionary=new Uint8Array(e.dictionary)),e.raw&&(n=It.inflateSetDictionary(this.strm,e.dictionary),n!==Tr)))throw new Error(Xn[n])}Q0.prototype.push=function(t,e){const n=this.strm,r=this.options.chunkSize,s=this.options.dictionary;let i,a,o;if(this.ended)return!1;for(e===~~e?a=e:a=e===!0?z1:Vh,lf.call(t)==="[object ArrayBuffer]"?n.input=new Uint8Array(t):n.input=t,n.next_in=0,n.avail_in=n.input.length;;){for(n.avail_out===0&&(n.output=new Uint8Array(r),n.next_out=0,n.avail_out=r),i=It.inflate(n,a),i===Vi&&s&&(i=It.inflateSetDictionary(n,s),i===Tr?i=It.inflate(n,a):i===G1&&(i=Vi));n.avail_in>0&&i===Gi&&n.state.wrap&2&&n.state.flags!==0&&n.input[n.next_in]!==0;)It.inflateReset(n),i=It.inflate(n,a);switch(i){case qh:case G1:case Vi:case Kh:return this.onEnd(i),this.ended=!0,!1}if(o=n.avail_out,n.next_out&&(n.avail_out===0||i===Gi||a>0))if(this.options.to==="string"){let c=T0.utf8border(n.output,n.next_out),l=n.next_out-c,f=T0.buf2string(n.output,c);n.next_out=l,n.avail_out=r-l,l&&n.output.set(n.output.subarray(c,c+l),0),this.onData(f)}else this.onData(n.output.length===n.next_out?n.output:n.output.subarray(0,n.next_out)),n.avail_out=0,n.next_out=0;if(!((i===Tr||i===V1)&&o===0)){if(i===Gi)return i=It.inflateEnd(this.strm),this.onEnd(i),this.ended=!0,!0;if(n.avail_in===0){if(a===z1)return i=It.inflateEnd(this.strm),this.onEnd(i===Tr?V1:i),this.ended=!0,!1;break}}}return!0};Q0.prototype.onData=function(t){this.chunks.push(t)};Q0.prototype.onEnd=function(t){t===Tr&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=ii.flattenChunks(this.chunks)),this.chunks=[],this.err=t,this.msg=this.strm.msg};function ho(t,e){const n=new Q0(e);if(n.push(t,!0),n.err)throw n.msg||Xn[n.err];return n.result}function Qh(t,e){return e=e||{},e.raw=!0,ho(t,e)}var jh=Q0,Zh=ho,Jh=Qh,$h=ho,Yh={Inflate:jh,inflate:Zh,inflateRaw:Jh,ungzip:$h};const{Deflate:Xh,deflate:eb,deflateRaw:tb,gzip:nb}=oh,{Inflate:rb,inflate:sb,inflateRaw:ib,ungzip:ab}=Yh;var ob=Xh,cb=eb,lb=tb,fb=nb,ub=rb,ff=sb,db=ib,bo=ab,hb=q0,bb={Deflate:ob,deflate:cb,deflateRaw:lb,gzip:fb,Inflate:ub,inflate:ff,inflateRaw:db,ungzip:bo,constants:hb};function pb(t){return JSON.parse(ff(Sl(t),{to:"string",raw:!0})).debug_infos}function _b(t,e,n){if(!("callStack"in t)||!t.callStack)return;const{callStack:r,brilligFunctionId:s}=t;if(!e)return r;try{return mb(r,e,n,s)}catch{return r}}function mb(t,e,n,r){let s=t.flatMap(i=>gb(i,e,n,r));if(s.length>0){const i=t[t.length-1].split(".");if(i.length===2){const a=e.acir_locations[i[0]];if(a!==void 0){const o=e.location_tree.locations[a];s=uf(o,e.location_tree.locations,n).concat(s)}}}return s}function uf(t,e,n){const r=[];for(;t.parent!==null;){const{file:s,span:i}=t.value,{path:a,source:o}=n[s],c=o.substring(i.start,i.end),f=o.substring(0,i.start).split(`
`),h=f.length,p=f[f.length-1].length+1;r.push({filePath:a,line:h,column:p,locationText:c}),t=e[t.parent]}return r.reverse()}function gb(t,e,n,r){let s=e.acir_locations[t];const i=yb(t);if(r!==void 0&&i!==void 0&&(s=e.brillig_locations[r][i],s===void 0))return[];if(s===void 0)return[];const a=e.location_tree.locations[s];return uf(a,e.location_tree.locations,n)}function yb(t){const e=t.split(".");if(e.length===2)return e[1]}const wb=async(t,e)=>{if(t=="print")return[];throw Error(`Unexpected oracle during execution: ${t}(${e.join(", ")})`)};function xb(t,e){const n=e;if(e.rawAssertionPayload)try{const r=r6(t.abi,e.rawAssertionPayload);typeof r=="string"?n.message=`Circuit execution failed: ${r}`:n.decodedAssertionPayload=r}catch{}try{const r=_b(e,pb(t.debug_symbols)[e.acirFunctionId],t.file_map);n.noirCallStack=r?.map(s=>typeof s=="string"?`at opcode ${s}`:`at ${s.locationText} (${s.filePath}:${s.line}:${s.column})`)}catch{}return n}async function Eb(t,e,n=wb){const r=s6(t.abi,e);try{return await Vd(Sl(t.bytecode),r,n)}catch(s){throw typeof s=="object"&&s!==null&&"rawAssertionPayload"in s?xb(t,s):new Error(`Circuit execution failed: ${s}`,{cause:s})}}class df{circuit;constructor(e){this.circuit=e}async init(){typeof pa=="function"&&await Promise.all([pa(),Al()])}async execute(e,n){await this.init();const r=await Eb(this.circuit,e,n),s=r[0].witness,{return_value:i}=n6(this.circuit.abi,s);return{witness:Gd(r),returnValue:i}}}function*Ab(){const t=[1,1,1,2,4,8,16,32,64];let e=0;for(;;)yield t[Math.min(e++,t.length-1)]}function*kb(t){for(const e of t)yield e}async function vb(t,e=Ab()){for(;;)try{return await t()}catch(n){const r=e.next().value;if(r===void 0)throw n;await new Promise(s=>setTimeout(s,r*1e3));continue}}const va="https://crs.aztec-cdn.foundation",Ca="https://crs.aztec-labs.com";async function Sa(t,e,n){try{const r=await fetch(t,n);if(r.ok||r.status===206)return r;throw new Error(`HTTP ${r.status}`)}catch{return await fetch(e,n)}}class q1{numPoints;data;g2Data;constructor(e){this.numPoints=e}async init(){await this.downloadG1Data(),await this.downloadG2Data()}async streamG1Data(){return(await this.fetchG1Data()).body}async streamG2Data(){return(await this.fetchG2Data()).body}async downloadG1Data(){const e=await this.fetchG1Data();return this.data=new Uint8Array(await e.arrayBuffer())}async downloadG2Data(){const e=await this.fetchG2Data();return this.g2Data=new Uint8Array(await e.arrayBuffer())}getG1Data(){return this.data}getG2Data(){return this.g2Data}async fetchG1Data(){if(this.numPoints===0)return new Response(new Uint8Array([]));const n={headers:{Range:`bytes=0-${this.numPoints*32-1}`},cache:"force-cache"};return await Sa(`${va}/g1_compressed.dat`,`${Ca}/g1_compressed.dat`,n)}async fetchG2Data(){const e={cache:"force-cache"};return await vb(()=>Sa(`${va}/g2.dat`,`${Ca}/g2.dat`,e),kb([5,5,5]))}}class Cb{numPoints;data;constructor(e){this.numPoints=e}async init(){await this.downloadG1Data()}async downloadG1Data(){const e=await this.fetchG1Data();return this.data=new Uint8Array(await e.arrayBuffer())}async streamG1Data(){return(await this.fetchG1Data()).body}getG1Data(){return this.data}async fetchG1Data(){if(this.numPoints===0)return new Response(new Uint8Array([]));const n={headers:{Range:`bytes=0-${this.numPoints*64-1}`},cache:"force-cache"};return await Sa(`${va}/grumpkin_g1.dat`,`${Ca}/grumpkin_g1.dat`,n)}}function po(t){return new Promise((e,n)=>{t.oncomplete=t.onsuccess=()=>e(t.result),t.onabort=t.onerror=()=>n(t.error)})}function Sb(t,e){let n;const r=()=>{if(n)return n;const s=indexedDB.open(t);return s.onupgradeneeded=()=>s.result.createObjectStore(e),n=po(s),n.then(i=>{i.onclose=()=>n=void 0},()=>{n=void 0}),n};return(s,i)=>r().then(a=>i(a.transaction(e,s).objectStore(e)))}let qi;function hf(){return qi||(qi=Sb("keyval-store","keyval")),qi}function Pa(t,e=hf()){return e("readonly",n=>po(n.get(t)))}function Ba(t,e,n=hf()){return n("readwrite",r=>(r.put(e,t),po(r.transaction)))}class _o{numPoints;g1Data;g2Data;constructor(e){this.numPoints=e}static async new(e){const n=new _o(e);return await n.init(),n}async init(){const e=await Pa("g2Data"),n=await Pa("g1Data"),r=this.numPoints*64;if(n&&n.length>=r)this.g1Data=n;else{const s=new q1(this.numPoints);this.g1Data=await s.downloadG1Data()}if(e)this.g2Data=e;else{const s=new q1(this.numPoints);this.g2Data=await s.downloadG2Data(),await Ba("g2Data",this.g2Data)}}getG1Data(){return this.g1Data}async cacheUncompressed(e){await Ba("g1Data",e)}getG2Data(){return this.g2Data}}class mo{numPoints;g1Data;constructor(e){this.numPoints=e}static async new(e){const n=new mo(e);return await n.init(),n}async init(){const e=await Pa("grumpkinG1Data"),n=new Cb(this.numPoints),r=this.numPoints*64;!e||e.length<r?(this.g1Data=await n.downloadG1Data(),await Ba("grumpkinG1Data",this.g1Data)):this.g1Data=e}getG1Data(){return this.g1Data}}var Ra;try{Ra=new TextDecoder}catch{}var W,Vt,E=0,we={},le,vn,yt=0,Dt=0,Ke,sn,ft=[],oe,K1={useRecords:!1,mapsAsObjects:!0};class bf{}const pf=new bf;pf.name="MessagePack 0xC1";var Pn=!1,W1=2,Pb;class Gr{constructor(e){e&&(e.useRecords===!1&&e.mapsAsObjects===void 0&&(e.mapsAsObjects=!0),e.sequential&&e.trusted!==!1&&(e.trusted=!0,!e.structures&&e.useRecords!=!1&&(e.structures=[],e.maxSharedStructures||(e.maxSharedStructures=0))),e.structures?e.structures.sharedLength=e.structures.length:e.getStructures&&((e.structures=[]).uninitialized=!0,e.structures.sharedLength=0),e.int64AsNumber&&(e.int64AsType="number")),Object.assign(this,e)}unpack(e,n){if(W)return xf(()=>(Ta(),this?this.unpack(e,n):Gr.prototype.unpack.call(K1,e,n)));!e.buffer&&e.constructor===ArrayBuffer&&(e=typeof qt<"u"?qt.from(e):new Uint8Array(e)),typeof n=="object"?(Vt=n.end||e.length,E=n.start||0):(E=0,Vt=n>-1?n:e.length),Dt=0,vn=null,Ke=null,W=e;try{oe=e.dataView||(e.dataView=new DataView(e.buffer,e.byteOffset,e.byteLength))}catch(r){throw W=null,e instanceof Uint8Array?r:new Error("Source must be a Uint8Array or Buffer but was a "+(e&&typeof e=="object"?e.constructor.name:typeof e))}if(this instanceof Gr){if(we=this,this.structures)return le=this.structures,ds(n);(!le||le.length>0)&&(le=[])}else we=K1,(!le||le.length>0)&&(le=[]);return ds(n)}unpackMultiple(e,n){let r,s=0;try{Pn=!0;let i=e.length,a=this?this.unpack(e,i):oi.unpack(e,i);if(n){if(n(a,s,E)===!1)return;for(;E<i;)if(s=E,n(ds(),s,E)===!1)return}else{for(r=[a];E<i;)s=E,r.push(ds());return r}}catch(i){throw i.lastPosition=s,i.values=r,i}finally{Pn=!1,Ta()}}_mergeStructures(e,n){e=e||[],Object.isFrozen(e)&&(e=e.map(r=>r.slice(0)));for(let r=0,s=e.length;r<s;r++){let i=e[r];i&&(i.isShared=!0,r>=32&&(i.highByte=r-32>>5))}e.sharedLength=e.length;for(let r in n||[])if(r>=0){let s=e[r],i=n[r];i&&(s&&((e.restoreStructures||(e.restoreStructures=[]))[r]=s),e[r]=i)}return this.structures=e}decode(e,n){return this.unpack(e,n)}}function ds(t){try{if(!we.trusted&&!Pn){let n=le.sharedLength||0;n<le.length&&(le.length=n)}let e;if(we.randomAccessStructure&&W[E]<64&&W[E]>=32&&Pb||(e=De()),Ke&&(E=Ke.postBundlePosition,Ke=null),Pn&&(le.restoreStructures=null),E==Vt)le&&le.restoreStructures&&Q1(),le=null,W=null,sn&&(sn=null);else{if(E>Vt)throw new Error("Unexpected end of MessagePack data");if(!Pn){let n;try{n=JSON.stringify(e,(r,s)=>typeof s=="bigint"?`${s}n`:s).slice(0,100)}catch(r){n="(JSON view not available "+r+")"}throw new Error("Data read, but end of buffer not reached "+n)}}return e}catch(e){throw le&&le.restoreStructures&&Q1(),Ta(),(e instanceof RangeError||e.message.startsWith("Unexpected end of buffer")||E>Vt)&&(e.incomplete=!0),e}}function Q1(){for(let t in le.restoreStructures)le[t]=le.restoreStructures[t];le.restoreStructures=null}function De(){let t=W[E++];if(t<160)if(t<128){if(t<64)return t;{let e=le[t&63]||we.getStructures&&_f()[t&63];return e?(e.read||(e.read=go(e,t&63)),e.read()):t}}else if(t<144)if(t-=128,we.mapsAsObjects){let e={};for(let n=0;n<t;n++){let r=gf();r==="__proto__"&&(r="__proto_"),e[r]=De()}return e}else{let e=new Map;for(let n=0;n<t;n++)e.set(De(),De());return e}else{t-=144;let e=new Array(t);for(let n=0;n<t;n++)e[n]=De();return we.freezeData?Object.freeze(e):e}else if(t<192){let e=t-160;if(Dt>=E)return vn.slice(E-yt,(E+=e)-yt);if(Dt==0&&Vt<140){let n=e<16?yo(e):mf(e);if(n!=null)return n}return Fa(e)}else{let e;switch(t){case 192:return null;case 193:return Ke?(e=De(),e>0?Ke[1].slice(Ke.position1,Ke.position1+=e):Ke[0].slice(Ke.position0,Ke.position0-=e)):pf;case 194:return!1;case 195:return!0;case 196:if(e=W[E++],e===void 0)throw new Error("Unexpected end of buffer");return Ki(e);case 197:return e=oe.getUint16(E),E+=2,Ki(e);case 198:return e=oe.getUint32(E),E+=4,Ki(e);case 199:return Tn(W[E++]);case 200:return e=oe.getUint16(E),E+=2,Tn(e);case 201:return e=oe.getUint32(E),E+=4,Tn(e);case 202:if(e=oe.getFloat32(E),we.useFloat32>2){let n=wo[(W[E]&127)<<1|W[E+1]>>7];return E+=4,(n*e+(e>0?.5:-.5)>>0)/n}return E+=4,e;case 203:return e=oe.getFloat64(E),E+=8,e;case 204:return W[E++];case 205:return e=oe.getUint16(E),E+=2,e;case 206:return e=oe.getUint32(E),E+=4,e;case 207:return we.int64AsType==="number"?(e=oe.getUint32(E)*4294967296,e+=oe.getUint32(E+4)):we.int64AsType==="string"?e=oe.getBigUint64(E).toString():we.int64AsType==="auto"?(e=oe.getBigUint64(E),e<=BigInt(2)<<BigInt(52)&&(e=Number(e))):e=oe.getBigUint64(E),E+=8,e;case 208:return oe.getInt8(E++);case 209:return e=oe.getInt16(E),E+=2,e;case 210:return e=oe.getInt32(E),E+=4,e;case 211:return we.int64AsType==="number"?(e=oe.getInt32(E)*4294967296,e+=oe.getUint32(E+4)):we.int64AsType==="string"?e=oe.getBigInt64(E).toString():we.int64AsType==="auto"?(e=oe.getBigInt64(E),e>=BigInt(-2)<<BigInt(52)&&e<=BigInt(2)<<BigInt(52)&&(e=Number(e))):e=oe.getBigInt64(E),E+=8,e;case 212:if(e=W[E++],e==114)return X1(W[E++]&63);{let n=ft[e];if(n)return n.read?(E++,n.read(De())):n.noBuffer?(E++,n()):n(W.subarray(E,++E));throw new Error("Unknown extension "+e)}case 213:return e=W[E],e==114?(E++,X1(W[E++]&63,W[E++])):Tn(2);case 214:return Tn(4);case 215:return Tn(8);case 216:return Tn(16);case 217:return e=W[E++],Dt>=E?vn.slice(E-yt,(E+=e)-yt):Rb(e);case 218:return e=oe.getUint16(E),E+=2,Dt>=E?vn.slice(E-yt,(E+=e)-yt):Fb(e);case 219:return e=oe.getUint32(E),E+=4,Dt>=E?vn.slice(E-yt,(E+=e)-yt):Tb(e);case 220:return e=oe.getUint16(E),E+=2,Z1(e);case 221:return e=oe.getUint32(E),E+=4,Z1(e);case 222:return e=oe.getUint16(E),E+=2,J1(e);case 223:return e=oe.getUint32(E),E+=4,J1(e);default:if(t>=224)return t-256;if(t===void 0){let n=new Error("Unexpected end of MessagePack data");throw n.incomplete=!0,n}throw new Error("Unknown MessagePack token "+t)}}}const Bb=/^[a-zA-Z_$][a-zA-Z\d_$]*$/;function go(t,e){function n(){if(n.count++>W1){let s;try{s=t.read=new Function("r","return function(){return "+(we.freezeData?"Object.freeze":"")+"({"+t.map(i=>i==="__proto__"?"__proto_:r()":Bb.test(i)?i+":r()":"["+JSON.stringify(i)+"]:r()").join(",")+"})}")(De)}catch{return W1=1/0,n()}return t.read0=s,t.highByte===0&&(t.read=j1(e,t.read)),s()}let r={};for(let s=0,i=t.length;s<i;s++){let a=t[s];a==="__proto__"&&(a="__proto_"),r[a]=De()}return we.freezeData?Object.freeze(r):r}return n.count=0,t.read0=n,t.highByte===0?j1(e,n):n}const j1=(t,e)=>function(){let n=W[E++];if(n===0)return e();let r=t<32?-(t+(n<<5)):t+(n<<5),s=le[r]||_f()[r];if(!s)throw new Error("Record id is not defined for "+r);return s.read||(s.read=go(s,t)),s.read()};function _f(){let t=xf(()=>(W=null,we.getStructures()));return le=we._mergeStructures(t,le)}var Fa=j0,Rb=j0,Fb=j0,Tb=j0;function j0(t){let e;if(t<16&&(e=yo(t)))return e;if(t>64&&Ra)return Ra.decode(W.subarray(E,E+=t));const n=E+t,r=[];for(e="";E<n;){const s=W[E++];if(!(s&128))r.push(s);else if((s&224)===192){const i=W[E++]&63,a=(s&31)<<6|i;a<128?r.push(65533):r.push(a)}else if((s&240)===224){const i=W[E++]&63,a=W[E++]&63,o=(s&31)<<12|i<<6|a;o<2048||o>=55296&&o<=57343?r.push(65533):r.push(o)}else if((s&248)===240){const i=W[E++]&63,a=W[E++]&63,o=W[E++]&63;let c=(s&7)<<18|i<<12|a<<6|o;c<65536||c>1114111?r.push(65533):(c>65535&&(c-=65536,r.push(c>>>10&1023|55296),c=56320|c&1023),r.push(c))}else r.push(65533);r.length>=4096&&(e+=Ve.apply(String,r),r.length=0)}return r.length>0&&(e+=Ve.apply(String,r)),e}function Z1(t){let e=new Array(t);for(let n=0;n<t;n++)e[n]=De();return we.freezeData?Object.freeze(e):e}function J1(t){if(we.mapsAsObjects){let e={};for(let n=0;n<t;n++){let r=gf();r==="__proto__"&&(r="__proto_"),e[r]=De()}return e}else{let e=new Map;for(let n=0;n<t;n++)e.set(De(),De());return e}}var Ve=String.fromCharCode;function mf(t){let e=E,n=new Array(t);for(let r=0;r<t;r++){const s=W[E++];if((s&128)>0){E=e;return}n[r]=s}return Ve.apply(String,n)}function yo(t){if(t<4)if(t<2){if(t===0)return"";{let e=W[E++];if((e&128)>1){E-=1;return}return Ve(e)}}else{let e=W[E++],n=W[E++];if((e&128)>0||(n&128)>0){E-=2;return}if(t<3)return Ve(e,n);let r=W[E++];if((r&128)>0){E-=3;return}return Ve(e,n,r)}else{let e=W[E++],n=W[E++],r=W[E++],s=W[E++];if((e&128)>0||(n&128)>0||(r&128)>0||(s&128)>0){E-=4;return}if(t<6){if(t===4)return Ve(e,n,r,s);{let i=W[E++];if((i&128)>0){E-=5;return}return Ve(e,n,r,s,i)}}else if(t<8){let i=W[E++],a=W[E++];if((i&128)>0||(a&128)>0){E-=6;return}if(t<7)return Ve(e,n,r,s,i,a);let o=W[E++];if((o&128)>0){E-=7;return}return Ve(e,n,r,s,i,a,o)}else{let i=W[E++],a=W[E++],o=W[E++],c=W[E++];if((i&128)>0||(a&128)>0||(o&128)>0||(c&128)>0){E-=8;return}if(t<10){if(t===8)return Ve(e,n,r,s,i,a,o,c);{let l=W[E++];if((l&128)>0){E-=9;return}return Ve(e,n,r,s,i,a,o,c,l)}}else if(t<12){let l=W[E++],f=W[E++];if((l&128)>0||(f&128)>0){E-=10;return}if(t<11)return Ve(e,n,r,s,i,a,o,c,l,f);let h=W[E++];if((h&128)>0){E-=11;return}return Ve(e,n,r,s,i,a,o,c,l,f,h)}else{let l=W[E++],f=W[E++],h=W[E++],p=W[E++];if((l&128)>0||(f&128)>0||(h&128)>0||(p&128)>0){E-=12;return}if(t<14){if(t===12)return Ve(e,n,r,s,i,a,o,c,l,f,h,p);{let _=W[E++];if((_&128)>0){E-=13;return}return Ve(e,n,r,s,i,a,o,c,l,f,h,p,_)}}else{let _=W[E++],y=W[E++];if((_&128)>0||(y&128)>0){E-=14;return}if(t<15)return Ve(e,n,r,s,i,a,o,c,l,f,h,p,_,y);let g=W[E++];if((g&128)>0){E-=15;return}return Ve(e,n,r,s,i,a,o,c,l,f,h,p,_,y,g)}}}}}function $1(){let t=W[E++],e;if(t<192)e=t-160;else switch(t){case 217:e=W[E++];break;case 218:e=oe.getUint16(E),E+=2;break;case 219:e=oe.getUint32(E),E+=4;break;default:throw new Error("Expected string")}return j0(e)}function Ki(t){return we.copyBuffers?Uint8Array.prototype.slice.call(W,E,E+=t):W.subarray(E,E+=t)}function Tn(t){let e=W[E++];if(ft[e]){let n;return ft[e](W.subarray(E,n=E+=t),r=>{E=r;try{return De()}finally{E=n}})}else throw new Error("Unknown extension type "+e)}var Y1=new Array(4096);function gf(){let t=W[E++];if(t>=160&&t<192){if(t=t-160,Dt>=E)return vn.slice(E-yt,(E+=t)-yt);if(!(Dt==0&&Vt<180))return Fa(t)}else return E--,yf(De());let e=(t<<5^(t>1?oe.getUint16(E):t>0?W[E]:0))&4095,n=Y1[e],r=E,s=E+t-3,i,a=0;if(n&&n.bytes==t){for(;r<s;){if(i=oe.getUint32(r),i!=n[a++]){r=1879048192;break}r+=4}for(s+=3;r<s;)if(i=W[r++],i!=n[a++]){r=1879048192;break}if(r===s)return E=r,n.string;s-=3,r=E}for(n=[],Y1[e]=n,n.bytes=t;r<s;)i=oe.getUint32(r),n.push(i),r+=4;for(s+=3;r<s;)i=W[r++],n.push(i);let o=t<16?yo(t):mf(t);return o!=null?n.string=o:n.string=Fa(t)}function yf(t){if(typeof t=="string")return t;if(typeof t=="number"||typeof t=="boolean"||typeof t=="bigint")return t.toString();if(t==null)return t+"";if(we.allowArraysInMapKeys&&Array.isArray(t)&&t.flat().every(e=>["string","number","boolean","bigint"].includes(typeof e)))return t.flat().toString();throw new Error(`Invalid property type for record: ${typeof t}`)}const X1=(t,e)=>{let n=De().map(yf),r=t;e!==void 0&&(t=t<32?-((e<<5)+t):(e<<5)+t,n.highByte=e);let s=le[t];return s&&(s.isShared||Pn)&&((le.restoreStructures||(le.restoreStructures=[]))[t]=s),le[t]=n,n.read=go(n,r),(n.read0||n.read)()};ft[0]=()=>{};ft[0].noBuffer=!0;ft[66]=t=>{let e=t.byteLength%8||8,n=BigInt(t[0]&128?t[0]-256:t[0]);for(let r=1;r<e;r++)n<<=BigInt(8),n+=BigInt(t[r]);if(t.byteLength!==e){let r=new DataView(t.buffer,t.byteOffset,t.byteLength),s=(i,a)=>{let o=a-i;if(o<=40){let h=r.getBigUint64(i);for(let p=i+8;p<a;p+=8)h<<=BigInt(64),h|=r.getBigUint64(p);return h}let c=i+(o>>4<<3),l=s(i,c),f=s(c,a);return l<<BigInt((a-c)*8)|f};n=n<<BigInt((r.byteLength-e)*8)|s(e,r.byteLength)}return n};let ec={Error,EvalError,RangeError,ReferenceError,SyntaxError,TypeError,URIError,AggregateError:typeof AggregateError=="function"?AggregateError:null};ft[101]=()=>{let t=De();if(!ec[t[0]]){let e=Error(t[1],{cause:t[2]});return e.name=t[0],e}return ec[t[0]](t[1],{cause:t[2]})};ft[105]=t=>{if(we.structuredClone===!1)throw new Error("Structured clone extension is disabled");let e=oe.getUint32(E-4);sn||(sn=new Map);let n=W[E],r;n>=144&&n<160||n==220||n==221?r=[]:n>=128&&n<144||n==222||n==223?r=new Map:(n>=199&&n<=201||n>=212&&n<=216)&&W[E+1]===115?r=new Set:r={};let s={target:r};sn.set(e,s);let i=De();if(s.used)Object.assign(r,i);else return s.target=i;if(r instanceof Map)for(let[a,o]of i.entries())r.set(a,o);if(r instanceof Set)for(let a of Array.from(i))r.add(a);return r};ft[112]=t=>{if(we.structuredClone===!1)throw new Error("Structured clone extension is disabled");let e=oe.getUint32(E-4),n=sn.get(e);return n.used=!0,n.target};ft[115]=()=>new Set(De());const wf=["Int8","Uint8","Uint8Clamped","Int16","Uint16","Int32","Uint32","Float32","Float64","BigInt64","BigUint64"].map(t=>t+"Array");let Ib=typeof globalThis=="object"?globalThis:window;ft[116]=t=>{let e=t[0],n=Uint8Array.prototype.slice.call(t,1).buffer,r=wf[e];if(!r){if(e===16)return n;if(e===17)return new DataView(n);throw new Error("Could not find typed array for code "+e)}return new Ib[r](n)};ft[120]=()=>{let t=De();return new RegExp(t[0],t[1])};const Nb=[];ft[98]=t=>{let e=(t[0]<<24)+(t[1]<<16)+(t[2]<<8)+t[3],n=E;return E+=e-t.length,Ke=Nb,Ke=[$1(),$1()],Ke.position0=0,Ke.position1=0,Ke.postBundlePosition=E,E=n,De()};ft[255]=t=>t.length==4?new Date((t[0]*16777216+(t[1]<<16)+(t[2]<<8)+t[3])*1e3):t.length==8?new Date(((t[0]<<22)+(t[1]<<14)+(t[2]<<6)+(t[3]>>2))/1e6+((t[3]&3)*4294967296+t[4]*16777216+(t[5]<<16)+(t[6]<<8)+t[7])*1e3):t.length==12?new Date(((t[0]<<24)+(t[1]<<16)+(t[2]<<8)+t[3])/1e6+((t[4]&128?-281474976710656:0)+t[6]*1099511627776+t[7]*4294967296+t[8]*16777216+(t[9]<<16)+(t[10]<<8)+t[11])*1e3):new Date("invalid");function xf(t){let e=Vt,n=E,r=yt,s=Dt,i=vn,a=sn,o=Ke,c=new Uint8Array(W.slice(0,Vt)),l=le,f=le.slice(0,le.length),h=we,p=Pn,_=t();return Vt=e,E=n,yt=r,Dt=s,vn=i,sn=a,Ke=o,W=c,Pn=p,le=l,le.splice(0,le.length,...f),we=h,oe=new DataView(W.buffer,W.byteOffset,W.byteLength),_}function Ta(){W=null,sn=null,le=null}const wo=new Array(147);for(let t=0;t<256;t++)wo[t]=+("1e"+Math.floor(45.15-t*.30103));const Hb=Gr;var oi=new Gr({useRecords:!1});oi.unpack;oi.unpackMultiple;oi.unpack;let Ob=new Float32Array(1);new Uint8Array(Ob.buffer,0,4);let Rs;try{Rs=new TextEncoder}catch{}let Ia,Na;const Vr=typeof qt<"u",hs=Vr?function(t){return qt.allocUnsafeSlow(t)}:Uint8Array,Ef=Vr?qt:Uint8Array,tc=Vr?4294967296:2144337920;let P,o0,ye,A=0,Ye,Ce=null,Db;const Ub=21760,Lb=/[\u0080-\uFFFF]/,gr=Symbol("record-id");class Af extends Gr{constructor(e){super(e),this.offset=0;let n,r,s,i,a=Ef.prototype.utf8Write?function(k,z){return P.utf8Write(k,z,P.byteLength-z)}:Rs&&Rs.encodeInto?function(k,z){return Rs.encodeInto(k,P.subarray(z)).written}:!1,o=this;e||(e={});let c=e&&e.sequential,l=e.structures||e.saveStructures,f=e.maxSharedStructures;if(f==null&&(f=l?32:0),f>8160)throw new Error("Maximum maxSharedStructure is 8160");e.structuredClone&&e.moreTypes==null&&(this.moreTypes=!0);let h=e.maxOwnStructures;h==null&&(h=l?32:64),!this.structures&&e.useRecords!=!1&&(this.structures=[]);let p=f>32||h+f>64,_=f+64,y=f+h+64;if(y>8256)throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");let g=[],C=0,S=0;this.pack=this.encode=function(k,z){if(P||(P=new hs(8192),ye=P.dataView||(P.dataView=new DataView(P.buffer,0,8192)),A=0),Ye=P.length-10,Ye-A<2048?(P=new hs(P.length),ye=P.dataView||(P.dataView=new DataView(P.buffer,0,P.length)),Ye=P.length-10,A=0):A=A+7&2147483640,n=A,z&Kb&&(A+=z&255),i=o.structuredClone?new Map:null,o.bundleStrings&&typeof k!="string"?(Ce=[],Ce.size=1/0):Ce=null,s=o.structures,s){s.uninitialized&&(s=o._mergeStructures(o.getStructures()));let B=s.sharedLength||0;if(B>f)throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to "+s.sharedLength);if(!s.transitions){s.transitions=Object.create(null);for(let T=0;T<B;T++){let Q=s[T];if(!Q)continue;let K,Z=s.transitions;for(let te=0,ne=Q.length;te<ne;te++){let He=Q[te];K=Z[He],K||(K=Z[He]=Object.create(null)),Z=K}Z[gr]=T+64}this.lastNamedStructuresLength=B}c||(s.nextId=B+64)}r&&(r=!1);let v;try{o.randomAccessStructure&&!o.readOnlyStructures&&k&&typeof k=="object"?k.constructor===Object?he(k):k.constructor!==Map&&!Array.isArray(k)&&!Na.some(T=>k instanceof T)?he(k.toJSON?k.toJSON():k):R(k):R(k);let B=Ce;if(Ce&&rc(n,R,0),i&&i.idsToInsert){let T=i.idsToInsert.sort((te,ne)=>te.offset>ne.offset?1:-1),Q=T.length,K=-1;for(;B&&Q>0;){let te=T[--Q].offset+n;te<B.stringsPosition+n&&K===-1&&(K=0),te>B.position+n?K>=0&&(K+=6):(K>=0&&(ye.setUint32(B.position+n,ye.getUint32(B.position+n)+K),K=-1),B=B.previous,Q++)}K>=0&&B&&ye.setUint32(B.position+n,ye.getUint32(B.position+n)+K),A+=T.length*6,A>Ye&&q(A),o.offset=A;let Z=Mb(P.subarray(n,A),T);return i=null,Z}return o.offset=A,z&Vb?(P.start=n,P.end=A,P):P.subarray(n,A)}catch(B){throw v=B,B}finally{if(s&&(D(),r&&o.saveStructures)){let B=s.sharedLength||0,T=P.subarray(n,A),Q=zb(s,o);if(!v)return o.saveStructures(Q,Q.isCompatible)===!1?(s.uninitialized=!0,o.pack(k,z)):(o.lastNamedStructuresLength=B,P.length>1073741824&&(P=null),T)}P.length>1073741824&&(P=null),z&qb&&(A=n)}};const D=()=>{S<10&&S++;let k=s.sharedLength||0;if(s.length>k&&!c&&(s.length=k),C>1e4)s.transitions=null,S=0,C=0,g.length>0&&(g=[]);else if(g.length>0&&!c){for(let z=0,v=g.length;z<v;z++)g[z][gr]=0;g=[]}},N=k=>{var z=k.length;z<16?P[A++]=144|z:z<65536?(P[A++]=220,P[A++]=z>>8,P[A++]=z&255):(P[A++]=221,ye.setUint32(A,z),A+=4);for(let v=0;v<z;v++)R(k[v])},R=k=>{A>Ye&&(P=q(A));var z=typeof k,v;if(z==="string"){let B=k.length;if(Ce&&B>=4&&B<4096){if((Ce.size+=B)>Ub){let Z,te=(Ce[0]?Ce[0].length*3+Ce[1].length:0)+10;A+te>Ye&&(P=q(A+te));let ne;Ce.position?(ne=Ce,P[A]=200,A+=3,P[A++]=98,Z=A-n,A+=4,rc(n,R,0),ye.setUint16(Z+n-3,A-n-Z)):(P[A++]=214,P[A++]=98,Z=A-n,A+=4),Ce=["",""],Ce.previous=ne,Ce.size=0,Ce.position=Z}let K=Lb.test(k);Ce[K?0:1]+=k,P[A++]=193,R(K?-B:B);return}let T;B<32?T=1:B<256?T=2:B<65536?T=3:T=5;let Q=B*3;if(A+Q>Ye&&(P=q(A+Q)),B<64||!a){let K,Z,te,ne=A+T;for(K=0;K<B;K++)Z=k.charCodeAt(K),Z<128?P[ne++]=Z:Z<2048?(P[ne++]=Z>>6|192,P[ne++]=Z&63|128):(Z&64512)===55296&&((te=k.charCodeAt(K+1))&64512)===56320?(Z=65536+((Z&1023)<<10)+(te&1023),K++,P[ne++]=Z>>18|240,P[ne++]=Z>>12&63|128,P[ne++]=Z>>6&63|128,P[ne++]=Z&63|128):(P[ne++]=Z>>12|224,P[ne++]=Z>>6&63|128,P[ne++]=Z&63|128);v=ne-A-T}else v=a(k,A+T);v<32?P[A++]=160|v:v<256?(T<2&&P.copyWithin(A+2,A+1,A+1+v),P[A++]=217,P[A++]=v):v<65536?(T<3&&P.copyWithin(A+3,A+2,A+2+v),P[A++]=218,P[A++]=v>>8,P[A++]=v&255):(T<5&&P.copyWithin(A+5,A+3,A+3+v),P[A++]=219,ye.setUint32(A,v),A+=4),A+=v}else if(z==="number")if(k>>>0===k)k<32||k<128&&this.useRecords===!1||k<64&&!this.randomAccessStructure?P[A++]=k:k<256?(P[A++]=204,P[A++]=k):k<65536?(P[A++]=205,P[A++]=k>>8,P[A++]=k&255):(P[A++]=206,ye.setUint32(A,k),A+=4);else if(k>>0===k)k>=-32?P[A++]=256+k:k>=-128?(P[A++]=208,P[A++]=k+256):k>=-32768?(P[A++]=209,ye.setInt16(A,k),A+=2):(P[A++]=210,ye.setInt32(A,k),A+=4);else{let B;if((B=this.useFloat32)>0&&k<4294967296&&k>=-2147483648){P[A++]=202,ye.setFloat32(A,k);let T;if(B<4||(T=k*wo[(P[A]&127)<<1|P[A+1]>>7])>>0===T){A+=4;return}else A--}P[A++]=203,ye.setFloat64(A,k),A+=8}else if(z==="object"||z==="function")if(!k)P[A++]=192;else{if(i){let T=i.get(k);if(T){if(!T.id){let Q=i.idsToInsert||(i.idsToInsert=[]);T.id=Q.push(T)}P[A++]=214,P[A++]=112,ye.setUint32(A,T.id),A+=4;return}else i.set(k,{offset:A-n})}let B=k.constructor;if(B===Object)L(k);else if(B===Array)N(k);else if(B===Map)if(this.mapAsEmptyObject)P[A++]=128;else{v=k.size,v<16?P[A++]=128|v:v<65536?(P[A++]=222,P[A++]=v>>8,P[A++]=v&255):(P[A++]=223,ye.setUint32(A,v),A+=4);for(let[T,Q]of k)R(T),R(Q)}else{for(let T=0,Q=Ia.length;T<Q;T++){let K=Na[T];if(k instanceof K){let Z=Ia[T];if(Z.write){Z.type&&(P[A++]=212,P[A++]=Z.type,P[A++]=0);let me=Z.write.call(this,k);me===k?Array.isArray(k)?N(k):L(k):R(me);return}let te=P,ne=ye,He=A;P=null;let ae;try{ae=Z.pack.call(this,k,me=>(P=te,te=null,A+=me,A>Ye&&q(A),{target:P,targetView:ye,position:A-me}),R)}finally{te&&(P=te,ye=ne,A=He,Ye=P.length-10)}ae&&(ae.length+A>Ye&&q(ae.length+A),A=nc(ae,P,A,Z.type));return}}if(Array.isArray(k))N(k);else{if(k.toJSON){const T=k.toJSON();if(T!==k)return R(T)}if(z==="function")return R(this.writeFunction&&this.writeFunction(k));L(k)}}}else if(z==="boolean")P[A++]=k?195:194;else if(z==="bigint"){if(k<9223372036854776e3&&k>=-9223372036854776e3)P[A++]=211,ye.setBigInt64(A,k);else if(k<18446744073709552e3&&k>0)P[A++]=207,ye.setBigUint64(A,k);else if(this.largeBigIntToFloat)P[A++]=203,ye.setFloat64(A,Number(k));else{if(this.largeBigIntToString)return R(k.toString());if(this.useBigIntExtension||this.moreTypes){let B=k<0?BigInt(-1):BigInt(0),T;if(k>>BigInt(65536)===B){let Q=BigInt(18446744073709552e3)-BigInt(1),K=[];for(;K.push(k&Q),k>>BigInt(63)!==B;)k>>=BigInt(64);T=new Uint8Array(new BigUint64Array(K).buffer),T.reverse()}else{let Q=k<0,K=(Q?~k:k).toString(16);if(K.length%2?K="0"+K:parseInt(K.charAt(0),16)>=8&&(K="00"+K),Vr)T=qt.from(K,"hex");else{T=new Uint8Array(K.length/2);for(let Z=0;Z<T.length;Z++)T[Z]=parseInt(K.slice(Z*2,Z*2+2),16)}if(Q)for(let Z=0;Z<T.length;Z++)T[Z]=~T[Z]}T.length+A>Ye&&q(T.length+A),A=nc(T,P,A,66);return}else throw new RangeError(k+" was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")}A+=8}else if(z==="undefined")this.encodeUndefinedAsNil?P[A++]=192:(P[A++]=212,P[A++]=0,P[A++]=0);else throw new Error("Unknown type: "+z)},M=this.variableMapSize||this.coercibleKeyAsNumber||this.skipValues?k=>{let z;if(this.skipValues){z=[];for(let T in k)(typeof k.hasOwnProperty!="function"||k.hasOwnProperty(T))&&!this.skipValues.includes(k[T])&&z.push(T)}else z=Object.keys(k);let v=z.length;v<16?P[A++]=128|v:v<65536?(P[A++]=222,P[A++]=v>>8,P[A++]=v&255):(P[A++]=223,ye.setUint32(A,v),A+=4);let B;if(this.coercibleKeyAsNumber)for(let T=0;T<v;T++){B=z[T];let Q=Number(B);R(isNaN(Q)?B:Q),R(k[B])}else for(let T=0;T<v;T++)R(B=z[T]),R(k[B])}:k=>{P[A++]=222;let z=A-n;A+=2;let v=0;for(let B in k)(typeof k.hasOwnProperty!="function"||k.hasOwnProperty(B))&&(R(B),R(k[B]),v++);if(v>65535)throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');P[z+++n]=v>>8,P[z+n]=v&255},G=this.useRecords===!1?M:e.progressiveRecords&&!p?k=>{let z,v=s.transitions||(s.transitions=Object.create(null)),B=A++-n,T;for(let Q in k)if(typeof k.hasOwnProperty!="function"||k.hasOwnProperty(Q)){if(z=v[Q],z)v=z;else{let K=Object.keys(k),Z=v;v=s.transitions;let te=0;for(let ne=0,He=K.length;ne<He;ne++){let ae=K[ne];z=v[ae],z||(z=v[ae]=Object.create(null),te++),v=z}B+n+1==A?(A--,V(v,K,te)):j(v,K,B,te),T=!0,v=Z[Q]}R(k[Q])}if(!T){let Q=v[gr];Q?P[B+n]=Q:j(v,Object.keys(k),B,0)}}:k=>{let z,v=s.transitions||(s.transitions=Object.create(null)),B=0;for(let Q in k)(typeof k.hasOwnProperty!="function"||k.hasOwnProperty(Q))&&(z=v[Q],z||(z=v[Q]=Object.create(null),B++),v=z);let T=v[gr];T?T>=96&&p?(P[A++]=((T-=96)&31)+96,P[A++]=T>>5):P[A++]=T:V(v,v.__keys__||Object.keys(k),B);for(let Q in k)(typeof k.hasOwnProperty!="function"||k.hasOwnProperty(Q))&&R(k[Q])},U=typeof this.useRecords=="function"&&this.useRecords,L=U?k=>{U(k)?G(k):M(k)}:G,q=k=>{let z;if(k>16777216){if(k-n>tc)throw new Error("Packed buffer would be larger than maximum buffer size");z=Math.min(tc,Math.round(Math.max((k-n)*(k>67108864?1.25:2),4194304)/4096)*4096)}else z=(Math.max(k-n<<2,P.length-1)>>12)+1<<12;let v=new hs(z);return ye=v.dataView||(v.dataView=new DataView(v.buffer,0,z)),k=Math.min(k,P.length),P.copy?P.copy(v,0,n,k):v.set(P.slice(n,k)),A-=n,n=0,Ye=v.length-10,P=v},V=(k,z,v)=>{let B=s.nextId;B||(B=64),B<_&&this.shouldShareStructure&&!this.shouldShareStructure(z)?(B=s.nextOwnId,B<y||(B=_),s.nextOwnId=B+1):(B>=y&&(B=_),s.nextId=B+1);let T=z.highByte=B>=96&&p?B-96>>5:-1;k[gr]=B,k.__keys__=z,s[B-64]=z,B<_?(z.isShared=!0,s.sharedLength=B-63,r=!0,T>=0?(P[A++]=(B&31)+96,P[A++]=T):P[A++]=B):(T>=0?(P[A++]=213,P[A++]=114,P[A++]=(B&31)+96,P[A++]=T):(P[A++]=212,P[A++]=114,P[A++]=B),v&&(C+=S*v),g.length>=h&&(g.shift()[gr]=0),g.push(k),R(z))},j=(k,z,v,B)=>{let T=P,Q=A,K=Ye,Z=n;P=o0,A=0,n=0,P||(o0=P=new hs(8192)),Ye=P.length-10,V(k,z,B),o0=P;let te=A;if(P=T,A=Q,Ye=K,n=Z,te>1){let ne=A+te-1;ne>Ye&&q(ne);let He=v+n;P.copyWithin(He+te,He+1,A),P.set(o0.slice(0,te),He),A=ne}else P[v+n]=o0[0]},he=k=>{let z=Db(k,P,n,A,s,q,(v,B,T)=>{if(T)return r=!0;A=B;let Q=P;return R(v),D(),Q!==P?{position:A,targetView:ye,target:P}:A},this);if(z===0)return L(k);A=z}}useBuffer(e){P=e,P.dataView||(P.dataView=new DataView(P.buffer,P.byteOffset,P.byteLength)),ye=P.dataView,A=0}set position(e){A=e}get position(){return A}clearSharedData(){this.structures&&(this.structures=[]),this.typedStructs&&(this.typedStructs=[])}}Na=[Date,Set,Error,RegExp,ArrayBuffer,Object.getPrototypeOf(Uint8Array.prototype).constructor,DataView,bf];Ia=[{pack(t,e,n){let r=t.getTime()/1e3;if((this.useTimestamp32||t.getMilliseconds()===0)&&r>=0&&r<4294967296){let{target:s,targetView:i,position:a}=e(6);s[a++]=214,s[a++]=255,i.setUint32(a,r)}else if(r>0&&r<4294967296){let{target:s,targetView:i,position:a}=e(10);s[a++]=215,s[a++]=255,i.setUint32(a,t.getMilliseconds()*4e6+(r/1e3/4294967296>>0)),i.setUint32(a+4,r)}else if(isNaN(r)){if(this.onInvalidDate)return e(0),n(this.onInvalidDate());let{target:s,targetView:i,position:a}=e(3);s[a++]=212,s[a++]=255,s[a++]=255}else{let{target:s,targetView:i,position:a}=e(15);s[a++]=199,s[a++]=12,s[a++]=255,i.setUint32(a,t.getMilliseconds()*1e6),i.setBigInt64(a+4,BigInt(Math.floor(r)))}}},{pack(t,e,n){if(this.setAsEmptyObject)return e(0),n({});let r=Array.from(t),{target:s,position:i}=e(this.moreTypes?3:0);this.moreTypes&&(s[i++]=212,s[i++]=115,s[i++]=0),n(r)}},{pack(t,e,n){let{target:r,position:s}=e(this.moreTypes?3:0);this.moreTypes&&(r[s++]=212,r[s++]=101,r[s++]=0),n([t.name,t.message,t.cause])}},{pack(t,e,n){let{target:r,position:s}=e(this.moreTypes?3:0);this.moreTypes&&(r[s++]=212,r[s++]=120,r[s++]=0),n([t.source,t.flags])}},{pack(t,e){this.moreTypes?Wi(t,16,e):Qi(Vr?qt.from(t):new Uint8Array(t),e)}},{pack(t,e){let n=t.constructor;n!==Ef&&this.moreTypes?Wi(t,wf.indexOf(n.name),e):Qi(t,e)}},{pack(t,e){this.moreTypes?Wi(t,17,e):Qi(Vr?qt.from(t):new Uint8Array(t),e)}},{pack(t,e){let{target:n,position:r}=e(1);n[r]=193}}];function Wi(t,e,n,r){let s=t.byteLength;if(s+1<256){var{target:i,position:a}=n(4+s);i[a++]=199,i[a++]=s+1}else if(s+1<65536){var{target:i,position:a}=n(5+s);i[a++]=200,i[a++]=s+1>>8,i[a++]=s+1&255}else{var{target:i,position:a,targetView:o}=n(7+s);i[a++]=201,o.setUint32(a,s+1),a+=4}i[a++]=116,i[a++]=e,t.buffer||(t=new Uint8Array(t)),i.set(new Uint8Array(t.buffer,t.byteOffset,t.byteLength),a)}function Qi(t,e){let n=t.byteLength;var r,s;if(n<256){var{target:r,position:s}=e(n+2);r[s++]=196,r[s++]=n}else if(n<65536){var{target:r,position:s}=e(n+3);r[s++]=197,r[s++]=n>>8,r[s++]=n&255}else{var{target:r,position:s,targetView:i}=e(n+5);r[s++]=198,i.setUint32(s,n),s+=4}r.set(t,s)}function nc(t,e,n,r){let s=t.length;switch(s){case 1:e[n++]=212;break;case 2:e[n++]=213;break;case 4:e[n++]=214;break;case 8:e[n++]=215;break;case 16:e[n++]=216;break;default:s<256?(e[n++]=199,e[n++]=s):s<65536?(e[n++]=200,e[n++]=s>>8,e[n++]=s&255):(e[n++]=201,e[n++]=s>>24,e[n++]=s>>16&255,e[n++]=s>>8&255,e[n++]=s&255)}return e[n++]=r,e.set(t,n),n+=s,n}function Mb(t,e){let n,r=e.length*6,s=t.length-r;for(;n=e.pop();){let i=n.offset,a=n.id;t.copyWithin(i+r,i,s),r-=6;let o=i+r;t[o++]=214,t[o++]=105,t[o++]=a>>24,t[o++]=a>>16&255,t[o++]=a>>8&255,t[o++]=a&255,s=i}return t}function rc(t,e,n){if(Ce.length>0){ye.setUint32(Ce.position+t,A+n-Ce.position-t),Ce.stringsPosition=A-t;let r=Ce;Ce=null,e(r[0]),e(r[1])}}function zb(t,e){return t.isCompatible=n=>{let r=!n||(e.lastNamedStructuresLength||0)===n.length;return r||e._mergeStructures(n),r},t}let kf=new Af({useRecords:!1});kf.pack;kf.pack;const Gb=Af,Vb=512,qb=1024,Kb=2048;class I extends Error{constructor(e){super(e),this.name="BBApiException",Error.captureStackTrace&&Error.captureStackTrace(this,I)}}function vf(t){if(t.name===void 0)throw new Error("Expected name in AvmStat deserialization");if(t.value_ms===void 0)throw new Error("Expected value_ms in AvmStat deserialization");return{name:t.name,valueMs:t.value_ms}}function Cf(t){if(t.bytes===void 0)throw new Error("Expected bytes in CircuitComputeVkResponse deserialization");if(t.fields===void 0)throw new Error("Expected fields in CircuitComputeVkResponse deserialization");if(t.hash===void 0)throw new Error("Expected hash in CircuitComputeVkResponse deserialization");return{bytes:t.bytes,fields:t.fields,hash:t.hash}}function Sf(t){if(t.hiding_oink_proof===void 0)throw new Error("Expected hiding_oink_proof in ChonkProof deserialization");if(t.merge_proof===void 0)throw new Error("Expected merge_proof in ChonkProof deserialization");if(t.eccvm_proof===void 0)throw new Error("Expected eccvm_proof in ChonkProof deserialization");if(t.ipa_proof===void 0)throw new Error("Expected ipa_proof in ChonkProof deserialization");if(t.joint_proof===void 0)throw new Error("Expected joint_proof in ChonkProof deserialization");return{hidingOinkProof:t.hiding_oink_proof,mergeProof:t.merge_proof,eccvmProof:t.eccvm_proof,ipaProof:t.ipa_proof,jointProof:t.joint_proof}}function Z0(t){if(t.x===void 0)throw new Error("Expected x in GrumpkinPoint deserialization");if(t.y===void 0)throw new Error("Expected y in GrumpkinPoint deserialization");return{x:t.x,y:t.y}}function xo(t){if(t.x===void 0)throw new Error("Expected x in Secp256k1Point deserialization");if(t.y===void 0)throw new Error("Expected y in Secp256k1Point deserialization");return{x:t.x,y:t.y}}function Pf(t){if(t.x===void 0)throw new Error("Expected x in Bn254G1Point deserialization");if(t.y===void 0)throw new Error("Expected y in Bn254G1Point deserialization");return{x:t.x,y:t.y}}function Wb(t){if(t.x===void 0)throw new Error("Expected x in Bn254G2Point deserialization");if(t.y===void 0)throw new Error("Expected y in Bn254G2Point deserialization");return{x:t.x,y:t.y}}function Bf(t){if(t.x===void 0)throw new Error("Expected x in Secp256r1Point deserialization");if(t.y===void 0)throw new Error("Expected y in Secp256r1Point deserialization");return{x:t.x,y:t.y}}function Qb(t){if(t.proof===void 0)throw new Error("Expected proof in AvmProveResponse deserialization");if(t.stats===void 0)throw new Error("Expected stats in AvmProveResponse deserialization");return{proof:t.proof,stats:t.stats.map(e=>vf(e))}}function jb(t){if(t.verified===void 0)throw new Error("Expected verified in AvmVerifyResponse deserialization");return{verified:t.verified}}function Zb(t){if(t.passed===void 0)throw new Error("Expected passed in AvmCheckCircuitResponse deserialization");if(t.stats===void 0)throw new Error("Expected stats in AvmCheckCircuitResponse deserialization");return{passed:t.passed,stats:t.stats.map(e=>vf(e))}}function Jb(t){if(t.public_inputs===void 0)throw new Error("Expected public_inputs in CircuitProveResponse deserialization");if(t.proof===void 0)throw new Error("Expected proof in CircuitProveResponse deserialization");if(t.vk===void 0)throw new Error("Expected vk in CircuitProveResponse deserialization");return{publicInputs:t.public_inputs,proof:t.proof,vk:Cf(t.vk)}}function $b(t){if(t.num_gates===void 0)throw new Error("Expected num_gates in CircuitInfoResponse deserialization");if(t.num_gates_dyadic===void 0)throw new Error("Expected num_gates_dyadic in CircuitInfoResponse deserialization");if(t.num_acir_opcodes===void 0)throw new Error("Expected num_acir_opcodes in CircuitInfoResponse deserialization");if(t.gates_per_opcode===void 0)throw new Error("Expected gates_per_opcode in CircuitInfoResponse deserialization");return{numGates:t.num_gates,numGatesDyadic:t.num_gates_dyadic,numAcirOpcodes:t.num_acir_opcodes,gatesPerOpcode:t.gates_per_opcode}}function Yb(t){if(t.verified===void 0)throw new Error("Expected verified in CircuitVerifyResponse deserialization");return{verified:t.verified}}function Xb(t){if(t.bytes===void 0)throw new Error("Expected bytes in ChonkComputeVkResponse deserialization");if(t.fields===void 0)throw new Error("Expected fields in ChonkComputeVkResponse deserialization");return{bytes:t.bytes,fields:t.fields}}function e2(t){return{}}function t2(t){return{}}function n2(t){return{}}function r2(t){if(t.proof===void 0)throw new Error("Expected proof in ChonkProveResponse deserialization");return{proof:Sf(t.proof)}}function s2(t){if(t.valid===void 0)throw new Error("Expected valid in ChonkVerifyResponse deserialization");return{valid:t.valid}}function i2(t){if(t.valid===void 0)throw new Error("Expected valid in ChonkVerifyFromFieldsResponse deserialization");return{valid:t.valid}}function a2(t){if(t.valid===void 0)throw new Error("Expected valid in ChonkBatchVerifyResponse deserialization");return{valid:t.valid}}function o2(t){if(t.fields===void 0)throw new Error("Expected fields in VkAsFieldsResponse deserialization");return{fields:t.fields}}function c2(t){if(t.fields===void 0)throw new Error("Expected fields in MegaVkAsFieldsResponse deserialization");return{fields:t.fields}}function l2(t){if(t.solidity_code===void 0)throw new Error("Expected solidity_code in CircuitWriteSolidityVerifierResponse deserialization");return{solidityCode:t.solidity_code}}function f2(t){if(t.valid===void 0)throw new Error("Expected valid in ChonkCheckPrecomputedVkResponse deserialization");if(t.actual_vk===void 0)throw new Error("Expected actual_vk in ChonkCheckPrecomputedVkResponse deserialization");return{valid:t.valid,actualVk:t.actual_vk}}function u2(t){if(t.acir_opcodes===void 0)throw new Error("Expected acir_opcodes in ChonkStatsResponse deserialization");if(t.circuit_size===void 0)throw new Error("Expected circuit_size in ChonkStatsResponse deserialization");if(t.gates_per_opcode===void 0)throw new Error("Expected gates_per_opcode in ChonkStatsResponse deserialization");return{acirOpcodes:t.acir_opcodes,circuitSize:t.circuit_size,gatesPerOpcode:t.gates_per_opcode}}function d2(t){if(t.compressed_proof===void 0)throw new Error("Expected compressed_proof in ChonkCompressProofResponse deserialization");return{compressedProof:t.compressed_proof}}function h2(t){if(t.proof===void 0)throw new Error("Expected proof in ChonkDecompressProofResponse deserialization");return{proof:Sf(t.proof)}}function b2(t){if(t.hash===void 0)throw new Error("Expected hash in Poseidon2HashResponse deserialization");return{hash:t.hash}}function p2(t){if(t.outputs===void 0)throw new Error("Expected outputs in Poseidon2PermutationResponse deserialization");return{outputs:t.outputs}}function _2(t){if(t.point===void 0)throw new Error("Expected point in PedersenCommitResponse deserialization");return{point:Z0(t.point)}}function m2(t){if(t.hash===void 0)throw new Error("Expected hash in PedersenHashResponse deserialization");return{hash:t.hash}}function g2(t){if(t.hash===void 0)throw new Error("Expected hash in PedersenHashBufferResponse deserialization");return{hash:t.hash}}function y2(t){if(t.hash===void 0)throw new Error("Expected hash in Blake2sResponse deserialization");return{hash:t.hash}}function w2(t){if(t.field===void 0)throw new Error("Expected field in Blake2sToFieldResponse deserialization");return{field:t.field}}function x2(t){if(t.ciphertext===void 0)throw new Error("Expected ciphertext in AesEncryptResponse deserialization");return{ciphertext:t.ciphertext}}function E2(t){if(t.plaintext===void 0)throw new Error("Expected plaintext in AesDecryptResponse deserialization");return{plaintext:t.plaintext}}function A2(t){if(t.point===void 0)throw new Error("Expected point in GrumpkinMulResponse deserialization");return{point:Z0(t.point)}}function k2(t){if(t.point===void 0)throw new Error("Expected point in GrumpkinAddResponse deserialization");return{point:Z0(t.point)}}function v2(t){if(t.points===void 0)throw new Error("Expected points in GrumpkinBatchMulResponse deserialization");return{points:t.points.map(e=>Z0(e))}}function C2(t){if(t.value===void 0)throw new Error("Expected value in GrumpkinGetRandomFrResponse deserialization");return{value:t.value}}function S2(t){if(t.value===void 0)throw new Error("Expected value in GrumpkinReduce512Response deserialization");return{value:t.value}}function P2(t){if(t.point===void 0)throw new Error("Expected point in Secp256k1MulResponse deserialization");return{point:xo(t.point)}}function B2(t){if(t.value===void 0)throw new Error("Expected value in Secp256k1GetRandomFrResponse deserialization");return{value:t.value}}function R2(t){if(t.value===void 0)throw new Error("Expected value in Secp256k1Reduce512Response deserialization");return{value:t.value}}function F2(t){if(t.is_square_root===void 0)throw new Error("Expected is_square_root in Bn254FrSqrtResponse deserialization");if(t.value===void 0)throw new Error("Expected value in Bn254FrSqrtResponse deserialization");return{isSquareRoot:t.is_square_root,value:t.value}}function T2(t){if(t.is_square_root===void 0)throw new Error("Expected is_square_root in Bn254FqSqrtResponse deserialization");if(t.value===void 0)throw new Error("Expected value in Bn254FqSqrtResponse deserialization");return{isSquareRoot:t.is_square_root,value:t.value}}function I2(t){if(t.point===void 0)throw new Error("Expected point in Bn254G1MulResponse deserialization");return{point:Pf(t.point)}}function N2(t){if(t.point===void 0)throw new Error("Expected point in Bn254G2MulResponse deserialization");return{point:Wb(t.point)}}function H2(t){if(t.is_on_curve===void 0)throw new Error("Expected is_on_curve in Bn254G1IsOnCurveResponse deserialization");return{isOnCurve:t.is_on_curve}}function O2(t){if(t.point===void 0)throw new Error("Expected point in Bn254G1FromCompressedResponse deserialization");return{point:Pf(t.point)}}function D2(t){if(t.public_key===void 0)throw new Error("Expected public_key in SchnorrComputePublicKeyResponse deserialization");return{publicKey:Z0(t.public_key)}}function U2(t){if(t.s===void 0)throw new Error("Expected s in SchnorrConstructSignatureResponse deserialization");if(t.e===void 0)throw new Error("Expected e in SchnorrConstructSignatureResponse deserialization");return{s:t.s,e:t.e}}function L2(t){if(t.verified===void 0)throw new Error("Expected verified in SchnorrVerifySignatureResponse deserialization");return{verified:t.verified}}function M2(t){if(t.public_key===void 0)throw new Error("Expected public_key in EcdsaSecp256k1ComputePublicKeyResponse deserialization");return{publicKey:xo(t.public_key)}}function z2(t){if(t.public_key===void 0)throw new Error("Expected public_key in EcdsaSecp256r1ComputePublicKeyResponse deserialization");return{publicKey:Bf(t.public_key)}}function G2(t){if(t.r===void 0)throw new Error("Expected r in EcdsaSecp256k1ConstructSignatureResponse deserialization");if(t.s===void 0)throw new Error("Expected s in EcdsaSecp256k1ConstructSignatureResponse deserialization");if(t.v===void 0)throw new Error("Expected v in EcdsaSecp256k1ConstructSignatureResponse deserialization");return{r:t.r,s:t.s,v:t.v}}function V2(t){if(t.r===void 0)throw new Error("Expected r in EcdsaSecp256r1ConstructSignatureResponse deserialization");if(t.s===void 0)throw new Error("Expected s in EcdsaSecp256r1ConstructSignatureResponse deserialization");if(t.v===void 0)throw new Error("Expected v in EcdsaSecp256r1ConstructSignatureResponse deserialization");return{r:t.r,s:t.s,v:t.v}}function q2(t){if(t.public_key===void 0)throw new Error("Expected public_key in EcdsaSecp256k1RecoverPublicKeyResponse deserialization");return{publicKey:xo(t.public_key)}}function K2(t){if(t.public_key===void 0)throw new Error("Expected public_key in EcdsaSecp256r1RecoverPublicKeyResponse deserialization");return{publicKey:Bf(t.public_key)}}function W2(t){if(t.verified===void 0)throw new Error("Expected verified in EcdsaSecp256k1VerifySignatureResponse deserialization");return{verified:t.verified}}function Q2(t){if(t.verified===void 0)throw new Error("Expected verified in EcdsaSecp256r1VerifySignatureResponse deserialization");return{verified:t.verified}}function j2(t){if(t.points_buf===void 0)throw new Error("Expected points_buf in SrsInitSrsResponse deserialization");return{pointsBuf:t.points_buf}}function Z2(t){return{}}function J2(t){return{}}function $2(t){return{}}function Y2(t){if(t.dummy===void 0)throw new Error("Expected dummy in SrsInitGrumpkinSrsResponse deserialization");return{dummy:t.dummy}}function X2(t){return{}}function ep(t){if(t.inputs===void 0)throw new Error("Expected inputs in AvmProve serialization");return{inputs:t.inputs}}function tp(t){if(t.proof===void 0)throw new Error("Expected proof in AvmVerify serialization");if(t.publicInputs===void 0)throw new Error("Expected publicInputs in AvmVerify serialization");return{proof:t.proof,public_inputs:t.publicInputs}}function np(t){if(t.inputs===void 0)throw new Error("Expected inputs in AvmCheckCircuit serialization");return{inputs:t.inputs}}function ci(t){if(t.name===void 0)throw new Error("Expected name in CircuitInput serialization");if(t.bytecode===void 0)throw new Error("Expected bytecode in CircuitInput serialization");if(t.verificationKey===void 0)throw new Error("Expected verificationKey in CircuitInput serialization");return{name:t.name,bytecode:t.bytecode,verification_key:t.verificationKey}}function J0(t){if(t.ipaAccumulation===void 0)throw new Error("Expected ipaAccumulation in ProofSystemSettings serialization");if(t.oracleHashType===void 0)throw new Error("Expected oracleHashType in ProofSystemSettings serialization");if(t.disableZk===void 0)throw new Error("Expected disableZk in ProofSystemSettings serialization");if(t.optimizedSolidityVerifier===void 0)throw new Error("Expected optimizedSolidityVerifier in ProofSystemSettings serialization");return{ipa_accumulation:t.ipaAccumulation,oracle_hash_type:t.oracleHashType,disable_zk:t.disableZk,optimized_solidity_verifier:t.optimizedSolidityVerifier}}function rp(t){if(t.circuit===void 0)throw new Error("Expected circuit in CircuitProve serialization");if(t.witness===void 0)throw new Error("Expected witness in CircuitProve serialization");if(t.settings===void 0)throw new Error("Expected settings in CircuitProve serialization");return{circuit:ci(t.circuit),witness:t.witness,settings:J0(t.settings)}}function Eo(t){if(t.name===void 0)throw new Error("Expected name in CircuitInputNoVK serialization");if(t.bytecode===void 0)throw new Error("Expected bytecode in CircuitInputNoVK serialization");return{name:t.name,bytecode:t.bytecode}}function sp(t){if(t.circuit===void 0)throw new Error("Expected circuit in CircuitComputeVk serialization");if(t.settings===void 0)throw new Error("Expected settings in CircuitComputeVk serialization");return{circuit:Eo(t.circuit),settings:J0(t.settings)}}function ip(t){if(t.circuit===void 0)throw new Error("Expected circuit in CircuitStats serialization");if(t.includeGatesPerOpcode===void 0)throw new Error("Expected includeGatesPerOpcode in CircuitStats serialization");if(t.settings===void 0)throw new Error("Expected settings in CircuitStats serialization");return{circuit:ci(t.circuit),include_gates_per_opcode:t.includeGatesPerOpcode,settings:J0(t.settings)}}function ap(t){if(t.verificationKey===void 0)throw new Error("Expected verificationKey in CircuitVerify serialization");if(t.publicInputs===void 0)throw new Error("Expected publicInputs in CircuitVerify serialization");if(t.proof===void 0)throw new Error("Expected proof in CircuitVerify serialization");if(t.settings===void 0)throw new Error("Expected settings in CircuitVerify serialization");return{verification_key:t.verificationKey,public_inputs:t.publicInputs,proof:t.proof,settings:J0(t.settings)}}function op(t){if(t.circuit===void 0)throw new Error("Expected circuit in ChonkComputeVk serialization");if(t.useZkFlavor===void 0)throw new Error("Expected useZkFlavor in ChonkComputeVk serialization");return{circuit:Eo(t.circuit),use_zk_flavor:t.useZkFlavor}}function cp(t){if(t.numCircuits===void 0)throw new Error("Expected numCircuits in ChonkStart serialization");return{num_circuits:t.numCircuits}}function lp(t){if(t.circuit===void 0)throw new Error("Expected circuit in ChonkLoad serialization");return{circuit:ci(t.circuit)}}function fp(t){if(t.witness===void 0)throw new Error("Expected witness in ChonkAccumulate serialization");return{witness:t.witness}}function up(t){return{}}function Ao(t){if(t.hidingOinkProof===void 0)throw new Error("Expected hidingOinkProof in ChonkProof serialization");if(t.mergeProof===void 0)throw new Error("Expected mergeProof in ChonkProof serialization");if(t.eccvmProof===void 0)throw new Error("Expected eccvmProof in ChonkProof serialization");if(t.ipaProof===void 0)throw new Error("Expected ipaProof in ChonkProof serialization");if(t.jointProof===void 0)throw new Error("Expected jointProof in ChonkProof serialization");return{hiding_oink_proof:t.hidingOinkProof,merge_proof:t.mergeProof,eccvm_proof:t.eccvmProof,ipa_proof:t.ipaProof,joint_proof:t.jointProof}}function dp(t){if(t.proof===void 0)throw new Error("Expected proof in ChonkVerify serialization");if(t.vk===void 0)throw new Error("Expected vk in ChonkVerify serialization");return{proof:Ao(t.proof),vk:t.vk}}function hp(t){if(t.proof===void 0)throw new Error("Expected proof in ChonkVerifyFromFields serialization");if(t.vk===void 0)throw new Error("Expected vk in ChonkVerifyFromFields serialization");return{proof:t.proof,vk:t.vk}}function bp(t){if(t.proofs===void 0)throw new Error("Expected proofs in ChonkBatchVerify serialization");if(t.vks===void 0)throw new Error("Expected vks in ChonkBatchVerify serialization");return{proofs:t.proofs.map(e=>Ao(e)),vks:t.vks}}function pp(t){if(t.verificationKey===void 0)throw new Error("Expected verificationKey in VkAsFields serialization");return{verification_key:t.verificationKey}}function _p(t){if(t.verificationKey===void 0)throw new Error("Expected verificationKey in MegaVkAsFields serialization");return{verification_key:t.verificationKey}}function mp(t){if(t.verificationKey===void 0)throw new Error("Expected verificationKey in CircuitWriteSolidityVerifier serialization");if(t.settings===void 0)throw new Error("Expected settings in CircuitWriteSolidityVerifier serialization");return{verification_key:t.verificationKey,settings:J0(t.settings)}}function gp(t){if(t.circuit===void 0)throw new Error("Expected circuit in ChonkCheckPrecomputedVk serialization");if(t.useZkFlavor===void 0)throw new Error("Expected useZkFlavor in ChonkCheckPrecomputedVk serialization");return{circuit:ci(t.circuit),use_zk_flavor:t.useZkFlavor}}function yp(t){if(t.circuit===void 0)throw new Error("Expected circuit in ChonkStats serialization");if(t.includeGatesPerOpcode===void 0)throw new Error("Expected includeGatesPerOpcode in ChonkStats serialization");return{circuit:Eo(t.circuit),include_gates_per_opcode:t.includeGatesPerOpcode}}function wp(t){if(t.proof===void 0)throw new Error("Expected proof in ChonkCompressProof serialization");return{proof:Ao(t.proof)}}function xp(t){if(t.compressedProof===void 0)throw new Error("Expected compressedProof in ChonkDecompressProof serialization");return{compressed_proof:t.compressedProof}}function Ep(t){if(t.inputs===void 0)throw new Error("Expected inputs in Poseidon2Hash serialization");return{inputs:t.inputs}}function Ap(t){if(t.inputs===void 0)throw new Error("Expected inputs in Poseidon2Permutation serialization");return{inputs:t.inputs}}function kp(t){if(t.inputs===void 0)throw new Error("Expected inputs in PedersenCommit serialization");if(t.hashIndex===void 0)throw new Error("Expected hashIndex in PedersenCommit serialization");return{inputs:t.inputs,hash_index:t.hashIndex}}function vp(t){if(t.inputs===void 0)throw new Error("Expected inputs in PedersenHash serialization");if(t.hashIndex===void 0)throw new Error("Expected hashIndex in PedersenHash serialization");return{inputs:t.inputs,hash_index:t.hashIndex}}function Cp(t){if(t.input===void 0)throw new Error("Expected input in PedersenHashBuffer serialization");if(t.hashIndex===void 0)throw new Error("Expected hashIndex in PedersenHashBuffer serialization");return{input:t.input,hash_index:t.hashIndex}}function Sp(t){if(t.data===void 0)throw new Error("Expected data in Blake2s serialization");return{data:t.data}}function Pp(t){if(t.data===void 0)throw new Error("Expected data in Blake2sToField serialization");return{data:t.data}}function Bp(t){if(t.plaintext===void 0)throw new Error("Expected plaintext in AesEncrypt serialization");if(t.iv===void 0)throw new Error("Expected iv in AesEncrypt serialization");if(t.key===void 0)throw new Error("Expected key in AesEncrypt serialization");if(t.length===void 0)throw new Error("Expected length in AesEncrypt serialization");return{plaintext:t.plaintext,iv:t.iv,key:t.key,length:t.length}}function Rp(t){if(t.ciphertext===void 0)throw new Error("Expected ciphertext in AesDecrypt serialization");if(t.iv===void 0)throw new Error("Expected iv in AesDecrypt serialization");if(t.key===void 0)throw new Error("Expected key in AesDecrypt serialization");if(t.length===void 0)throw new Error("Expected length in AesDecrypt serialization");return{ciphertext:t.ciphertext,iv:t.iv,key:t.key,length:t.length}}function I0(t){if(t.x===void 0)throw new Error("Expected x in GrumpkinPoint serialization");if(t.y===void 0)throw new Error("Expected y in GrumpkinPoint serialization");return{x:t.x,y:t.y}}function Fp(t){if(t.point===void 0)throw new Error("Expected point in GrumpkinMul serialization");if(t.scalar===void 0)throw new Error("Expected scalar in GrumpkinMul serialization");return{point:I0(t.point),scalar:t.scalar}}function Tp(t){if(t.pointA===void 0)throw new Error("Expected pointA in GrumpkinAdd serialization");if(t.pointB===void 0)throw new Error("Expected pointB in GrumpkinAdd serialization");return{point_a:I0(t.pointA),point_b:I0(t.pointB)}}function Ip(t){if(t.points===void 0)throw new Error("Expected points in GrumpkinBatchMul serialization");if(t.scalar===void 0)throw new Error("Expected scalar in GrumpkinBatchMul serialization");return{points:t.points.map(e=>I0(e)),scalar:t.scalar}}function Np(t){if(t.dummy===void 0)throw new Error("Expected dummy in GrumpkinGetRandomFr serialization");return{dummy:t.dummy}}function Hp(t){if(t.input===void 0)throw new Error("Expected input in GrumpkinReduce512 serialization");return{input:t.input}}function Rf(t){if(t.x===void 0)throw new Error("Expected x in Secp256k1Point serialization");if(t.y===void 0)throw new Error("Expected y in Secp256k1Point serialization");return{x:t.x,y:t.y}}function Op(t){if(t.point===void 0)throw new Error("Expected point in Secp256k1Mul serialization");if(t.scalar===void 0)throw new Error("Expected scalar in Secp256k1Mul serialization");return{point:Rf(t.point),scalar:t.scalar}}function Dp(t){if(t.dummy===void 0)throw new Error("Expected dummy in Secp256k1GetRandomFr serialization");return{dummy:t.dummy}}function Up(t){if(t.input===void 0)throw new Error("Expected input in Secp256k1Reduce512 serialization");return{input:t.input}}function Lp(t){if(t.input===void 0)throw new Error("Expected input in Bn254FrSqrt serialization");return{input:t.input}}function Mp(t){if(t.input===void 0)throw new Error("Expected input in Bn254FqSqrt serialization");return{input:t.input}}function Ff(t){if(t.x===void 0)throw new Error("Expected x in Bn254G1Point serialization");if(t.y===void 0)throw new Error("Expected y in Bn254G1Point serialization");return{x:t.x,y:t.y}}function zp(t){if(t.point===void 0)throw new Error("Expected point in Bn254G1Mul serialization");if(t.scalar===void 0)throw new Error("Expected scalar in Bn254G1Mul serialization");return{point:Ff(t.point),scalar:t.scalar}}function Gp(t){if(t.x===void 0)throw new Error("Expected x in Bn254G2Point serialization");if(t.y===void 0)throw new Error("Expected y in Bn254G2Point serialization");return{x:t.x,y:t.y}}function Vp(t){if(t.point===void 0)throw new Error("Expected point in Bn254G2Mul serialization");if(t.scalar===void 0)throw new Error("Expected scalar in Bn254G2Mul serialization");return{point:Gp(t.point),scalar:t.scalar}}function qp(t){if(t.point===void 0)throw new Error("Expected point in Bn254G1IsOnCurve serialization");return{point:Ff(t.point)}}function Kp(t){if(t.compressed===void 0)throw new Error("Expected compressed in Bn254G1FromCompressed serialization");return{compressed:t.compressed}}function Wp(t){if(t.privateKey===void 0)throw new Error("Expected privateKey in SchnorrComputePublicKey serialization");return{private_key:t.privateKey}}function Qp(t){if(t.messageField===void 0)throw new Error("Expected messageField in SchnorrConstructSignature serialization");if(t.privateKey===void 0)throw new Error("Expected privateKey in SchnorrConstructSignature serialization");return{message_field:t.messageField,private_key:t.privateKey}}function jp(t){if(t.messageField===void 0)throw new Error("Expected messageField in SchnorrVerifySignature serialization");if(t.publicKey===void 0)throw new Error("Expected publicKey in SchnorrVerifySignature serialization");if(t.s===void 0)throw new Error("Expected s in SchnorrVerifySignature serialization");if(t.e===void 0)throw new Error("Expected e in SchnorrVerifySignature serialization");return{message_field:t.messageField,public_key:I0(t.publicKey),s:t.s,e:t.e}}function Zp(t){if(t.privateKey===void 0)throw new Error("Expected privateKey in EcdsaSecp256k1ComputePublicKey serialization");return{private_key:t.privateKey}}function Jp(t){if(t.privateKey===void 0)throw new Error("Expected privateKey in EcdsaSecp256r1ComputePublicKey serialization");return{private_key:t.privateKey}}function $p(t){if(t.message===void 0)throw new Error("Expected message in EcdsaSecp256k1ConstructSignature serialization");if(t.privateKey===void 0)throw new Error("Expected privateKey in EcdsaSecp256k1ConstructSignature serialization");return{message:t.message,private_key:t.privateKey}}function Yp(t){if(t.message===void 0)throw new Error("Expected message in EcdsaSecp256r1ConstructSignature serialization");if(t.privateKey===void 0)throw new Error("Expected privateKey in EcdsaSecp256r1ConstructSignature serialization");return{message:t.message,private_key:t.privateKey}}function Xp(t){if(t.message===void 0)throw new Error("Expected message in EcdsaSecp256k1RecoverPublicKey serialization");if(t.r===void 0)throw new Error("Expected r in EcdsaSecp256k1RecoverPublicKey serialization");if(t.s===void 0)throw new Error("Expected s in EcdsaSecp256k1RecoverPublicKey serialization");if(t.v===void 0)throw new Error("Expected v in EcdsaSecp256k1RecoverPublicKey serialization");return{message:t.message,r:t.r,s:t.s,v:t.v}}function e8(t){if(t.message===void 0)throw new Error("Expected message in EcdsaSecp256r1RecoverPublicKey serialization");if(t.r===void 0)throw new Error("Expected r in EcdsaSecp256r1RecoverPublicKey serialization");if(t.s===void 0)throw new Error("Expected s in EcdsaSecp256r1RecoverPublicKey serialization");if(t.v===void 0)throw new Error("Expected v in EcdsaSecp256r1RecoverPublicKey serialization");return{message:t.message,r:t.r,s:t.s,v:t.v}}function t8(t){if(t.message===void 0)throw new Error("Expected message in EcdsaSecp256k1VerifySignature serialization");if(t.publicKey===void 0)throw new Error("Expected publicKey in EcdsaSecp256k1VerifySignature serialization");if(t.r===void 0)throw new Error("Expected r in EcdsaSecp256k1VerifySignature serialization");if(t.s===void 0)throw new Error("Expected s in EcdsaSecp256k1VerifySignature serialization");if(t.v===void 0)throw new Error("Expected v in EcdsaSecp256k1VerifySignature serialization");return{message:t.message,public_key:Rf(t.publicKey),r:t.r,s:t.s,v:t.v}}function n8(t){if(t.x===void 0)throw new Error("Expected x in Secp256r1Point serialization");if(t.y===void 0)throw new Error("Expected y in Secp256r1Point serialization");return{x:t.x,y:t.y}}function r8(t){if(t.message===void 0)throw new Error("Expected message in EcdsaSecp256r1VerifySignature serialization");if(t.publicKey===void 0)throw new Error("Expected publicKey in EcdsaSecp256r1VerifySignature serialization");if(t.r===void 0)throw new Error("Expected r in EcdsaSecp256r1VerifySignature serialization");if(t.s===void 0)throw new Error("Expected s in EcdsaSecp256r1VerifySignature serialization");if(t.v===void 0)throw new Error("Expected v in EcdsaSecp256r1VerifySignature serialization");return{message:t.message,public_key:n8(t.publicKey),r:t.r,s:t.s,v:t.v}}function s8(t){if(t.pointsBuf===void 0)throw new Error("Expected pointsBuf in SrsInitSrs serialization");if(t.numPoints===void 0)throw new Error("Expected numPoints in SrsInitSrs serialization");if(t.g2Point===void 0)throw new Error("Expected g2Point in SrsInitSrs serialization");return{points_buf:t.pointsBuf,num_points:t.numPoints,g2_point:t.g2Point}}function i8(t){if(t.vks===void 0)throw new Error("Expected vks in ChonkBatchVerifierStart serialization");if(t.numCores===void 0)throw new Error("Expected numCores in ChonkBatchVerifierStart serialization");if(t.batchSize===void 0)throw new Error("Expected batchSize in ChonkBatchVerifierStart serialization");if(t.fifoPath===void 0)throw new Error("Expected fifoPath in ChonkBatchVerifierStart serialization");return{vks:t.vks,num_cores:t.numCores,batch_size:t.batchSize,fifo_path:t.fifoPath}}function a8(t){if(t.requestId===void 0)throw new Error("Expected requestId in ChonkBatchVerifierQueue serialization");if(t.vkIndex===void 0)throw new Error("Expected vkIndex in ChonkBatchVerifierQueue serialization");if(t.proofFields===void 0)throw new Error("Expected proofFields in ChonkBatchVerifierQueue serialization");return{request_id:t.requestId,vk_index:t.vkIndex,proof_fields:t.proofFields}}function o8(t){return{}}function c8(t){if(t.pointsBuf===void 0)throw new Error("Expected pointsBuf in SrsInitGrumpkinSrs serialization");if(t.numPoints===void 0)throw new Error("Expected numPoints in SrsInitGrumpkinSrs serialization");return{points_buf:t.pointsBuf,num_points:t.numPoints}}function l8(t){return{}}async function Y(t,e){const n=new Gb({useRecords:!1}).pack(e),r=await t.call(n);return new Hb({useRecords:!1}).unpack(r)}class f8{backend;constructor(e){this.backend=e}avmProve(e){const n=ep(e);return Y(this.backend,[["AvmProve",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="AvmProveResponse")throw new I(`Expected variant name 'AvmProveResponse' but got '${r}'`);return Qb(s)})}avmVerify(e){const n=tp(e);return Y(this.backend,[["AvmVerify",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="AvmVerifyResponse")throw new I(`Expected variant name 'AvmVerifyResponse' but got '${r}'`);return jb(s)})}avmCheckCircuit(e){const n=np(e);return Y(this.backend,[["AvmCheckCircuit",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="AvmCheckCircuitResponse")throw new I(`Expected variant name 'AvmCheckCircuitResponse' but got '${r}'`);return Zb(s)})}circuitProve(e){const n=rp(e);return Y(this.backend,[["CircuitProve",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="CircuitProveResponse")throw new I(`Expected variant name 'CircuitProveResponse' but got '${r}'`);return Jb(s)})}circuitComputeVk(e){const n=sp(e);return Y(this.backend,[["CircuitComputeVk",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="CircuitComputeVkResponse")throw new I(`Expected variant name 'CircuitComputeVkResponse' but got '${r}'`);return Cf(s)})}circuitStats(e){const n=ip(e);return Y(this.backend,[["CircuitStats",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="CircuitInfoResponse")throw new I(`Expected variant name 'CircuitInfoResponse' but got '${r}'`);return $b(s)})}circuitVerify(e){const n=ap(e);return Y(this.backend,[["CircuitVerify",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="CircuitVerifyResponse")throw new I(`Expected variant name 'CircuitVerifyResponse' but got '${r}'`);return Yb(s)})}chonkComputeVk(e){const n=op(e);return Y(this.backend,[["ChonkComputeVk",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="ChonkComputeVkResponse")throw new I(`Expected variant name 'ChonkComputeVkResponse' but got '${r}'`);return Xb(s)})}chonkStart(e){const n=cp(e);return Y(this.backend,[["ChonkStart",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="ChonkStartResponse")throw new I(`Expected variant name 'ChonkStartResponse' but got '${r}'`);return e2()})}chonkLoad(e){const n=lp(e);return Y(this.backend,[["ChonkLoad",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="ChonkLoadResponse")throw new I(`Expected variant name 'ChonkLoadResponse' but got '${r}'`);return t2()})}chonkAccumulate(e){const n=fp(e);return Y(this.backend,[["ChonkAccumulate",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="ChonkAccumulateResponse")throw new I(`Expected variant name 'ChonkAccumulateResponse' but got '${r}'`);return n2()})}chonkProve(e){const n=up();return Y(this.backend,[["ChonkProve",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="ChonkProveResponse")throw new I(`Expected variant name 'ChonkProveResponse' but got '${r}'`);return r2(s)})}chonkVerify(e){const n=dp(e);return Y(this.backend,[["ChonkVerify",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="ChonkVerifyResponse")throw new I(`Expected variant name 'ChonkVerifyResponse' but got '${r}'`);return s2(s)})}chonkVerifyFromFields(e){const n=hp(e);return Y(this.backend,[["ChonkVerifyFromFields",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="ChonkVerifyFromFieldsResponse")throw new I(`Expected variant name 'ChonkVerifyFromFieldsResponse' but got '${r}'`);return i2(s)})}chonkBatchVerify(e){const n=bp(e);return Y(this.backend,[["ChonkBatchVerify",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="ChonkBatchVerifyResponse")throw new I(`Expected variant name 'ChonkBatchVerifyResponse' but got '${r}'`);return a2(s)})}vkAsFields(e){const n=pp(e);return Y(this.backend,[["VkAsFields",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="VkAsFieldsResponse")throw new I(`Expected variant name 'VkAsFieldsResponse' but got '${r}'`);return o2(s)})}megaVkAsFields(e){const n=_p(e);return Y(this.backend,[["MegaVkAsFields",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="MegaVkAsFieldsResponse")throw new I(`Expected variant name 'MegaVkAsFieldsResponse' but got '${r}'`);return c2(s)})}circuitWriteSolidityVerifier(e){const n=mp(e);return Y(this.backend,[["CircuitWriteSolidityVerifier",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="CircuitWriteSolidityVerifierResponse")throw new I(`Expected variant name 'CircuitWriteSolidityVerifierResponse' but got '${r}'`);return l2(s)})}chonkCheckPrecomputedVk(e){const n=gp(e);return Y(this.backend,[["ChonkCheckPrecomputedVk",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="ChonkCheckPrecomputedVkResponse")throw new I(`Expected variant name 'ChonkCheckPrecomputedVkResponse' but got '${r}'`);return f2(s)})}chonkStats(e){const n=yp(e);return Y(this.backend,[["ChonkStats",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="ChonkStatsResponse")throw new I(`Expected variant name 'ChonkStatsResponse' but got '${r}'`);return u2(s)})}chonkCompressProof(e){const n=wp(e);return Y(this.backend,[["ChonkCompressProof",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="ChonkCompressProofResponse")throw new I(`Expected variant name 'ChonkCompressProofResponse' but got '${r}'`);return d2(s)})}chonkDecompressProof(e){const n=xp(e);return Y(this.backend,[["ChonkDecompressProof",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="ChonkDecompressProofResponse")throw new I(`Expected variant name 'ChonkDecompressProofResponse' but got '${r}'`);return h2(s)})}poseidon2Hash(e){const n=Ep(e);return Y(this.backend,[["Poseidon2Hash",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="Poseidon2HashResponse")throw new I(`Expected variant name 'Poseidon2HashResponse' but got '${r}'`);return b2(s)})}poseidon2Permutation(e){const n=Ap(e);return Y(this.backend,[["Poseidon2Permutation",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="Poseidon2PermutationResponse")throw new I(`Expected variant name 'Poseidon2PermutationResponse' but got '${r}'`);return p2(s)})}pedersenCommit(e){const n=kp(e);return Y(this.backend,[["PedersenCommit",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="PedersenCommitResponse")throw new I(`Expected variant name 'PedersenCommitResponse' but got '${r}'`);return _2(s)})}pedersenHash(e){const n=vp(e);return Y(this.backend,[["PedersenHash",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="PedersenHashResponse")throw new I(`Expected variant name 'PedersenHashResponse' but got '${r}'`);return m2(s)})}pedersenHashBuffer(e){const n=Cp(e);return Y(this.backend,[["PedersenHashBuffer",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="PedersenHashBufferResponse")throw new I(`Expected variant name 'PedersenHashBufferResponse' but got '${r}'`);return g2(s)})}blake2s(e){const n=Sp(e);return Y(this.backend,[["Blake2s",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="Blake2sResponse")throw new I(`Expected variant name 'Blake2sResponse' but got '${r}'`);return y2(s)})}blake2sToField(e){const n=Pp(e);return Y(this.backend,[["Blake2sToField",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="Blake2sToFieldResponse")throw new I(`Expected variant name 'Blake2sToFieldResponse' but got '${r}'`);return w2(s)})}aesEncrypt(e){const n=Bp(e);return Y(this.backend,[["AesEncrypt",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="AesEncryptResponse")throw new I(`Expected variant name 'AesEncryptResponse' but got '${r}'`);return x2(s)})}aesDecrypt(e){const n=Rp(e);return Y(this.backend,[["AesDecrypt",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="AesDecryptResponse")throw new I(`Expected variant name 'AesDecryptResponse' but got '${r}'`);return E2(s)})}grumpkinMul(e){const n=Fp(e);return Y(this.backend,[["GrumpkinMul",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="GrumpkinMulResponse")throw new I(`Expected variant name 'GrumpkinMulResponse' but got '${r}'`);return A2(s)})}grumpkinAdd(e){const n=Tp(e);return Y(this.backend,[["GrumpkinAdd",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="GrumpkinAddResponse")throw new I(`Expected variant name 'GrumpkinAddResponse' but got '${r}'`);return k2(s)})}grumpkinBatchMul(e){const n=Ip(e);return Y(this.backend,[["GrumpkinBatchMul",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="GrumpkinBatchMulResponse")throw new I(`Expected variant name 'GrumpkinBatchMulResponse' but got '${r}'`);return v2(s)})}grumpkinGetRandomFr(e){const n=Np(e);return Y(this.backend,[["GrumpkinGetRandomFr",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="GrumpkinGetRandomFrResponse")throw new I(`Expected variant name 'GrumpkinGetRandomFrResponse' but got '${r}'`);return C2(s)})}grumpkinReduce512(e){const n=Hp(e);return Y(this.backend,[["GrumpkinReduce512",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="GrumpkinReduce512Response")throw new I(`Expected variant name 'GrumpkinReduce512Response' but got '${r}'`);return S2(s)})}secp256k1Mul(e){const n=Op(e);return Y(this.backend,[["Secp256k1Mul",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="Secp256k1MulResponse")throw new I(`Expected variant name 'Secp256k1MulResponse' but got '${r}'`);return P2(s)})}secp256k1GetRandomFr(e){const n=Dp(e);return Y(this.backend,[["Secp256k1GetRandomFr",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="Secp256k1GetRandomFrResponse")throw new I(`Expected variant name 'Secp256k1GetRandomFrResponse' but got '${r}'`);return B2(s)})}secp256k1Reduce512(e){const n=Up(e);return Y(this.backend,[["Secp256k1Reduce512",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="Secp256k1Reduce512Response")throw new I(`Expected variant name 'Secp256k1Reduce512Response' but got '${r}'`);return R2(s)})}bn254FrSqrt(e){const n=Lp(e);return Y(this.backend,[["Bn254FrSqrt",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="Bn254FrSqrtResponse")throw new I(`Expected variant name 'Bn254FrSqrtResponse' but got '${r}'`);return F2(s)})}bn254FqSqrt(e){const n=Mp(e);return Y(this.backend,[["Bn254FqSqrt",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="Bn254FqSqrtResponse")throw new I(`Expected variant name 'Bn254FqSqrtResponse' but got '${r}'`);return T2(s)})}bn254G1Mul(e){const n=zp(e);return Y(this.backend,[["Bn254G1Mul",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="Bn254G1MulResponse")throw new I(`Expected variant name 'Bn254G1MulResponse' but got '${r}'`);return I2(s)})}bn254G2Mul(e){const n=Vp(e);return Y(this.backend,[["Bn254G2Mul",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="Bn254G2MulResponse")throw new I(`Expected variant name 'Bn254G2MulResponse' but got '${r}'`);return N2(s)})}bn254G1IsOnCurve(e){const n=qp(e);return Y(this.backend,[["Bn254G1IsOnCurve",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="Bn254G1IsOnCurveResponse")throw new I(`Expected variant name 'Bn254G1IsOnCurveResponse' but got '${r}'`);return H2(s)})}bn254G1FromCompressed(e){const n=Kp(e);return Y(this.backend,[["Bn254G1FromCompressed",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="Bn254G1FromCompressedResponse")throw new I(`Expected variant name 'Bn254G1FromCompressedResponse' but got '${r}'`);return O2(s)})}schnorrComputePublicKey(e){const n=Wp(e);return Y(this.backend,[["SchnorrComputePublicKey",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="SchnorrComputePublicKeyResponse")throw new I(`Expected variant name 'SchnorrComputePublicKeyResponse' but got '${r}'`);return D2(s)})}schnorrConstructSignature(e){const n=Qp(e);return Y(this.backend,[["SchnorrConstructSignature",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="SchnorrConstructSignatureResponse")throw new I(`Expected variant name 'SchnorrConstructSignatureResponse' but got '${r}'`);return U2(s)})}schnorrVerifySignature(e){const n=jp(e);return Y(this.backend,[["SchnorrVerifySignature",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="SchnorrVerifySignatureResponse")throw new I(`Expected variant name 'SchnorrVerifySignatureResponse' but got '${r}'`);return L2(s)})}ecdsaSecp256k1ComputePublicKey(e){const n=Zp(e);return Y(this.backend,[["EcdsaSecp256k1ComputePublicKey",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="EcdsaSecp256k1ComputePublicKeyResponse")throw new I(`Expected variant name 'EcdsaSecp256k1ComputePublicKeyResponse' but got '${r}'`);return M2(s)})}ecdsaSecp256r1ComputePublicKey(e){const n=Jp(e);return Y(this.backend,[["EcdsaSecp256r1ComputePublicKey",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="EcdsaSecp256r1ComputePublicKeyResponse")throw new I(`Expected variant name 'EcdsaSecp256r1ComputePublicKeyResponse' but got '${r}'`);return z2(s)})}ecdsaSecp256k1ConstructSignature(e){const n=$p(e);return Y(this.backend,[["EcdsaSecp256k1ConstructSignature",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="EcdsaSecp256k1ConstructSignatureResponse")throw new I(`Expected variant name 'EcdsaSecp256k1ConstructSignatureResponse' but got '${r}'`);return G2(s)})}ecdsaSecp256r1ConstructSignature(e){const n=Yp(e);return Y(this.backend,[["EcdsaSecp256r1ConstructSignature",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="EcdsaSecp256r1ConstructSignatureResponse")throw new I(`Expected variant name 'EcdsaSecp256r1ConstructSignatureResponse' but got '${r}'`);return V2(s)})}ecdsaSecp256k1RecoverPublicKey(e){const n=Xp(e);return Y(this.backend,[["EcdsaSecp256k1RecoverPublicKey",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="EcdsaSecp256k1RecoverPublicKeyResponse")throw new I(`Expected variant name 'EcdsaSecp256k1RecoverPublicKeyResponse' but got '${r}'`);return q2(s)})}ecdsaSecp256r1RecoverPublicKey(e){const n=e8(e);return Y(this.backend,[["EcdsaSecp256r1RecoverPublicKey",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="EcdsaSecp256r1RecoverPublicKeyResponse")throw new I(`Expected variant name 'EcdsaSecp256r1RecoverPublicKeyResponse' but got '${r}'`);return K2(s)})}ecdsaSecp256k1VerifySignature(e){const n=t8(e);return Y(this.backend,[["EcdsaSecp256k1VerifySignature",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="EcdsaSecp256k1VerifySignatureResponse")throw new I(`Expected variant name 'EcdsaSecp256k1VerifySignatureResponse' but got '${r}'`);return W2(s)})}ecdsaSecp256r1VerifySignature(e){const n=r8(e);return Y(this.backend,[["EcdsaSecp256r1VerifySignature",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="EcdsaSecp256r1VerifySignatureResponse")throw new I(`Expected variant name 'EcdsaSecp256r1VerifySignatureResponse' but got '${r}'`);return Q2(s)})}srsInitSrs(e){const n=s8(e);return Y(this.backend,[["SrsInitSrs",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="SrsInitSrsResponse")throw new I(`Expected variant name 'SrsInitSrsResponse' but got '${r}'`);return j2(s)})}chonkBatchVerifierStart(e){const n=i8(e);return Y(this.backend,[["ChonkBatchVerifierStart",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="ChonkBatchVerifierStartResponse")throw new I(`Expected variant name 'ChonkBatchVerifierStartResponse' but got '${r}'`);return Z2()})}chonkBatchVerifierQueue(e){const n=a8(e);return Y(this.backend,[["ChonkBatchVerifierQueue",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="ChonkBatchVerifierQueueResponse")throw new I(`Expected variant name 'ChonkBatchVerifierQueueResponse' but got '${r}'`);return J2()})}chonkBatchVerifierStop(e){const n=o8();return Y(this.backend,[["ChonkBatchVerifierStop",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="ChonkBatchVerifierStopResponse")throw new I(`Expected variant name 'ChonkBatchVerifierStopResponse' but got '${r}'`);return $2()})}srsInitGrumpkinSrs(e){const n=c8(e);return Y(this.backend,[["SrsInitGrumpkinSrs",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="SrsInitGrumpkinSrsResponse")throw new I(`Expected variant name 'SrsInitGrumpkinSrsResponse' but got '${r}'`);return Y2(s)})}shutdown(e){const n=l8();return Y(this.backend,[["Shutdown",n]]).then(([r,s])=>{if(r==="ErrorResponse")throw new I(s.message||"Unknown error from barretenberg");if(r!=="ShutdownResponse")throw new I(`Expected variant name 'ShutdownResponse' but got '${r}'`);return X2()})}destroy(){return this.backend.destroy?this.backend.destroy():Promise.resolve()}}var Ut;(function(t){t.Wasm="Wasm",t.WasmWorker="WasmWorker",t.NativeUnixSocket="NativeUnixSocket",t.NativeSharedMemory="NativeSharedMemory"})(Ut||(Ut={}));/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const Tf=Symbol("Comlink.proxy"),u8=Symbol("Comlink.endpoint"),d8=Symbol("Comlink.releaseProxy"),ji=Symbol("Comlink.finalizer"),Fs=Symbol("Comlink.thrown"),If=t=>typeof t=="object"&&t!==null||typeof t=="function",h8={canHandle:t=>If(t)&&t[Tf],serialize(t){const{port1:e,port2:n}=new MessageChannel;return Hf(t,e),[n,[n]]},deserialize(t){return t.start(),Df(t)}},b8={canHandle:t=>If(t)&&Fs in t,serialize({value:t}){let e;return t instanceof Error?e={isError:!0,value:{message:t.message,name:t.name,stack:t.stack}}:e={isError:!1,value:t},[e,[]]},deserialize(t){throw t.isError?Object.assign(new Error(t.value.message),t.value):t.value}},Nf=new Map([["proxy",h8],["throw",b8]]);function p8(t,e){for(const n of t)if(e===n||n==="*"||n instanceof RegExp&&n.test(e))return!0;return!1}function Hf(t,e=globalThis,n=["*"]){e.addEventListener("message",function r(s){if(!s||!s.data)return;if(!p8(n,s.origin)){console.warn(`Invalid origin '${s.origin}' for comlink proxy`);return}const{id:i,type:a,path:o}=Object.assign({path:[]},s.data),c=(s.data.argumentList||[]).map(Dn);let l;try{const f=o.slice(0,-1).reduce((p,_)=>p[_],t),h=o.reduce((p,_)=>p[_],t);switch(a){case"GET":l=h;break;case"SET":f[o.slice(-1)[0]]=Dn(s.data.value),l=!0;break;case"APPLY":l=h.apply(f,c);break;case"CONSTRUCT":{const p=new h(...c);l=Mf(p)}break;case"ENDPOINT":{const{port1:p,port2:_}=new MessageChannel;Hf(t,_),l=w8(p,[p])}break;case"RELEASE":l=void 0;break;default:return}}catch(f){l={value:f,[Fs]:0}}Promise.resolve(l).catch(f=>({value:f,[Fs]:0})).then(f=>{const[h,p]=Vs(f);e.postMessage(Object.assign(Object.assign({},h),{id:i}),p),a==="RELEASE"&&(e.removeEventListener("message",r),Of(e),ji in t&&typeof t[ji]=="function"&&t[ji]())}).catch(f=>{const[h,p]=Vs({value:new TypeError("Unserializable return value"),[Fs]:0});e.postMessage(Object.assign(Object.assign({},h),{id:i}),p)})}),e.start&&e.start()}function _8(t){return t.constructor.name==="MessagePort"}function Of(t){_8(t)&&t.close()}function Df(t,e){const n=new Map;return t.addEventListener("message",function(s){const{data:i}=s;if(!i||!i.id)return;const a=n.get(i.id);if(a)try{a(i)}finally{n.delete(i.id)}}),Ha(t,n,[],e)}function bs(t){if(t)throw new Error("Proxy has been released and is not useable")}function Uf(t){return kr(t,new Map,{type:"RELEASE"}).then(()=>{Of(t)})}const zs=new WeakMap,Gs="FinalizationRegistry"in globalThis&&new FinalizationRegistry(t=>{const e=(zs.get(t)||0)-1;zs.set(t,e),e===0&&Uf(t)});function m8(t,e){const n=(zs.get(e)||0)+1;zs.set(e,n),Gs&&Gs.register(t,e,t)}function g8(t){Gs&&Gs.unregister(t)}function Ha(t,e,n=[],r=function(){}){let s=!1;const i=new Proxy(r,{get(a,o){if(bs(s),o===d8)return()=>{g8(i),Uf(t),e.clear(),s=!0};if(o==="then"){if(n.length===0)return{then:()=>i};const c=kr(t,e,{type:"GET",path:n.map(l=>l.toString())}).then(Dn);return c.then.bind(c)}return Ha(t,e,[...n,o])},set(a,o,c){bs(s);const[l,f]=Vs(c);return kr(t,e,{type:"SET",path:[...n,o].map(h=>h.toString()),value:l},f).then(Dn)},apply(a,o,c){bs(s);const l=n[n.length-1];if(l===u8)return kr(t,e,{type:"ENDPOINT"}).then(Dn);if(l==="bind")return Ha(t,e,n.slice(0,-1));const[f,h]=sc(c);return kr(t,e,{type:"APPLY",path:n.map(p=>p.toString()),argumentList:f},h).then(Dn)},construct(a,o){bs(s);const[c,l]=sc(o);return kr(t,e,{type:"CONSTRUCT",path:n.map(f=>f.toString()),argumentList:c},l).then(Dn)}});return m8(i,t),i}function y8(t){return Array.prototype.concat.apply([],t)}function sc(t){const e=t.map(Vs);return[e.map(n=>n[0]),y8(e.map(n=>n[1]))]}const Lf=new WeakMap;function w8(t,e){return Lf.set(t,e),t}function Mf(t){return Object.assign(t,{[Tf]:!0})}function Vs(t){for(const[e,n]of Nf)if(n.canHandle(t)){const[r,s]=n.serialize(t);return[{type:"HANDLER",name:e,value:r},s]}return[{type:"RAW",value:t},Lf.get(t)||[]]}function Dn(t){switch(t.type){case"HANDLER":return Nf.get(t.name).deserialize(t.value);case"RAW":return t.value}}function kr(t,e,n,r){return new Promise(s=>{const i=x8();e.set(i,s),t.start&&t.start(),t.postMessage(Object.assign({id:i},n),r)})}function x8(){return new Array(4).fill(0).map(()=>Math.floor(Math.random()*Number.MAX_SAFE_INTEGER).toString(16)).join("-")}function zf(){const t=typeof window<"u"?window:globalThis;return typeof SharedArrayBuffer<"u"&&t.crossOriginIsolated}function Gf(t){return Df(t)}function E8(){return navigator.hardwareConcurrency}function A8(t){return typeof navigator<"u"&&navigator.hardwareConcurrency?navigator.hardwareConcurrency:(t("Could not detect environment to query number of threads. Falling back to one thread."),1)}function Vf(t,e){t.addEventListener("message",function n(r){r.data&&r.data.ready===!0&&(t.removeEventListener("message",n),e())})}async function k8(){const t=new Worker(new URL(""+new URL("thread.worker-BlDTM8eN.js",import.meta.url).href,import.meta.url),{type:"module"});return await new Promise(e=>Vf(t,e)),t}const v8=t=>{const n=(()=>{if(typeof window<"u"&&window.crypto)return window.crypto;if(typeof globalThis<"u"&&globalThis.crypto)return globalThis.crypto})();if(!n)throw new Error("randomBytes UnsupportedEnvironment");const r=new Uint8Array(t),s=65536;if(t>s)for(let i=0;i<t;i+=s)n.getRandomValues(r.subarray(i,i+s));else n.getRandomValues(r);return r};class C8{memory;instance;logger=()=>{};getImportObj(e){return{wasi_snapshot_preview1:{random_get:(r,s)=>{r=r>>>0;const i=v8(s);this.getMemory().set(i,r)},clock_time_get:(r,s,i)=>{i=i>>>0;const a=BigInt(new Date().getTime())*1000000n;new DataView(this.getMemory().buffer).setBigUint64(i,a,!0)},proc_exit:()=>{throw this.logger("PANIC: proc_exit was called."),new Error}},env:{logstr:r=>{const s=this.stringFromAddress(r),i=this.getMemory(),a=`${s} (mem: ${(i.length/(1024*1024)).toFixed(2)}MiB)`;this.logger(a)},throw_or_abort_impl:r=>{const s=this.stringFromAddress(r);throw new Error(s)},memory:e}}}exports(){return this.instance.exports}call(e,...n){if(!this.exports()[e])throw new Error(`WASM function ${e} not found.`);try{return this.exports()[e](...n)>>>0}catch(r){const s=`WASM function ${e} aborted, error: ${r}`;throw this.logger(s),this.logger(r.stack),r}}memSize(){return this.getMemory().length}getMemorySlice(e,n){return this.getMemory().subarray(e,n).slice()}writeMemory(e,n){this.getMemory().set(n,e)}getMemory(){return new Uint8Array(this.memory.buffer)}stringFromAddress(e){e=e>>>0;const n=this.getMemory();let r=e;for(;n[r]!==0;++r);return new TextDecoder("ascii").decode(n.slice(e,r))}}class S8{wasm;allocs=[];inScratchPtr=0;outScratchPtr=1024;constructor(e){this.wasm=e}getInputs(e){return e.map(n=>{if(typeof n=="object"){const r=n.length;if(this.inScratchPtr+r<=this.outScratchPtr){const s=this.inScratchPtr;return this.inScratchPtr+=r,this.wasm.writeMemory(s,n),s}else{const s=this.wasm.call("bbmalloc",r);return this.wasm.writeMemory(s,n),this.allocs.push(s),s}}else return n})}getOutputPtrs(e){return e.map(n=>{const r=n||4;if(this.inScratchPtr+r<=this.outScratchPtr)return this.outScratchPtr-=r,this.outScratchPtr;{const s=this.wasm.call("bbmalloc",r);return this.allocs.push(s),s}})}addOutputPtr(e){e>=1024&&this.allocs.push(e)}freeAll(){for(const e of this.allocs)this.wasm.call("bbfree",e)}}class ko extends C8{static MAX_THREADS=32;workers=[];remoteWasms=[];nextWorker=0;nextThreadId=1;useCustomLogger=!1;msgpackInputScratch=0;msgpackOutputScratch=0;MSGPACK_SCRATCH_SIZE=1024*1024*8;getNumThreads(){return this.workers.length+1}async init(e,n=Math.min(E8(),ko.MAX_THREADS),r,s=35,i=this.getDefaultMaximumMemoryPages(),a=!1){this.useCustomLogger=r!==void 0,this.logger=r??(()=>{});const o=s*2**16/(1024*1024),c=i*2**16/(1024*1024),l=zf();this.logger(`Initializing bb wasm: initial memory ${s} pages ${o}MiB; max memory: ${i} pages, ${c}MiB; threads: ${n}; shared memory: ${l}`),this.memory=new WebAssembly.Memory({initial:s,maximum:i,shared:l});const f=await WebAssembly.instantiate(e,this.getImportObj(this.memory));if(this.instance=f,this.call("_initialize"),this.msgpackInputScratch=this.call("bbmalloc",this.MSGPACK_SCRATCH_SIZE),this.msgpackOutputScratch=this.call("bbmalloc",this.MSGPACK_SCRATCH_SIZE),this.logger(`Allocated msgpack scratch buffers: input @ ${this.msgpackInputScratch}, output @ ${this.msgpackOutputScratch} (${this.MSGPACK_SCRATCH_SIZE} bytes each)`),n>1&&(this.logger(`Creating ${n} worker threads`),this.workers=await Promise.all(Array.from({length:n-1}).map(k8)),this.useCustomLogger&&this.workers.forEach(h=>this.setupWorkerLogForwarding(h)),this.remoteWasms=await Promise.all(this.workers.map(Gf)),await Promise.all(this.remoteWasms.map(h=>h.initThread(e,this.memory,this.useCustomLogger))),a))for(const h of this.workers)h.unref()}getDefaultMaximumMemoryPages(){return typeof self<"u"&&typeof self.navigator<"u"&&/iPad|iPhone/.test(self.navigator.userAgent)?2**14:2**16}setupWorkerLogForwarding(e){const n=r=>{r&&typeof r=="object"&&"type"in r&&r.type==="log"&&"msg"in r&&this.logger(r.msg)};"on"in e&&typeof e.on=="function"?e.on("message",n):"addEventListener"in e&&e.addEventListener("message",r=>{n(r.data)})}async destroy(){await Promise.all(this.workers.map(e=>e.terminate()))}getImportObj(e){const n=super.getImportObj(e);return{...n,wasi:{"thread-spawn":r=>{r=r>>>0;const s=this.nextThreadId++,i=this.nextWorker++%this.remoteWasms.length;return this.remoteWasms[i].call("wasi_thread_start",s,r).catch(this.logger),s}},env:{...n.env,env_hardware_concurrency:()=>this.remoteWasms.length+1}}}callWasmExport(e,n,r){const s=new S8(this),i=s.getInputs(n),a=s.getOutputPtrs(r);this.call(e,...i,...a);const o=this.getOutputArgs(r,a,s);return s.freeAll(),o}getOutputArgs(e,n,r){return e.map((s,i)=>{if(s)return this.getMemorySlice(n[i],n[i]+s);const a=this.getMemorySlice(n[i],n[i]+4),o=new DataView(a.buffer,a.byteOffset,a.byteLength).getUint32(0,!0);r.addOutputPtr(o);const c=this.getMemorySlice(o,o+4),l=new DataView(c.buffer,c.byteOffset,c.byteLength).getUint32(0,!1);return this.getMemorySlice(o+4,o+4+l)})}cbindCall(e,n){const r=n.length>this.MSGPACK_SCRATCH_SIZE;let s;r?s=this.call("bbmalloc",n.length):s=this.msgpackInputScratch,this.writeMemory(s,n);const i=8,a=this.msgpackOutputScratch,o=this.msgpackOutputScratch+4,c=this.msgpackOutputScratch+i,l=this.MSGPACK_SCRATCH_SIZE-i;let f=this.getMemory(),h=new DataView(f.buffer);h.setUint32(a,c,!0),h.setUint32(o,l,!0),this.call(e,s,n.length,a,o),r&&this.call("bbfree",s),f=this.getMemory(),h=new DataView(f.buffer);const p=h.getUint32(a,!0),_=h.getUint32(o,!0),y=p===c,g=this.getMemorySlice(p,p+_);return y||this.call("bbfree",p),g}}const P8="modulepreload",B8=function(t,e){return new URL(t,e).href},ic={},ac=function(e,n,r){let s=Promise.resolve();if(n&&n.length>0){const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),c=o?.nonce||o?.getAttribute("nonce");s=Promise.allSettled(n.map(l=>{if(l=B8(l,r),l in ic)return;ic[l]=!0;const f=l.endsWith(".css"),h=f?'[rel="stylesheet"]':"";if(!!r)for(let y=a.length-1;y>=0;y--){const g=a[y];if(g.href===l&&(!f||g.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${l}"]${h}`))return;const _=document.createElement("link");if(_.rel=f?"stylesheet":P8,f||(_.as="script"),_.crossOrigin="",_.href=l,c&&_.setAttribute("nonce",c),document.head.appendChild(_),f)return new Promise((y,g)=>{_.addEventListener("load",y),_.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${l}`)))})}))}function i(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return s.then(a=>{for(const o of a||[])o.status==="rejected"&&i(o.reason);return e().catch(i)})};async function R8(t,e){let n;if(e){const o=t?"-threads":"",c=e.split("/").slice(0,-1).join("/"),l=e.split("/").pop(),[f,...h]=l.split(".");n=`${c}/${f}${o}.${h.join(".")}`}else n=t?(await ac(async()=>{const{default:o}=await import("./barretenberg-threads-Dcjt-VDe.js");return{default:o}},[],import.meta.url)).default:(await ac(async()=>{const{default:o}=await import("./barretenberg-DpEIVMzh.js");return{default:o}},[],import.meta.url)).default;const s=await(await fetch(n)).arrayBuffer(),i=new Uint8Array(s);return i[0]===31&&i[1]===139&&i[2]===8?bb.ungzip(i).buffer:i}async function oc(t=32,e,n=()=>{}){const r=zf(),s=r?await A8(n):1,i=Math.min(t,s,32);n(`Fetching bb wasm from ${e??"default location"}`);const a=await R8(r,e);n(`Compiling bb wasm of ${a.byteLength} bytes`);const o=await WebAssembly.compile(a);return n("Compilation of bb wasm complete"),{module:o,threads:i}}async function F8(){const t=new Worker(new URL(""+new URL("main.worker-LHRgRRxR.js",import.meta.url).href,import.meta.url),{type:"module"});return await new Promise(e=>Vf(t,e)),t}class qs{wasm;worker;constructor(e,n){this.wasm=e,this.worker=n}static async new(e={}){if(e.useWorker??!0){const r=await F8(),s=Gf(r),{module:i,threads:a}=await oc(e.threads,e.wasmPath,e.logger);return await s.init(i,a,Mf(e.logger??(()=>{})),e.memory?.initial,e.memory?.maximum),e.unref&&r.unref(),new qs(s,r)}else{const r=new ko,{module:s,threads:i}=await oc(e.threads,e.wasmPath,e.logger);return await r.init(s,i,e.logger,e.memory?.initial,e.memory?.maximum,e.unref),new qs(r)}}async call(e){return this.wasm.cbindCall("bbapi",e)}async destroy(){await this.wasm.destroy(),this.worker&&await this.worker.terminate()}}async function ps(t,e,n){switch(t){case Ut.Wasm:case Ut.WasmWorker:{const r=t===Ut.WasmWorker;n(`Using WASM backend (worker: ${r})`);const s=await qs.new({threads:e.threads,wasmPath:e.wasmPath,logger:n,memory:e.memory,useWorker:r});return new li(s,e)}default:throw new Error(`Unknown backend type: ${t}`)}}function Zi(t){const e=[];return t.forEach(function(n){let r=n.toString(16);r.length%2&&(r="0"+r),e.push(r)}),"0x"+e.join("")}function T8(t){const e=BigInt(t).toString(16).padStart(64,"0"),n=e.length/2,r=new Uint8Array(n);let s=0,i=0;for(;s<n;)r[s]=parseInt(e.slice(i,i+2),16),s+=1,i+=2;return r}function yr(t){if(t?.verifierTarget){if([t.keccak,t.keccakZK,t.starknet,t.starknetZK].filter(Boolean).length>0)throw new Error("Cannot use verifierTarget with legacy options (keccak, keccakZK, starknet, starknetZK). Use verifierTarget alone.");switch(t.verifierTarget){case"evm":return{ipaAccumulation:!1,oracleHashType:"keccak",disableZk:!1,optimizedSolidityVerifier:!1};case"evm-no-zk":return{ipaAccumulation:!1,oracleHashType:"keccak",disableZk:!0,optimizedSolidityVerifier:!1};case"noir-recursive":return{ipaAccumulation:!1,oracleHashType:"poseidon2",disableZk:!1,optimizedSolidityVerifier:!1};case"noir-recursive-no-zk":return{ipaAccumulation:!1,oracleHashType:"poseidon2",disableZk:!0,optimizedSolidityVerifier:!1};case"noir-rollup":return{ipaAccumulation:!0,oracleHashType:"poseidon2",disableZk:!1,optimizedSolidityVerifier:!1};case"noir-rollup-no-zk":return{ipaAccumulation:!0,oracleHashType:"poseidon2",disableZk:!0,optimizedSolidityVerifier:!1};case"starknet":return{ipaAccumulation:!1,oracleHashType:"starknet",disableZk:!1,optimizedSolidityVerifier:!1};case"starknet-no-zk":return{ipaAccumulation:!1,oracleHashType:"starknet",disableZk:!0,optimizedSolidityVerifier:!1}}}return{ipaAccumulation:!1,oracleHashType:t?.keccak||t?.keccakZK?"keccak":t?.starknet||t?.starknetZK?"starknet":"poseidon2",disableZk:!!(t?.keccak||t?.starknet),optimizedSolidityVerifier:!1}}class I8{api;acirUncompressedBytecode;constructor(e,n){this.api=n,this.acirUncompressedBytecode=N8(e)}async generateProof(e,n){const r=bo(e),{proof:s,publicInputs:i}=await this.api.circuitProve({witness:r,circuit:{name:"circuit",bytecode:this.acirUncompressedBytecode,verificationKey:new Uint8Array(0)},settings:yr(n)});console.log(`Generated proof for circuit with ${i.length} public inputs and ${s.length} fields.`);const a=new Uint8Array(s.length*32);return s.forEach((o,c)=>{a.set(o,c*32)}),{proof:a,publicInputs:i.map(Zi)}}async verifyProof(e,n){const r=[];for(let a=0;a<e.proof.length;a+=32)r.push(e.proof.slice(a,a+32));const s=await this.api.circuitComputeVk({circuit:{name:"circuit",bytecode:this.acirUncompressedBytecode},settings:yr(n)}),{verified:i}=await this.api.circuitVerify({verificationKey:s.bytes,publicInputs:e.publicInputs.map(T8),proof:r,settings:yr(n)});return i}async getVerificationKey(e){return(await this.api.circuitComputeVk({circuit:{name:"circuit",bytecode:this.acirUncompressedBytecode},settings:yr(e)})).bytes}async getSolidityVerifier(e,n){return(await this.api.circuitWriteSolidityVerifier({verificationKey:e,settings:yr(n)})).solidityCode}async generateRecursiveProofArtifacts(e,n,r){const s=await this.api.circuitComputeVk({circuit:{name:"circuit",bytecode:this.acirUncompressedBytecode},settings:yr(r)}),i=[];for(let a=0;a<s.bytes.length;a+=32){const o=s.bytes.slice(a,a+32);i.push(Zi(o))}return{proofAsFields:[],vkAsFields:i,vkHash:Zi(s.hash)}}}function N8(t){const e=H8(t);return bo(e)}function H8(t){if(typeof atob=="function")return Uint8Array.from(atob(t),e=>e.charCodeAt(0));throw new Error("atob is not available. Node.js 18+ or browser required.")}const O8=2**19,D8=2**18;class li extends f8{options;constructor(e,n){super(e),this.options=n}static async new(e={}){const n=e.logger??(()=>{});if(e.backend){const r=await ps(e.backend,e,n);return!e.skipSrsInit&&(e.backend===Ut.Wasm||e.backend===Ut.WasmWorker)&&await r.initSRSChonk(e.srsSize),r}if(typeof window>"u")try{return await ps(Ut.NativeUnixSocket,e,n)}catch(r){n(`Unix socket unavailable (${r.message}), falling back to WASM`);const s=await ps(Ut.Wasm,e,n);return e.skipSrsInit||await s.initSRSChonk(e.srsSize),s}else{n("In browser, using WASM over worker backend.");const r=await ps(Ut.WasmWorker,e,n);return e.skipSrsInit||await r.initSRSChonk(e.srsSize),r}}async initSRSChonk(e=this.getDefaultSrsSize()){const n=await _o.new(e,this.options.crsPath,this.options.logger),r=await mo.new(2**16,this.options.crsPath,this.options.logger),s=await this.srsInitSrs({pointsBuf:n.getG1Data(),numPoints:n.numPoints,g2Point:n.getG2Data()});s.pointsBuf.length>0&&await n.cacheUncompressed(s.pointsBuf),await this.srsInitGrumpkinSrs({pointsBuf:r.getG1Data(),numPoints:r.numPoints})}getDefaultSrsSize(){return typeof self<"u"&&typeof self.navigator<"u"&&/iPad|iPhone/.test(self.navigator.userAgent)?D8:O8}async acirGetCircuitSizes(e,n,r){const s=await this.circuitStats({circuit:{name:"",bytecode:e,verificationKey:new Uint8Array},includeGatesPerOpcode:!1,settings:{ipaAccumulation:!1,oracleHashType:r?"poseidon2":"keccak",disableZk:!n,optimizedSolidityVerifier:!1}});return[s.numGates,s.numGatesDyadic]}async destroy(){return super.destroy()}static async initSingleton(e={}){c0||(c0=li.new({...e,unref:!0}));try{return pn=await c0,pn}catch(n){throw pn=void 0,c0=void 0,n}}static async destroySingleton(){pn&&(await pn.destroy(),pn=void 0,c0=void 0)}static getSingleton(){if(!pn)throw new Error("First call Barretenberg.initSingleton() on @aztec/bb.js module.");return pn}}let c0,pn;const U8="6.13.4";function L8(t,e,n){const r=e.split("|").map(i=>i.trim());for(let i=0;i<r.length;i++)switch(e){case"any":return;case"bigint":case"boolean":case"number":case"string":if(typeof t===e)return}const s=new Error(`invalid value for type ${e}`);throw s.code="INVALID_ARGUMENT",s.argument=`value.${n}`,s.value=t,s}async function Xe(t){const e=Object.keys(t);return(await Promise.all(e.map(r=>Promise.resolve(t[r])))).reduce((r,s,i)=>(r[e[i]]=s,r),{})}function ee(t,e,n){for(let r in e){let s=e[r];const i=n?n[r]:null;i&&L8(s,i,r),Object.defineProperty(t,r,{enumerable:!0,value:s,writable:!1})}}function Cr(t){if(t==null)return"null";if(Array.isArray(t))return"[ "+t.map(Cr).join(", ")+" ]";if(t instanceof Uint8Array){const e="0123456789abcdef";let n="0x";for(let r=0;r<t.length;r++)n+=e[t[r]>>4],n+=e[t[r]&15];return n}if(typeof t=="object"&&typeof t.toJSON=="function")return Cr(t.toJSON());switch(typeof t){case"boolean":case"symbol":return t.toString();case"bigint":return BigInt(t).toString();case"number":return t.toString();case"string":return JSON.stringify(t);case"object":{const e=Object.keys(t);return e.sort(),"{ "+e.map(n=>`${Cr(n)}: ${Cr(t[n])}`).join(", ")+" }"}}return"[ COULD NOT SERIALIZE ]"}function $e(t,e){return t&&t.code===e}function vo(t){return $e(t,"CALL_EXCEPTION")}function Fe(t,e,n){let r=t;{const i=[];if(n){if("message"in n||"code"in n||"name"in n)throw new Error(`value will overwrite populated values: ${Cr(n)}`);for(const a in n){if(a==="shortMessage")continue;const o=n[a];i.push(a+"="+Cr(o))}}i.push(`code=${e}`),i.push(`version=${U8}`),i.length&&(t+=" ("+i.join(", ")+")")}let s;switch(e){case"INVALID_ARGUMENT":s=new TypeError(t);break;case"NUMERIC_FAULT":case"BUFFER_OVERRUN":s=new RangeError(t);break;default:s=new Error(t)}return ee(s,{code:e}),n&&Object.assign(s,n),s.shortMessage==null&&ee(s,{shortMessage:r}),s}function O(t,e,n,r){if(!t)throw Fe(e,n,r)}function w(t,e,n,r){O(t,e,"INVALID_ARGUMENT",{argument:n,value:r})}function qf(t,e,n){n==null&&(n=""),n&&(n=": "+n),O(t>=e,"missing arguemnt"+n,"MISSING_ARGUMENT",{count:t,expectedCount:e}),O(t<=e,"too many arguments"+n,"UNEXPECTED_ARGUMENT",{count:t,expectedCount:e})}["NFD","NFC","NFKD","NFKC"].reduce((t,e)=>{try{if("test".normalize(e)!=="test")throw new Error("bad");if(e==="NFD"&&"é".normalize("NFD")!=="é")throw new Error("broken");t.push(e)}catch{}return t},[]);function $0(t,e,n){if(n==null&&(n=""),t!==e){let r=n,s="new";n&&(r+=".",s+=" "+n),O(!1,`private constructor; use ${r}from* methods`,"UNSUPPORTED_OPERATION",{operation:s})}}function Kf(t,e,n){if(t instanceof Uint8Array)return n?new Uint8Array(t):t;if(typeof t=="string"&&t.match(/^0x(?:[0-9a-f][0-9a-f])*$/i)){const r=new Uint8Array((t.length-2)/2);let s=2;for(let i=0;i<r.length;i++)r[i]=parseInt(t.substring(s,s+2),16),s+=2;return r}w(!1,"invalid BytesLike value",e||"value",t)}function ce(t,e){return Kf(t,e,!1)}function et(t,e){return Kf(t,e,!0)}function Ee(t,e){return!(typeof t!="string"||!t.match(/^0x[0-9A-Fa-f]*$/)||typeof e=="number"&&t.length!==2+2*e||e===!0&&t.length%2!==0)}function Co(t){return Ee(t,!0)||t instanceof Uint8Array}const cc="0123456789abcdef";function J(t){const e=ce(t);let n="0x";for(let r=0;r<e.length;r++){const s=e[r];n+=cc[(s&240)>>4]+cc[s&15]}return n}function Ne(t){return"0x"+t.map(e=>J(e).substring(2)).join("")}function Ir(t){return Ee(t,!0)?(t.length-2)/2:ce(t).length}function Te(t,e,n){const r=ce(t);return n!=null&&n>r.length&&O(!1,"cannot slice beyond data bounds","BUFFER_OVERRUN",{buffer:r,length:r.length,offset:n}),J(r.slice(e??0,n??r.length))}function Wf(t,e,n){const r=ce(t);O(e>=r.length,"padding exceeds data length","BUFFER_OVERRUN",{buffer:new Uint8Array(r),length:e,offset:e+1});const s=new Uint8Array(e);return s.fill(0),n?s.set(r,e-r.length):s.set(r,0),J(s)}function rr(t,e){return Wf(t,e,!0)}function M8(t,e){return Wf(t,e,!1)}const fi=BigInt(0),St=BigInt(1),Sr=9007199254740991;function Ks(t,e){const n=ui(t,"value"),r=BigInt(se(e,"width"));if(O(n>>r===fi,"overflow","NUMERIC_FAULT",{operation:"fromTwos",fault:"overflow",value:t}),n>>r-St){const s=(St<<r)-St;return-((~n&s)+St)}return n}function Qf(t,e){let n=X(t,"value");const r=BigInt(se(e,"width")),s=St<<r-St;if(n<fi){n=-n,O(n<=s,"too low","NUMERIC_FAULT",{operation:"toTwos",fault:"overflow",value:t});const i=(St<<r)-St;return(~n&i)+St}else O(n<s,"too high","NUMERIC_FAULT",{operation:"toTwos",fault:"overflow",value:t});return n}function Vn(t,e){const n=ui(t,"value"),r=BigInt(se(e,"bits"));return n&(St<<r)-St}function X(t,e){switch(typeof t){case"bigint":return t;case"number":return w(Number.isInteger(t),"underflow",e||"value",t),w(t>=-Sr&&t<=Sr,"overflow",e||"value",t),BigInt(t);case"string":try{if(t==="")throw new Error("empty string");return t[0]==="-"&&t[1]!=="-"?-BigInt(t.substring(1)):BigInt(t)}catch(n){w(!1,`invalid BigNumberish string: ${n.message}`,e||"value",t)}}w(!1,"invalid BigNumberish value",e||"value",t)}function ui(t,e){const n=X(t,e);return O(n>=fi,"unsigned value cannot be negative","NUMERIC_FAULT",{fault:"overflow",operation:"getUint",value:t}),n}const lc="0123456789abcdef";function di(t){if(t instanceof Uint8Array){let e="0x0";for(const n of t)e+=lc[n>>4],e+=lc[n&15];return BigInt(e)}return X(t)}function se(t,e){switch(typeof t){case"bigint":return w(t>=-Sr&&t<=Sr,"overflow",e||"value",t),Number(t);case"number":return w(Number.isInteger(t),"underflow",e||"value",t),w(t>=-Sr&&t<=Sr,"overflow",e||"value",t),t;case"string":try{if(t==="")throw new Error("empty string");return se(BigInt(t),e)}catch(n){w(!1,`invalid numeric string: ${n.message}`,e||"value",t)}}w(!1,"invalid numeric value",e||"value",t)}function z8(t){return se(di(t))}function cn(t,e){let r=ui(t,"value").toString(16);if(e==null)r.length%2&&(r="0"+r);else{const s=se(e,"width");for(O(s*2>=r.length,`value exceeds width (${s} bytes)`,"NUMERIC_FAULT",{operation:"toBeHex",fault:"overflow",value:t});r.length<s*2;)r="0"+r}return"0x"+r}function nt(t){const e=ui(t,"value");if(e===fi)return new Uint8Array([]);let n=e.toString(16);n.length%2&&(n="0"+n);const r=new Uint8Array(n.length/2);for(let s=0;s<r.length;s++){const i=s*2;r[s]=parseInt(n.substring(i,i+2),16)}return r}function Pr(t){let e=J(Co(t)?t:nt(t)).substring(2);for(;e.startsWith("0");)e=e.substring(1);return e===""&&(e="0"),"0x"+e}const fc="123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";BigInt(0);const uc=BigInt(58);function G8(t){const e=ce(t);let n=di(e),r="";for(;n;)r=fc[Number(n%uc)]+r,n/=uc;for(let s=0;s<e.length&&!e[s];s++)r=fc[0]+r;return r}function V8(t){t=atob(t);const e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return ce(e)}function q8(t){const e=ce(t);let n="";for(let r=0;r<e.length;r++)n+=String.fromCharCode(e[r]);return btoa(n)}class jf{filter;emitter;#e;constructor(e,n,r){this.#e=n,ee(this,{emitter:e,filter:r})}async removeListener(){this.#e!=null&&await this.emitter.off(this.filter,this.#e)}}function K8(t,e,n,r,s){w(!1,`invalid codepoint at offset ${e}; ${t}`,"bytes",n)}function Zf(t,e,n,r,s){if(t==="BAD_PREFIX"||t==="UNEXPECTED_CONTINUE"){let i=0;for(let a=e+1;a<n.length&&n[a]>>6===2;a++)i++;return i}return t==="OVERRUN"?n.length-e-1:0}function W8(t,e,n,r,s){return t==="OVERLONG"?(w(typeof s=="number","invalid bad code point for replacement","badCodepoint",s),r.push(s),0):(r.push(65533),Zf(t,e,n))}const Q8=Object.freeze({error:K8,ignore:Zf,replace:W8});function j8(t,e){e==null&&(e=Q8.error);const n=ce(t,"bytes"),r=[];let s=0;for(;s<n.length;){const i=n[s++];if(!(i>>7)){r.push(i);continue}let a=null,o=null;if((i&224)===192)a=1,o=127;else if((i&240)===224)a=2,o=2047;else if((i&248)===240)a=3,o=65535;else{(i&192)===128?s+=e("UNEXPECTED_CONTINUE",s-1,n,r):s+=e("BAD_PREFIX",s-1,n,r);continue}if(s-1+a>=n.length){s+=e("OVERRUN",s-1,n,r);continue}let c=i&(1<<8-a-1)-1;for(let l=0;l<a;l++){let f=n[s];if((f&192)!=128){s+=e("MISSING_CONTINUE",s,n,r),c=null;break}c=c<<6|f&63,s++}if(c!==null){if(c>1114111){s+=e("OUT_OF_RANGE",s-1-a,n,r,c);continue}if(c>=55296&&c<=57343){s+=e("UTF16_SURROGATE",s-1-a,n,r,c);continue}if(c<=o){s+=e("OVERLONG",s-1-a,n,r,c);continue}r.push(c)}}return r}function an(t,e){w(typeof t=="string","invalid string value","str",t);let n=[];for(let r=0;r<t.length;r++){const s=t.charCodeAt(r);if(s<128)n.push(s);else if(s<2048)n.push(s>>6|192),n.push(s&63|128);else if((s&64512)==55296){r++;const i=t.charCodeAt(r);w(r<t.length&&(i&64512)===56320,"invalid surrogate pair","str",t);const a=65536+((s&1023)<<10)+(i&1023);n.push(a>>18|240),n.push(a>>12&63|128),n.push(a>>6&63|128),n.push(a&63|128)}else n.push(s>>12|224),n.push(s>>6&63|128),n.push(s&63|128)}return new Uint8Array(n)}function Z8(t){return t.map(e=>e<=65535?String.fromCharCode(e):(e-=65536,String.fromCharCode((e>>10&1023)+55296,(e&1023)+56320))).join("")}function Ws(t,e){return Z8(j8(t,e))}function Jf(t){async function e(n,r){O(r==null||!r.cancelled,"request cancelled before sending","CANCELLED");const s=n.url.split(":")[0].toLowerCase();O(s==="http"||s==="https",`unsupported protocol ${s}`,"UNSUPPORTED_OPERATION",{info:{protocol:s},operation:"request"}),O(s==="https"||!n.credentials||n.allowInsecureAuthentication,"insecure authorized connections unsupported","UNSUPPORTED_OPERATION",{operation:"request"});let i=null;const a=new AbortController,o=setTimeout(()=>{i=Fe("request timeout","TIMEOUT"),a.abort()},n.timeout);r&&r.addListener(()=>{i=Fe("request cancelled","CANCELLED"),a.abort()});const c={method:n.method,headers:new Headers(Array.from(n)),body:n.body||void 0,signal:a.signal};let l;try{l=await fetch(n.url,c)}catch(_){throw clearTimeout(o),i||_}clearTimeout(o);const f={};l.headers.forEach((_,y)=>{f[y.toLowerCase()]=_});const h=await l.arrayBuffer(),p=h==null?null:new Uint8Array(h);return{statusCode:l.status,statusMessage:l.statusText,headers:f,body:p}}return e}const J8=12,$8=250;let dc=Jf();const Y8=new RegExp("^data:([^;:]*)?(;base64)?,(.*)$","i"),X8=new RegExp("^ipfs://(ipfs/)?(.*)$","i");let Ji=!1;async function $f(t,e){try{const n=t.match(Y8);if(!n)throw new Error("invalid data");return new Bn(200,"OK",{"content-type":n[1]||"text/plain"},n[2]?V8(n[3]):t_(n[3]))}catch{return new Bn(599,"BAD REQUEST (invalid data: URI)",{},null,new ln(t))}}function Yf(t){async function e(n,r){try{const s=n.match(X8);if(!s)throw new Error("invalid link");return new ln(`${t}${s[2]}`)}catch{return new Bn(599,"BAD REQUEST (invalid IPFS URI)",{},null,new ln(n))}}return e}const _s={data:$f,ipfs:Yf("https://gateway.ipfs.io/ipfs/")},Xf=new WeakMap;class e_{#e;#t;constructor(e){this.#e=[],this.#t=!1,Xf.set(e,()=>{if(!this.#t){this.#t=!0;for(const n of this.#e)setTimeout(()=>{n()},0);this.#e=[]}})}addListener(e){O(!this.#t,"singal already cancelled","UNSUPPORTED_OPERATION",{operation:"fetchCancelSignal.addCancelListener"}),this.#e.push(e)}get cancelled(){return this.#t}checkSignal(){O(!this.cancelled,"cancelled","CANCELLED",{})}}function ms(t){if(t==null)throw new Error("missing signal; should not happen");return t.checkSignal(),t}class ln{#e;#t;#n;#r;#s;#a;#i;#o;#u;#l;#b;#p;#c;#f;#d;get url(){return this.#a}set url(e){this.#a=String(e)}get body(){return this.#i==null?null:new Uint8Array(this.#i)}set body(e){if(e==null)this.#i=void 0,this.#o=void 0;else if(typeof e=="string")this.#i=an(e),this.#o="text/plain";else if(e instanceof Uint8Array)this.#i=e,this.#o="application/octet-stream";else if(typeof e=="object")this.#i=an(JSON.stringify(e)),this.#o="application/json";else throw new Error("invalid body")}hasBody(){return this.#i!=null}get method(){return this.#r?this.#r:this.hasBody()?"POST":"GET"}set method(e){e==null&&(e=""),this.#r=String(e).toUpperCase()}get headers(){const e=Object.assign({},this.#n);return this.#u&&(e.authorization=`Basic ${q8(an(this.#u))}`),this.allowGzip&&(e["accept-encoding"]="gzip"),e["content-type"]==null&&this.#o&&(e["content-type"]=this.#o),this.body&&(e["content-length"]=String(this.body.length)),e}getHeader(e){return this.headers[e.toLowerCase()]}setHeader(e,n){this.#n[String(e).toLowerCase()]=String(n)}clearHeaders(){this.#n={}}[Symbol.iterator](){const e=this.headers,n=Object.keys(e);let r=0;return{next:()=>{if(r<n.length){const s=n[r++];return{value:[s,e[s]],done:!1}}return{value:void 0,done:!0}}}}get credentials(){return this.#u||null}setCredentials(e,n){w(!e.match(/:/),"invalid basic authentication username","username","[REDACTED]"),this.#u=`${e}:${n}`}get allowGzip(){return this.#t}set allowGzip(e){this.#t=!!e}get allowInsecureAuthentication(){return!!this.#e}set allowInsecureAuthentication(e){this.#e=!!e}get timeout(){return this.#s}set timeout(e){w(e>=0,"timeout must be non-zero","timeout",e),this.#s=e}get preflightFunc(){return this.#l||null}set preflightFunc(e){this.#l=e}get processFunc(){return this.#b||null}set processFunc(e){this.#b=e}get retryFunc(){return this.#p||null}set retryFunc(e){this.#p=e}get getUrlFunc(){return this.#d||dc}set getUrlFunc(e){this.#d=e}constructor(e){this.#a=String(e),this.#e=!1,this.#t=!0,this.#n={},this.#r="",this.#s=3e5,this.#f={slotInterval:$8,maxAttempts:J8},this.#d=null}toString(){return`<FetchRequest method=${JSON.stringify(this.method)} url=${JSON.stringify(this.url)} headers=${JSON.stringify(this.headers)} body=${this.#i?J(this.#i):"null"}>`}setThrottleParams(e){e.slotInterval!=null&&(this.#f.slotInterval=e.slotInterval),e.maxAttempts!=null&&(this.#f.maxAttempts=e.maxAttempts)}async#h(e,n,r,s,i){if(e>=this.#f.maxAttempts)return i.makeServerError("exceeded maximum retry limit");O(hc()<=n,"timeout","TIMEOUT",{operation:"request.send",reason:"timeout",request:s}),r>0&&await n_(r);let a=this.clone();const o=(a.url.split(":")[0]||"").toLowerCase();if(o in _s){const f=await _s[o](a.url,ms(s.#c));if(f instanceof Bn){let h=f;if(this.processFunc){ms(s.#c);try{h=await this.processFunc(a,h)}catch(p){(p.throttle==null||typeof p.stall!="number")&&h.makeServerError("error in post-processing function",p).assertOk()}}return h}a=f}this.preflightFunc&&(a=await this.preflightFunc(a));const c=await this.getUrlFunc(a,ms(s.#c));let l=new Bn(c.statusCode,c.statusMessage,c.headers,c.body,s);if(l.statusCode===301||l.statusCode===302){try{const f=l.headers.location||"";return a.redirect(f).#h(e+1,n,0,s,l)}catch{}return l}else if(l.statusCode===429&&(this.retryFunc==null||await this.retryFunc(a,l,e))){const f=l.headers["retry-after"];let h=this.#f.slotInterval*Math.trunc(Math.random()*Math.pow(2,e));return typeof f=="string"&&f.match(/^[1-9][0-9]*$/)&&(h=parseInt(f)),a.clone().#h(e+1,n,h,s,l)}if(this.processFunc){ms(s.#c);try{l=await this.processFunc(a,l)}catch(f){(f.throttle==null||typeof f.stall!="number")&&l.makeServerError("error in post-processing function",f).assertOk();let h=this.#f.slotInterval*Math.trunc(Math.random()*Math.pow(2,e));return f.stall>=0&&(h=f.stall),a.clone().#h(e+1,n,h,s,l)}}return l}send(){return O(this.#c==null,"request already sent","UNSUPPORTED_OPERATION",{operation:"fetchRequest.send"}),this.#c=new e_(this),this.#h(0,hc()+this.timeout,0,this,new Bn(0,"",{},null,this))}cancel(){O(this.#c!=null,"request has not been sent","UNSUPPORTED_OPERATION",{operation:"fetchRequest.cancel"});const e=Xf.get(this);if(!e)throw new Error("missing signal; should not happen");e()}redirect(e){const n=this.url.split(":")[0].toLowerCase(),r=e.split(":")[0].toLowerCase();O(this.method==="GET"&&(n!=="https"||r!=="http")&&e.match(/^https?:/),"unsupported redirect","UNSUPPORTED_OPERATION",{operation:`redirect(${this.method} ${JSON.stringify(this.url)} => ${JSON.stringify(e)})`});const s=new ln(e);return s.method="GET",s.allowGzip=this.allowGzip,s.timeout=this.timeout,s.#n=Object.assign({},this.#n),this.#i&&(s.#i=new Uint8Array(this.#i)),s.#o=this.#o,s}clone(){const e=new ln(this.url);return e.#r=this.#r,this.#i&&(e.#i=this.#i),e.#o=this.#o,e.#n=Object.assign({},this.#n),e.#u=this.#u,this.allowGzip&&(e.allowGzip=!0),e.timeout=this.timeout,this.allowInsecureAuthentication&&(e.allowInsecureAuthentication=!0),e.#l=this.#l,e.#b=this.#b,e.#p=this.#p,e.#f=Object.assign({},this.#f),e.#d=this.#d,e}static lockConfig(){Ji=!0}static getGateway(e){return _s[e.toLowerCase()]||null}static registerGateway(e,n){if(e=e.toLowerCase(),e==="http"||e==="https")throw new Error(`cannot intercept ${e}; use registerGetUrl`);if(Ji)throw new Error("gateways locked");_s[e]=n}static registerGetUrl(e){if(Ji)throw new Error("gateways locked");dc=e}static createGetUrlFunc(e){return Jf()}static createDataGateway(){return $f}static createIpfsGatewayFunc(e){return Yf(e)}}class Bn{#e;#t;#n;#r;#s;#a;toString(){return`<FetchResponse status=${this.statusCode} body=${this.#r?J(this.#r):"null"}>`}get statusCode(){return this.#e}get statusMessage(){return this.#t}get headers(){return Object.assign({},this.#n)}get body(){return this.#r==null?null:new Uint8Array(this.#r)}get bodyText(){try{return this.#r==null?"":Ws(this.#r)}catch{O(!1,"response body is not valid UTF-8 data","UNSUPPORTED_OPERATION",{operation:"bodyText",info:{response:this}})}}get bodyJson(){try{return JSON.parse(this.bodyText)}catch{O(!1,"response body is not valid JSON","UNSUPPORTED_OPERATION",{operation:"bodyJson",info:{response:this}})}}[Symbol.iterator](){const e=this.headers,n=Object.keys(e);let r=0;return{next:()=>{if(r<n.length){const s=n[r++];return{value:[s,e[s]],done:!1}}return{value:void 0,done:!0}}}}constructor(e,n,r,s,i){this.#e=e,this.#t=n,this.#n=Object.keys(r).reduce((a,o)=>(a[o.toLowerCase()]=String(r[o]),a),{}),this.#r=s==null?null:new Uint8Array(s),this.#s=i||null,this.#a={message:""}}makeServerError(e,n){let r;e?r=`CLIENT ESCALATED SERVER ERROR (${this.statusCode} ${this.statusMessage}; ${e})`:(e=`${this.statusCode} ${this.statusMessage}`,r=`CLIENT ESCALATED SERVER ERROR (${e})`);const s=new Bn(599,r,this.headers,this.body,this.#s||void 0);return s.#a={message:e,error:n},s}throwThrottleError(e,n){n==null?n=-1:w(Number.isInteger(n)&&n>=0,"invalid stall timeout","stall",n);const r=new Error(e||"throttling requests");throw ee(r,{stall:n,throttle:!0}),r}getHeader(e){return this.headers[e.toLowerCase()]}hasBody(){return this.#r!=null}get request(){return this.#s}ok(){return this.#a.message===""&&this.statusCode>=200&&this.statusCode<300}assertOk(){if(this.ok())return;let{message:e,error:n}=this.#a;e===""&&(e=`server response ${this.statusCode} ${this.statusMessage}`);let r=null;this.request&&(r=this.request.url);let s=null;try{this.#r&&(s=Ws(this.#r))}catch{}O(!1,e,"SERVER_ERROR",{request:this.request||"unknown request",response:this,error:n,info:{requestUrl:r,responseBody:s,responseStatus:`${this.statusCode} ${this.statusMessage}`}})}}function hc(){return new Date().getTime()}function t_(t){return an(t.replace(/%([0-9a-f][0-9a-f])/gi,(e,n)=>String.fromCharCode(parseInt(n,16))))}function n_(t){return new Promise(e=>setTimeout(e,t))}const r_=BigInt(-1),vt=BigInt(0),Br=BigInt(1),s_=BigInt(5),wr={};let Nr="0000";for(;Nr.length<80;)Nr+=Nr;function In(t){let e=Nr;for(;e.length<t;)e+=e;return BigInt("1"+e.substring(0,t))}function l0(t,e,n){const r=BigInt(e.width);if(e.signed){const s=Br<<r-Br;O(n==null||t>=-s&&t<s,"overflow","NUMERIC_FAULT",{operation:n,fault:"overflow",value:t}),t>vt?t=Ks(Vn(t,r),r):t=-Ks(Vn(-t,r),r)}else{const s=Br<<r;O(n==null||t>=0&&t<s,"overflow","NUMERIC_FAULT",{operation:n,fault:"overflow",value:t}),t=(t%s+s)%s&s-Br}return t}function $i(t){typeof t=="number"&&(t=`fixed128x${t}`);let e=!0,n=128,r=18;if(typeof t=="string"){if(t!=="fixed")if(t==="ufixed")e=!1;else{const i=t.match(/^(u?)fixed([0-9]+)x([0-9]+)$/);w(i,"invalid fixed format","format",t),e=i[1]!=="u",n=parseInt(i[2]),r=parseInt(i[3])}}else if(t){const i=t,a=(o,c,l)=>i[o]==null?l:(w(typeof i[o]===c,"invalid fixed format ("+o+" not "+c+")","format."+o,i[o]),i[o]);e=a("signed","boolean",e),n=a("width","number",n),r=a("decimals","number",r)}w(n%8===0,"invalid FixedNumber width (not byte aligned)","format.width",n),w(r<=80,"invalid FixedNumber decimals (too large)","format.decimals",r);const s=(e?"":"u")+"fixed"+String(n)+"x"+String(r);return{signed:e,width:n,decimals:r,name:s}}function i_(t,e){let n="";t<vt&&(n="-",t*=r_);let r=t.toString();if(e===0)return n+r;for(;r.length<=e;)r=Nr+r;const s=r.length-e;for(r=r.substring(0,s)+"."+r.substring(s);r[0]==="0"&&r[1]!==".";)r=r.substring(1);for(;r[r.length-1]==="0"&&r[r.length-2]!==".";)r=r.substring(0,r.length-1);return n+r}class xn{format;#e;#t;#n;_value;constructor(e,n,r){$0(e,wr,"FixedNumber"),this.#t=n,this.#e=r;const s=i_(n,r.decimals);ee(this,{format:r.name,_value:s}),this.#n=In(r.decimals)}get signed(){return this.#e.signed}get width(){return this.#e.width}get decimals(){return this.#e.decimals}get value(){return this.#t}#r(e){w(this.format===e.format,"incompatible format; use fixedNumber.toFormat","other",e)}#s(e,n){return e=l0(e,this.#e,n),new xn(wr,e,this.#e)}#a(e,n){return this.#r(e),this.#s(this.#t+e.#t,n)}addUnsafe(e){return this.#a(e)}add(e){return this.#a(e,"add")}#i(e,n){return this.#r(e),this.#s(this.#t-e.#t,n)}subUnsafe(e){return this.#i(e)}sub(e){return this.#i(e,"sub")}#o(e,n){return this.#r(e),this.#s(this.#t*e.#t/this.#n,n)}mulUnsafe(e){return this.#o(e)}mul(e){return this.#o(e,"mul")}mulSignal(e){this.#r(e);const n=this.#t*e.#t;return O(n%this.#n===vt,"precision lost during signalling mul","NUMERIC_FAULT",{operation:"mulSignal",fault:"underflow",value:this}),this.#s(n/this.#n,"mulSignal")}#u(e,n){return O(e.#t!==vt,"division by zero","NUMERIC_FAULT",{operation:"div",fault:"divide-by-zero",value:this}),this.#r(e),this.#s(this.#t*this.#n/e.#t,n)}divUnsafe(e){return this.#u(e)}div(e){return this.#u(e,"div")}divSignal(e){O(e.#t!==vt,"division by zero","NUMERIC_FAULT",{operation:"div",fault:"divide-by-zero",value:this}),this.#r(e);const n=this.#t*this.#n;return O(n%e.#t===vt,"precision lost during signalling div","NUMERIC_FAULT",{operation:"divSignal",fault:"underflow",value:this}),this.#s(n/e.#t,"divSignal")}cmp(e){let n=this.value,r=e.value;const s=this.decimals-e.decimals;return s>0?r*=In(s):s<0&&(n*=In(-s)),n<r?-1:n>r?1:0}eq(e){return this.cmp(e)===0}lt(e){return this.cmp(e)<0}lte(e){return this.cmp(e)<=0}gt(e){return this.cmp(e)>0}gte(e){return this.cmp(e)>=0}floor(){let e=this.#t;return this.#t<vt&&(e-=this.#n-Br),e=this.#t/this.#n*this.#n,this.#s(e,"floor")}ceiling(){let e=this.#t;return this.#t>vt&&(e+=this.#n-Br),e=this.#t/this.#n*this.#n,this.#s(e,"ceiling")}round(e){if(e==null&&(e=0),e>=this.decimals)return this;const n=this.decimals-e,r=s_*In(n-1);let s=this.value+r;const i=In(n);return s=s/i*i,l0(s,this.#e,"round"),new xn(wr,s,this.#e)}isZero(){return this.#t===vt}isNegative(){return this.#t<vt}toString(){return this._value}toUnsafeFloat(){return parseFloat(this.toString())}toFormat(e){return xn.fromString(this.toString(),e)}static fromValue(e,n,r){const s=n==null?0:se(n),i=$i(r);let a=X(e,"value");const o=s-i.decimals;if(o>0){const c=In(o);O(a%c===vt,"value loses precision for format","NUMERIC_FAULT",{operation:"fromValue",fault:"underflow",value:e}),a/=c}else o<0&&(a*=In(-o));return l0(a,i,"fromValue"),new xn(wr,a,i)}static fromString(e,n){const r=e.match(/^(-?)([0-9]*)\.?([0-9]*)$/);w(r&&r[2].length+r[3].length>0,"invalid FixedNumber string value","value",e);const s=$i(n);let i=r[2]||"0",a=r[3]||"";for(;a.length<s.decimals;)a+=Nr;O(a.substring(s.decimals).match(/^0*$/),"too many decimals for format","NUMERIC_FAULT",{operation:"fromString",fault:"underflow",value:e}),a=a.substring(0,s.decimals);const o=BigInt(r[1]+i+a);return l0(o,s,"fromString"),new xn(wr,o,s)}static fromBytes(e,n){let r=di(ce(e,"value"));const s=$i(n);return s.signed&&(r=Ks(r,s.width)),l0(r,s,"fromBytes"),new xn(wr,r,s)}}function a_(t){let e=t.toString(16);for(;e.length<2;)e="0"+e;return"0x"+e}function bc(t,e,n){let r=0;for(let s=0;s<n;s++)r=r*256+t[e+s];return r}function pc(t,e,n,r){const s=[];for(;n<e+1+r;){const i=eu(t,n);s.push(i.result),n+=i.consumed,O(n<=e+1+r,"child data too short","BUFFER_OVERRUN",{buffer:t,length:r,offset:e})}return{consumed:1+r,result:s}}function eu(t,e){O(t.length!==0,"data too short","BUFFER_OVERRUN",{buffer:t,length:0,offset:1});const n=r=>{O(r<=t.length,"data short segment too short","BUFFER_OVERRUN",{buffer:t,length:t.length,offset:r})};if(t[e]>=248){const r=t[e]-247;n(e+1+r);const s=bc(t,e+1,r);return n(e+1+r+s),pc(t,e,e+1+r,r+s)}else if(t[e]>=192){const r=t[e]-192;return n(e+1+r),pc(t,e,e+1,r)}else if(t[e]>=184){const r=t[e]-183;n(e+1+r);const s=bc(t,e+1,r);n(e+1+r+s);const i=J(t.slice(e+1+r,e+1+r+s));return{consumed:1+r+s,result:i}}else if(t[e]>=128){const r=t[e]-128;n(e+1+r);const s=J(t.slice(e+1,e+1+r));return{consumed:1+r,result:s}}return{consumed:1,result:a_(t[e])}}function hi(t){const e=ce(t,"data"),n=eu(e,0);return w(n.consumed===e.length,"unexpected junk after rlp payload","data",t),n.result}function _c(t){const e=[];for(;t;)e.unshift(t&255),t>>=8;return e}function tu(t){if(Array.isArray(t)){let r=[];if(t.forEach(function(i){r=r.concat(tu(i))}),r.length<=55)return r.unshift(192+r.length),r;const s=_c(r.length);return s.unshift(247+s.length),s.concat(r)}const e=Array.prototype.slice.call(ce(t,"object"));if(e.length===1&&e[0]<=127)return e;if(e.length<=55)return e.unshift(128+e.length),e;const n=_c(e.length);return n.unshift(183+n.length),n.concat(e)}const mc="0123456789abcdef";function sr(t){let e="0x";for(const n of tu(t))e+=mc[n>>4],e+=mc[n&15];return e}function o_(t,e){w(typeof t=="string","value must be a string","value",t);let n=18;return n=se(e,"unit"),xn.fromString(t,{decimals:n,width:512}).value}function Oa(t){return o_(t,18)}const rt=32,Da=new Uint8Array(rt),c_=["then"],gs={},nu=new WeakMap;function Un(t){return nu.get(t)}function gc(t,e){nu.set(t,e)}function f0(t,e){const n=new Error(`deferred error during ABI decoding triggered accessing ${t}`);throw n.error=e,n}function Ua(t,e,n){return t.indexOf(null)>=0?e.map((r,s)=>r instanceof nn?Ua(Un(r),r,n):r):t.reduce((r,s,i)=>{let a=e.getValue(s);return s in r||(n&&a instanceof nn&&(a=Ua(Un(a),a,n)),r[s]=a),r},{})}class nn extends Array{#e;constructor(...e){const n=e[0];let r=e[1],s=(e[2]||[]).slice(),i=!0;n!==gs&&(r=e,s=[],i=!1),super(r.length),r.forEach((c,l)=>{this[l]=c});const a=s.reduce((c,l)=>(typeof l=="string"&&c.set(l,(c.get(l)||0)+1),c),new Map);if(gc(this,Object.freeze(r.map((c,l)=>{const f=s[l];return f!=null&&a.get(f)===1?f:null}))),this.#e=[],this.#e==null&&this.#e,!i)return;Object.freeze(this);const o=new Proxy(this,{get:(c,l,f)=>{if(typeof l=="string"){if(l.match(/^[0-9]+$/)){const p=se(l,"%index");if(p<0||p>=this.length)throw new RangeError("out of result range");const _=c[p];return _ instanceof Error&&f0(`index ${p}`,_),_}if(c_.indexOf(l)>=0)return Reflect.get(c,l,f);const h=c[l];if(h instanceof Function)return function(...p){return h.apply(this===f?c:this,p)};if(!(l in c))return c.getValue.apply(this===f?c:this,[l])}return Reflect.get(c,l,f)}});return gc(o,Un(this)),o}toArray(e){const n=[];return this.forEach((r,s)=>{r instanceof Error&&f0(`index ${s}`,r),e&&r instanceof nn&&(r=r.toArray(e)),n.push(r)}),n}toObject(e){const n=Un(this);return n.reduce((r,s,i)=>(O(s!=null,`value at index ${i} unnamed`,"UNSUPPORTED_OPERATION",{operation:"toObject()"}),Ua(n,this,e)),{})}slice(e,n){e==null&&(e=0),e<0&&(e+=this.length,e<0&&(e=0)),n==null&&(n=this.length),n<0&&(n+=this.length,n<0&&(n=0)),n>this.length&&(n=this.length);const r=Un(this),s=[],i=[];for(let a=e;a<n;a++)s.push(this[a]),i.push(r[a]);return new nn(gs,s,i)}filter(e,n){const r=Un(this),s=[],i=[];for(let a=0;a<this.length;a++){const o=this[a];o instanceof Error&&f0(`index ${a}`,o),e.call(n,o,a,this)&&(s.push(o),i.push(r[a]))}return new nn(gs,s,i)}map(e,n){const r=[];for(let s=0;s<this.length;s++){const i=this[s];i instanceof Error&&f0(`index ${s}`,i),r.push(e.call(n,i,s,this))}return r}getValue(e){const n=Un(this).indexOf(e);if(n===-1)return;const r=this[n];return r instanceof Error&&f0(`property ${JSON.stringify(e)}`,r.error),r}static fromItems(e,n){return new nn(gs,e,n)}}function yc(t){let e=nt(t);return O(e.length<=rt,"value out-of-bounds","BUFFER_OVERRUN",{buffer:e,length:rt,offset:e.length}),e.length!==rt&&(e=et(Ne([Da.slice(e.length%rt),e]))),e}class un{name;type;localName;dynamic;constructor(e,n,r,s){ee(this,{name:e,type:n,localName:r,dynamic:s},{name:"string",type:"string",localName:"string",dynamic:"boolean"})}_throwError(e,n){w(!1,e,this.localName,n)}}class La{#e;#t;constructor(){this.#e=[],this.#t=0}get data(){return Ne(this.#e)}get length(){return this.#t}#n(e){return this.#e.push(e),this.#t+=e.length,e.length}appendWriter(e){return this.#n(et(e.data))}writeBytes(e){let n=et(e);const r=n.length%rt;return r&&(n=et(Ne([n,Da.slice(r)]))),this.#n(n)}writeValue(e){return this.#n(yc(e))}writeUpdatableValue(){const e=this.#e.length;return this.#e.push(Da),this.#t+=rt,n=>{this.#e[e]=yc(n)}}}class So{allowLoose;#e;#t;#n;#r;#s;constructor(e,n,r){ee(this,{allowLoose:!!n}),this.#e=et(e),this.#n=0,this.#r=null,this.#s=r??1024,this.#t=0}get data(){return J(this.#e)}get dataLength(){return this.#e.length}get consumed(){return this.#t}get bytes(){return new Uint8Array(this.#e)}#a(e){if(this.#r)return this.#r.#a(e);this.#n+=e,O(this.#s<1||this.#n<=this.#s*this.dataLength,`compressed ABI data exceeds inflation ratio of ${this.#s} ( see: https://github.com/ethers-io/ethers.js/issues/4537 )`,"BUFFER_OVERRUN",{buffer:et(this.#e),offset:this.#t,length:e,info:{bytesRead:this.#n,dataLength:this.dataLength}})}#i(e,n,r){let s=Math.ceil(n/rt)*rt;return this.#t+s>this.#e.length&&(this.allowLoose&&r&&this.#t+n<=this.#e.length?s=n:O(!1,"data out-of-bounds","BUFFER_OVERRUN",{buffer:et(this.#e),length:this.#e.length,offset:this.#t+s})),this.#e.slice(this.#t,this.#t+s)}subReader(e){const n=new So(this.#e.slice(this.#t+e),this.allowLoose,this.#s);return n.#r=this,n}readBytes(e,n){let r=this.#i(0,e,!!n);return this.#a(e),this.#t+=r.length,r.slice(0,e)}readValue(){return di(this.readBytes(rt))}readIndex(){return z8(this.readBytes(rt))}}function Qs(t){if(!Number.isSafeInteger(t)||t<0)throw new Error(`Wrong positive integer: ${t}`)}function Po(t,...e){if(!(t instanceof Uint8Array))throw new Error("Expected Uint8Array");if(e.length>0&&!e.includes(t.length))throw new Error(`Expected Uint8Array of length ${e}, not of length=${t.length}`)}function l_(t){if(typeof t!="function"||typeof t.create!="function")throw new Error("Hash should be wrapped by utils.wrapConstructor");Qs(t.outputLen),Qs(t.blockLen)}function qr(t,e=!0){if(t.destroyed)throw new Error("Hash instance has been destroyed");if(e&&t.finished)throw new Error("Hash#digest() has already been called")}function ru(t,e){Po(t);const n=e.outputLen;if(t.length<n)throw new Error(`digestInto() expects output buffer of length at least ${n}`)}const Yi=typeof globalThis=="object"&&"crypto"in globalThis?globalThis.crypto:void 0;/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */const su=t=>t instanceof Uint8Array,f_=t=>new Uint32Array(t.buffer,t.byteOffset,Math.floor(t.byteLength/4)),Xi=t=>new DataView(t.buffer,t.byteOffset,t.byteLength),Tt=(t,e)=>t<<32-e|t>>>e,u_=new Uint8Array(new Uint32Array([287454020]).buffer)[0]===68;if(!u_)throw new Error("Non little-endian hardware is not supported");function d_(t){if(typeof t!="string")throw new Error(`utf8ToBytes expected string, got ${typeof t}`);return new Uint8Array(new TextEncoder().encode(t))}function bi(t){if(typeof t=="string"&&(t=d_(t)),!su(t))throw new Error(`expected Uint8Array, got ${typeof t}`);return t}function h_(...t){const e=new Uint8Array(t.reduce((r,s)=>r+s.length,0));let n=0;return t.forEach(r=>{if(!su(r))throw new Error("Uint8Array expected");e.set(r,n),n+=r.length}),e}class Bo{clone(){return this._cloneInto()}}function Ro(t){const e=r=>t().update(bi(r)).digest(),n=t();return e.outputLen=n.outputLen,e.blockLen=n.blockLen,e.create=()=>t(),e}function b_(t=32){if(Yi&&typeof Yi.getRandomValues=="function")return Yi.getRandomValues(new Uint8Array(t));throw new Error("crypto.getRandomValues must be defined")}class iu extends Bo{constructor(e,n){super(),this.finished=!1,this.destroyed=!1,l_(e);const r=bi(n);if(this.iHash=e.create(),typeof this.iHash.update!="function")throw new Error("Expected instance of class which extends utils.Hash");this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;const s=this.blockLen,i=new Uint8Array(s);i.set(r.length>s?e.create().update(r).digest():r);for(let a=0;a<i.length;a++)i[a]^=54;this.iHash.update(i),this.oHash=e.create();for(let a=0;a<i.length;a++)i[a]^=106;this.oHash.update(i),i.fill(0)}update(e){return qr(this),this.iHash.update(e),this}digestInto(e){qr(this),Po(e,this.outputLen),this.finished=!0,this.iHash.digestInto(e),this.oHash.update(e),this.oHash.digestInto(e),this.destroy()}digest(){const e=new Uint8Array(this.oHash.outputLen);return this.digestInto(e),e}_cloneInto(e){e||(e=Object.create(Object.getPrototypeOf(this),{}));const{oHash:n,iHash:r,finished:s,destroyed:i,blockLen:a,outputLen:o}=this;return e=e,e.finished=s,e.destroyed=i,e.blockLen=a,e.outputLen=o,e.oHash=n._cloneInto(e.oHash),e.iHash=r._cloneInto(e.iHash),e}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}}const au=(t,e,n)=>new iu(t,e).update(n).digest();au.create=(t,e)=>new iu(t,e);function p_(t,e,n,r){if(typeof t.setBigUint64=="function")return t.setBigUint64(e,n,r);const s=BigInt(32),i=BigInt(4294967295),a=Number(n>>s&i),o=Number(n&i),c=r?4:0,l=r?0:4;t.setUint32(e+c,a,r),t.setUint32(e+l,o,r)}class ou extends Bo{constructor(e,n,r,s){super(),this.blockLen=e,this.outputLen=n,this.padOffset=r,this.isLE=s,this.finished=!1,this.length=0,this.pos=0,this.destroyed=!1,this.buffer=new Uint8Array(e),this.view=Xi(this.buffer)}update(e){qr(this);const{view:n,buffer:r,blockLen:s}=this;e=bi(e);const i=e.length;for(let a=0;a<i;){const o=Math.min(s-this.pos,i-a);if(o===s){const c=Xi(e);for(;s<=i-a;a+=s)this.process(c,a);continue}r.set(e.subarray(a,a+o),this.pos),this.pos+=o,a+=o,this.pos===s&&(this.process(n,0),this.pos=0)}return this.length+=e.length,this.roundClean(),this}digestInto(e){qr(this),ru(e,this),this.finished=!0;const{buffer:n,view:r,blockLen:s,isLE:i}=this;let{pos:a}=this;n[a++]=128,this.buffer.subarray(a).fill(0),this.padOffset>s-a&&(this.process(r,0),a=0);for(let h=a;h<s;h++)n[h]=0;p_(r,s-8,BigInt(this.length*8),i),this.process(r,0);const o=Xi(e),c=this.outputLen;if(c%4)throw new Error("_sha2: outputLen should be aligned to 32bit");const l=c/4,f=this.get();if(l>f.length)throw new Error("_sha2: outputLen bigger than state");for(let h=0;h<l;h++)o.setUint32(4*h,f[h],i)}digest(){const{buffer:e,outputLen:n}=this;this.digestInto(e);const r=e.slice(0,n);return this.destroy(),r}_cloneInto(e){e||(e=new this.constructor),e.set(...this.get());const{blockLen:n,buffer:r,length:s,finished:i,destroyed:a,pos:o}=this;return e.length=s,e.pos=o,e.finished=i,e.destroyed=a,s%n&&e.buffer.set(r),e}}const __=(t,e,n)=>t&e^~t&n,m_=(t,e,n)=>t&e^t&n^e&n,g_=new Uint32Array([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),_n=new Uint32Array([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]),mn=new Uint32Array(64);class y_ extends ou{constructor(){super(64,32,8,!1),this.A=_n[0]|0,this.B=_n[1]|0,this.C=_n[2]|0,this.D=_n[3]|0,this.E=_n[4]|0,this.F=_n[5]|0,this.G=_n[6]|0,this.H=_n[7]|0}get(){const{A:e,B:n,C:r,D:s,E:i,F:a,G:o,H:c}=this;return[e,n,r,s,i,a,o,c]}set(e,n,r,s,i,a,o,c){this.A=e|0,this.B=n|0,this.C=r|0,this.D=s|0,this.E=i|0,this.F=a|0,this.G=o|0,this.H=c|0}process(e,n){for(let h=0;h<16;h++,n+=4)mn[h]=e.getUint32(n,!1);for(let h=16;h<64;h++){const p=mn[h-15],_=mn[h-2],y=Tt(p,7)^Tt(p,18)^p>>>3,g=Tt(_,17)^Tt(_,19)^_>>>10;mn[h]=g+mn[h-7]+y+mn[h-16]|0}let{A:r,B:s,C:i,D:a,E:o,F:c,G:l,H:f}=this;for(let h=0;h<64;h++){const p=Tt(o,6)^Tt(o,11)^Tt(o,25),_=f+p+__(o,c,l)+g_[h]+mn[h]|0,g=(Tt(r,2)^Tt(r,13)^Tt(r,22))+m_(r,s,i)|0;f=l,l=c,c=o,o=a+_|0,a=i,i=s,s=r,r=_+g|0}r=r+this.A|0,s=s+this.B|0,i=i+this.C|0,a=a+this.D|0,o=o+this.E|0,c=c+this.F|0,l=l+this.G|0,f=f+this.H|0,this.set(r,s,i,a,o,c,l,f)}roundClean(){mn.fill(0)}destroy(){this.set(0,0,0,0,0,0,0,0),this.buffer.fill(0)}}const cu=Ro(()=>new y_),ys=BigInt(2**32-1),Ma=BigInt(32);function lu(t,e=!1){return e?{h:Number(t&ys),l:Number(t>>Ma&ys)}:{h:Number(t>>Ma&ys)|0,l:Number(t&ys)|0}}function fu(t,e=!1){let n=new Uint32Array(t.length),r=new Uint32Array(t.length);for(let s=0;s<t.length;s++){const{h:i,l:a}=lu(t[s],e);[n[s],r[s]]=[i,a]}return[n,r]}const w_=(t,e)=>BigInt(t>>>0)<<Ma|BigInt(e>>>0),x_=(t,e,n)=>t>>>n,E_=(t,e,n)=>t<<32-n|e>>>n,A_=(t,e,n)=>t>>>n|e<<32-n,k_=(t,e,n)=>t<<32-n|e>>>n,v_=(t,e,n)=>t<<64-n|e>>>n-32,C_=(t,e,n)=>t>>>n-32|e<<64-n,S_=(t,e)=>e,P_=(t,e)=>t,uu=(t,e,n)=>t<<n|e>>>32-n,du=(t,e,n)=>e<<n|t>>>32-n,hu=(t,e,n)=>e<<n-32|t>>>64-n,bu=(t,e,n)=>t<<n-32|e>>>64-n;function B_(t,e,n,r){const s=(e>>>0)+(r>>>0);return{h:t+n+(s/2**32|0)|0,l:s|0}}const R_=(t,e,n)=>(t>>>0)+(e>>>0)+(n>>>0),F_=(t,e,n,r)=>e+n+r+(t/2**32|0)|0,T_=(t,e,n,r)=>(t>>>0)+(e>>>0)+(n>>>0)+(r>>>0),I_=(t,e,n,r,s)=>e+n+r+s+(t/2**32|0)|0,N_=(t,e,n,r,s)=>(t>>>0)+(e>>>0)+(n>>>0)+(r>>>0)+(s>>>0),H_=(t,e,n,r,s,i)=>e+n+r+s+i+(t/2**32|0)|0,re={fromBig:lu,split:fu,toBig:w_,shrSH:x_,shrSL:E_,rotrSH:A_,rotrSL:k_,rotrBH:v_,rotrBL:C_,rotr32H:S_,rotr32L:P_,rotlSH:uu,rotlSL:du,rotlBH:hu,rotlBL:bu,add:B_,add3L:R_,add3H:F_,add4L:T_,add4H:I_,add5H:H_,add5L:N_},[O_,D_]=re.split(["0x428a2f98d728ae22","0x7137449123ef65cd","0xb5c0fbcfec4d3b2f","0xe9b5dba58189dbbc","0x3956c25bf348b538","0x59f111f1b605d019","0x923f82a4af194f9b","0xab1c5ed5da6d8118","0xd807aa98a3030242","0x12835b0145706fbe","0x243185be4ee4b28c","0x550c7dc3d5ffb4e2","0x72be5d74f27b896f","0x80deb1fe3b1696b1","0x9bdc06a725c71235","0xc19bf174cf692694","0xe49b69c19ef14ad2","0xefbe4786384f25e3","0x0fc19dc68b8cd5b5","0x240ca1cc77ac9c65","0x2de92c6f592b0275","0x4a7484aa6ea6e483","0x5cb0a9dcbd41fbd4","0x76f988da831153b5","0x983e5152ee66dfab","0xa831c66d2db43210","0xb00327c898fb213f","0xbf597fc7beef0ee4","0xc6e00bf33da88fc2","0xd5a79147930aa725","0x06ca6351e003826f","0x142929670a0e6e70","0x27b70a8546d22ffc","0x2e1b21385c26c926","0x4d2c6dfc5ac42aed","0x53380d139d95b3df","0x650a73548baf63de","0x766a0abb3c77b2a8","0x81c2c92e47edaee6","0x92722c851482353b","0xa2bfe8a14cf10364","0xa81a664bbc423001","0xc24b8b70d0f89791","0xc76c51a30654be30","0xd192e819d6ef5218","0xd69906245565a910","0xf40e35855771202a","0x106aa07032bbd1b8","0x19a4c116b8d2d0c8","0x1e376c085141ab53","0x2748774cdf8eeb99","0x34b0bcb5e19b48a8","0x391c0cb3c5c95a63","0x4ed8aa4ae3418acb","0x5b9cca4f7763e373","0x682e6ff3d6b2b8a3","0x748f82ee5defb2fc","0x78a5636f43172f60","0x84c87814a1f0ab72","0x8cc702081a6439ec","0x90befffa23631e28","0xa4506cebde82bde9","0xbef9a3f7b2c67915","0xc67178f2e372532b","0xca273eceea26619c","0xd186b8c721c0c207","0xeada7dd6cde0eb1e","0xf57d4f7fee6ed178","0x06f067aa72176fba","0x0a637dc5a2c898a6","0x113f9804bef90dae","0x1b710b35131c471b","0x28db77f523047d84","0x32caab7b40c72493","0x3c9ebe0a15c9bebc","0x431d67c49c100d4c","0x4cc5d4becb3e42b6","0x597f299cfc657e2a","0x5fcb6fab3ad6faec","0x6c44198c4a475817"].map(t=>BigInt(t))),gn=new Uint32Array(80),yn=new Uint32Array(80);class U_ extends ou{constructor(){super(128,64,16,!1),this.Ah=1779033703,this.Al=-205731576,this.Bh=-1150833019,this.Bl=-2067093701,this.Ch=1013904242,this.Cl=-23791573,this.Dh=-1521486534,this.Dl=1595750129,this.Eh=1359893119,this.El=-1377402159,this.Fh=-1694144372,this.Fl=725511199,this.Gh=528734635,this.Gl=-79577749,this.Hh=1541459225,this.Hl=327033209}get(){const{Ah:e,Al:n,Bh:r,Bl:s,Ch:i,Cl:a,Dh:o,Dl:c,Eh:l,El:f,Fh:h,Fl:p,Gh:_,Gl:y,Hh:g,Hl:C}=this;return[e,n,r,s,i,a,o,c,l,f,h,p,_,y,g,C]}set(e,n,r,s,i,a,o,c,l,f,h,p,_,y,g,C){this.Ah=e|0,this.Al=n|0,this.Bh=r|0,this.Bl=s|0,this.Ch=i|0,this.Cl=a|0,this.Dh=o|0,this.Dl=c|0,this.Eh=l|0,this.El=f|0,this.Fh=h|0,this.Fl=p|0,this.Gh=_|0,this.Gl=y|0,this.Hh=g|0,this.Hl=C|0}process(e,n){for(let N=0;N<16;N++,n+=4)gn[N]=e.getUint32(n),yn[N]=e.getUint32(n+=4);for(let N=16;N<80;N++){const R=gn[N-15]|0,M=yn[N-15]|0,G=re.rotrSH(R,M,1)^re.rotrSH(R,M,8)^re.shrSH(R,M,7),U=re.rotrSL(R,M,1)^re.rotrSL(R,M,8)^re.shrSL(R,M,7),L=gn[N-2]|0,q=yn[N-2]|0,V=re.rotrSH(L,q,19)^re.rotrBH(L,q,61)^re.shrSH(L,q,6),j=re.rotrSL(L,q,19)^re.rotrBL(L,q,61)^re.shrSL(L,q,6),he=re.add4L(U,j,yn[N-7],yn[N-16]),k=re.add4H(he,G,V,gn[N-7],gn[N-16]);gn[N]=k|0,yn[N]=he|0}let{Ah:r,Al:s,Bh:i,Bl:a,Ch:o,Cl:c,Dh:l,Dl:f,Eh:h,El:p,Fh:_,Fl:y,Gh:g,Gl:C,Hh:S,Hl:D}=this;for(let N=0;N<80;N++){const R=re.rotrSH(h,p,14)^re.rotrSH(h,p,18)^re.rotrBH(h,p,41),M=re.rotrSL(h,p,14)^re.rotrSL(h,p,18)^re.rotrBL(h,p,41),G=h&_^~h&g,U=p&y^~p&C,L=re.add5L(D,M,U,D_[N],yn[N]),q=re.add5H(L,S,R,G,O_[N],gn[N]),V=L|0,j=re.rotrSH(r,s,28)^re.rotrBH(r,s,34)^re.rotrBH(r,s,39),he=re.rotrSL(r,s,28)^re.rotrBL(r,s,34)^re.rotrBL(r,s,39),k=r&i^r&o^i&o,z=s&a^s&c^a&c;S=g|0,D=C|0,g=_|0,C=y|0,_=h|0,y=p|0,{h,l:p}=re.add(l|0,f|0,q|0,V|0),l=o|0,f=c|0,o=i|0,c=a|0,i=r|0,a=s|0;const v=re.add3L(V,he,z);r=re.add3H(v,q,j,k),s=v|0}({h:r,l:s}=re.add(this.Ah|0,this.Al|0,r|0,s|0)),{h:i,l:a}=re.add(this.Bh|0,this.Bl|0,i|0,a|0),{h:o,l:c}=re.add(this.Ch|0,this.Cl|0,o|0,c|0),{h:l,l:f}=re.add(this.Dh|0,this.Dl|0,l|0,f|0),{h,l:p}=re.add(this.Eh|0,this.El|0,h|0,p|0),{h:_,l:y}=re.add(this.Fh|0,this.Fl|0,_|0,y|0),{h:g,l:C}=re.add(this.Gh|0,this.Gl|0,g|0,C|0),{h:S,l:D}=re.add(this.Hh|0,this.Hl|0,S|0,D|0),this.set(r,s,i,a,o,c,l,f,h,p,_,y,g,C,S,D)}roundClean(){gn.fill(0),yn.fill(0)}destroy(){this.buffer.fill(0),this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0)}}const L_=Ro(()=>new U_);function M_(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof Os<"u")return Os;throw new Error("unable to locate global object")}const wc=M_(),xc=wc.crypto||wc.msCrypto;function z_(t){switch(t){case"sha256":return cu.create();case"sha512":return L_.create()}w(!1,"invalid hashing algorithm name","algorithm",t)}function G_(t){O(xc!=null,"platform does not support secure random numbers","UNSUPPORTED_OPERATION",{operation:"randomBytes"}),w(Number.isInteger(t)&&t>0&&t<=1024,"invalid length","length",t);const e=new Uint8Array(t);return xc.getRandomValues(e),e}const[pu,_u,mu]=[[],[],[]],V_=BigInt(0),u0=BigInt(1),q_=BigInt(2),K_=BigInt(7),W_=BigInt(256),Q_=BigInt(113);for(let t=0,e=u0,n=1,r=0;t<24;t++){[n,r]=[r,(2*n+3*r)%5],pu.push(2*(5*r+n)),_u.push((t+1)*(t+2)/2%64);let s=V_;for(let i=0;i<7;i++)e=(e<<u0^(e>>K_)*Q_)%W_,e&q_&&(s^=u0<<(u0<<BigInt(i))-u0);mu.push(s)}const[j_,Z_]=fu(mu,!0),Ec=(t,e,n)=>n>32?hu(t,e,n):uu(t,e,n),Ac=(t,e,n)=>n>32?bu(t,e,n):du(t,e,n);function J_(t,e=24){const n=new Uint32Array(10);for(let r=24-e;r<24;r++){for(let a=0;a<10;a++)n[a]=t[a]^t[a+10]^t[a+20]^t[a+30]^t[a+40];for(let a=0;a<10;a+=2){const o=(a+8)%10,c=(a+2)%10,l=n[c],f=n[c+1],h=Ec(l,f,1)^n[o],p=Ac(l,f,1)^n[o+1];for(let _=0;_<50;_+=10)t[a+_]^=h,t[a+_+1]^=p}let s=t[2],i=t[3];for(let a=0;a<24;a++){const o=_u[a],c=Ec(s,i,o),l=Ac(s,i,o),f=pu[a];s=t[f],i=t[f+1],t[f]=c,t[f+1]=l}for(let a=0;a<50;a+=10){for(let o=0;o<10;o++)n[o]=t[a+o];for(let o=0;o<10;o++)t[a+o]^=~n[(o+2)%10]&n[(o+4)%10]}t[0]^=j_[r],t[1]^=Z_[r]}n.fill(0)}class Fo extends Bo{constructor(e,n,r,s=!1,i=24){if(super(),this.blockLen=e,this.suffix=n,this.outputLen=r,this.enableXOF=s,this.rounds=i,this.pos=0,this.posOut=0,this.finished=!1,this.destroyed=!1,Qs(r),0>=this.blockLen||this.blockLen>=200)throw new Error("Sha3 supports only keccak-f1600 function");this.state=new Uint8Array(200),this.state32=f_(this.state)}keccak(){J_(this.state32,this.rounds),this.posOut=0,this.pos=0}update(e){qr(this);const{blockLen:n,state:r}=this;e=bi(e);const s=e.length;for(let i=0;i<s;){const a=Math.min(n-this.pos,s-i);for(let o=0;o<a;o++)r[this.pos++]^=e[i++];this.pos===n&&this.keccak()}return this}finish(){if(this.finished)return;this.finished=!0;const{state:e,suffix:n,pos:r,blockLen:s}=this;e[r]^=n,n&128&&r===s-1&&this.keccak(),e[s-1]^=128,this.keccak()}writeInto(e){qr(this,!1),Po(e),this.finish();const n=this.state,{blockLen:r}=this;for(let s=0,i=e.length;s<i;){this.posOut>=r&&this.keccak();const a=Math.min(r-this.posOut,i-s);e.set(n.subarray(this.posOut,this.posOut+a),s),this.posOut+=a,s+=a}return e}xofInto(e){if(!this.enableXOF)throw new Error("XOF is not possible for this instance");return this.writeInto(e)}xof(e){return Qs(e),this.xofInto(new Uint8Array(e))}digestInto(e){if(ru(e,this),this.finished)throw new Error("digest() was already called");return this.writeInto(e),this.destroy(),e}digest(){return this.digestInto(new Uint8Array(this.outputLen))}destroy(){this.destroyed=!0,this.state.fill(0)}_cloneInto(e){const{blockLen:n,suffix:r,outputLen:s,rounds:i,enableXOF:a}=this;return e||(e=new Fo(n,r,s,a,i)),e.state32.set(this.state32),e.pos=this.pos,e.posOut=this.posOut,e.finished=this.finished,e.rounds=i,e.suffix=r,e.outputLen=s,e.enableXOF=a,e.destroyed=this.destroyed,e}}const $_=(t,e,n)=>Ro(()=>new Fo(e,t,n)),Y_=$_(1,136,256/8);let gu=!1;const yu=function(t){return Y_(t)};let wu=yu;function ze(t){const e=ce(t,"data");return J(wu(e))}ze._=yu;ze.lock=function(){gu=!0};ze.register=function(t){if(gu)throw new TypeError("keccak256 is locked");wu=t};Object.freeze(ze);let xu=!1;const Eu=function(t){return new Uint8Array(G_(t))};let Au=Eu;function Y0(t){return Au(t)}Y0._=Eu;Y0.lock=function(){xu=!0};Y0.register=function(t){if(xu)throw new Error("randomBytes is locked");Au=t};Object.freeze(Y0);const ku=function(t){return z_("sha256").update(t).digest()};let vu=ku,Cu=!1;function e0(t){const e=ce(t,"data");return J(vu(e))}e0._=ku;e0.lock=function(){Cu=!0};e0.register=function(t){if(Cu)throw new Error("sha256 is locked");vu=t};Object.freeze(e0);Object.freeze(e0);/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */BigInt(0);const X_=BigInt(1),em=BigInt(2),pi=t=>t instanceof Uint8Array,tm=Array.from({length:256},(t,e)=>e.toString(16).padStart(2,"0"));function Kr(t){if(!pi(t))throw new Error("Uint8Array expected");let e="";for(let n=0;n<t.length;n++)e+=tm[t[n]];return e}function To(t){if(typeof t!="string")throw new Error("hex string expected, got "+typeof t);return BigInt(t===""?"0":`0x${t}`)}function N0(t){if(typeof t!="string")throw new Error("hex string expected, got "+typeof t);const e=t.length;if(e%2)throw new Error("padded hex string expected, got unpadded hex of length "+e);const n=new Uint8Array(e/2);for(let r=0;r<n.length;r++){const s=r*2,i=t.slice(s,s+2),a=Number.parseInt(i,16);if(Number.isNaN(a)||a<0)throw new Error("Invalid byte sequence");n[r]=a}return n}function jn(t){return To(Kr(t))}function Io(t){if(!pi(t))throw new Error("Uint8Array expected");return To(Kr(Uint8Array.from(t).reverse()))}function Wr(t,e){return N0(t.toString(16).padStart(e*2,"0"))}function No(t,e){return Wr(t,e).reverse()}function Ct(t,e,n){let r;if(typeof e=="string")try{r=N0(e)}catch(i){throw new Error(`${t} must be valid hex string, got "${e}". Cause: ${i}`)}else if(pi(e))r=Uint8Array.from(e);else throw new Error(`${t} must be hex string or Uint8Array`);const s=r.length;if(typeof n=="number"&&s!==n)throw new Error(`${t} expected ${n} bytes, got ${s}`);return r}function H0(...t){const e=new Uint8Array(t.reduce((r,s)=>r+s.length,0));let n=0;return t.forEach(r=>{if(!pi(r))throw new Error("Uint8Array expected");e.set(r,n),n+=r.length}),e}const Ho=t=>(em<<BigInt(t-1))-X_,ea=t=>new Uint8Array(t),kc=t=>Uint8Array.from(t);function Su(t,e,n){if(typeof t!="number"||t<2)throw new Error("hashLen must be a number");if(typeof e!="number"||e<2)throw new Error("qByteLen must be a number");if(typeof n!="function")throw new Error("hmacFn must be a function");let r=ea(t),s=ea(t),i=0;const a=()=>{r.fill(1),s.fill(0),i=0},o=(...h)=>n(s,r,...h),c=(h=ea())=>{s=o(kc([0]),h),r=o(),h.length!==0&&(s=o(kc([1]),h),r=o())},l=()=>{if(i++>=1e3)throw new Error("drbg: tried 1000 values");let h=0;const p=[];for(;h<e;){r=o();const _=r.slice();p.push(_),h+=r.length}return H0(...p)};return(h,p)=>{a(),c(h);let _;for(;!(_=p(l()));)c();return a(),_}}const nm={bigint:t=>typeof t=="bigint",function:t=>typeof t=="function",boolean:t=>typeof t=="boolean",string:t=>typeof t=="string",stringOrUint8Array:t=>typeof t=="string"||t instanceof Uint8Array,isSafeInteger:t=>Number.isSafeInteger(t),array:t=>Array.isArray(t),field:(t,e)=>e.Fp.isValid(t),hash:t=>typeof t=="function"&&Number.isSafeInteger(t.outputLen)};function X0(t,e,n={}){const r=(s,i,a)=>{const o=nm[i];if(typeof o!="function")throw new Error(`Invalid validator "${i}", expected function`);const c=t[s];if(!(a&&c===void 0)&&!o(c,t))throw new Error(`Invalid param ${String(s)}=${c} (${typeof c}), expected ${i}`)};for(const[s,i]of Object.entries(e))r(s,i,!1);for(const[s,i]of Object.entries(n))r(s,i,!0);return t}const rm=Object.freeze(Object.defineProperty({__proto__:null,bitMask:Ho,bytesToHex:Kr,bytesToNumberBE:jn,bytesToNumberLE:Io,concatBytes:H0,createHmacDrbg:Su,ensureBytes:Ct,hexToBytes:N0,hexToNumber:To,numberToBytesBE:Wr,numberToBytesLE:No,validateObject:X0},Symbol.toStringTag,{value:"Module"}));/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */const Qe=BigInt(0),Ue=BigInt(1),Ln=BigInt(2),sm=BigInt(3),za=BigInt(4),vc=BigInt(5),Cc=BigInt(8);BigInt(9);BigInt(16);function ot(t,e){const n=t%e;return n>=Qe?n:e+n}function im(t,e,n){if(n<=Qe||e<Qe)throw new Error("Expected power/modulo > 0");if(n===Ue)return Qe;let r=Ue;for(;e>Qe;)e&Ue&&(r=r*t%n),t=t*t%n,e>>=Ue;return r}function mt(t,e,n){let r=t;for(;e-- >Qe;)r*=r,r%=n;return r}function Ga(t,e){if(t===Qe||e<=Qe)throw new Error(`invert: expected positive integers, got n=${t} mod=${e}`);let n=ot(t,e),r=e,s=Qe,i=Ue;for(;n!==Qe;){const o=r/n,c=r%n,l=s-i*o;r=n,n=c,s=i,i=l}if(r!==Ue)throw new Error("invert: does not exist");return ot(s,e)}function am(t){const e=(t-Ue)/Ln;let n,r,s;for(n=t-Ue,r=0;n%Ln===Qe;n/=Ln,r++);for(s=Ln;s<t&&im(s,e,t)!==t-Ue;s++);if(r===1){const a=(t+Ue)/za;return function(c,l){const f=c.pow(l,a);if(!c.eql(c.sqr(f),l))throw new Error("Cannot find square root");return f}}const i=(n+Ue)/Ln;return function(o,c){if(o.pow(c,e)===o.neg(o.ONE))throw new Error("Cannot find square root");let l=r,f=o.pow(o.mul(o.ONE,s),n),h=o.pow(c,i),p=o.pow(c,n);for(;!o.eql(p,o.ONE);){if(o.eql(p,o.ZERO))return o.ZERO;let _=1;for(let g=o.sqr(p);_<l&&!o.eql(g,o.ONE);_++)g=o.sqr(g);const y=o.pow(f,Ue<<BigInt(l-_-1));f=o.sqr(y),h=o.mul(h,y),p=o.mul(p,f),l=_}return h}}function om(t){if(t%za===sm){const e=(t+Ue)/za;return function(r,s){const i=r.pow(s,e);if(!r.eql(r.sqr(i),s))throw new Error("Cannot find square root");return i}}if(t%Cc===vc){const e=(t-vc)/Cc;return function(r,s){const i=r.mul(s,Ln),a=r.pow(i,e),o=r.mul(s,a),c=r.mul(r.mul(o,Ln),a),l=r.mul(o,r.sub(c,r.ONE));if(!r.eql(r.sqr(l),s))throw new Error("Cannot find square root");return l}}return am(t)}const cm=["create","isValid","is0","neg","inv","sqrt","sqr","eql","add","sub","mul","pow","div","addN","subN","mulN","sqrN"];function lm(t){const e={ORDER:"bigint",MASK:"bigint",BYTES:"isSafeInteger",BITS:"isSafeInteger"},n=cm.reduce((r,s)=>(r[s]="function",r),e);return X0(t,n)}function fm(t,e,n){if(n<Qe)throw new Error("Expected power > 0");if(n===Qe)return t.ONE;if(n===Ue)return e;let r=t.ONE,s=e;for(;n>Qe;)n&Ue&&(r=t.mul(r,s)),s=t.sqr(s),n>>=Ue;return r}function um(t,e){const n=new Array(e.length),r=e.reduce((i,a,o)=>t.is0(a)?i:(n[o]=i,t.mul(i,a)),t.ONE),s=t.inv(r);return e.reduceRight((i,a,o)=>t.is0(a)?i:(n[o]=t.mul(i,n[o]),t.mul(i,a)),s),n}function Pu(t,e){const n=e!==void 0?e:t.toString(2).length,r=Math.ceil(n/8);return{nBitLength:n,nByteLength:r}}function dm(t,e,n=!1,r={}){if(t<=Qe)throw new Error(`Expected Field ORDER > 0, got ${t}`);const{nBitLength:s,nByteLength:i}=Pu(t,e);if(i>2048)throw new Error("Field lengths over 2048 bytes are not supported");const a=om(t),o=Object.freeze({ORDER:t,BITS:s,BYTES:i,MASK:Ho(s),ZERO:Qe,ONE:Ue,create:c=>ot(c,t),isValid:c=>{if(typeof c!="bigint")throw new Error(`Invalid field element: expected bigint, got ${typeof c}`);return Qe<=c&&c<t},is0:c=>c===Qe,isOdd:c=>(c&Ue)===Ue,neg:c=>ot(-c,t),eql:(c,l)=>c===l,sqr:c=>ot(c*c,t),add:(c,l)=>ot(c+l,t),sub:(c,l)=>ot(c-l,t),mul:(c,l)=>ot(c*l,t),pow:(c,l)=>fm(o,c,l),div:(c,l)=>ot(c*Ga(l,t),t),sqrN:c=>c*c,addN:(c,l)=>c+l,subN:(c,l)=>c-l,mulN:(c,l)=>c*l,inv:c=>Ga(c,t),sqrt:r.sqrt||(c=>a(o,c)),invertBatch:c=>um(o,c),cmov:(c,l,f)=>f?l:c,toBytes:c=>n?No(c,i):Wr(c,i),fromBytes:c=>{if(c.length!==i)throw new Error(`Fp.fromBytes: expected ${i}, got ${c.length}`);return n?Io(c):jn(c)}});return Object.freeze(o)}function Bu(t){if(typeof t!="bigint")throw new Error("field order must be bigint");const e=t.toString(2).length;return Math.ceil(e/8)}function Ru(t){const e=Bu(t);return e+Math.ceil(e/2)}function hm(t,e,n=!1){const r=t.length,s=Bu(e),i=Ru(e);if(r<16||r<i||r>1024)throw new Error(`expected ${i}-1024 bytes of input, got ${r}`);const a=n?jn(t):Io(t),o=ot(a,e-Ue)+Ue;return n?No(o,s):Wr(o,s)}/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */const bm=BigInt(0),ta=BigInt(1);function pm(t,e){const n=(s,i)=>{const a=i.negate();return s?a:i},r=s=>{const i=Math.ceil(e/s)+1,a=2**(s-1);return{windows:i,windowSize:a}};return{constTimeNegate:n,unsafeLadder(s,i){let a=t.ZERO,o=s;for(;i>bm;)i&ta&&(a=a.add(o)),o=o.double(),i>>=ta;return a},precomputeWindow(s,i){const{windows:a,windowSize:o}=r(i),c=[];let l=s,f=l;for(let h=0;h<a;h++){f=l,c.push(f);for(let p=1;p<o;p++)f=f.add(l),c.push(f);l=f.double()}return c},wNAF(s,i,a){const{windows:o,windowSize:c}=r(s);let l=t.ZERO,f=t.BASE;const h=BigInt(2**s-1),p=2**s,_=BigInt(s);for(let y=0;y<o;y++){const g=y*c;let C=Number(a&h);a>>=_,C>c&&(C-=p,a+=ta);const S=g,D=g+Math.abs(C)-1,N=y%2!==0,R=C<0;C===0?f=f.add(n(N,i[S])):l=l.add(n(R,i[D]))}return{p:l,f}},wNAFCached(s,i,a,o){const c=s._WINDOW_SIZE||1;let l=i.get(s);return l||(l=this.precomputeWindow(s,c),c!==1&&i.set(s,o(l))),this.wNAF(c,l,a)}}}function Fu(t){return lm(t.Fp),X0(t,{n:"bigint",h:"bigint",Gx:"field",Gy:"field"},{nBitLength:"isSafeInteger",nByteLength:"isSafeInteger"}),Object.freeze({...Pu(t.n,t.nBitLength),...t,p:t.Fp.ORDER})}/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */function _m(t){const e=Fu(t);X0(e,{a:"field",b:"field"},{allowedPrivateKeyLengths:"array",wrapPrivateKey:"boolean",isTorsionFree:"function",clearCofactor:"function",allowInfinityPoint:"boolean",fromBytes:"function",toBytes:"function"});const{endo:n,Fp:r,a:s}=e;if(n){if(!r.eql(s,r.ZERO))throw new Error("Endomorphism can only be defined for Koblitz curves that have a=0");if(typeof n!="object"||typeof n.beta!="bigint"||typeof n.splitScalar!="function")throw new Error("Expected endomorphism with beta: bigint and splitScalar: function")}return Object.freeze({...e})}const{bytesToNumberBE:mm,hexToBytes:gm}=rm,qn={Err:class extends Error{constructor(e=""){super(e)}},_parseInt(t){const{Err:e}=qn;if(t.length<2||t[0]!==2)throw new e("Invalid signature integer tag");const n=t[1],r=t.subarray(2,n+2);if(!n||r.length!==n)throw new e("Invalid signature integer: wrong length");if(r[0]&128)throw new e("Invalid signature integer: negative");if(r[0]===0&&!(r[1]&128))throw new e("Invalid signature integer: unnecessary leading zero");return{d:mm(r),l:t.subarray(n+2)}},toSig(t){const{Err:e}=qn,n=typeof t=="string"?gm(t):t;if(!(n instanceof Uint8Array))throw new Error("ui8a expected");let r=n.length;if(r<2||n[0]!=48)throw new e("Invalid signature tag");if(n[1]!==r-2)throw new e("Invalid signature: incorrect length");const{d:s,l:i}=qn._parseInt(n.subarray(2)),{d:a,l:o}=qn._parseInt(i);if(o.length)throw new e("Invalid signature: left bytes after parsing");return{r:s,s:a}},hexFromSig(t){const e=l=>Number.parseInt(l[0],16)&8?"00"+l:l,n=l=>{const f=l.toString(16);return f.length&1?`0${f}`:f},r=e(n(t.s)),s=e(n(t.r)),i=r.length/2,a=s.length/2,o=n(i),c=n(a);return`30${n(a+i+4)}02${c}${s}02${o}${r}`}},en=BigInt(0),wt=BigInt(1);BigInt(2);const Sc=BigInt(3);BigInt(4);function ym(t){const e=_m(t),{Fp:n}=e,r=e.toBytes||((y,g,C)=>{const S=g.toAffine();return H0(Uint8Array.from([4]),n.toBytes(S.x),n.toBytes(S.y))}),s=e.fromBytes||(y=>{const g=y.subarray(1),C=n.fromBytes(g.subarray(0,n.BYTES)),S=n.fromBytes(g.subarray(n.BYTES,2*n.BYTES));return{x:C,y:S}});function i(y){const{a:g,b:C}=e,S=n.sqr(y),D=n.mul(S,y);return n.add(n.add(D,n.mul(y,g)),C)}if(!n.eql(n.sqr(e.Gy),i(e.Gx)))throw new Error("bad generator point: equation left != right");function a(y){return typeof y=="bigint"&&en<y&&y<e.n}function o(y){if(!a(y))throw new Error("Expected valid bigint: 0 < bigint < curve.n")}function c(y){const{allowedPrivateKeyLengths:g,nByteLength:C,wrapPrivateKey:S,n:D}=e;if(g&&typeof y!="bigint"){if(y instanceof Uint8Array&&(y=Kr(y)),typeof y!="string"||!g.includes(y.length))throw new Error("Invalid key");y=y.padStart(C*2,"0")}let N;try{N=typeof y=="bigint"?y:jn(Ct("private key",y,C))}catch{throw new Error(`private key must be ${C} bytes, hex or bigint, not ${typeof y}`)}return S&&(N=ot(N,D)),o(N),N}const l=new Map;function f(y){if(!(y instanceof h))throw new Error("ProjectivePoint expected")}class h{constructor(g,C,S){if(this.px=g,this.py=C,this.pz=S,g==null||!n.isValid(g))throw new Error("x required");if(C==null||!n.isValid(C))throw new Error("y required");if(S==null||!n.isValid(S))throw new Error("z required")}static fromAffine(g){const{x:C,y:S}=g||{};if(!g||!n.isValid(C)||!n.isValid(S))throw new Error("invalid affine point");if(g instanceof h)throw new Error("projective point not allowed");const D=N=>n.eql(N,n.ZERO);return D(C)&&D(S)?h.ZERO:new h(C,S,n.ONE)}get x(){return this.toAffine().x}get y(){return this.toAffine().y}static normalizeZ(g){const C=n.invertBatch(g.map(S=>S.pz));return g.map((S,D)=>S.toAffine(C[D])).map(h.fromAffine)}static fromHex(g){const C=h.fromAffine(s(Ct("pointHex",g)));return C.assertValidity(),C}static fromPrivateKey(g){return h.BASE.multiply(c(g))}_setWindowSize(g){this._WINDOW_SIZE=g,l.delete(this)}assertValidity(){if(this.is0()){if(e.allowInfinityPoint&&!n.is0(this.py))return;throw new Error("bad point: ZERO")}const{x:g,y:C}=this.toAffine();if(!n.isValid(g)||!n.isValid(C))throw new Error("bad point: x or y not FE");const S=n.sqr(C),D=i(g);if(!n.eql(S,D))throw new Error("bad point: equation left != right");if(!this.isTorsionFree())throw new Error("bad point: not in prime-order subgroup")}hasEvenY(){const{y:g}=this.toAffine();if(n.isOdd)return!n.isOdd(g);throw new Error("Field doesn't support isOdd")}equals(g){f(g);const{px:C,py:S,pz:D}=this,{px:N,py:R,pz:M}=g,G=n.eql(n.mul(C,M),n.mul(N,D)),U=n.eql(n.mul(S,M),n.mul(R,D));return G&&U}negate(){return new h(this.px,n.neg(this.py),this.pz)}double(){const{a:g,b:C}=e,S=n.mul(C,Sc),{px:D,py:N,pz:R}=this;let M=n.ZERO,G=n.ZERO,U=n.ZERO,L=n.mul(D,D),q=n.mul(N,N),V=n.mul(R,R),j=n.mul(D,N);return j=n.add(j,j),U=n.mul(D,R),U=n.add(U,U),M=n.mul(g,U),G=n.mul(S,V),G=n.add(M,G),M=n.sub(q,G),G=n.add(q,G),G=n.mul(M,G),M=n.mul(j,M),U=n.mul(S,U),V=n.mul(g,V),j=n.sub(L,V),j=n.mul(g,j),j=n.add(j,U),U=n.add(L,L),L=n.add(U,L),L=n.add(L,V),L=n.mul(L,j),G=n.add(G,L),V=n.mul(N,R),V=n.add(V,V),L=n.mul(V,j),M=n.sub(M,L),U=n.mul(V,q),U=n.add(U,U),U=n.add(U,U),new h(M,G,U)}add(g){f(g);const{px:C,py:S,pz:D}=this,{px:N,py:R,pz:M}=g;let G=n.ZERO,U=n.ZERO,L=n.ZERO;const q=e.a,V=n.mul(e.b,Sc);let j=n.mul(C,N),he=n.mul(S,R),k=n.mul(D,M),z=n.add(C,S),v=n.add(N,R);z=n.mul(z,v),v=n.add(j,he),z=n.sub(z,v),v=n.add(C,D);let B=n.add(N,M);return v=n.mul(v,B),B=n.add(j,k),v=n.sub(v,B),B=n.add(S,D),G=n.add(R,M),B=n.mul(B,G),G=n.add(he,k),B=n.sub(B,G),L=n.mul(q,v),G=n.mul(V,k),L=n.add(G,L),G=n.sub(he,L),L=n.add(he,L),U=n.mul(G,L),he=n.add(j,j),he=n.add(he,j),k=n.mul(q,k),v=n.mul(V,v),he=n.add(he,k),k=n.sub(j,k),k=n.mul(q,k),v=n.add(v,k),j=n.mul(he,v),U=n.add(U,j),j=n.mul(B,v),G=n.mul(z,G),G=n.sub(G,j),j=n.mul(z,he),L=n.mul(B,L),L=n.add(L,j),new h(G,U,L)}subtract(g){return this.add(g.negate())}is0(){return this.equals(h.ZERO)}wNAF(g){return _.wNAFCached(this,l,g,C=>{const S=n.invertBatch(C.map(D=>D.pz));return C.map((D,N)=>D.toAffine(S[N])).map(h.fromAffine)})}multiplyUnsafe(g){const C=h.ZERO;if(g===en)return C;if(o(g),g===wt)return this;const{endo:S}=e;if(!S)return _.unsafeLadder(this,g);let{k1neg:D,k1:N,k2neg:R,k2:M}=S.splitScalar(g),G=C,U=C,L=this;for(;N>en||M>en;)N&wt&&(G=G.add(L)),M&wt&&(U=U.add(L)),L=L.double(),N>>=wt,M>>=wt;return D&&(G=G.negate()),R&&(U=U.negate()),U=new h(n.mul(U.px,S.beta),U.py,U.pz),G.add(U)}multiply(g){o(g);let C=g,S,D;const{endo:N}=e;if(N){const{k1neg:R,k1:M,k2neg:G,k2:U}=N.splitScalar(C);let{p:L,f:q}=this.wNAF(M),{p:V,f:j}=this.wNAF(U);L=_.constTimeNegate(R,L),V=_.constTimeNegate(G,V),V=new h(n.mul(V.px,N.beta),V.py,V.pz),S=L.add(V),D=q.add(j)}else{const{p:R,f:M}=this.wNAF(C);S=R,D=M}return h.normalizeZ([S,D])[0]}multiplyAndAddUnsafe(g,C,S){const D=h.BASE,N=(M,G)=>G===en||G===wt||!M.equals(D)?M.multiplyUnsafe(G):M.multiply(G),R=N(this,C).add(N(g,S));return R.is0()?void 0:R}toAffine(g){const{px:C,py:S,pz:D}=this,N=this.is0();g==null&&(g=N?n.ONE:n.inv(D));const R=n.mul(C,g),M=n.mul(S,g),G=n.mul(D,g);if(N)return{x:n.ZERO,y:n.ZERO};if(!n.eql(G,n.ONE))throw new Error("invZ was invalid");return{x:R,y:M}}isTorsionFree(){const{h:g,isTorsionFree:C}=e;if(g===wt)return!0;if(C)return C(h,this);throw new Error("isTorsionFree() has not been declared for the elliptic curve")}clearCofactor(){const{h:g,clearCofactor:C}=e;return g===wt?this:C?C(h,this):this.multiplyUnsafe(e.h)}toRawBytes(g=!0){return this.assertValidity(),r(h,this,g)}toHex(g=!0){return Kr(this.toRawBytes(g))}}h.BASE=new h(e.Gx,e.Gy,n.ONE),h.ZERO=new h(n.ZERO,n.ONE,n.ZERO);const p=e.nBitLength,_=pm(h,e.endo?Math.ceil(p/2):p);return{CURVE:e,ProjectivePoint:h,normPrivateKeyToScalar:c,weierstrassEquation:i,isWithinCurveOrder:a}}function wm(t){const e=Fu(t);return X0(e,{hash:"hash",hmac:"function",randomBytes:"function"},{bits2int:"function",bits2int_modN:"function",lowS:"boolean"}),Object.freeze({lowS:!0,...e})}function xm(t){const e=wm(t),{Fp:n,n:r}=e,s=n.BYTES+1,i=2*n.BYTES+1;function a(v){return en<v&&v<n.ORDER}function o(v){return ot(v,r)}function c(v){return Ga(v,r)}const{ProjectivePoint:l,normPrivateKeyToScalar:f,weierstrassEquation:h,isWithinCurveOrder:p}=ym({...e,toBytes(v,B,T){const Q=B.toAffine(),K=n.toBytes(Q.x),Z=H0;return T?Z(Uint8Array.from([B.hasEvenY()?2:3]),K):Z(Uint8Array.from([4]),K,n.toBytes(Q.y))},fromBytes(v){const B=v.length,T=v[0],Q=v.subarray(1);if(B===s&&(T===2||T===3)){const K=jn(Q);if(!a(K))throw new Error("Point is not on curve");const Z=h(K);let te=n.sqrt(Z);const ne=(te&wt)===wt;return(T&1)===1!==ne&&(te=n.neg(te)),{x:K,y:te}}else if(B===i&&T===4){const K=n.fromBytes(Q.subarray(0,n.BYTES)),Z=n.fromBytes(Q.subarray(n.BYTES,2*n.BYTES));return{x:K,y:Z}}else throw new Error(`Point of length ${B} was invalid. Expected ${s} compressed bytes or ${i} uncompressed bytes`)}}),_=v=>Kr(Wr(v,e.nByteLength));function y(v){const B=r>>wt;return v>B}function g(v){return y(v)?o(-v):v}const C=(v,B,T)=>jn(v.slice(B,T));class S{constructor(B,T,Q){this.r=B,this.s=T,this.recovery=Q,this.assertValidity()}static fromCompact(B){const T=e.nByteLength;return B=Ct("compactSignature",B,T*2),new S(C(B,0,T),C(B,T,2*T))}static fromDER(B){const{r:T,s:Q}=qn.toSig(Ct("DER",B));return new S(T,Q)}assertValidity(){if(!p(this.r))throw new Error("r must be 0 < r < CURVE.n");if(!p(this.s))throw new Error("s must be 0 < s < CURVE.n")}addRecoveryBit(B){return new S(this.r,this.s,B)}recoverPublicKey(B){const{r:T,s:Q,recovery:K}=this,Z=U(Ct("msgHash",B));if(K==null||![0,1,2,3].includes(K))throw new Error("recovery id invalid");const te=K===2||K===3?T+e.n:T;if(te>=n.ORDER)throw new Error("recovery id 2 or 3 invalid");const ne=K&1?"03":"02",He=l.fromHex(ne+_(te)),ae=c(te),me=o(-Z*ae),dn=o(Q*ae),kt=l.BASE.multiplyAndAddUnsafe(He,me,dn);if(!kt)throw new Error("point at infinify");return kt.assertValidity(),kt}hasHighS(){return y(this.s)}normalizeS(){return this.hasHighS()?new S(this.r,o(-this.s),this.recovery):this}toDERRawBytes(){return N0(this.toDERHex())}toDERHex(){return qn.hexFromSig({r:this.r,s:this.s})}toCompactRawBytes(){return N0(this.toCompactHex())}toCompactHex(){return _(this.r)+_(this.s)}}const D={isValidPrivateKey(v){try{return f(v),!0}catch{return!1}},normPrivateKeyToScalar:f,randomPrivateKey:()=>{const v=Ru(e.n);return hm(e.randomBytes(v),e.n)},precompute(v=8,B=l.BASE){return B._setWindowSize(v),B.multiply(BigInt(3)),B}};function N(v,B=!0){return l.fromPrivateKey(v).toRawBytes(B)}function R(v){const B=v instanceof Uint8Array,T=typeof v=="string",Q=(B||T)&&v.length;return B?Q===s||Q===i:T?Q===2*s||Q===2*i:v instanceof l}function M(v,B,T=!0){if(R(v))throw new Error("first arg must be private key");if(!R(B))throw new Error("second arg must be public key");return l.fromHex(B).multiply(f(v)).toRawBytes(T)}const G=e.bits2int||function(v){const B=jn(v),T=v.length*8-e.nBitLength;return T>0?B>>BigInt(T):B},U=e.bits2int_modN||function(v){return o(G(v))},L=Ho(e.nBitLength);function q(v){if(typeof v!="bigint")throw new Error("bigint expected");if(!(en<=v&&v<L))throw new Error(`bigint expected < 2^${e.nBitLength}`);return Wr(v,e.nByteLength)}function V(v,B,T=j){if(["recovered","canonical"].some(Bt=>Bt in T))throw new Error("sign() legacy options not supported");const{hash:Q,randomBytes:K}=e;let{lowS:Z,prehash:te,extraEntropy:ne}=T;Z==null&&(Z=!0),v=Ct("msgHash",v),te&&(v=Ct("prehashed msgHash",Q(v)));const He=U(v),ae=f(B),me=[q(ae),q(He)];if(ne!=null){const Bt=ne===!0?K(n.BYTES):ne;me.push(Ct("extraEntropy",Bt))}const dn=H0(...me),kt=He;function dr(Bt){const Wt=G(Bt);if(!p(Wt))return;const Qt=c(Wt),at=l.BASE.multiply(Wt).toAffine(),jt=o(at.x);if(jt===en)return;const hr=o(Qt*o(kt+jt*ae));if(hr===en)return;let n0=(at.x===jt?0:2)|Number(at.y&wt),Zt=hr;return Z&&y(hr)&&(Zt=g(hr),n0^=1),new S(jt,Zt,n0)}return{seed:dn,k2sig:dr}}const j={lowS:e.lowS,prehash:!1},he={lowS:e.lowS,prehash:!1};function k(v,B,T=j){const{seed:Q,k2sig:K}=V(v,B,T),Z=e;return Su(Z.hash.outputLen,Z.nByteLength,Z.hmac)(Q,K)}l.BASE._setWindowSize(8);function z(v,B,T,Q=he){const K=v;if(B=Ct("msgHash",B),T=Ct("publicKey",T),"strict"in Q)throw new Error("options.strict was renamed to lowS");const{lowS:Z,prehash:te}=Q;let ne,He;try{if(typeof K=="string"||K instanceof Uint8Array)try{ne=S.fromDER(K)}catch(at){if(!(at instanceof qn.Err))throw at;ne=S.fromCompact(K)}else if(typeof K=="object"&&typeof K.r=="bigint"&&typeof K.s=="bigint"){const{r:at,s:jt}=K;ne=new S(at,jt)}else throw new Error("PARSE");He=l.fromHex(T)}catch(at){if(at.message==="PARSE")throw new Error("signature must be Signature instance, Uint8Array or hex string");return!1}if(Z&&ne.hasHighS())return!1;te&&(B=e.hash(B));const{r:ae,s:me}=ne,dn=U(B),kt=c(me),dr=o(dn*kt),Bt=o(ae*kt),Wt=l.BASE.multiplyAndAddUnsafe(He,dr,Bt)?.toAffine();return Wt?o(Wt.x)===ae:!1}return{CURVE:e,getPublicKey:N,getSharedSecret:M,sign:k,verify:z,ProjectivePoint:l,Signature:S,utils:D}}/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */function Em(t){return{hash:t,hmac:(e,...n)=>au(t,e,h_(...n)),randomBytes:b_}}function Am(t,e){const n=r=>xm({...t,...Em(r)});return Object.freeze({...n(e),create:n})}/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */const Tu=BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),Pc=BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),km=BigInt(1),Va=BigInt(2),Bc=(t,e)=>(t+e/Va)/e;function vm(t){const e=Tu,n=BigInt(3),r=BigInt(6),s=BigInt(11),i=BigInt(22),a=BigInt(23),o=BigInt(44),c=BigInt(88),l=t*t*t%e,f=l*l*t%e,h=mt(f,n,e)*f%e,p=mt(h,n,e)*f%e,_=mt(p,Va,e)*l%e,y=mt(_,s,e)*_%e,g=mt(y,i,e)*y%e,C=mt(g,o,e)*g%e,S=mt(C,c,e)*C%e,D=mt(S,o,e)*g%e,N=mt(D,n,e)*f%e,R=mt(N,a,e)*y%e,M=mt(R,r,e)*l%e,G=mt(M,Va,e);if(!qa.eql(qa.sqr(G),t))throw new Error("Cannot find square root");return G}const qa=dm(Tu,void 0,void 0,{sqrt:vm}),wn=Am({a:BigInt(0),b:BigInt(7),Fp:qa,n:Pc,Gx:BigInt("55066263022277343669578718895168534326250603453777594175500187360389116729240"),Gy:BigInt("32670510020758816978083085130507043184471273380659243275938904335757337482424"),h:BigInt(1),lowS:!0,endo:{beta:BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),splitScalar:t=>{const e=Pc,n=BigInt("0x3086d221a7d46bcde86c90e49284eb15"),r=-km*BigInt("0xe4437ed6010e88286f547fa90abfe4c3"),s=BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),i=n,a=BigInt("0x100000000000000000000000000000000"),o=Bc(i*t,e),c=Bc(-r*t,e);let l=ot(t-o*n-c*s,e),f=ot(-o*r-c*i,e);const h=l>a,p=f>a;if(h&&(l=e-l),p&&(f=e-f),l>a||f>a)throw new Error("splitScalar: Endomorphism failed, k="+t);return{k1neg:h,k1:l,k2neg:p,k2:f}}}},cu);BigInt(0);wn.ProjectivePoint;const O0="0x0000000000000000000000000000000000000000",js="0x0000000000000000000000000000000000000000000000000000000000000000",Rc=BigInt(0),Fc=BigInt(1),Tc=BigInt(2),Ic=BigInt(27),Nc=BigInt(28),ws=BigInt(35),xr={};function Hc(t){return rr(nt(t),32)}class Ge{#e;#t;#n;#r;get r(){return this.#e}set r(e){w(Ir(e)===32,"invalid r","value",e),this.#e=J(e)}get s(){return this.#t}set s(e){w(Ir(e)===32,"invalid s","value",e);const n=J(e);w(parseInt(n.substring(0,3))<8,"non-canonical s","value",n),this.#t=n}get v(){return this.#n}set v(e){const n=se(e,"value");w(n===27||n===28,"invalid v","v",e),this.#n=n}get networkV(){return this.#r}get legacyChainId(){const e=this.networkV;return e==null?null:Ge.getChainId(e)}get yParity(){return this.v===27?0:1}get yParityAndS(){const e=ce(this.s);return this.yParity&&(e[0]|=128),J(e)}get compactSerialized(){return Ne([this.r,this.yParityAndS])}get serialized(){return Ne([this.r,this.s,this.yParity?"0x1c":"0x1b"])}constructor(e,n,r,s){$0(e,xr,"Signature"),this.#e=n,this.#t=r,this.#n=s,this.#r=null}[Symbol.for("nodejs.util.inspect.custom")](){return`Signature { r: "${this.r}", s: "${this.s}", yParity: ${this.yParity}, networkV: ${this.networkV} }`}clone(){const e=new Ge(xr,this.r,this.s,this.v);return this.networkV&&(e.#r=this.networkV),e}toJSON(){const e=this.networkV;return{_type:"signature",networkV:e!=null?e.toString():null,r:this.r,s:this.s,v:this.v}}static getChainId(e){const n=X(e,"v");return n==Ic||n==Nc?Rc:(w(n>=ws,"invalid EIP-155 v","v",e),(n-ws)/Tc)}static getChainIdV(e,n){return X(e)*Tc+BigInt(35+n-27)}static getNormalizedV(e){const n=X(e);return n===Rc||n===Ic?27:n===Fc||n===Nc?28:(w(n>=ws,"invalid v","v",e),n&Fc?27:28)}static from(e){function n(l,f){w(l,f,"signature",e)}if(e==null)return new Ge(xr,js,js,27);if(typeof e=="string"){const l=ce(e,"signature");if(l.length===64){const f=J(l.slice(0,32)),h=l.slice(32,64),p=h[0]&128?28:27;return h[0]&=127,new Ge(xr,f,J(h),p)}if(l.length===65){const f=J(l.slice(0,32)),h=l.slice(32,64);n((h[0]&128)===0,"non-canonical s");const p=Ge.getNormalizedV(l[64]);return new Ge(xr,f,J(h),p)}n(!1,"invalid raw signature length")}if(e instanceof Ge)return e.clone();const r=e.r;n(r!=null,"missing r");const s=Hc(r),i=function(l,f){if(l!=null)return Hc(l);if(f!=null){n(Ee(f,32),"invalid yParityAndS");const h=ce(f);return h[0]&=127,J(h)}n(!1,"missing s")}(e.s,e.yParityAndS);n((ce(i)[0]&128)==0,"non-canonical s");const{networkV:a,v:o}=function(l,f,h){if(l!=null){const p=X(l);return{networkV:p>=ws?p:void 0,v:Ge.getNormalizedV(p)}}if(f!=null)return n(Ee(f,32),"invalid yParityAndS"),{v:ce(f)[0]&128?28:27};if(h!=null){switch(se(h,"sig.yParity")){case 0:return{v:27};case 1:return{v:28}}n(!1,"invalid yParity")}n(!1,"missing v")}(e.v,e.yParityAndS,e.yParity),c=new Ge(xr,s,i,o);return a&&(c.#r=a),n(e.yParity==null||se(e.yParity,"sig.yParity")===c.yParity,"yParity mismatch"),n(e.yParityAndS==null||e.yParityAndS===c.yParityAndS,"yParityAndS mismatch"),c}}class tn{#e;constructor(e){w(Ir(e)===32,"invalid private key","privateKey","[REDACTED]"),this.#e=J(e)}get privateKey(){return this.#e}get publicKey(){return tn.computePublicKey(this.#e)}get compressedPublicKey(){return tn.computePublicKey(this.#e,!0)}sign(e){w(Ir(e)===32,"invalid digest length","digest",e);const n=wn.sign(et(e),et(this.#e),{lowS:!0});return Ge.from({r:cn(n.r,32),s:cn(n.s,32),v:n.recovery?28:27})}computeSharedSecret(e){const n=tn.computePublicKey(e);return J(wn.getSharedSecret(et(this.#e),ce(n),!1))}static computePublicKey(e,n){let r=ce(e,"key");if(r.length===32){const i=wn.getPublicKey(r,!!n);return J(i)}if(r.length===64){const i=new Uint8Array(65);i[0]=4,i.set(r,1),r=i}const s=wn.ProjectivePoint.fromHex(r);return J(s.toRawBytes(n))}static recoverPublicKey(e,n){w(Ir(e)===32,"invalid digest length","digest",e);const r=Ge.from(n);let s=wn.Signature.fromCompact(et(Ne([r.r,r.s])));s=s.addRecoveryBit(r.yParity);const i=s.recoverPublicKey(et(e));return w(i!=null,"invalid signautre for digest","signature",n),"0x"+i.toHex(!1)}static addPoints(e,n,r){const s=wn.ProjectivePoint.fromHex(tn.computePublicKey(e).substring(2)),i=wn.ProjectivePoint.fromHex(tn.computePublicKey(n).substring(2));return"0x"+s.add(i).toHex(!!r)}}const Cm=BigInt(0),Sm=BigInt(36);function Oc(t){t=t.toLowerCase();const e=t.substring(2).split(""),n=new Uint8Array(40);for(let s=0;s<40;s++)n[s]=e[s].charCodeAt(0);const r=ce(ze(n));for(let s=0;s<40;s+=2)r[s>>1]>>4>=8&&(e[s]=e[s].toUpperCase()),(r[s>>1]&15)>=8&&(e[s+1]=e[s+1].toUpperCase());return"0x"+e.join("")}const Oo={};for(let t=0;t<10;t++)Oo[String(t)]=String(t);for(let t=0;t<26;t++)Oo[String.fromCharCode(65+t)]=String(10+t);const Dc=15;function Pm(t){t=t.toUpperCase(),t=t.substring(4)+t.substring(0,2)+"00";let e=t.split("").map(r=>Oo[r]).join("");for(;e.length>=Dc;){let r=e.substring(0,Dc);e=parseInt(r,10)%97+e.substring(r.length)}let n=String(98-parseInt(e,10)%97);for(;n.length<2;)n="0"+n;return n}const Bm=function(){const t={};for(let e=0;e<36;e++){const n="0123456789abcdefghijklmnopqrstuvwxyz"[e];t[n]=BigInt(e)}return t}();function Rm(t){t=t.toLowerCase();let e=Cm;for(let n=0;n<t.length;n++)e=e*Sm+Bm[t[n]];return e}function _e(t){if(w(typeof t=="string","invalid address","address",t),t.match(/^(0x)?[0-9a-fA-F]{40}$/)){t.startsWith("0x")||(t="0x"+t);const e=Oc(t);return w(!t.match(/([A-F].*[a-f])|([a-f].*[A-F])/)||e===t,"bad address checksum","address",t),e}if(t.match(/^XE[0-9]{2}[0-9A-Za-z]{30,31}$/)){w(t.substring(2,4)===Pm(t),"bad icap checksum","address",t);let e=Rm(t.substring(4)).toString(16);for(;e.length<40;)e="0"+e;return Oc("0x"+e)}w(!1,"invalid address","address",t)}function Iu(t){const e=_e(t.from);let r=X(t.nonce,"tx.nonce").toString(16);return r==="0"?r="0x":r.length%2?r="0x0"+r:r="0x"+r,_e(Te(ze(sr([e,r])),12))}function Nu(t){return t&&typeof t.getAddress=="function"}async function na(t,e){const n=await e;return(n==null||n==="0x0000000000000000000000000000000000000000")&&(O(typeof t!="string","unconfigured name","UNCONFIGURED_NAME",{value:t}),w(!1,"invalid AddressLike value; did not resolve to a value address","target",t)),_e(n)}function st(t,e){if(typeof t=="string")return t.match(/^0x[0-9a-f]{40}$/i)?_e(t):(O(e!=null,"ENS resolution requires a provider","UNSUPPORTED_OPERATION",{operation:"resolveName"}),na(t,e.resolveName(t)));if(Nu(t))return na(t,t.getAddress());if(t&&typeof t.then=="function")return na(t,t);w(!1,"unsupported addressable value","target",t)}const $t={};function $(t,e){let n=!1;return e<0&&(n=!0,e*=-1),new Ie($t,`${n?"":"u"}int${e}`,t,{signed:n,width:e})}function ue(t,e){return new Ie($t,`bytes${e||""}`,t,{size:e})}const Uc=Symbol.for("_ethers_typed");class Ie{type;value;#e;_typedSymbol;constructor(e,n,r,s){s==null&&(s=null),$0($t,e,"Typed"),ee(this,{_typedSymbol:Uc,type:n,value:r}),this.#e=s,this.format()}format(){if(this.type==="array")throw new Error("");if(this.type==="dynamicArray")throw new Error("");return this.type==="tuple"?`tuple(${this.value.map(e=>e.format()).join(",")})`:this.type}defaultValue(){return 0}minValue(){return 0}maxValue(){return 0}isBigInt(){return!!this.type.match(/^u?int[0-9]+$/)}isData(){return this.type.startsWith("bytes")}isString(){return this.type==="string"}get tupleName(){if(this.type!=="tuple")throw TypeError("not a tuple");return this.#e}get arrayLength(){if(this.type!=="array")throw TypeError("not an array");return this.#e===!0?-1:this.#e===!1?this.value.length:null}static from(e,n){return new Ie($t,e,n)}static uint8(e){return $(e,8)}static uint16(e){return $(e,16)}static uint24(e){return $(e,24)}static uint32(e){return $(e,32)}static uint40(e){return $(e,40)}static uint48(e){return $(e,48)}static uint56(e){return $(e,56)}static uint64(e){return $(e,64)}static uint72(e){return $(e,72)}static uint80(e){return $(e,80)}static uint88(e){return $(e,88)}static uint96(e){return $(e,96)}static uint104(e){return $(e,104)}static uint112(e){return $(e,112)}static uint120(e){return $(e,120)}static uint128(e){return $(e,128)}static uint136(e){return $(e,136)}static uint144(e){return $(e,144)}static uint152(e){return $(e,152)}static uint160(e){return $(e,160)}static uint168(e){return $(e,168)}static uint176(e){return $(e,176)}static uint184(e){return $(e,184)}static uint192(e){return $(e,192)}static uint200(e){return $(e,200)}static uint208(e){return $(e,208)}static uint216(e){return $(e,216)}static uint224(e){return $(e,224)}static uint232(e){return $(e,232)}static uint240(e){return $(e,240)}static uint248(e){return $(e,248)}static uint256(e){return $(e,256)}static uint(e){return $(e,256)}static int8(e){return $(e,-8)}static int16(e){return $(e,-16)}static int24(e){return $(e,-24)}static int32(e){return $(e,-32)}static int40(e){return $(e,-40)}static int48(e){return $(e,-48)}static int56(e){return $(e,-56)}static int64(e){return $(e,-64)}static int72(e){return $(e,-72)}static int80(e){return $(e,-80)}static int88(e){return $(e,-88)}static int96(e){return $(e,-96)}static int104(e){return $(e,-104)}static int112(e){return $(e,-112)}static int120(e){return $(e,-120)}static int128(e){return $(e,-128)}static int136(e){return $(e,-136)}static int144(e){return $(e,-144)}static int152(e){return $(e,-152)}static int160(e){return $(e,-160)}static int168(e){return $(e,-168)}static int176(e){return $(e,-176)}static int184(e){return $(e,-184)}static int192(e){return $(e,-192)}static int200(e){return $(e,-200)}static int208(e){return $(e,-208)}static int216(e){return $(e,-216)}static int224(e){return $(e,-224)}static int232(e){return $(e,-232)}static int240(e){return $(e,-240)}static int248(e){return $(e,-248)}static int256(e){return $(e,-256)}static int(e){return $(e,-256)}static bytes1(e){return ue(e,1)}static bytes2(e){return ue(e,2)}static bytes3(e){return ue(e,3)}static bytes4(e){return ue(e,4)}static bytes5(e){return ue(e,5)}static bytes6(e){return ue(e,6)}static bytes7(e){return ue(e,7)}static bytes8(e){return ue(e,8)}static bytes9(e){return ue(e,9)}static bytes10(e){return ue(e,10)}static bytes11(e){return ue(e,11)}static bytes12(e){return ue(e,12)}static bytes13(e){return ue(e,13)}static bytes14(e){return ue(e,14)}static bytes15(e){return ue(e,15)}static bytes16(e){return ue(e,16)}static bytes17(e){return ue(e,17)}static bytes18(e){return ue(e,18)}static bytes19(e){return ue(e,19)}static bytes20(e){return ue(e,20)}static bytes21(e){return ue(e,21)}static bytes22(e){return ue(e,22)}static bytes23(e){return ue(e,23)}static bytes24(e){return ue(e,24)}static bytes25(e){return ue(e,25)}static bytes26(e){return ue(e,26)}static bytes27(e){return ue(e,27)}static bytes28(e){return ue(e,28)}static bytes29(e){return ue(e,29)}static bytes30(e){return ue(e,30)}static bytes31(e){return ue(e,31)}static bytes32(e){return ue(e,32)}static address(e){return new Ie($t,"address",e)}static bool(e){return new Ie($t,"bool",!!e)}static bytes(e){return new Ie($t,"bytes",e)}static string(e){return new Ie($t,"string",e)}static array(e,n){throw new Error("not implemented yet")}static tuple(e,n){throw new Error("not implemented yet")}static overrides(e){return new Ie($t,"overrides",Object.assign({},e))}static isTyped(e){return e&&typeof e=="object"&&"_typedSymbol"in e&&e._typedSymbol===Uc}static dereference(e,n){if(Ie.isTyped(e)){if(e.type!==n)throw new Error(`invalid type: expecetd ${n}, got ${e.type}`);return e.value}return e}}class Fm extends un{constructor(e){super("address","address",e,!1)}defaultValue(){return"0x0000000000000000000000000000000000000000"}encode(e,n){let r=Ie.dereference(n,"string");try{r=_e(r)}catch(s){return this._throwError(s.message,n)}return e.writeValue(r)}decode(e){return _e(cn(e.readValue(),20))}}class Tm extends un{coder;constructor(e){super(e.name,e.type,"_",e.dynamic),this.coder=e}defaultValue(){return this.coder.defaultValue()}encode(e,n){return this.coder.encode(e,n)}decode(e){return this.coder.decode(e)}}function Hu(t,e,n){let r=[];if(Array.isArray(n))r=n;else if(n&&typeof n=="object"){let c={};r=e.map(l=>{const f=l.localName;return O(f,"cannot encode object for signature with missing names","INVALID_ARGUMENT",{argument:"values",info:{coder:l},value:n}),O(!c[f],"cannot encode object for signature with duplicate names","INVALID_ARGUMENT",{argument:"values",info:{coder:l},value:n}),c[f]=!0,n[f]})}else w(!1,"invalid tuple value","tuple",n);w(e.length===r.length,"types/value length mismatch","tuple",n);let s=new La,i=new La,a=[];e.forEach((c,l)=>{let f=r[l];if(c.dynamic){let h=i.length;c.encode(i,f);let p=s.writeUpdatableValue();a.push(_=>{p(_+h)})}else c.encode(s,f)}),a.forEach(c=>{c(s.length)});let o=t.appendWriter(s);return o+=t.appendWriter(i),o}function Ou(t,e){let n=[],r=[],s=t.subReader(0);return e.forEach(i=>{let a=null;if(i.dynamic){let o=t.readIndex(),c=s.subReader(o);try{a=i.decode(c)}catch(l){if($e(l,"BUFFER_OVERRUN"))throw l;a=l,a.baseType=i.name,a.name=i.localName,a.type=i.type}}else try{a=i.decode(t)}catch(o){if($e(o,"BUFFER_OVERRUN"))throw o;a=o,a.baseType=i.name,a.name=i.localName,a.type=i.type}if(a==null)throw new Error("investigate");n.push(a),r.push(i.localName||null)}),nn.fromItems(n,r)}class Im extends un{coder;length;constructor(e,n,r){const s=e.type+"["+(n>=0?n:"")+"]",i=n===-1||e.dynamic;super("array",s,r,i),ee(this,{coder:e,length:n})}defaultValue(){const e=this.coder.defaultValue(),n=[];for(let r=0;r<this.length;r++)n.push(e);return n}encode(e,n){const r=Ie.dereference(n,"array");Array.isArray(r)||this._throwError("expected array value",r);let s=this.length;s===-1&&(s=r.length,e.writeValue(r.length)),qf(r.length,s,"coder array"+(this.localName?" "+this.localName:""));let i=[];for(let a=0;a<r.length;a++)i.push(this.coder);return Hu(e,i,r)}decode(e){let n=this.length;n===-1&&(n=e.readIndex(),O(n*rt<=e.dataLength,"insufficient data length","BUFFER_OVERRUN",{buffer:e.bytes,offset:n*rt,length:e.dataLength}));let r=[];for(let s=0;s<n;s++)r.push(new Tm(this.coder));return Ou(e,r)}}class Nm extends un{constructor(e){super("bool","bool",e,!1)}defaultValue(){return!1}encode(e,n){const r=Ie.dereference(n,"bool");return e.writeValue(r?1:0)}decode(e){return!!e.readValue()}}class Du extends un{constructor(e,n){super(e,e,n,!0)}defaultValue(){return"0x"}encode(e,n){n=et(n);let r=e.writeValue(n.length);return r+=e.writeBytes(n),r}decode(e){return e.readBytes(e.readIndex(),!0)}}class Hm extends Du{constructor(e){super("bytes",e)}decode(e){return J(super.decode(e))}}class Om extends un{size;constructor(e,n){let r="bytes"+String(e);super(r,r,n,!1),ee(this,{size:e},{size:"number"})}defaultValue(){return"0x0000000000000000000000000000000000000000000000000000000000000000".substring(0,2+this.size*2)}encode(e,n){let r=et(Ie.dereference(n,this.type));return r.length!==this.size&&this._throwError("incorrect data length",n),e.writeBytes(r)}decode(e){return J(e.readBytes(this.size))}}const Dm=new Uint8Array([]);class Um extends un{constructor(e){super("null","",e,!1)}defaultValue(){return null}encode(e,n){return n!=null&&this._throwError("not null",n),e.writeBytes(Dm)}decode(e){return e.readBytes(0),null}}const Lm=BigInt(0),Mm=BigInt(1),zm=BigInt("0xffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff");class Gm extends un{size;signed;constructor(e,n,r){const s=(n?"int":"uint")+e*8;super(s,s,r,!1),ee(this,{size:e,signed:n},{size:"number",signed:"boolean"})}defaultValue(){return 0}encode(e,n){let r=X(Ie.dereference(n,this.type)),s=Vn(zm,rt*8);if(this.signed){let i=Vn(s,this.size*8-1);(r>i||r<-(i+Mm))&&this._throwError("value out-of-bounds",n),r=Qf(r,8*rt)}else(r<Lm||r>Vn(s,this.size*8))&&this._throwError("value out-of-bounds",n);return e.writeValue(r)}decode(e){let n=Vn(e.readValue(),this.size*8);return this.signed&&(n=Ks(n,this.size*8)),n}}class Vm extends Du{constructor(e){super("string",e)}defaultValue(){return""}encode(e,n){return super.encode(e,an(Ie.dereference(n,"string")))}decode(e){return Ws(super.decode(e))}}class xs extends un{coders;constructor(e,n){let r=!1;const s=[];e.forEach(a=>{a.dynamic&&(r=!0),s.push(a.type)});const i="tuple("+s.join(",")+")";super("tuple",i,n,r),ee(this,{coders:Object.freeze(e.slice())})}defaultValue(){const e=[];this.coders.forEach(r=>{e.push(r.defaultValue())});const n=this.coders.reduce((r,s)=>{const i=s.localName;return i&&(r[i]||(r[i]=0),r[i]++),r},{});return this.coders.forEach((r,s)=>{let i=r.localName;!i||n[i]!==1||(i==="length"&&(i="_length"),e[i]==null&&(e[i]=e[s]))}),Object.freeze(e)}encode(e,n){const r=Ie.dereference(n,"tuple");return Hu(e,this.coders,r)}decode(e){return Ou(e,this.coders)}}function ir(t){return ze(an(t))}var qm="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";const Lc=new Map([[8217,"apostrophe"],[8260,"fraction slash"],[12539,"middle dot"]]),Mc=4;function Km(t){let e=0;function n(){return t[e++]<<8|t[e++]}let r=n(),s=1,i=[0,1];for(let M=1;M<r;M++)i.push(s+=n());let a=n(),o=e;e+=a;let c=0,l=0;function f(){return c==0&&(l=l<<8|t[e++],c=8),l>>--c&1}const h=31,p=2**h,_=p>>>1,y=_>>1,g=p-1;let C=0;for(let M=0;M<h;M++)C=C<<1|f();let S=[],D=0,N=p;for(;;){let M=Math.floor(((C-D+1)*s-1)/N),G=0,U=r;for(;U-G>1;){let V=G+U>>>1;M<i[V]?U=V:G=V}if(G==0)break;S.push(G);let L=D+Math.floor(N*i[G]/s),q=D+Math.floor(N*i[G+1]/s)-1;for(;!((L^q)&_);)C=C<<1&g|f(),L=L<<1&g,q=q<<1&g|1;for(;L&~q&y;)C=C&_|C<<1&g>>>1|f(),L=L<<1^_,q=(q^_)<<1|_|1;D=L,N=1+q-L}let R=r-4;return S.map(M=>{switch(M-R){case 3:return R+65792+(t[o++]<<16|t[o++]<<8|t[o++]);case 2:return R+256+(t[o++]<<8|t[o++]);case 1:return R+t[o++];default:return M-1}})}function Wm(t){let e=0;return()=>t[e++]}function Uu(t){return Wm(Km(Qm(t)))}function Qm(t){let e=[];[..."ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"].forEach((s,i)=>e[s.charCodeAt(0)]=i);let n=t.length,r=new Uint8Array(6*n>>3);for(let s=0,i=0,a=0,o=0;s<n;s++)o=o<<6|e[t.charCodeAt(s)],a+=6,a>=8&&(r[i++]=o>>(a-=8));return r}function jm(t){return t&1?~t>>1:t>>1}function Zm(t,e){let n=Array(t);for(let r=0,s=0;r<t;r++)n[r]=s+=jm(e());return n}function D0(t,e=0){let n=[];for(;;){let r=t(),s=t();if(!s)break;e+=r;for(let i=0;i<s;i++)n.push(e+i);e+=s+1}return n}function Lu(t){return U0(()=>{let e=D0(t);if(e.length)return e})}function Mu(t){let e=[];for(;;){let n=t();if(n==0)break;e.push(Jm(n,t))}for(;;){let n=t()-1;if(n<0)break;e.push($m(n,t))}return e.flat()}function U0(t){let e=[];for(;;){let n=t(e.length);if(!n)break;e.push(n)}return e}function zu(t,e,n){let r=Array(t).fill().map(()=>[]);for(let s=0;s<e;s++)Zm(t,n).forEach((i,a)=>r[a].push(i));return r}function Jm(t,e){let n=1+e(),r=e(),s=U0(e);return zu(s.length,1+t,e).flatMap((a,o)=>{let[c,...l]=a;return Array(s[o]).fill().map((f,h)=>{let p=h*r;return[c+h*n,l.map(_=>_+p)]})})}function $m(t,e){let n=1+e();return zu(n,1+t,e).map(s=>[s[0],s.slice(1)])}function Ym(t){let e=[],n=D0(t);return s(r([]),[]),e;function r(i){let a=t(),o=U0(()=>{let c=D0(t).map(l=>n[l]);if(c.length)return r(c)});return{S:a,B:o,Q:i}}function s({S:i,B:a},o,c){if(!(i&4&&c===o[o.length-1])){i&2&&(c=o[o.length-1]),i&1&&e.push(o);for(let l of a)for(let f of l.Q)s(l,[...o,f],c)}}}function Xm(t){return t.toString(16).toUpperCase().padStart(2,"0")}function Gu(t){return`{${Xm(t)}}`}function eg(t){let e=[];for(let n=0,r=t.length;n<r;){let s=t.codePointAt(n);n+=s<65536?1:2,e.push(s)}return e}function Qr(t){let n=t.length;if(n<4096)return String.fromCodePoint(...t);let r=[];for(let s=0;s<n;)r.push(String.fromCodePoint(...t.slice(s,s+=4096)));return r.join("")}function tg(t,e){let n=t.length,r=n-e.length;for(let s=0;r==0&&s<n;s++)r=t[s]-e[s];return r}var ng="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";const L0=44032,Zs=4352,Js=4449,$s=4519,Vu=19,qu=21,jr=28,Ys=qu*jr,rg=Vu*Ys,sg=L0+rg,ig=Zs+Vu,ag=Js+qu,og=$s+jr;function m0(t){return t>>24&255}function Ku(t){return t&16777215}let Ka,zc,Wa,Ts;function cg(){let t=Uu(ng);Ka=new Map(Lu(t).flatMap((e,n)=>e.map(r=>[r,n+1<<24]))),zc=new Set(D0(t)),Wa=new Map,Ts=new Map;for(let[e,n]of Mu(t)){if(!zc.has(e)&&n.length==2){let[r,s]=n,i=Ts.get(r);i||(i=new Map,Ts.set(r,i)),i.set(s,e)}Wa.set(e,n.reverse())}}function Wu(t){return t>=L0&&t<sg}function lg(t,e){if(t>=Zs&&t<ig&&e>=Js&&e<ag)return L0+(t-Zs)*Ys+(e-Js)*jr;if(Wu(t)&&e>$s&&e<og&&(t-L0)%jr==0)return t+(e-$s);{let n=Ts.get(t);return n&&(n=n.get(e),n)?n:-1}}function Qu(t){Ka||cg();let e=[],n=[],r=!1;function s(i){let a=Ka.get(i);a&&(r=!0,i|=a),e.push(i)}for(let i of t)for(;;){if(i<128)e.push(i);else if(Wu(i)){let a=i-L0,o=a/Ys|0,c=a%Ys/jr|0,l=a%jr;s(Zs+o),s(Js+c),l>0&&s($s+l)}else{let a=Wa.get(i);a?n.push(...a):s(i)}if(!n.length)break;i=n.pop()}if(r&&e.length>1){let i=m0(e[0]);for(let a=1;a<e.length;a++){let o=m0(e[a]);if(o==0||i<=o){i=o;continue}let c=a-1;for(;;){let l=e[c+1];if(e[c+1]=e[c],e[c]=l,!c||(i=m0(e[--c]),i<=o))break}i=m0(e[a])}}return e}function fg(t){let e=[],n=[],r=-1,s=0;for(let i of t){let a=m0(i),o=Ku(i);if(r==-1)a==0?r=o:e.push(o);else if(s>0&&s>=a)a==0?(e.push(r,...n),n.length=0,r=o):n.push(o),s=a;else{let c=lg(r,o);c>=0?r=c:s==0&&a==0?(e.push(r),r=o):(n.push(o),s=a)}}return r>=0&&e.push(r,...n),e}function ju(t){return Qu(t).map(Ku)}function ug(t){return fg(Qu(t))}const Gc=45,Zu=".",Ju=65039,$u=1,Xs=t=>Array.from(t);function M0(t,e){return t.P.has(e)||t.Q.has(e)}class dg extends Array{get is_emoji(){return!0}}let Qa,Yu,Kn,ja,Xu,Hr,ra,vr,On,Vc,Za;function Do(){if(Qa)return;let t=Uu(qm);const e=()=>D0(t),n=()=>new Set(e()),r=(f,h)=>h.forEach(p=>f.add(p));Qa=new Map(Mu(t)),Yu=n(),Kn=e(),ja=new Set(e().map(f=>Kn[f])),Kn=new Set(Kn),Xu=n(),n();let s=Lu(t),i=t();const a=()=>{let f=new Set;return e().forEach(h=>r(f,s[h])),r(f,e()),f};Hr=U0(f=>{let h=U0(t).map(p=>p+96);if(h.length){let p=f>=i;h[0]-=32,h=Qr(h),p&&(h=`Restricted[${h}]`);let _=a(),y=a(),g=!t();return{N:h,P:_,Q:y,M:g,R:p}}}),ra=n(),vr=new Map;let o=e().concat(Xs(ra)).sort((f,h)=>f-h);o.forEach((f,h)=>{let p=t(),_=o[h]=p?o[h-p]:{V:[],M:new Map};_.V.push(f),ra.has(f)||vr.set(f,_)});for(let{V:f,M:h}of new Set(vr.values())){let p=[];for(let y of f){let g=Hr.filter(S=>M0(S,y)),C=p.find(({G:S})=>g.some(D=>S.has(D)));C||(C={G:new Set,V:[]},p.push(C)),C.V.push(y),r(C.G,g)}let _=p.flatMap(y=>Xs(y.G));for(let{G:y,V:g}of p){let C=new Set(_.filter(S=>!y.has(S)));for(let S of g)h.set(S,C)}}On=new Set;let c=new Set;const l=f=>On.has(f)?c.add(f):On.add(f);for(let f of Hr){for(let h of f.P)l(h);for(let h of f.Q)l(h)}for(let f of On)!vr.has(f)&&!c.has(f)&&vr.set(f,$u);r(On,ju(On)),Vc=Ym(t).map(f=>dg.from(f)).sort(tg),Za=new Map;for(let f of Vc){let h=[Za];for(let p of f){let _=h.map(y=>{let g=y.get(p);return g||(g=new Map,y.set(p,g)),g});p===Ju?h.push(..._):h=_}for(let p of h)p.V=f}}function Uo(t){return(ed(t)?"":`${Lo(_i([t]))} `)+Gu(t)}function Lo(t){return`"${t}"‎`}function hg(t){if(t.length>=4&&t[2]==Gc&&t[3]==Gc)throw new Error(`invalid label extension: "${Qr(t.slice(0,4))}"`)}function bg(t){for(let n=t.lastIndexOf(95);n>0;)if(t[--n]!==95)throw new Error("underscore allowed only at start")}function pg(t){let e=t[0],n=Lc.get(e);if(n)throw k0(`leading ${n}`);let r=t.length,s=-1;for(let i=1;i<r;i++){e=t[i];let a=Lc.get(e);if(a){if(s==i)throw k0(`${n} + ${a}`);s=i+1,n=a}}if(s==r)throw k0(`trailing ${n}`)}function _i(t,e=1/0,n=Gu){let r=[];_g(t[0])&&r.push("◌"),t.length>e&&(e>>=1,t=[...t.slice(0,e),8230,...t.slice(-e)]);let s=0,i=t.length;for(let a=0;a<i;a++){let o=t[a];ed(o)&&(r.push(Qr(t.slice(s,a))),r.push(n(o)),s=a+1)}return r.push(Qr(t.slice(s,i))),r.join("")}function _g(t){return Do(),Kn.has(t)}function ed(t){return Do(),Xu.has(t)}function mg(t){return xg(gg(t,ug,kg))}function gg(t,e,n){if(!t)return[];Do();let r=0;return t.split(Zu).map(s=>{let i=eg(s),a={input:i,offset:r};r+=i.length+1;try{let o=a.tokens=Ag(i,e,n),c=o.length,l;if(!c)throw new Error("empty label");let f=a.output=o.flat();if(bg(f),!(a.emoji=c>1||o[0].is_emoji)&&f.every(p=>p<128))hg(f),l="ASCII";else{let p=o.flatMap(_=>_.is_emoji?[]:_);if(!p.length)l="Emoji";else{if(Kn.has(f[0]))throw k0("leading combining mark");for(let g=1;g<c;g++){let C=o[g];if(!C.is_emoji&&Kn.has(C[0]))throw k0(`emoji + combining mark: "${Qr(o[g-1])} + ${_i([C[0]])}"`)}pg(f);let _=Xs(new Set(p)),[y]=wg(_);Eg(y,p),yg(y,_),l=y.N}}a.type=l}catch(o){a.error=o}return a})}function yg(t,e){let n,r=[];for(let s of e){let i=vr.get(s);if(i===$u)return;if(i){let a=i.M.get(s);if(n=n?n.filter(o=>a.has(o)):Xs(a),!n.length)return}else r.push(s)}if(n){for(let s of n)if(r.every(i=>M0(s,i)))throw new Error(`whole-script confusable: ${t.N}/${s.N}`)}}function wg(t){let e=Hr;for(let n of t){let r=e.filter(s=>M0(s,n));if(!r.length)throw Hr.some(s=>M0(s,n))?nd(e[0],n):td(n);if(e=r,r.length==1)break}return e}function xg(t){return t.map(({input:e,error:n,output:r})=>{if(n){let s=n.message;throw new Error(t.length==1?s:`Invalid label ${Lo(_i(e,63))}: ${s}`)}return Qr(r)}).join(Zu)}function td(t){return new Error(`disallowed character: ${Uo(t)}`)}function nd(t,e){let n=Uo(e),r=Hr.find(s=>s.P.has(e));return r&&(n=`${r.N} ${n}`),new Error(`illegal mixture: ${t.N} + ${n}`)}function k0(t){return new Error(`illegal placement: ${t}`)}function Eg(t,e){for(let n of e)if(!M0(t,n))throw nd(t,n);if(t.M){let n=ju(e);for(let r=1,s=n.length;r<s;r++)if(ja.has(n[r])){let i=r+1;for(let a;i<s&&ja.has(a=n[i]);i++)for(let o=r;o<i;o++)if(n[o]==a)throw new Error(`duplicate non-spacing marks: ${Uo(a)}`);if(i-r>Mc)throw new Error(`excessive non-spacing marks: ${Lo(_i(n.slice(r-1,i)))} (${i-r}/${Mc})`);r=i}}}function Ag(t,e,n){let r=[],s=[];for(t=t.slice().reverse();t.length;){let i=vg(t);if(i)s.length&&(r.push(e(s)),s=[]),r.push(n(i));else{let a=t.pop();if(On.has(a))s.push(a);else{let o=Qa.get(a);if(o)s.push(...o);else if(!Yu.has(a))throw td(a)}}}return s.length&&r.push(e(s)),r}function kg(t){return t.filter(e=>e!=Ju)}function vg(t,e){let n=Za,r,s=t.length;for(;s&&(n=n.get(t[--s]),!!n);){let{V:i}=n;i&&(r=i,t.length=s)}return r}const rd=new Uint8Array(32);rd.fill(0);function qc(t){return w(t.length!==0,"invalid ENS name; empty component","comp",t),t}function sd(t){const e=an(Cg(t)),n=[];if(t.length===0)return n;let r=0;for(let s=0;s<e.length;s++)e[s]===46&&(n.push(qc(e.slice(r,s))),r=s+1);return w(r<e.length,"invalid ENS name; empty component","name",t),n.push(qc(e.slice(r))),n}function Cg(t){try{if(t.length===0)throw new Error("empty label");return mg(t)}catch(e){w(!1,`invalid ENS name (${e.message})`,"name",t)}}function Ja(t){w(typeof t=="string","invalid ENS name; not a string","name",t),w(t.length,"invalid ENS name (empty label)","name",t);let e=rd;const n=sd(t);for(;n.length;)e=ze(Ne([e,ze(n.pop())]));return J(e)}function Sg(t,e){const n=e;return w(n<=255,"DNS encoded label cannot exceed 255","length",n),J(Ne(sd(t).map(r=>{w(r.length<=n,`label ${JSON.stringify(t)} exceeds ${n} bytes`,"name",t);const s=new Uint8Array(r.length+1);return s.set(r,1),s[0]=s.length-1,s})))+"00"}function sa(t,e){return{address:_e(t),storageKeys:e.map((n,r)=>(w(Ee(n,32),"invalid slot",`storageKeys[${r}]`,n),n.toLowerCase()))}}function fr(t){if(Array.isArray(t))return t.map((n,r)=>Array.isArray(n)?(w(n.length===2,"invalid slot set",`value[${r}]`,n),sa(n[0],n[1])):(w(n!=null&&typeof n=="object","invalid address-slot set","value",t),sa(n.address,n.storageKeys)));w(t!=null&&typeof t=="object","invalid access list","value",t);const e=Object.keys(t).map(n=>{const r=t[n].reduce((s,i)=>(s[i]=!0,s),{});return sa(n,Object.keys(r).sort())});return e.sort((n,r)=>n.address.localeCompare(r.address)),e}function Pg(t){let e;return typeof t=="string"?e=tn.computePublicKey(t,!1):e=t.publicKey,_e(ze("0x"+e.substring(4)).substring(26))}function Bg(t,e){return Pg(tn.recoverPublicKey(t,e))}const We=BigInt(0),Rg=BigInt(2),Fg=BigInt(27),Tg=BigInt(28),Ig=BigInt(35),Ng=BigInt("0xffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff"),ia=4096*32;function Kc(t,e){let n=t.toString(16);for(;n.length<2;)n="0"+n;return n+=e0(e).substring(4),"0x"+n}function mi(t){return t==="0x"?null:_e(t)}function Mo(t,e){try{return fr(t)}catch(n){w(!1,n.message,e,t)}}function es(t,e){return t==="0x"?0:se(t,e)}function Le(t,e){if(t==="0x")return We;const n=X(t,e);return w(n<=Ng,"value exceeds uint size",e,n),n}function Ae(t,e){const n=X(t,"value"),r=nt(n);return w(r.length<=32,"value too large",`tx.${e}`,n),r}function zo(t){return fr(t).map(e=>[e.address,e.storageKeys])}function Hg(t,e){w(Array.isArray(t),`invalid ${e}`,"value",t);for(let n=0;n<t.length;n++)w(Ee(t[n],32),"invalid ${ param } hash",`value[${n}]`,t[n]);return t}function Og(t){const e=hi(t);w(Array.isArray(e)&&(e.length===9||e.length===6),"invalid field count for legacy transaction","data",t);const n={type:0,nonce:es(e[0],"nonce"),gasPrice:Le(e[1],"gasPrice"),gasLimit:Le(e[2],"gasLimit"),to:mi(e[3]),value:Le(e[4],"value"),data:J(e[5]),chainId:We};if(e.length===6)return n;const r=Le(e[6],"v"),s=Le(e[7],"r"),i=Le(e[8],"s");if(s===We&&i===We)n.chainId=r;else{let a=(r-Ig)/Rg;a<We&&(a=We),n.chainId=a,w(a!==We||r===Fg||r===Tg,"non-canonical legacy v","v",e[6]),n.signature=Ge.from({r:rr(e[7],32),s:rr(e[8],32),v:r})}return n}function Dg(t,e){const n=[Ae(t.nonce,"nonce"),Ae(t.gasPrice||0,"gasPrice"),Ae(t.gasLimit,"gasLimit"),t.to||"0x",Ae(t.value,"value"),t.data];let r=We;if(t.chainId!=We)r=X(t.chainId,"tx.chainId"),w(!e||e.networkV==null||e.legacyChainId===r,"tx.chainId/sig.v mismatch","sig",e);else if(t.signature){const i=t.signature.legacyChainId;i!=null&&(r=i)}if(!e)return r!==We&&(n.push(nt(r)),n.push("0x"),n.push("0x")),sr(n);let s=BigInt(27+e.yParity);return r!==We?s=Ge.getChainIdV(r,e.v):BigInt(e.v)!==s&&w(!1,"tx.chainId/sig.v mismatch","sig",e),n.push(nt(s)),n.push(nt(e.r)),n.push(nt(e.s)),sr(n)}function Go(t,e){let n;try{if(n=es(e[0],"yParity"),n!==0&&n!==1)throw new Error("bad yParity")}catch{w(!1,"invalid yParity","yParity",e[0])}const r=rr(e[1],32),s=rr(e[2],32),i=Ge.from({r,s,yParity:n});t.signature=i}function Ug(t){const e=hi(ce(t).slice(1));w(Array.isArray(e)&&(e.length===9||e.length===12),"invalid field count for transaction type: 2","data",J(t));const n={type:2,chainId:Le(e[0],"chainId"),nonce:es(e[1],"nonce"),maxPriorityFeePerGas:Le(e[2],"maxPriorityFeePerGas"),maxFeePerGas:Le(e[3],"maxFeePerGas"),gasPrice:null,gasLimit:Le(e[4],"gasLimit"),to:mi(e[5]),value:Le(e[6],"value"),data:J(e[7]),accessList:Mo(e[8],"accessList")};return e.length===9||Go(n,e.slice(9)),n}function Lg(t,e){const n=[Ae(t.chainId,"chainId"),Ae(t.nonce,"nonce"),Ae(t.maxPriorityFeePerGas||0,"maxPriorityFeePerGas"),Ae(t.maxFeePerGas||0,"maxFeePerGas"),Ae(t.gasLimit,"gasLimit"),t.to||"0x",Ae(t.value,"value"),t.data,zo(t.accessList||[])];return e&&(n.push(Ae(e.yParity,"yParity")),n.push(nt(e.r)),n.push(nt(e.s))),Ne(["0x02",sr(n)])}function Mg(t){const e=hi(ce(t).slice(1));w(Array.isArray(e)&&(e.length===8||e.length===11),"invalid field count for transaction type: 1","data",J(t));const n={type:1,chainId:Le(e[0],"chainId"),nonce:es(e[1],"nonce"),gasPrice:Le(e[2],"gasPrice"),gasLimit:Le(e[3],"gasLimit"),to:mi(e[4]),value:Le(e[5],"value"),data:J(e[6]),accessList:Mo(e[7],"accessList")};return e.length===8||Go(n,e.slice(8)),n}function zg(t,e){const n=[Ae(t.chainId,"chainId"),Ae(t.nonce,"nonce"),Ae(t.gasPrice||0,"gasPrice"),Ae(t.gasLimit,"gasLimit"),t.to||"0x",Ae(t.value,"value"),t.data,zo(t.accessList||[])];return e&&(n.push(Ae(e.yParity,"recoveryParam")),n.push(nt(e.r)),n.push(nt(e.s))),Ne(["0x01",sr(n)])}function Gg(t){let e=hi(ce(t).slice(1)),n="3",r=null;if(e.length===4&&Array.isArray(e[0])){n="3 (network format)";const i=e[1],a=e[2],o=e[3];w(Array.isArray(i),"invalid network format: blobs not an array","fields[1]",i),w(Array.isArray(a),"invalid network format: commitments not an array","fields[2]",a),w(Array.isArray(o),"invalid network format: proofs not an array","fields[3]",o),w(i.length===a.length,"invalid network format: blobs/commitments length mismatch","fields",e),w(i.length===o.length,"invalid network format: blobs/proofs length mismatch","fields",e),r=[];for(let c=0;c<e[1].length;c++)r.push({data:i[c],commitment:a[c],proof:o[c]});e=e[0]}w(Array.isArray(e)&&(e.length===11||e.length===14),`invalid field count for transaction type: ${n}`,"data",J(t));const s={type:3,chainId:Le(e[0],"chainId"),nonce:es(e[1],"nonce"),maxPriorityFeePerGas:Le(e[2],"maxPriorityFeePerGas"),maxFeePerGas:Le(e[3],"maxFeePerGas"),gasPrice:null,gasLimit:Le(e[4],"gasLimit"),to:mi(e[5]),value:Le(e[6],"value"),data:J(e[7]),accessList:Mo(e[8],"accessList"),maxFeePerBlobGas:Le(e[9],"maxFeePerBlobGas"),blobVersionedHashes:e[10]};r&&(s.blobs=r),w(s.to!=null,`invalid address for transaction type: ${n}`,"data",t),w(Array.isArray(s.blobVersionedHashes),"invalid blobVersionedHashes: must be an array","data",t);for(let i=0;i<s.blobVersionedHashes.length;i++)w(Ee(s.blobVersionedHashes[i],32),`invalid blobVersionedHash at index ${i}: must be length 32`,"data",t);return e.length===11||Go(s,e.slice(11)),s}function Vg(t,e,n){const r=[Ae(t.chainId,"chainId"),Ae(t.nonce,"nonce"),Ae(t.maxPriorityFeePerGas||0,"maxPriorityFeePerGas"),Ae(t.maxFeePerGas||0,"maxFeePerGas"),Ae(t.gasLimit,"gasLimit"),t.to||O0,Ae(t.value,"value"),t.data,zo(t.accessList||[]),Ae(t.maxFeePerBlobGas||0,"maxFeePerBlobGas"),Hg(t.blobVersionedHashes||[],"blobVersionedHashes")];return e&&(r.push(Ae(e.yParity,"yParity")),r.push(nt(e.r)),r.push(nt(e.s)),n)?Ne(["0x03",sr([r,n.map(s=>s.data),n.map(s=>s.commitment),n.map(s=>s.proof)])]):Ne(["0x03",sr(r)])}class Nt{#e;#t;#n;#r;#s;#a;#i;#o;#u;#l;#b;#p;#c;#f;#d;#h;get type(){return this.#e}set type(e){switch(e){case null:this.#e=null;break;case 0:case"legacy":this.#e=0;break;case 1:case"berlin":case"eip-2930":this.#e=1;break;case 2:case"london":case"eip-1559":this.#e=2;break;case 3:case"cancun":case"eip-4844":this.#e=3;break;default:w(!1,"unsupported transaction type","type",e)}}get typeName(){switch(this.type){case 0:return"legacy";case 1:return"eip-2930";case 2:return"eip-1559";case 3:return"eip-4844"}return null}get to(){const e=this.#t;return e==null&&this.type===3?O0:e}set to(e){this.#t=e==null?null:_e(e)}get nonce(){return this.#r}set nonce(e){this.#r=se(e,"value")}get gasLimit(){return this.#s}set gasLimit(e){this.#s=X(e)}get gasPrice(){const e=this.#a;return e==null&&(this.type===0||this.type===1)?We:e}set gasPrice(e){this.#a=e==null?null:X(e,"gasPrice")}get maxPriorityFeePerGas(){const e=this.#i;return e??(this.type===2||this.type===3?We:null)}set maxPriorityFeePerGas(e){this.#i=e==null?null:X(e,"maxPriorityFeePerGas")}get maxFeePerGas(){const e=this.#o;return e??(this.type===2||this.type===3?We:null)}set maxFeePerGas(e){this.#o=e==null?null:X(e,"maxFeePerGas")}get data(){return this.#n}set data(e){this.#n=J(e)}get value(){return this.#u}set value(e){this.#u=X(e,"value")}get chainId(){return this.#l}set chainId(e){this.#l=X(e)}get signature(){return this.#b||null}set signature(e){this.#b=e==null?null:Ge.from(e)}get accessList(){const e=this.#p||null;return e??(this.type===1||this.type===2||this.type===3?[]:null)}set accessList(e){this.#p=e==null?null:fr(e)}get maxFeePerBlobGas(){const e=this.#c;return e==null&&this.type===3?We:e}set maxFeePerBlobGas(e){this.#c=e==null?null:X(e,"maxFeePerBlobGas")}get blobVersionedHashes(){let e=this.#f;return e==null&&this.type===3?[]:e}set blobVersionedHashes(e){if(e!=null){w(Array.isArray(e),"blobVersionedHashes must be an Array","value",e),e=e.slice();for(let n=0;n<e.length;n++)w(Ee(e[n],32),"invalid blobVersionedHash",`value[${n}]`,e[n])}this.#f=e}get blobs(){return this.#h==null?null:this.#h.map(e=>Object.assign({},e))}set blobs(e){if(e==null){this.#h=null;return}const n=[],r=[];for(let s=0;s<e.length;s++){const i=e[s];if(Co(i)){O(this.#d,"adding a raw blob requires a KZG library","UNSUPPORTED_OPERATION",{operation:"set blobs()"});let a=ce(i);if(w(a.length<=ia,"blob is too large",`blobs[${s}]`,i),a.length!==ia){const l=new Uint8Array(ia);l.set(a),a=l}const o=this.#d.blobToKzgCommitment(a),c=J(this.#d.computeBlobKzgProof(a,o));n.push({data:J(a),commitment:J(o),proof:c}),r.push(Kc(1,o))}else{const a=J(i.commitment);n.push({data:J(i.data),commitment:a,proof:J(i.proof)}),r.push(Kc(1,a))}}this.#h=n,this.#f=r}get kzg(){return this.#d}set kzg(e){this.#d=e}constructor(){this.#e=null,this.#t=null,this.#r=0,this.#s=We,this.#a=null,this.#i=null,this.#o=null,this.#n="0x",this.#u=We,this.#l=We,this.#b=null,this.#p=null,this.#c=null,this.#f=null,this.#h=null,this.#d=null}get hash(){return this.signature==null?null:ze(this.#_(!0,!1))}get unsignedHash(){return ze(this.unsignedSerialized)}get from(){return this.signature==null?null:Bg(this.unsignedHash,this.signature)}get fromPublicKey(){return this.signature==null?null:tn.recoverPublicKey(this.unsignedHash,this.signature)}isSigned(){return this.signature!=null}#_(e,n){O(!e||this.signature!=null,"cannot serialize unsigned transaction; maybe you meant .unsignedSerialized","UNSUPPORTED_OPERATION",{operation:".serialized"});const r=e?this.signature:null;switch(this.inferType()){case 0:return Dg(this,r);case 1:return zg(this,r);case 2:return Lg(this,r);case 3:return Vg(this,r,n?this.blobs:null)}O(!1,"unsupported transaction type","UNSUPPORTED_OPERATION",{operation:".serialized"})}get serialized(){return this.#_(!0,!0)}get unsignedSerialized(){return this.#_(!1,!1)}inferType(){const e=this.inferTypes();return e.indexOf(2)>=0?2:e.pop()}inferTypes(){const e=this.gasPrice!=null,n=this.maxFeePerGas!=null||this.maxPriorityFeePerGas!=null,r=this.accessList!=null,s=this.#c!=null||this.#f;this.maxFeePerGas!=null&&this.maxPriorityFeePerGas!=null&&O(this.maxFeePerGas>=this.maxPriorityFeePerGas,"priorityFee cannot be more than maxFee","BAD_DATA",{value:this}),O(!n||this.type!==0&&this.type!==1,"transaction type cannot have maxFeePerGas or maxPriorityFeePerGas","BAD_DATA",{value:this}),O(this.type!==0||!r,"legacy transaction cannot have accessList","BAD_DATA",{value:this});const i=[];return this.type!=null?i.push(this.type):n?i.push(2):e?(i.push(1),r||i.push(0)):r?(i.push(1),i.push(2)):(s&&this.to||(i.push(0),i.push(1),i.push(2)),i.push(3)),i.sort(),i}isLegacy(){return this.type===0}isBerlin(){return this.type===1}isLondon(){return this.type===2}isCancun(){return this.type===3}clone(){return Nt.from(this)}toJSON(){const e=n=>n==null?null:n.toString();return{type:this.type,to:this.to,data:this.data,nonce:this.nonce,gasLimit:e(this.gasLimit),gasPrice:e(this.gasPrice),maxPriorityFeePerGas:e(this.maxPriorityFeePerGas),maxFeePerGas:e(this.maxFeePerGas),value:e(this.value),chainId:e(this.chainId),sig:this.signature?this.signature.toJSON():null,accessList:this.accessList}}static from(e){if(e==null)return new Nt;if(typeof e=="string"){const r=ce(e);if(r[0]>=127)return Nt.from(Og(r));switch(r[0]){case 1:return Nt.from(Mg(r));case 2:return Nt.from(Ug(r));case 3:return Nt.from(Gg(r))}O(!1,"unsupported transaction type","UNSUPPORTED_OPERATION",{operation:"from"})}const n=new Nt;return e.type!=null&&(n.type=e.type),e.to!=null&&(n.to=e.to),e.nonce!=null&&(n.nonce=e.nonce),e.gasLimit!=null&&(n.gasLimit=e.gasLimit),e.gasPrice!=null&&(n.gasPrice=e.gasPrice),e.maxPriorityFeePerGas!=null&&(n.maxPriorityFeePerGas=e.maxPriorityFeePerGas),e.maxFeePerGas!=null&&(n.maxFeePerGas=e.maxFeePerGas),e.maxFeePerBlobGas!=null&&(n.maxFeePerBlobGas=e.maxFeePerBlobGas),e.data!=null&&(n.data=e.data),e.value!=null&&(n.value=e.value),e.chainId!=null&&(n.chainId=e.chainId),e.signature!=null&&(n.signature=Ge.from(e.signature)),e.accessList!=null&&(n.accessList=e.accessList),e.blobVersionedHashes!=null&&(n.blobVersionedHashes=e.blobVersionedHashes),e.kzg!=null&&(n.kzg=e.kzg),e.blobs!=null&&(n.blobs=e.blobs),e.hash!=null&&(w(n.isSigned(),"unsigned transaction cannot define '.hash'","tx",e),w(n.hash===e.hash,"hash mismatch","tx",e)),e.from!=null&&(w(n.isSigned(),"unsigned transaction cannot define '.from'","tx",e),w(n.from.toLowerCase()===(e.from||"").toLowerCase(),"from mismatch","tx",e)),n}}const id=new Uint8Array(32);id.fill(0);const qg=BigInt(-1),ad=BigInt(0),od=BigInt(1),Kg=BigInt("0xffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff");function Wg(t){const e=ce(t),n=e.length%32;return n?Ne([e,id.slice(n)]):J(e)}const Qg=cn(od,32),jg=cn(ad,32),Wc={name:"string",version:"string",chainId:"uint256",verifyingContract:"address",salt:"bytes32"},aa=["name","version","chainId","verifyingContract","salt"];function Qc(t){return function(e){return w(typeof e=="string",`invalid domain value for ${JSON.stringify(t)}`,`domain.${t}`,e),e}}const Zg={name:Qc("name"),version:Qc("version"),chainId:function(t){const e=X(t,"domain.chainId");return w(e>=0,"invalid chain ID","domain.chainId",t),Number.isSafeInteger(e)?Number(e):Pr(e)},verifyingContract:function(t){try{return _e(t).toLowerCase()}catch{}w(!1,'invalid domain value "verifyingContract"',"domain.verifyingContract",t)},salt:function(t){const e=ce(t,"domain.salt");return w(e.length===32,'invalid domain value "salt"',"domain.salt",t),J(e)}};function oa(t){{const e=t.match(/^(u?)int(\d+)$/);if(e){const n=e[1]==="",r=parseInt(e[2]);w(r%8===0&&r!==0&&r<=256&&e[2]===String(r),"invalid numeric width","type",t);const s=Vn(Kg,n?r-1:r),i=n?(s+od)*qg:ad;return function(a){const o=X(a,"value");return w(o>=i&&o<=s,`value out-of-bounds for ${t}`,"value",o),cn(n?Qf(o,256):o,32)}}}{const e=t.match(/^bytes(\d+)$/);if(e){const n=parseInt(e[1]);return w(n!==0&&n<=32&&e[1]===String(n),"invalid bytes width","type",t),function(r){const s=ce(r);return w(s.length===n,`invalid length for ${t}`,"value",r),Wg(r)}}}switch(t){case"address":return function(e){return rr(_e(e),32)};case"bool":return function(e){return e?Qg:jg};case"bytes":return function(e){return ze(e)};case"string":return function(e){return ir(e)}}return null}function jc(t,e){return`${t}(${e.map(({name:n,type:r})=>r+" "+n).join(",")})`}function Es(t){const e=t.match(/^([^\x5b]*)((\x5b\d*\x5d)*)(\x5b(\d*)\x5d)$/);return e?{base:e[1],index:e[2]+e[4],array:{base:e[1],prefix:e[1]+e[2],count:e[5]?parseInt(e[5]):-1}}:{base:t}}class ht{primaryType;#e;get types(){return JSON.parse(this.#e)}#t;#n;constructor(e){this.#t=new Map,this.#n=new Map;const n=new Map,r=new Map,s=new Map,i={};Object.keys(e).forEach(c=>{i[c]=e[c].map(({name:l,type:f})=>{let{base:h,index:p}=Es(f);return h==="int"&&!e.int&&(h="int256"),h==="uint"&&!e.uint&&(h="uint256"),{name:l,type:h+(p||"")}}),n.set(c,new Set),r.set(c,[]),s.set(c,new Set)}),this.#e=JSON.stringify(i);for(const c in i){const l=new Set;for(const f of i[c]){w(!l.has(f.name),`duplicate variable name ${JSON.stringify(f.name)} in ${JSON.stringify(c)}`,"types",e),l.add(f.name);const h=Es(f.type).base;w(h!==c,`circular type reference to ${JSON.stringify(h)}`,"types",e),!oa(h)&&(w(r.has(h),`unknown type ${JSON.stringify(h)}`,"types",e),r.get(h).push(c),n.get(c).add(h))}}const a=Array.from(r.keys()).filter(c=>r.get(c).length===0);w(a.length!==0,"missing primary type","types",e),w(a.length===1,`ambiguous primary types or unused types: ${a.map(c=>JSON.stringify(c)).join(", ")}`,"types",e),ee(this,{primaryType:a[0]});function o(c,l){w(!l.has(c),`circular type reference to ${JSON.stringify(c)}`,"types",e),l.add(c);for(const f of n.get(c))if(r.has(f)){o(f,l);for(const h of l)s.get(h).add(f)}l.delete(c)}o(this.primaryType,new Set);for(const[c,l]of s){const f=Array.from(l);f.sort(),this.#t.set(c,jc(c,i[c])+f.map(h=>jc(h,i[h])).join(""))}}getEncoder(e){let n=this.#n.get(e);return n||(n=this.#r(e),this.#n.set(e,n)),n}#r(e){{const s=oa(e);if(s)return s}const n=Es(e).array;if(n){const s=n.prefix,i=this.getEncoder(s);return a=>{w(n.count===-1||n.count===a.length,`array length mismatch; expected length ${n.count}`,"value",a);let o=a.map(i);return this.#t.has(s)&&(o=o.map(ze)),ze(Ne(o))}}const r=this.types[e];if(r){const s=ir(this.#t.get(e));return i=>{const a=r.map(({name:o,type:c})=>{const l=this.getEncoder(c)(i[o]);return this.#t.has(c)?ze(l):l});return a.unshift(s),Ne(a)}}w(!1,`unknown type: ${e}`,"type",e)}encodeType(e){const n=this.#t.get(e);return w(n,`unknown type: ${JSON.stringify(e)}`,"name",e),n}encodeData(e,n){return this.getEncoder(e)(n)}hashStruct(e,n){return ze(this.encodeData(e,n))}encode(e){return this.encodeData(this.primaryType,e)}hash(e){return this.hashStruct(this.primaryType,e)}_visit(e,n,r){if(oa(e))return r(e,n);const s=Es(e).array;if(s)return w(s.count===-1||s.count===n.length,`array length mismatch; expected length ${s.count}`,"value",n),n.map(a=>this._visit(s.prefix,a,r));const i=this.types[e];if(i)return i.reduce((a,{name:o,type:c})=>(a[o]=this._visit(c,n[o],r),a),{});w(!1,`unknown type: ${e}`,"type",e)}visit(e,n){return this._visit(this.primaryType,e,n)}static from(e){return new ht(e)}static getPrimaryType(e){return ht.from(e).primaryType}static hashStruct(e,n,r){return ht.from(n).hashStruct(e,r)}static hashDomain(e){const n=[];for(const r in e){if(e[r]==null)continue;const s=Wc[r];w(s,`invalid typed-data domain key: ${JSON.stringify(r)}`,"domain",e),n.push({name:r,type:s})}return n.sort((r,s)=>aa.indexOf(r.name)-aa.indexOf(s.name)),ht.hashStruct("EIP712Domain",{EIP712Domain:n},e)}static encode(e,n,r){return Ne(["0x1901",ht.hashDomain(e),ht.from(n).hash(r)])}static hash(e,n,r){return ze(ht.encode(e,n,r))}static async resolveNames(e,n,r,s){e=Object.assign({},e);for(const o in e)e[o]==null&&delete e[o];const i={};e.verifyingContract&&!Ee(e.verifyingContract,20)&&(i[e.verifyingContract]="0x");const a=ht.from(n);a.visit(r,(o,c)=>(o==="address"&&!Ee(c,20)&&(i[c]="0x"),c));for(const o in i)i[o]=await s(o);return e.verifyingContract&&i[e.verifyingContract]&&(e.verifyingContract=i[e.verifyingContract]),r=a.visit(r,(o,c)=>o==="address"&&i[c]?i[c]:c),{domain:e,value:r}}static getPayload(e,n,r){ht.hashDomain(e);const s={},i=[];aa.forEach(c=>{const l=e[c];l!=null&&(s[c]=Zg[c](l),i.push({name:c,type:Wc[c]}))});const a=ht.from(n);n=a.types;const o=Object.assign({},n);return w(o.EIP712Domain==null,"types must not contain EIP712Domain type","types.EIP712Domain",n),o.EIP712Domain=i,a.encode(r),{types:o,domain:s,primaryType:a.primaryType,message:a.visit(r,(c,l)=>{if(c.match(/^bytes(\d*)/))return J(ce(l));if(c.match(/^u?int/))return X(l).toString();switch(c){case"address":return l.toLowerCase();case"bool":return!!l;case"string":return w(typeof l=="string","invalid string","value",l),l}w(!1,"unsupported type","type",c)})}}}function it(t){const e=new Set;return t.forEach(n=>e.add(n)),Object.freeze(e)}const Jg="external public payable override",$g=it(Jg.split(" ")),cd="constant external internal payable private public pure view override",Yg=it(cd.split(" ")),ld="constructor error event fallback function receive struct",fd=it(ld.split(" ")),ud="calldata memory storage payable indexed",Xg=it(ud.split(" ")),ey="tuple returns",ty=[ld,ud,ey,cd].join(" "),ny=it(ty.split(" ")),ry={"(":"OPEN_PAREN",")":"CLOSE_PAREN","[":"OPEN_BRACKET","]":"CLOSE_BRACKET",",":"COMMA","@":"AT"},sy=new RegExp("^(\\s*)"),iy=new RegExp("^([0-9]+)"),ay=new RegExp("^([a-zA-Z$_][a-zA-Z0-9$_]*)"),dd=new RegExp("^([a-zA-Z$_][a-zA-Z0-9$_]*)$"),hd=new RegExp("^(address|bool|bytes([0-9]*)|string|u?int([0-9]*))$");class At{#e;#t;get offset(){return this.#e}get length(){return this.#t.length-this.#e}constructor(e){this.#e=0,this.#t=e.slice()}clone(){return new At(this.#t)}reset(){this.#e=0}#n(e=0,n=0){return new At(this.#t.slice(e,n).map(r=>Object.freeze(Object.assign({},r,{match:r.match-e,linkBack:r.linkBack-e,linkNext:r.linkNext-e}))))}popKeyword(e){const n=this.peek();if(n.type!=="KEYWORD"||!e.has(n.text))throw new Error(`expected keyword ${n.text}`);return this.pop().text}popType(e){if(this.peek().type!==e){const n=this.peek();throw new Error(`expected ${e}; got ${n.type} ${JSON.stringify(n.text)}`)}return this.pop().text}popParen(){const e=this.peek();if(e.type!=="OPEN_PAREN")throw new Error("bad start");const n=this.#n(this.#e+1,e.match+1);return this.#e=e.match+1,n}popParams(){const e=this.peek();if(e.type!=="OPEN_PAREN")throw new Error("bad start");const n=[];for(;this.#e<e.match-1;){const r=this.peek().linkNext;n.push(this.#n(this.#e+1,r)),this.#e=r}return this.#e=e.match+1,n}peek(){if(this.#e>=this.#t.length)throw new Error("out-of-bounds");return this.#t[this.#e]}peekKeyword(e){const n=this.peekType("KEYWORD");return n!=null&&e.has(n)?n:null}peekType(e){if(this.length===0)return null;const n=this.peek();return n.type===e?n.text:null}pop(){const e=this.peek();return this.#e++,e}toString(){const e=[];for(let n=this.#e;n<this.#t.length;n++){const r=this.#t[n];e.push(`${r.type}:${r.text}`)}return`<TokenString ${e.join(" ")}>`}}function Rn(t){const e=[],n=a=>{const o=i<t.length?JSON.stringify(t[i]):"$EOI";throw new Error(`invalid token ${o} at ${i}: ${a}`)};let r=[],s=[],i=0;for(;i<t.length;){let a=t.substring(i),o=a.match(sy);o&&(i+=o[1].length,a=t.substring(i));const c={depth:r.length,linkBack:-1,linkNext:-1,match:-1,type:"",text:"",offset:i,value:-1};e.push(c);let l=ry[a[0]]||"";if(l){if(c.type=l,c.text=a[0],i++,l==="OPEN_PAREN")r.push(e.length-1),s.push(e.length-1);else if(l=="CLOSE_PAREN")r.length===0&&n("no matching open bracket"),c.match=r.pop(),e[c.match].match=e.length-1,c.depth--,c.linkBack=s.pop(),e[c.linkBack].linkNext=e.length-1;else if(l==="COMMA")c.linkBack=s.pop(),e[c.linkBack].linkNext=e.length-1,s.push(e.length-1);else if(l==="OPEN_BRACKET")c.type="BRACKET";else if(l==="CLOSE_BRACKET"){let f=e.pop().text;if(e.length>0&&e[e.length-1].type==="NUMBER"){const h=e.pop().text;f=h+f,e[e.length-1].value=se(h)}if(e.length===0||e[e.length-1].type!=="BRACKET")throw new Error("missing opening bracket");e[e.length-1].text+=f}continue}if(o=a.match(ay),o){if(c.text=o[1],i+=c.text.length,ny.has(c.text)){c.type="KEYWORD";continue}if(c.text.match(hd)){c.type="TYPE";continue}c.type="ID";continue}if(o=a.match(iy),o){c.text=o[1],c.type="NUMBER",i+=c.text.length;continue}throw new Error(`unexpected token ${JSON.stringify(a[0])} at position ${i}`)}return new At(e.map(a=>Object.freeze(a)))}function Zc(t,e){let n=[];for(const r in e.keys())t.has(r)&&n.push(r);if(n.length>1)throw new Error(`conflicting types: ${n.join(", ")}`)}function gi(t,e){if(e.peekKeyword(fd)){const n=e.pop().text;if(n!==t)throw new Error(`expected ${t}, got ${n}`)}return e.popType("ID")}function fn(t,e){const n=new Set;for(;;){const r=t.peekType("KEYWORD");if(r==null||e&&!e.has(r))break;if(t.pop(),n.has(r))throw new Error(`duplicate keywords: ${JSON.stringify(r)}`);n.add(r)}return Object.freeze(n)}function bd(t){let e=fn(t,Yg);return Zc(e,it("constant payable nonpayable".split(" "))),Zc(e,it("pure view payable nonpayable".split(" "))),e.has("view")?"view":e.has("pure")?"pure":e.has("payable")?"payable":e.has("nonpayable")?"nonpayable":e.has("constant")?"view":"nonpayable"}function on(t,e){return t.popParams().map(n=>xe.from(n,e))}function pd(t){if(t.peekType("AT")){if(t.pop(),t.peekType("NUMBER"))return X(t.pop().text);throw new Error("invalid gas")}return null}function ar(t){if(t.length)throw new Error(`unexpected tokens at offset ${t.offset}: ${t.toString()}`)}const oy=new RegExp(/^(.*)\[([0-9]*)\]$/);function Jc(t){const e=t.match(hd);if(w(e,"invalid type","type",t),t==="uint")return"uint256";if(t==="int")return"int256";if(e[2]){const n=parseInt(e[2]);w(n!==0&&n<=32,"invalid bytes length","type",t)}else if(e[3]){const n=parseInt(e[3]);w(n!==0&&n<=256&&n%8===0,"invalid numeric width","type",t)}return t}const Pe={},ut=Symbol.for("_ethers_internal"),$c="_ParamTypeInternal",Yc="_ErrorInternal",Xc="_EventInternal",el="_ConstructorInternal",tl="_FallbackInternal",nl="_FunctionInternal",rl="_StructInternal";class xe{name;type;baseType;indexed;components;arrayLength;arrayChildren;constructor(e,n,r,s,i,a,o,c){if($0(e,Pe,"ParamType"),Object.defineProperty(this,ut,{value:$c}),a&&(a=Object.freeze(a.slice())),s==="array"){if(o==null||c==null)throw new Error("")}else if(o!=null||c!=null)throw new Error("");if(s==="tuple"){if(a==null)throw new Error("")}else if(a!=null)throw new Error("");ee(this,{name:n,type:r,baseType:s,indexed:i,components:a,arrayLength:o,arrayChildren:c})}format(e){if(e==null&&(e="sighash"),e==="json"){const r=this.name||"";if(this.isArray()){const i=JSON.parse(this.arrayChildren.format("json"));return i.name=r,i.type+=`[${this.arrayLength<0?"":String(this.arrayLength)}]`,JSON.stringify(i)}const s={type:this.baseType==="tuple"?"tuple":this.type,name:r};return typeof this.indexed=="boolean"&&(s.indexed=this.indexed),this.isTuple()&&(s.components=this.components.map(i=>JSON.parse(i.format(e)))),JSON.stringify(s)}let n="";return this.isArray()?(n+=this.arrayChildren.format(e),n+=`[${this.arrayLength<0?"":String(this.arrayLength)}]`):this.isTuple()?n+="("+this.components.map(r=>r.format(e)).join(e==="full"?", ":",")+")":n+=this.type,e!=="sighash"&&(this.indexed===!0&&(n+=" indexed"),e==="full"&&this.name&&(n+=" "+this.name)),n}isArray(){return this.baseType==="array"}isTuple(){return this.baseType==="tuple"}isIndexable(){return this.indexed!=null}walk(e,n){if(this.isArray()){if(!Array.isArray(e))throw new Error("invalid array value");if(this.arrayLength!==-1&&e.length!==this.arrayLength)throw new Error("array is wrong length");const r=this;return e.map(s=>r.arrayChildren.walk(s,n))}if(this.isTuple()){if(!Array.isArray(e))throw new Error("invalid tuple value");if(e.length!==this.components.length)throw new Error("array is wrong length");const r=this;return e.map((s,i)=>r.components[i].walk(s,n))}return n(this.type,e)}#e(e,n,r,s){if(this.isArray()){if(!Array.isArray(n))throw new Error("invalid array value");if(this.arrayLength!==-1&&n.length!==this.arrayLength)throw new Error("array is wrong length");const a=this.arrayChildren,o=n.slice();o.forEach((c,l)=>{a.#e(e,c,r,f=>{o[l]=f})}),s(o);return}if(this.isTuple()){const a=this.components;let o;if(Array.isArray(n))o=n.slice();else{if(n==null||typeof n!="object")throw new Error("invalid tuple value");o=a.map(c=>{if(!c.name)throw new Error("cannot use object value with unnamed components");if(!(c.name in n))throw new Error(`missing value for component ${c.name}`);return n[c.name]})}if(o.length!==this.components.length)throw new Error("array is wrong length");o.forEach((c,l)=>{a[l].#e(e,c,r,f=>{o[l]=f})}),s(o);return}const i=r(this.type,n);i.then?e.push(async function(){s(await i)}()):s(i)}async walkAsync(e,n){const r=[],s=[e];return this.#e(r,e,n,i=>{s[0]=i}),r.length&&await Promise.all(r),s[0]}static from(e,n){if(xe.isParamType(e))return e;if(typeof e=="string")try{return xe.from(Rn(e),n)}catch{w(!1,"invalid param type","obj",e)}else if(e instanceof At){let o="",c="",l=null;fn(e,it(["tuple"])).has("tuple")||e.peekType("OPEN_PAREN")?(c="tuple",l=e.popParams().map(g=>xe.from(g)),o=`tuple(${l.map(g=>g.format()).join(",")})`):(o=Jc(e.popType("TYPE")),c=o);let f=null,h=null;for(;e.length&&e.peekType("BRACKET");){const g=e.pop();f=new xe(Pe,"",o,c,null,l,h,f),h=g.value,o+=g.text,c="array",l=null}let p=null;if(fn(e,Xg).has("indexed")){if(!n)throw new Error("");p=!0}const y=e.peekType("ID")?e.pop().text:"";if(e.length)throw new Error("leftover tokens");return new xe(Pe,y,o,c,p,l,h,f)}const r=e.name;w(!r||typeof r=="string"&&r.match(dd),"invalid name","obj.name",r);let s=e.indexed;s!=null&&(w(n,"parameter cannot be indexed","obj.indexed",e.indexed),s=!!s);let i=e.type,a=i.match(oy);if(a){const o=parseInt(a[2]||"-1"),c=xe.from({type:a[1],components:e.components});return new xe(Pe,r||"",i,"array",s,null,o,c)}if(i==="tuple"||i.startsWith("tuple(")||i.startsWith("(")){const o=e.components!=null?e.components.map(l=>xe.from(l)):null;return new xe(Pe,r||"",i,"tuple",s,o,null,null)}return i=Jc(e.type),new xe(Pe,r||"",i,i,s,null,null,null)}static isParamType(e){return e&&e[ut]===$c}}class or{type;inputs;constructor(e,n,r){$0(e,Pe,"Fragment"),r=Object.freeze(r.slice()),ee(this,{type:n,inputs:r})}static from(e){if(typeof e=="string"){try{or.from(JSON.parse(e))}catch{}return or.from(Rn(e))}if(e instanceof At)switch(e.peekKeyword(fd)){case"constructor":return rn.from(e);case"error":return ct.from(e);case"event":return Lt.from(e);case"fallback":case"receive":return Xt.from(e);case"function":return Mt.from(e);case"struct":return Zn.from(e)}else if(typeof e=="object"){switch(e.type){case"constructor":return rn.from(e);case"error":return ct.from(e);case"event":return Lt.from(e);case"fallback":case"receive":return Xt.from(e);case"function":return Mt.from(e);case"struct":return Zn.from(e)}O(!1,`unsupported type: ${e.type}`,"UNSUPPORTED_OPERATION",{operation:"Fragment.from"})}w(!1,"unsupported frgament object","obj",e)}static isConstructor(e){return rn.isFragment(e)}static isError(e){return ct.isFragment(e)}static isEvent(e){return Lt.isFragment(e)}static isFunction(e){return Mt.isFragment(e)}static isStruct(e){return Zn.isFragment(e)}}class yi extends or{name;constructor(e,n,r,s){super(e,n,s),w(typeof r=="string"&&r.match(dd),"invalid identifier","name",r),s=Object.freeze(s.slice()),ee(this,{name:r})}}function z0(t,e){return"("+e.map(n=>n.format(t)).join(t==="full"?", ":",")+")"}class ct extends yi{constructor(e,n,r){super(e,"error",n,r),Object.defineProperty(this,ut,{value:Yc})}get selector(){return ir(this.format("sighash")).substring(0,10)}format(e){if(e==null&&(e="sighash"),e==="json")return JSON.stringify({type:"error",name:this.name,inputs:this.inputs.map(r=>JSON.parse(r.format(e)))});const n=[];return e!=="sighash"&&n.push("error"),n.push(this.name+z0(e,this.inputs)),n.join(" ")}static from(e){if(ct.isFragment(e))return e;if(typeof e=="string")return ct.from(Rn(e));if(e instanceof At){const n=gi("error",e),r=on(e);return ar(e),new ct(Pe,n,r)}return new ct(Pe,e.name,e.inputs?e.inputs.map(xe.from):[])}static isFragment(e){return e&&e[ut]===Yc}}class Lt extends yi{anonymous;constructor(e,n,r,s){super(e,"event",n,r),Object.defineProperty(this,ut,{value:Xc}),ee(this,{anonymous:s})}get topicHash(){return ir(this.format("sighash"))}format(e){if(e==null&&(e="sighash"),e==="json")return JSON.stringify({type:"event",anonymous:this.anonymous,name:this.name,inputs:this.inputs.map(r=>JSON.parse(r.format(e)))});const n=[];return e!=="sighash"&&n.push("event"),n.push(this.name+z0(e,this.inputs)),e!=="sighash"&&this.anonymous&&n.push("anonymous"),n.join(" ")}static getTopicHash(e,n){return n=(n||[]).map(s=>xe.from(s)),new Lt(Pe,e,n,!1).topicHash}static from(e){if(Lt.isFragment(e))return e;if(typeof e=="string")try{return Lt.from(Rn(e))}catch{w(!1,"invalid event fragment","obj",e)}else if(e instanceof At){const n=gi("event",e),r=on(e,!0),s=!!fn(e,it(["anonymous"])).has("anonymous");return ar(e),new Lt(Pe,n,r,s)}return new Lt(Pe,e.name,e.inputs?e.inputs.map(n=>xe.from(n,!0)):[],!!e.anonymous)}static isFragment(e){return e&&e[ut]===Xc}}class rn extends or{payable;gas;constructor(e,n,r,s,i){super(e,n,r),Object.defineProperty(this,ut,{value:el}),ee(this,{payable:s,gas:i})}format(e){if(O(e!=null&&e!=="sighash","cannot format a constructor for sighash","UNSUPPORTED_OPERATION",{operation:"format(sighash)"}),e==="json")return JSON.stringify({type:"constructor",stateMutability:this.payable?"payable":"undefined",payable:this.payable,gas:this.gas!=null?this.gas:void 0,inputs:this.inputs.map(r=>JSON.parse(r.format(e)))});const n=[`constructor${z0(e,this.inputs)}`];return this.payable&&n.push("payable"),this.gas!=null&&n.push(`@${this.gas.toString()}`),n.join(" ")}static from(e){if(rn.isFragment(e))return e;if(typeof e=="string")try{return rn.from(Rn(e))}catch{w(!1,"invalid constuctor fragment","obj",e)}else if(e instanceof At){fn(e,it(["constructor"]));const n=on(e),r=!!fn(e,$g).has("payable"),s=pd(e);return ar(e),new rn(Pe,"constructor",n,r,s)}return new rn(Pe,"constructor",e.inputs?e.inputs.map(xe.from):[],!!e.payable,e.gas!=null?e.gas:null)}static isFragment(e){return e&&e[ut]===el}}class Xt extends or{payable;constructor(e,n,r){super(e,"fallback",n),Object.defineProperty(this,ut,{value:tl}),ee(this,{payable:r})}format(e){const n=this.inputs.length===0?"receive":"fallback";if(e==="json"){const r=this.payable?"payable":"nonpayable";return JSON.stringify({type:n,stateMutability:r})}return`${n}()${this.payable?" payable":""}`}static from(e){if(Xt.isFragment(e))return e;if(typeof e=="string")try{return Xt.from(Rn(e))}catch{w(!1,"invalid fallback fragment","obj",e)}else if(e instanceof At){const n=e.toString(),r=e.peekKeyword(it(["fallback","receive"]));if(w(r,"type must be fallback or receive","obj",n),e.popKeyword(it(["fallback","receive"]))==="receive"){const o=on(e);return w(o.length===0,"receive cannot have arguments","obj.inputs",o),fn(e,it(["payable"])),ar(e),new Xt(Pe,[],!0)}let i=on(e);i.length?w(i.length===1&&i[0].type==="bytes","invalid fallback inputs","obj.inputs",i.map(o=>o.format("minimal")).join(", ")):i=[xe.from("bytes")];const a=bd(e);if(w(a==="nonpayable"||a==="payable","fallback cannot be constants","obj.stateMutability",a),fn(e,it(["returns"])).has("returns")){const o=on(e);w(o.length===1&&o[0].type==="bytes","invalid fallback outputs","obj.outputs",o.map(c=>c.format("minimal")).join(", "))}return ar(e),new Xt(Pe,i,a==="payable")}if(e.type==="receive")return new Xt(Pe,[],!0);if(e.type==="fallback"){const n=[xe.from("bytes")],r=e.stateMutability==="payable";return new Xt(Pe,n,r)}w(!1,"invalid fallback description","obj",e)}static isFragment(e){return e&&e[ut]===tl}}class Mt extends yi{constant;outputs;stateMutability;payable;gas;constructor(e,n,r,s,i,a){super(e,"function",n,s),Object.defineProperty(this,ut,{value:nl}),i=Object.freeze(i.slice()),ee(this,{constant:r==="view"||r==="pure",gas:a,outputs:i,payable:r==="payable",stateMutability:r})}get selector(){return ir(this.format("sighash")).substring(0,10)}format(e){if(e==null&&(e="sighash"),e==="json")return JSON.stringify({type:"function",name:this.name,constant:this.constant,stateMutability:this.stateMutability!=="nonpayable"?this.stateMutability:void 0,payable:this.payable,gas:this.gas!=null?this.gas:void 0,inputs:this.inputs.map(r=>JSON.parse(r.format(e))),outputs:this.outputs.map(r=>JSON.parse(r.format(e)))});const n=[];return e!=="sighash"&&n.push("function"),n.push(this.name+z0(e,this.inputs)),e!=="sighash"&&(this.stateMutability!=="nonpayable"&&n.push(this.stateMutability),this.outputs&&this.outputs.length&&(n.push("returns"),n.push(z0(e,this.outputs))),this.gas!=null&&n.push(`@${this.gas.toString()}`)),n.join(" ")}static getSelector(e,n){return n=(n||[]).map(s=>xe.from(s)),new Mt(Pe,e,"view",n,[],null).selector}static from(e){if(Mt.isFragment(e))return e;if(typeof e=="string")try{return Mt.from(Rn(e))}catch{w(!1,"invalid function fragment","obj",e)}else if(e instanceof At){const r=gi("function",e),s=on(e),i=bd(e);let a=[];fn(e,it(["returns"])).has("returns")&&(a=on(e));const o=pd(e);return ar(e),new Mt(Pe,r,i,s,a,o)}let n=e.stateMutability;return n==null&&(n="payable",typeof e.constant=="boolean"?(n="view",e.constant||(n="payable",typeof e.payable=="boolean"&&!e.payable&&(n="nonpayable"))):typeof e.payable=="boolean"&&!e.payable&&(n="nonpayable")),new Mt(Pe,e.name,n,e.inputs?e.inputs.map(xe.from):[],e.outputs?e.outputs.map(xe.from):[],e.gas!=null?e.gas:null)}static isFragment(e){return e&&e[ut]===nl}}class Zn extends yi{constructor(e,n,r){super(e,"struct",n,r),Object.defineProperty(this,ut,{value:rl})}format(){throw new Error("@TODO")}static from(e){if(typeof e=="string")try{return Zn.from(Rn(e))}catch{w(!1,"invalid struct fragment","obj",e)}else if(e instanceof At){const n=gi("struct",e),r=on(e);return ar(e),new Zn(Pe,n,r)}return new Zn(Pe,e.name,e.inputs?e.inputs.map(xe.from):[])}static isFragment(e){return e&&e[ut]===rl}}const Pt=new Map;Pt.set(0,"GENERIC_PANIC");Pt.set(1,"ASSERT_FALSE");Pt.set(17,"OVERFLOW");Pt.set(18,"DIVIDE_BY_ZERO");Pt.set(33,"ENUM_RANGE_ERROR");Pt.set(34,"BAD_STORAGE_DATA");Pt.set(49,"STACK_UNDERFLOW");Pt.set(50,"ARRAY_RANGE_ERROR");Pt.set(65,"OUT_OF_MEMORY");Pt.set(81,"UNINITIALIZED_FUNCTION_CALL");const cy=new RegExp(/^bytes([0-9]*)$/),ly=new RegExp(/^(u?int)([0-9]*)$/);let ca=null,sl=1024;function fy(t,e,n,r){let s="missing revert data",i=null;const a=null;let o=null;if(n){s="execution reverted";const l=ce(n);if(n=J(n),l.length===0)s+=" (no data present; likely require(false) occurred",i="require(false)";else if(l.length%32!==4)s+=" (could not decode reason; invalid data length)";else if(J(l.slice(0,4))==="0x08c379a0")try{i=r.decode(["string"],l.slice(4))[0],o={signature:"Error(string)",name:"Error",args:[i]},s+=`: ${JSON.stringify(i)}`}catch{s+=" (could not decode reason; invalid string data)"}else if(J(l.slice(0,4))==="0x4e487b71")try{const f=Number(r.decode(["uint256"],l.slice(4))[0]);o={signature:"Panic(uint256)",name:"Panic",args:[f]},i=`Panic due to ${Pt.get(f)||"UNKNOWN"}(${f})`,s+=`: ${i}`}catch{s+=" (could not decode panic code)"}else s+=" (unknown custom error)"}const c={to:e.to?_e(e.to):null,data:e.data||"0x"};return e.from&&(c.from=_e(e.from)),Fe(s,"CALL_EXCEPTION",{action:t,data:n,reason:i,transaction:c,invocation:a,revert:o})}class Zr{#e(e){if(e.isArray())return new Im(this.#e(e.arrayChildren),e.arrayLength,e.name);if(e.isTuple())return new xs(e.components.map(r=>this.#e(r)),e.name);switch(e.baseType){case"address":return new Fm(e.name);case"bool":return new Nm(e.name);case"string":return new Vm(e.name);case"bytes":return new Hm(e.name);case"":return new Um(e.name)}let n=e.type.match(ly);if(n){let r=parseInt(n[2]||"256");return w(r!==0&&r<=256&&r%8===0,"invalid "+n[1]+" bit length","param",e),new Gm(r/8,n[1]==="int",e.name)}if(n=e.type.match(cy),n){let r=parseInt(n[1]);return w(r!==0&&r<=32,"invalid bytes length","param",e),new Om(r,e.name)}w(!1,"invalid type","type",e.type)}getDefaultValue(e){const n=e.map(s=>this.#e(xe.from(s)));return new xs(n,"_").defaultValue()}encode(e,n){qf(n.length,e.length,"types/values length mismatch");const r=e.map(a=>this.#e(xe.from(a))),s=new xs(r,"_"),i=new La;return s.encode(i,n),i.data}decode(e,n,r){const s=e.map(a=>this.#e(xe.from(a)));return new xs(s,"_").decode(new So(n,r,sl))}static _setDefaultMaxInflation(e){w(typeof e=="number"&&Number.isInteger(e),"invalid defaultMaxInflation factor","value",e),sl=e}static defaultAbiCoder(){return ca==null&&(ca=new Zr),ca}static getBuiltinCallException(e,n,r){return fy(e,n,r,Zr.defaultAbiCoder())}}class uy{fragment;name;signature;topic;args;constructor(e,n,r){const s=e.name,i=e.format();ee(this,{fragment:e,name:s,signature:i,topic:n,args:r})}}class dy{fragment;name;args;signature;selector;value;constructor(e,n,r,s){const i=e.name,a=e.format();ee(this,{fragment:e,name:i,args:r,signature:a,selector:n,value:s})}}class hy{fragment;name;args;signature;selector;constructor(e,n,r){const s=e.name,i=e.format();ee(this,{fragment:e,name:s,args:r,signature:i,selector:n})}}class il{hash;_isIndexed;static isIndexed(e){return!!(e&&e._isIndexed)}constructor(e){ee(this,{hash:e,_isIndexed:!0})}}const al={0:"generic panic",1:"assert(false)",17:"arithmetic overflow",18:"division or modulo by zero",33:"enum overflow",34:"invalid encoded storage byte array accessed",49:"out-of-bounds array access; popping on an empty array",50:"out-of-bounds access of an array or bytesN",65:"out of memory",81:"uninitialized function"},ol={"0x08c379a0":{signature:"Error(string)",name:"Error",inputs:["string"],reason:t=>`reverted with reason string ${JSON.stringify(t)}`},"0x4e487b71":{signature:"Panic(uint256)",name:"Panic",inputs:["uint256"],reason:t=>{let e="unknown panic code";return t>=0&&t<=255&&al[t.toString()]&&(e=al[t.toString()]),`reverted with panic code 0x${t.toString(16)} (${e})`}}};class An{fragments;deploy;fallback;receive;#e;#t;#n;#r;constructor(e){let n=[];typeof e=="string"?n=JSON.parse(e):n=e,this.#n=new Map,this.#e=new Map,this.#t=new Map;const r=[];for(const a of n)try{r.push(or.from(a))}catch(o){console.log(`[Warning] Invalid Fragment ${JSON.stringify(a)}:`,o.message)}ee(this,{fragments:Object.freeze(r)});let s=null,i=!1;this.#r=this.getAbiCoder(),this.fragments.forEach((a,o)=>{let c;switch(a.type){case"constructor":if(this.deploy){console.log("duplicate definition - constructor");return}ee(this,{deploy:a});return;case"fallback":a.inputs.length===0?i=!0:(w(!s||a.payable!==s.payable,"conflicting fallback fragments",`fragments[${o}]`,a),s=a,i=s.payable);return;case"function":c=this.#n;break;case"event":c=this.#t;break;case"error":c=this.#e;break;default:return}const l=a.format();c.has(l)||c.set(l,a)}),this.deploy||ee(this,{deploy:rn.from("constructor()")}),ee(this,{fallback:s,receive:i})}format(e){const n=e?"minimal":"full";return this.fragments.map(s=>s.format(n))}formatJson(){const e=this.fragments.map(n=>n.format("json"));return JSON.stringify(e.map(n=>JSON.parse(n)))}getAbiCoder(){return Zr.defaultAbiCoder()}#s(e,n,r){if(Ee(e)){const i=e.toLowerCase();for(const a of this.#n.values())if(i===a.selector)return a;return null}if(e.indexOf("(")===-1){const i=[];for(const[a,o]of this.#n)a.split("(")[0]===e&&i.push(o);if(n){const a=n.length>0?n[n.length-1]:null;let o=n.length,c=!0;Ie.isTyped(a)&&a.type==="overrides"&&(c=!1,o--);for(let l=i.length-1;l>=0;l--){const f=i[l].inputs.length;f!==o&&(!c||f!==o-1)&&i.splice(l,1)}for(let l=i.length-1;l>=0;l--){const f=i[l].inputs;for(let h=0;h<n.length;h++)if(Ie.isTyped(n[h])){if(h>=f.length){if(n[h].type==="overrides")continue;i.splice(l,1);break}if(n[h].type!==f[h].baseType){i.splice(l,1);break}}}}if(i.length===1&&n&&n.length!==i[0].inputs.length){const a=n[n.length-1];(a==null||Array.isArray(a)||typeof a!="object")&&i.splice(0,1)}if(i.length===0)return null;if(i.length>1&&r){const a=i.map(o=>JSON.stringify(o.format())).join(", ");w(!1,`ambiguous function description (i.e. matches ${a})`,"key",e)}return i[0]}const s=this.#n.get(Mt.from(e).format());return s||null}getFunctionName(e){const n=this.#s(e,null,!1);return w(n,"no matching function","key",e),n.name}hasFunction(e){return!!this.#s(e,null,!1)}getFunction(e,n){return this.#s(e,n||null,!0)}forEachFunction(e){const n=Array.from(this.#n.keys());n.sort((r,s)=>r.localeCompare(s));for(let r=0;r<n.length;r++){const s=n[r];e(this.#n.get(s),r)}}#a(e,n,r){if(Ee(e)){const i=e.toLowerCase();for(const a of this.#t.values())if(i===a.topicHash)return a;return null}if(e.indexOf("(")===-1){const i=[];for(const[a,o]of this.#t)a.split("(")[0]===e&&i.push(o);if(n){for(let a=i.length-1;a>=0;a--)i[a].inputs.length<n.length&&i.splice(a,1);for(let a=i.length-1;a>=0;a--){const o=i[a].inputs;for(let c=0;c<n.length;c++)if(Ie.isTyped(n[c])&&n[c].type!==o[c].baseType){i.splice(a,1);break}}}if(i.length===0)return null;if(i.length>1&&r){const a=i.map(o=>JSON.stringify(o.format())).join(", ");w(!1,`ambiguous event description (i.e. matches ${a})`,"key",e)}return i[0]}const s=this.#t.get(Lt.from(e).format());return s||null}getEventName(e){const n=this.#a(e,null,!1);return w(n,"no matching event","key",e),n.name}hasEvent(e){return!!this.#a(e,null,!1)}getEvent(e,n){return this.#a(e,n||null,!0)}forEachEvent(e){const n=Array.from(this.#t.keys());n.sort((r,s)=>r.localeCompare(s));for(let r=0;r<n.length;r++){const s=n[r];e(this.#t.get(s),r)}}getError(e,n){if(Ee(e)){const s=e.toLowerCase();if(ol[s])return ct.from(ol[s].signature);for(const i of this.#e.values())if(s===i.selector)return i;return null}if(e.indexOf("(")===-1){const s=[];for(const[i,a]of this.#e)i.split("(")[0]===e&&s.push(a);if(s.length===0)return e==="Error"?ct.from("error Error(string)"):e==="Panic"?ct.from("error Panic(uint256)"):null;if(s.length>1){const i=s.map(a=>JSON.stringify(a.format())).join(", ");w(!1,`ambiguous error description (i.e. ${i})`,"name",e)}return s[0]}if(e=ct.from(e).format(),e==="Error(string)")return ct.from("error Error(string)");if(e==="Panic(uint256)")return ct.from("error Panic(uint256)");const r=this.#e.get(e);return r||null}forEachError(e){const n=Array.from(this.#e.keys());n.sort((r,s)=>r.localeCompare(s));for(let r=0;r<n.length;r++){const s=n[r];e(this.#e.get(s),r)}}_decodeParams(e,n){return this.#r.decode(e,n)}_encodeParams(e,n){return this.#r.encode(e,n)}encodeDeploy(e){return this._encodeParams(this.deploy.inputs,e||[])}decodeErrorResult(e,n){if(typeof e=="string"){const r=this.getError(e);w(r,"unknown error","fragment",e),e=r}return w(Te(n,0,4)===e.selector,`data signature does not match error ${e.name}.`,"data",n),this._decodeParams(e.inputs,Te(n,4))}encodeErrorResult(e,n){if(typeof e=="string"){const r=this.getError(e);w(r,"unknown error","fragment",e),e=r}return Ne([e.selector,this._encodeParams(e.inputs,n||[])])}decodeFunctionData(e,n){if(typeof e=="string"){const r=this.getFunction(e);w(r,"unknown function","fragment",e),e=r}return w(Te(n,0,4)===e.selector,`data signature does not match function ${e.name}.`,"data",n),this._decodeParams(e.inputs,Te(n,4))}encodeFunctionData(e,n){if(typeof e=="string"){const r=this.getFunction(e);w(r,"unknown function","fragment",e),e=r}return Ne([e.selector,this._encodeParams(e.inputs,n||[])])}decodeFunctionResult(e,n){if(typeof e=="string"){const i=this.getFunction(e);w(i,"unknown function","fragment",e),e=i}let r="invalid length for result data";const s=et(n);if(s.length%32===0)try{return this.#r.decode(e.outputs,s)}catch{r="could not decode result data"}O(!1,r,"BAD_DATA",{value:J(s),info:{method:e.name,signature:e.format()}})}makeError(e,n){const r=ce(e,"data"),s=Zr.getBuiltinCallException("call",n,r);if(s.message.startsWith("execution reverted (unknown custom error)")){const o=J(r.slice(0,4)),c=this.getError(o);if(c)try{const l=this.#r.decode(c.inputs,r.slice(4));s.revert={name:c.name,signature:c.format(),args:l},s.reason=s.revert.signature,s.message=`execution reverted: ${s.reason}`}catch{s.message="execution reverted (coult not decode custom error)"}}const a=this.parseTransaction(n);return a&&(s.invocation={method:a.name,signature:a.signature,args:a.args}),s}encodeFunctionResult(e,n){if(typeof e=="string"){const r=this.getFunction(e);w(r,"unknown function","fragment",e),e=r}return J(this.#r.encode(e.outputs,n||[]))}encodeFilterTopics(e,n){if(typeof e=="string"){const i=this.getEvent(e);w(i,"unknown event","eventFragment",e),e=i}O(n.length<=e.inputs.length,`too many arguments for ${e.format()}`,"UNEXPECTED_ARGUMENT",{count:n.length,expectedCount:e.inputs.length});const r=[];e.anonymous||r.push(e.topicHash);const s=(i,a)=>i.type==="string"?ir(a):i.type==="bytes"?ze(J(a)):(i.type==="bool"&&typeof a=="boolean"?a=a?"0x01":"0x00":i.type.match(/^u?int/)?a=cn(a):i.type.match(/^bytes/)?a=M8(a,32):i.type==="address"&&this.#r.encode(["address"],[a]),rr(J(a),32));for(n.forEach((i,a)=>{const o=e.inputs[a];if(!o.indexed){w(i==null,"cannot filter non-indexed parameters; must be null","contract."+o.name,i);return}i==null?r.push(null):o.baseType==="array"||o.baseType==="tuple"?w(!1,"filtering with tuples or arrays not supported","contract."+o.name,i):Array.isArray(i)?r.push(i.map(c=>s(o,c))):r.push(s(o,i))});r.length&&r[r.length-1]===null;)r.pop();return r}encodeEventLog(e,n){if(typeof e=="string"){const a=this.getEvent(e);w(a,"unknown event","eventFragment",e),e=a}const r=[],s=[],i=[];return e.anonymous||r.push(e.topicHash),w(n.length===e.inputs.length,"event arguments/values mismatch","values",n),e.inputs.forEach((a,o)=>{const c=n[o];if(a.indexed)if(a.type==="string")r.push(ir(c));else if(a.type==="bytes")r.push(ze(c));else{if(a.baseType==="tuple"||a.baseType==="array")throw new Error("not implemented");r.push(this.#r.encode([a.type],[c]))}else s.push(a),i.push(c)}),{data:this.#r.encode(s,i),topics:r}}decodeEventLog(e,n,r){if(typeof e=="string"){const _=this.getEvent(e);w(_,"unknown event","eventFragment",e),e=_}if(r!=null&&!e.anonymous){const _=e.topicHash;w(Ee(r[0],32)&&r[0].toLowerCase()===_,"fragment/topic mismatch","topics[0]",r[0]),r=r.slice(1)}const s=[],i=[],a=[];e.inputs.forEach((_,y)=>{_.indexed?_.type==="string"||_.type==="bytes"||_.baseType==="tuple"||_.baseType==="array"?(s.push(xe.from({type:"bytes32",name:_.name})),a.push(!0)):(s.push(_),a.push(!1)):(i.push(_),a.push(!1))});const o=r!=null?this.#r.decode(s,Ne(r)):null,c=this.#r.decode(i,n,!0),l=[],f=[];let h=0,p=0;return e.inputs.forEach((_,y)=>{let g=null;if(_.indexed)if(o==null)g=new il(null);else if(a[y])g=new il(o[p++]);else try{g=o[p++]}catch(C){g=C}else try{g=c[h++]}catch(C){g=C}l.push(g),f.push(_.name||null)}),nn.fromItems(l,f)}parseTransaction(e){const n=ce(e.data,"tx.data"),r=X(e.value!=null?e.value:0,"tx.value"),s=this.getFunction(J(n.slice(0,4)));if(!s)return null;const i=this.#r.decode(s.inputs,n.slice(4));return new dy(s,s.selector,i,r)}parseCallResult(e){throw new Error("@TODO")}parseLog(e){const n=this.getEvent(e.topics[0]);return!n||n.anonymous?null:new uy(n,n.topicHash,this.decodeEventLog(n,e.data,e.topics))}parseError(e){const n=J(e),r=this.getError(Te(n,0,4));if(!r)return null;const s=this.#r.decode(r.inputs,Te(n,4));return new hy(r,r.selector,s)}static from(e){return e instanceof An?e:typeof e=="string"?new An(JSON.parse(e)):typeof e.formatJson=="function"?new An(e.formatJson()):typeof e.format=="function"?new An(e.format("json")):new An(e)}}const _d=BigInt(0);function Or(t){return t??null}function Oe(t){return t==null?null:t.toString()}class cl{gasPrice;maxFeePerGas;maxPriorityFeePerGas;constructor(e,n,r){ee(this,{gasPrice:Or(e),maxFeePerGas:Or(n),maxPriorityFeePerGas:Or(r)})}toJSON(){const{gasPrice:e,maxFeePerGas:n,maxPriorityFeePerGas:r}=this;return{_type:"FeeData",gasPrice:Oe(e),maxFeePerGas:Oe(n),maxPriorityFeePerGas:Oe(r)}}}function ei(t){const e={};t.to&&(e.to=t.to),t.from&&(e.from=t.from),t.data&&(e.data=J(t.data));const n="chainId,gasLimit,gasPrice,maxFeePerBlobGas,maxFeePerGas,maxPriorityFeePerGas,value".split(/,/);for(const s of n)!(s in t)||t[s]==null||(e[s]=X(t[s],`request.${s}`));const r="type,nonce".split(/,/);for(const s of r)!(s in t)||t[s]==null||(e[s]=se(t[s],`request.${s}`));return t.accessList&&(e.accessList=fr(t.accessList)),"blockTag"in t&&(e.blockTag=t.blockTag),"enableCcipRead"in t&&(e.enableCcipRead=!!t.enableCcipRead),"customData"in t&&(e.customData=t.customData),"blobVersionedHashes"in t&&t.blobVersionedHashes&&(e.blobVersionedHashes=t.blobVersionedHashes.slice()),"kzg"in t&&(e.kzg=t.kzg),"blobs"in t&&t.blobs&&(e.blobs=t.blobs.map(s=>Co(s)?J(s):Object.assign({},s))),e}class by{provider;number;hash;timestamp;parentHash;parentBeaconBlockRoot;nonce;difficulty;gasLimit;gasUsed;stateRoot;receiptsRoot;blobGasUsed;excessBlobGas;miner;prevRandao;extraData;baseFeePerGas;#e;constructor(e,n){this.#e=e.transactions.map(r=>typeof r!="string"?new ns(r,n):r),ee(this,{provider:n,hash:Or(e.hash),number:e.number,timestamp:e.timestamp,parentHash:e.parentHash,parentBeaconBlockRoot:e.parentBeaconBlockRoot,nonce:e.nonce,difficulty:e.difficulty,gasLimit:e.gasLimit,gasUsed:e.gasUsed,blobGasUsed:e.blobGasUsed,excessBlobGas:e.excessBlobGas,miner:e.miner,prevRandao:Or(e.prevRandao),extraData:e.extraData,baseFeePerGas:Or(e.baseFeePerGas),stateRoot:e.stateRoot,receiptsRoot:e.receiptsRoot})}get transactions(){return this.#e.map(e=>typeof e=="string"?e:e.hash)}get prefetchedTransactions(){const e=this.#e.slice();return e.length===0?[]:(O(typeof e[0]=="object","transactions were not prefetched with block request","UNSUPPORTED_OPERATION",{operation:"transactionResponses()"}),e)}toJSON(){const{baseFeePerGas:e,difficulty:n,extraData:r,gasLimit:s,gasUsed:i,hash:a,miner:o,prevRandao:c,nonce:l,number:f,parentHash:h,parentBeaconBlockRoot:p,stateRoot:_,receiptsRoot:y,timestamp:g,transactions:C}=this;return{_type:"Block",baseFeePerGas:Oe(e),difficulty:Oe(n),extraData:r,gasLimit:Oe(s),gasUsed:Oe(i),blobGasUsed:Oe(this.blobGasUsed),excessBlobGas:Oe(this.excessBlobGas),hash:a,miner:o,prevRandao:c,nonce:l,number:f,parentHash:h,timestamp:g,parentBeaconBlockRoot:p,stateRoot:_,receiptsRoot:y,transactions:C}}[Symbol.iterator](){let e=0;const n=this.transactions;return{next:()=>e<this.length?{value:n[e++],done:!1}:{value:void 0,done:!0}}}get length(){return this.#e.length}get date(){return this.timestamp==null?null:new Date(this.timestamp*1e3)}async getTransaction(e){let n;if(typeof e=="number")n=this.#e[e];else{const r=e.toLowerCase();for(const s of this.#e)if(typeof s=="string"){if(s!==r)continue;n=s;break}else{if(s.hash===r)continue;n=s;break}}if(n==null)throw new Error("no such tx");return typeof n=="string"?await this.provider.getTransaction(n):n}getPrefetchedTransaction(e){const n=this.prefetchedTransactions;if(typeof e=="number")return n[e];e=e.toLowerCase();for(const r of n)if(r.hash===e)return r;w(!1,"no matching transaction","indexOrHash",e)}isMined(){return!!this.hash}isLondon(){return!!this.baseFeePerGas}orphanedEvent(){if(!this.isMined())throw new Error("");return py(this)}}class ts{provider;transactionHash;blockHash;blockNumber;removed;address;data;topics;index;transactionIndex;constructor(e,n){this.provider=n;const r=Object.freeze(e.topics.slice());ee(this,{transactionHash:e.transactionHash,blockHash:e.blockHash,blockNumber:e.blockNumber,removed:e.removed,address:e.address,data:e.data,topics:r,index:e.index,transactionIndex:e.transactionIndex})}toJSON(){const{address:e,blockHash:n,blockNumber:r,data:s,index:i,removed:a,topics:o,transactionHash:c,transactionIndex:l}=this;return{_type:"log",address:e,blockHash:n,blockNumber:r,data:s,index:i,removed:a,topics:o,transactionHash:c,transactionIndex:l}}async getBlock(){const e=await this.provider.getBlock(this.blockHash);return O(!!e,"failed to find transaction","UNKNOWN_ERROR",{}),e}async getTransaction(){const e=await this.provider.getTransaction(this.transactionHash);return O(!!e,"failed to find transaction","UNKNOWN_ERROR",{}),e}async getTransactionReceipt(){const e=await this.provider.getTransactionReceipt(this.transactionHash);return O(!!e,"failed to find transaction receipt","UNKNOWN_ERROR",{}),e}removedEvent(){return _y(this)}}class md{provider;to;from;contractAddress;hash;index;blockHash;blockNumber;logsBloom;gasUsed;blobGasUsed;cumulativeGasUsed;gasPrice;blobGasPrice;type;status;root;#e;constructor(e,n){this.#e=Object.freeze(e.logs.map(s=>new ts(s,n)));let r=_d;e.effectiveGasPrice!=null?r=e.effectiveGasPrice:e.gasPrice!=null&&(r=e.gasPrice),ee(this,{provider:n,to:e.to,from:e.from,contractAddress:e.contractAddress,hash:e.hash,index:e.index,blockHash:e.blockHash,blockNumber:e.blockNumber,logsBloom:e.logsBloom,gasUsed:e.gasUsed,cumulativeGasUsed:e.cumulativeGasUsed,blobGasUsed:e.blobGasUsed,gasPrice:r,blobGasPrice:e.blobGasPrice,type:e.type,status:e.status,root:e.root})}get logs(){return this.#e}toJSON(){const{to:e,from:n,contractAddress:r,hash:s,index:i,blockHash:a,blockNumber:o,logsBloom:c,logs:l,status:f,root:h}=this;return{_type:"TransactionReceipt",blockHash:a,blockNumber:o,contractAddress:r,cumulativeGasUsed:Oe(this.cumulativeGasUsed),from:n,gasPrice:Oe(this.gasPrice),blobGasUsed:Oe(this.blobGasUsed),blobGasPrice:Oe(this.blobGasPrice),gasUsed:Oe(this.gasUsed),hash:s,index:i,logs:l,logsBloom:c,root:h,status:f,to:e}}get length(){return this.logs.length}[Symbol.iterator](){let e=0;return{next:()=>e<this.length?{value:this.logs[e++],done:!1}:{value:void 0,done:!0}}}get fee(){return this.gasUsed*this.gasPrice}async getBlock(){const e=await this.provider.getBlock(this.blockHash);if(e==null)throw new Error("TODO");return e}async getTransaction(){const e=await this.provider.getTransaction(this.hash);if(e==null)throw new Error("TODO");return e}async getResult(){return await this.provider.getTransactionResult(this.hash)}async confirmations(){return await this.provider.getBlockNumber()-this.blockNumber+1}removedEvent(){return yd(this)}reorderedEvent(e){return O(!e||e.isMined(),"unmined 'other' transction cannot be orphaned","UNSUPPORTED_OPERATION",{operation:"reorderedEvent(other)"}),gd(this,e)}}class ns{provider;blockNumber;blockHash;index;hash;type;to;from;nonce;gasLimit;gasPrice;maxPriorityFeePerGas;maxFeePerGas;maxFeePerBlobGas;data;value;chainId;signature;accessList;blobVersionedHashes;#e;constructor(e,n){this.provider=n,this.blockNumber=e.blockNumber!=null?e.blockNumber:null,this.blockHash=e.blockHash!=null?e.blockHash:null,this.hash=e.hash,this.index=e.index,this.type=e.type,this.from=e.from,this.to=e.to||null,this.gasLimit=e.gasLimit,this.nonce=e.nonce,this.data=e.data,this.value=e.value,this.gasPrice=e.gasPrice,this.maxPriorityFeePerGas=e.maxPriorityFeePerGas!=null?e.maxPriorityFeePerGas:null,this.maxFeePerGas=e.maxFeePerGas!=null?e.maxFeePerGas:null,this.maxFeePerBlobGas=e.maxFeePerBlobGas!=null?e.maxFeePerBlobGas:null,this.chainId=e.chainId,this.signature=e.signature,this.accessList=e.accessList!=null?e.accessList:null,this.blobVersionedHashes=e.blobVersionedHashes!=null?e.blobVersionedHashes:null,this.#e=-1}toJSON(){const{blockNumber:e,blockHash:n,index:r,hash:s,type:i,to:a,from:o,nonce:c,data:l,signature:f,accessList:h,blobVersionedHashes:p}=this;return{_type:"TransactionResponse",accessList:h,blockNumber:e,blockHash:n,blobVersionedHashes:p,chainId:Oe(this.chainId),data:l,from:o,gasLimit:Oe(this.gasLimit),gasPrice:Oe(this.gasPrice),hash:s,maxFeePerGas:Oe(this.maxFeePerGas),maxPriorityFeePerGas:Oe(this.maxPriorityFeePerGas),maxFeePerBlobGas:Oe(this.maxFeePerBlobGas),nonce:c,signature:f,to:a,index:r,type:i,value:Oe(this.value)}}async getBlock(){let e=this.blockNumber;if(e==null){const r=await this.getTransaction();r&&(e=r.blockNumber)}if(e==null)return null;const n=this.provider.getBlock(e);if(n==null)throw new Error("TODO");return n}async getTransaction(){return this.provider.getTransaction(this.hash)}async confirmations(){if(this.blockNumber==null){const{tx:n,blockNumber:r}=await Xe({tx:this.getTransaction(),blockNumber:this.provider.getBlockNumber()});return n==null||n.blockNumber==null?0:r-n.blockNumber+1}return await this.provider.getBlockNumber()-this.blockNumber+1}async wait(e,n){const r=e??1,s=n??0;let i=this.#e,a=-1,o=i===-1;const c=async()=>{if(o)return null;const{blockNumber:p,nonce:_}=await Xe({blockNumber:this.provider.getBlockNumber(),nonce:this.provider.getTransactionCount(this.from)});if(_<this.nonce){i=p;return}if(o)return null;const y=await this.getTransaction();if(!(y&&y.blockNumber!=null))for(a===-1&&(a=i-3,a<this.#e&&(a=this.#e));a<=p;){if(o)return null;const g=await this.provider.getBlock(a,!0);if(g==null)return;for(const C of g)if(C===this.hash)return;for(let C=0;C<g.length;C++){const S=await g.getTransaction(C);if(S.from===this.from&&S.nonce===this.nonce){if(o)return null;const D=await this.provider.getTransactionReceipt(S.hash);if(D==null||p-D.blockNumber+1<r)return;let N="replaced";S.data===this.data&&S.to===this.to&&S.value===this.value?N="repriced":S.data==="0x"&&S.from===S.to&&S.value===_d&&(N="cancelled"),O(!1,"transaction was replaced","TRANSACTION_REPLACED",{cancelled:N==="replaced"||N==="cancelled",reason:N,replacement:S.replaceableTransaction(i),hash:S.hash,receipt:D})}}a++}},l=p=>{if(p==null||p.status!==0)return p;O(!1,"transaction execution reverted","CALL_EXCEPTION",{action:"sendTransaction",data:null,reason:null,invocation:null,revert:null,transaction:{to:p.to,from:p.from,data:""},receipt:p})},f=await this.provider.getTransactionReceipt(this.hash);if(r===0)return l(f);if(f){if(await f.confirmations()>=r)return l(f)}else if(await c(),r===0)return null;return await new Promise((p,_)=>{const y=[],g=()=>{y.forEach(S=>S())};if(y.push(()=>{o=!0}),s>0){const S=setTimeout(()=>{g(),_(Fe("wait for transaction timeout","TIMEOUT"))},s);y.push(()=>{clearTimeout(S)})}const C=async S=>{if(await S.confirmations()>=r){g();try{p(l(S))}catch(D){_(D)}}};if(y.push(()=>{this.provider.off(this.hash,C)}),this.provider.on(this.hash,C),i>=0){const S=async()=>{try{await c()}catch(D){if($e(D,"TRANSACTION_REPLACED")){g(),_(D);return}}o||this.provider.once("block",S)};y.push(()=>{this.provider.off("block",S)}),this.provider.once("block",S)}})}isMined(){return this.blockHash!=null}isLegacy(){return this.type===0}isBerlin(){return this.type===1}isLondon(){return this.type===2}isCancun(){return this.type===3}removedEvent(){return O(this.isMined(),"unmined transaction canot be orphaned","UNSUPPORTED_OPERATION",{operation:"removeEvent()"}),yd(this)}reorderedEvent(e){return O(this.isMined(),"unmined transaction canot be orphaned","UNSUPPORTED_OPERATION",{operation:"removeEvent()"}),O(!e||e.isMined(),"unmined 'other' transaction canot be orphaned","UNSUPPORTED_OPERATION",{operation:"removeEvent()"}),gd(this,e)}replaceableTransaction(e){w(Number.isInteger(e)&&e>=0,"invalid startBlock","startBlock",e);const n=new ns(this,this.provider);return n.#e=e,n}}function py(t){return{orphan:"drop-block",hash:t.hash,number:t.number}}function gd(t,e){return{orphan:"reorder-transaction",tx:t,other:e}}function yd(t){return{orphan:"drop-transaction",tx:t}}function _y(t){return{orphan:"drop-log",log:{transactionHash:t.transactionHash,blockHash:t.blockHash,blockNumber:t.blockNumber,address:t.address,data:t.data,topics:Object.freeze(t.topics.slice()),index:t.index}}}class Vo extends ts{interface;fragment;args;constructor(e,n,r){super(e,e.provider);const s=n.decodeEventLog(r,e.data,e.topics);ee(this,{args:s,fragment:r,interface:n})}get eventName(){return this.fragment.name}get eventSignature(){return this.fragment.format()}}class wd extends ts{error;constructor(e,n){super(e,e.provider),ee(this,{error:n})}}class my extends md{#e;constructor(e,n,r){super(r,n),this.#e=e}get logs(){return super.logs.map(e=>{const n=e.topics.length?this.#e.getEvent(e.topics[0]):null;if(n)try{return new Vo(e,this.#e,n)}catch(r){return new wd(e,r)}return e})}}class qo extends ns{#e;constructor(e,n,r){super(r,n),this.#e=e}async wait(e,n){const r=await super.wait(e,n);return r==null?null:new my(this.#e,this.provider,r)}}class xd extends jf{log;constructor(e,n,r,s){super(e,n,r),ee(this,{log:s})}async getBlock(){return await this.log.getBlock()}async getTransaction(){return await this.log.getTransaction()}async getTransactionReceipt(){return await this.log.getTransactionReceipt()}}class gy extends xd{constructor(e,n,r,s,i){super(e,n,r,new Vo(i,e.interface,s));const a=e.interface.decodeEventLog(s,this.log.data,this.log.topics);ee(this,{args:a,fragment:s})}get eventName(){return this.fragment.name}get eventSignature(){return this.fragment.format()}}const ll=BigInt(0);function Ed(t){return t&&typeof t.call=="function"}function Ad(t){return t&&typeof t.estimateGas=="function"}function wi(t){return t&&typeof t.resolveName=="function"}function kd(t){return t&&typeof t.sendTransaction=="function"}function vd(t){if(t!=null){if(wi(t))return t;if(t.provider)return t.provider}}class yy{#e;fragment;constructor(e,n,r){if(ee(this,{fragment:n}),n.inputs.length<r.length)throw new Error("too many arguments");const s=cr(e.runner,"resolveName"),i=wi(s)?s:null;this.#e=async function(){const a=await Promise.all(n.inputs.map((o,c)=>r[c]==null?null:o.walkAsync(r[c],(f,h)=>f==="address"?Array.isArray(h)?Promise.all(h.map(p=>st(p,i))):st(h,i):h)));return e.interface.encodeFilterTopics(n,a)}()}getTopicFilter(){return this.#e}}function cr(t,e){return t==null?null:typeof t[e]=="function"?t:t.provider&&typeof t.provider[e]=="function"?t.provider:null}function Wn(t){return t==null?null:t.provider||null}async function Ko(t,e){const n=Ie.dereference(t,"overrides");w(typeof n=="object","invalid overrides parameter","overrides",t);const r=ei(n);return w(r.to==null||(e||[]).indexOf("to")>=0,"cannot override to","overrides.to",r.to),w(r.data==null||(e||[]).indexOf("data")>=0,"cannot override data","overrides.data",r.data),r.from&&(r.from=r.from),r}async function Cd(t,e,n){const r=cr(t,"resolveName"),s=wi(r)?r:null;return await Promise.all(e.map((i,a)=>i.walkAsync(n[a],(o,c)=>(c=Ie.dereference(c,o),o==="address"?st(c,s):c))))}function wy(t){const e=async function(a){const o=await Ko(a,["data"]);o.to=await t.getAddress(),o.from&&(o.from=await st(o.from,vd(t.runner)));const c=t.interface,l=X(o.value||ll,"overrides.value")===ll,f=(o.data||"0x")==="0x";c.fallback&&!c.fallback.payable&&c.receive&&!f&&!l&&w(!1,"cannot send data to receive or send value to non-payable fallback","overrides",a),w(c.fallback||f,"cannot send data to receive-only contract","overrides.data",o.data);const h=c.receive||c.fallback&&c.fallback.payable;return w(h||l,"cannot send value to non-payable fallback","overrides.value",o.value),w(c.fallback||f,"cannot send data to receive-only contract","overrides.data",o.data),o},n=async function(a){const o=cr(t.runner,"call");O(Ed(o),"contract runner does not support calling","UNSUPPORTED_OPERATION",{operation:"call"});const c=await e(a);try{return await o.call(c)}catch(l){throw vo(l)&&l.data?t.interface.makeError(l.data,c):l}},r=async function(a){const o=t.runner;O(kd(o),"contract runner does not support sending transactions","UNSUPPORTED_OPERATION",{operation:"sendTransaction"});const c=await o.sendTransaction(await e(a)),l=Wn(t.runner);return new qo(t.interface,l,c)},s=async function(a){const o=cr(t.runner,"estimateGas");return O(Ad(o),"contract runner does not support gas estimation","UNSUPPORTED_OPERATION",{operation:"estimateGas"}),await o.estimateGas(await e(a))},i=async a=>await r(a);return ee(i,{_contract:t,estimateGas:s,populateTransaction:e,send:r,staticCall:n}),i}function xy(t,e){const n=function(...l){const f=t.interface.getFunction(e,l);return O(f,"no matching fragment","UNSUPPORTED_OPERATION",{operation:"fragment",info:{key:e,args:l}}),f},r=async function(...l){const f=n(...l);let h={};if(f.inputs.length+1===l.length&&(h=await Ko(l.pop()),h.from&&(h.from=await st(h.from,vd(t.runner)))),f.inputs.length!==l.length)throw new Error("internal error: fragment inputs doesn't match arguments; should not happen");const p=await Cd(t.runner,f.inputs,l);return Object.assign({},h,await Xe({to:t.getAddress(),data:t.interface.encodeFunctionData(f,p)}))},s=async function(...l){const f=await o(...l);return f.length===1?f[0]:f},i=async function(...l){const f=t.runner;O(kd(f),"contract runner does not support sending transactions","UNSUPPORTED_OPERATION",{operation:"sendTransaction"});const h=await f.sendTransaction(await r(...l)),p=Wn(t.runner);return new qo(t.interface,p,h)},a=async function(...l){const f=cr(t.runner,"estimateGas");return O(Ad(f),"contract runner does not support gas estimation","UNSUPPORTED_OPERATION",{operation:"estimateGas"}),await f.estimateGas(await r(...l))},o=async function(...l){const f=cr(t.runner,"call");O(Ed(f),"contract runner does not support calling","UNSUPPORTED_OPERATION",{operation:"call"});const h=await r(...l);let p="0x";try{p=await f.call(h)}catch(y){throw vo(y)&&y.data?t.interface.makeError(y.data,h):y}const _=n(...l);return t.interface.decodeFunctionResult(_,p)},c=async(...l)=>n(...l).constant?await s(...l):await i(...l);return ee(c,{name:t.interface.getFunctionName(e),_contract:t,_key:e,getFragment:n,estimateGas:a,populateTransaction:r,send:i,staticCall:s,staticCallResult:o}),Object.defineProperty(c,"fragment",{configurable:!1,enumerable:!0,get:()=>{const l=t.interface.getFunction(e);return O(l,"no matching fragment","UNSUPPORTED_OPERATION",{operation:"fragment",info:{key:e}}),l}}),c}function Ey(t,e){const n=function(...s){const i=t.interface.getEvent(e,s);return O(i,"no matching fragment","UNSUPPORTED_OPERATION",{operation:"fragment",info:{key:e,args:s}}),i},r=function(...s){return new yy(t,n(...s),s)};return ee(r,{name:t.interface.getEventName(e),_contract:t,_key:e,getFragment:n}),Object.defineProperty(r,"fragment",{configurable:!1,enumerable:!0,get:()=>{const s=t.interface.getEvent(e);return O(s,"no matching fragment","UNSUPPORTED_OPERATION",{operation:"fragment",info:{key:e}}),s}}),r}const ti=Symbol.for("_ethersInternal_contract"),Sd=new WeakMap;function Ay(t,e){Sd.set(t[ti],e)}function bt(t){return Sd.get(t[ti])}function ky(t){return t&&typeof t=="object"&&"getTopicFilter"in t&&typeof t.getTopicFilter=="function"&&t.fragment}async function Wo(t,e){let n,r=null;if(Array.isArray(e)){const i=function(a){if(Ee(a,32))return a;const o=t.interface.getEvent(a);return w(o,"unknown fragment","name",a),o.topicHash};n=e.map(a=>a==null?null:Array.isArray(a)?a.map(i):i(a))}else e==="*"?n=[null]:typeof e=="string"?Ee(e,32)?n=[e]:(r=t.interface.getEvent(e),w(r,"unknown fragment","event",e),n=[r.topicHash]):ky(e)?n=await e.getTopicFilter():"fragment"in e?(r=e.fragment,n=[r.topicHash]):w(!1,"unknown event name","event",e);n=n.map(i=>{if(i==null)return null;if(Array.isArray(i)){const a=Array.from(new Set(i.map(o=>o.toLowerCase())).values());return a.length===1?a[0]:(a.sort(),a)}return i.toLowerCase()});const s=n.map(i=>i==null?"null":Array.isArray(i)?i.join("|"):i).join("&");return{fragment:r,tag:s,topics:n}}async function g0(t,e){const{subs:n}=bt(t);return n.get((await Wo(t,e)).tag)||null}async function fl(t,e,n){const r=Wn(t.runner);O(r,"contract runner does not support subscribing","UNSUPPORTED_OPERATION",{operation:e});const{fragment:s,tag:i,topics:a}=await Wo(t,n),{addr:o,subs:c}=bt(t);let l=c.get(i);if(!l){const h={address:o||t,topics:a},p=C=>{let S=s;if(S==null)try{S=t.interface.getEvent(C.topics[0])}catch{}if(S){const D=S,N=s?t.interface.decodeEventLog(s,C.data,C.topics):[];Ya(t,n,N,R=>new gy(t,R,n,D,C))}else Ya(t,n,[],D=>new xd(t,D,n,C))};let _=[];l={tag:i,listeners:[],start:()=>{_.length||_.push(r.on(h,p))},stop:async()=>{if(_.length==0)return;let C=_;_=[],await Promise.all(C),r.off(h,p)}},c.set(i,l)}return l}let $a=Promise.resolve();async function vy(t,e,n,r){await $a;const s=await g0(t,e);if(!s)return!1;const i=s.listeners.length;return s.listeners=s.listeners.filter(({listener:a,once:o})=>{const c=Array.from(n);r&&c.push(r(o?null:a));try{a.call(t,...c)}catch{}return!o}),s.listeners.length===0&&(s.stop(),bt(t).subs.delete(s.tag)),i>0}async function Ya(t,e,n,r){try{await $a}catch{}const s=vy(t,e,n,r);return $a=s,await s}const As=["then"];class Jn{target;interface;runner;filters;[ti];fallback;constructor(e,n,r,s){w(typeof e=="string"||Nu(e),"invalid value for Contract target","target",e),r==null&&(r=null);const i=An.from(n);ee(this,{target:e,runner:r,interface:i}),Object.defineProperty(this,ti,{value:{}});let a,o=null,c=null;if(s){const h=Wn(r);c=new qo(this.interface,h,s)}let l=new Map;if(typeof e=="string")if(Ee(e))o=e,a=Promise.resolve(e);else{const h=cr(r,"resolveName");if(!wi(h))throw Fe("contract runner does not support name resolution","UNSUPPORTED_OPERATION",{operation:"resolveName"});a=h.resolveName(e).then(p=>{if(p==null)throw Fe("an ENS name used for a contract target must be correctly configured","UNCONFIGURED_NAME",{value:e});return bt(this).addr=p,p})}else a=e.getAddress().then(h=>{if(h==null)throw new Error("TODO");return bt(this).addr=h,h});Ay(this,{addrPromise:a,addr:o,deployTx:c,subs:l});const f=new Proxy({},{get:(h,p,_)=>{if(typeof p=="symbol"||As.indexOf(p)>=0)return Reflect.get(h,p,_);try{return this.getEvent(p)}catch(y){if(!$e(y,"INVALID_ARGUMENT")||y.argument!=="key")throw y}},has:(h,p)=>As.indexOf(p)>=0?Reflect.has(h,p):Reflect.has(h,p)||this.interface.hasEvent(String(p))});return ee(this,{filters:f}),ee(this,{fallback:i.receive||i.fallback?wy(this):null}),new Proxy(this,{get:(h,p,_)=>{if(typeof p=="symbol"||p in h||As.indexOf(p)>=0)return Reflect.get(h,p,_);try{return h.getFunction(p)}catch(y){if(!$e(y,"INVALID_ARGUMENT")||y.argument!=="key")throw y}},has:(h,p)=>typeof p=="symbol"||p in h||As.indexOf(p)>=0?Reflect.has(h,p):h.interface.hasFunction(p)})}connect(e){return new Jn(this.target,this.interface,e)}attach(e){return new Jn(e,this.interface,this.runner)}async getAddress(){return await bt(this).addrPromise}async getDeployedCode(){const e=Wn(this.runner);O(e,"runner does not support .provider","UNSUPPORTED_OPERATION",{operation:"getDeployedCode"});const n=await e.getCode(await this.getAddress());return n==="0x"?null:n}async waitForDeployment(){const e=this.deploymentTransaction();if(e)return await e.wait(),this;if(await this.getDeployedCode()!=null)return this;const r=Wn(this.runner);return O(r!=null,"contract runner does not support .provider","UNSUPPORTED_OPERATION",{operation:"waitForDeployment"}),new Promise((s,i)=>{const a=async()=>{try{if(await this.getDeployedCode()!=null)return s(this);r.once("block",a)}catch(o){i(o)}};a()})}deploymentTransaction(){return bt(this).deployTx}getFunction(e){return typeof e!="string"&&(e=e.format()),xy(this,e)}getEvent(e){return typeof e!="string"&&(e=e.format()),Ey(this,e)}async queryTransaction(e){throw new Error("@TODO")}async queryFilter(e,n,r){n==null&&(n=0),r==null&&(r="latest");const{addr:s,addrPromise:i}=bt(this),a=s||await i,{fragment:o,topics:c}=await Wo(this,e),l={address:a,topics:c,fromBlock:n,toBlock:r},f=Wn(this.runner);return O(f,"contract runner does not have a provider","UNSUPPORTED_OPERATION",{operation:"queryFilter"}),(await f.getLogs(l)).map(h=>{let p=o;if(p==null)try{p=this.interface.getEvent(h.topics[0])}catch{}if(p)try{return new Vo(h,this.interface,p)}catch(_){return new wd(h,_)}return new ts(h,f)})}async on(e,n){const r=await fl(this,"on",e);return r.listeners.push({listener:n,once:!1}),r.start(),this}async once(e,n){const r=await fl(this,"once",e);return r.listeners.push({listener:n,once:!0}),r.start(),this}async emit(e,...n){return await Ya(this,e,n,null)}async listenerCount(e){if(e){const s=await g0(this,e);return s?s.listeners.length:0}const{subs:n}=bt(this);let r=0;for(const{listeners:s}of n.values())r+=s.length;return r}async listeners(e){if(e){const s=await g0(this,e);return s?s.listeners.map(({listener:i})=>i):[]}const{subs:n}=bt(this);let r=[];for(const{listeners:s}of n.values())r=r.concat(s.map(({listener:i})=>i));return r}async off(e,n){const r=await g0(this,e);if(!r)return this;if(n){const s=r.listeners.map(({listener:i})=>i).indexOf(n);s>=0&&r.listeners.splice(s,1)}return(n==null||r.listeners.length===0)&&(r.stop(),bt(this).subs.delete(r.tag)),this}async removeAllListeners(e){if(e){const n=await g0(this,e);if(!n)return this;n.stop(),bt(this).subs.delete(n.tag)}else{const{subs:n}=bt(this);for(const{tag:r,stop:s}of n.values())s(),n.delete(r)}return this}async addListener(e,n){return await this.on(e,n)}async removeListener(e,n){return await this.off(e,n)}static buildClass(e){class n extends Jn{constructor(s,i=null){super(s,e,i)}}return n}static from(e,n,r){return r==null&&(r=null),new this(e,n,r)}}function Cy(){return Jn}class Dr extends Cy(){}class Qo{interface;bytecode;runner;constructor(e,n,r){const s=An.from(e);n instanceof Uint8Array||(typeof n=="object"&&(n=n.object),n.startsWith("0x")||(n="0x"+n)),n=J(ce(n)),ee(this,{bytecode:n,interface:s,runner:r||null})}attach(e){return new Jn(e,this.interface,this.runner)}async getDeployTransaction(...e){let n={};const r=this.interface.deploy;if(r.inputs.length+1===e.length&&(n=await Ko(e.pop())),r.inputs.length!==e.length)throw new Error("incorrect number of arguments to constructor");const s=await Cd(this.runner,r.inputs,e),i=Ne([this.bytecode,this.interface.encodeDeploy(s)]);return Object.assign({},n,{data:i})}async deploy(...e){const n=await this.getDeployTransaction(...e);O(this.runner&&typeof this.runner.sendTransaction=="function","factory runner does not support sending transactions","UNSUPPORTED_OPERATION",{operation:"sendTransaction"});const r=await this.runner.sendTransaction(n),s=Iu(r);return new Jn(s,this.interface,this.runner,r)}connect(e){return new Qo(this.interface,this.bytecode,e)}static fromSolidity(e,n){w(e!=null,"bad compiler output","output",e),typeof e=="string"&&(e=JSON.parse(e));const r=e.abi;let s="";return e.bytecode?s=e.bytecode:e.evm&&e.evm.bytecode&&(s=e.evm.bytecode),new this(r,s,n)}}function la(t){return t.match(/^ipfs:\/\/ipfs\//i)?t=t.substring(12):t.match(/^ipfs:\/\//i)?t=t.substring(7):w(!1,"unsupported IPFS format","link",t),`https://gateway.ipfs.io/ipfs/${t}`}class Sy{name;constructor(e){ee(this,{name:e})}connect(e){return this}supportsCoinType(e){return!1}async encodeAddress(e,n){throw new Error("unsupported coin")}async decodeAddress(e,n){throw new Error("unsupported coin")}}const Pd=new RegExp("^(ipfs)://(.*)$","i"),ul=[new RegExp("^(https)://(.*)$","i"),new RegExp("^(data):(.*)$","i"),Pd,new RegExp("^eip155:[0-9]+/(erc[0-9]+):(.*)$","i")];class Ur{provider;address;name;#e;#t;constructor(e,n,r){ee(this,{provider:e,address:n,name:r}),this.#e=null,this.#t=new Dr(n,["function supportsInterface(bytes4) view returns (bool)","function resolve(bytes, bytes) view returns (bytes)","function addr(bytes32) view returns (address)","function addr(bytes32, uint) view returns (bytes)","function text(bytes32, string) view returns (string)","function contenthash(bytes32) view returns (bytes)"],e)}async supportsWildcard(){return this.#e==null&&(this.#e=(async()=>{try{return await this.#t.supportsInterface("0x9061b923")}catch(e){if($e(e,"CALL_EXCEPTION"))return!1;throw this.#e=null,e}})()),await this.#e}async#n(e,n){n=(n||[]).slice();const r=this.#t.interface;n.unshift(Ja(this.name));let s=null;await this.supportsWildcard()&&(s=r.getFunction(e),O(s,"missing fragment","UNKNOWN_ERROR",{info:{funcName:e}}),n=[Sg(this.name,255),r.encodeFunctionData(s,n)],e="resolve(bytes,bytes)"),n.push({enableCcipRead:!0});try{const i=await this.#t[e](...n);return s?r.decodeFunctionResult(s,i)[0]:i}catch(i){if(!$e(i,"CALL_EXCEPTION"))throw i}return null}async getAddress(e){if(e==null&&(e=60),e===60)try{const i=await this.#n("addr(bytes32)");return i==null||i===O0?null:i}catch(i){if($e(i,"CALL_EXCEPTION"))return null;throw i}if(e>=0&&e<2147483648){let i=e+2147483648;const a=await this.#n("addr(bytes32,uint)",[i]);if(Ee(a,20))return _e(a)}let n=null;for(const i of this.provider.plugins)if(i instanceof Sy&&i.supportsCoinType(e)){n=i;break}if(n==null)return null;const r=await this.#n("addr(bytes32,uint)",[e]);if(r==null||r==="0x")return null;const s=await n.decodeAddress(e,r);if(s!=null)return s;O(!1,"invalid coin data","UNSUPPORTED_OPERATION",{operation:`getAddress(${e})`,info:{coinType:e,data:r}})}async getText(e){const n=await this.#n("text(bytes32,string)",[e]);return n==null||n==="0x"?null:n}async getContentHash(){const e=await this.#n("contenthash(bytes32)");if(e==null||e==="0x")return null;const n=e.match(/^0x(e3010170|e5010172)(([0-9a-f][0-9a-f])([0-9a-f][0-9a-f])([0-9a-f]*))$/);if(n){const s=n[1]==="e3010170"?"ipfs":"ipns",i=parseInt(n[4],16);if(n[5].length===i*2)return`${s}://${G8("0x"+n[2])}`}const r=e.match(/^0xe40101fa011b20([0-9a-f]*)$/);if(r&&r[1].length===64)return`bzz://${r[1]}`;O(!1,"invalid or unsupported content hash data","UNSUPPORTED_OPERATION",{operation:"getContentHash()",info:{data:e}})}async getAvatar(){return(await this._getAvatar()).url}async _getAvatar(){const e=[{type:"name",value:this.name}];try{const n=await this.getText("avatar");if(n==null)return e.push({type:"!avatar",value:""}),{url:null,linkage:e};e.push({type:"avatar",value:n});for(let r=0;r<ul.length;r++){const s=n.match(ul[r]);if(s==null)continue;const i=s[1].toLowerCase();switch(i){case"https":case"data":return e.push({type:"url",value:n}),{linkage:e,url:n};case"ipfs":{const a=la(n);return e.push({type:"ipfs",value:n}),e.push({type:"url",value:a}),{linkage:e,url:a}}case"erc721":case"erc1155":{const a=i==="erc721"?"tokenURI(uint256)":"uri(uint256)";e.push({type:i,value:n});const o=await this.getAddress();if(o==null)return e.push({type:"!owner",value:""}),{url:null,linkage:e};const c=(s[2]||"").split("/");if(c.length!==2)return e.push({type:`!${i}caip`,value:s[2]||""}),{url:null,linkage:e};const l=c[1],f=new Dr(c[0],["function tokenURI(uint) view returns (string)","function ownerOf(uint) view returns (address)","function uri(uint) view returns (string)","function balanceOf(address, uint256) view returns (uint)"],this.provider);if(i==="erc721"){const g=await f.ownerOf(l);if(o!==g)return e.push({type:"!owner",value:g}),{url:null,linkage:e};e.push({type:"owner",value:g})}else if(i==="erc1155"){const g=await f.balanceOf(o,l);if(!g)return e.push({type:"!balance",value:"0"}),{url:null,linkage:e};e.push({type:"balance",value:g.toString()})}let h=await f[a](l);if(h==null||h==="0x")return e.push({type:"!metadata-url",value:""}),{url:null,linkage:e};e.push({type:"metadata-url-base",value:h}),i==="erc1155"&&(h=h.replace("{id}",cn(l,32).substring(2)),e.push({type:"metadata-url-expanded",value:h})),h.match(/^ipfs:/i)&&(h=la(h)),e.push({type:"metadata-url",value:h});let p={};const _=await new ln(h).send();_.assertOk();try{p=_.bodyJson}catch{try{e.push({type:"!metadata",value:_.bodyText})}catch{const S=_.body;return S&&e.push({type:"!metadata",value:J(S)}),{url:null,linkage:e}}return{url:null,linkage:e}}if(!p)return e.push({type:"!metadata",value:""}),{url:null,linkage:e};e.push({type:"metadata",value:JSON.stringify(p)});let y=p.image;if(typeof y!="string")return e.push({type:"!imageUrl",value:""}),{url:null,linkage:e};if(!y.match(/^(https:\/\/|data:)/i)){if(y.match(Pd)==null)return e.push({type:"!imageUrl-ipfs",value:y}),{url:null,linkage:e};e.push({type:"imageUrl-ipfs",value:y}),y=la(y)}return e.push({type:"url",value:y}),{linkage:e,url:y}}}}}catch{}return{linkage:e,url:null}}static async getEnsAddress(e){const n=await e.getNetwork(),r=n.getPlugin("org.ethers.plugins.network.Ens");return O(r,"network does not support ENS","UNSUPPORTED_OPERATION",{operation:"getEnsAddress",info:{network:n}}),r.address}static async#r(e,n){const r=await Ur.getEnsAddress(e);try{const i=await new Dr(r,["function resolver(bytes32) view returns (address)"],e).resolver(Ja(n),{enableCcipRead:!0});return i===O0?null:i}catch(s){throw s}return null}static async fromName(e,n){let r=n;for(;;){if(r===""||r==="."||n!=="eth"&&r==="eth")return null;const s=await Ur.#r(e,r);if(s!=null){const i=new Ur(e,s,n);return r!==n&&!await i.supportsWildcard()?null:i}r=r.split(".").slice(1).join(".")}}}const dl=BigInt(0);function fe(t,e){return function(n){return n==null?e:t(n)}}function xi(t,e){return n=>{if(e&&n==null)return null;if(!Array.isArray(n))throw new Error("not an array");return n.map(r=>t(r))}}function rs(t,e){return n=>{const r={};for(const s in t){let i=s;if(e&&s in e&&!(i in n)){for(const a of e[s])if(a in n){i=a;break}}try{const a=t[s](n[i]);a!==void 0&&(r[s]=a)}catch(a){const o=a instanceof Error?a.message:"not-an-error";O(!1,`invalid value for value.${s} (${o})`,"BAD_DATA",{value:n})}}return r}}function Py(t){switch(t){case!0:case"true":return!0;case!1:case"false":return!1}w(!1,`invalid boolean; ${JSON.stringify(t)}`,"value",t)}function Jr(t){return w(Ee(t,!0),"invalid data","value",t),t}function Ze(t){return w(Ee(t,32),"invalid hash","value",t),t}const By=rs({address:_e,blockHash:Ze,blockNumber:se,data:Jr,index:se,removed:fe(Py,!1),topics:xi(Ze),transactionHash:Ze,transactionIndex:se},{index:["logIndex"]});function Ry(t){return By(t)}const Fy=rs({hash:fe(Ze),parentHash:Ze,parentBeaconBlockRoot:fe(Ze,null),number:se,timestamp:se,nonce:fe(Jr),difficulty:X,gasLimit:X,gasUsed:X,stateRoot:fe(Ze,null),receiptsRoot:fe(Ze,null),blobGasUsed:fe(X,null),excessBlobGas:fe(X,null),miner:fe(_e),prevRandao:fe(Ze,null),extraData:Jr,baseFeePerGas:fe(X)},{prevRandao:["mixHash"]});function Ty(t){const e=Fy(t);return e.transactions=t.transactions.map(n=>typeof n=="string"?n:Bd(n)),e}const Iy=rs({transactionIndex:se,blockNumber:se,transactionHash:Ze,address:_e,topics:xi(Ze),data:Jr,index:se,blockHash:Ze},{index:["logIndex"]});function Ny(t){return Iy(t)}const Hy=rs({to:fe(_e,null),from:fe(_e,null),contractAddress:fe(_e,null),index:se,root:fe(J),gasUsed:X,blobGasUsed:fe(X,null),logsBloom:fe(Jr),blockHash:Ze,hash:Ze,logs:xi(Ny),blockNumber:se,cumulativeGasUsed:X,effectiveGasPrice:fe(X),blobGasPrice:fe(X,null),status:fe(se),type:fe(se,0)},{effectiveGasPrice:["gasPrice"],hash:["transactionHash"],index:["transactionIndex"]});function Oy(t){return Hy(t)}function Bd(t){t.to&&X(t.to)===dl&&(t.to="0x0000000000000000000000000000000000000000");const e=rs({hash:Ze,index:fe(se,void 0),type:n=>n==="0x"||n==null?0:se(n),accessList:fe(fr,null),blobVersionedHashes:fe(xi(Ze,!0),null),blockHash:fe(Ze,null),blockNumber:fe(se,null),transactionIndex:fe(se,null),from:_e,gasPrice:fe(X),maxPriorityFeePerGas:fe(X),maxFeePerGas:fe(X),maxFeePerBlobGas:fe(X,null),gasLimit:X,to:fe(_e,null),value:X,nonce:se,data:Jr,creates:fe(_e,null),chainId:fe(X,null)},{data:["input"],gasLimit:["gas"],index:["transactionIndex"]})(t);if(e.to==null&&e.creates==null&&(e.creates=Iu(e)),(t.type===1||t.type===2)&&t.accessList==null&&(e.accessList=[]),t.signature?e.signature=Ge.from(t.signature):e.signature=Ge.from(t),e.chainId==null){const n=e.signature.legacyChainId;n!=null&&(e.chainId=n)}return e.blockHash&&X(e.blockHash)===dl&&(e.blockHash=null),e}const Dy="0x00000000000C2E074eC69A0dFb2997BA6C7d2e1e";class ss{name;constructor(e){ee(this,{name:e})}clone(){return new ss(this.name)}}class Ei extends ss{effectiveBlock;txBase;txCreate;txDataZero;txDataNonzero;txAccessListStorageKey;txAccessListAddress;constructor(e,n){e==null&&(e=0),super(`org.ethers.network.plugins.GasCost#${e||0}`);const r={effectiveBlock:e};function s(i,a){let o=(n||{})[i];o==null&&(o=a),w(typeof o=="number",`invalud value for ${i}`,"costs",n),r[i]=o}s("txBase",21e3),s("txCreate",32e3),s("txDataZero",4),s("txDataNonzero",16),s("txAccessListStorageKey",1900),s("txAccessListAddress",2400),ee(this,r)}clone(){return new Ei(this.effectiveBlock,this)}}class Ai extends ss{address;targetNetwork;constructor(e,n){super("org.ethers.plugins.network.Ens"),ee(this,{address:e||Dy,targetNetwork:n??1})}clone(){return new Ai(this.address,this.targetNetwork)}}class Uy extends ss{#e;#t;get url(){return this.#e}get processFunc(){return this.#t}constructor(e,n){super("org.ethers.plugins.network.FetchUrlFeeDataPlugin"),this.#e=e,this.#t=n}clone(){return this}}const fa=new Map;class _t{#e;#t;#n;constructor(e,n){this.#e=e,this.#t=X(n),this.#n=new Map}toJSON(){return{name:this.name,chainId:String(this.chainId)}}get name(){return this.#e}set name(e){this.#e=e}get chainId(){return this.#t}set chainId(e){this.#t=X(e,"chainId")}matches(e){if(e==null)return!1;if(typeof e=="string"){try{return this.chainId===X(e)}catch{}return this.name===e}if(typeof e=="number"||typeof e=="bigint"){try{return this.chainId===X(e)}catch{}return!1}if(typeof e=="object"){if(e.chainId!=null){try{return this.chainId===X(e.chainId)}catch{}return!1}return e.name!=null?this.name===e.name:!1}return!1}get plugins(){return Array.from(this.#n.values())}attachPlugin(e){if(this.#n.get(e.name))throw new Error(`cannot replace existing plugin: ${e.name} `);return this.#n.set(e.name,e.clone()),this}getPlugin(e){return this.#n.get(e)||null}getPlugins(e){return this.plugins.filter(n=>n.name.split("#")[0]===e)}clone(){const e=new _t(this.name,this.chainId);return this.plugins.forEach(n=>{e.attachPlugin(n.clone())}),e}computeIntrinsicGas(e){const n=this.getPlugin("org.ethers.plugins.network.GasCost")||new Ei;let r=n.txBase;if(e.to==null&&(r+=n.txCreate),e.data)for(let s=2;s<e.data.length;s+=2)e.data.substring(s,s+2)==="00"?r+=n.txDataZero:r+=n.txDataNonzero;if(e.accessList){const s=fr(e.accessList);for(const i in s)r+=n.txAccessListAddress+n.txAccessListStorageKey*s[i].storageKeys.length}return r}static from(e){if(Ly(),e==null)return _t.from("mainnet");if(typeof e=="number"&&(e=BigInt(e)),typeof e=="string"||typeof e=="bigint"){const n=fa.get(e);if(n)return n();if(typeof e=="bigint")return new _t("unknown",e);w(!1,"unknown network","network",e)}if(typeof e.clone=="function")return e.clone();if(typeof e=="object"){w(typeof e.name=="string"&&typeof e.chainId=="number","invalid network object name or chainId","network",e);const n=new _t(e.name,e.chainId);return(e.ensAddress||e.ensNetwork!=null)&&n.attachPlugin(new Ai(e.ensAddress,e.ensNetwork)),n}w(!1,"invalid network","network",e)}static register(e,n){typeof e=="number"&&(e=BigInt(e));const r=fa.get(e);r&&w(!1,`conflicting network for ${JSON.stringify(r.name)}`,"nameOrChainId",e),fa.set(e,n)}}function hl(t,e){const n=String(t);if(!n.match(/^[0-9.]+$/))throw new Error(`invalid gwei value: ${t}`);const r=n.split(".");if(r.length===1&&r.push(""),r.length!==2)throw new Error(`invalid gwei value: ${t}`);for(;r[1].length<e;)r[1]+="0";if(r[1].length>9){let s=BigInt(r[1].substring(0,9));r[1].substring(9).match(/^0+$/)||s++,r[1]=s.toString()}return BigInt(r[0]+r[1])}function bl(t){return new Uy(t,async(e,n,r)=>{r.setHeader("User-Agent","ethers");let s;try{const[i,a]=await Promise.all([r.send(),e()]);s=i;const o=s.bodyJson.standard;return{gasPrice:a.gasPrice,maxFeePerGas:hl(o.maxFee,9),maxPriorityFeePerGas:hl(o.maxPriorityFee,9)}}catch(i){O(!1,`error encountered with polygon gas station (${JSON.stringify(r.url)})`,"SERVER_ERROR",{request:r,response:s,error:i})}})}let pl=!1;function Ly(){if(pl)return;pl=!0;function t(e,n,r){const s=function(){const i=new _t(e,n);return r.ensNetwork!=null&&i.attachPlugin(new Ai(null,r.ensNetwork)),i.attachPlugin(new Ei),(r.plugins||[]).forEach(a=>{i.attachPlugin(a)}),i};_t.register(e,s),_t.register(n,s),r.altNames&&r.altNames.forEach(i=>{_t.register(i,s)})}t("mainnet",1,{ensNetwork:1,altNames:["homestead"]}),t("ropsten",3,{ensNetwork:3}),t("rinkeby",4,{ensNetwork:4}),t("goerli",5,{ensNetwork:5}),t("kovan",42,{ensNetwork:42}),t("sepolia",11155111,{ensNetwork:11155111}),t("holesky",17e3,{ensNetwork:17e3}),t("classic",61,{}),t("classicKotti",6,{}),t("arbitrum",42161,{ensNetwork:1}),t("arbitrum-goerli",421613,{}),t("arbitrum-sepolia",421614,{}),t("base",8453,{ensNetwork:1}),t("base-goerli",84531,{}),t("base-sepolia",84532,{}),t("bnb",56,{ensNetwork:1}),t("bnbt",97,{}),t("linea",59144,{ensNetwork:1}),t("linea-goerli",59140,{}),t("linea-sepolia",59141,{}),t("matic",137,{ensNetwork:1,plugins:[bl("https://gasstation.polygon.technology/v2")]}),t("matic-amoy",80002,{}),t("matic-mumbai",80001,{altNames:["maticMumbai","maticmum"],plugins:[bl("https://gasstation-testnet.polygon.technology/v2")]}),t("optimism",10,{ensNetwork:1,plugins:[]}),t("optimism-goerli",420,{}),t("optimism-sepolia",11155420,{}),t("xdai",100,{ensNetwork:1})}function Xa(t){return JSON.parse(JSON.stringify(t))}class My{#e;#t;#n;#r;constructor(e){this.#e=e,this.#t=null,this.#n=4e3,this.#r=-2}get pollingInterval(){return this.#n}set pollingInterval(e){this.#n=e}async#s(){try{const e=await this.#e.getBlockNumber();if(this.#r===-2){this.#r=e;return}if(e!==this.#r){for(let n=this.#r+1;n<=e;n++){if(this.#t==null)return;await this.#e.emit("block",n)}this.#r=e}}catch{}this.#t!=null&&(this.#t=this.#e._setTimeout(this.#s.bind(this),this.#n))}start(){this.#t||(this.#t=this.#e._setTimeout(this.#s.bind(this),this.#n),this.#s())}stop(){this.#t&&(this.#e._clearTimeout(this.#t),this.#t=null)}pause(e){this.stop(),e&&(this.#r=-2)}resume(){this.start()}}class jo{#e;#t;#n;constructor(e){this.#e=e,this.#n=!1,this.#t=n=>{this._poll(n,this.#e)}}async _poll(e,n){throw new Error("sub-classes must override this")}start(){this.#n||(this.#n=!0,this.#t(-2),this.#e.on("block",this.#t))}stop(){this.#n&&(this.#n=!1,this.#e.off("block",this.#t))}pause(e){this.stop()}resume(){this.start()}}class zy extends jo{#e;#t;constructor(e,n){super(e),this.#e=n,this.#t=-2}pause(e){e&&(this.#t=-2),super.pause(e)}async _poll(e,n){const r=await n.getBlock(this.#e);r!=null&&(this.#t===-2?this.#t=r.number:r.number>this.#t&&(n.emit(this.#e,r.number),this.#t=r.number))}}class Gy extends jo{#e;constructor(e,n){super(e),this.#e=Xa(n)}async _poll(e,n){throw new Error("@TODO")}}class Vy extends jo{#e;constructor(e,n){super(e),this.#e=n}async _poll(e,n){const r=await n.getTransactionReceipt(this.#e);r&&n.emit(this.#e,r)}}class Zo{#e;#t;#n;#r;#s;constructor(e,n){this.#e=e,this.#t=Xa(n),this.#n=this.#a.bind(this),this.#r=!1,this.#s=-2}async#a(e){if(this.#s===-2)return;const n=Xa(this.#t);n.fromBlock=this.#s+1,n.toBlock=e;const r=await this.#e.getLogs(n);if(r.length===0){this.#s<e-60&&(this.#s=e-60);return}for(const s of r)this.#e.emit(this.#t,s),this.#s=s.blockNumber}start(){this.#r||(this.#r=!0,this.#s===-2&&this.#e.getBlockNumber().then(e=>{this.#s=e}),this.#e.on("block",this.#n))}stop(){this.#r&&(this.#r=!1,this.#e.off("block",this.#n))}pause(e){this.stop(),e&&(this.#s=-2)}resume(){this.start()}}const qy=BigInt(2),Ky=10;function ks(t){return t&&typeof t.then=="function"}function Is(t,e){return t+":"+JSON.stringify(e,(n,r)=>{if(r==null)return"null";if(typeof r=="bigint")return`bigint:${r.toString()}`;if(typeof r=="string")return r.toLowerCase();if(typeof r=="object"&&!Array.isArray(r)){const s=Object.keys(r);return s.sort(),s.reduce((i,a)=>(i[a]=r[a],i),{})}return r})}class Rd{name;constructor(e){ee(this,{name:e})}start(){}stop(){}pause(e){}resume(){}}function Wy(t){return JSON.parse(JSON.stringify(t))}function eo(t){return t=Array.from(new Set(t).values()),t.sort(),t}async function ua(t,e){if(t==null)throw new Error("invalid event");if(Array.isArray(t)&&(t={topics:t}),typeof t=="string")switch(t){case"block":case"debug":case"error":case"finalized":case"network":case"pending":case"safe":return{type:t,tag:t}}if(Ee(t,32)){const n=t.toLowerCase();return{type:"transaction",tag:Is("tx",{hash:n}),hash:n}}if(t.orphan){const n=t;return{type:"orphan",tag:Is("orphan",n),filter:Wy(n)}}if(t.address||t.topics){const n=t,r={topics:(n.topics||[]).map(s=>s==null?null:Array.isArray(s)?eo(s.map(i=>i.toLowerCase())):s.toLowerCase())};if(n.address){const s=[],i=[],a=o=>{Ee(o)?s.push(o):i.push((async()=>{s.push(await st(o,e))})())};Array.isArray(n.address)?n.address.forEach(a):a(n.address),i.length&&await Promise.all(i),r.address=eo(s.map(o=>o.toLowerCase()))}return{filter:r,tag:Is("event",r),type:"event"}}w(!1,"unknown ProviderEvent","event",t)}function da(){return new Date().getTime()}const Qy={cacheTimeout:250,pollingInterval:4e3};class jy{#e;#t;#n;#r;#s;#a;#i;#o;#u;#l;#b;#p;constructor(e,n){if(this.#p=Object.assign({},Qy,n||{}),e==="any")this.#a=!0,this.#s=null;else if(e){const r=_t.from(e);this.#a=!1,this.#s=Promise.resolve(r),setTimeout(()=>{this.emit("network",r,null)},0)}else this.#a=!1,this.#s=null;this.#o=-1,this.#i=new Map,this.#e=new Map,this.#t=new Map,this.#n=null,this.#r=!1,this.#u=1,this.#l=new Map,this.#b=!1}get pollingInterval(){return this.#p.pollingInterval}get provider(){return this}get plugins(){return Array.from(this.#t.values())}attachPlugin(e){if(this.#t.get(e.name))throw new Error(`cannot replace existing plugin: ${e.name} `);return this.#t.set(e.name,e.connect(this)),this}getPlugin(e){return this.#t.get(e)||null}get disableCcipRead(){return this.#b}set disableCcipRead(e){this.#b=!!e}async#c(e){const n=this.#p.cacheTimeout;if(n<0)return await this._perform(e);const r=Is(e.method,e);let s=this.#i.get(r);return s||(s=this._perform(e),this.#i.set(r,s),setTimeout(()=>{this.#i.get(r)===s&&this.#i.delete(r)},n)),await s}async ccipReadFetch(e,n,r){if(this.disableCcipRead||r.length===0||e.to==null)return null;const s=e.to.toLowerCase(),i=n.toLowerCase(),a=[];for(let o=0;o<r.length;o++){const c=r[o],l=c.replace("{sender}",s).replace("{data}",i),f=new ln(l);c.indexOf("{data}")===-1&&(f.body={data:i,sender:s}),this.emit("debug",{action:"sendCcipReadFetchRequest",request:f,index:o,urls:r});let h="unknown error",p;try{p=await f.send()}catch(_){a.push(_.message),this.emit("debug",{action:"receiveCcipReadFetchError",request:f,result:{error:_}});continue}try{const _=p.bodyJson;if(_.data)return this.emit("debug",{action:"receiveCcipReadFetchResult",request:f,result:_}),_.data;_.message&&(h=_.message),this.emit("debug",{action:"receiveCcipReadFetchError",request:f,result:_})}catch{}O(p.statusCode<400||p.statusCode>=500,`response not found during CCIP fetch: ${h}`,"OFFCHAIN_FAULT",{reason:"404_MISSING_RESOURCE",transaction:e,info:{url:c,errorMessage:h}}),a.push(h)}O(!1,`error encountered during CCIP fetch: ${a.map(o=>JSON.stringify(o)).join(", ")}`,"OFFCHAIN_FAULT",{reason:"500_SERVER_ERROR",transaction:e,info:{urls:r,errorMessages:a}})}_wrapBlock(e,n){return new by(Ty(e),this)}_wrapLog(e,n){return new ts(Ry(e),this)}_wrapTransactionReceipt(e,n){return new md(Oy(e),this)}_wrapTransactionResponse(e,n){return new ns(Bd(e),this)}_detectNetwork(){O(!1,"sub-classes must implement this","UNSUPPORTED_OPERATION",{operation:"_detectNetwork"})}async _perform(e){O(!1,`unsupported method: ${e.method}`,"UNSUPPORTED_OPERATION",{operation:e.method,info:e})}async getBlockNumber(){const e=se(await this.#c({method:"getBlockNumber"}),"%response");return this.#o>=0&&(this.#o=e),e}_getAddress(e){return st(e,this)}_getBlockTag(e){if(e==null)return"latest";switch(e){case"earliest":return"0x0";case"finalized":case"latest":case"pending":case"safe":return e}if(Ee(e))return Ee(e,32)?e:Pr(e);if(typeof e=="bigint"&&(e=se(e,"blockTag")),typeof e=="number")return e>=0?Pr(e):this.#o>=0?Pr(this.#o+e):this.getBlockNumber().then(n=>Pr(n+e));w(!1,"invalid blockTag","blockTag",e)}_getFilter(e){const n=(e.topics||[]).map(c=>c==null?null:Array.isArray(c)?eo(c.map(l=>l.toLowerCase())):c.toLowerCase()),r="blockHash"in e?e.blockHash:void 0,s=(c,l,f)=>{let h;switch(c.length){case 0:break;case 1:h=c[0];break;default:c.sort(),h=c}if(r&&(l!=null||f!=null))throw new Error("invalid filter");const p={};return h&&(p.address=h),n.length&&(p.topics=n),l&&(p.fromBlock=l),f&&(p.toBlock=f),r&&(p.blockHash=r),p};let i=[];if(e.address)if(Array.isArray(e.address))for(const c of e.address)i.push(this._getAddress(c));else i.push(this._getAddress(e.address));let a;"fromBlock"in e&&(a=this._getBlockTag(e.fromBlock));let o;return"toBlock"in e&&(o=this._getBlockTag(e.toBlock)),i.filter(c=>typeof c!="string").length||a!=null&&typeof a!="string"||o!=null&&typeof o!="string"?Promise.all([Promise.all(i),a,o]).then(c=>s(c[0],c[1],c[2])):s(i,a,o)}_getTransactionRequest(e){const n=ei(e),r=[];if(["to","from"].forEach(s=>{if(n[s]==null)return;const i=st(n[s],this);ks(i)?r.push(async function(){n[s]=await i}()):n[s]=i}),n.blockTag!=null){const s=this._getBlockTag(n.blockTag);ks(s)?r.push(async function(){n.blockTag=await s}()):n.blockTag=s}return r.length?async function(){return await Promise.all(r),n}():n}async getNetwork(){if(this.#s==null){const s=(async()=>{try{const i=await this._detectNetwork();return this.emit("network",i,null),i}catch(i){throw this.#s===s&&(this.#s=null),i}})();return this.#s=s,(await s).clone()}const e=this.#s,[n,r]=await Promise.all([e,this._detectNetwork()]);return n.chainId!==r.chainId&&(this.#a?(this.emit("network",r,n),this.#s===e&&(this.#s=Promise.resolve(r))):O(!1,`network changed: ${n.chainId} => ${r.chainId} `,"NETWORK_ERROR",{event:"changed"})),n.clone()}async getFeeData(){const e=await this.getNetwork(),n=async()=>{const{_block:s,gasPrice:i,priorityFee:a}=await Xe({_block:this.#_("latest",!1),gasPrice:(async()=>{try{const f=await this.#c({method:"getGasPrice"});return X(f,"%response")}catch{}return null})(),priorityFee:(async()=>{try{const f=await this.#c({method:"getPriorityFee"});return X(f,"%response")}catch{}return null})()});let o=null,c=null;const l=this._wrapBlock(s,e);return l&&l.baseFeePerGas&&(c=a??BigInt("1000000000"),o=l.baseFeePerGas*qy+c),new cl(i,o,c)},r=e.getPlugin("org.ethers.plugins.network.FetchUrlFeeDataPlugin");if(r){const s=new ln(r.url),i=await r.processFunc(n,this,s);return new cl(i.gasPrice,i.maxFeePerGas,i.maxPriorityFeePerGas)}return await n()}async estimateGas(e){let n=this._getTransactionRequest(e);return ks(n)&&(n=await n),X(await this.#c({method:"estimateGas",transaction:n}),"%response")}async#f(e,n,r){O(r<Ky,"CCIP read exceeded maximum redirections","OFFCHAIN_FAULT",{reason:"TOO_MANY_REDIRECTS",transaction:Object.assign({},e,{blockTag:n,enableCcipRead:!0})});const s=ei(e);try{return J(await this._perform({method:"call",transaction:s,blockTag:n}))}catch(i){if(!this.disableCcipRead&&vo(i)&&i.data&&r>=0&&n==="latest"&&s.to!=null&&Te(i.data,0,4)==="0x556f1830"){const a=i.data,o=await st(s.to,this);let c;try{c=Xy(Te(i.data,4))}catch(h){O(!1,h.message,"OFFCHAIN_FAULT",{reason:"BAD_DATA",transaction:s,info:{data:a}})}O(c.sender.toLowerCase()===o.toLowerCase(),"CCIP Read sender mismatch","CALL_EXCEPTION",{action:"call",data:a,reason:"OffchainLookup",transaction:s,invocation:null,revert:{signature:"OffchainLookup(address,string[],bytes,bytes4,bytes)",name:"OffchainLookup",args:c.errorArgs}});const l=await this.ccipReadFetch(s,c.calldata,c.urls);O(l!=null,"CCIP Read failed to fetch data","OFFCHAIN_FAULT",{reason:"FETCH_FAILED",transaction:s,info:{data:i.data,errorArgs:c.errorArgs}});const f={to:o,data:Ne([c.selector,Yy([l,c.extraData])])};this.emit("debug",{action:"sendCcipReadCall",transaction:f});try{const h=await this.#f(f,n,r+1);return this.emit("debug",{action:"receiveCcipReadCallResult",transaction:Object.assign({},f),result:h}),h}catch(h){throw this.emit("debug",{action:"receiveCcipReadCallError",transaction:Object.assign({},f),error:h}),h}}throw i}}async#d(e){const{value:n}=await Xe({network:this.getNetwork(),value:e});return n}async call(e){const{tx:n,blockTag:r}=await Xe({tx:this._getTransactionRequest(e),blockTag:this._getBlockTag(e.blockTag)});return await this.#d(this.#f(n,r,e.enableCcipRead?0:-1))}async#h(e,n,r){let s=this._getAddress(n),i=this._getBlockTag(r);return(typeof s!="string"||typeof i!="string")&&([s,i]=await Promise.all([s,i])),await this.#d(this.#c(Object.assign(e,{address:s,blockTag:i})))}async getBalance(e,n){return X(await this.#h({method:"getBalance"},e,n),"%response")}async getTransactionCount(e,n){return se(await this.#h({method:"getTransactionCount"},e,n),"%response")}async getCode(e,n){return J(await this.#h({method:"getCode"},e,n))}async getStorage(e,n,r){const s=X(n,"position");return J(await this.#h({method:"getStorage",position:s},e,r))}async broadcastTransaction(e){const{blockNumber:n,hash:r,network:s}=await Xe({blockNumber:this.getBlockNumber(),hash:this._perform({method:"broadcastTransaction",signedTransaction:e}),network:this.getNetwork()}),i=Nt.from(e);if(i.hash!==r)throw new Error("@TODO: the returned hash did not match");return this._wrapTransactionResponse(i,s).replaceableTransaction(n)}async#_(e,n){if(Ee(e,32))return await this.#c({method:"getBlock",blockHash:e,includeTransactions:n});let r=this._getBlockTag(e);return typeof r!="string"&&(r=await r),await this.#c({method:"getBlock",blockTag:r,includeTransactions:n})}async getBlock(e,n){const{network:r,params:s}=await Xe({network:this.getNetwork(),params:this.#_(e,!!n)});return s==null?null:this._wrapBlock(s,r)}async getTransaction(e){const{network:n,params:r}=await Xe({network:this.getNetwork(),params:this.#c({method:"getTransaction",hash:e})});return r==null?null:this._wrapTransactionResponse(r,n)}async getTransactionReceipt(e){const{network:n,params:r}=await Xe({network:this.getNetwork(),params:this.#c({method:"getTransactionReceipt",hash:e})});if(r==null)return null;if(r.gasPrice==null&&r.effectiveGasPrice==null){const s=await this.#c({method:"getTransaction",hash:e});if(s==null)throw new Error("report this; could not find tx or effectiveGasPrice");r.effectiveGasPrice=s.gasPrice}return this._wrapTransactionReceipt(r,n)}async getTransactionResult(e){const{result:n}=await Xe({network:this.getNetwork(),result:this.#c({method:"getTransactionResult",hash:e})});return n==null?null:J(n)}async getLogs(e){let n=this._getFilter(e);ks(n)&&(n=await n);const{network:r,params:s}=await Xe({network:this.getNetwork(),params:this.#c({method:"getLogs",filter:n})});return s.map(i=>this._wrapLog(i,r))}_getProvider(e){O(!1,"provider cannot connect to target network","UNSUPPORTED_OPERATION",{operation:"_getProvider()"})}async getResolver(e){return await Ur.fromName(this,e)}async getAvatar(e){const n=await this.getResolver(e);return n?await n.getAvatar():null}async resolveName(e){const n=await this.getResolver(e);return n?await n.getAddress():null}async lookupAddress(e){e=_e(e);const n=Ja(e.substring(2).toLowerCase()+".addr.reverse");try{const r=await Ur.getEnsAddress(this),i=await new Dr(r,["function resolver(bytes32) view returns (address)"],this).resolver(n);if(i==null||i===O0)return null;const o=await new Dr(i,["function name(bytes32) view returns (string)"],this).name(n);return await this.resolveName(o)!==e?null:o}catch(r){if($e(r,"BAD_DATA")&&r.value==="0x"||$e(r,"CALL_EXCEPTION"))return null;throw r}return null}async waitForTransaction(e,n,r){const s=n??1;return s===0?this.getTransactionReceipt(e):new Promise(async(i,a)=>{let o=null;const c=async l=>{try{const f=await this.getTransactionReceipt(e);if(f!=null&&l-f.blockNumber+1>=s){i(f),o&&(clearTimeout(o),o=null);return}}catch(f){console.log("EEE",f)}this.once("block",c)};r!=null&&(o=setTimeout(()=>{o!=null&&(o=null,this.off("block",c),a(Fe("timeout","TIMEOUT",{reason:"timeout"})))},r)),c(await this.getBlockNumber())})}async waitForBlock(e){O(!1,"not implemented yet","NOT_IMPLEMENTED",{operation:"waitForBlock"})}_clearTimeout(e){const n=this.#l.get(e);n&&(n.timer&&clearTimeout(n.timer),this.#l.delete(e))}_setTimeout(e,n){n==null&&(n=0);const r=this.#u++,s=()=>{this.#l.delete(r),e()};if(this.paused)this.#l.set(r,{timer:null,func:s,time:n});else{const i=setTimeout(s,n);this.#l.set(r,{timer:i,func:s,time:da()})}return r}_forEachSubscriber(e){for(const n of this.#e.values())e(n.subscriber)}_getSubscriber(e){switch(e.type){case"debug":case"error":case"network":return new Rd(e.type);case"block":{const n=new My(this);return n.pollingInterval=this.pollingInterval,n}case"safe":case"finalized":return new zy(this,e.type);case"event":return new Zo(this,e.filter);case"transaction":return new Vy(this,e.hash);case"orphan":return new Gy(this,e.filter)}throw new Error(`unsupported event: ${e.type}`)}_recoverSubscriber(e,n){for(const r of this.#e.values())if(r.subscriber===e){r.started&&r.subscriber.stop(),r.subscriber=n,r.started&&n.start(),this.#n!=null&&n.pause(this.#n);break}}async#m(e,n){let r=await ua(e,this);return r.type==="event"&&n&&n.length>0&&n[0].removed===!0&&(r=await ua({orphan:"drop-log",log:n[0]},this)),this.#e.get(r.tag)||null}async#g(e){const n=await ua(e,this),r=n.tag;let s=this.#e.get(r);return s||(s={subscriber:this._getSubscriber(n),tag:r,addressableMap:new WeakMap,nameMap:new Map,started:!1,listeners:[]},this.#e.set(r,s)),s}async on(e,n){const r=await this.#g(e);return r.listeners.push({listener:n,once:!1}),r.started||(r.subscriber.start(),r.started=!0,this.#n!=null&&r.subscriber.pause(this.#n)),this}async once(e,n){const r=await this.#g(e);return r.listeners.push({listener:n,once:!0}),r.started||(r.subscriber.start(),r.started=!0,this.#n!=null&&r.subscriber.pause(this.#n)),this}async emit(e,...n){const r=await this.#m(e,n);if(!r||r.listeners.length===0)return!1;const s=r.listeners.length;return r.listeners=r.listeners.filter(({listener:i,once:a})=>{const o=new jf(this,a?null:i,e);try{i.call(this,...n,o)}catch{}return!a}),r.listeners.length===0&&(r.started&&r.subscriber.stop(),this.#e.delete(r.tag)),s>0}async listenerCount(e){if(e){const r=await this.#m(e);return r?r.listeners.length:0}let n=0;for(const{listeners:r}of this.#e.values())n+=r.length;return n}async listeners(e){if(e){const r=await this.#m(e);return r?r.listeners.map(({listener:s})=>s):[]}let n=[];for(const{listeners:r}of this.#e.values())n=n.concat(r.map(({listener:s})=>s));return n}async off(e,n){const r=await this.#m(e);if(!r)return this;if(n){const s=r.listeners.map(({listener:i})=>i).indexOf(n);s>=0&&r.listeners.splice(s,1)}return(!n||r.listeners.length===0)&&(r.started&&r.subscriber.stop(),this.#e.delete(r.tag)),this}async removeAllListeners(e){if(e){const{tag:n,started:r,subscriber:s}=await this.#g(e);r&&s.stop(),this.#e.delete(n)}else for(const[n,{started:r,subscriber:s}]of this.#e)r&&s.stop(),this.#e.delete(n);return this}async addListener(e,n){return await this.on(e,n)}async removeListener(e,n){return this.off(e,n)}get destroyed(){return this.#r}destroy(){this.removeAllListeners();for(const e of this.#l.keys())this._clearTimeout(e);this.#r=!0}get paused(){return this.#n!=null}set paused(e){!!e!==this.paused&&(this.paused?this.resume():this.pause(!1))}pause(e){if(this.#o=-1,this.#n!=null){if(this.#n==!!e)return;O(!1,"cannot change pause type; resume first","UNSUPPORTED_OPERATION",{operation:"pause"})}this._forEachSubscriber(n=>n.pause(e)),this.#n=!!e;for(const n of this.#l.values())n.timer&&clearTimeout(n.timer),n.time=da()-n.time}resume(){if(this.#n!=null){this._forEachSubscriber(e=>e.resume()),this.#n=null;for(const e of this.#l.values()){let n=e.time;n<0&&(n=0),e.time=da(),setTimeout(e.func,n)}}}}function Zy(t,e){try{const n=to(t,e);if(n)return Ws(n)}catch{}return null}function to(t,e){if(t==="0x")return null;try{const n=se(Te(t,e,e+32)),r=se(Te(t,n,n+32));return Te(t,n+32,n+32+r)}catch{}return null}function _l(t){const e=nt(t);if(e.length>32)throw new Error("internal; should not happen");const n=new Uint8Array(32);return n.set(e,32-e.length),n}function Jy(t){if(t.length%32===0)return t;const e=new Uint8Array(Math.ceil(t.length/32)*32);return e.set(t),e}const $y=new Uint8Array([]);function Yy(t){const e=[];let n=0;for(let r=0;r<t.length;r++)e.push($y),n+=32;for(let r=0;r<t.length;r++){const s=ce(t[r]);e[r]=_l(n),e.push(_l(s.length)),e.push(Jy(s)),n+=32+Math.ceil(s.length/32)*32}return Ne(e)}const ml="0x0000000000000000000000000000000000000000000000000000000000000000";function Xy(t){const e={sender:"",urls:[],calldata:"",selector:"",extraData:"",errorArgs:[]};O(Ir(t)>=5*32,"insufficient OffchainLookup data","OFFCHAIN_FAULT",{reason:"insufficient OffchainLookup data"});const n=Te(t,0,32);O(Te(n,0,12)===Te(ml,0,12),"corrupt OffchainLookup sender","OFFCHAIN_FAULT",{reason:"corrupt OffchainLookup sender"}),e.sender=Te(n,12);try{const r=[],s=se(Te(t,32,64)),i=se(Te(t,s,s+32)),a=Te(t,s+32);for(let o=0;o<i;o++){const c=Zy(a,o*32);if(c==null)throw new Error("abort");r.push(c)}e.urls=r}catch{O(!1,"corrupt OffchainLookup urls","OFFCHAIN_FAULT",{reason:"corrupt OffchainLookup urls"})}try{const r=to(t,64);if(r==null)throw new Error("abort");e.calldata=r}catch{O(!1,"corrupt OffchainLookup calldata","OFFCHAIN_FAULT",{reason:"corrupt OffchainLookup calldata"})}O(Te(t,100,128)===Te(ml,0,28),"corrupt OffchainLookup callbaackSelector","OFFCHAIN_FAULT",{reason:"corrupt OffchainLookup callbaackSelector"}),e.selector=Te(t,96,100);try{const r=to(t,128);if(r==null)throw new Error("abort");e.extraData=r}catch{O(!1,"corrupt OffchainLookup extraData","OFFCHAIN_FAULT",{reason:"corrupt OffchainLookup extraData"})}return e.errorArgs="sender,urls,calldata,selector,extraData".split(/,/).map(r=>e[r]),e}function Er(t,e){if(t.provider)return t.provider;O(!1,"missing provider","UNSUPPORTED_OPERATION",{operation:e})}async function gl(t,e){let n=ei(e);if(n.to!=null&&(n.to=st(n.to,t)),n.from!=null){const r=n.from;n.from=Promise.all([t.getAddress(),st(r,t)]).then(([s,i])=>(w(s.toLowerCase()===i.toLowerCase(),"transaction from mismatch","tx.from",i),s))}else n.from=t.getAddress();return await Xe(n)}class e3{provider;constructor(e){ee(this,{provider:e||null})}async getNonce(e){return Er(this,"getTransactionCount").getTransactionCount(await this.getAddress(),e)}async populateCall(e){return await gl(this,e)}async populateTransaction(e){const n=Er(this,"populateTransaction"),r=await gl(this,e);r.nonce==null&&(r.nonce=await this.getNonce("pending")),r.gasLimit==null&&(r.gasLimit=await this.estimateGas(r));const s=await this.provider.getNetwork();if(r.chainId!=null){const a=X(r.chainId);w(a===s.chainId,"transaction chainId mismatch","tx.chainId",e.chainId)}else r.chainId=s.chainId;const i=r.maxFeePerGas!=null||r.maxPriorityFeePerGas!=null;if(r.gasPrice!=null&&(r.type===2||i)?w(!1,"eip-1559 transaction do not support gasPrice","tx",e):(r.type===0||r.type===1)&&i&&w(!1,"pre-eip-1559 transaction do not support maxFeePerGas/maxPriorityFeePerGas","tx",e),(r.type===2||r.type==null)&&r.maxFeePerGas!=null&&r.maxPriorityFeePerGas!=null)r.type=2;else if(r.type===0||r.type===1){const a=await n.getFeeData();O(a.gasPrice!=null,"network does not support gasPrice","UNSUPPORTED_OPERATION",{operation:"getGasPrice"}),r.gasPrice==null&&(r.gasPrice=a.gasPrice)}else{const a=await n.getFeeData();if(r.type==null)if(a.maxFeePerGas!=null&&a.maxPriorityFeePerGas!=null)if(r.type=2,r.gasPrice!=null){const o=r.gasPrice;delete r.gasPrice,r.maxFeePerGas=o,r.maxPriorityFeePerGas=o}else r.maxFeePerGas==null&&(r.maxFeePerGas=a.maxFeePerGas),r.maxPriorityFeePerGas==null&&(r.maxPriorityFeePerGas=a.maxPriorityFeePerGas);else a.gasPrice!=null?(O(!i,"network does not support EIP-1559","UNSUPPORTED_OPERATION",{operation:"populateTransaction"}),r.gasPrice==null&&(r.gasPrice=a.gasPrice),r.type=0):O(!1,"failed to get consistent fee data","UNSUPPORTED_OPERATION",{operation:"signer.getFeeData"});else(r.type===2||r.type===3)&&(r.maxFeePerGas==null&&(r.maxFeePerGas=a.maxFeePerGas),r.maxPriorityFeePerGas==null&&(r.maxPriorityFeePerGas=a.maxPriorityFeePerGas))}return await Xe(r)}async estimateGas(e){return Er(this,"estimateGas").estimateGas(await this.populateCall(e))}async call(e){return Er(this,"call").call(await this.populateCall(e))}async resolveName(e){return await Er(this,"resolveName").resolveName(e)}async sendTransaction(e){const n=Er(this,"sendTransaction"),r=await this.populateTransaction(e);delete r.from;const s=Nt.from(r);return await n.broadcastTransaction(await this.signTransaction(s))}}function t3(t){return JSON.parse(JSON.stringify(t))}class Fd{#e;#t;#n;#r;#s;#a;constructor(e){this.#e=e,this.#t=null,this.#n=this.#i.bind(this),this.#r=!1,this.#s=null,this.#a=!1}_subscribe(e){throw new Error("subclasses must override this")}_emitResults(e,n){throw new Error("subclasses must override this")}_recover(e){throw new Error("subclasses must override this")}async#i(e){try{this.#t==null&&(this.#t=this._subscribe(this.#e));let n=null;try{n=await this.#t}catch(i){if(!$e(i,"UNSUPPORTED_OPERATION")||i.operation!=="eth_newFilter")throw i}if(n==null){this.#t=null,this.#e._recoverSubscriber(this,this._recover(this.#e));return}const r=await this.#e.getNetwork();if(this.#s||(this.#s=r),this.#s.chainId!==r.chainId)throw new Error("chaid changed");if(this.#a)return;const s=await this.#e.send("eth_getFilterChanges",[n]);await this._emitResults(this.#e,s)}catch(n){console.log("@TODO",n)}this.#e.once("block",this.#n)}#o(){const e=this.#t;e&&(this.#t=null,e.then(n=>{this.#e.destroyed||this.#e.send("eth_uninstallFilter",[n])}))}start(){this.#r||(this.#r=!0,this.#i(-2))}stop(){this.#r&&(this.#r=!1,this.#a=!0,this.#o(),this.#e.off("block",this.#n))}pause(e){e&&this.#o(),this.#e.off("block",this.#n)}resume(){this.start()}}class n3 extends Fd{#e;constructor(e,n){super(e),this.#e=t3(n)}_recover(e){return new Zo(e,this.#e)}async _subscribe(e){return await e.send("eth_newFilter",[this.#e])}async _emitResults(e,n){for(const r of n)e.emit(this.#e,e._wrapLog(r,e._network))}}class r3 extends Fd{async _subscribe(e){return await e.send("eth_newPendingTransactionFilter",[])}async _emitResults(e,n){for(const r of n)e.emit("pending",r)}}const s3="bigint,boolean,function,number,string,symbol".split(/,/g);function Ns(t){if(t==null||s3.indexOf(typeof t)>=0||typeof t.getAddress=="function")return t;if(Array.isArray(t))return t.map(Ns);if(typeof t=="object")return Object.keys(t).reduce((e,n)=>(e[n]=t[n],e),{});throw new Error(`should not happen: ${t} (${typeof t})`)}function i3(t){return new Promise(e=>{setTimeout(e,t)})}function Ar(t){return t&&t.toLowerCase()}function yl(t){return t&&typeof t.pollingInterval=="number"}const Td={polling:!1,staticNetwork:null,batchStallTime:10,batchMaxSize:1<<20,batchMaxCount:100,cacheTimeout:250,pollingInterval:4e3};class ha extends e3{address;constructor(e,n){super(e),n=_e(n),ee(this,{address:n})}connect(e){O(!1,"cannot reconnect JsonRpcSigner","UNSUPPORTED_OPERATION",{operation:"signer.connect"})}async getAddress(){return this.address}async populateTransaction(e){return await this.populateCall(e)}async sendUncheckedTransaction(e){const n=Ns(e),r=[];if(n.from){const i=n.from;r.push((async()=>{const a=await st(i,this.provider);w(a!=null&&a.toLowerCase()===this.address.toLowerCase(),"from address mismatch","transaction",e),n.from=a})())}else n.from=this.address;if(n.gasLimit==null&&r.push((async()=>{n.gasLimit=await this.provider.estimateGas({...n,from:this.address})})()),n.to!=null){const i=n.to;r.push((async()=>{n.to=await st(i,this.provider)})())}r.length&&await Promise.all(r);const s=this.provider.getRpcTransaction(n);return this.provider.send("eth_sendTransaction",[s])}async sendTransaction(e){const n=await this.provider.getBlockNumber(),r=await this.sendUncheckedTransaction(e);return await new Promise((s,i)=>{const a=[1e3,100];let o=0;const c=async()=>{try{const l=await this.provider.getTransaction(r);if(l!=null){s(l.replaceableTransaction(n));return}}catch(l){if($e(l,"CANCELLED")||$e(l,"BAD_DATA")||$e(l,"NETWORK_ERROR")||$e(l,"UNSUPPORTED_OPERATION")){l.info==null&&(l.info={}),l.info.sendTransactionHash=r,i(l);return}if($e(l,"INVALID_ARGUMENT")&&(o++,l.info==null&&(l.info={}),l.info.sendTransactionHash=r,o>10)){i(l);return}this.provider.emit("error",Fe("failed to fetch transation after sending (will try again)","UNKNOWN_ERROR",{error:l}))}this.provider._setTimeout(()=>{c()},a.pop()||4e3)};c()})}async signTransaction(e){const n=Ns(e);if(n.from){const s=await st(n.from,this.provider);w(s!=null&&s.toLowerCase()===this.address.toLowerCase(),"from address mismatch","transaction",e),n.from=s}else n.from=this.address;const r=this.provider.getRpcTransaction(n);return await this.provider.send("eth_signTransaction",[r])}async signMessage(e){const n=typeof e=="string"?an(e):e;return await this.provider.send("personal_sign",[J(n),this.address.toLowerCase()])}async signTypedData(e,n,r){const s=Ns(r),i=await ht.resolveNames(e,n,s,async a=>{const o=await st(a);return w(o!=null,"TypedData does not support null address","value",a),o});return await this.provider.send("eth_signTypedData_v4",[this.address.toLowerCase(),JSON.stringify(ht.getPayload(i.domain,n,i.value))])}async unlock(e){return this.provider.send("personal_unlockAccount",[this.address.toLowerCase(),e,null])}async _legacySignMessage(e){const n=typeof e=="string"?an(e):e;return await this.provider.send("eth_sign",[this.address.toLowerCase(),J(n)])}}class a3 extends jy{#e;#t;#n;#r;#s;#a;#i;#o(){if(this.#r)return;const e=this._getOption("batchMaxCount")===1?0:this._getOption("batchStallTime");this.#r=setTimeout(()=>{this.#r=null;const n=this.#n;for(this.#n=[];n.length;){const r=[n.shift()];for(;n.length&&r.length!==this.#e.batchMaxCount;)if(r.push(n.shift()),JSON.stringify(r.map(i=>i.payload)).length>this.#e.batchMaxSize){n.unshift(r.pop());break}(async()=>{const s=r.length===1?r[0].payload:r.map(i=>i.payload);this.emit("debug",{action:"sendRpcPayload",payload:s});try{const i=await this._send(s);this.emit("debug",{action:"receiveRpcResult",result:i});for(const{resolve:a,reject:o,payload:c}of r){if(this.destroyed){o(Fe("provider destroyed; cancelled request","UNSUPPORTED_OPERATION",{operation:c.method}));continue}const l=i.filter(f=>f.id===c.id)[0];if(l==null){const f=Fe("missing response for request","BAD_DATA",{value:i,info:{payload:c}});this.emit("error",f),o(f);continue}if("error"in l){o(this.getRpcError(c,l));continue}a(l.result)}}catch(i){this.emit("debug",{action:"receiveRpcError",error:i});for(const{reject:a}of r)a(i)}})()}},e)}constructor(e,n){super(e,n),this.#t=1,this.#e=Object.assign({},Td,n||{}),this.#n=[],this.#r=null,this.#a=null,this.#i=null;{let s=null;const i=new Promise(a=>{s=a});this.#s={promise:i,resolve:s}}const r=this._getOption("staticNetwork");typeof r=="boolean"?(w(!r||e!=="any","staticNetwork cannot be used on special network 'any'","options",n),r&&e!=null&&(this.#a=_t.from(e))):r&&(w(e==null||r.matches(e),"staticNetwork MUST match network object","options",n),this.#a=r)}_getOption(e){return this.#e[e]}get _network(){return O(this.#a,"network is not available yet","NETWORK_ERROR"),this.#a}async _perform(e){if(e.method==="call"||e.method==="estimateGas"){let r=e.transaction;if(r&&r.type!=null&&X(r.type)&&r.maxFeePerGas==null&&r.maxPriorityFeePerGas==null){const s=await this.getFeeData();s.maxFeePerGas==null&&s.maxPriorityFeePerGas==null&&(e=Object.assign({},e,{transaction:Object.assign({},r,{type:void 0})}))}}const n=this.getRpcRequest(e);return n!=null?await this.send(n.method,n.args):super._perform(e)}async _detectNetwork(){const e=this._getOption("staticNetwork");if(e)if(e===!0){if(this.#a)return this.#a}else return e;return this.#i?await this.#i:this.ready?(this.#i=(async()=>{try{const n=_t.from(X(await this.send("eth_chainId",[])));return this.#i=null,n}catch(n){throw this.#i=null,n}})(),await this.#i):(this.#i=(async()=>{const n={id:this.#t++,method:"eth_chainId",params:[],jsonrpc:"2.0"};this.emit("debug",{action:"sendRpcPayload",payload:n});let r;try{r=(await this._send(n))[0],this.#i=null}catch(s){throw this.#i=null,this.emit("debug",{action:"receiveRpcError",error:s}),s}if(this.emit("debug",{action:"receiveRpcResult",result:r}),"result"in r)return _t.from(X(r.result));throw this.getRpcError(n,r)})(),await this.#i)}_start(){this.#s==null||this.#s.resolve==null||(this.#s.resolve(),this.#s=null,(async()=>{for(;this.#a==null&&!this.destroyed;)try{this.#a=await this._detectNetwork()}catch(e){if(this.destroyed)break;console.log("JsonRpcProvider failed to detect network and cannot start up; retry in 1s (perhaps the URL is wrong or the node is not started)"),this.emit("error",Fe("failed to bootstrap network detection","NETWORK_ERROR",{event:"initial-network-discovery",info:{error:e}})),await i3(1e3)}this.#o()})())}async _waitUntilReady(){if(this.#s!=null)return await this.#s.promise}_getSubscriber(e){return e.type==="pending"?new r3(this):e.type==="event"?this._getOption("polling")?new Zo(this,e.filter):new n3(this,e.filter):e.type==="orphan"&&e.filter.orphan==="drop-log"?new Rd("orphan"):super._getSubscriber(e)}get ready(){return this.#s==null}getRpcTransaction(e){const n={};return["chainId","gasLimit","gasPrice","type","maxFeePerGas","maxPriorityFeePerGas","nonce","value"].forEach(r=>{if(e[r]==null)return;let s=r;r==="gasLimit"&&(s="gas"),n[s]=Pr(X(e[r],`tx.${r}`))}),["from","to","data"].forEach(r=>{e[r]!=null&&(n[r]=J(e[r]))}),e.accessList&&(n.accessList=fr(e.accessList)),e.blobVersionedHashes&&(n.blobVersionedHashes=e.blobVersionedHashes.map(r=>r.toLowerCase())),n}getRpcRequest(e){switch(e.method){case"chainId":return{method:"eth_chainId",args:[]};case"getBlockNumber":return{method:"eth_blockNumber",args:[]};case"getGasPrice":return{method:"eth_gasPrice",args:[]};case"getPriorityFee":return{method:"eth_maxPriorityFeePerGas",args:[]};case"getBalance":return{method:"eth_getBalance",args:[Ar(e.address),e.blockTag]};case"getTransactionCount":return{method:"eth_getTransactionCount",args:[Ar(e.address),e.blockTag]};case"getCode":return{method:"eth_getCode",args:[Ar(e.address),e.blockTag]};case"getStorage":return{method:"eth_getStorageAt",args:[Ar(e.address),"0x"+e.position.toString(16),e.blockTag]};case"broadcastTransaction":return{method:"eth_sendRawTransaction",args:[e.signedTransaction]};case"getBlock":if("blockTag"in e)return{method:"eth_getBlockByNumber",args:[e.blockTag,!!e.includeTransactions]};if("blockHash"in e)return{method:"eth_getBlockByHash",args:[e.blockHash,!!e.includeTransactions]};break;case"getTransaction":return{method:"eth_getTransactionByHash",args:[e.hash]};case"getTransactionReceipt":return{method:"eth_getTransactionReceipt",args:[e.hash]};case"call":return{method:"eth_call",args:[this.getRpcTransaction(e.transaction),e.blockTag]};case"estimateGas":return{method:"eth_estimateGas",args:[this.getRpcTransaction(e.transaction)]};case"getLogs":return e.filter&&e.filter.address!=null&&(Array.isArray(e.filter.address)?e.filter.address=e.filter.address.map(Ar):e.filter.address=Ar(e.filter.address)),{method:"eth_getLogs",args:[e.filter]}}return null}getRpcError(e,n){const{method:r}=e,{error:s}=n;if(r==="eth_estimateGas"&&s.message){const o=s.message;if(!o.match(/revert/i)&&o.match(/insufficient funds/i))return Fe("insufficient funds","INSUFFICIENT_FUNDS",{transaction:e.params[0],info:{payload:e,error:s}})}if(r==="eth_call"||r==="eth_estimateGas"){const o=no(s),c=Zr.getBuiltinCallException(r==="eth_call"?"call":"estimateGas",e.params[0],o?o.data:null);return c.info={error:s,payload:e},c}const i=JSON.stringify(c3(s));if(typeof s.message=="string"&&s.message.match(/user denied|ethers-user-denied/i))return Fe("user rejected action","ACTION_REJECTED",{action:{eth_sign:"signMessage",personal_sign:"signMessage",eth_signTypedData_v4:"signTypedData",eth_signTransaction:"signTransaction",eth_sendTransaction:"sendTransaction",eth_requestAccounts:"requestAccess",wallet_requestAccounts:"requestAccess"}[r]||"unknown",reason:"rejected",info:{payload:e,error:s}});if(r==="eth_sendRawTransaction"||r==="eth_sendTransaction"){const o=e.params[0];if(i.match(/insufficient funds|base fee exceeds gas limit/i))return Fe("insufficient funds for intrinsic transaction cost","INSUFFICIENT_FUNDS",{transaction:o,info:{error:s}});if(i.match(/nonce/i)&&i.match(/too low/i))return Fe("nonce has already been used","NONCE_EXPIRED",{transaction:o,info:{error:s}});if(i.match(/replacement transaction/i)&&i.match(/underpriced/i))return Fe("replacement fee too low","REPLACEMENT_UNDERPRICED",{transaction:o,info:{error:s}});if(i.match(/only replay-protected/i))return Fe("legacy pre-eip-155 transactions not supported","UNSUPPORTED_OPERATION",{operation:r,info:{transaction:o,info:{error:s}}})}let a=!!i.match(/the method .* does not exist/i);return a||s&&s.details&&s.details.startsWith("Unauthorized method:")&&(a=!0),a?Fe("unsupported operation","UNSUPPORTED_OPERATION",{operation:e.method,info:{error:s,payload:e}}):Fe("could not coalesce error","UNKNOWN_ERROR",{error:s,payload:e})}send(e,n){if(this.destroyed)return Promise.reject(Fe("provider destroyed; cancelled request","UNSUPPORTED_OPERATION",{operation:e}));const r=this.#t++,s=new Promise((i,a)=>{this.#n.push({resolve:i,reject:a,payload:{method:e,params:n,id:r,jsonrpc:"2.0"}})});return this.#o(),s}async getSigner(e){e==null&&(e=0);const n=this.send("eth_accounts",[]);if(typeof e=="number"){const s=await n;if(e>=s.length)throw new Error("no such account");return new ha(this,s[e])}const{accounts:r}=await Xe({network:this.getNetwork(),accounts:n});e=_e(e);for(const s of r)if(_e(s)===e)return new ha(this,e);throw new Error("invalid account")}async listAccounts(){return(await this.send("eth_accounts",[])).map(n=>new ha(this,n))}destroy(){this.#r&&(clearTimeout(this.#r),this.#r=null);for(const{payload:e,reject:n}of this.#n)n(Fe("provider destroyed; cancelled request","UNSUPPORTED_OPERATION",{operation:e.method}));this.#n=[],super.destroy()}}class o3 extends a3{#e;constructor(e,n){super(e,n);let r=this._getOption("pollingInterval");r==null&&(r=Td.pollingInterval),this.#e=r}_getSubscriber(e){const n=super._getSubscriber(e);return yl(n)&&(n.pollingInterval=this.#e),n}get pollingInterval(){return this.#e}set pollingInterval(e){if(!Number.isInteger(e)||e<0)throw new Error("invalid interval");this.#e=e,this._forEachSubscriber(n=>{yl(n)&&(n.pollingInterval=this.#e)})}}function no(t){if(t==null)return null;if(typeof t.message=="string"&&t.message.match(/revert/i)&&Ee(t.data))return{message:t.message,data:t.data};if(typeof t=="object"){for(const e in t){const n=no(t[e]);if(n)return n}return null}if(typeof t=="string")try{return no(JSON.parse(t))}catch{}return null}function ro(t,e){if(t!=null){if(typeof t.message=="string"&&e.push(t.message),typeof t=="object")for(const n in t)ro(t[n],e);if(typeof t=="string")try{return ro(JSON.parse(t),e)}catch{}}}function c3(t){const e=[];return ro(t,e),e}class l3 extends o3{#e;constructor(e,n,r){const s=Object.assign({},r??{},{batchMaxCount:1});w(e&&e.request,"invalid EIP-1193 provider","ethereum",e),super(n,s),this.#e=async(i,a)=>{const o={method:i,params:a};this.emit("debug",{action:"sendEip1193Request",payload:o});try{const c=await e.request(o);return this.emit("debug",{action:"receiveEip1193Result",result:c}),c}catch(c){const l=new Error(c.message);throw l.code=c.code,l.data=c.data,l.payload=o,this.emit("debug",{action:"receiveEip1193Error",error:l}),l}}}async send(e,n){return await this._start(),await super.send(e,n)}async _send(e){w(!Array.isArray(e),"EIP-1193 does not support batch request","payload",e);try{const n=await this.#e(e.method,e.params||[]);return[{id:e.id,result:n}]}catch(n){return[{id:e.id,error:{code:n.code,data:n.data,message:n.message}}]}}getRpcError(e,n){switch(n=JSON.parse(JSON.stringify(n)),n.error.code||-1){case 4001:n.error.message=`ethers-user-denied: ${n.error.message}`;break;case 4200:n.error.message=`ethers-unsupported: ${n.error.message}`;break}return super.getRpcError(e,n)}async hasSigner(e){e==null&&(e=0);const n=await this.send("eth_accounts",[]);return typeof e=="number"?n.length>e:(e=e.toLowerCase(),n.filter(r=>r.toLowerCase()===e).length!==0)}async getSigner(e){if(e==null&&(e=0),!await this.hasSigner(e))try{await this.#e("eth_requestAccounts",[])}catch(n){const r=n.payload;throw this.getRpcError(r,{id:r.id,error:n})}return await super.getSigner(e)}}const f3="1.0.0-beta.22+c57152f91260ecdb9faad4efc20abb14b6d2ece7",u3="10580617638098286670",d3={parameters:[{name:"secret",type:{kind:"field"},visibility:"private"},{name:"nullifier",type:{kind:"field"},visibility:"private"},{name:"path",type:{kind:"array",length:8,type:{kind:"field"}},visibility:"private"},{name:"is_right",type:{kind:"array",length:8,type:{kind:"boolean"}},visibility:"private"},{name:"root",type:{kind:"field"},visibility:"public"},{name:"nullifier_hash",type:{kind:"field"},visibility:"public"},{name:"launch_id",type:{kind:"field"},visibility:"public"},{name:"recipient",type:{kind:"field"},visibility:"public"}],return_type:null,error_types:{"12469291177396340830":{error_kind:"string",string:"call to assert_max_bit_size"}}},h3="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",b3="tZrdbhs5DIXfZa59oUNRf3mVxSJwErcwYDiBmxRYBHn3lSxybBcdRR01NyUT+3zhZEjq1JP36Wn38Pb9fn/89vxjuvvnfXo47Q+H/ff7w/Pj9nX/fMzffZ9M+Qd2uqPNBK7BTXc2Bz/dcQ4hh48c9Y2uvhQ+8jcVdf962u3KG67Y+Se+bE+74+t0d3w7HDbTz+3h7fymHy/b4zm+bk/5VbOZdsenHDPw2/6wK9nH5qI2y9JILOLIcZbD3eixrPfei94Ht0IfjBV9gFmlJ9XT4s9vXH+CE30irNG7qPqQlvR+WQ/rkISQc6YLw/fWwEkbwIFnvcONPjZ+h1H1EbSkT8t6slGbgJguFSDc3sXGJVDyEIQ1hhYRjU6wCEERhKte4FsENW5GctqNSGG5HRsIMqQNSYaXJ4KXES5oEf56JPwf1ODjXENa7Gr4r6wBUduacj2rfpWIdhgRzAURViEstDPJusWeILRmPOmSAcOuQrDlGcF/ARHWIRxmhPcrEWZGRAxfyEqEM/OFOJhhhF2J4AvC8xLCmsE5bdcwDxn88pBZGt0VjYuwxpt5+V+v3f7zw9LcmZY8r0Mk3dzWXnuhlQiHJUTrfpKeYc5j6Si2jbM8zQsvxXWA2UykFFYB4jydxizaEcagH2EaNiRshw0J87AhYTdsSFqITkPCYXDA2zV0GRJOX1lDnyH5BGGHEV2GpInoMySOhw1JE9FnSPoRYR2iy5B8gugxJN0XshLRZ0i6EXYlosuQeDs4p+0augyJd6O7wg4bkiaiz010I5bdROsshsHlMLaLh3Ewg4dxwPBhHGj4fjQRffejG7HS3c0f1FxdxS+/y5Y+/q6xf70XYfRmxvGbmYadVTTDzipi2Fm1EJ3OKo5uy3YNXc4quq+soc9ZfYKww4guZ9VE9DmrZIadVRPR56z6EWEdostZfYLocVbdF7IS0eesuhF2JaLLWaXR/wG1a+hyVjAYLKK1/XuP8jR+lKcvPcrD/NyL0s1J+m/+avu4P90+JYxlN2ymVPZ0fvxnypbKERKpHGqb89PBc+RSmDxIlCeJRV4eJZ71UXSpRjJVR5BIVUdWYuHlginzuMTMK+cfZZ7LC4uixMzzeeKskYjyhC9Hkmir3nLVW1d11ksMoosSU9WxkVh4+cDizAv5dRYeC4+Fx8Jj4bHwWHhOeA5V76jqna06xxJd1TkvMYguSky1Hm9qPV54XnheeF54XnheeF54Xng+VX0wVR9QdYEk2qoLLNFVXfASQ60nxFpPEF4UXhReFF4UXhReFF4UXgyij6JPVZeMRFRdIom26hJLdLWe5Gs9SXhJeEl4+ZM+TYQIQ5oIE4Y1kS6EkTaECSqPmkgnAkYT6UWANLG1OpRxCef3KBlKhpKhZCiZlExKJiWT9CVIGhMknQnymgSVR02kO2GNJtLvsNLw0AmCjhB0hqBDBJ0i6BhB5wg6SGDpVLC0Klh6FcyaSLeCvSZB5VETmQA4GQHoTEGHCjpV0LGCzhV0sKCTBR0tOOldeGleeOleeNJE+heeNZEOhveayEzAy1CgTFlZvyhjFssaLHNWTCjKoKWyQMuk1YTPH0SXzM1ZWafmLAxzVja0Of+5RipZOR9/bk/77cNhVzZ42fFvx0dd6PnL1/9e9BX9w5CX0/Pj7unttCvL//xaPg7+Bw==",p3={14:{source:`use crate::cmp::Eq;
use crate::hash::Hash;
use crate::ops::arith::{Add, Neg, Sub};

/// A point on the embedded elliptic curve
/// By definition, the base field of the embedded curve is the scalar field of the proof system curve, i.e the Noir Field.
/// x and y denotes the Weierstrass coordinates of the point.
pub struct EmbeddedCurvePoint {
    pub x: Field,
    pub y: Field,
}

impl EmbeddedCurvePoint {
    /// Create a new point using the provided (x, y) pair
    pub fn new(x: Field, y: Field) -> Self {
        EmbeddedCurvePoint { x, y }
    }

    /// Elliptic curve point doubling operation
    /// returns the doubled point of a point P, i.e P+P
    pub fn double(self) -> EmbeddedCurvePoint {
        embedded_curve_add(self, self)
    }

    /// Returns the null element of the curve; 'the point at infinity'
    pub fn point_at_infinity() -> EmbeddedCurvePoint {
        EmbeddedCurvePoint { x: 0, y: 0 }
    }

    /// Returns the curve's generator point.
    pub fn generator() -> EmbeddedCurvePoint {
        // Generator point for the grumpkin curve (y^2 = x^3 - 17)
        EmbeddedCurvePoint {
            x: 1,
            y: 17631683881184975370165255887551781615748388533673675138860, // sqrt(-16)
        }
    }

    /// True if this point is the point at infinity
    pub fn is_infinite(self) -> bool {
        (self.x == 0) & (self.y == 0)
    }
}

impl Add for EmbeddedCurvePoint {
    /// Adds two points P+Q, using the curve addition formula, and also handles point at infinity
    fn add(self, other: EmbeddedCurvePoint) -> EmbeddedCurvePoint {
        embedded_curve_add(self, other)
    }
}

impl Sub for EmbeddedCurvePoint {
    /// Points subtraction operation, using addition and negation
    fn sub(self, other: EmbeddedCurvePoint) -> EmbeddedCurvePoint {
        self + other.neg()
    }
}

impl Neg for EmbeddedCurvePoint {
    /// Negates a point P, i.e returns -P, by negating the y coordinate.
    /// If the point is at infinity, then the result is also at infinity.
    fn neg(self) -> EmbeddedCurvePoint {
        EmbeddedCurvePoint { x: self.x, y: -self.y }
    }
}

impl Eq for EmbeddedCurvePoint {
    /// Checks whether two points are equal
    fn eq(self: Self, b: EmbeddedCurvePoint) -> bool {
        (self.x == b.x) & (self.y == b.y)
    }
}

impl Hash for EmbeddedCurvePoint {
    fn hash<H>(self, state: &mut H)
    where
        H: crate::hash::Hasher,
    {
        self.x.hash(state);
        self.y.hash(state);
    }
}

/// Scalar for the embedded curve represented as low and high limbs
/// By definition, the scalar field of the embedded curve is base field of the proving system curve.
/// It may not fit into a Field element, so it is represented with two Field elements; its low and high limbs.
pub struct EmbeddedCurveScalar {
    pub lo: Field,
    pub hi: Field,
}

impl EmbeddedCurveScalar {
    /// Create a new scalar using the provided (lo, hi) pair
    pub fn new(lo: Field, hi: Field) -> Self {
        EmbeddedCurveScalar { lo, hi }
    }

    /// Create a scalar from the given bn254 field value
    #[field(bn254)]
    pub fn from_field(scalar: Field) -> EmbeddedCurveScalar {
        let (a, b) = crate::field::bn254::decompose(scalar);
        EmbeddedCurveScalar { lo: a, hi: b }
    }
}

impl Eq for EmbeddedCurveScalar {
    fn eq(self, other: Self) -> bool {
        (other.hi == self.hi) & (other.lo == self.lo)
    }
}

impl Hash for EmbeddedCurveScalar {
    fn hash<H>(self, state: &mut H)
    where
        H: crate::hash::Hasher,
    {
        self.hi.hash(state);
        self.lo.hash(state);
    }
}

/// Computes a multi scalar multiplication over the embedded curve.
/// For bn254, We have Grumpkin.
///
/// The embedded curve being used is decided by the
/// underlying proof system.
///
/// IMPORTANT: Prefer \`multi_scalar_mul()\` over repeated \`embedded_curve_add()\`
/// for adding multiple points. This is significantly more efficient.
/// For adding exactly 2 points, use \`embedded_curve_add()\` directly.
// docs:start:multi_scalar_mul
pub fn multi_scalar_mul<let N: u32>(
    points: [EmbeddedCurvePoint; N],
    scalars: [EmbeddedCurveScalar; N],
) -> EmbeddedCurvePoint
// docs:end:multi_scalar_mul
{
    multi_scalar_mul_array_return(points, scalars, true)[0]
}

// docs:start:fixed_base_scalar_mul
pub fn fixed_base_scalar_mul(scalar: EmbeddedCurveScalar) -> EmbeddedCurvePoint
// docs:end:fixed_base_scalar_mul
{
    multi_scalar_mul([EmbeddedCurvePoint::generator()], [scalar])
}

#[foreign(multi_scalar_mul)]
pub(crate) fn multi_scalar_mul_array_return<let N: u32>(
    points: [EmbeddedCurvePoint; N],
    scalars: [EmbeddedCurveScalar; N],
    predicate: bool,
) -> [EmbeddedCurvePoint; 1] {}

/// Elliptic curve addition
/// IMPORTANT: this function is expected to perform a full addition in order to handle all corner cases:
/// - points on the curve
/// - point doubling
/// - point at infinity
/// As a result, you may not get optimal performance, depending on the assumptions of your inputs.
// docs:start:embedded_curve_add
pub fn embedded_curve_add(
    point1: EmbeddedCurvePoint,
    point2: EmbeddedCurvePoint,
) -> EmbeddedCurvePoint {
    // docs:end:embedded_curve_add
    embedded_curve_add_array_return(point1, point2, true)[0]
}

#[foreign(embedded_curve_add)]
fn embedded_curve_add_array_return(
    _point1: EmbeddedCurvePoint,
    _point2: EmbeddedCurvePoint,
    _predicate: bool,
) -> [EmbeddedCurvePoint; 1] {}

mod tests {
    // TODO: Allow imports from "super"
    use crate::default::Default;
    use crate::embedded_curve_ops::{
        embedded_curve_add, EmbeddedCurvePoint, EmbeddedCurveScalar, fixed_base_scalar_mul,
        multi_scalar_mul,
    };
    use crate::field::bn254::TWO_POW_128;
    use crate::hash::Hash;
    use crate::hash::Hasher;
    use crate::hash::poseidon2::Poseidon2Hasher;

    fn hash_point(p: EmbeddedCurvePoint) -> Field {
        let mut hasher: Poseidon2Hasher = Default::default();
        p.hash(&mut hasher);
        hasher.finish()
    }

    fn hash_scalar(s: EmbeddedCurveScalar) -> Field {
        let mut hasher: Poseidon2Hasher = Default::default();
        s.hash(&mut hasher);
        hasher.finish()
    }

    #[test]
    fn point_new_sets_coordinates() {
        let p = EmbeddedCurvePoint::new(3, 5);
        assert_eq(p.x, 3);
        assert_eq(p.y, 5);
    }

    #[test]
    fn point_at_infinity_is_origin() {
        let inf = EmbeddedCurvePoint::point_at_infinity();
        assert_eq(inf.x, 0);
        assert_eq(inf.y, 0);
    }

    #[test]
    fn generator_has_documented_coordinates() {
        let g = EmbeddedCurvePoint::generator();
        assert_eq(g.x, 1);
        assert_eq(g.y, 17631683881184975370165255887551781615748388533673675138860);
    }

    #[test]
    fn is_infinite_only_true_for_origin() {
        assert(EmbeddedCurvePoint::point_at_infinity().is_infinite());
        assert(!EmbeddedCurvePoint::generator().is_infinite());
        assert(!EmbeddedCurvePoint::new(1, 0).is_infinite());
        assert(!EmbeddedCurvePoint::new(0, 1).is_infinite());
    }

    #[test]
    fn points_with_same_coords_are_equal() {
        let p = EmbeddedCurvePoint::new(7, 11);
        let q = EmbeddedCurvePoint::new(7, 11);
        assert_eq(p, q);
    }

    #[test]
    fn points_with_different_coords_are_unequal() {
        let p = EmbeddedCurvePoint::new(7, 11);
        assert(p != EmbeddedCurvePoint::new(7, 12));
        assert(p != EmbeddedCurvePoint::new(8, 11));
        assert(p != EmbeddedCurvePoint::new(8, 12));
    }

    #[test]
    fn neg_negates_y_coordinate() {
        let g = EmbeddedCurvePoint::generator();
        let neg_g = -g;
        assert_eq(neg_g.x, g.x);
        assert_eq(neg_g.y, -g.y);
    }

    #[test]
    fn neg_is_involution() {
        let g = EmbeddedCurvePoint::generator();
        assert_eq(--g, g);
    }

    #[test]
    fn add_with_point_at_infinity_is_identity() {
        let g = EmbeddedCurvePoint::generator();
        let inf = EmbeddedCurvePoint::point_at_infinity();
        assert_eq(g + inf, g);
        assert_eq(inf + g, g);
    }

    #[test]
    fn add_of_two_infinities_is_infinity() {
        let inf = EmbeddedCurvePoint::point_at_infinity();
        assert((inf + inf).is_infinite());
    }

    #[test]
    fn add_with_negation_is_point_at_infinity() {
        let g = EmbeddedCurvePoint::generator();
        assert((g + (-g)).is_infinite());
    }

    #[test]
    fn add_is_commutative() {
        let g = EmbeddedCurvePoint::generator();
        let g2 = g.double();
        assert_eq(g + g2, g2 + g);
    }

    #[test]
    fn add_is_associative() {
        let g = EmbeddedCurvePoint::generator();
        let g2 = g.double();
        let g3 = g + g2;
        assert_eq((g + g2) + g3, g + (g2 + g3));
    }

    #[test]
    fn sub_of_a_point_with_itself_is_infinity() {
        let g = EmbeddedCurvePoint::generator();
        assert((g - g).is_infinite());
    }

    #[test]
    fn sub_with_point_at_infinity_is_identity() {
        let g = EmbeddedCurvePoint::generator();
        let inf = EmbeddedCurvePoint::point_at_infinity();
        assert_eq(g - inf, g);
    }

    #[test]
    fn sub_inverts_add() {
        let g = EmbeddedCurvePoint::generator();
        let g2 = g.double();
        assert_eq((g + g2) - g2, g);
        assert_eq((g + g2) - g, g2);
    }

    #[test]
    fn double_equals_self_plus_self() {
        let g = EmbeddedCurvePoint::generator();
        assert_eq(g.double(), g + g);
    }

    #[test]
    fn double_of_point_at_infinity_is_infinity() {
        assert(EmbeddedCurvePoint::point_at_infinity().double().is_infinite());
    }

    #[test]
    fn embedded_curve_add_matches_add_operator() {
        let g = EmbeddedCurvePoint::generator();
        let g2 = g.double();
        assert_eq(embedded_curve_add(g, g2), g + g2);
    }

    #[test]
    fn point_hash_is_consistent_for_equal_points() {
        let p = EmbeddedCurvePoint::new(3, 5);
        let q = EmbeddedCurvePoint::new(3, 5);
        assert_eq(hash_point(p), hash_point(q));
    }

    #[test]
    fn point_hash_differs_for_distinct_points() {
        let p = EmbeddedCurvePoint::new(3, 5);
        assert(hash_point(p) != hash_point(EmbeddedCurvePoint::new(3, 7)));
        assert(hash_point(p) != hash_point(EmbeddedCurvePoint::new(4, 5)));
        // Distinguishes (x, y) from (y, x) - order of writes matters.
        assert(hash_point(p) != hash_point(EmbeddedCurvePoint::new(5, 3)));
    }

    #[test]
    fn scalar_new_sets_limbs() {
        let s = EmbeddedCurveScalar::new(3, 5);
        assert_eq(s.lo, 3);
        assert_eq(s.hi, 5);
    }

    #[test]
    fn scalars_with_same_limbs_are_equal() {
        let s = EmbeddedCurveScalar::new(7, 11);
        let t = EmbeddedCurveScalar::new(7, 11);
        assert_eq(s, t);
    }

    #[test]
    fn scalars_with_different_limbs_are_unequal() {
        let s = EmbeddedCurveScalar::new(7, 11);
        assert(s != EmbeddedCurveScalar::new(7, 12));
        assert(s != EmbeddedCurveScalar::new(8, 11));
    }

    #[test]
    fn scalar_from_field_decomposes_zero() {
        assert_eq(EmbeddedCurveScalar::from_field(0), EmbeddedCurveScalar::new(0, 0));
    }

    #[test]
    fn scalar_from_field_decomposes_small_value() {
        let s = EmbeddedCurveScalar::from_field(0x1234567890);
        assert_eq(s, EmbeddedCurveScalar::new(0x1234567890, 0));
    }

    #[test]
    fn scalar_from_field_decomposes_two_pow_128() {
        let s = EmbeddedCurveScalar::from_field(TWO_POW_128);
        assert_eq(s, EmbeddedCurveScalar::new(0, 1));
    }

    #[test]
    fn scalar_hash_is_consistent_for_equal_scalars() {
        let s = EmbeddedCurveScalar::new(7, 11);
        let t = EmbeddedCurveScalar::new(7, 11);
        assert_eq(hash_scalar(s), hash_scalar(t));
    }

    #[test]
    fn scalar_hash_differs_for_distinct_scalars() {
        let s = EmbeddedCurveScalar::new(7, 11);
        assert(hash_scalar(s) != hash_scalar(EmbeddedCurveScalar::new(7, 12)));
        assert(hash_scalar(s) != hash_scalar(EmbeddedCurveScalar::new(8, 11)));
        // Distinguishes (lo, hi) from (hi, lo) - limb order matters.
        assert(hash_scalar(s) != hash_scalar(EmbeddedCurveScalar::new(11, 7)));
    }

    #[test]
    fn msm_with_scalar_one_returns_point() {
        let g = EmbeddedCurvePoint::generator();
        let one = EmbeddedCurveScalar::new(1, 0);
        assert_eq(multi_scalar_mul([g], [one]), g);
    }

    #[test]
    fn msm_with_scalar_zero_returns_infinity() {
        let g = EmbeddedCurvePoint::generator();
        let zero = EmbeddedCurveScalar::new(0, 0);
        assert(multi_scalar_mul([g], [zero]).is_infinite());
    }

    #[test]
    fn msm_with_scalar_two_doubles_point() {
        let g = EmbeddedCurvePoint::generator();
        let two = EmbeddedCurveScalar::new(2, 0);
        assert_eq(multi_scalar_mul([g], [two]), g.double());
    }

    #[test]
    fn msm_sums_terms() {
        let g = EmbeddedCurvePoint::generator();
        let one = EmbeddedCurveScalar::new(1, 0);
        assert_eq(multi_scalar_mul([g, g], [one, one]), g.double());
    }

    #[test]
    fn msm_with_opposite_terms_cancels() {
        let g = EmbeddedCurvePoint::generator();
        let one = EmbeddedCurveScalar::new(1, 0);
        assert(multi_scalar_mul([g, -g], [one, one]).is_infinite());
    }

    #[test]
    fn msm_skips_point_at_infinity() {
        let g = EmbeddedCurvePoint::generator();
        let inf = EmbeddedCurvePoint::point_at_infinity();
        let one = EmbeddedCurveScalar::new(1, 0);
        assert_eq(multi_scalar_mul([inf, g], [one, one]), g);
    }

    #[test]
    fn msm_skips_zero_scalar() {
        let g = EmbeddedCurvePoint::generator();
        let one = EmbeddedCurveScalar::new(1, 0);
        let zero = EmbeddedCurveScalar::new(0, 0);
        assert_eq(multi_scalar_mul([g, g], [zero, one]), g);
    }

    #[test]
    fn fixed_base_scalar_mul_with_one_returns_generator() {
        let one = EmbeddedCurveScalar::new(1, 0);
        assert_eq(fixed_base_scalar_mul(one), EmbeddedCurvePoint::generator());
    }

    #[test]
    fn fixed_base_scalar_mul_with_zero_returns_infinity() {
        let zero = EmbeddedCurveScalar::new(0, 0);
        assert(fixed_base_scalar_mul(zero).is_infinite());
    }

    #[test]
    fn fixed_base_scalar_mul_matches_msm_on_generator() {
        let s = EmbeddedCurveScalar::new(2, 0);
        assert_eq(
            fixed_base_scalar_mul(s),
            multi_scalar_mul([EmbeddedCurvePoint::generator()], [s]),
        );
    }
}
`,path:"std/embedded_curve_ops.nr",function_locations:[{start:510,name:"EmbeddedCurvePoint::new"},{start:705,name:"EmbeddedCurvePoint::double"},{start:877,name:"EmbeddedCurvePoint::point_at_infinity"},{start:1018,name:"EmbeddedCurvePoint::generator"},{start:1329,name:"EmbeddedCurvePoint::is_infinite"},{start:1576,name:"<impl Add for EmbeddedCurvePoint>::add"},{start:1793,name:"<impl Sub for EmbeddedCurvePoint>::sub"},{start:2051,name:"<impl Neg for EmbeddedCurvePoint>::neg"},{start:2245,name:"<impl Eq for EmbeddedCurvePoint>::eq"},{start:2415,name:"<impl Hash for EmbeddedCurvePoint>::hash"},{start:2969,name:"EmbeddedCurveScalar::new"},{start:3154,name:"EmbeddedCurveScalar::from_field"},{start:3342,name:"<impl Eq for EmbeddedCurveScalar>::eq"},{start:3525,name:"<impl Hash for EmbeddedCurveScalar>::hash"},{start:4201,name:"multi_scalar_mul"},{start:4416,name:"fixed_base_scalar_mul"},{start:4699,name:"multi_scalar_mul_array_return"},{start:5154,name:"embedded_curve_add"},{start:5439,name:"embedded_curve_add_array_return"},{start:5888,name:"tests::hash_point"},{start:6064,name:"tests::hash_scalar"},{start:6236,name:"tests::point_new_sets_coordinates"},{start:6395,name:"tests::point_at_infinity_is_origin"},{start:6579,name:"tests::generator_has_documented_coordinates"},{start:6803,name:"tests::is_infinite_only_true_for_origin"},{start:7126,name:"tests::points_with_same_coords_are_equal"},{start:7318,name:"tests::points_with_different_coords_are_unequal"},{start:7580,name:"tests::neg_negates_y_coordinate"},{start:7768,name:"tests::neg_is_involution"},{start:7913,name:"tests::add_with_point_at_infinity_is_identity"},{start:8147,name:"tests::add_of_two_infinities_is_infinity"},{start:8318,name:"tests::add_with_negation_is_point_at_infinity"},{start:8458,name:"tests::add_is_commutative"},{start:8620,name:"tests::add_is_associative"},{start:8841,name:"tests::sub_of_a_point_with_itself_is_infinity"},{start:8998,name:"tests::sub_with_point_at_infinity_is_identity"},{start:9183,name:"tests::sub_inverts_add"},{start:9394,name:"tests::double_equals_self_plus_self"},{start:9551,name:"tests::double_of_point_at_infinity_is_infinity"},{start:9701,name:"tests::embedded_curve_add_matches_add_operator"},{start:9905,name:"tests::point_hash_is_consistent_for_equal_points"},{start:10117,name:"tests::point_hash_differs_for_distinct_points"},{start:10515,name:"tests::scalar_new_sets_limbs"},{start:10683,name:"tests::scalars_with_same_limbs_are_equal"},{start:10877,name:"tests::scalars_with_different_limbs_are_unequal"},{start:11098,name:"tests::scalar_from_field_decomposes_zero"},{start:11256,name:"tests::scalar_from_field_decomposes_small_value"},{start:11455,name:"tests::scalar_from_field_decomposes_two_pow_128"},{start:11645,name:"tests::scalar_hash_is_consistent_for_equal_scalars"},{start:11865,name:"tests::scalar_hash_differs_for_distinct_scalars"},{start:12288,name:"tests::msm_with_scalar_one_returns_point"},{start:12507,name:"tests::msm_with_scalar_zero_returns_infinity"},{start:12732,name:"tests::msm_with_scalar_two_doubles_point"},{start:12937,name:"tests::msm_sums_terms"},{start:13167,name:"tests::msm_with_opposite_terms_cancels"},{start:13393,name:"tests::msm_skips_point_at_infinity"},{start:13665,name:"tests::msm_skips_zero_scalar"},{start:13955,name:"tests::fixed_base_scalar_mul_with_one_returns_generator"},{start:14164,name:"tests::fixed_base_scalar_mul_with_zero_returns_infinity"},{start:14351,name:"tests::fixed_base_scalar_mul_matches_msm_on_generator"}]},15:{source:`use crate::field::field_less_than;
use crate::runtime::is_unconstrained;

// The low and high decomposition of the field modulus
pub(crate) global PLO: Field = 53438638232309528389504892708671455233;
pub(crate) global PHI: Field = 64323764613183177041862057485226039389;

pub(crate) global TWO_POW_128: Field = 0x100000000000000000000000000000000;

// Decomposes a single field into two 16 byte fields.
fn compute_decomposition(x: Field) -> (Field, Field) {
    // Here's we're taking advantage of truncating 128 bit limbs from the input field
    // and then subtracting them from the input such the field division is equivalent to integer division.
    let low = (x as u128) as Field;
    let high = (x - low) / TWO_POW_128;

    (low, high)
}

pub(crate) unconstrained fn decompose_hint(x: Field) -> (Field, Field) {
    compute_decomposition(x)
}

unconstrained fn lte_hint(x: Field, y: Field) -> bool {
    if x == y {
        true
    } else {
        field_less_than(x, y)
    }
}

// Assert that (alo > blo && ahi >= bhi) || (alo <= blo && ahi > bhi)
fn assert_gt_limbs(a: (Field, Field), b: (Field, Field)) {
    let (alo, ahi) = a;
    let (blo, bhi) = b;
    // Safety: borrow is enforced to be boolean due to its type.
    // if borrow is 0, it asserts that (alo > blo && ahi >= bhi)
    // if borrow is 1, it asserts that (alo <= blo && ahi > bhi)
    unsafe {
        let borrow = lte_hint(alo, blo);

        let rlo = alo - blo - 1 + (borrow as Field) * TWO_POW_128;
        let rhi = ahi - bhi - (borrow as Field);

        rlo.assert_max_bit_size::<128>();
        rhi.assert_max_bit_size::<128>();
    }
}

/// Decompose a single field into two 16 byte fields.
pub fn decompose(x: Field) -> (Field, Field) {
    if is_unconstrained() {
        compute_decomposition(x)
    } else {
        // Safety: decomposition is properly checked below
        unsafe {
            // Take hints of the decomposition
            let (xlo, xhi) = decompose_hint(x);

            // Range check the limbs
            xlo.assert_max_bit_size::<128>();
            xhi.assert_max_bit_size::<128>();

            // Check that the decomposition is correct
            assert_eq(x, xlo + TWO_POW_128 * xhi);

            // Assert that the decomposition of P is greater than the decomposition of x
            assert_gt_limbs((PLO, PHI), (xlo, xhi));
            (xlo, xhi)
        }
    }
}

pub fn assert_gt(a: Field, b: Field) {
    if is_unconstrained() {
        assert(
            // Safety: already unconstrained
            unsafe { field_less_than(b, a) },
        );
    } else {
        // Decompose a and b
        let a_limbs = decompose(a);
        let b_limbs = decompose(b);

        // Assert that a_limbs is greater than b_limbs
        assert_gt_limbs(a_limbs, b_limbs)
    }
}

pub fn assert_lt(a: Field, b: Field) {
    assert_gt(b, a);
}

pub fn gt(a: Field, b: Field) -> bool {
    if is_unconstrained() {
        // Safety: unsafe in unconstrained
        unsafe {
            field_less_than(b, a)
        }
    } else if a == b {
        false
    } else {
        // Safety: Take a hint of the comparison and verify it
        unsafe {
            if field_less_than(a, b) {
                assert_gt(b, a);
                false
            } else {
                assert_gt(a, b);
                true
            }
        }
    }
}

pub fn lt(a: Field, b: Field) -> bool {
    gt(b, a)
}

mod tests {
    // TODO: Allow imports from "super"
    use crate::field::bn254::{assert_gt, decompose, gt, lt, lte_hint, PHI, PLO, TWO_POW_128};
    use crate::internal::test_unconstrained;
    use super::assert_lt;

    #[test]
    fn check_decompose() {
        assert_eq(decompose(TWO_POW_128), (0, 1));
        assert_eq(decompose(TWO_POW_128 + 0x1234567890), (0x1234567890, 1));
        assert_eq(decompose(0x1234567890), (0x1234567890, 0));
    }

    #[test]
    unconstrained fn check_lte_hint() {
        assert(lte_hint(0, 1));
        assert(lte_hint(0, 0x100));
        assert(lte_hint(0x100, TWO_POW_128 - 1));
        assert(!lte_hint(0 - 1, 0));

        assert(lte_hint(0, 0));
        assert(lte_hint(0x100, 0x100));
        assert(lte_hint(0 - 1, 0 - 1));
    }

    #[test]
    #[test_unconstrained]
    fn check_gt() {
        assert(gt(1, 0));
        assert(gt(0x100, 0));
        assert(gt((0 - 1), (0 - 2)));
        assert(gt(TWO_POW_128, 0));
        assert(!gt(0, 0));
        assert(!gt(0, 0x100));
        assert(gt(0 - 1, 0 - 2));
        assert(!gt(0 - 2, 0 - 1));
        assert_gt(0 - 1, 0);
    }

    #[test]
    fn check_plo_phi() {
        assert_eq(PLO + PHI * TWO_POW_128, 0);
        let p_bytes = crate::field::modulus_le_bytes();
        let mut p_low: Field = 0;
        let mut p_high: Field = 0;

        let mut offset = 1;
        for i in 0..16 {
            p_low += (p_bytes[i] as Field) * offset;
            p_high += (p_bytes[i + 16] as Field) * offset;
            offset *= 256;
        }
        assert_eq(p_low, PLO);
        assert_eq(p_high, PHI);
    }

    #[test]
    fn check_decompose_edge_cases() {
        assert_eq(decompose(0), (0, 0));
        assert_eq(decompose(TWO_POW_128 - 1), (TWO_POW_128 - 1, 0));
        assert_eq(decompose(TWO_POW_128 + 1), (1, 1));
        assert_eq(decompose(TWO_POW_128 * 2), (0, 2));
        assert_eq(decompose(TWO_POW_128 * 2 + 0x1234567890), (0x1234567890, 2));
    }

    #[test]
    fn check_decompose_large_values() {
        let large_field = 0xffffffffffffffff;
        let (lo, hi) = decompose(large_field);
        assert_eq(large_field, lo + TWO_POW_128 * hi);

        let large_value = large_field - TWO_POW_128;
        let (lo2, hi2) = decompose(large_value);
        assert_eq(large_value, lo2 + TWO_POW_128 * hi2);
    }

    #[test]
    fn check_lt_comprehensive() {
        assert(lt(0, 1));
        assert_lt(0, 1);
        assert(!lt(1, 0));
        assert(!lt(0, 0));
        assert(!lt(42, 42));

        assert(lt(TWO_POW_128 - 1, TWO_POW_128));
        assert(!lt(TWO_POW_128, TWO_POW_128 - 1));
    }
}
`,path:"std/field/bn254.nr",function_locations:[{start:456,name:"compute_decomposition"},{start:818,name:"decompose_hint"},{start:906,name:"lte_hint"},{start:1116,name:"assert_gt_limbs"},{start:1725,name:"decompose"},{start:2431,name:"assert_gt"},{start:2837,name:"assert_lt"},{start:2901,name:"gt"},{start:3405,name:"lt"},{start:3678,name:"tests::check_decompose"},{start:3928,name:"tests::check_lte_hint"},{start:4261,name:"tests::check_gt"},{start:4591,name:"tests::check_plo_phi"},{start:5086,name:"tests::check_decompose_edge_cases"},{start:5446,name:"tests::check_decompose_large_values"},{start:5807,name:"tests::check_lt_comprehensive"}]},16:{source:`pub mod bn254;
use crate::{runtime::is_unconstrained, static_assert};
use bn254::lt as bn254_lt;

impl Field {
    /// Asserts that \`self\` can be represented in \`bit_size\` bits.
    ///
    /// # Failures
    /// Causes a constraint failure for \`Field\` values exceeding \`2^{bit_size}\`.
    // docs:start:assert_max_bit_size
    pub fn assert_max_bit_size<let BIT_SIZE: u32>(self) {
        // docs:end:assert_max_bit_size
        static_assert(
            BIT_SIZE < modulus_num_bits() as u32,
            "BIT_SIZE must be less than modulus_num_bits",
        );
        __assert_max_bit_size(self, BIT_SIZE);
    }

    /// Decomposes \`self\` into its little endian bit decomposition as a \`[bool; N]\` array.
    /// This array will be zero padded should not all bits be necessary to represent \`self\`.
    ///
    /// # Failures
    /// Causes a constraint failure for \`Field\` values exceeding \`2^N\` as the resulting array will not
    /// be able to represent the original \`Field\`.
    ///
    /// # Safety
    /// The bit decomposition returned is canonical and is guaranteed to not overflow the modulus.
    // docs:start:to_le_bits
    pub fn to_le_bits<let N: u32>(self: Self) -> [bool; N] {
        // docs:end:to_le_bits
        let bits = __to_le_bits(self);

        if !is_unconstrained() {
            // Ensure that the byte decomposition does not overflow the modulus
            let p = modulus_le_bits();
            assert(bits.len() <= p.len());
            let mut ok = bits.len() != p.len();
            for i in 0..N {
                if !ok {
                    if (bits[N - 1 - i] != p[N - 1 - i]) {
                        assert(p[N - 1 - i]);
                        ok = true;
                    }
                }
            }
            assert(ok);
        }
        bits
    }

    /// Decomposes \`self\` into its big endian bit decomposition as a \`[bool; N]\` array.
    /// This array will be zero padded should not all bits be necessary to represent \`self\`.
    ///
    /// # Failures
    /// Causes a constraint failure for \`Field\` values exceeding \`2^N\` as the resulting array will not
    /// be able to represent the original \`Field\`.
    ///
    /// # Safety
    /// The bit decomposition returned is canonical and is guaranteed to not overflow the modulus.
    // docs:start:to_be_bits
    pub fn to_be_bits<let N: u32>(self: Self) -> [bool; N] {
        // docs:end:to_be_bits
        let bits = __to_be_bits(self);

        if !is_unconstrained() {
            // Ensure that the decomposition does not overflow the modulus
            let p = modulus_be_bits();
            assert(bits.len() <= p.len());
            let mut ok = bits.len() != p.len();
            for i in 0..N {
                if !ok {
                    if (bits[i] != p[i]) {
                        assert(p[i]);
                        ok = true;
                    }
                }
            }
            assert(ok);
        }
        bits
    }

    /// Decomposes \`self\` into its little endian byte decomposition as a \`[u8;N]\` array
    /// This array will be zero padded should not all bytes be necessary to represent \`self\`.
    ///
    /// # Failures
    ///  The length N of the array must be big enough to contain all the bytes of the 'self',
    ///  and no more than the number of bytes required to represent the field modulus
    ///
    /// # Safety
    /// The result is ensured to be the canonical decomposition of the field element
    // docs:start:to_le_bytes
    pub fn to_le_bytes<let N: u32>(self: Self) -> [u8; N] {
        // docs:end:to_le_bytes
        static_assert(
            N <= modulus_le_bytes().len(),
            "N must be less than or equal to modulus_le_bytes().len()",
        );
        // Compute the byte decomposition
        let bytes = self.to_le_radix(256);

        if !is_unconstrained() {
            // Ensure that the byte decomposition does not overflow the modulus
            let p = modulus_le_bytes();
            assert(bytes.len() <= p.len());
            let mut ok = bytes.len() != p.len();
            for i in 0..N {
                if !ok {
                    if (bytes[N - 1 - i] != p[N - 1 - i]) {
                        assert(bytes[N - 1 - i] < p[N - 1 - i]);
                        ok = true;
                    }
                }
            }
            assert(ok);
        }
        bytes
    }

    /// Decomposes \`self\` into its big endian byte decomposition as a \`[u8;N]\` array of length required to represent the field modulus
    /// This array will be zero padded should not all bytes be necessary to represent \`self\`.
    ///
    /// # Failures
    ///  The length N of the array must be big enough to contain all the bytes of the 'self',
    ///  and no more than the number of bytes required to represent the field modulus
    ///
    /// # Safety
    /// The result is ensured to be the canonical decomposition of the field element
    // docs:start:to_be_bytes
    pub fn to_be_bytes<let N: u32>(self: Self) -> [u8; N] {
        // docs:end:to_be_bytes
        static_assert(
            N <= modulus_le_bytes().len(),
            "N must be less than or equal to modulus_le_bytes().len()",
        );
        // Compute the byte decomposition
        let bytes = self.to_be_radix(256);

        if !is_unconstrained() {
            // Ensure that the byte decomposition does not overflow the modulus
            let p = modulus_be_bytes();
            assert(bytes.len() <= p.len());
            let mut ok = bytes.len() != p.len();
            for i in 0..N {
                if !ok {
                    if (bytes[i] != p[i]) {
                        assert(bytes[i] < p[i]);
                        ok = true;
                    }
                }
            }
            assert(ok);
        }
        bytes
    }

    fn to_le_radix<let N: u32>(self: Self, radix: u32) -> [u8; N] {
        // Brillig does not need an immediate radix
        if !crate::runtime::is_unconstrained() {
            static_assert(1 < radix, "radix must be greater than 1");
            static_assert(radix <= 256, "radix must be less than or equal to 256");
            static_assert(radix & (radix - 1) == 0, "radix must be a power of 2");
        }
        __to_le_radix(self, radix)
    }

    fn to_be_radix<let N: u32>(self: Self, radix: u32) -> [u8; N] {
        // Brillig does not need an immediate radix
        if !crate::runtime::is_unconstrained() {
            static_assert(1 < radix, "radix must be greater than 1");
            static_assert(radix <= 256, "radix must be less than or equal to 256");
            static_assert(radix & (radix - 1) == 0, "radix must be a power of 2");
        }
        __to_be_radix(self, radix)
    }

    // Returns self to the power of the given exponent value.
    // Caution: we assume the exponent fits into 32 bits
    // using a bigger bit size impacts negatively the performance and should be done only if the exponent does not fit in 32 bits
    pub fn pow_32(self, exponent: Field) -> Field {
        let mut r: Field = 1;
        let b: [bool; 32] = exponent.to_le_bits();

        for i in 1..33 {
            r *= r;
            r = (b[32 - i] as Field) * (r * self) + (1 - b[32 - i] as Field) * r;
        }
        r
    }

    // Parity of (prime) Field element, i.e. sgn0(x mod p) = false if x \`elem\` {0, ..., p-1} is even, otherwise sgn0(x mod p) = true.
    pub fn sgn0(self) -> bool {
        (self as u8) % 2 == 1
    }

    pub fn lt(self, another: Field) -> bool {
        if crate::compat::is_bn254() {
            bn254_lt(self, another)
        } else {
            lt_fallback(self, another)
        }
    }

    /// Convert a little endian byte array to a field element.
    /// If the provided byte array overflows the field modulus then the Field will silently wrap around.
    ///
    /// # Failures
    /// \`N\` must be no greater than the number of bytes required to represent the field modulus
    // docs:start:from_le_bytes
    pub fn from_le_bytes<let N: u32>(bytes: [u8; N]) -> Field {
        // docs:end:from_le_bytes
        static_assert(
            N <= modulus_le_bytes().len(),
            "N must be less than or equal to modulus_le_bytes().len()",
        );
        let mut v = 1;
        let mut result = 0;

        for i in 0..N {
            result += (bytes[i] as Field) * v;
            v = v * 256;
        }
        result
    }

    /// Convert a big endian byte array to a field element.
    /// If the provided byte array overflows the field modulus then the Field will silently wrap around.
    ///
    /// # Failures
    /// \`N\` must be no greater than the number of bytes required to represent the field modulus
    // docs:start:from_be_bytes
    pub fn from_be_bytes<let N: u32>(bytes: [u8; N]) -> Field {
        // docs:end:from_be_bytes
        static_assert(
            N <= modulus_be_bytes().len(),
            "N must be less than or equal to modulus_be_bytes().len()",
        );
        let mut v = 1;
        let mut result = 0;

        for i in 0..N {
            result += (bytes[N - 1 - i] as Field) * v;
            v = v * 256;
        }
        result
    }

    /// Convert a little endian byte array to a field element, asserting that the input is a
    /// canonical representation (strictly less than the field modulus).
    ///
    /// # Failures
    /// Causes a constraint failure if \`bytes\` encodes a value greater than or equal to the
    /// field modulus.
    // docs:start:from_le_bytes_checked
    pub fn from_le_bytes_checked<let N: u32>(bytes: [u8; N]) -> Field {
        // docs:end:from_le_bytes_checked
        let p = modulus_le_bytes();
        let mut ok = N != p.len();
        for i in 0..N {
            if !ok {
                if bytes[N - 1 - i] != p[N - 1 - i] {
                    assert(
                        bytes[N - 1 - i] < p[N - 1 - i],
                        "input bytes are not a canonical field representation",
                    );
                    ok = true;
                }
            }
        }
        assert(ok, "input bytes are not a canonical field representation");
        Field::from_le_bytes(bytes)
    }

    /// Convert a big endian byte array to a field element, asserting that the input is a
    /// canonical representation (strictly less than the field modulus).
    ///
    /// # Failures
    /// Causes a constraint failure if \`bytes\` encodes a value greater than or equal to the
    /// field modulus.
    // docs:start:from_be_bytes_checked
    pub fn from_be_bytes_checked<let N: u32>(bytes: [u8; N]) -> Field {
        // docs:end:from_be_bytes_checked
        let p = modulus_be_bytes();
        let mut ok = N != p.len();
        for i in 0..N {
            if !ok {
                if bytes[i] != p[i] {
                    assert(bytes[i] < p[i], "input bytes are not a canonical field representation");
                    ok = true;
                }
            }
        }
        assert(ok, "input bytes are not a canonical field representation");
        Field::from_be_bytes(bytes)
    }
}

#[builtin(apply_range_constraint)]
fn __assert_max_bit_size(value: Field, bit_size: u32) {}

// \`_radix\` must be less than 256
#[builtin(to_le_radix)]
fn __to_le_radix<let N: u32>(value: Field, radix: u32) -> [u8; N] {}

// \`_radix\` must be less than 256
#[builtin(to_be_radix)]
fn __to_be_radix<let N: u32>(value: Field, radix: u32) -> [u8; N] {}

/// Decomposes \`self\` into its little endian bit decomposition as a \`[bool; N]\` array.
/// This array will be zero padded should not all bits be necessary to represent \`self\`.
///
/// # Failures
/// Causes a constraint failure for \`Field\` values exceeding \`2^N\` as the resulting array will not
/// be able to represent the original \`Field\`.
///
/// # Safety
/// Values of \`N\` equal to or greater than the number of bits necessary to represent the \`Field\` modulus
/// (e.g. 254 for the BN254 field) allow for multiple bit decompositions. This is due to how the \`Field\` will
/// wrap around due to overflow when verifying the decomposition.
#[builtin(to_le_bits)]
fn __to_le_bits<let N: u32>(value: Field) -> [bool; N] {}

/// Decomposes \`self\` into its big endian bit decomposition as a \`[bool; N]\` array.
/// This array will be zero padded should not all bits be necessary to represent \`self\`.
///
/// # Failures
/// Causes a constraint failure for \`Field\` values exceeding \`2^N\` as the resulting array will not
/// be able to represent the original \`Field\`.
///
/// # Safety
/// Values of \`N\` equal to or greater than the number of bits necessary to represent the \`Field\` modulus
/// (e.g. 254 for the BN254 field) allow for multiple bit decompositions. This is due to how the \`Field\` will
/// wrap around due to overflow when verifying the decomposition.
#[builtin(to_be_bits)]
fn __to_be_bits<let N: u32>(value: Field) -> [bool; N] {}

#[builtin(modulus_num_bits)]
pub comptime fn modulus_num_bits() -> u64 {}

#[builtin(modulus_be_bits)]
pub comptime fn modulus_be_bits() -> [bool] {}

#[builtin(modulus_le_bits)]
pub comptime fn modulus_le_bits() -> [bool] {}

#[builtin(modulus_be_bytes)]
pub comptime fn modulus_be_bytes() -> [u8] {}

#[builtin(modulus_le_bytes)]
pub comptime fn modulus_le_bytes() -> [u8] {}

/// An unconstrained only built in to efficiently compare fields.
#[builtin(field_less_than)]
unconstrained fn __field_less_than(x: Field, y: Field) -> bool {}

pub(crate) unconstrained fn field_less_than(x: Field, y: Field) -> bool {
    __field_less_than(x, y)
}

fn lt_fallback(x: Field, y: Field) -> bool {
    if is_unconstrained() {
        // Safety: unconstrained context
        unsafe {
            field_less_than(x, y)
        }
    } else {
        let x_bytes: [u8; 32] = x.to_le_bytes();
        let y_bytes: [u8; 32] = y.to_le_bytes();
        let mut x_is_lt = false;
        let mut done = false;
        for i in 0..32 {
            if (!done) {
                let x_byte = x_bytes[32 - 1 - i] as u8;
                let y_byte = y_bytes[32 - 1 - i] as u8;
                let bytes_match = x_byte == y_byte;
                if !bytes_match {
                    x_is_lt = x_byte < y_byte;
                    done = true;
                }
            }
        }
        x_is_lt
    }
}

mod tests {
    use crate::{panic::panic, runtime, static_assert};
    use super::{
        field_less_than, modulus_be_bits, modulus_be_bytes, modulus_le_bits, modulus_le_bytes,
    };

    #[test]
    // docs:start:to_be_bits_example
    fn test_to_be_bits() {
        let field = 2;
        let bits: [bool; 8] = field.to_be_bits();
        assert_eq(bits, [false, false, false, false, false, false, true, false]);
    }
    // docs:end:to_be_bits_example

    #[test]
    // docs:start:to_le_bits_example
    fn test_to_le_bits() {
        let field = 2;
        let bits: [bool; 8] = field.to_le_bits();
        assert_eq(bits, [false, true, false, false, false, false, false, false]);
    }
    // docs:end:to_le_bits_example

    #[test]
    // docs:start:to_be_bytes_example
    fn test_to_be_bytes() {
        let field = 2;
        let bytes: [u8; 8] = field.to_be_bytes();
        assert_eq(bytes, [0, 0, 0, 0, 0, 0, 0, 2]);
        assert_eq(Field::from_be_bytes::<8>(bytes), field);
    }
    // docs:end:to_be_bytes_example

    #[test]
    // docs:start:to_le_bytes_example
    fn test_to_le_bytes() {
        let field = 2;
        let bytes: [u8; 8] = field.to_le_bytes();
        assert_eq(bytes, [2, 0, 0, 0, 0, 0, 0, 0]);
        assert_eq(Field::from_le_bytes::<8>(bytes), field);
    }
    // docs:end:to_le_bytes_example

    #[test]
    // docs:start:to_be_radix_example
    fn test_to_be_radix() {
        // 259, in base 256, big endian, is [1, 3].
        // i.e. 3 * 256^0 + 1 * 256^1
        let field = 259;

        // The radix (in this example, 256) must be a power of 2.
        // The length of the returned byte array can be specified to be
        // >= the amount of space needed.
        let bytes: [u8; 8] = field.to_be_radix(256);
        assert_eq(bytes, [0, 0, 0, 0, 0, 0, 1, 3]);
        assert_eq(Field::from_be_bytes::<8>(bytes), field);
    }
    // docs:end:to_be_radix_example

    #[test]
    // docs:start:to_le_radix_example
    fn test_to_le_radix() {
        // 259, in base 256, little endian, is [3, 1].
        // i.e. 3 * 256^0 + 1 * 256^1
        let field = 259;

        // The radix (in this example, 256) must be a power of 2.
        // The length of the returned byte array can be specified to be
        // >= the amount of space needed.
        let bytes: [u8; 8] = field.to_le_radix(256);
        assert_eq(bytes, [3, 1, 0, 0, 0, 0, 0, 0]);
        assert_eq(Field::from_le_bytes::<8>(bytes), field);
    }
    // docs:end:to_le_radix_example

    #[test(should_fail_with = "radix must be greater than 1")]
    fn test_to_le_radix_1() {
        // this test should only fail in constrained mode
        if !runtime::is_unconstrained() {
            let field = 2;
            let _: [u8; 8] = field.to_le_radix(1);
        } else {
            panic("radix must be greater than 1");
        }
    }

    // Updated test to account for Brillig restriction that radix must be greater than 2
    #[test(should_fail_with = "radix must be greater than 1")]
    fn test_to_le_radix_brillig_1() {
        // this test should only fail in constrained mode
        if !runtime::is_unconstrained() {
            let field = 1;
            let _: [u8; 8] = field.to_le_radix(1);
        } else {
            panic("radix must be greater than 1");
        }
    }

    #[test(should_fail_with = "radix must be a power of 2")]
    fn test_to_le_radix_3() {
        // this test should only fail in constrained mode
        if !runtime::is_unconstrained() {
            let field = 2;
            let _: [u8; 8] = field.to_le_radix(3);
        } else {
            panic("radix must be a power of 2");
        }
    }

    #[test]
    fn test_to_le_radix_brillig_3() {
        // this test should only fail in constrained mode
        if runtime::is_unconstrained() {
            let field = 1;
            let out: [u8; 8] = field.to_le_radix(3);
            let mut expected = [0; 8];
            expected[0] = 1;
            assert(out == expected, "unexpected result");
        }
    }

    #[test(should_fail_with = "radix must be less than or equal to 256")]
    fn test_to_le_radix_512() {
        // this test should only fail in constrained mode
        if !runtime::is_unconstrained() {
            let field = 2;
            let _: [u8; 8] = field.to_le_radix(512);
        } else {
            panic("radix must be less than or equal to 256")
        }
    }

    #[test(should_fail_with = "Field failed to decompose into specified 16 limbs")]
    unconstrained fn not_enough_limbs_brillig() {
        let _: [u8; 16] = 0x100000000000000000000000000000000.to_le_bytes();
    }

    #[test(should_fail_with = "Field failed to decompose into specified 16 limbs")]
    fn not_enough_limbs() {
        let _: [u8; 16] = 0x100000000000000000000000000000000.to_le_bytes();
    }

    #[test(should_fail_with = "Field failed to decompose into specified 0 limbs")]
    unconstrained fn non_zero_field_to_le_bytes_zero_limbs() {
        let _: [u8; 0] = 5.to_le_bytes();
    }

    #[test(should_fail_with = "Field failed to decompose into specified 0 limbs")]
    unconstrained fn non_zero_field_to_be_bytes_zero_limbs() {
        let _: [u8; 0] = 5.to_be_bytes();
    }

    #[test]
    unconstrained fn test_field_less_than() {
        assert(field_less_than(0, 1));
        assert(field_less_than(0, 0x100));
        assert(field_less_than(0x100, 0 - 1));
        assert(!field_less_than(0 - 1, 0));
    }

    #[test]
    unconstrained fn test_large_field_values_unconstrained() {
        let large_field = 0xffffffffffffffff;

        let bits: [bool; 64] = large_field.to_le_bits();
        assert_eq(bits[0], true);

        let bytes: [u8; 8] = large_field.to_le_bytes();
        assert_eq(Field::from_le_bytes::<8>(bytes), large_field);

        let radix_bytes: [u8; 8] = large_field.to_le_radix(256);
        assert_eq(Field::from_le_bytes::<8>(radix_bytes), large_field);
    }

    #[test]
    fn test_large_field_values() {
        let large_val = 0xffffffffffffffff;

        let bits: [bool; 64] = large_val.to_le_bits();
        assert_eq(bits[0], true);

        let bytes: [u8; 8] = large_val.to_le_bytes();
        assert_eq(Field::from_le_bytes::<8>(bytes), large_val);

        let radix_bytes: [u8; 8] = large_val.to_le_radix(256);
        assert_eq(Field::from_le_bytes::<8>(radix_bytes), large_val);
    }

    #[test]
    fn test_decomposition_edge_cases() {
        let zero_bits: [bool; 8] = 0.to_le_bits();
        assert_eq(zero_bits, [false; 8]);

        let zero_bytes: [u8; 8] = 0.to_le_bytes();
        assert_eq(zero_bytes, [0; 8]);

        let one_bits: [bool; 8] = 1.to_le_bits();
        let expected: [bool; 8] = [true, false, false, false, false, false, false, false];
        assert_eq(one_bits, expected);

        let pow2_bits: [bool; 8] = 4.to_le_bits();
        let expected: [bool; 8] = [false, false, true, false, false, false, false, false];
        assert_eq(pow2_bits, expected);
    }

    #[test]
    fn test_pow_32() {
        assert_eq(2.pow_32(3), 8);
        assert_eq(3.pow_32(2), 9);
        assert_eq(5.pow_32(0), 1);
        assert_eq(7.pow_32(1), 7);

        assert_eq(2.pow_32(10), 1024);

        assert_eq(0.pow_32(5), 0);
        assert_eq(0.pow_32(0), 1);

        assert_eq(1.pow_32(100), 1);
    }

    #[test]
    fn test_sgn0() {
        assert_eq(0.sgn0(), false);
        assert_eq(2.sgn0(), false);
        assert_eq(4.sgn0(), false);
        assert_eq(100.sgn0(), false);

        assert_eq(1.sgn0(), true);
        assert_eq(3.sgn0(), true);
        assert_eq(5.sgn0(), true);
        assert_eq(101.sgn0(), true);
    }

    #[test(should_fail_with = "Field failed to decompose into specified 8 limbs")]
    fn test_bit_decomposition_overflow() {
        // 8 bits can't represent large field values
        let large_val = 0x1000000000000000;
        let _: [bool; 8] = large_val.to_le_bits();
    }

    #[test(should_fail_with = "Field failed to decompose into specified 4 limbs")]
    fn test_byte_decomposition_overflow() {
        // 4 bytes can't represent large field values
        let large_val = 0x1000000000000000;
        let _: [u8; 4] = large_val.to_le_bytes();
    }

    #[test]
    fn test_to_from_be_bytes_bn254_edge_cases() {
        if crate::compat::is_bn254() {
            // checking that decrementing this byte produces the expected 32 BE bytes for (modulus - 1)
            let mut p_minus_1_bytes: [u8; 32] = modulus_be_bytes().as_array();
            assert(p_minus_1_bytes[32 - 1] > 0);
            p_minus_1_bytes[32 - 1] -= 1;

            let p_minus_1 = Field::from_be_bytes::<32>(p_minus_1_bytes);
            assert_eq(p_minus_1 + 1, 0);

            // checking that converting (modulus - 1) from and then to 32 BE bytes produces the same bytes
            let p_minus_1_converted_bytes: [u8; 32] = p_minus_1.to_be_bytes();
            assert_eq(p_minus_1_converted_bytes, p_minus_1_bytes);

            // checking that incrementing this byte produces 32 BE bytes for (modulus + 1)
            let mut p_plus_1_bytes: [u8; 32] = modulus_be_bytes().as_array();
            assert(p_plus_1_bytes[32 - 1] < 255);
            p_plus_1_bytes[32 - 1] += 1;

            let p_plus_1 = Field::from_be_bytes::<32>(p_plus_1_bytes);
            assert_eq(p_plus_1, 1);

            // checking that converting p_plus_1 to 32 BE bytes produces the same
            // byte set to 1 as p_plus_1_bytes and otherwise zeroes
            let mut p_plus_1_converted_bytes: [u8; 32] = p_plus_1.to_be_bytes();
            assert_eq(p_plus_1_converted_bytes[32 - 1], 1);
            p_plus_1_converted_bytes[32 - 1] = 0;
            assert_eq(p_plus_1_converted_bytes, [0; 32]);

            // checking that Field::from_be_bytes::<32> on the Field modulus produces 0
            assert_eq(modulus_be_bytes().len(), 32);
            let p = Field::from_be_bytes::<32>(modulus_be_bytes().as_array());
            assert_eq(p, 0);

            // checking that converting 0 to 32 BE bytes produces 32 zeroes
            let p_bytes: [u8; 32] = 0.to_be_bytes();
            assert_eq(p_bytes, [0; 32]);
        }
    }

    #[test]
    fn test_to_from_le_bytes_bn254_edge_cases() {
        if crate::compat::is_bn254() {
            // checking that decrementing this byte produces the expected 32 LE bytes for (modulus - 1)
            let mut p_minus_1_bytes: [u8; 32] = modulus_le_bytes().as_array();
            assert(p_minus_1_bytes[0] > 0);
            p_minus_1_bytes[0] -= 1;

            let p_minus_1 = Field::from_le_bytes::<32>(p_minus_1_bytes);
            assert_eq(p_minus_1 + 1, 0);

            // checking that converting (modulus - 1) from and then to 32 BE bytes produces the same bytes
            let p_minus_1_converted_bytes: [u8; 32] = p_minus_1.to_le_bytes();
            assert_eq(p_minus_1_converted_bytes, p_minus_1_bytes);

            // checking that incrementing this byte produces 32 LE bytes for (modulus + 1)
            let mut p_plus_1_bytes: [u8; 32] = modulus_le_bytes().as_array();
            assert(p_plus_1_bytes[0] < 255);
            p_plus_1_bytes[0] += 1;

            let p_plus_1 = Field::from_le_bytes::<32>(p_plus_1_bytes);
            assert_eq(p_plus_1, 1);

            // checking that converting p_plus_1 to 32 LE bytes produces the same
            // byte set to 1 as p_plus_1_bytes and otherwise zeroes
            let mut p_plus_1_converted_bytes: [u8; 32] = p_plus_1.to_le_bytes();
            assert_eq(p_plus_1_converted_bytes[0], 1);
            p_plus_1_converted_bytes[0] = 0;
            assert_eq(p_plus_1_converted_bytes, [0; 32]);

            // checking that Field::from_le_bytes::<32> on the Field modulus produces 0
            assert_eq(modulus_le_bytes().len(), 32);
            let p = Field::from_le_bytes::<32>(modulus_le_bytes().as_array());
            assert_eq(p, 0);

            // checking that converting 0 to 32 LE bytes produces 32 zeroes
            let p_bytes: [u8; 32] = 0.to_le_bytes();
            assert_eq(p_bytes, [0; 32]);
        }
    }

    #[test]
    fn test_from_le_bytes_checked_accepts_modulus_minus_one() {
        if crate::compat::is_bn254() {
            let mut p_minus_1_bytes: [u8; 32] = modulus_le_bytes().as_array();
            assert(p_minus_1_bytes[0] > 0);
            p_minus_1_bytes[0] -= 1;
            let p_minus_1 = Field::from_le_bytes_checked::<32>(p_minus_1_bytes);
            assert_eq(p_minus_1 + 1, 0);
        }
    }

    #[test(should_fail_with = "input bytes are not a canonical field representation")]
    fn test_from_le_bytes_checked_rejects_modulus() {
        if crate::compat::is_bn254() {
            let _ = Field::from_le_bytes_checked::<32>(modulus_le_bytes().as_array());
        } else {
            panic("input bytes are not a canonical field representation");
        }
    }

    #[test(should_fail_with = "input bytes are not a canonical field representation")]
    fn test_from_le_bytes_checked_rejects_modulus_plus_one() {
        if crate::compat::is_bn254() {
            let mut p_plus_1_bytes: [u8; 32] = modulus_le_bytes().as_array();
            assert(p_plus_1_bytes[0] < 255);
            p_plus_1_bytes[0] += 1;
            let _ = Field::from_le_bytes_checked::<32>(p_plus_1_bytes);
        } else {
            panic("input bytes are not a canonical field representation");
        }
    }

    #[test]
    fn test_from_be_bytes_checked_accepts_modulus_minus_one() {
        if crate::compat::is_bn254() {
            let mut p_minus_1_bytes: [u8; 32] = modulus_be_bytes().as_array();
            assert(p_minus_1_bytes[32 - 1] > 0);
            p_minus_1_bytes[32 - 1] -= 1;
            let p_minus_1 = Field::from_be_bytes_checked::<32>(p_minus_1_bytes);
            assert_eq(p_minus_1 + 1, 0);
        }
    }

    #[test(should_fail_with = "input bytes are not a canonical field representation")]
    fn test_from_be_bytes_checked_rejects_modulus() {
        if crate::compat::is_bn254() {
            let _ = Field::from_be_bytes_checked::<32>(modulus_be_bytes().as_array());
        } else {
            panic("input bytes are not a canonical field representation");
        }
    }

    #[test(should_fail_with = "input bytes are not a canonical field representation")]
    fn test_from_be_bytes_checked_rejects_modulus_plus_one() {
        if crate::compat::is_bn254() {
            let mut p_plus_1_bytes: [u8; 32] = modulus_be_bytes().as_array();
            assert(p_plus_1_bytes[32 - 1] < 255);
            p_plus_1_bytes[32 - 1] += 1;
            let _ = Field::from_be_bytes_checked::<32>(p_plus_1_bytes);
        } else {
            panic("input bytes are not a canonical field representation");
        }
    }

    #[test]
    fn test_from_bytes_checked_small_n() {
        // For N < modulus_bytes().len(), the input cannot overflow the modulus, so the checked
        // variants behave identically to the unchecked ones.
        let le_bytes: [u8; 8] = [3, 1, 0, 0, 0, 0, 0, 0];
        assert_eq(Field::from_le_bytes_checked::<8>(le_bytes), 259);
        let be_bytes: [u8; 8] = [0, 0, 0, 0, 0, 0, 1, 3];
        assert_eq(Field::from_be_bytes_checked::<8>(be_bytes), 259);
    }

    /// Convert a little endian bit array to a field element.
    /// If the provided bit array overflows the field modulus then the Field will silently wrap around.
    fn from_le_bits<let N: u32>(bits: [bool; N]) -> Field {
        static_assert(
            N <= modulus_le_bits().len(),
            "N must be less than or equal to modulus_le_bits().len()",
        );
        let mut v = 1;
        let mut result = 0;

        for i in 0..N {
            result += (bits[i] as Field) * v;
            v = v * 2;
        }
        result
    }

    /// Convert a big endian bit array to a field element.
    /// If the provided bit array overflows the field modulus then the Field will silently wrap around.
    fn from_be_bits<let N: u32>(bits: [bool; N]) -> Field {
        let mut v = 1;
        let mut result = 0;

        for i in 0..N {
            result += (bits[N - 1 - i] as Field) * v;
            v = v * 2;
        }
        result
    }

    #[test]
    fn test_to_from_be_bits_bn254_edge_cases() {
        if crate::compat::is_bn254() {
            // checking that decrementing this bit produces the expected 254 BE bits for (modulus - 1)
            let mut p_minus_1_bits: [bool; 254] = modulus_be_bits().as_array();
            assert(p_minus_1_bits[254 - 1]);
            p_minus_1_bits[254 - 1] = false;

            let p_minus_1 = from_be_bits::<254>(p_minus_1_bits);
            assert_eq(p_minus_1 + 1, 0);

            // checking that converting (modulus - 1) from and then to 254 BE bits produces the same bits
            let p_minus_1_converted_bits: [bool; 254] = p_minus_1.to_be_bits();
            assert_eq(p_minus_1_converted_bits, p_minus_1_bits);

            // checking that incrementing this bit produces 254 BE bits for (modulus + 4)
            let mut p_plus_4_bits: [bool; 254] = modulus_be_bits().as_array();
            assert(!p_plus_4_bits[254 - 3]);
            p_plus_4_bits[254 - 3] = true;

            let p_plus_4 = from_be_bits::<254>(p_plus_4_bits);
            assert_eq(p_plus_4, 4);

            // checking that converting p_plus_4 to 254 BE bits produces the same
            // bit set to 1 as p_plus_4_bits and otherwise zeroes
            let mut p_plus_4_converted_bits: [bool; 254] = p_plus_4.to_be_bits();
            assert(p_plus_4_converted_bits[254 - 3]);
            p_plus_4_converted_bits[254 - 3] = false;
            assert_eq(p_plus_4_converted_bits, [false; 254]);

            // checking that Field::from_be_bits::<254> on the Field modulus produces 0
            assert_eq(modulus_be_bits().len(), 254);
            let p = from_be_bits::<254>(modulus_be_bits().as_array());
            assert_eq(p, 0);

            // checking that converting 0 to 254 BE bits produces 254 false values
            let p_bits: [bool; 254] = 0.to_be_bits();
            assert_eq(p_bits, [false; 254]);
        }
    }

    #[test]
    fn test_to_from_le_bits_bn254_edge_cases() {
        if crate::compat::is_bn254() {
            // checking that decrementing this bit produces the expected 254 LE bits for (modulus - 1)
            let mut p_minus_1_bits: [bool; 254] = modulus_le_bits().as_array();
            assert(p_minus_1_bits[0]);
            p_minus_1_bits[0] = false;

            let p_minus_1 = from_le_bits::<254>(p_minus_1_bits);
            assert_eq(p_minus_1 + 1, 0);

            // checking that converting (modulus - 1) from and then to 254 BE bits produces the same bits
            let p_minus_1_converted_bits: [bool; 254] = p_minus_1.to_le_bits();
            assert_eq(p_minus_1_converted_bits, p_minus_1_bits);

            // checking that incrementing this bit produces 254 LE bits for (modulus + 4)
            let mut p_plus_4_bits: [bool; 254] = modulus_le_bits().as_array();
            assert(!p_plus_4_bits[2]);
            p_plus_4_bits[2] = true;

            let p_plus_4 = from_le_bits::<254>(p_plus_4_bits);
            assert_eq(p_plus_4, 4);

            // checking that converting p_plus_4 to 254 LE bits produces the same
            // bit set to 1 as p_plus_4_bits and otherwise zeroes
            let mut p_plus_4_converted_bits: [bool; 254] = p_plus_4.to_le_bits();
            assert(p_plus_4_converted_bits[2]);
            p_plus_4_converted_bits[2] = false;
            assert_eq(p_plus_4_converted_bits, [false; 254]);

            // checking that Field::from_le_bits::<254> on the Field modulus produces 0
            assert_eq(modulus_le_bits().len(), 254);
            let p = from_le_bits::<254>(modulus_le_bits().as_array());
            assert_eq(p, 0);

            // checking that converting 0 to 254 LE bits produces 254 false values
            let p_bits: [bool; 254] = 0.to_le_bits();
            assert_eq(p_bits, [false; 254]);
        }
    }

    #[test(should_fail_with = "call to assert_max_bit_size")]
    fn max_bit_size_too_large() {
        let x: Field = 0x010000;
        x.assert_max_bit_size::<16>();
    }

}
`,path:"std/field/mod.nr",function_locations:[{start:380,name:"Field::assert_max_bit_size"},{start:1196,name:"Field::to_le_bits"},{start:2387,name:"Field::to_be_bits"},{start:3562,name:"Field::to_le_bytes"},{start:5033,name:"Field::to_be_bytes"},{start:5904,name:"Field::to_le_radix"},{start:6362,name:"Field::to_be_radix"},{start:7053,name:"Field::pow_32"},{start:7455,name:"Field::sgn0"},{start:7538,name:"Field::lt"},{start:8073,name:"Field::from_le_bytes"},{start:8820,name:"Field::from_be_bytes"},{start:9611,name:"Field::from_le_bytes_checked"},{start:10620,name:"Field::from_be_bytes_checked"},{start:11202,name:"__assert_max_bit_size"},{start:11330,name:"__to_le_radix"},{start:11458,name:"__to_be_radix"},{start:12179,name:"__to_le_bits"},{start:12897,name:"__to_be_bits"},{start:12972,name:"modulus_num_bits"},{start:13048,name:"modulus_be_bits"},{start:13124,name:"modulus_le_bits"},{start:13200,name:"modulus_be_bytes"},{start:13276,name:"modulus_le_bytes"},{start:13437,name:"__field_less_than"},{start:13513,name:"field_less_than"},{start:13589,name:"lt_fallback"},{start:14551,name:"tests::test_to_be_bits"},{start:14824,name:"tests::test_to_le_bits"},{start:15099,name:"tests::test_to_be_bytes"},{start:15405,name:"tests::test_to_le_bytes"},{start:15711,name:"tests::test_to_be_radix"},{start:16293,name:"tests::test_to_le_radix"},{start:16893,name:"tests::test_to_le_radix_1"},{start:17346,name:"tests::test_to_le_radix_brillig_1"},{start:17700,name:"tests::test_to_le_radix_3"},{start:18011,name:"tests::test_to_le_radix_brillig_3"},{start:18439,name:"tests::test_to_le_radix_512"},{start:18848,name:"tests::not_enough_limbs_brillig"},{start:19044,name:"tests::not_enough_limbs"},{start:19274,name:"tests::non_zero_field_to_le_bytes_zero_limbs"},{start:19469,name:"tests::non_zero_field_to_be_bytes_zero_limbs"},{start:19576,name:"tests::test_field_less_than"},{start:19831,name:"tests::test_large_field_values_unconstrained"},{start:20284,name:"tests::test_large_field_values"},{start:20731,name:"tests::test_decomposition_edge_cases"},{start:21321,name:"tests::test_pow_32"},{start:21650,name:"tests::test_sgn0"},{start:22072,name:"tests::test_bit_decomposition_overflow"},{start:22354,name:"tests::test_byte_decomposition_overflow"},{start:22571,name:"tests::test_to_from_be_bytes_bn254_edge_cases"},{start:24522,name:"tests::test_to_from_le_bytes_bn254_edge_cases"},{start:26457,name:"tests::test_from_le_bytes_checked_accepts_modulus_minus_one"},{start:26936,name:"tests::test_from_le_bytes_checked_rejects_modulus"},{start:27321,name:"tests::test_from_le_bytes_checked_rejects_modulus_plus_one"},{start:27776,name:"tests::test_from_be_bytes_checked_accepts_modulus_minus_one"},{start:28265,name:"tests::test_from_be_bytes_checked_rejects_modulus"},{start:28650,name:"tests::test_from_be_bytes_checked_rejects_modulus_plus_one"},{start:29094,name:"tests::test_from_bytes_checked_small_n"},{start:29739,name:"tests::from_le_bits"},{start:30286,name:"tests::from_be_bits"},{start:30532,name:"tests::test_to_from_be_bits_bn254_edge_cases"},{start:32465,name:"tests::test_to_from_le_bits_bn254_edge_cases"},{start:34397,name:"tests::max_bit_size_too_large"}]},17:{source:`// Exposed only for usage in \`std::meta\`
pub(crate) mod poseidon2;

use crate::default::Default;
use crate::embedded_curve_ops::{
    EmbeddedCurvePoint, EmbeddedCurveScalar, multi_scalar_mul, multi_scalar_mul_array_return,
};
use crate::meta::derive_via;
use crate::static_assert;

/// The size of the state accepted by the backend in \`poseidon2_permutation\`.
global POSEIDON2_CONFIG_STATE_SIZE: u32 = poseidon2_config_state_size();

#[foreign(sha256_compression)]
// docs:start:sha256_compression
pub fn sha256_compression(input: [u32; 16], state: [u32; 8]) -> [u32; 8] {}
// docs:end:sha256_compression

#[foreign(keccakf1600)]
// docs:start:keccakf1600
pub fn keccakf1600(input: [u64; 25]) -> [u64; 25] {}
// docs:end:keccakf1600

pub mod keccak {
    #[deprecated("This function has been moved to std::hash::keccakf1600")]
    pub fn keccakf1600(input: [u64; 25]) -> [u64; 25] {
        super::keccakf1600(input)
    }
}

#[foreign(blake2s)]
// docs:start:blake2s
pub fn blake2s<let N: u32>(input: [u8; N]) -> [u8; 32]
// docs:end:blake2s
{}

// docs:start:blake3
pub fn blake3<let N: u32>(input: [u8; N]) -> [u8; 32]
// docs:end:blake3
{
    if crate::runtime::is_unconstrained() {
        // Temporary measure while Barretenberg is main proving system.
        // Please open an issue if you're working on another proving system and running into problems due to this.
        crate::static_assert(
            N <= 1024,
            "Barretenberg cannot prove blake3 hashes with inputs larger than 1024 bytes",
        );
    }
    __blake3(input)
}

#[foreign(blake3)]
fn __blake3<let N: u32>(input: [u8; N]) -> [u8; 32] {}

// docs:start:pedersen_commitment
pub fn pedersen_commitment<let N: u32>(input: [Field; N]) -> EmbeddedCurvePoint {
    // docs:end:pedersen_commitment
    pedersen_commitment_with_separator(input, 0)
}

#[inline_always]
pub fn pedersen_commitment_with_separator<let N: u32>(
    input: [Field; N],
    separator: u32,
) -> EmbeddedCurvePoint {
    let mut points = [EmbeddedCurveScalar { lo: 0, hi: 0 }; N];
    for i in 0..N {
        points[i] = EmbeddedCurveScalar::from_field(input[i]);
    }
    let generators = derive_generators("DEFAULT_DOMAIN_SEPARATOR".as_bytes(), separator);
    multi_scalar_mul(generators, points)
}

// docs:start:pedersen_hash
pub fn pedersen_hash<let N: u32>(input: [Field; N]) -> Field
// docs:end:pedersen_hash
{
    pedersen_hash_with_separator(input, 0)
}

#[no_predicates]
pub fn pedersen_hash_with_separator<let N: u32>(input: [Field; N], separator: u32) -> Field {
    let mut scalars: [EmbeddedCurveScalar; N + 1] = [EmbeddedCurveScalar { lo: 0, hi: 0 }; N + 1];
    let mut generators: [EmbeddedCurvePoint; N + 1] =
        [EmbeddedCurvePoint::point_at_infinity(); N + 1];
    crate::assert_constant(separator);
    let domain_generators: [EmbeddedCurvePoint; N] =
        derive_generators("DEFAULT_DOMAIN_SEPARATOR".as_bytes(), separator);

    for i in 0..N {
        scalars[i] = EmbeddedCurveScalar::from_field(input[i]);
        generators[i] = domain_generators[i];
    }
    scalars[N] = EmbeddedCurveScalar { lo: N as Field, hi: 0 as Field };

    let length_generator: [EmbeddedCurvePoint; 1] =
        derive_generators("pedersen_hash_length".as_bytes(), 0);
    generators[N] = length_generator[0];
    multi_scalar_mul_array_return(generators, scalars, true)[0].x
}

#[field(bn254)]
#[inline_always]
pub fn derive_generators<let N: u32, let M: u32>(
    domain_separator_bytes: [u8; M],
    starting_index: u32,
) -> [EmbeddedCurvePoint; N] {
    crate::assert_constant(domain_separator_bytes);
    crate::assert_constant(starting_index);
    __derive_generators(domain_separator_bytes, starting_index)
}

#[builtin(derive_pedersen_generators)]
#[field(bn254)]
fn __derive_generators<let N: u32, let M: u32>(
    domain_separator_bytes: [u8; M],
    starting_index: u32,
) -> [EmbeddedCurvePoint; N] {}

pub fn poseidon2_permutation<let N: u32>(input: [Field; N]) -> [Field; N] {
    static_assert(
        N == POSEIDON2_CONFIG_STATE_SIZE,
        f"the input length must equal the state size in the Poseidon2 config; expected {POSEIDON2_CONFIG_STATE_SIZE}, got {N}",
    );
    poseidon2_permutation_internal(input)
}

#[foreign(poseidon2_permutation)]
fn poseidon2_permutation_internal<let N: u32>(input: [Field; N]) -> [Field; N] {}

#[foreign(poseidon2_config_state_size)]
comptime fn poseidon2_config_state_size() -> u32 {}

// Generic hashing support.
// Partially ported and impacted by rust.

// Hash trait shall be implemented per type.
#[derive_via(derive_hash)]
pub trait Hash {
    fn hash<H>(self, state: &mut H)
    where
        H: Hasher;
}

// docs:start:derive_hash
comptime fn derive_hash(s: TypeDefinition) -> Quoted {
    let name = quote { $crate::hash::Hash };
    let signature = quote { fn hash<H>(_self: Self, _state: &mut H) where H: $crate::hash::Hasher };
    let for_each_field = |name| quote { _self.$name.hash(_state); };
    crate::meta::make_trait_impl(
        s,
        name,
        signature,
        for_each_field,
        quote {},
        |fields| fields,
    )
}
// docs:end:derive_hash

// Hasher trait shall be implemented by algorithms to provide hash-agnostic means.
// TODO: consider making the types generic here ([u8], [Field], etc.)
pub trait Hasher {
    fn finish(self) -> Field;

    /// Returns the hash value without consuming the hasher.
    /// Override this for more efficient implementations that avoid copying.
    /// TODO: deprecate finish() and replace it
    fn finish_ref(&self) -> Field {
        (*self).finish()
    }

    fn write(&mut self, input: Field);
}

// BuildHasher is a factory trait, responsible for production of specific Hasher.
pub trait BuildHasher {
    type H: Hasher;

    fn build_hasher(self) -> H;
}

pub struct BuildHasherDefault<H>;

impl<H> BuildHasher for BuildHasherDefault<H>
where
    H: Hasher + Default,
{
    type H = H;

    fn build_hasher(_self: Self) -> H {
        H::default()
    }
}

impl<H> Default for BuildHasherDefault<H>
where
    H: Hasher + Default,
{
    fn default() -> Self {
        BuildHasherDefault {}
    }
}

impl Hash for Field {
    fn hash<H>(self, state: &mut H)
    where
        H: Hasher,
    {
        H::write(state, self);
    }
}

impl Hash for u8 {
    fn hash<H>(self, state: &mut H)
    where
        H: Hasher,
    {
        H::write(state, self as Field);
    }
}

impl Hash for u16 {
    fn hash<H>(self, state: &mut H)
    where
        H: Hasher,
    {
        H::write(state, self as Field);
    }
}

impl Hash for u32 {
    fn hash<H>(self, state: &mut H)
    where
        H: Hasher,
    {
        H::write(state, self as Field);
    }
}

impl Hash for u64 {
    fn hash<H>(self, state: &mut H)
    where
        H: Hasher,
    {
        H::write(state, self as Field);
    }
}

impl Hash for u128 {
    fn hash<H>(self, state: &mut H)
    where
        H: Hasher,
    {
        H::write(state, self as Field);
    }
}

impl Hash for i8 {
    fn hash<H>(self, state: &mut H)
    where
        H: Hasher,
    {
        H::write(state, self as u8 as Field);
    }
}

impl Hash for i16 {
    fn hash<H>(self, state: &mut H)
    where
        H: Hasher,
    {
        H::write(state, self as u16 as Field);
    }
}

impl Hash for i32 {
    fn hash<H>(self, state: &mut H)
    where
        H: Hasher,
    {
        H::write(state, self as u32 as Field);
    }
}

impl Hash for i64 {
    fn hash<H>(self, state: &mut H)
    where
        H: Hasher,
    {
        H::write(state, self as u64 as Field);
    }
}

impl Hash for bool {
    fn hash<H>(self, state: &mut H)
    where
        H: Hasher,
    {
        H::write(state, self as Field);
    }
}

impl Hash for () {
    fn hash<H>(_self: Self, _state: &mut H)
    where
        H: Hasher,
    {}
}

impl<T, let N: u32> Hash for [T; N]
where
    T: Hash,
{
    fn hash<H>(self, state: &mut H)
    where
        H: Hasher,
    {
        for elem in self {
            elem.hash(state);
        }
    }
}

impl<T> Hash for [T]
where
    T: Hash,
{
    fn hash<H>(self, state: &mut H)
    where
        H: Hasher,
    {
        self.len().hash(state);
        for elem in self {
            elem.hash(state);
        }
    }
}

impl<A> Hash for (A,)
where
    A: Hash,
{
    fn hash<H>(self, state: &mut H)
    where
        H: Hasher,
    {
        self.0.hash(state);
    }
}

impl<A, B> Hash for (A, B)
where
    A: Hash,
    B: Hash,
{
    fn hash<H>(self, state: &mut H)
    where
        H: Hasher,
    {
        self.0.hash(state);
        self.1.hash(state);
    }
}

impl<A, B, C> Hash for (A, B, C)
where
    A: Hash,
    B: Hash,
    C: Hash,
{
    fn hash<H>(self, state: &mut H)
    where
        H: Hasher,
    {
        self.0.hash(state);
        self.1.hash(state);
        self.2.hash(state);
    }
}

impl<A, B, C, D> Hash for (A, B, C, D)
where
    A: Hash,
    B: Hash,
    C: Hash,
    D: Hash,
{
    fn hash<H>(self, state: &mut H)
    where
        H: Hasher,
    {
        self.0.hash(state);
        self.1.hash(state);
        self.2.hash(state);
        self.3.hash(state);
    }
}

impl<A, B, C, D, E> Hash for (A, B, C, D, E)
where
    A: Hash,
    B: Hash,
    C: Hash,
    D: Hash,
    E: Hash,
{
    fn hash<H>(self, state: &mut H)
    where
        H: Hasher,
    {
        self.0.hash(state);
        self.1.hash(state);
        self.2.hash(state);
        self.3.hash(state);
        self.4.hash(state);
    }
}

impl<A, B, C, D, E, F> Hash for (A, B, C, D, E, F)
where
    A: Hash,
    B: Hash,
    C: Hash,
    D: Hash,
    E: Hash,
    F: Hash,
{
    fn hash<H>(self, state: &mut H)
    where
        H: Hasher,
    {
        self.0.hash(state);
        self.1.hash(state);
        self.2.hash(state);
        self.3.hash(state);
        self.4.hash(state);
        self.5.hash(state);
    }
}

impl<A, B, C, D, E, F, G> Hash for (A, B, C, D, E, F, G)
where
    A: Hash,
    B: Hash,
    C: Hash,
    D: Hash,
    E: Hash,
    F: Hash,
    G: Hash,
{
    fn hash<H>(self, state: &mut H)
    where
        H: Hasher,
    {
        self.0.hash(state);
        self.1.hash(state);
        self.2.hash(state);
        self.3.hash(state);
        self.4.hash(state);
        self.5.hash(state);
        self.6.hash(state);
    }
}

impl<A, B, C, D, E, F, G, H_> Hash for (A, B, C, D, E, F, G, H_)
where
    A: Hash,
    B: Hash,
    C: Hash,
    D: Hash,
    E: Hash,
    F: Hash,
    G: Hash,
    H_: Hash,
{
    fn hash<H>(self, state: &mut H)
    where
        H: Hasher,
    {
        self.0.hash(state);
        self.1.hash(state);
        self.2.hash(state);
        self.3.hash(state);
        self.4.hash(state);
        self.5.hash(state);
        self.6.hash(state);
        self.7.hash(state);
    }
}

impl<A, B, C, D, E, F, G, H_, I> Hash for (A, B, C, D, E, F, G, H_, I)
where
    A: Hash,
    B: Hash,
    C: Hash,
    D: Hash,
    E: Hash,
    F: Hash,
    G: Hash,
    H_: Hash,
    I: Hash,
{
    fn hash<H>(self, state: &mut H)
    where
        H: Hasher,
    {
        self.0.hash(state);
        self.1.hash(state);
        self.2.hash(state);
        self.3.hash(state);
        self.4.hash(state);
        self.5.hash(state);
        self.6.hash(state);
        self.7.hash(state);
        self.8.hash(state);
    }
}

impl<A, B, C, D, E, F, G, H_, I, J> Hash for (A, B, C, D, E, F, G, H_, I, J)
where
    A: Hash,
    B: Hash,
    C: Hash,
    D: Hash,
    E: Hash,
    F: Hash,
    G: Hash,
    H_: Hash,
    I: Hash,
    J: Hash,
{
    fn hash<H>(self, state: &mut H)
    where
        H: Hasher,
    {
        self.0.hash(state);
        self.1.hash(state);
        self.2.hash(state);
        self.3.hash(state);
        self.4.hash(state);
        self.5.hash(state);
        self.6.hash(state);
        self.7.hash(state);
        self.8.hash(state);
        self.9.hash(state);
    }
}

impl<A, B, C, D, E, F, G, H_, I, J, K> Hash for (A, B, C, D, E, F, G, H_, I, J, K)
where
    A: Hash,
    B: Hash,
    C: Hash,
    D: Hash,
    E: Hash,
    F: Hash,
    G: Hash,
    H_: Hash,
    I: Hash,
    J: Hash,
    K: Hash,
{
    fn hash<H>(self, state: &mut H)
    where
        H: Hasher,
    {
        self.0.hash(state);
        self.1.hash(state);
        self.2.hash(state);
        self.3.hash(state);
        self.4.hash(state);
        self.5.hash(state);
        self.6.hash(state);
        self.7.hash(state);
        self.8.hash(state);
        self.9.hash(state);
        self.10.hash(state);
    }
}

impl<A, B, C, D, E, F, G, H_, I, J, K, L> Hash for (A, B, C, D, E, F, G, H_, I, J, K, L)
where
    A: Hash,
    B: Hash,
    C: Hash,
    D: Hash,
    E: Hash,
    F: Hash,
    G: Hash,
    H_: Hash,
    I: Hash,
    J: Hash,
    K: Hash,
    L: Hash,
{
    fn hash<H>(self, state: &mut H)
    where
        H: Hasher,
    {
        self.0.hash(state);
        self.1.hash(state);
        self.2.hash(state);
        self.3.hash(state);
        self.4.hash(state);
        self.5.hash(state);
        self.6.hash(state);
        self.7.hash(state);
        self.8.hash(state);
        self.9.hash(state);
        self.10.hash(state);
        self.11.hash(state);
    }
}

// Some test vectors for Pedersen hash and Pedersen Commitment.
// They have been generated using the same functions so the tests are for now useless
// but they will be useful when we switch to Noir implementation.
#[test]
fn assert_pedersen() {
    assert_eq(
        pedersen_hash_with_separator([1], 1),
        0x1b3f4b1a83092a13d8d1a59f7acb62aba15e7002f4440f2275edb99ebbc2305f,
    );
    assert_eq(
        pedersen_commitment_with_separator([1], 1),
        EmbeddedCurvePoint {
            x: 0x054aa86a73cb8a34525e5bbed6e43ba1198e860f5f3950268f71df4591bde402,
            y: 0x209dcfbf2cfb57f9f6046f44d71ac6faf87254afc7407c04eb621a6287cac126,
        },
    );

    assert_eq(
        pedersen_hash_with_separator([1, 2], 2),
        0x26691c129448e9ace0c66d11f0a16d9014a9e8498ee78f4d69f0083168188255,
    );
    assert_eq(
        pedersen_commitment_with_separator([1, 2], 2),
        EmbeddedCurvePoint {
            x: 0x2e2b3b191e49541fe468ec6877721d445dcaffe41728df0a0eafeb15e87b0753,
            y: 0x2ff4482400ad3a6228be17a2af33e2bcdf41be04795f9782bd96efe7e24f8778,
        },
    );
    assert_eq(
        pedersen_hash_with_separator([1, 2, 3], 3),
        0x0bc694b7a1f8d10d2d8987d07433f26bd616a2d351bc79a3c540d85b6206dbe4,
    );
    assert_eq(
        pedersen_commitment_with_separator([1, 2, 3], 3),
        EmbeddedCurvePoint {
            x: 0x1fee4e8cf8d2f527caa2684236b07c4b1bad7342c01b0f75e9a877a71827dc85,
            y: 0x2f9fedb9a090697ab69bf04c8bc15f7385b3e4b68c849c1536e5ae15ff138fd1,
        },
    );
    assert_eq(
        pedersen_hash_with_separator([1, 2, 3, 4], 4),
        0xdae10fb32a8408521803905981a2b300d6a35e40e798743e9322b223a5eddc,
    );
    assert_eq(
        pedersen_commitment_with_separator([1, 2, 3, 4], 4),
        EmbeddedCurvePoint {
            x: 0x07ae3e202811e1fca39c2d81eabe6f79183978e6f12be0d3b8eda095b79bdbc9,
            y: 0x0afc6f892593db6fbba60f2da558517e279e0ae04f95758587760ba193145014,
        },
    );
    assert_eq(
        pedersen_hash_with_separator([1, 2, 3, 4, 5], 5),
        0xfc375b062c4f4f0150f7100dfb8d9b72a6d28582dd9512390b0497cdad9c22,
    );
    assert_eq(
        pedersen_commitment_with_separator([1, 2, 3, 4, 5], 5),
        EmbeddedCurvePoint {
            x: 0x1754b12bd475a6984a1094b5109eeca9838f4f81ac89c5f0a41dbce53189bb29,
            y: 0x2da030e3cfcdc7ddad80eaf2599df6692cae0717d4e9f7bfbee8d073d5d278f7,
        },
    );
    assert_eq(
        pedersen_hash_with_separator([1, 2, 3, 4, 5, 6], 6),
        0x1696ed13dc2730062a98ac9d8f9de0661bb98829c7582f699d0273b18c86a572,
    );
    assert_eq(
        pedersen_commitment_with_separator([1, 2, 3, 4, 5, 6], 6),
        EmbeddedCurvePoint {
            x: 0x190f6c0e97ad83e1e28da22a98aae156da083c5a4100e929b77e750d3106a697,
            y: 0x1f4b60f34ef91221a0b49756fa0705da93311a61af73d37a0c458877706616fb,
        },
    );
    assert_eq(
        pedersen_hash_with_separator([1, 2, 3, 4, 5, 6, 7], 7),
        0x128c0ff144fc66b6cb60eeac8a38e23da52992fc427b92397a7dffd71c45ede3,
    );
    assert_eq(
        pedersen_commitment_with_separator([1, 2, 3, 4, 5, 6, 7], 7),
        EmbeddedCurvePoint {
            x: 0x015441e9d29491b06563fac16fc76abf7a9534c715421d0de85d20dbe2965939,
            y: 0x1d2575b0276f4e9087e6e07c2cb75aa1baafad127af4be5918ef8a2ef2fea8fc,
        },
    );
    assert_eq(
        pedersen_hash_with_separator([1, 2, 3, 4, 5, 6, 7, 8], 8),
        0x2f960e117482044dfc99d12fece2ef6862fba9242be4846c7c9a3e854325a55c,
    );
    assert_eq(
        pedersen_commitment_with_separator([1, 2, 3, 4, 5, 6, 7, 8], 8),
        EmbeddedCurvePoint {
            x: 0x1657737676968887fceb6dd516382ea13b3a2c557f509811cd86d5d1199bc443,
            y: 0x1f39f0cb569040105fa1e2f156521e8b8e08261e635a2b210bdc94e8d6d65f77,
        },
    );
    assert_eq(
        pedersen_hash_with_separator([1, 2, 3, 4, 5, 6, 7, 8, 9], 9),
        0x0c96db0790602dcb166cc4699e2d306c479a76926b81c2cb2aaa92d249ec7be7,
    );
    assert_eq(
        pedersen_commitment_with_separator([1, 2, 3, 4, 5, 6, 7, 8, 9], 9),
        EmbeddedCurvePoint {
            x: 0x0a3ceae42d14914a432aa60ec7fded4af7dad7dd4acdbf2908452675ec67e06d,
            y: 0xfc19761eaaf621ad4aec9a8b2e84a4eceffdba78f60f8b9391b0bd9345a2f2,
        },
    );
    assert_eq(
        pedersen_hash_with_separator([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 10),
        0x2cd37505871bc460a62ea1e63c7fe51149df5d0801302cf1cbc48beb8dff7e94,
    );
    assert_eq(
        pedersen_commitment_with_separator([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 10),
        EmbeddedCurvePoint {
            x: 0x2fb3f8b3d41ddde007c8c3c62550f9a9380ee546fcc639ffbb3fd30c8d8de30c,
            y: 0x300783be23c446b11a4c0fabf6c91af148937cea15fcf5fb054abf7f752ee245,
        },
    );
}
`,path:"std/hash/mod.nr",function_locations:[{start:572,name:"sha256_compression"},{start:707,name:"keccakf1600"},{start:882,name:"keccak::keccakf1600"},{start:1044,name:"blake2s"},{start:1142,name:"blake3"},{start:1629,name:"__blake3"},{start:1747,name:"pedersen_commitment"},{start:1976,name:"pedersen_commitment_with_separator"},{start:2380,name:"pedersen_hash"},{start:2537,name:"pedersen_hash_with_separator"},{start:3531,name:"derive_generators"},{start:3890,name:"__derive_generators"},{start:3968,name:"poseidon2_permutation"},{start:4324,name:"poseidon2_permutation_internal"},{start:4417,name:"poseidon2_config_state_size"},{start:4728,name:"derive_hash"},{start:5953,name:"<impl BuildHasher for BuildHasherDefault<H>>::build_hasher"},{start:6085,name:"<impl Default for BuildHasherDefault<H>>::default"},{start:6217,name:"<impl Hash for Field>::hash"},{start:6347,name:"<impl Hash for u8>::hash"},{start:6487,name:"<impl Hash for u16>::hash"},{start:6627,name:"<impl Hash for u32>::hash"},{start:6767,name:"<impl Hash for u64>::hash"},{start:6908,name:"<impl Hash for u128>::hash"},{start:7047,name:"<impl Hash for i8>::hash"},{start:7193,name:"<impl Hash for i16>::hash"},{start:7340,name:"<impl Hash for i32>::hash"},{start:7487,name:"<impl Hash for i64>::hash"},{start:7635,name:"<impl Hash for bool>::hash"},{start:7782,name:"<impl Hash for ()>::hash"},{start:7914,name:"<impl Hash for [T; N]>::hash"},{start:8103,name:"<impl Hash for [T]>::hash"},{start:8325,name:"<impl Hash for (A,)>::hash"},{start:8494,name:"<impl Hash for (A, B)>::hash"},{start:8710,name:"<impl Hash for (A, B, C)>::hash"},{start:8973,name:"<impl Hash for (A, B, C, D)>::hash"},{start:9283,name:"<impl Hash for (A, B, C, D, E)>::hash"},{start:9640,name:"<impl Hash for (A, B, C, D, E, F)>::hash"},{start:10044,name:"<impl Hash for (A, B, C, D, E, F, G)>::hash"},{start:10498,name:"<impl Hash for (A, B, C, D, E, F, G, H_)>::hash"},{start:10999,name:"<impl Hash for (A, B, C, D, E, F, G, H_, I)>::hash"},{start:11547,name:"<impl Hash for (A, B, C, D, E, F, G, H_, I, J)>::hash"},{start:12142,name:"<impl Hash for (A, B, C, D, E, F, G, H_, I, J, K)>::hash"},{start:12785,name:"<impl Hash for (A, B, C, D, E, F, G, H_, I, J, K, L)>::hash"},{start:13379,name:"assert_pedersen"}]},51:{source:`// EXPERIMENTAL. Not used by the app or the contracts.
// Proves: I own one ticket in the tree behind \`root\`, without saying which one.
// \`nullifier_hash\` lets a contract refuse the same ticket twice for one launch.
global DEPTH: u32 = 8; // up to 256 tickets

fn main(
    secret: Field,
    nullifier: Field,
    path: [Field; DEPTH],
    is_right: [bool; DEPTH],
    root: pub Field,
    nullifier_hash: pub Field,
    launch_id: pub Field,
    recipient: pub Field,
) {
    let leaf = hash2(nullifier, secret);
    assert(compute_root(leaf, path, is_right) == root);
    assert(hash2(nullifier, launch_id) == nullifier_hash);
    // \`recipient\` is a public input, so a proof is made for one address only.
    let _ = recipient;
}

fn hash2(a: Field, b: Field) -> Field {
    std::hash::pedersen_hash([a, b])
}

fn compute_root(leaf: Field, path: [Field; DEPTH], is_right: [bool; DEPTH]) -> Field {
    let mut node = leaf;
    for i in 0..DEPTH {
        node = if is_right[i] { hash2(path[i], node) } else { hash2(node, path[i]) };
    }
    node
}

fn root_of(secret: Field, nullifier: Field) -> Field {
    compute_root(hash2(nullifier, secret), [0; DEPTH], [false; DEPTH])
}

#[test]
fn test_valid_ticket() {
    main(11, 22, [0; DEPTH], [false; DEPTH], root_of(11, 22), hash2(22, 7), 7, 99);
}

#[test(should_fail)]
fn test_wrong_secret() {
    main(12, 22, [0; DEPTH], [false; DEPTH], root_of(11, 22), hash2(22, 7), 7, 99);
}

#[test(should_fail)]
fn test_wrong_nullifier_hash() {
    main(11, 22, [0; DEPTH], [false; DEPTH], root_of(11, 22), hash2(23, 7), 7, 99);
}

#[test(should_fail)]
fn test_other_launch() {
    main(11, 22, [0; DEPTH], [false; DEPTH], root_of(11, 22), hash2(22, 7), 8, 99);
}
`,path:"/home/runner/work/sealed-launch/sealed-launch/t/src/main.nr",function_locations:[{start:473,name:"main"},{start:774,name:"hash2"},{start:901,name:"compute_root"},{start:1109,name:"root_of"},{start:1216,name:"test_valid_ticket"},{start:1349,name:"test_wrong_secret"},{start:1490,name:"test_wrong_nullifier_hash"},{start:1623,name:"test_other_launch"}]}},wl={noir_version:f3,hash:u3,abi:d3,bytecode:h3,debug_symbols:b3,file_map:p3},_3="1.0.0-beta.22+c57152f91260ecdb9faad4efc20abb14b6d2ece7",m3="14858986692532845702",g3={parameters:[{name:"a",type:{kind:"field"},visibility:"private"},{name:"b",type:{kind:"field"},visibility:"private"}],return_type:{abi_type:{kind:"field"},visibility:"public"},error_types:{"12469291177396340830":{error_kind:"string",string:"call to assert_max_bit_size"}}},y3="H4sIAAAAAAAA/91WbWwTZRy/a++2dluZAkNcYtwXkUUkljkj0Qhr1ymLbGTdMkUYuXXHOL3dlXup1hjYExVfPmjv2uyDxvjSrqvA0PhhgQQ0mPk2WIiaMD4sDBLeEhIgEMg2IOEKa/f0bl2fW0dC6Ken//s9v//z+93/97RWVemJdVEMN4otBHtcAsOyTKebYtkIpoC4l+E6WTocUtTBCmz2D47lhGBqkrHLz9LW1IIIh0K5qcHuGlGkBWkjLfDhUBjlMBrmuY4G4bTzu8r9GzwDALyxeXnVhdeCB/yK+/T18BUNZDViNukwOJFbVKZruDrt2gzK9PzmLLbmPo2ScpZEc/ZnF0v53nHx79XJnC+pAPQ21TS86lFBXysjcbQokjPYj2KtvpW+N4nAU5DTQQxBQcHRbvMSCAQMioRCowT9FgQJhZqEvNKJm0inLbWw36d04gi+2RDSaX+g0mkzkc6i+Upn0RzSaUNIZxECT/G8pLN4Lum0I2BQJJTMSzpLNAlG1L71MisxXh/FUoK2jPSAhJvnRInipMEK2yvBR09U2wOVVwpk562yodvBxNeXjqwOrWFaV/j4+o0wtnxn22T/Tuemp35ceq3k75GqNUf3vD/yT+nik+DgH8snwpthLFmfeFs88vnzTW1v/Xr8zEvfP/7FrtItqzcs+3L7mEc5dMYCYyu+OfbbiputEzcIvnak/M/JcaH5p7/WfkBcbC9v/2To8DIY++z4gbVnP1vQsOjdU15x8txXT8iNTPW5vu6BrRHJeXV4GMauHP703zc7D3r3f6ysdCzZRTXvHdj9+//jbU8P7bj8y+HQhz1p46zpFZFe2dIrO0yKzf6xmMBiJrC46liQOZ4qwlVgQRg9B8KNjOEhxRJRQazGxwikeqy/+D/XoW9tbaGpUqGx5DCWSuGSuq+D9vFdfl6kt2xjOGkUKwO9d+0Ig3gtI9A+yQL61nES3UkL0ZaqVQjXlG4/bmp/d51+P2au//T+RBPNUhIT0P5fzlFBmoEwx4CBvcnMd1AS5eb9wbQUN3wmiDy6ng+o0wXLND6W5FEcU4ipci0MzXjigRvkq6LWyECaY7CAmFfi/YoKnwEi09TpDggJS3WKtThXvWiAwv711jE02wH6XQxHCcG7Xxr9EQgQ9crtMPVsJlnusQ1WLHJiI0+OVQefWfIC3xj4aKy5f8fiaOX50qWX5JcDE6N89n5kVLvgs6gyvGroLLpnkEQy3kRLssCpCVZKBfWxhy+ohNnxyndAEYKaMbDZg2p4d+mszhhhD0yS74XlydtJ3BjUjAsq+6jHPdtlihWzTHS8Xu7yr9sK0ZILQSxZVB6ZJa+J17Xf++ZtFJeF9h5D2QzhTcv+ocWJoFr31jKSmmqSPbHEVCrvAG1X6Ro2EQAA",w3="tZbbbqMwEIbfxddceGZ8zKusVhFJaIWESESh0irKu6+NMQetjLqmveEHzP8xY8ZmnuxWXYb3c92+3T/Y6deTXbq6aer3c3O/ln19b93dJ+P+AMROWDAQQSQ7kRPFTsKJdvJyGh+UYUi/3M2IOvddVfkHVmz3xkfZVW3PTu3QNAX7LJthfOjjUbaj9mXnRnnBqvbm1AHf6qbyZ69icfO01aCYzEaY2Q5y44e0Xyk1+ZWWGX7NafJr4Fl+jH5Mvn8nfwty8luEHL800a9tyq/SfiAJdiK4c4ELQ301BjFP4TIDEjZuk3YjmfgJUaBY3q83BLtDsAomAnGOKQLspECgdUQgrD6k2CJ2KgGsjPMAVqdraQeBHGM1IRfpcqY0QuoYhFrXs/qPGJSZY7DJkvRl+3MxgIk1iS6erKkEQ4cRmi8InYUgiJWJJJM1gXxvgdq4Q4AAykIIEjNCfANC5yEkzAilMhF8Rhg4nEgmQvI5EQn8MIIyEWJBKJFE2IPrdD+GeZGBSi8ygoMx7ORAXPF571/vul/+exDOdUmoRBbBxm2baN3F5BEkbAi/3VV5rbt/uj7Asafzv2/0u1XBKIjwc1EwGUR5fMF0EBN8NviABwfApBg8vkscVQTX2FBiaBvJ/5c+y64uL03lY/HRDu01huYu+z+POBJb1kd3v1a3oat8GuOYS+wv",x3={14:{source:`use crate::cmp::Eq;
use crate::hash::Hash;
use crate::ops::arith::{Add, Neg, Sub};

/// A point on the embedded elliptic curve
/// By definition, the base field of the embedded curve is the scalar field of the proof system curve, i.e the Noir Field.
/// x and y denotes the Weierstrass coordinates of the point.
pub struct EmbeddedCurvePoint {
    pub x: Field,
    pub y: Field,
}

impl EmbeddedCurvePoint {
    /// Create a new point using the provided (x, y) pair
    pub fn new(x: Field, y: Field) -> Self {
        EmbeddedCurvePoint { x, y }
    }

    /// Elliptic curve point doubling operation
    /// returns the doubled point of a point P, i.e P+P
    pub fn double(self) -> EmbeddedCurvePoint {
        embedded_curve_add(self, self)
    }

    /// Returns the null element of the curve; 'the point at infinity'
    pub fn point_at_infinity() -> EmbeddedCurvePoint {
        EmbeddedCurvePoint { x: 0, y: 0 }
    }

    /// Returns the curve's generator point.
    pub fn generator() -> EmbeddedCurvePoint {
        // Generator point for the grumpkin curve (y^2 = x^3 - 17)
        EmbeddedCurvePoint {
            x: 1,
            y: 17631683881184975370165255887551781615748388533673675138860, // sqrt(-16)
        }
    }

    /// True if this point is the point at infinity
    pub fn is_infinite(self) -> bool {
        (self.x == 0) & (self.y == 0)
    }
}

impl Add for EmbeddedCurvePoint {
    /// Adds two points P+Q, using the curve addition formula, and also handles point at infinity
    fn add(self, other: EmbeddedCurvePoint) -> EmbeddedCurvePoint {
        embedded_curve_add(self, other)
    }
}

impl Sub for EmbeddedCurvePoint {
    /// Points subtraction operation, using addition and negation
    fn sub(self, other: EmbeddedCurvePoint) -> EmbeddedCurvePoint {
        self + other.neg()
    }
}

impl Neg for EmbeddedCurvePoint {
    /// Negates a point P, i.e returns -P, by negating the y coordinate.
    /// If the point is at infinity, then the result is also at infinity.
    fn neg(self) -> EmbeddedCurvePoint {
        EmbeddedCurvePoint { x: self.x, y: -self.y }
    }
}

impl Eq for EmbeddedCurvePoint {
    /// Checks whether two points are equal
    fn eq(self: Self, b: EmbeddedCurvePoint) -> bool {
        (self.x == b.x) & (self.y == b.y)
    }
}

impl Hash for EmbeddedCurvePoint {
    fn hash<H>(self, state: &mut H)
    where
        H: crate::hash::Hasher,
    {
        self.x.hash(state);
        self.y.hash(state);
    }
}

/// Scalar for the embedded curve represented as low and high limbs
/// By definition, the scalar field of the embedded curve is base field of the proving system curve.
/// It may not fit into a Field element, so it is represented with two Field elements; its low and high limbs.
pub struct EmbeddedCurveScalar {
    pub lo: Field,
    pub hi: Field,
}

impl EmbeddedCurveScalar {
    /// Create a new scalar using the provided (lo, hi) pair
    pub fn new(lo: Field, hi: Field) -> Self {
        EmbeddedCurveScalar { lo, hi }
    }

    /// Create a scalar from the given bn254 field value
    #[field(bn254)]
    pub fn from_field(scalar: Field) -> EmbeddedCurveScalar {
        let (a, b) = crate::field::bn254::decompose(scalar);
        EmbeddedCurveScalar { lo: a, hi: b }
    }
}

impl Eq for EmbeddedCurveScalar {
    fn eq(self, other: Self) -> bool {
        (other.hi == self.hi) & (other.lo == self.lo)
    }
}

impl Hash for EmbeddedCurveScalar {
    fn hash<H>(self, state: &mut H)
    where
        H: crate::hash::Hasher,
    {
        self.hi.hash(state);
        self.lo.hash(state);
    }
}

/// Computes a multi scalar multiplication over the embedded curve.
/// For bn254, We have Grumpkin.
///
/// The embedded curve being used is decided by the
/// underlying proof system.
///
/// IMPORTANT: Prefer \`multi_scalar_mul()\` over repeated \`embedded_curve_add()\`
/// for adding multiple points. This is significantly more efficient.
/// For adding exactly 2 points, use \`embedded_curve_add()\` directly.
// docs:start:multi_scalar_mul
pub fn multi_scalar_mul<let N: u32>(
    points: [EmbeddedCurvePoint; N],
    scalars: [EmbeddedCurveScalar; N],
) -> EmbeddedCurvePoint
// docs:end:multi_scalar_mul
{
    multi_scalar_mul_array_return(points, scalars, true)[0]
}

// docs:start:fixed_base_scalar_mul
pub fn fixed_base_scalar_mul(scalar: EmbeddedCurveScalar) -> EmbeddedCurvePoint
// docs:end:fixed_base_scalar_mul
{
    multi_scalar_mul([EmbeddedCurvePoint::generator()], [scalar])
}

#[foreign(multi_scalar_mul)]
pub(crate) fn multi_scalar_mul_array_return<let N: u32>(
    points: [EmbeddedCurvePoint; N],
    scalars: [EmbeddedCurveScalar; N],
    predicate: bool,
) -> [EmbeddedCurvePoint; 1] {}

/// Elliptic curve addition
/// IMPORTANT: this function is expected to perform a full addition in order to handle all corner cases:
/// - points on the curve
/// - point doubling
/// - point at infinity
/// As a result, you may not get optimal performance, depending on the assumptions of your inputs.
// docs:start:embedded_curve_add
pub fn embedded_curve_add(
    point1: EmbeddedCurvePoint,
    point2: EmbeddedCurvePoint,
) -> EmbeddedCurvePoint {
    // docs:end:embedded_curve_add
    embedded_curve_add_array_return(point1, point2, true)[0]
}

#[foreign(embedded_curve_add)]
fn embedded_curve_add_array_return(
    _point1: EmbeddedCurvePoint,
    _point2: EmbeddedCurvePoint,
    _predicate: bool,
) -> [EmbeddedCurvePoint; 1] {}

mod tests {
    // TODO: Allow imports from "super"
    use crate::default::Default;
    use crate::embedded_curve_ops::{
        embedded_curve_add, EmbeddedCurvePoint, EmbeddedCurveScalar, fixed_base_scalar_mul,
        multi_scalar_mul,
    };
    use crate::field::bn254::TWO_POW_128;
    use crate::hash::Hash;
    use crate::hash::Hasher;
    use crate::hash::poseidon2::Poseidon2Hasher;

    fn hash_point(p: EmbeddedCurvePoint) -> Field {
        let mut hasher: Poseidon2Hasher = Default::default();
        p.hash(&mut hasher);
        hasher.finish()
    }

    fn hash_scalar(s: EmbeddedCurveScalar) -> Field {
        let mut hasher: Poseidon2Hasher = Default::default();
        s.hash(&mut hasher);
        hasher.finish()
    }

    #[test]
    fn point_new_sets_coordinates() {
        let p = EmbeddedCurvePoint::new(3, 5);
        assert_eq(p.x, 3);
        assert_eq(p.y, 5);
    }

    #[test]
    fn point_at_infinity_is_origin() {
        let inf = EmbeddedCurvePoint::point_at_infinity();
        assert_eq(inf.x, 0);
        assert_eq(inf.y, 0);
    }

    #[test]
    fn generator_has_documented_coordinates() {
        let g = EmbeddedCurvePoint::generator();
        assert_eq(g.x, 1);
        assert_eq(g.y, 17631683881184975370165255887551781615748388533673675138860);
    }

    #[test]
    fn is_infinite_only_true_for_origin() {
        assert(EmbeddedCurvePoint::point_at_infinity().is_infinite());
        assert(!EmbeddedCurvePoint::generator().is_infinite());
        assert(!EmbeddedCurvePoint::new(1, 0).is_infinite());
        assert(!EmbeddedCurvePoint::new(0, 1).is_infinite());
    }

    #[test]
    fn points_with_same_coords_are_equal() {
        let p = EmbeddedCurvePoint::new(7, 11);
        let q = EmbeddedCurvePoint::new(7, 11);
        assert_eq(p, q);
    }

    #[test]
    fn points_with_different_coords_are_unequal() {
        let p = EmbeddedCurvePoint::new(7, 11);
        assert(p != EmbeddedCurvePoint::new(7, 12));
        assert(p != EmbeddedCurvePoint::new(8, 11));
        assert(p != EmbeddedCurvePoint::new(8, 12));
    }

    #[test]
    fn neg_negates_y_coordinate() {
        let g = EmbeddedCurvePoint::generator();
        let neg_g = -g;
        assert_eq(neg_g.x, g.x);
        assert_eq(neg_g.y, -g.y);
    }

    #[test]
    fn neg_is_involution() {
        let g = EmbeddedCurvePoint::generator();
        assert_eq(--g, g);
    }

    #[test]
    fn add_with_point_at_infinity_is_identity() {
        let g = EmbeddedCurvePoint::generator();
        let inf = EmbeddedCurvePoint::point_at_infinity();
        assert_eq(g + inf, g);
        assert_eq(inf + g, g);
    }

    #[test]
    fn add_of_two_infinities_is_infinity() {
        let inf = EmbeddedCurvePoint::point_at_infinity();
        assert((inf + inf).is_infinite());
    }

    #[test]
    fn add_with_negation_is_point_at_infinity() {
        let g = EmbeddedCurvePoint::generator();
        assert((g + (-g)).is_infinite());
    }

    #[test]
    fn add_is_commutative() {
        let g = EmbeddedCurvePoint::generator();
        let g2 = g.double();
        assert_eq(g + g2, g2 + g);
    }

    #[test]
    fn add_is_associative() {
        let g = EmbeddedCurvePoint::generator();
        let g2 = g.double();
        let g3 = g + g2;
        assert_eq((g + g2) + g3, g + (g2 + g3));
    }

    #[test]
    fn sub_of_a_point_with_itself_is_infinity() {
        let g = EmbeddedCurvePoint::generator();
        assert((g - g).is_infinite());
    }

    #[test]
    fn sub_with_point_at_infinity_is_identity() {
        let g = EmbeddedCurvePoint::generator();
        let inf = EmbeddedCurvePoint::point_at_infinity();
        assert_eq(g - inf, g);
    }

    #[test]
    fn sub_inverts_add() {
        let g = EmbeddedCurvePoint::generator();
        let g2 = g.double();
        assert_eq((g + g2) - g2, g);
        assert_eq((g + g2) - g, g2);
    }

    #[test]
    fn double_equals_self_plus_self() {
        let g = EmbeddedCurvePoint::generator();
        assert_eq(g.double(), g + g);
    }

    #[test]
    fn double_of_point_at_infinity_is_infinity() {
        assert(EmbeddedCurvePoint::point_at_infinity().double().is_infinite());
    }

    #[test]
    fn embedded_curve_add_matches_add_operator() {
        let g = EmbeddedCurvePoint::generator();
        let g2 = g.double();
        assert_eq(embedded_curve_add(g, g2), g + g2);
    }

    #[test]
    fn point_hash_is_consistent_for_equal_points() {
        let p = EmbeddedCurvePoint::new(3, 5);
        let q = EmbeddedCurvePoint::new(3, 5);
        assert_eq(hash_point(p), hash_point(q));
    }

    #[test]
    fn point_hash_differs_for_distinct_points() {
        let p = EmbeddedCurvePoint::new(3, 5);
        assert(hash_point(p) != hash_point(EmbeddedCurvePoint::new(3, 7)));
        assert(hash_point(p) != hash_point(EmbeddedCurvePoint::new(4, 5)));
        // Distinguishes (x, y) from (y, x) - order of writes matters.
        assert(hash_point(p) != hash_point(EmbeddedCurvePoint::new(5, 3)));
    }

    #[test]
    fn scalar_new_sets_limbs() {
        let s = EmbeddedCurveScalar::new(3, 5);
        assert_eq(s.lo, 3);
        assert_eq(s.hi, 5);
    }

    #[test]
    fn scalars_with_same_limbs_are_equal() {
        let s = EmbeddedCurveScalar::new(7, 11);
        let t = EmbeddedCurveScalar::new(7, 11);
        assert_eq(s, t);
    }

    #[test]
    fn scalars_with_different_limbs_are_unequal() {
        let s = EmbeddedCurveScalar::new(7, 11);
        assert(s != EmbeddedCurveScalar::new(7, 12));
        assert(s != EmbeddedCurveScalar::new(8, 11));
    }

    #[test]
    fn scalar_from_field_decomposes_zero() {
        assert_eq(EmbeddedCurveScalar::from_field(0), EmbeddedCurveScalar::new(0, 0));
    }

    #[test]
    fn scalar_from_field_decomposes_small_value() {
        let s = EmbeddedCurveScalar::from_field(0x1234567890);
        assert_eq(s, EmbeddedCurveScalar::new(0x1234567890, 0));
    }

    #[test]
    fn scalar_from_field_decomposes_two_pow_128() {
        let s = EmbeddedCurveScalar::from_field(TWO_POW_128);
        assert_eq(s, EmbeddedCurveScalar::new(0, 1));
    }

    #[test]
    fn scalar_hash_is_consistent_for_equal_scalars() {
        let s = EmbeddedCurveScalar::new(7, 11);
        let t = EmbeddedCurveScalar::new(7, 11);
        assert_eq(hash_scalar(s), hash_scalar(t));
    }

    #[test]
    fn scalar_hash_differs_for_distinct_scalars() {
        let s = EmbeddedCurveScalar::new(7, 11);
        assert(hash_scalar(s) != hash_scalar(EmbeddedCurveScalar::new(7, 12)));
        assert(hash_scalar(s) != hash_scalar(EmbeddedCurveScalar::new(8, 11)));
        // Distinguishes (lo, hi) from (hi, lo) - limb order matters.
        assert(hash_scalar(s) != hash_scalar(EmbeddedCurveScalar::new(11, 7)));
    }

    #[test]
    fn msm_with_scalar_one_returns_point() {
        let g = EmbeddedCurvePoint::generator();
        let one = EmbeddedCurveScalar::new(1, 0);
        assert_eq(multi_scalar_mul([g], [one]), g);
    }

    #[test]
    fn msm_with_scalar_zero_returns_infinity() {
        let g = EmbeddedCurvePoint::generator();
        let zero = EmbeddedCurveScalar::new(0, 0);
        assert(multi_scalar_mul([g], [zero]).is_infinite());
    }

    #[test]
    fn msm_with_scalar_two_doubles_point() {
        let g = EmbeddedCurvePoint::generator();
        let two = EmbeddedCurveScalar::new(2, 0);
        assert_eq(multi_scalar_mul([g], [two]), g.double());
    }

    #[test]
    fn msm_sums_terms() {
        let g = EmbeddedCurvePoint::generator();
        let one = EmbeddedCurveScalar::new(1, 0);
        assert_eq(multi_scalar_mul([g, g], [one, one]), g.double());
    }

    #[test]
    fn msm_with_opposite_terms_cancels() {
        let g = EmbeddedCurvePoint::generator();
        let one = EmbeddedCurveScalar::new(1, 0);
        assert(multi_scalar_mul([g, -g], [one, one]).is_infinite());
    }

    #[test]
    fn msm_skips_point_at_infinity() {
        let g = EmbeddedCurvePoint::generator();
        let inf = EmbeddedCurvePoint::point_at_infinity();
        let one = EmbeddedCurveScalar::new(1, 0);
        assert_eq(multi_scalar_mul([inf, g], [one, one]), g);
    }

    #[test]
    fn msm_skips_zero_scalar() {
        let g = EmbeddedCurvePoint::generator();
        let one = EmbeddedCurveScalar::new(1, 0);
        let zero = EmbeddedCurveScalar::new(0, 0);
        assert_eq(multi_scalar_mul([g, g], [zero, one]), g);
    }

    #[test]
    fn fixed_base_scalar_mul_with_one_returns_generator() {
        let one = EmbeddedCurveScalar::new(1, 0);
        assert_eq(fixed_base_scalar_mul(one), EmbeddedCurvePoint::generator());
    }

    #[test]
    fn fixed_base_scalar_mul_with_zero_returns_infinity() {
        let zero = EmbeddedCurveScalar::new(0, 0);
        assert(fixed_base_scalar_mul(zero).is_infinite());
    }

    #[test]
    fn fixed_base_scalar_mul_matches_msm_on_generator() {
        let s = EmbeddedCurveScalar::new(2, 0);
        assert_eq(
            fixed_base_scalar_mul(s),
            multi_scalar_mul([EmbeddedCurvePoint::generator()], [s]),
        );
    }
}
`,path:"std/embedded_curve_ops.nr",function_locations:[{start:510,name:"EmbeddedCurvePoint::new"},{start:705,name:"EmbeddedCurvePoint::double"},{start:877,name:"EmbeddedCurvePoint::point_at_infinity"},{start:1018,name:"EmbeddedCurvePoint::generator"},{start:1329,name:"EmbeddedCurvePoint::is_infinite"},{start:1576,name:"<impl Add for EmbeddedCurvePoint>::add"},{start:1793,name:"<impl Sub for EmbeddedCurvePoint>::sub"},{start:2051,name:"<impl Neg for EmbeddedCurvePoint>::neg"},{start:2245,name:"<impl Eq for EmbeddedCurvePoint>::eq"},{start:2415,name:"<impl Hash for EmbeddedCurvePoint>::hash"},{start:2969,name:"EmbeddedCurveScalar::new"},{start:3154,name:"EmbeddedCurveScalar::from_field"},{start:3342,name:"<impl Eq for EmbeddedCurveScalar>::eq"},{start:3525,name:"<impl Hash for EmbeddedCurveScalar>::hash"},{start:4201,name:"multi_scalar_mul"},{start:4416,name:"fixed_base_scalar_mul"},{start:4699,name:"multi_scalar_mul_array_return"},{start:5154,name:"embedded_curve_add"},{start:5439,name:"embedded_curve_add_array_return"},{start:5888,name:"tests::hash_point"},{start:6064,name:"tests::hash_scalar"},{start:6236,name:"tests::point_new_sets_coordinates"},{start:6395,name:"tests::point_at_infinity_is_origin"},{start:6579,name:"tests::generator_has_documented_coordinates"},{start:6803,name:"tests::is_infinite_only_true_for_origin"},{start:7126,name:"tests::points_with_same_coords_are_equal"},{start:7318,name:"tests::points_with_different_coords_are_unequal"},{start:7580,name:"tests::neg_negates_y_coordinate"},{start:7768,name:"tests::neg_is_involution"},{start:7913,name:"tests::add_with_point_at_infinity_is_identity"},{start:8147,name:"tests::add_of_two_infinities_is_infinity"},{start:8318,name:"tests::add_with_negation_is_point_at_infinity"},{start:8458,name:"tests::add_is_commutative"},{start:8620,name:"tests::add_is_associative"},{start:8841,name:"tests::sub_of_a_point_with_itself_is_infinity"},{start:8998,name:"tests::sub_with_point_at_infinity_is_identity"},{start:9183,name:"tests::sub_inverts_add"},{start:9394,name:"tests::double_equals_self_plus_self"},{start:9551,name:"tests::double_of_point_at_infinity_is_infinity"},{start:9701,name:"tests::embedded_curve_add_matches_add_operator"},{start:9905,name:"tests::point_hash_is_consistent_for_equal_points"},{start:10117,name:"tests::point_hash_differs_for_distinct_points"},{start:10515,name:"tests::scalar_new_sets_limbs"},{start:10683,name:"tests::scalars_with_same_limbs_are_equal"},{start:10877,name:"tests::scalars_with_different_limbs_are_unequal"},{start:11098,name:"tests::scalar_from_field_decomposes_zero"},{start:11256,name:"tests::scalar_from_field_decomposes_small_value"},{start:11455,name:"tests::scalar_from_field_decomposes_two_pow_128"},{start:11645,name:"tests::scalar_hash_is_consistent_for_equal_scalars"},{start:11865,name:"tests::scalar_hash_differs_for_distinct_scalars"},{start:12288,name:"tests::msm_with_scalar_one_returns_point"},{start:12507,name:"tests::msm_with_scalar_zero_returns_infinity"},{start:12732,name:"tests::msm_with_scalar_two_doubles_point"},{start:12937,name:"tests::msm_sums_terms"},{start:13167,name:"tests::msm_with_opposite_terms_cancels"},{start:13393,name:"tests::msm_skips_point_at_infinity"},{start:13665,name:"tests::msm_skips_zero_scalar"},{start:13955,name:"tests::fixed_base_scalar_mul_with_one_returns_generator"},{start:14164,name:"tests::fixed_base_scalar_mul_with_zero_returns_infinity"},{start:14351,name:"tests::fixed_base_scalar_mul_matches_msm_on_generator"}]},15:{source:`use crate::field::field_less_than;
use crate::runtime::is_unconstrained;

// The low and high decomposition of the field modulus
pub(crate) global PLO: Field = 53438638232309528389504892708671455233;
pub(crate) global PHI: Field = 64323764613183177041862057485226039389;

pub(crate) global TWO_POW_128: Field = 0x100000000000000000000000000000000;

// Decomposes a single field into two 16 byte fields.
fn compute_decomposition(x: Field) -> (Field, Field) {
    // Here's we're taking advantage of truncating 128 bit limbs from the input field
    // and then subtracting them from the input such the field division is equivalent to integer division.
    let low = (x as u128) as Field;
    let high = (x - low) / TWO_POW_128;

    (low, high)
}

pub(crate) unconstrained fn decompose_hint(x: Field) -> (Field, Field) {
    compute_decomposition(x)
}

unconstrained fn lte_hint(x: Field, y: Field) -> bool {
    if x == y {
        true
    } else {
        field_less_than(x, y)
    }
}

// Assert that (alo > blo && ahi >= bhi) || (alo <= blo && ahi > bhi)
fn assert_gt_limbs(a: (Field, Field), b: (Field, Field)) {
    let (alo, ahi) = a;
    let (blo, bhi) = b;
    // Safety: borrow is enforced to be boolean due to its type.
    // if borrow is 0, it asserts that (alo > blo && ahi >= bhi)
    // if borrow is 1, it asserts that (alo <= blo && ahi > bhi)
    unsafe {
        let borrow = lte_hint(alo, blo);

        let rlo = alo - blo - 1 + (borrow as Field) * TWO_POW_128;
        let rhi = ahi - bhi - (borrow as Field);

        rlo.assert_max_bit_size::<128>();
        rhi.assert_max_bit_size::<128>();
    }
}

/// Decompose a single field into two 16 byte fields.
pub fn decompose(x: Field) -> (Field, Field) {
    if is_unconstrained() {
        compute_decomposition(x)
    } else {
        // Safety: decomposition is properly checked below
        unsafe {
            // Take hints of the decomposition
            let (xlo, xhi) = decompose_hint(x);

            // Range check the limbs
            xlo.assert_max_bit_size::<128>();
            xhi.assert_max_bit_size::<128>();

            // Check that the decomposition is correct
            assert_eq(x, xlo + TWO_POW_128 * xhi);

            // Assert that the decomposition of P is greater than the decomposition of x
            assert_gt_limbs((PLO, PHI), (xlo, xhi));
            (xlo, xhi)
        }
    }
}

pub fn assert_gt(a: Field, b: Field) {
    if is_unconstrained() {
        assert(
            // Safety: already unconstrained
            unsafe { field_less_than(b, a) },
        );
    } else {
        // Decompose a and b
        let a_limbs = decompose(a);
        let b_limbs = decompose(b);

        // Assert that a_limbs is greater than b_limbs
        assert_gt_limbs(a_limbs, b_limbs)
    }
}

pub fn assert_lt(a: Field, b: Field) {
    assert_gt(b, a);
}

pub fn gt(a: Field, b: Field) -> bool {
    if is_unconstrained() {
        // Safety: unsafe in unconstrained
        unsafe {
            field_less_than(b, a)
        }
    } else if a == b {
        false
    } else {
        // Safety: Take a hint of the comparison and verify it
        unsafe {
            if field_less_than(a, b) {
                assert_gt(b, a);
                false
            } else {
                assert_gt(a, b);
                true
            }
        }
    }
}

pub fn lt(a: Field, b: Field) -> bool {
    gt(b, a)
}

mod tests {
    // TODO: Allow imports from "super"
    use crate::field::bn254::{assert_gt, decompose, gt, lt, lte_hint, PHI, PLO, TWO_POW_128};
    use crate::internal::test_unconstrained;
    use super::assert_lt;

    #[test]
    fn check_decompose() {
        assert_eq(decompose(TWO_POW_128), (0, 1));
        assert_eq(decompose(TWO_POW_128 + 0x1234567890), (0x1234567890, 1));
        assert_eq(decompose(0x1234567890), (0x1234567890, 0));
    }

    #[test]
    unconstrained fn check_lte_hint() {
        assert(lte_hint(0, 1));
        assert(lte_hint(0, 0x100));
        assert(lte_hint(0x100, TWO_POW_128 - 1));
        assert(!lte_hint(0 - 1, 0));

        assert(lte_hint(0, 0));
        assert(lte_hint(0x100, 0x100));
        assert(lte_hint(0 - 1, 0 - 1));
    }

    #[test]
    #[test_unconstrained]
    fn check_gt() {
        assert(gt(1, 0));
        assert(gt(0x100, 0));
        assert(gt((0 - 1), (0 - 2)));
        assert(gt(TWO_POW_128, 0));
        assert(!gt(0, 0));
        assert(!gt(0, 0x100));
        assert(gt(0 - 1, 0 - 2));
        assert(!gt(0 - 2, 0 - 1));
        assert_gt(0 - 1, 0);
    }

    #[test]
    fn check_plo_phi() {
        assert_eq(PLO + PHI * TWO_POW_128, 0);
        let p_bytes = crate::field::modulus_le_bytes();
        let mut p_low: Field = 0;
        let mut p_high: Field = 0;

        let mut offset = 1;
        for i in 0..16 {
            p_low += (p_bytes[i] as Field) * offset;
            p_high += (p_bytes[i + 16] as Field) * offset;
            offset *= 256;
        }
        assert_eq(p_low, PLO);
        assert_eq(p_high, PHI);
    }

    #[test]
    fn check_decompose_edge_cases() {
        assert_eq(decompose(0), (0, 0));
        assert_eq(decompose(TWO_POW_128 - 1), (TWO_POW_128 - 1, 0));
        assert_eq(decompose(TWO_POW_128 + 1), (1, 1));
        assert_eq(decompose(TWO_POW_128 * 2), (0, 2));
        assert_eq(decompose(TWO_POW_128 * 2 + 0x1234567890), (0x1234567890, 2));
    }

    #[test]
    fn check_decompose_large_values() {
        let large_field = 0xffffffffffffffff;
        let (lo, hi) = decompose(large_field);
        assert_eq(large_field, lo + TWO_POW_128 * hi);

        let large_value = large_field - TWO_POW_128;
        let (lo2, hi2) = decompose(large_value);
        assert_eq(large_value, lo2 + TWO_POW_128 * hi2);
    }

    #[test]
    fn check_lt_comprehensive() {
        assert(lt(0, 1));
        assert_lt(0, 1);
        assert(!lt(1, 0));
        assert(!lt(0, 0));
        assert(!lt(42, 42));

        assert(lt(TWO_POW_128 - 1, TWO_POW_128));
        assert(!lt(TWO_POW_128, TWO_POW_128 - 1));
    }
}
`,path:"std/field/bn254.nr",function_locations:[{start:456,name:"compute_decomposition"},{start:818,name:"decompose_hint"},{start:906,name:"lte_hint"},{start:1116,name:"assert_gt_limbs"},{start:1725,name:"decompose"},{start:2431,name:"assert_gt"},{start:2837,name:"assert_lt"},{start:2901,name:"gt"},{start:3405,name:"lt"},{start:3678,name:"tests::check_decompose"},{start:3928,name:"tests::check_lte_hint"},{start:4261,name:"tests::check_gt"},{start:4591,name:"tests::check_plo_phi"},{start:5086,name:"tests::check_decompose_edge_cases"},{start:5446,name:"tests::check_decompose_large_values"},{start:5807,name:"tests::check_lt_comprehensive"}]},16:{source:`pub mod bn254;
use crate::{runtime::is_unconstrained, static_assert};
use bn254::lt as bn254_lt;

impl Field {
    /// Asserts that \`self\` can be represented in \`bit_size\` bits.
    ///
    /// # Failures
    /// Causes a constraint failure for \`Field\` values exceeding \`2^{bit_size}\`.
    // docs:start:assert_max_bit_size
    pub fn assert_max_bit_size<let BIT_SIZE: u32>(self) {
        // docs:end:assert_max_bit_size
        static_assert(
            BIT_SIZE < modulus_num_bits() as u32,
            "BIT_SIZE must be less than modulus_num_bits",
        );
        __assert_max_bit_size(self, BIT_SIZE);
    }

    /// Decomposes \`self\` into its little endian bit decomposition as a \`[bool; N]\` array.
    /// This array will be zero padded should not all bits be necessary to represent \`self\`.
    ///
    /// # Failures
    /// Causes a constraint failure for \`Field\` values exceeding \`2^N\` as the resulting array will not
    /// be able to represent the original \`Field\`.
    ///
    /// # Safety
    /// The bit decomposition returned is canonical and is guaranteed to not overflow the modulus.
    // docs:start:to_le_bits
    pub fn to_le_bits<let N: u32>(self: Self) -> [bool; N] {
        // docs:end:to_le_bits
        let bits = __to_le_bits(self);

        if !is_unconstrained() {
            // Ensure that the byte decomposition does not overflow the modulus
            let p = modulus_le_bits();
            assert(bits.len() <= p.len());
            let mut ok = bits.len() != p.len();
            for i in 0..N {
                if !ok {
                    if (bits[N - 1 - i] != p[N - 1 - i]) {
                        assert(p[N - 1 - i]);
                        ok = true;
                    }
                }
            }
            assert(ok);
        }
        bits
    }

    /// Decomposes \`self\` into its big endian bit decomposition as a \`[bool; N]\` array.
    /// This array will be zero padded should not all bits be necessary to represent \`self\`.
    ///
    /// # Failures
    /// Causes a constraint failure for \`Field\` values exceeding \`2^N\` as the resulting array will not
    /// be able to represent the original \`Field\`.
    ///
    /// # Safety
    /// The bit decomposition returned is canonical and is guaranteed to not overflow the modulus.
    // docs:start:to_be_bits
    pub fn to_be_bits<let N: u32>(self: Self) -> [bool; N] {
        // docs:end:to_be_bits
        let bits = __to_be_bits(self);

        if !is_unconstrained() {
            // Ensure that the decomposition does not overflow the modulus
            let p = modulus_be_bits();
            assert(bits.len() <= p.len());
            let mut ok = bits.len() != p.len();
            for i in 0..N {
                if !ok {
                    if (bits[i] != p[i]) {
                        assert(p[i]);
                        ok = true;
                    }
                }
            }
            assert(ok);
        }
        bits
    }

    /// Decomposes \`self\` into its little endian byte decomposition as a \`[u8;N]\` array
    /// This array will be zero padded should not all bytes be necessary to represent \`self\`.
    ///
    /// # Failures
    ///  The length N of the array must be big enough to contain all the bytes of the 'self',
    ///  and no more than the number of bytes required to represent the field modulus
    ///
    /// # Safety
    /// The result is ensured to be the canonical decomposition of the field element
    // docs:start:to_le_bytes
    pub fn to_le_bytes<let N: u32>(self: Self) -> [u8; N] {
        // docs:end:to_le_bytes
        static_assert(
            N <= modulus_le_bytes().len(),
            "N must be less than or equal to modulus_le_bytes().len()",
        );
        // Compute the byte decomposition
        let bytes = self.to_le_radix(256);

        if !is_unconstrained() {
            // Ensure that the byte decomposition does not overflow the modulus
            let p = modulus_le_bytes();
            assert(bytes.len() <= p.len());
            let mut ok = bytes.len() != p.len();
            for i in 0..N {
                if !ok {
                    if (bytes[N - 1 - i] != p[N - 1 - i]) {
                        assert(bytes[N - 1 - i] < p[N - 1 - i]);
                        ok = true;
                    }
                }
            }
            assert(ok);
        }
        bytes
    }

    /// Decomposes \`self\` into its big endian byte decomposition as a \`[u8;N]\` array of length required to represent the field modulus
    /// This array will be zero padded should not all bytes be necessary to represent \`self\`.
    ///
    /// # Failures
    ///  The length N of the array must be big enough to contain all the bytes of the 'self',
    ///  and no more than the number of bytes required to represent the field modulus
    ///
    /// # Safety
    /// The result is ensured to be the canonical decomposition of the field element
    // docs:start:to_be_bytes
    pub fn to_be_bytes<let N: u32>(self: Self) -> [u8; N] {
        // docs:end:to_be_bytes
        static_assert(
            N <= modulus_le_bytes().len(),
            "N must be less than or equal to modulus_le_bytes().len()",
        );
        // Compute the byte decomposition
        let bytes = self.to_be_radix(256);

        if !is_unconstrained() {
            // Ensure that the byte decomposition does not overflow the modulus
            let p = modulus_be_bytes();
            assert(bytes.len() <= p.len());
            let mut ok = bytes.len() != p.len();
            for i in 0..N {
                if !ok {
                    if (bytes[i] != p[i]) {
                        assert(bytes[i] < p[i]);
                        ok = true;
                    }
                }
            }
            assert(ok);
        }
        bytes
    }

    fn to_le_radix<let N: u32>(self: Self, radix: u32) -> [u8; N] {
        // Brillig does not need an immediate radix
        if !crate::runtime::is_unconstrained() {
            static_assert(1 < radix, "radix must be greater than 1");
            static_assert(radix <= 256, "radix must be less than or equal to 256");
            static_assert(radix & (radix - 1) == 0, "radix must be a power of 2");
        }
        __to_le_radix(self, radix)
    }

    fn to_be_radix<let N: u32>(self: Self, radix: u32) -> [u8; N] {
        // Brillig does not need an immediate radix
        if !crate::runtime::is_unconstrained() {
            static_assert(1 < radix, "radix must be greater than 1");
            static_assert(radix <= 256, "radix must be less than or equal to 256");
            static_assert(radix & (radix - 1) == 0, "radix must be a power of 2");
        }
        __to_be_radix(self, radix)
    }

    // Returns self to the power of the given exponent value.
    // Caution: we assume the exponent fits into 32 bits
    // using a bigger bit size impacts negatively the performance and should be done only if the exponent does not fit in 32 bits
    pub fn pow_32(self, exponent: Field) -> Field {
        let mut r: Field = 1;
        let b: [bool; 32] = exponent.to_le_bits();

        for i in 1..33 {
            r *= r;
            r = (b[32 - i] as Field) * (r * self) + (1 - b[32 - i] as Field) * r;
        }
        r
    }

    // Parity of (prime) Field element, i.e. sgn0(x mod p) = false if x \`elem\` {0, ..., p-1} is even, otherwise sgn0(x mod p) = true.
    pub fn sgn0(self) -> bool {
        (self as u8) % 2 == 1
    }

    pub fn lt(self, another: Field) -> bool {
        if crate::compat::is_bn254() {
            bn254_lt(self, another)
        } else {
            lt_fallback(self, another)
        }
    }

    /// Convert a little endian byte array to a field element.
    /// If the provided byte array overflows the field modulus then the Field will silently wrap around.
    ///
    /// # Failures
    /// \`N\` must be no greater than the number of bytes required to represent the field modulus
    // docs:start:from_le_bytes
    pub fn from_le_bytes<let N: u32>(bytes: [u8; N]) -> Field {
        // docs:end:from_le_bytes
        static_assert(
            N <= modulus_le_bytes().len(),
            "N must be less than or equal to modulus_le_bytes().len()",
        );
        let mut v = 1;
        let mut result = 0;

        for i in 0..N {
            result += (bytes[i] as Field) * v;
            v = v * 256;
        }
        result
    }

    /// Convert a big endian byte array to a field element.
    /// If the provided byte array overflows the field modulus then the Field will silently wrap around.
    ///
    /// # Failures
    /// \`N\` must be no greater than the number of bytes required to represent the field modulus
    // docs:start:from_be_bytes
    pub fn from_be_bytes<let N: u32>(bytes: [u8; N]) -> Field {
        // docs:end:from_be_bytes
        static_assert(
            N <= modulus_be_bytes().len(),
            "N must be less than or equal to modulus_be_bytes().len()",
        );
        let mut v = 1;
        let mut result = 0;

        for i in 0..N {
            result += (bytes[N - 1 - i] as Field) * v;
            v = v * 256;
        }
        result
    }

    /// Convert a little endian byte array to a field element, asserting that the input is a
    /// canonical representation (strictly less than the field modulus).
    ///
    /// # Failures
    /// Causes a constraint failure if \`bytes\` encodes a value greater than or equal to the
    /// field modulus.
    // docs:start:from_le_bytes_checked
    pub fn from_le_bytes_checked<let N: u32>(bytes: [u8; N]) -> Field {
        // docs:end:from_le_bytes_checked
        let p = modulus_le_bytes();
        let mut ok = N != p.len();
        for i in 0..N {
            if !ok {
                if bytes[N - 1 - i] != p[N - 1 - i] {
                    assert(
                        bytes[N - 1 - i] < p[N - 1 - i],
                        "input bytes are not a canonical field representation",
                    );
                    ok = true;
                }
            }
        }
        assert(ok, "input bytes are not a canonical field representation");
        Field::from_le_bytes(bytes)
    }

    /// Convert a big endian byte array to a field element, asserting that the input is a
    /// canonical representation (strictly less than the field modulus).
    ///
    /// # Failures
    /// Causes a constraint failure if \`bytes\` encodes a value greater than or equal to the
    /// field modulus.
    // docs:start:from_be_bytes_checked
    pub fn from_be_bytes_checked<let N: u32>(bytes: [u8; N]) -> Field {
        // docs:end:from_be_bytes_checked
        let p = modulus_be_bytes();
        let mut ok = N != p.len();
        for i in 0..N {
            if !ok {
                if bytes[i] != p[i] {
                    assert(bytes[i] < p[i], "input bytes are not a canonical field representation");
                    ok = true;
                }
            }
        }
        assert(ok, "input bytes are not a canonical field representation");
        Field::from_be_bytes(bytes)
    }
}

#[builtin(apply_range_constraint)]
fn __assert_max_bit_size(value: Field, bit_size: u32) {}

// \`_radix\` must be less than 256
#[builtin(to_le_radix)]
fn __to_le_radix<let N: u32>(value: Field, radix: u32) -> [u8; N] {}

// \`_radix\` must be less than 256
#[builtin(to_be_radix)]
fn __to_be_radix<let N: u32>(value: Field, radix: u32) -> [u8; N] {}

/// Decomposes \`self\` into its little endian bit decomposition as a \`[bool; N]\` array.
/// This array will be zero padded should not all bits be necessary to represent \`self\`.
///
/// # Failures
/// Causes a constraint failure for \`Field\` values exceeding \`2^N\` as the resulting array will not
/// be able to represent the original \`Field\`.
///
/// # Safety
/// Values of \`N\` equal to or greater than the number of bits necessary to represent the \`Field\` modulus
/// (e.g. 254 for the BN254 field) allow for multiple bit decompositions. This is due to how the \`Field\` will
/// wrap around due to overflow when verifying the decomposition.
#[builtin(to_le_bits)]
fn __to_le_bits<let N: u32>(value: Field) -> [bool; N] {}

/// Decomposes \`self\` into its big endian bit decomposition as a \`[bool; N]\` array.
/// This array will be zero padded should not all bits be necessary to represent \`self\`.
///
/// # Failures
/// Causes a constraint failure for \`Field\` values exceeding \`2^N\` as the resulting array will not
/// be able to represent the original \`Field\`.
///
/// # Safety
/// Values of \`N\` equal to or greater than the number of bits necessary to represent the \`Field\` modulus
/// (e.g. 254 for the BN254 field) allow for multiple bit decompositions. This is due to how the \`Field\` will
/// wrap around due to overflow when verifying the decomposition.
#[builtin(to_be_bits)]
fn __to_be_bits<let N: u32>(value: Field) -> [bool; N] {}

#[builtin(modulus_num_bits)]
pub comptime fn modulus_num_bits() -> u64 {}

#[builtin(modulus_be_bits)]
pub comptime fn modulus_be_bits() -> [bool] {}

#[builtin(modulus_le_bits)]
pub comptime fn modulus_le_bits() -> [bool] {}

#[builtin(modulus_be_bytes)]
pub comptime fn modulus_be_bytes() -> [u8] {}

#[builtin(modulus_le_bytes)]
pub comptime fn modulus_le_bytes() -> [u8] {}

/// An unconstrained only built in to efficiently compare fields.
#[builtin(field_less_than)]
unconstrained fn __field_less_than(x: Field, y: Field) -> bool {}

pub(crate) unconstrained fn field_less_than(x: Field, y: Field) -> bool {
    __field_less_than(x, y)
}

fn lt_fallback(x: Field, y: Field) -> bool {
    if is_unconstrained() {
        // Safety: unconstrained context
        unsafe {
            field_less_than(x, y)
        }
    } else {
        let x_bytes: [u8; 32] = x.to_le_bytes();
        let y_bytes: [u8; 32] = y.to_le_bytes();
        let mut x_is_lt = false;
        let mut done = false;
        for i in 0..32 {
            if (!done) {
                let x_byte = x_bytes[32 - 1 - i] as u8;
                let y_byte = y_bytes[32 - 1 - i] as u8;
                let bytes_match = x_byte == y_byte;
                if !bytes_match {
                    x_is_lt = x_byte < y_byte;
                    done = true;
                }
            }
        }
        x_is_lt
    }
}

mod tests {
    use crate::{panic::panic, runtime, static_assert};
    use super::{
        field_less_than, modulus_be_bits, modulus_be_bytes, modulus_le_bits, modulus_le_bytes,
    };

    #[test]
    // docs:start:to_be_bits_example
    fn test_to_be_bits() {
        let field = 2;
        let bits: [bool; 8] = field.to_be_bits();
        assert_eq(bits, [false, false, false, false, false, false, true, false]);
    }
    // docs:end:to_be_bits_example

    #[test]
    // docs:start:to_le_bits_example
    fn test_to_le_bits() {
        let field = 2;
        let bits: [bool; 8] = field.to_le_bits();
        assert_eq(bits, [false, true, false, false, false, false, false, false]);
    }
    // docs:end:to_le_bits_example

    #[test]
    // docs:start:to_be_bytes_example
    fn test_to_be_bytes() {
        let field = 2;
        let bytes: [u8; 8] = field.to_be_bytes();
        assert_eq(bytes, [0, 0, 0, 0, 0, 0, 0, 2]);
        assert_eq(Field::from_be_bytes::<8>(bytes), field);
    }
    // docs:end:to_be_bytes_example

    #[test]
    // docs:start:to_le_bytes_example
    fn test_to_le_bytes() {
        let field = 2;
        let bytes: [u8; 8] = field.to_le_bytes();
        assert_eq(bytes, [2, 0, 0, 0, 0, 0, 0, 0]);
        assert_eq(Field::from_le_bytes::<8>(bytes), field);
    }
    // docs:end:to_le_bytes_example

    #[test]
    // docs:start:to_be_radix_example
    fn test_to_be_radix() {
        // 259, in base 256, big endian, is [1, 3].
        // i.e. 3 * 256^0 + 1 * 256^1
        let field = 259;

        // The radix (in this example, 256) must be a power of 2.
        // The length of the returned byte array can be specified to be
        // >= the amount of space needed.
        let bytes: [u8; 8] = field.to_be_radix(256);
        assert_eq(bytes, [0, 0, 0, 0, 0, 0, 1, 3]);
        assert_eq(Field::from_be_bytes::<8>(bytes), field);
    }
    // docs:end:to_be_radix_example

    #[test]
    // docs:start:to_le_radix_example
    fn test_to_le_radix() {
        // 259, in base 256, little endian, is [3, 1].
        // i.e. 3 * 256^0 + 1 * 256^1
        let field = 259;

        // The radix (in this example, 256) must be a power of 2.
        // The length of the returned byte array can be specified to be
        // >= the amount of space needed.
        let bytes: [u8; 8] = field.to_le_radix(256);
        assert_eq(bytes, [3, 1, 0, 0, 0, 0, 0, 0]);
        assert_eq(Field::from_le_bytes::<8>(bytes), field);
    }
    // docs:end:to_le_radix_example

    #[test(should_fail_with = "radix must be greater than 1")]
    fn test_to_le_radix_1() {
        // this test should only fail in constrained mode
        if !runtime::is_unconstrained() {
            let field = 2;
            let _: [u8; 8] = field.to_le_radix(1);
        } else {
            panic("radix must be greater than 1");
        }
    }

    // Updated test to account for Brillig restriction that radix must be greater than 2
    #[test(should_fail_with = "radix must be greater than 1")]
    fn test_to_le_radix_brillig_1() {
        // this test should only fail in constrained mode
        if !runtime::is_unconstrained() {
            let field = 1;
            let _: [u8; 8] = field.to_le_radix(1);
        } else {
            panic("radix must be greater than 1");
        }
    }

    #[test(should_fail_with = "radix must be a power of 2")]
    fn test_to_le_radix_3() {
        // this test should only fail in constrained mode
        if !runtime::is_unconstrained() {
            let field = 2;
            let _: [u8; 8] = field.to_le_radix(3);
        } else {
            panic("radix must be a power of 2");
        }
    }

    #[test]
    fn test_to_le_radix_brillig_3() {
        // this test should only fail in constrained mode
        if runtime::is_unconstrained() {
            let field = 1;
            let out: [u8; 8] = field.to_le_radix(3);
            let mut expected = [0; 8];
            expected[0] = 1;
            assert(out == expected, "unexpected result");
        }
    }

    #[test(should_fail_with = "radix must be less than or equal to 256")]
    fn test_to_le_radix_512() {
        // this test should only fail in constrained mode
        if !runtime::is_unconstrained() {
            let field = 2;
            let _: [u8; 8] = field.to_le_radix(512);
        } else {
            panic("radix must be less than or equal to 256")
        }
    }

    #[test(should_fail_with = "Field failed to decompose into specified 16 limbs")]
    unconstrained fn not_enough_limbs_brillig() {
        let _: [u8; 16] = 0x100000000000000000000000000000000.to_le_bytes();
    }

    #[test(should_fail_with = "Field failed to decompose into specified 16 limbs")]
    fn not_enough_limbs() {
        let _: [u8; 16] = 0x100000000000000000000000000000000.to_le_bytes();
    }

    #[test(should_fail_with = "Field failed to decompose into specified 0 limbs")]
    unconstrained fn non_zero_field_to_le_bytes_zero_limbs() {
        let _: [u8; 0] = 5.to_le_bytes();
    }

    #[test(should_fail_with = "Field failed to decompose into specified 0 limbs")]
    unconstrained fn non_zero_field_to_be_bytes_zero_limbs() {
        let _: [u8; 0] = 5.to_be_bytes();
    }

    #[test]
    unconstrained fn test_field_less_than() {
        assert(field_less_than(0, 1));
        assert(field_less_than(0, 0x100));
        assert(field_less_than(0x100, 0 - 1));
        assert(!field_less_than(0 - 1, 0));
    }

    #[test]
    unconstrained fn test_large_field_values_unconstrained() {
        let large_field = 0xffffffffffffffff;

        let bits: [bool; 64] = large_field.to_le_bits();
        assert_eq(bits[0], true);

        let bytes: [u8; 8] = large_field.to_le_bytes();
        assert_eq(Field::from_le_bytes::<8>(bytes), large_field);

        let radix_bytes: [u8; 8] = large_field.to_le_radix(256);
        assert_eq(Field::from_le_bytes::<8>(radix_bytes), large_field);
    }

    #[test]
    fn test_large_field_values() {
        let large_val = 0xffffffffffffffff;

        let bits: [bool; 64] = large_val.to_le_bits();
        assert_eq(bits[0], true);

        let bytes: [u8; 8] = large_val.to_le_bytes();
        assert_eq(Field::from_le_bytes::<8>(bytes), large_val);

        let radix_bytes: [u8; 8] = large_val.to_le_radix(256);
        assert_eq(Field::from_le_bytes::<8>(radix_bytes), large_val);
    }

    #[test]
    fn test_decomposition_edge_cases() {
        let zero_bits: [bool; 8] = 0.to_le_bits();
        assert_eq(zero_bits, [false; 8]);

        let zero_bytes: [u8; 8] = 0.to_le_bytes();
        assert_eq(zero_bytes, [0; 8]);

        let one_bits: [bool; 8] = 1.to_le_bits();
        let expected: [bool; 8] = [true, false, false, false, false, false, false, false];
        assert_eq(one_bits, expected);

        let pow2_bits: [bool; 8] = 4.to_le_bits();
        let expected: [bool; 8] = [false, false, true, false, false, false, false, false];
        assert_eq(pow2_bits, expected);
    }

    #[test]
    fn test_pow_32() {
        assert_eq(2.pow_32(3), 8);
        assert_eq(3.pow_32(2), 9);
        assert_eq(5.pow_32(0), 1);
        assert_eq(7.pow_32(1), 7);

        assert_eq(2.pow_32(10), 1024);

        assert_eq(0.pow_32(5), 0);
        assert_eq(0.pow_32(0), 1);

        assert_eq(1.pow_32(100), 1);
    }

    #[test]
    fn test_sgn0() {
        assert_eq(0.sgn0(), false);
        assert_eq(2.sgn0(), false);
        assert_eq(4.sgn0(), false);
        assert_eq(100.sgn0(), false);

        assert_eq(1.sgn0(), true);
        assert_eq(3.sgn0(), true);
        assert_eq(5.sgn0(), true);
        assert_eq(101.sgn0(), true);
    }

    #[test(should_fail_with = "Field failed to decompose into specified 8 limbs")]
    fn test_bit_decomposition_overflow() {
        // 8 bits can't represent large field values
        let large_val = 0x1000000000000000;
        let _: [bool; 8] = large_val.to_le_bits();
    }

    #[test(should_fail_with = "Field failed to decompose into specified 4 limbs")]
    fn test_byte_decomposition_overflow() {
        // 4 bytes can't represent large field values
        let large_val = 0x1000000000000000;
        let _: [u8; 4] = large_val.to_le_bytes();
    }

    #[test]
    fn test_to_from_be_bytes_bn254_edge_cases() {
        if crate::compat::is_bn254() {
            // checking that decrementing this byte produces the expected 32 BE bytes for (modulus - 1)
            let mut p_minus_1_bytes: [u8; 32] = modulus_be_bytes().as_array();
            assert(p_minus_1_bytes[32 - 1] > 0);
            p_minus_1_bytes[32 - 1] -= 1;

            let p_minus_1 = Field::from_be_bytes::<32>(p_minus_1_bytes);
            assert_eq(p_minus_1 + 1, 0);

            // checking that converting (modulus - 1) from and then to 32 BE bytes produces the same bytes
            let p_minus_1_converted_bytes: [u8; 32] = p_minus_1.to_be_bytes();
            assert_eq(p_minus_1_converted_bytes, p_minus_1_bytes);

            // checking that incrementing this byte produces 32 BE bytes for (modulus + 1)
            let mut p_plus_1_bytes: [u8; 32] = modulus_be_bytes().as_array();
            assert(p_plus_1_bytes[32 - 1] < 255);
            p_plus_1_bytes[32 - 1] += 1;

            let p_plus_1 = Field::from_be_bytes::<32>(p_plus_1_bytes);
            assert_eq(p_plus_1, 1);

            // checking that converting p_plus_1 to 32 BE bytes produces the same
            // byte set to 1 as p_plus_1_bytes and otherwise zeroes
            let mut p_plus_1_converted_bytes: [u8; 32] = p_plus_1.to_be_bytes();
            assert_eq(p_plus_1_converted_bytes[32 - 1], 1);
            p_plus_1_converted_bytes[32 - 1] = 0;
            assert_eq(p_plus_1_converted_bytes, [0; 32]);

            // checking that Field::from_be_bytes::<32> on the Field modulus produces 0
            assert_eq(modulus_be_bytes().len(), 32);
            let p = Field::from_be_bytes::<32>(modulus_be_bytes().as_array());
            assert_eq(p, 0);

            // checking that converting 0 to 32 BE bytes produces 32 zeroes
            let p_bytes: [u8; 32] = 0.to_be_bytes();
            assert_eq(p_bytes, [0; 32]);
        }
    }

    #[test]
    fn test_to_from_le_bytes_bn254_edge_cases() {
        if crate::compat::is_bn254() {
            // checking that decrementing this byte produces the expected 32 LE bytes for (modulus - 1)
            let mut p_minus_1_bytes: [u8; 32] = modulus_le_bytes().as_array();
            assert(p_minus_1_bytes[0] > 0);
            p_minus_1_bytes[0] -= 1;

            let p_minus_1 = Field::from_le_bytes::<32>(p_minus_1_bytes);
            assert_eq(p_minus_1 + 1, 0);

            // checking that converting (modulus - 1) from and then to 32 BE bytes produces the same bytes
            let p_minus_1_converted_bytes: [u8; 32] = p_minus_1.to_le_bytes();
            assert_eq(p_minus_1_converted_bytes, p_minus_1_bytes);

            // checking that incrementing this byte produces 32 LE bytes for (modulus + 1)
            let mut p_plus_1_bytes: [u8; 32] = modulus_le_bytes().as_array();
            assert(p_plus_1_bytes[0] < 255);
            p_plus_1_bytes[0] += 1;

            let p_plus_1 = Field::from_le_bytes::<32>(p_plus_1_bytes);
            assert_eq(p_plus_1, 1);

            // checking that converting p_plus_1 to 32 LE bytes produces the same
            // byte set to 1 as p_plus_1_bytes and otherwise zeroes
            let mut p_plus_1_converted_bytes: [u8; 32] = p_plus_1.to_le_bytes();
            assert_eq(p_plus_1_converted_bytes[0], 1);
            p_plus_1_converted_bytes[0] = 0;
            assert_eq(p_plus_1_converted_bytes, [0; 32]);

            // checking that Field::from_le_bytes::<32> on the Field modulus produces 0
            assert_eq(modulus_le_bytes().len(), 32);
            let p = Field::from_le_bytes::<32>(modulus_le_bytes().as_array());
            assert_eq(p, 0);

            // checking that converting 0 to 32 LE bytes produces 32 zeroes
            let p_bytes: [u8; 32] = 0.to_le_bytes();
            assert_eq(p_bytes, [0; 32]);
        }
    }

    #[test]
    fn test_from_le_bytes_checked_accepts_modulus_minus_one() {
        if crate::compat::is_bn254() {
            let mut p_minus_1_bytes: [u8; 32] = modulus_le_bytes().as_array();
            assert(p_minus_1_bytes[0] > 0);
            p_minus_1_bytes[0] -= 1;
            let p_minus_1 = Field::from_le_bytes_checked::<32>(p_minus_1_bytes);
            assert_eq(p_minus_1 + 1, 0);
        }
    }

    #[test(should_fail_with = "input bytes are not a canonical field representation")]
    fn test_from_le_bytes_checked_rejects_modulus() {
        if crate::compat::is_bn254() {
            let _ = Field::from_le_bytes_checked::<32>(modulus_le_bytes().as_array());
        } else {
            panic("input bytes are not a canonical field representation");
        }
    }

    #[test(should_fail_with = "input bytes are not a canonical field representation")]
    fn test_from_le_bytes_checked_rejects_modulus_plus_one() {
        if crate::compat::is_bn254() {
            let mut p_plus_1_bytes: [u8; 32] = modulus_le_bytes().as_array();
            assert(p_plus_1_bytes[0] < 255);
            p_plus_1_bytes[0] += 1;
            let _ = Field::from_le_bytes_checked::<32>(p_plus_1_bytes);
        } else {
            panic("input bytes are not a canonical field representation");
        }
    }

    #[test]
    fn test_from_be_bytes_checked_accepts_modulus_minus_one() {
        if crate::compat::is_bn254() {
            let mut p_minus_1_bytes: [u8; 32] = modulus_be_bytes().as_array();
            assert(p_minus_1_bytes[32 - 1] > 0);
            p_minus_1_bytes[32 - 1] -= 1;
            let p_minus_1 = Field::from_be_bytes_checked::<32>(p_minus_1_bytes);
            assert_eq(p_minus_1 + 1, 0);
        }
    }

    #[test(should_fail_with = "input bytes are not a canonical field representation")]
    fn test_from_be_bytes_checked_rejects_modulus() {
        if crate::compat::is_bn254() {
            let _ = Field::from_be_bytes_checked::<32>(modulus_be_bytes().as_array());
        } else {
            panic("input bytes are not a canonical field representation");
        }
    }

    #[test(should_fail_with = "input bytes are not a canonical field representation")]
    fn test_from_be_bytes_checked_rejects_modulus_plus_one() {
        if crate::compat::is_bn254() {
            let mut p_plus_1_bytes: [u8; 32] = modulus_be_bytes().as_array();
            assert(p_plus_1_bytes[32 - 1] < 255);
            p_plus_1_bytes[32 - 1] += 1;
            let _ = Field::from_be_bytes_checked::<32>(p_plus_1_bytes);
        } else {
            panic("input bytes are not a canonical field representation");
        }
    }

    #[test]
    fn test_from_bytes_checked_small_n() {
        // For N < modulus_bytes().len(), the input cannot overflow the modulus, so the checked
        // variants behave identically to the unchecked ones.
        let le_bytes: [u8; 8] = [3, 1, 0, 0, 0, 0, 0, 0];
        assert_eq(Field::from_le_bytes_checked::<8>(le_bytes), 259);
        let be_bytes: [u8; 8] = [0, 0, 0, 0, 0, 0, 1, 3];
        assert_eq(Field::from_be_bytes_checked::<8>(be_bytes), 259);
    }

    /// Convert a little endian bit array to a field element.
    /// If the provided bit array overflows the field modulus then the Field will silently wrap around.
    fn from_le_bits<let N: u32>(bits: [bool; N]) -> Field {
        static_assert(
            N <= modulus_le_bits().len(),
            "N must be less than or equal to modulus_le_bits().len()",
        );
        let mut v = 1;
        let mut result = 0;

        for i in 0..N {
            result += (bits[i] as Field) * v;
            v = v * 2;
        }
        result
    }

    /// Convert a big endian bit array to a field element.
    /// If the provided bit array overflows the field modulus then the Field will silently wrap around.
    fn from_be_bits<let N: u32>(bits: [bool; N]) -> Field {
        let mut v = 1;
        let mut result = 0;

        for i in 0..N {
            result += (bits[N - 1 - i] as Field) * v;
            v = v * 2;
        }
        result
    }

    #[test]
    fn test_to_from_be_bits_bn254_edge_cases() {
        if crate::compat::is_bn254() {
            // checking that decrementing this bit produces the expected 254 BE bits for (modulus - 1)
            let mut p_minus_1_bits: [bool; 254] = modulus_be_bits().as_array();
            assert(p_minus_1_bits[254 - 1]);
            p_minus_1_bits[254 - 1] = false;

            let p_minus_1 = from_be_bits::<254>(p_minus_1_bits);
            assert_eq(p_minus_1 + 1, 0);

            // checking that converting (modulus - 1) from and then to 254 BE bits produces the same bits
            let p_minus_1_converted_bits: [bool; 254] = p_minus_1.to_be_bits();
            assert_eq(p_minus_1_converted_bits, p_minus_1_bits);

            // checking that incrementing this bit produces 254 BE bits for (modulus + 4)
            let mut p_plus_4_bits: [bool; 254] = modulus_be_bits().as_array();
            assert(!p_plus_4_bits[254 - 3]);
            p_plus_4_bits[254 - 3] = true;

            let p_plus_4 = from_be_bits::<254>(p_plus_4_bits);
            assert_eq(p_plus_4, 4);

            // checking that converting p_plus_4 to 254 BE bits produces the same
            // bit set to 1 as p_plus_4_bits and otherwise zeroes
            let mut p_plus_4_converted_bits: [bool; 254] = p_plus_4.to_be_bits();
            assert(p_plus_4_converted_bits[254 - 3]);
            p_plus_4_converted_bits[254 - 3] = false;
            assert_eq(p_plus_4_converted_bits, [false; 254]);

            // checking that Field::from_be_bits::<254> on the Field modulus produces 0
            assert_eq(modulus_be_bits().len(), 254);
            let p = from_be_bits::<254>(modulus_be_bits().as_array());
            assert_eq(p, 0);

            // checking that converting 0 to 254 BE bits produces 254 false values
            let p_bits: [bool; 254] = 0.to_be_bits();
            assert_eq(p_bits, [false; 254]);
        }
    }

    #[test]
    fn test_to_from_le_bits_bn254_edge_cases() {
        if crate::compat::is_bn254() {
            // checking that decrementing this bit produces the expected 254 LE bits for (modulus - 1)
            let mut p_minus_1_bits: [bool; 254] = modulus_le_bits().as_array();
            assert(p_minus_1_bits[0]);
            p_minus_1_bits[0] = false;

            let p_minus_1 = from_le_bits::<254>(p_minus_1_bits);
            assert_eq(p_minus_1 + 1, 0);

            // checking that converting (modulus - 1) from and then to 254 BE bits produces the same bits
            let p_minus_1_converted_bits: [bool; 254] = p_minus_1.to_le_bits();
            assert_eq(p_minus_1_converted_bits, p_minus_1_bits);

            // checking that incrementing this bit produces 254 LE bits for (modulus + 4)
            let mut p_plus_4_bits: [bool; 254] = modulus_le_bits().as_array();
            assert(!p_plus_4_bits[2]);
            p_plus_4_bits[2] = true;

            let p_plus_4 = from_le_bits::<254>(p_plus_4_bits);
            assert_eq(p_plus_4, 4);

            // checking that converting p_plus_4 to 254 LE bits produces the same
            // bit set to 1 as p_plus_4_bits and otherwise zeroes
            let mut p_plus_4_converted_bits: [bool; 254] = p_plus_4.to_le_bits();
            assert(p_plus_4_converted_bits[2]);
            p_plus_4_converted_bits[2] = false;
            assert_eq(p_plus_4_converted_bits, [false; 254]);

            // checking that Field::from_le_bits::<254> on the Field modulus produces 0
            assert_eq(modulus_le_bits().len(), 254);
            let p = from_le_bits::<254>(modulus_le_bits().as_array());
            assert_eq(p, 0);

            // checking that converting 0 to 254 LE bits produces 254 false values
            let p_bits: [bool; 254] = 0.to_le_bits();
            assert_eq(p_bits, [false; 254]);
        }
    }

    #[test(should_fail_with = "call to assert_max_bit_size")]
    fn max_bit_size_too_large() {
        let x: Field = 0x010000;
        x.assert_max_bit_size::<16>();
    }

}
`,path:"std/field/mod.nr",function_locations:[{start:380,name:"Field::assert_max_bit_size"},{start:1196,name:"Field::to_le_bits"},{start:2387,name:"Field::to_be_bits"},{start:3562,name:"Field::to_le_bytes"},{start:5033,name:"Field::to_be_bytes"},{start:5904,name:"Field::to_le_radix"},{start:6362,name:"Field::to_be_radix"},{start:7053,name:"Field::pow_32"},{start:7455,name:"Field::sgn0"},{start:7538,name:"Field::lt"},{start:8073,name:"Field::from_le_bytes"},{start:8820,name:"Field::from_be_bytes"},{start:9611,name:"Field::from_le_bytes_checked"},{start:10620,name:"Field::from_be_bytes_checked"},{start:11202,name:"__assert_max_bit_size"},{start:11330,name:"__to_le_radix"},{start:11458,name:"__to_be_radix"},{start:12179,name:"__to_le_bits"},{start:12897,name:"__to_be_bits"},{start:12972,name:"modulus_num_bits"},{start:13048,name:"modulus_be_bits"},{start:13124,name:"modulus_le_bits"},{start:13200,name:"modulus_be_bytes"},{start:13276,name:"modulus_le_bytes"},{start:13437,name:"__field_less_than"},{start:13513,name:"field_less_than"},{start:13589,name:"lt_fallback"},{start:14551,name:"tests::test_to_be_bits"},{start:14824,name:"tests::test_to_le_bits"},{start:15099,name:"tests::test_to_be_bytes"},{start:15405,name:"tests::test_to_le_bytes"},{start:15711,name:"tests::test_to_be_radix"},{start:16293,name:"tests::test_to_le_radix"},{start:16893,name:"tests::test_to_le_radix_1"},{start:17346,name:"tests::test_to_le_radix_brillig_1"},{start:17700,name:"tests::test_to_le_radix_3"},{start:18011,name:"tests::test_to_le_radix_brillig_3"},{start:18439,name:"tests::test_to_le_radix_512"},{start:18848,name:"tests::not_enough_limbs_brillig"},{start:19044,name:"tests::not_enough_limbs"},{start:19274,name:"tests::non_zero_field_to_le_bytes_zero_limbs"},{start:19469,name:"tests::non_zero_field_to_be_bytes_zero_limbs"},{start:19576,name:"tests::test_field_less_than"},{start:19831,name:"tests::test_large_field_values_unconstrained"},{start:20284,name:"tests::test_large_field_values"},{start:20731,name:"tests::test_decomposition_edge_cases"},{start:21321,name:"tests::test_pow_32"},{start:21650,name:"tests::test_sgn0"},{start:22072,name:"tests::test_bit_decomposition_overflow"},{start:22354,name:"tests::test_byte_decomposition_overflow"},{start:22571,name:"tests::test_to_from_be_bytes_bn254_edge_cases"},{start:24522,name:"tests::test_to_from_le_bytes_bn254_edge_cases"},{start:26457,name:"tests::test_from_le_bytes_checked_accepts_modulus_minus_one"},{start:26936,name:"tests::test_from_le_bytes_checked_rejects_modulus"},{start:27321,name:"tests::test_from_le_bytes_checked_rejects_modulus_plus_one"},{start:27776,name:"tests::test_from_be_bytes_checked_accepts_modulus_minus_one"},{start:28265,name:"tests::test_from_be_bytes_checked_rejects_modulus"},{start:28650,name:"tests::test_from_be_bytes_checked_rejects_modulus_plus_one"},{start:29094,name:"tests::test_from_bytes_checked_small_n"},{start:29739,name:"tests::from_le_bits"},{start:30286,name:"tests::from_be_bits"},{start:30532,name:"tests::test_to_from_be_bits_bn254_edge_cases"},{start:32465,name:"tests::test_to_from_le_bits_bn254_edge_cases"},{start:34397,name:"tests::max_bit_size_too_large"}]},17:{source:`// Exposed only for usage in \`std::meta\`
pub(crate) mod poseidon2;

use crate::default::Default;
use crate::embedded_curve_ops::{
    EmbeddedCurvePoint, EmbeddedCurveScalar, multi_scalar_mul, multi_scalar_mul_array_return,
};
use crate::meta::derive_via;
use crate::static_assert;

/// The size of the state accepted by the backend in \`poseidon2_permutation\`.
global POSEIDON2_CONFIG_STATE_SIZE: u32 = poseidon2_config_state_size();

#[foreign(sha256_compression)]
// docs:start:sha256_compression
pub fn sha256_compression(input: [u32; 16], state: [u32; 8]) -> [u32; 8] {}
// docs:end:sha256_compression

#[foreign(keccakf1600)]
// docs:start:keccakf1600
pub fn keccakf1600(input: [u64; 25]) -> [u64; 25] {}
// docs:end:keccakf1600

pub mod keccak {
    #[deprecated("This function has been moved to std::hash::keccakf1600")]
    pub fn keccakf1600(input: [u64; 25]) -> [u64; 25] {
        super::keccakf1600(input)
    }
}

#[foreign(blake2s)]
// docs:start:blake2s
pub fn blake2s<let N: u32>(input: [u8; N]) -> [u8; 32]
// docs:end:blake2s
{}

// docs:start:blake3
pub fn blake3<let N: u32>(input: [u8; N]) -> [u8; 32]
// docs:end:blake3
{
    if crate::runtime::is_unconstrained() {
        // Temporary measure while Barretenberg is main proving system.
        // Please open an issue if you're working on another proving system and running into problems due to this.
        crate::static_assert(
            N <= 1024,
            "Barretenberg cannot prove blake3 hashes with inputs larger than 1024 bytes",
        );
    }
    __blake3(input)
}

#[foreign(blake3)]
fn __blake3<let N: u32>(input: [u8; N]) -> [u8; 32] {}

// docs:start:pedersen_commitment
pub fn pedersen_commitment<let N: u32>(input: [Field; N]) -> EmbeddedCurvePoint {
    // docs:end:pedersen_commitment
    pedersen_commitment_with_separator(input, 0)
}

#[inline_always]
pub fn pedersen_commitment_with_separator<let N: u32>(
    input: [Field; N],
    separator: u32,
) -> EmbeddedCurvePoint {
    let mut points = [EmbeddedCurveScalar { lo: 0, hi: 0 }; N];
    for i in 0..N {
        points[i] = EmbeddedCurveScalar::from_field(input[i]);
    }
    let generators = derive_generators("DEFAULT_DOMAIN_SEPARATOR".as_bytes(), separator);
    multi_scalar_mul(generators, points)
}

// docs:start:pedersen_hash
pub fn pedersen_hash<let N: u32>(input: [Field; N]) -> Field
// docs:end:pedersen_hash
{
    pedersen_hash_with_separator(input, 0)
}

#[no_predicates]
pub fn pedersen_hash_with_separator<let N: u32>(input: [Field; N], separator: u32) -> Field {
    let mut scalars: [EmbeddedCurveScalar; N + 1] = [EmbeddedCurveScalar { lo: 0, hi: 0 }; N + 1];
    let mut generators: [EmbeddedCurvePoint; N + 1] =
        [EmbeddedCurvePoint::point_at_infinity(); N + 1];
    crate::assert_constant(separator);
    let domain_generators: [EmbeddedCurvePoint; N] =
        derive_generators("DEFAULT_DOMAIN_SEPARATOR".as_bytes(), separator);

    for i in 0..N {
        scalars[i] = EmbeddedCurveScalar::from_field(input[i]);
        generators[i] = domain_generators[i];
    }
    scalars[N] = EmbeddedCurveScalar { lo: N as Field, hi: 0 as Field };

    let length_generator: [EmbeddedCurvePoint; 1] =
        derive_generators("pedersen_hash_length".as_bytes(), 0);
    generators[N] = length_generator[0];
    multi_scalar_mul_array_return(generators, scalars, true)[0].x
}

#[field(bn254)]
#[inline_always]
pub fn derive_generators<let N: u32, let M: u32>(
    domain_separator_bytes: [u8; M],
    starting_index: u32,
) -> [EmbeddedCurvePoint; N] {
    crate::assert_constant(domain_separator_bytes);
    crate::assert_constant(starting_index);
    __derive_generators(domain_separator_bytes, starting_index)
}

#[builtin(derive_pedersen_generators)]
#[field(bn254)]
fn __derive_generators<let N: u32, let M: u32>(
    domain_separator_bytes: [u8; M],
    starting_index: u32,
) -> [EmbeddedCurvePoint; N] {}

pub fn poseidon2_permutation<let N: u32>(input: [Field; N]) -> [Field; N] {
    static_assert(
        N == POSEIDON2_CONFIG_STATE_SIZE,
        f"the input length must equal the state size in the Poseidon2 config; expected {POSEIDON2_CONFIG_STATE_SIZE}, got {N}",
    );
    poseidon2_permutation_internal(input)
}

#[foreign(poseidon2_permutation)]
fn poseidon2_permutation_internal<let N: u32>(input: [Field; N]) -> [Field; N] {}

#[foreign(poseidon2_config_state_size)]
comptime fn poseidon2_config_state_size() -> u32 {}

// Generic hashing support.
// Partially ported and impacted by rust.

// Hash trait shall be implemented per type.
#[derive_via(derive_hash)]
pub trait Hash {
    fn hash<H>(self, state: &mut H)
    where
        H: Hasher;
}

// docs:start:derive_hash
comptime fn derive_hash(s: TypeDefinition) -> Quoted {
    let name = quote { $crate::hash::Hash };
    let signature = quote { fn hash<H>(_self: Self, _state: &mut H) where H: $crate::hash::Hasher };
    let for_each_field = |name| quote { _self.$name.hash(_state); };
    crate::meta::make_trait_impl(
        s,
        name,
        signature,
        for_each_field,
        quote {},
        |fields| fields,
    )
}
// docs:end:derive_hash

// Hasher trait shall be implemented by algorithms to provide hash-agnostic means.
// TODO: consider making the types generic here ([u8], [Field], etc.)
pub trait Hasher {
    fn finish(self) -> Field;

    /// Returns the hash value without consuming the hasher.
    /// Override this for more efficient implementations that avoid copying.
    /// TODO: deprecate finish() and replace it
    fn finish_ref(&self) -> Field {
        (*self).finish()
    }

    fn write(&mut self, input: Field);
}

// BuildHasher is a factory trait, responsible for production of specific Hasher.
pub trait BuildHasher {
    type H: Hasher;

    fn build_hasher(self) -> H;
}

pub struct BuildHasherDefault<H>;

impl<H> BuildHasher for BuildHasherDefault<H>
where
    H: Hasher + Default,
{
    type H = H;

    fn build_hasher(_self: Self) -> H {
        H::default()
    }
}

impl<H> Default for BuildHasherDefault<H>
where
    H: Hasher + Default,
{
    fn default() -> Self {
        BuildHasherDefault {}
    }
}

impl Hash for Field {
    fn hash<H>(self, state: &mut H)
    where
        H: Hasher,
    {
        H::write(state, self);
    }
}

impl Hash for u8 {
    fn hash<H>(self, state: &mut H)
    where
        H: Hasher,
    {
        H::write(state, self as Field);
    }
}

impl Hash for u16 {
    fn hash<H>(self, state: &mut H)
    where
        H: Hasher,
    {
        H::write(state, self as Field);
    }
}

impl Hash for u32 {
    fn hash<H>(self, state: &mut H)
    where
        H: Hasher,
    {
        H::write(state, self as Field);
    }
}

impl Hash for u64 {
    fn hash<H>(self, state: &mut H)
    where
        H: Hasher,
    {
        H::write(state, self as Field);
    }
}

impl Hash for u128 {
    fn hash<H>(self, state: &mut H)
    where
        H: Hasher,
    {
        H::write(state, self as Field);
    }
}

impl Hash for i8 {
    fn hash<H>(self, state: &mut H)
    where
        H: Hasher,
    {
        H::write(state, self as u8 as Field);
    }
}

impl Hash for i16 {
    fn hash<H>(self, state: &mut H)
    where
        H: Hasher,
    {
        H::write(state, self as u16 as Field);
    }
}

impl Hash for i32 {
    fn hash<H>(self, state: &mut H)
    where
        H: Hasher,
    {
        H::write(state, self as u32 as Field);
    }
}

impl Hash for i64 {
    fn hash<H>(self, state: &mut H)
    where
        H: Hasher,
    {
        H::write(state, self as u64 as Field);
    }
}

impl Hash for bool {
    fn hash<H>(self, state: &mut H)
    where
        H: Hasher,
    {
        H::write(state, self as Field);
    }
}

impl Hash for () {
    fn hash<H>(_self: Self, _state: &mut H)
    where
        H: Hasher,
    {}
}

impl<T, let N: u32> Hash for [T; N]
where
    T: Hash,
{
    fn hash<H>(self, state: &mut H)
    where
        H: Hasher,
    {
        for elem in self {
            elem.hash(state);
        }
    }
}

impl<T> Hash for [T]
where
    T: Hash,
{
    fn hash<H>(self, state: &mut H)
    where
        H: Hasher,
    {
        self.len().hash(state);
        for elem in self {
            elem.hash(state);
        }
    }
}

impl<A> Hash for (A,)
where
    A: Hash,
{
    fn hash<H>(self, state: &mut H)
    where
        H: Hasher,
    {
        self.0.hash(state);
    }
}

impl<A, B> Hash for (A, B)
where
    A: Hash,
    B: Hash,
{
    fn hash<H>(self, state: &mut H)
    where
        H: Hasher,
    {
        self.0.hash(state);
        self.1.hash(state);
    }
}

impl<A, B, C> Hash for (A, B, C)
where
    A: Hash,
    B: Hash,
    C: Hash,
{
    fn hash<H>(self, state: &mut H)
    where
        H: Hasher,
    {
        self.0.hash(state);
        self.1.hash(state);
        self.2.hash(state);
    }
}

impl<A, B, C, D> Hash for (A, B, C, D)
where
    A: Hash,
    B: Hash,
    C: Hash,
    D: Hash,
{
    fn hash<H>(self, state: &mut H)
    where
        H: Hasher,
    {
        self.0.hash(state);
        self.1.hash(state);
        self.2.hash(state);
        self.3.hash(state);
    }
}

impl<A, B, C, D, E> Hash for (A, B, C, D, E)
where
    A: Hash,
    B: Hash,
    C: Hash,
    D: Hash,
    E: Hash,
{
    fn hash<H>(self, state: &mut H)
    where
        H: Hasher,
    {
        self.0.hash(state);
        self.1.hash(state);
        self.2.hash(state);
        self.3.hash(state);
        self.4.hash(state);
    }
}

impl<A, B, C, D, E, F> Hash for (A, B, C, D, E, F)
where
    A: Hash,
    B: Hash,
    C: Hash,
    D: Hash,
    E: Hash,
    F: Hash,
{
    fn hash<H>(self, state: &mut H)
    where
        H: Hasher,
    {
        self.0.hash(state);
        self.1.hash(state);
        self.2.hash(state);
        self.3.hash(state);
        self.4.hash(state);
        self.5.hash(state);
    }
}

impl<A, B, C, D, E, F, G> Hash for (A, B, C, D, E, F, G)
where
    A: Hash,
    B: Hash,
    C: Hash,
    D: Hash,
    E: Hash,
    F: Hash,
    G: Hash,
{
    fn hash<H>(self, state: &mut H)
    where
        H: Hasher,
    {
        self.0.hash(state);
        self.1.hash(state);
        self.2.hash(state);
        self.3.hash(state);
        self.4.hash(state);
        self.5.hash(state);
        self.6.hash(state);
    }
}

impl<A, B, C, D, E, F, G, H_> Hash for (A, B, C, D, E, F, G, H_)
where
    A: Hash,
    B: Hash,
    C: Hash,
    D: Hash,
    E: Hash,
    F: Hash,
    G: Hash,
    H_: Hash,
{
    fn hash<H>(self, state: &mut H)
    where
        H: Hasher,
    {
        self.0.hash(state);
        self.1.hash(state);
        self.2.hash(state);
        self.3.hash(state);
        self.4.hash(state);
        self.5.hash(state);
        self.6.hash(state);
        self.7.hash(state);
    }
}

impl<A, B, C, D, E, F, G, H_, I> Hash for (A, B, C, D, E, F, G, H_, I)
where
    A: Hash,
    B: Hash,
    C: Hash,
    D: Hash,
    E: Hash,
    F: Hash,
    G: Hash,
    H_: Hash,
    I: Hash,
{
    fn hash<H>(self, state: &mut H)
    where
        H: Hasher,
    {
        self.0.hash(state);
        self.1.hash(state);
        self.2.hash(state);
        self.3.hash(state);
        self.4.hash(state);
        self.5.hash(state);
        self.6.hash(state);
        self.7.hash(state);
        self.8.hash(state);
    }
}

impl<A, B, C, D, E, F, G, H_, I, J> Hash for (A, B, C, D, E, F, G, H_, I, J)
where
    A: Hash,
    B: Hash,
    C: Hash,
    D: Hash,
    E: Hash,
    F: Hash,
    G: Hash,
    H_: Hash,
    I: Hash,
    J: Hash,
{
    fn hash<H>(self, state: &mut H)
    where
        H: Hasher,
    {
        self.0.hash(state);
        self.1.hash(state);
        self.2.hash(state);
        self.3.hash(state);
        self.4.hash(state);
        self.5.hash(state);
        self.6.hash(state);
        self.7.hash(state);
        self.8.hash(state);
        self.9.hash(state);
    }
}

impl<A, B, C, D, E, F, G, H_, I, J, K> Hash for (A, B, C, D, E, F, G, H_, I, J, K)
where
    A: Hash,
    B: Hash,
    C: Hash,
    D: Hash,
    E: Hash,
    F: Hash,
    G: Hash,
    H_: Hash,
    I: Hash,
    J: Hash,
    K: Hash,
{
    fn hash<H>(self, state: &mut H)
    where
        H: Hasher,
    {
        self.0.hash(state);
        self.1.hash(state);
        self.2.hash(state);
        self.3.hash(state);
        self.4.hash(state);
        self.5.hash(state);
        self.6.hash(state);
        self.7.hash(state);
        self.8.hash(state);
        self.9.hash(state);
        self.10.hash(state);
    }
}

impl<A, B, C, D, E, F, G, H_, I, J, K, L> Hash for (A, B, C, D, E, F, G, H_, I, J, K, L)
where
    A: Hash,
    B: Hash,
    C: Hash,
    D: Hash,
    E: Hash,
    F: Hash,
    G: Hash,
    H_: Hash,
    I: Hash,
    J: Hash,
    K: Hash,
    L: Hash,
{
    fn hash<H>(self, state: &mut H)
    where
        H: Hasher,
    {
        self.0.hash(state);
        self.1.hash(state);
        self.2.hash(state);
        self.3.hash(state);
        self.4.hash(state);
        self.5.hash(state);
        self.6.hash(state);
        self.7.hash(state);
        self.8.hash(state);
        self.9.hash(state);
        self.10.hash(state);
        self.11.hash(state);
    }
}

// Some test vectors for Pedersen hash and Pedersen Commitment.
// They have been generated using the same functions so the tests are for now useless
// but they will be useful when we switch to Noir implementation.
#[test]
fn assert_pedersen() {
    assert_eq(
        pedersen_hash_with_separator([1], 1),
        0x1b3f4b1a83092a13d8d1a59f7acb62aba15e7002f4440f2275edb99ebbc2305f,
    );
    assert_eq(
        pedersen_commitment_with_separator([1], 1),
        EmbeddedCurvePoint {
            x: 0x054aa86a73cb8a34525e5bbed6e43ba1198e860f5f3950268f71df4591bde402,
            y: 0x209dcfbf2cfb57f9f6046f44d71ac6faf87254afc7407c04eb621a6287cac126,
        },
    );

    assert_eq(
        pedersen_hash_with_separator([1, 2], 2),
        0x26691c129448e9ace0c66d11f0a16d9014a9e8498ee78f4d69f0083168188255,
    );
    assert_eq(
        pedersen_commitment_with_separator([1, 2], 2),
        EmbeddedCurvePoint {
            x: 0x2e2b3b191e49541fe468ec6877721d445dcaffe41728df0a0eafeb15e87b0753,
            y: 0x2ff4482400ad3a6228be17a2af33e2bcdf41be04795f9782bd96efe7e24f8778,
        },
    );
    assert_eq(
        pedersen_hash_with_separator([1, 2, 3], 3),
        0x0bc694b7a1f8d10d2d8987d07433f26bd616a2d351bc79a3c540d85b6206dbe4,
    );
    assert_eq(
        pedersen_commitment_with_separator([1, 2, 3], 3),
        EmbeddedCurvePoint {
            x: 0x1fee4e8cf8d2f527caa2684236b07c4b1bad7342c01b0f75e9a877a71827dc85,
            y: 0x2f9fedb9a090697ab69bf04c8bc15f7385b3e4b68c849c1536e5ae15ff138fd1,
        },
    );
    assert_eq(
        pedersen_hash_with_separator([1, 2, 3, 4], 4),
        0xdae10fb32a8408521803905981a2b300d6a35e40e798743e9322b223a5eddc,
    );
    assert_eq(
        pedersen_commitment_with_separator([1, 2, 3, 4], 4),
        EmbeddedCurvePoint {
            x: 0x07ae3e202811e1fca39c2d81eabe6f79183978e6f12be0d3b8eda095b79bdbc9,
            y: 0x0afc6f892593db6fbba60f2da558517e279e0ae04f95758587760ba193145014,
        },
    );
    assert_eq(
        pedersen_hash_with_separator([1, 2, 3, 4, 5], 5),
        0xfc375b062c4f4f0150f7100dfb8d9b72a6d28582dd9512390b0497cdad9c22,
    );
    assert_eq(
        pedersen_commitment_with_separator([1, 2, 3, 4, 5], 5),
        EmbeddedCurvePoint {
            x: 0x1754b12bd475a6984a1094b5109eeca9838f4f81ac89c5f0a41dbce53189bb29,
            y: 0x2da030e3cfcdc7ddad80eaf2599df6692cae0717d4e9f7bfbee8d073d5d278f7,
        },
    );
    assert_eq(
        pedersen_hash_with_separator([1, 2, 3, 4, 5, 6], 6),
        0x1696ed13dc2730062a98ac9d8f9de0661bb98829c7582f699d0273b18c86a572,
    );
    assert_eq(
        pedersen_commitment_with_separator([1, 2, 3, 4, 5, 6], 6),
        EmbeddedCurvePoint {
            x: 0x190f6c0e97ad83e1e28da22a98aae156da083c5a4100e929b77e750d3106a697,
            y: 0x1f4b60f34ef91221a0b49756fa0705da93311a61af73d37a0c458877706616fb,
        },
    );
    assert_eq(
        pedersen_hash_with_separator([1, 2, 3, 4, 5, 6, 7], 7),
        0x128c0ff144fc66b6cb60eeac8a38e23da52992fc427b92397a7dffd71c45ede3,
    );
    assert_eq(
        pedersen_commitment_with_separator([1, 2, 3, 4, 5, 6, 7], 7),
        EmbeddedCurvePoint {
            x: 0x015441e9d29491b06563fac16fc76abf7a9534c715421d0de85d20dbe2965939,
            y: 0x1d2575b0276f4e9087e6e07c2cb75aa1baafad127af4be5918ef8a2ef2fea8fc,
        },
    );
    assert_eq(
        pedersen_hash_with_separator([1, 2, 3, 4, 5, 6, 7, 8], 8),
        0x2f960e117482044dfc99d12fece2ef6862fba9242be4846c7c9a3e854325a55c,
    );
    assert_eq(
        pedersen_commitment_with_separator([1, 2, 3, 4, 5, 6, 7, 8], 8),
        EmbeddedCurvePoint {
            x: 0x1657737676968887fceb6dd516382ea13b3a2c557f509811cd86d5d1199bc443,
            y: 0x1f39f0cb569040105fa1e2f156521e8b8e08261e635a2b210bdc94e8d6d65f77,
        },
    );
    assert_eq(
        pedersen_hash_with_separator([1, 2, 3, 4, 5, 6, 7, 8, 9], 9),
        0x0c96db0790602dcb166cc4699e2d306c479a76926b81c2cb2aaa92d249ec7be7,
    );
    assert_eq(
        pedersen_commitment_with_separator([1, 2, 3, 4, 5, 6, 7, 8, 9], 9),
        EmbeddedCurvePoint {
            x: 0x0a3ceae42d14914a432aa60ec7fded4af7dad7dd4acdbf2908452675ec67e06d,
            y: 0xfc19761eaaf621ad4aec9a8b2e84a4eceffdba78f60f8b9391b0bd9345a2f2,
        },
    );
    assert_eq(
        pedersen_hash_with_separator([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 10),
        0x2cd37505871bc460a62ea1e63c7fe51149df5d0801302cf1cbc48beb8dff7e94,
    );
    assert_eq(
        pedersen_commitment_with_separator([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 10),
        EmbeddedCurvePoint {
            x: 0x2fb3f8b3d41ddde007c8c3c62550f9a9380ee546fcc639ffbb3fd30c8d8de30c,
            y: 0x300783be23c446b11a4c0fabf6c91af148937cea15fcf5fb054abf7f752ee245,
        },
    );
}
`,path:"std/hash/mod.nr",function_locations:[{start:572,name:"sha256_compression"},{start:707,name:"keccakf1600"},{start:882,name:"keccak::keccakf1600"},{start:1044,name:"blake2s"},{start:1142,name:"blake3"},{start:1629,name:"__blake3"},{start:1747,name:"pedersen_commitment"},{start:1976,name:"pedersen_commitment_with_separator"},{start:2380,name:"pedersen_hash"},{start:2537,name:"pedersen_hash_with_separator"},{start:3531,name:"derive_generators"},{start:3890,name:"__derive_generators"},{start:3968,name:"poseidon2_permutation"},{start:4324,name:"poseidon2_permutation_internal"},{start:4417,name:"poseidon2_config_state_size"},{start:4728,name:"derive_hash"},{start:5953,name:"<impl BuildHasher for BuildHasherDefault<H>>::build_hasher"},{start:6085,name:"<impl Default for BuildHasherDefault<H>>::default"},{start:6217,name:"<impl Hash for Field>::hash"},{start:6347,name:"<impl Hash for u8>::hash"},{start:6487,name:"<impl Hash for u16>::hash"},{start:6627,name:"<impl Hash for u32>::hash"},{start:6767,name:"<impl Hash for u64>::hash"},{start:6908,name:"<impl Hash for u128>::hash"},{start:7047,name:"<impl Hash for i8>::hash"},{start:7193,name:"<impl Hash for i16>::hash"},{start:7340,name:"<impl Hash for i32>::hash"},{start:7487,name:"<impl Hash for i64>::hash"},{start:7635,name:"<impl Hash for bool>::hash"},{start:7782,name:"<impl Hash for ()>::hash"},{start:7914,name:"<impl Hash for [T; N]>::hash"},{start:8103,name:"<impl Hash for [T]>::hash"},{start:8325,name:"<impl Hash for (A,)>::hash"},{start:8494,name:"<impl Hash for (A, B)>::hash"},{start:8710,name:"<impl Hash for (A, B, C)>::hash"},{start:8973,name:"<impl Hash for (A, B, C, D)>::hash"},{start:9283,name:"<impl Hash for (A, B, C, D, E)>::hash"},{start:9640,name:"<impl Hash for (A, B, C, D, E, F)>::hash"},{start:10044,name:"<impl Hash for (A, B, C, D, E, F, G)>::hash"},{start:10498,name:"<impl Hash for (A, B, C, D, E, F, G, H_)>::hash"},{start:10999,name:"<impl Hash for (A, B, C, D, E, F, G, H_, I)>::hash"},{start:11547,name:"<impl Hash for (A, B, C, D, E, F, G, H_, I, J)>::hash"},{start:12142,name:"<impl Hash for (A, B, C, D, E, F, G, H_, I, J, K)>::hash"},{start:12785,name:"<impl Hash for (A, B, C, D, E, F, G, H_, I, J, K, L)>::hash"},{start:13379,name:"assert_pedersen"}]},51:{source:`fn main(a: Field, b: Field) -> pub Field { std::hash::pedersen_hash([a, b]) }
`,path:"/home/runner/work/sealed-launch/sealed-launch/h/src/main.nr",function_locations:[{start:41,name:"main"}]}},E3={noir_version:_3,hash:m3,abi:g3,bytecode:y3,debug_symbols:w3,file_map:x3},A3={abi:[{type:"function",name:"verify",inputs:[{name:"proof",type:"bytes",internalType:"bytes"},{name:"publicInputs",type:"bytes32[]",internalType:"bytes32[]"}],outputs:[{name:"verified",type:"bool",internalType:"bool"}],stateMutability:"view"},{type:"error",name:"ConsistencyCheckFailed",inputs:[]},{type:"error",name:"GeminiChallengeInSubgroup",inputs:[]},{type:"error",name:"InvertOfZero",inputs:[]},{type:"error",name:"NotPowerOfTwo",inputs:[]},{type:"error",name:"PointAtInfinity",inputs:[]},{type:"error",name:"ProofLengthWrongWithLogN",inputs:[{name:"logN",type:"uint256",internalType:"uint256"},{name:"actualLength",type:"uint256",internalType:"uint256"},{name:"expectedLength",type:"uint256",internalType:"uint256"}]},{type:"error",name:"PublicInputsLengthWrong",inputs:[]},{type:"error",name:"ShpleminiFailed",inputs:[]},{type:"error",name:"SumcheckFailed",inputs:[]},{type:"error",name:"ValueGeFieldOrder",inputs:[]},{type:"error",name:"ValueGeGroupOrder",inputs:[]},{type:"error",name:"ValueGeLimbMax",inputs:[]}],code:"0x",links:{}},k3={abi:[],code:"0x60566037600b82828239805160001a607314602a57634e487b7160e01b600052600060045260246000fd5b30600052607381538281f3fe73000000000000000000000000000000000000000030146080604052600080fdfea264697066735822122023f12817095d7dc869561341b5febdc3faa8d21727b6af1a7ea446fa868179b164736f6c634300081c0033",links:{}},v3={abi:[{type:"error",name:"ConsistencyCheckFailed",inputs:[]},{type:"error",name:"GeminiChallengeInSubgroup",inputs:[]},{type:"error",name:"InvertOfZero",inputs:[]},{type:"error",name:"ModExpFailed",inputs:[]},{type:"error",name:"NotPowerOfTwo",inputs:[]},{type:"error",name:"PointAtInfinity",inputs:[]},{type:"error",name:"ProofLengthWrong",inputs:[]},{type:"error",name:"ProofLengthWrongWithLogN",inputs:[{name:"logN",type:"uint256",internalType:"uint256"},{name:"actualLength",type:"uint256",internalType:"uint256"},{name:"expectedLength",type:"uint256",internalType:"uint256"}]},{type:"error",name:"PublicInputsLengthWrong",inputs:[]},{type:"error",name:"ShpleminiFailed",inputs:[]},{type:"error",name:"SumcheckFailed",inputs:[]},{type:"error",name:"ValueGeFieldOrder",inputs:[]},{type:"error",name:"ValueGeGroupOrder",inputs:[]},{type:"error",name:"ValueGeLimbMax",inputs:[]}],code:"0x60566037600b82828239805160001a607314602a57634e487b7160e01b600052600060045260246000fd5b30600052607381538281f3fe73000000000000000000000000000000000000000030146080604052600080fdfea26469706673582212206ee6fa912c65c96f3524b14b51edcb89e8426e31e88dccdf2e5d203a023913f564736f6c634300081c0033",links:{}},C3={abi:[],code:"0x60566037600b82828239805160001a607314602a57634e487b7160e01b600052600060045260246000fd5b30600052607381538281f3fe73000000000000000000000000000000000000000030146080604052600080fdfea2646970667358221220cea46519db7e9f49f4e4fcaa9e7175d9e8046861a7d89a1e1a3a2068635b051564736f6c634300081c0033",links:{}},S3={abi:[],code:"0x60566037600b82828239805160001a607314602a57634e487b7160e01b600052600060045260246000fd5b30600052607381538281f3fe73000000000000000000000000000000000000000030146080604052600080fdfea264697066735822122006a2ef9df715d9e2c8516906855da123227e6dc8cc72dd0c750ef0bf689d0c0964736f6c634300081c0033",links:{}},P3={abi:[],code:"0x60566037600b82828239805160001a607314602a57634e487b7160e01b600052600060045260246000fd5b30600052607381538281f3fe73000000000000000000000000000000000000000030146080604052600080fdfea2646970667358221220ee96b58a177b16b83b727b73ff222e29db3fffb574222a61d063e51ccb2d0d9664736f6c634300081c0033",links:{}},B3={abi:[{type:"function",name:"verify",inputs:[{name:"proof",type:"bytes",internalType:"bytes"},{name:"publicInputs",type:"bytes32[]",internalType:"bytes32[]"}],outputs:[{name:"verified",type:"bool",internalType:"bool"}],stateMutability:"view"},{type:"error",name:"ConsistencyCheckFailed",inputs:[]},{type:"error",name:"GeminiChallengeInSubgroup",inputs:[]},{type:"error",name:"InvertOfZero",inputs:[]},{type:"error",name:"NotPowerOfTwo",inputs:[]},{type:"error",name:"PointAtInfinity",inputs:[]},{type:"error",name:"ProofLengthWrongWithLogN",inputs:[{name:"logN",type:"uint256",internalType:"uint256"},{name:"actualLength",type:"uint256",internalType:"uint256"},{name:"expectedLength",type:"uint256",internalType:"uint256"}]},{type:"error",name:"PublicInputsLengthWrong",inputs:[]},{type:"error",name:"ShpleminiFailed",inputs:[]},{type:"error",name:"SumcheckFailed",inputs:[]},{type:"error",name:"ValueGeFieldOrder",inputs:[]},{type:"error",name:"ValueGeGroupOrder",inputs:[]},{type:"error",name:"ValueGeLimbMax",inputs:[]}],code:"0x61012060405234801561001157600080fd5b506180006080819052600f60a08190527f06917a82e96894a76578de2c502f3af85277841026ae3850d253c05a1c61886860c0819052600c60e081905260038361005d6001602461008a565b610067919061008a565b610071919061008a565b61007c90600261008a565b61010052506100b192505050565b808201808211156100ab57634e487b7160e01b600052601160045260246000fd5b92915050565b60805160a05160c05160e051610100516143fe61015160003960008181610d4c01528181610db20152612ed20152600081816101a5015261097401526000610183015260008181605f0152818160870152818160f5015281816101c701528181610aa701528181610c7e01528181610d2201528181611625015281816116e2015281816117160152818161192b0152612bca0152600050506143fe6000f3fe608060405234801561001057600080fd5b506004361061002b5760003560e01c8063ea50d0e414610030575b600080fd5b61004361003e3660046139fe565b610057565b604051901515815260200160405180910390f35b6000806100837f00000000000000000000000000000000000000000000000000000000000000006102e6565b90507f000000000000000000000000000000000000000000000000000000000000000085828181146100dd576040516359895a5360e01b815260048101939093526024830191909152604482015260640160405180910390fd5b50505060006100ea610401565b9050600061011988887f0000000000000000000000000000000000000000000000000000000000000000610416565b90506008826040015161012c9190613ae3565b851461014b5760405163fa06659360e01b815260040160405180910390fd5b60405163995bf45760e01b815260009073__$9f374891a70285abb53c913cb40470ac8f$__9063995bf457906101ef9085908b908b907f0000000000000000000000000000000000000000000000000000000000000000907f0000000000000000000000000000000000000000000000000000000000000000907f000000000000000000000000000000000000000000000000000000000000000090600401613c71565b610b0060405180830381865af415801561020d573d6000803e3d6000fd5b505050506040513d601f19601f820116820180604052508101906102319190613f73565b9050610282878780806020026020016040519081016040528093929190818152602001838360200280828437600092019190915250508551855160208101516040909101519193509150600561091b565b8151606001526102928282610a88565b6102af576040516313f8744360e31b815260040160405180910390fd5b6102ba828483610d0c565b6102d7576040516352ec174560e11b815260040160405180910390fd5b50600198975050505050505050565b60008060026102f760016008614023565b6103019190614036565b905061030f60026003614036565b6103199082614023565b90506001610328600985614036565b6103329190614036565b61033c9082614023565b9050600161034b816029614023565b6103559190614036565b61035f9082614023565b905061036d60016002614036565b6103779082614023565b9050610384600184614036565b61038e9082614023565b905061039c60016004614036565b6103a69082614023565b905060026103b5600185613ae3565b6103bf9190614036565b6103c99082614023565b90506103d6600280614036565b6103e09082614023565b90506103ed600882614023565b90506103fa816020614036565b9392505050565b610409613539565b610411611d20565b905090565b61041e6136c6565b6000805b60088110156104d457600086838761043b602083614023565b926104489392919061404d565b61045191614077565b905061045e600283614095565b1561046a57607861046d565b60885b61047890600261419e565b81106104975760405163eb73e0bd60e01b815260040160405180910390fd5b6104a0816125a2565b845183600881106104b3576104b36141ad565b6020020181815250506020836104c99190614023565b925050600101610422565b506104f88582866104e6604083614023565b926104f39392919061404d565b6125d6565b6020830152610508604082614023565b905061051b8582866104e6604083614023565b60408084019190915261052e9082614023565b90506105418582866104e6604083614023565b6060830152610551604082614023565b90506105648582866104e6604083614023565b6080830152610574604082614023565b90506105878582866104e6604083614023565b60c0830152610597604082614023565b90506105aa8582866104e6604083614023565b60e08301526105ba604082614023565b90506105cd8582866104e6604083614023565b60a08301526105dd604082614023565b90506105f08582866104e6604083614023565b610100830152610601604082614023565b90506106148582866104e6604083614023565b610120830152610625604082614023565b90506106388582866104e6604083614023565b6101408301515261064a604082614023565b905061066f85828661065d602083614023565b9261066a9392919061404d565b612673565b610160830152610680602082614023565b905060005b838110156107005760005b60098110156106f7576106aa87848861065d602083614023565b84610180015183601981106106c1576106c16141ad565b602002015182600981106106d7576106d76141ad565b6020020181815250506020836106ed9190614023565b9250600101610690565b50600101610685565b5060005b61071060016029614023565b81101561075f5761072886838761065d602083614023565b836101c0015182602a811061073f5761073f6141ad565b6020020181815250506020826107559190614023565b9150600101610704565b5061077185828661065d602083614023565b6101a0830152610782602082614023565b90506107958582866104e6604083614023565b610140830151602001526107aa604082614023565b90506107bd8582866104e6604083614023565b610140830151600260200201526107d5604082614023565b905060005b6107e5600185613ae3565b81101561082e576107fd8683876104e6604083614023565b836101e001518260188110610814576108146141ad565b6020020152610824604083614023565b91506001016107da565b5060005b838110156108825761084b86838761065d602083614023565b8361020001518260198110610862576108626141ad565b6020020181815250506020826108789190614023565b9150600101610832565b5060005b60048110156108d7576108a086838761065d602083614023565b83610220015182600481106108b7576108b76141ad565b6020020181815250506020826108cd9190614023565b9150600101610886565b506108e98582866104e6604083614023565b6102408301526108fa604082614023565b905061090d8582866104e6604083614023565b610260830152509392505050565b600060018082610949866109448961093f61093a8a6310000000614023565b6125a2565b612687565b6126a4565b90506000610968876109638a61093f61093a8b6001614023565b6126bf565b905060005b61099860087f0000000000000000000000000000000000000000000000000000000000000000613ae3565b811015610a065760006109c38c83815181106109b6576109b66141ad565b60200260200101516126ea565b90506109d38661093f86846126a4565b95506109e38561093f85846126a4565b94506109ef848b6126a4565b93506109fb838b6126bf565b92505060010161096d565b5060005b6008811015610a6f5760008a8260088110610a2757610a276141ad565b60200201519050610a3c8661093f86846126a4565b9550610a4c8561093f85846126a4565b9450610a58848b6126a4565b9350610a64838b6126bf565b925050600101610a0a565b50610a7a848461271b565b9a9950505050505050505050565b600080610a9e8360600151856101600151612687565b9050600160005b7f0000000000000000000000000000000000000000000000000000000000000000811015610b945760008661018001518260198110610ae657610ae66141ad565b60200201518051909150600090610b05908360015b60200201516126a4565b9050848114610b27576040516313f8744360e31b815260040160405180910390fd5b600087608001518460198110610b3f57610b3f6141ad565b60200201519050610b50838261272a565b9550610b848561093f60016109448561093f8e604001518b60198110610b7857610b786141ad565b602002015160016126bf565b9450505050806001019050610aa5565b50610b9d6137ab565b60005b6029811015610bee576101c0870151610bba600183614023565b602a8110610bca57610bca6141ad565b6020020151828260298110610be157610be16141ad565b6020020152600101610ba0565b50845160208601516040516314eeec3160e01b815260009273__$800f67ee6dede2826c457af37f7ee0b697$__926314eeec3192610c34928792909189906004016141e6565b602060405180830381865af4158015610c51573d6000803e3d6000fd5b505050506040513d601f19601f82011682018060405250810190610c759190614259565b9050600160025b7f0000000000000000000000000000000000000000000000000000000000000000811015610cd757610ccd8261093f60018b608001518560198110610cc357610cc36141ad565b60200201516126bf565b9150600101610c7c565b50610cfd610cea8361093f6001856126bf565b6109448a6101a001518a60600151612687565b94909414979650505050505050565b6000610d166137ca565b6000610d468460c001517f0000000000000000000000000000000000000000000000000000000000000000612892565b905060007f00000000000000000000000000000000000000000000000000000000000000006001600160401b03811115610d8257610d82613e2d565b604051908082528060200260200182016040528015610dab578160200160208202803683370190505b50905060007f00000000000000000000000000000000000000000000000000000000000000006001600160401b03811115610de857610de8613e2d565b604051908082528060200260200182016040528015610e2157816020015b610e0e613845565b815260200190600190039081610e065790505b509050610e55610e5087610100015185600081518110610e4357610e436141ad565b60200260200101516126bf565b61295d565b84610120018181525050610e8b610e5087610100015185600081518110610e7e57610e7e6141ad565b60200260200101516126a4565b610140850181905261012085015160e0880151610eac926109449190612687565b845260c0860151610edc90610ec09061295d565b61093f8661012001516109638a60e00151896101400151612687565b602085015281516001908390600090610ef757610ef76141ad565b60200260200101818152505087610240015181600081518110610f1c57610f1c6141ad565b6020908102919091010152600160a0850152600060c08501528351610f40906129fd565b60408501526020840151610f53906129fd565b606085015260015b610f6760016024614023565b811161100857610f7f85604001518660a00151612687565b838281518110610f9157610f916141ad565b602002602001018181525050610fda8560c001516109448b6101c00151600185610fbb9190613ae3565b602a8110610fcb57610fcb6141ad565b60200201518860a00151612687565b60c086015260a08086015190880151610ff39190612687565b60a086015261100181614272565b9050610f5b565b5060005b60058110156110e4576000611022601e83614023565b9050600061103260016024614023565b61103c9084614023565b905061106d858381518110611053576110536141ad565b602002602001015161094489606001518a60a00151612687565b85838151811061107f5761107f6141ad565b6020026020010181815250506110bc8760c001516109448d6101c0015184602a81106110ad576110ad6141ad565b60200201518a60a00151612687565b60c088015260a080880151908a01516110d59190612687565b60a0880152505060010161100c565b508760200151816001815181106110fd576110fd6141ad565b6020026020010181905250866060015181600281518110611120576111206141ad565b6020026020010181905250866080015181600381518110611143576111436141ad565b60200260200101819052508660a0015181600481518110611166576111666141ad565b60200260200101819052508660c0015181600581518110611189576111896141ad565b60200260200101819052508660e00151816006815181106111ac576111ac6141ad565b6020026020010181905250866101000151816007815181106111d0576111d06141ad565b6020026020010181905250866101200151816008815181106111f4576111f46141ad565b602002602001018190525086610140015181600981518110611218576112186141ad565b602002602001018190525086610160015181600a8151811061123c5761123c6141ad565b6020026020010181905250866101c0015181600b81518110611260576112606141ad565b602002602001018190525086610180015181600c81518110611284576112846141ad565b6020026020010181905250866101a0015181600d815181106112a8576112a86141ad565b6020026020010181905250866101e0015181600e815181106112cc576112cc6141ad565b602002602001018190525086610200015181600f815181106112f0576112f06141ad565b602002602001018190525086610220015181601081518110611314576113146141ad565b602002602001018190525086610240015181601181518110611338576113386141ad565b60200260200101819052508661026001518160128151811061135c5761135c6141ad565b602002602001018190525086610280015181601381518110611380576113806141ad565b6020026020010181905250866102a00151816014815181106113a4576113a46141ad565b6020026020010181905250866102c00151816015815181106113c8576113c86141ad565b6020026020010181905250866102e00151816016815181106113ec576113ec6141ad565b602002602001018190525086610300015181601781518110611410576114106141ad565b602002602001018190525086610320015181601881518110611434576114346141ad565b602002602001018190525086610340015181601981518110611458576114586141ad565b602002602001018190525086610360015181601a8151811061147c5761147c6141ad565b602002602001018190525086610380015181601b815181106114a0576114a06141ad565b6020026020010181905250866103a0015181601c815181106114c4576114c46141ad565b6020026020010181905250866103c0015181601d815181106114e8576114e86141ad565b6020026020010181905250876040015181601e8151811061150b5761150b6141ad565b6020026020010181905250876060015181601f8151811061152e5761152e6141ad565b6020026020010181905250876080015181602081518110611551576115516141ad565b60200260200101819052508760a0015181602181518110611574576115746141ad565b602002602001018190525087610120015181602281518110611598576115986141ad565b6020026020010181905250876101000151816023815181106115bc576115bc6141ad565b60200260200101819052508760c00151816024815181106115df576115df6141ad565b60200260200101819052508760e0015181602581518110611602576116026141ad565b6020026020010181905250600061164987608001518660c001518b6102000151877f0000000000000000000000000000000000000000000000000000000000000000612a10565b905061167481600081518110611661576116616141ad565b6020026020010151866101200151612687565b608086018190526102008a01515160e08901516116a592916109449161169a9190612687565b886101400151612687565b608086015260e08701516116b890612b72565b60a086015260006116cb60016024614023565b6116d6906001614023565b905060005b61170660017f0000000000000000000000000000000000000000000000000000000000000000613ae3565b81101561192357600061173a60017f0000000000000000000000000000000000000000000000000000000000000000613ae3565b8210159050806118b45761176e610e508b61010001518985600161175e9190614023565b81518110610e4357610e436141ad565b6101208901526101008a015161179e90610e50908961178e866001614023565b81518110610e7e57610e7e6141ad565b61014089015260a08801516101208901516117b99190612687565b61016089015260a088015160e08b01516117e1916117d691612687565b896101400151612687565b6101808901819052611804906117f6906129fd565b6109448a61016001516129fd565b8661180f8486614023565b8151811061181f5761181f6141ad565b60200260200101818152505060006118638961018001518e61020001518560016118499190614023565b60198110611859576118596141ad565b6020020151612687565b905061189d816109448b6101600151888760016118809190614023565b81518110611890576118906141ad565b6020026020010151612687565b90506118ad8960800151826126a4565b60808a0152505b6118d36118c98960a001518c60e00151612687565b8b60e00151612687565b60a08901526101e08c015182601881106118ef576118ef6141ad565b6020020151856118ff8486614023565b8151811061190f5761190f6141ad565b6020908102919091010152506001016116db565b5061194f60017f0000000000000000000000000000000000000000000000000000000000000000613ae3565b6119599082614023565b90506119796119718961010001518a60c001516126bf565b60019061271b565b60e08701515261010088015160c08901516119bd9161197191610963907f07b0c561a6148404f086204a9f36ffb0617942546750f230c893619174a57a7690612687565b60e087018051602001919091528051805160409091015251805160609091015260005b6004811015611a88576000611a138860e001518360048110611a0457611a046141ad565b60200201518960a00151612687565b9050611a1e816129fd565b8861010001518360048110611a3557611a356141ad565b602002015260a088015160e08b0151611a4e9190612687565b8860a0018181525050611a7a8860800151610944838f61022001518660048110611859576118596141ad565b6080890152506001016119e0565b50610100860151518451859083908110611aa457611aa46141ad565b60209081029190910181019190915261010087015190810151611ac8916002610afb565b84611ad4836001614023565b81518110611ae457611ae46141ad565b60209081029190910101526101008601516060015184611b05836002614023565b81518110611b1557611b156141ad565b60200260200101818152505060005b6003811015611b79578a61014001518160038110611b4457611b446141ad565b60200201518483611b5481614272565b945081518110611b6657611b666141ad565b6020908102919091010152600101611b24565b506040518060400160405280600181526020016002815250838281518110611ba357611ba36141ad565b60200260200101819052508560800151848280611bbf90614272565b935081518110611bd157611bd16141ad565b602002602001018181525050611bfb8a61022001518960c001518a608001518d6101a00151612b7e565b611c185760405163a2a2ac8360e01b815260040160405180910390fd5b60008a6102600151905080848381518110611c3557611c356141ad565b6020026020010181905250886101000151858381518110611c5857611c586141ad565b602002602001018181525050611c6c61385f565b611c768587612ec5565b8152611c8182612f89565b60208201528b51611c9190612fc1565b611cfe576000611cae8d6000015183600001518460200151612ffb565b9050600080611cc08f600001516130a6565b91509150611ccd82613187565b611cd681613187565b8351611ce39083856131b2565b84526020840151611cf59082856131b2565b60208501525050505b611d10816000015182602001516131e1565b9c9b505050505050505050505050565b611d28613539565b50604080516103e0810182526180008152600f602080830191909152600c82840152825180840184527f0888aed6065af6a0896ab7b333b2245a63898f51fb1f6cd84999c2d1ec2113ce81527f1af7f8d51de2d3c8de2d77b8a799438d1d9f983c4a2bcd5837396b37a1206bd8818301526060830152825180840184527f2b9fe0a88ab296bf54eb66d3d3d5833273ba7f8a0f564bfe8b2a396e350b2b8881527f111e7d0f42199544904050c1f30f6c97ad2c91f67cb12e8b96ac221ebab66e9b818301526080830152825180840184527f1011010e98c06f3b5ed667ffbf2975d5070bbb6b5306c4cf606a05801ad48b1681527f221cbdce53089e405e0634a5964dae72b9c54b46738ca1f4240a0b08d17182928183015260a0830152825180840184527f2e8b9820b30c7efda8f5236362504900077d62362b20bbbf94d0318cae1dfde381527f15586e13cf1899038c9c80bb9dd78f6672b247936dbef87b847b9ab24daa57858183015260c0830152825180840184527f115d479432ba21298efc27df5ee6502cfbc1b6752ccea320504018a19408a59481527f09e9b799d779b0f3bee688081c9753e9433bc53a0046a32077a25dca672a2d7e8183015260e0830152825180840184527f1fe4dd4845d95e45a64142a0e1b6a7db6b921e209888d5cddd80e382ee7cd2b881527f2321cb55047463878dc69824fd048acdb3d8f6d2371c2742d36f8c151a2cf74481830152610100830152825180840184527f2c30052c3581f7b0531478a32d9007bd8bb30594aa519773e742f822af2660ba81527f1bbaa52e301ad03d00f6fc66b4502ab6a51e7e6976b71230d2524b6c3ec75ba581830152610120830152825180840184527f2cda2ce5af8952ddf4c304714127cd0247cae0a5acecd8dc651d2406e5cb36eb81527f16dbf6bbad6d10b4a58ac92eafb3840090ce2ab8e187454af026d2d883b0aa8c81830152610140830152825180840184527f189f22dcaa41bc48f7fd332e795d3f4cc95fd11a1fb57959d74bc52823953a9981527f1ffb4a1a89e2369088d0e6f6fc3483b16aba6674e571352fc8f2a7b4f21b071681830152610160830152825180840184526000808252818301819052610180840191909152835180850185528181528083018290526101a0840152835180850185527f11d92d3866bdede4b3d8cf606109a4f4ae0f43f2a68951149b851504991b683081527f260bbadb34a1f72862790dd9c23c1df14e14a57a7b2f6dd66d760859296d535a818401526101c0840152835180850185528181528083018290526101e08401528351808501855281815280830191909152610200830152825180840184527f139d1b27277bf94d0be1197f8249382648f3a2657af80ffad92239aed0f5856781527f17ffc63c6dc8119d60fb44b70b0fe4df35a13929c5ccd57156aea556a34ae25781830152610220830152825180840184527f2c40599245d3da90c75bfce370d49949b3b8ced89cf9fe833a165ed32a72f5ca81527f19b3ecf1eb68bd42f161b75b7c62411a1cb4fe884e98423ab41c028ba6f9f25a81830152610240830152825180840184527f0d973b5df39314c4ab3c47e3659ef7df49e6c114228575ba4ee283b11ec0960c81527f05ca7fd7ef49922abf30836e33c71e5c9dda5c966b9f84ae1541287e14ae6d1281830152610260830152825180840184527f1db2666473b82d17e99a592432ea569f549768275720841b2cd61dcee02c729681527f0d6f1c89799dd26b0856e8bf1d600f294c96604baea66ed470e20478db4514a181830152610280830152825180840184527f193b5f98f522d843724ce0cbc4f3d85e09fd61f3cc428e6cd20e85395b7636a881527f023f70900e287a7230a3971f3d8ba49897a0c2e9db00d4102ba8ace79af8d234818301526102a0830152825180840184527f23324600b6849aaeb0b215228617470cf2d53d98dccd3ec6c18f3f9242f9ecd781527f1a686776ea2f7eae6ec8ae89349774ce0369b3b18c6ff639b5bbc9a713ce8d97818301526102c0830152825180840184527f20df2cf9f825a4a45ede1b7b28a7fc190e99b8b802ce28247ebd7dcb0f8d669881527f28b31659a578e6896fdcfbb544442f4809f3a0dc5f61b1007973ed08d4945153818301526102e0830152825180840184527f182fe219e9903211ea06a8617cc7bd8a805ac19314e28499f235cd7ead092b0781527f30270645ebbf3dcdeae79d4032db4d22e7c5e1e3ead27dc889fe55aab22a405081830152610300830152825180840184527f1f5e4a8b36b818ab216df736196c41eb72d7f001be49a81217c1c99f5ee1652681527f10db760665fa008ee724e76c44f8dbea3e94689416bbeec1cfe84498eab924e081830152610320830152825180840184527f24678a302646985fedd99a0665fdd4c48c2c1f70b6b8de15643bb9423f72f41381527f2afbf281435499c57371c6e4bcab56345df5fef656c9d76cc5f41428259804cc81830152610340830152825180840184527f16d8ba3f4a277eba06a2b22ddbe5a72a366ad4343f3b42c55d631e6df54c73ae81527f28ed33cb887c7acaaadfeae2d0b5c9efee2f9e139f65c50fbc417819aae3694281830152610360830152825180840184527f10b0c8ff26a7d82b90a18cddb1c95d9e4a2727c3cb4e8cd0064660ce79ed494181527f188b7f611f119de4ef069f91a610ddb7fe46bc340f1679e14b539f0da002df3781830152610380830152825180840184527f2a56ce41f6b0be13b9c26747621b821eee81b23a887f299049b14c11e98460d681527f1aa98f2de3ddda547d8f6de4e725ded5827d6338c78656c0d12ca1aea6ef2c7c818301526103a083015282518084019093527f0e15771b4f236f5aa41e42ca38ce1f997921a62ca2aaca96628d8f5edfecd02a83527f0c761e41bf027987a1b46e9732988b38d8a7919ec809a3d7ec5b7a13627df510908301526103c081019190915290565b600060008051602061438983398151915282106125d2576040516320a3358960e01b815260040160405180910390fd5b5090565b6125de613845565b60006125ed602082858761404d565b6125f691614077565b9050600061260860406020868861404d565b61261191614077565b90506000805160206143498339815191528210801561263d575060008051602061434983398151915281105b61265a5760405163303df09f60e11b815260040160405180910390fd5b6040805180820190915291825260208201529392505050565b60006103fa6126828385614077565b6126ea565b600060008051602061438983398151915282840990505b92915050565b60006000805160206143898339815191528284089392505050565b6000600080516020614389833981519152826000805160206143898339815191520384089392505050565b600081600080516020614389833981519152811061269e576040516320a3358960e01b815260040160405180910390fd5b60006103fa8361093f8461295d565b600080604051806101200160405280619d8081526020016000805160206143a983398151915281526020016105a081526020016000805160206143298339815191528152602001610240815260200160008051602061432983398151915281526020016105a081526020016000805160206143a98339815191528152602001619d80815250905060006001905060005b60098110156127db576127d18261093f87846126bf565b91506001016127ba565b506127e4613872565b60005b600981101561283657612817610e50858360098110612808576128086141ad565b602002015161093f89856126bf565b828260098110612829576128296141ad565b60200201526001016127e7565b5060005b600981101561287d576128738561094489846009811061285c5761285c6141ad565b6020020151858560098110611859576118596141ad565b945060010161283a565b506128888483612687565b9695505050505050565b60606000826001600160401b038111156128ae576128ae613e2d565b6040519080825280602002602001820160405280156128d7578160200160208202803683370190505b50905083816000815181106128ee576128ee6141ad565b602090810291909101015260015b838110156129555761293082612913600184613ae3565b81518110612923576129236141ad565b6020026020010151612b72565b828281518110612942576129426141ad565b60209081029190910101526001016128fc565b509392505050565b60008180820361298057604051635964a97160e11b815260040160405180910390fd5b60006040516020815260208082015260206040820152826060820152600260008051602061438983398151915203608082015260008051602061438983398151915260a08201526020600060c08360055afa806129e85763f8d6170960e01b60005260046000fd5b5060005160c091909101604052949350505050565b6000805160206143898339815191520390565b60606000826001600160401b03811115612a2c57612a2c613e2d565b604051908082528060200260200182016040528015612a55578160200160208202803683370190505b509050825b8015612b6757600085612a6e600184613ae3565b81518110612a7e57612a7e6141ad565b60200260200101519050600089600184612a989190613ae3565b60198110612aa857612aa86141ad565b602002015190506000612b04612ac8612ac1858d612687565b6002612687565b6109638b612ad7600189613ae3565b60198110612ae757612ae76141ad565b602002015161093f612afe8861093f60018a6126bf565b876126bf565b9050612b258161093f610e50612b1f8761093f6001896126bf565b866126a4565b99508990508085612b37600187613ae3565b81518110612b4757612b476141ad565b60200260200101818152505050505080612b609061428b565b9050612a5a565b509695505050505050565b600061269e8283612687565b6000600181612b98612b92876101006133da565b836126bf565b905080612bb85760405163835eb8f760e01b815260040160405180910390fd5b612bc0613891565b805183905260005b7f0000000000000000000000000000000000000000000000000000000000000000811015612cad576000612bfd826009614036565b612c08906001614023565b9050848360000151826101008110612c2257612c226141ad565b60200201526000612c34826001614023565b90505b612c42600983614023565b811015612ca3578351612c8290612c5a600184613ae3565b6101008110612c6b57612c6b6141ad565b60200201518a8560198110611859576118596141ad565b8451826101008110612c9657612c966141ad565b6020020152600101612c37565b5050600101612bc8565b50608081018390526000602082018190525b610100811015612dae57612ce0612cda83608001518a612687565b856126bf565b8260a00151826101008110612cf757612cf76141ad565b602002015260a0820151612d2190826101008110612d1757612d176141ad565b602002015161295d565b8260a00151826101008110612d3857612d386141ad565b602002018181525050612d7f82602001516109448460000151846101008110612d6357612d636141ad565b60200201518560a00151856101008110611859576118596141ad565b60208301526080820151612da190600080516020614369833981519152612687565b6080830152600101612cbf565b506000612dc08361093f61010061295d565b9050612dd0826020015182612687565b602083015260a0820151612dec9060005b602002015182612687565b604083015260a0820151612e1890612e076001610100613ae3565b6101008110612de157612de16141ad565b60608301526040820151612e2e908a6002611859565b60c08301819052612e7b90610944612e548b6000805160206143698339815191526126bf565b61093f612e6a8e600160200201518f6002610cc3565b8e5160208901516109639190612687565b60c083018190526060830151612eb091612ea4916109449061093f8e600260200201518c6126bf565b610963858c6003611859565b60c08301819052159998505050505050505050565b612ecd613845565b6040517f000000000000000000000000000000000000000000000000000000000000000090600190815b60018401811015612f535760208102870160208202870181515160408501528151602001516060850152805160808501525050604080830160606040850160075afa8316925060408260808460065afa90921691600101612ef7565b5080518452602081015160208501525080612f81576040516352ec174560e11b815260040160405180910390fd5b505092915050565b612f91613845565b6020820151156125d2576020820151612fb890600080516020614349833981519152613ae3565b60208301525090565b600080805b6008811015612ff357838160088110612fe157612fe16141ad565b60200201519190911790600101612fc6565b501592915050565b6000806000613009866130a6565b915091506130156138da565b82518152602080840151818301528251604080840191909152838201516060840152875160808401528782015160a0840152865160c08401528682015160e08401525161309b9160008051602061438983398151915291613078918591016142a2565b6040516020818303038152906040528051906020012060001c61093a9190614095565b979650505050505050565b6130ae613845565b6130b6613845565b8251602084015160408501516060860151608087015160a088015160c089015160e08a0151608896871b9097179693861b9094179490811b9091179291901b1760008051602061434983398151915284108015613120575060008051602061434983398151915283105b8015613139575060008051602061434983398151915282105b8015613152575060008051602061434983398151915281105b61316f5760405163303df09f60e11b815260040160405180910390fd5b92855260208086019290925283528201529092909150565b60208101518151176000036131af57604051634ddaa5e560e01b815260040160405180910390fd5b50565b6131ba613845565b6131c2613845565b6131cc8386613480565b90506131d881856134d7565b95945050505050565b81516020808401518351848301516040805194850195909552938301919091527f198e9393920d483a7260bfb731fb5d25f1aa493335a9e71297e485b7aef312c260608301527f1800deef121f1e76426a00665e5c4479674322d4f75edadd46debd5cd992f6ed60808301527f090689d0585ff075ec9e99ad690c3395bc4b313370b38ef355acdadcd122975b60a08301527f12c85ea5db8c6deb4aab71808dcb408fe3d1e7690c43d37b4ce6cc0166fa7daa60c083015260e08201526101008101919091527f260e01b251f6f1c7e7ff4e580791dee8ea51d87a358e038b4efe30fac09383c16101208201527f0118c4d5b837bcc2bc89b5b398b5974e9f5944073b32078b7e231fec938883b06101408201527f04fc6369f7110fe3d25156c1bb9a72859cf2a04641f99ba4ee413c80da6a5fe46101608201527f22febda3c0c0632a56475b4214e5615e11e6dd3f96e6cea2854a87d4dacc5e5561018082015260009081906101a001604051602081830303815290604052905060008060086001600160a01b03168360405161337991906142d7565b600060405180830381855afa9150503d80600081146133b4576040519150601f19603f3d011682016040523d82523d6000602084013e6133b9565b606091505b50915091508180156128885750808060200190518101906128889190614306565b60008282158015906133f657506133f2600184613ae3565b8316155b6134135760405163127473a160e11b815260040160405180910390fd5b6000604051602081526020808201526020604082015282606082015284608082015260008051602061438983398151915260a08201526020600060c08360055afa8061346a5763f8d6170960e01b60005260046000fd5b5060005160c09190910160405295945050505050565b613488613845565b613490613845565b604051835181526020840151602082015284604082015260408160608360075afa806134bb57600080fd5b5080518252602080820151908301526060016040529392505050565b6134df613845565b6134e7613845565b6040518451815260208501516020820152835160408201526020840151606082015260408160808360065afa8061351d57600080fd5b5080518252602080820151908301526080016040529392505050565b604051806103e00160405280600081526020016000815260200160008152602001613562613845565b815260200161356f613845565b815260200161357c613845565b8152602001613589613845565b8152602001613596613845565b81526020016135a3613845565b81526020016135b0613845565b81526020016135bd613845565b81526020016135ca613845565b81526020016135d7613845565b81526020016135e4613845565b81526020016135f1613845565b81526020016135fe613845565b815260200161360b613845565b8152602001613618613845565b8152602001613625613845565b8152602001613632613845565b815260200161363f613845565b815260200161364c613845565b8152602001613659613845565b8152602001613666613845565b8152602001613673613845565b8152602001613680613845565b815260200161368d613845565b815260200161369a613845565b81526020016136a7613845565b81526020016136b4613845565b81526020016136c1613845565b905290565b6040518061028001604052806136da6138da565b81526020016136e7613845565b81526020016136f4613845565b8152602001613701613845565b815260200161370e613845565b815260200161371b613845565b8152602001613728613845565b8152602001613735613845565b8152602001613742613845565b815260200161374f613845565b815260200161375c6138f9565b815260200160008152602001613770613926565b815260200160008152602001613784613954565b8152602001613791613973565b815260200161379e6139a1565b81526020016136a76139c0565b6040518061052001604052806029906020820280368337509192915050565b604051806101c001604052806000815260200160008152602001600081526020016000815260200160008152602001600081526020016000815260200161380f6139c0565b815260200161381c6139c0565b815260200160008152602001600081526020016000815260200160008152602001606081525090565b604051806040016040528060008152602001600081525090565b60405180604001604052806136b4613845565b6040518061012001604052806009906020820280368337509192915050565b6040518060e001604052806138a46139de565b8152602001600081526020016000815260200160008152602001600081526020016138cd6139de565b8152602001600081525090565b6040518061010001604052806008906020820280368337509192915050565b60405180606001604052806003905b613910613845565b8152602001906001900390816139085790505090565b6040518061032001604052806019905b61393e613872565b8152602001906001900390816139365790505090565b604051806105400160405280602a906020820280368337509192915050565b6040518061030001604052806018905b61398b613845565b8152602001906001900390816139835790505090565b6040518061032001604052806019906020820280368337509192915050565b60405180608001604052806004906020820280368337509192915050565b604051806120000160405280610100906020820280368337509192915050565b60008060008060408587031215613a1457600080fd5b84356001600160401b03811115613a2a57600080fd5b8501601f81018713613a3b57600080fd5b80356001600160401b03811115613a5157600080fd5b876020828401011115613a6357600080fd5b6020918201955093508501356001600160401b03811115613a8357600080fd5b8501601f81018713613a9457600080fd5b80356001600160401b03811115613aaa57600080fd5b8760208260051b8401011115613abf57600080fd5b949793965060200194505050565b634e487b7160e01b600052601160045260246000fd5b8181038181111561269e5761269e613acd565b8060005b6008811015613b19578151845260209384019390910190600101613afa565b50505050565b80518252602090810151910152565b8060005b6003811015613b1957613b46848351613b1f565b6040939093019260209190910190600101613b32565b8060005b6019811015613b195781518460005b6009811015613b8e578251825260209283019290910190600101613b6f565b505050610120939093019260209190910190600101613b60565b8060005b602a811015613b19578151845260209384019390910190600101613bac565b8060005b6018811015613b1957613be3848351613b1f565b6040939093019260209190910190600101613bcf565b8060005b6019811015613b19578151845260209384019390910190600101613bfd565b8060005b6004811015613b19578151845260209384019390910190600101613c20565b81835260006001600160fb1b03831115613c5857600080fd5b8260051b80836020870137939093016020019392505050565b613c7c818851613af6565b60006020880151613c91610100840182613b1f565b506040880151613ca5610140840182613b1f565b506060880151613cb9610180840182613b1f565b506080880151613ccd6101c0840182613b1f565b5060a0880151613ce1610200840182613b1f565b5060c0880151613cf5610240840182613b1f565b5060e0880151613d09610280840182613b1f565b50610100880151613d1e6102c0840182613b1f565b50610120880151613d33610300840182613b1f565b50610140880151613d48610340840182613b2e565b50610160880151610400830152610180880151613d69610420840182613b5c565b506101a08801516120408301526101c0880151613d8a612060840182613ba8565b506101e0880151613d9f6125a0840182613bcb565b50610200880151613db4612ba0840182613bf9565b50610220880151613dc9612ec0840182613c1c565b50610240880151613dde612f40840182613b1f565b50610260880151613df3612f80840182613b1f565b50613040612fc0830152613e0c61304083018789613c3f565b612fe083019590955250613000810192909252613020909101529392505050565b634e487b7160e01b600052604160045260246000fd5b60405161014081016001600160401b0381118282101715613e6657613e66613e2d565b60405290565b604051601f8201601f191681016001600160401b0381118282101715613e9457613e94613e2d565b604052919050565b600060808284031215613eae57600080fd5b604051608081016001600160401b0381118282101715613ed057613ed0613e2d565b6040908152835182526020808501519083015283810151908201526060928301519281019290925250919050565b600082601f830112613f0f57600080fd5b6000610380613f1d81613e6c565b915083018185821115613f2f57600080fd5b845b82811015613f49578051825260209182019101613f31565b509195945050505050565b600082601f830112613f6557600080fd5b6000610320613f1d81613e6c565b6000610b00828403128015613f8757600080fd5b506000613f92613e43565b613f9c8585613e9c565b8152613fab8560808601613efe565b6020820152613fbe856104008601613f54565b60408201526107208401516060820152613fdc856107408601613f54565b6080820152610a6084015160a0820152610a8084015160c0820152610aa084015160e0820152610ac0840151610100820152610ae090930151610120840152509092915050565b8082018082111561269e5761269e613acd565b808202811582820484141761269e5761269e613acd565b6000808585111561405d57600080fd5b8386111561406a57600080fd5b5050820193919092039150565b8035602083101561269e57600019602084900360031b1b1692915050565b6000826140b257634e487b7160e01b600052601260045260246000fd5b500690565b6001815b60018411156140f2578085048111156140d6576140d6613acd565b60018416156140e457908102905b60019390931c9280026140bb565b935093915050565b6000826141095750600161269e565b816141165750600061269e565b816001811461412c576002811461413657614152565b600191505061269e565b60ff84111561414757614147613acd565b50506001821b61269e565b5060208310610133831016604e8410600b8410161715614175575081810a61269e565b61418260001984846140b7565b806000190482111561419657614196613acd565b029392505050565b60006103fa60ff8416836140fa565b634e487b7160e01b600052603260045260246000fd5b8060005b601c811015613b195781518452602093840193909101906001016141c7565b6109408101818660005b602981101561420f5781518352602092830192909101906001016141f0565b50505084516105208301526020850151610540830152604085015161056083015260608501516105808301526142496105a08301856141c3565b8261092083015295945050505050565b60006020828403121561426b57600080fd5b5051919050565b60006001820161428457614284613acd565b5060010190565b60008161429a5761429a613acd565b506000190190565b60008183825b60088110156142c75781518352602092830192909101906001016142a8565b5050506101008201905092915050565b6000825160005b818110156142f857602081860181015185830152016142de565b506000920191825250919050565b60006020828403121561431857600080fd5b815180151581146103fa57600080fdfe30644e72e131a029b85045b68181585d2833e84879b9709143e1f593effffd3130644e72e131a029b85045b68181585d97816a916871ca8d3c208c16d87cfd47204bd3277422fad364751ad938e2b5e6a54cf8c68712848a692c553d0329f5d630644e72e131a029b85045b68181585d2833e84879b9709143e1f593f000000130644e72e131a029b85045b68181585d2833e84879b9709143e1f593efffec51a264697066735822122049de8777f95df3c4f1753ba33ef59cbe2d6122ab4967dac62ed8c8e50381b4b464736f6c634300081c0033",links:{"src/TicketVerifier.sol":{RelationsLib:[{start:3417,length:20}],ZKTranscriptLib:[{start:686,length:20}]}}},R3={abi:[{type:"function",name:"verify",inputs:[{name:"_proof",type:"bytes",internalType:"bytes"},{name:"_publicInputs",type:"bytes32[]",internalType:"bytes32[]"}],outputs:[{name:"",type:"bool",internalType:"bool"}],stateMutability:"view"}],code:"0x",links:{}},F3={abi:[{type:"function",name:"accumulateRelationEvaluations",inputs:[{name:"purportedEvaluations",type:"uint256[41]",internalType:"Fr[41]"},{name:"rp",type:"tuple",internalType:"struct Honk.RelationParameters",components:[{name:"eta",type:"uint256",internalType:"Fr"},{name:"beta",type:"uint256",internalType:"Fr"},{name:"gamma",type:"uint256",internalType:"Fr"},{name:"publicInputsDelta",type:"uint256",internalType:"Fr"}]},{name:"subrelationChallenges",type:"uint256[28]",internalType:"Fr[28]"},{name:"powPartialEval",type:"uint256",internalType:"Fr"}],outputs:[{name:"accumulator",type:"uint256",internalType:"Fr"}],stateMutability:"pure"},{type:"error",name:"ValueGeFieldOrder",inputs:[]}],code:"0x611fbd610039600b82828239805160001a607314602c57634e487b7160e01b600052600060045260246000fd5b30600052607381538281f3fe73000000000000000000000000000000000000000030146080604052600436106100355760003560e01c806314eeec311461003a575b600080fd5b61004d610048366004611e81565b61005f565b60405190815260200160405180910390f35b6000610069611d5b565b6100748682856100e3565b610080868683866102a3565b61008c868683866104b4565b610097868285610711565b6100a2868285610910565b6100ae86868386610c6f565b6100b9868285611138565b6100c4868285611555565b6100cf868285611927565b6100d98185611c3a565b9695505050505050565b60006100f0846007611c93565b90507f183227397098d014dc2822db40c0ac2e9419f4243cdcb848a1f0fac9f80000006000610158610152610126856003611cc6565b6101426101476101378b6000611c93565b6101428c601d611c93565b611cf1565b6101428b601c611c93565b83611cf1565b90506101de6101d36101ba6101a1610188856101836101788d6002611c93565b6101428e601c611c93565b611d0c565b6101836101968c6003611c93565b6101428d601d611c93565b6101836101af8b6004611c93565b6101428c601e611c93565b6101836101c88a6005611c93565b6101428b601f611c93565b610183886001611c93565b90506101fd816101836101f2866001611cc6565b6101428a6027611c93565b90506102098184611cf1565b90506102158185611cf1565b8552506000905061025661024b61023b61023088601c611c93565b61018389601f611c93565b610246886024611c93565b611cc6565b610183876000611c93565b905061026781610142846002611cc6565b905061027881610142846001611cc6565b90506102848183611cf1565b90506102908184611cf1565b9050808460015b60200201525050505050565b60008060006102db6102d16102b989601c611c93565b6101836102c78b6012611c93565b8a60200151611cf1565b8760400151611d0c565b90506103148161014261030a6102f28b601d611c93565b6101836103008d6013611c93565b8c60200151611cf1565b8960400151611d0c565b90506103398161014261030a61032b8b601e611c93565b6101836103008d6014611c93565b905061035e8161014261030a6103508b601f611c93565b6101836103008d6015611c93565b9250600090506103836102d161037589601c611c93565b6101836102c78b600e611c93565b90506103a88161014261030a61039a8b601d611c93565b6101836103008d600f611c93565b90506103cd8161014261030a6103bf8b601e611c93565b6101836103008d6010611c93565b90506103f28161014261030a6103e48b601f611c93565b6101836103008d6011611c93565b91506000905061041a610414610409896020611c93565b6101838a601a611c93565b84611cf1565b905061044f816102466104496104318b6028611c93565b61018361043f8d601b611c93565b8c60600151611cf1565b85611cf1565b905061045b8185611cf1565b604086015250600061047f61044961047489601b611c93565b6101428a6028611c93565b60608601525060006104a361044961049889601a611c93565b6101428a6020611c93565b608090950194909452505050505050565b60008060006104cb86602001518760200151611cf1565b905061052f6105146105066104ee6104e48b6016611c93565b8a60400151611d0c565b6101836104fc8c6017611c93565b8b60200151611cf1565b6101836104498b6018611c93565b6101836105256104498b6019611c93565b8960200151611cf1565b925050600061054686602001518760200151611cf1565b9050600061057461055b61030a8a601c611c93565b6101836105698b6003611c93565b6101428c6024611c93565b9050600061059f6105868a601d611c93565b6101836105948c6000611c93565b6101428d6025611c93565b905060006105ca6105b18b601e611c93565b6101836105bf8d6001611c93565b6101428e6026611c93565b90506106056105ee6105e485610183868e60200151611cf1565b6101838488611cf1565b6101836103006105ff8e6004611c93565b88611cf1565b945050505050600061061b610414886021611c93565b9050600061062d610414896021611c93565b9050600061066661064d6106428b6023611c93565b6101838c6006611c93565b61024661065b8c6023611c93565b6101428d6006611c93565b9050600061068b61068561067a8789611cf1565b6101428d6021611c93565b83611cc6565b90506106978188611cf1565b905060006106c06106b26106ac8d6006611c93565b87611cf1565b6102466106ac8e6022611c93565b905060006106cf8c6023611c93565b905060006106e06106858384611cf1565b60a08c0185905260c08c0184905290506106fa818b611cf1565b8b6007602002015250505050505050505050505050565b600061071f60006001611cc6565b9050600061072f60006002611cc6565b9050600061073f60006003611cc6565b9050600061075c61075188601d611c93565b61024689601c611c93565b9050600061077961076e89601e611c93565b6102468a601d611c93565b9050600061079661078b8a601f611c93565b6102468b601e611c93565b905060006107b36107a88b6024611c93565b6102468c601f611c93565b9050836107c481610142818b611d0c565b90506107d481610142878a611d0c565b90506107e4816101428789611d0c565b90506107f5816101428d6008611c93565b9050610801818a611cf1565b6101008b0152508261081781610142818b611d0c565b905061082781610142868a611d0c565b9050610837816101428689611d0c565b9050610848816101428d6008611c93565b9050610854818a611cf1565b6101208b0152508161086a81610142818b611d0c565b905061087a81610142858a611d0c565b905061088a816101428589611d0c565b905061089b816101428d6008611c93565b90506108a7818a611cf1565b6101408b015250806108bd81610142818b611d0c565b90506108cd81610142848a611d0c565b90506108dd816101428489611d0c565b90506108ee816101428d6008611c93565b90506108fa818a611cf1565b610160909a019990995250505050505050505050565b6109506040518060e00160405280600081526020016000815260200160008152602001600081526020016000815260200160008152602001600081525090565b61095b84601d611c93565b815261096884601e611c93565b6020820152610978846024611c93565b6040820152610988846027611c93565b6060820152610998846026611c93565b60808201526109a8846025611c93565b60a082015260006109ba856002611c93565b905060006109c9866000611c93565b905060006109df84604001518560000151611cc6565b905060006109f585602001518660200151611cf1565b60608601519091508690600090610a0c9080611cf1565b90506000610a256105ff89602001518a60600151611cf1565b90506000610a45610a3e8a60a001518b60400151611d0c565b8a51611d0c565b9050610a546106ac8288611cf1565b9050610a7b610a75610a6f610a698487611cc6565b88611cc6565b84611d0c565b83611d0c565b9050610aa3610a98610a8d8387611cf1565b6101428f6009611c93565b61014260018a611cc6565b6101808c01525050505060208501516080860151600091610ac391611d0c565b90506000610ae2610ad8886060015188611cf1565b8860200151611cc6565b90506000610b08610af38487611cf1565b6101836104498b60a001518c60000151611cc6565b9050610b30610b25610b1a838c611cf1565b6101428e6009611c93565b610142600189611cc6565b6101a08b01525060009150610b529050610b4b836011611d0c565b8751611cf1565b90506000610b608384611d0c565b9050610b6c8182611d0c565b90506000610b7b836009611cf1565b9050610ba5610b9f610414610b988b60a001518c60000151611d0c565b8b51611d0c565b82611cc6565b60c08901819052600090610bc1906105ff90610a8d908d611cf1565b9050610bd48b600c602002015182611d0c565b6101808c01525050865160009250610bfc9150610b4b90610bf59080611d0c565b8851611d0c565b90506000610c3e610c19836101428a600001518b60a00151611cc6565b602089015161024690610c2c9080611d0c565b6101428b602001518c60800151611d0c565b9050610c5b89600d60200201516101836105ff610a8d858d611cf1565b89600d602002015250505050505050505050565b610ce8604051806101e001604052806000815260200160008152602001600081526020016000815260200160008152602001600081526020016000815260200160008152602001600081526020016000815260200160008152602001600081526020016000815260200160008152602001600081525090565b8351600090610cf79080611cf1565b90506000610d09828760000151611cf1565b9050610d1f610d1988601e611c93565b82611cf1565b808452610d34906101836104498a601d611c93565b808452610d5090610183610d498a601c611c93565b8951611cf1565b808452610d6290610183896001611c93565b80845260208401819052610d7b9061024689601f611c93565b8352610d8b610751886024611c93565b6080840152610da9610d9e886027611c93565b61024689601f611c93565b60608401526080830151610dc290610142816001611cc6565b6101c08401526080830151610e0390610df990610df2906101426001600080516020611f68833981519152611f30565b6001611d0c565b8460600151611cf1565b60a08401819052610e3990610e2b90610142610e208b6002611c93565b6101428c6003611c93565b6101426106ac8a600a611c93565b6101e08601526101c0830151610e5b90610e2b90610142610e208b6002611c93565b6102008601528251610e8090610142610e758a6002611c93565b6101428b6003611c93565b6101208401526000610ea0610e9689601f611c93565b8560200151611cc6565b9050610eb181610142836001611cc6565b60e0850152610ec4610152896026611c93565b60408501819052610ee390610183610edd8b6025611c93565b86611cf1565b60408501819052610f0390610183610efc8b6024611c93565b8a51611cf1565b6040850152610f20610f16896027611c93565b8560400151611cc6565b60408501526000610f3561078b8a6026611c93565b9050610f89610f63610152610df288608001516001600080516020611f688339815191526101429190611f30565b610142610df288604001516001600080516020611f688339815191526101429190611f30565b60c08601526040850151610fab90610fa19080611cf1565b8660400151611cc6565b61010086015260c0850151610fdd90610fc9906101428c6004611c93565b610142610fd78c600a611c93565b89611cf1565b6102208801526101c0850151610ffc90610fc9906101428c6004611c93565b61024088015261010085015161101b90610fc9906101428c6004611c93565b61026088015260e0850151611035906101428b6004611c93565b6101408601526110546110498a6025611c93565b6102468b601d611c93565b61016086015260808501516110939061078b9061108890610df2906101426001600080516020611f68833981519152611f30565b876101600151611cf1565b61018086018190526101208601516101a087018190526110ca91610183906101426110bf8e6005611c93565b6101428f6002611c93565b6101a0860181905285516110eb9190610183906101426110bf8e6000611c93565b6101a086018190526101408601516111039190611d0c565b6101a0860181905261111d90610142610fd78c600a611c93565b6101a0860181905287600e6020020152505050505050505050565b6111786040518060e00160405280600081526020016000815260200160008152602001600081526020016000815260200160008152602001600081525090565b6111ad61119461118986601c611c93565b610142876025611c93565b6101836111a2876024611c93565b61014288601d611c93565b81526111f26111e76111ce6111c387601c611c93565b61014288601f611c93565b6101836111dc88601d611c93565b61014289601e611c93565b610246866026611c93565b6040820181905261120790600160441b611cf1565b6040820181905261121d90610246866027611c93565b6040820181905281516112309190611d0c565b6040820181905261124690610142866005611c93565b6040820152805161125b90600160441b611cf1565b80825261127b90610183611270876024611c93565b610142886025611c93565b808252602082018190526112a29061024661129787601e611c93565b61018388601f611c93565b602082018190526112b890610142866004611c93565b60208201528051606082018190526112d59061018386601f611c93565b606082018190526112f9906102466112ee876026611c93565b610183886027611c93565b6060820181905261130f90610142866000611c93565b816060018181525050600061133961132f83602001518460400151611d0c565b8360600151611d0c565b905061134a81610142876003611c93565b905061136261135a866025611c93565b614000611cf1565b6080830181905261137890610183876024611c93565b6080830181905261138b90614000611cf1565b608083018190526113a19061018387601e611c93565b608083018190526113b490614000611cf1565b608083018190526113ca9061018387601d611c93565b608083018190526113dd90614000611cf1565b608083018190526113f39061018387601c611c93565b608083018190526114099061024687601f611c93565b6080830181905261141f90610142876005611c93565b608083015261143261135a866026611c93565b60a0830181905261144890610183876025611c93565b60a0830181905261145b90614000611cf1565b60a0830181905261147190610183876024611c93565b60a0830181905261148490614000611cf1565b60a0830181905261149a9061018387601f611c93565b60a083018190526114ad90614000611cf1565b60a083018190526114c39061018387601e611c93565b60a083018190526114d990610246876027611c93565b60a083018190526114ef90610142876000611c93565b60a0830181905260808301516000916115089190611d0c565b905061151981610142886004611c93565b90506115258282611d0c565b60c0840181905261153e906101426106ac89600b611c93565b60c084018190528560146020020152505050505050565b6115dc60405180610220016040528060008152602001600081526020016000815260200160008152602001600081526020016000815260200160008152602001600081526020016000815260200160008152602001600081526020016000815260200160008152602001600081526020016000815260200160008152602001600081525090565b6115f56115ea85601c611c93565b610183866002611c93565b815261161061160585601d611c93565b610183866003611c93565b602082015261162e61162385601e611c93565b610183866004611c93565b604082015261164c61164185601f611c93565b610183866005611c93565b6060820152805161167e9061167790611670906116699080611cf1565b8451611cf1565b8351611cf1565b8251611cf1565b608082015260208101516116bc906116b2906116a89061169e9080611cf1565b8460200151611cf1565b8360200151611cf1565b8260200151611cf1565b60a082015260408101516116fa906116f0906116e6906116dc9080611cf1565b8460400151611cf1565b8360400151611cf1565b8260400151611cf1565b60c0820152606081015161172e906117249061171a90610df99080611cf1565b8360600151611cf1565b8260600151611cf1565b60e0820152608081015160a08201516117479190611d0c565b61010082015260c081015160e08201516117619190611d0c565b61012082015260a08101516117859061177a9080611d0c565b826101200151611d0c565b61014082015260e08101516117a99061179e9080611d0c565b826101000151611d0c565b6101608201526101208101516117bf9080611d0c565b6101e082018190526117e0906117d59080611d0c565b826101600151611d0c565b6101e08201526101008101516117f69080611d0c565b6101a082018190526118179061180c9080611d0c565b826101400151611d0c565b6101a0820181905261016082015161182e91611d0c565b6101808201526101408101516101e082015161184a9190611d0c565b6101c082015261185e61015285600c611c93565b61020082018190526102a08401516101808301516118899261018391610142906102468a6024611c93565b83601560200201526118b98360166020020151610183836102000151610142856101a001516102468a6025611c93565b83601660200201526118e98360176020020151610183836102000151610142856101c001516102468a6026611c93565b83601760200201526119198360186020020151610183836102000151610142856101e001516102468a6027611c93565b836018602002015250505050565b61198460405180610160016040528060008152602001600081526020016000815260200160008152602001600081526020016000815260200160008152602001600081526020016000815260200160008152602001600081525090565b600060405180608001604052806119ba7f10dc6e9c006ea38b04b1e03b4bd9490c0d03f98929ca1d7fb56821fd19d3b6e7611d27565b81526020016119e87f0c28145b6a44df3e0149b3d0a30b3bb599df9756d4dd9b84a86b38cfb45a740b611d27565b8152602001611a157e544b8338791518b2c7645a50392798b21f75bb60e3596170067d00141cac15611d27565b8152602001611a437f222c01175718386f2e2e82eb122789e352e105a3b8fa852613bc534433ee428b611d27565b90529050611a60611a5586601c611c93565b610183876002611c93565b6101208301819052611a9f90611a9490611a8990611a7e9080611cf1565b856101200151611cf1565b846101200151611cf1565b836101200151611cf1565b8252611aac85601d611c93565b6020830152611abc85601e611c93565b6040830152611acc85601f611c93565b606083015281516020830151611af49161132f91611aea9190611d0c565b8460400151611d0c565b6080830152611b0761041486600d611c93565b6101408301528151611b2f90611b25908360005b6020020151611cf1565b8360800151611d0c565b60a0830152611b5b84601960200201516101838461014001516101428660a001516102468b6024611c93565b6103208501526020820151611b7690611b2590836001611b1b565b60c0830152611ba284601a60200201516101838461014001516101428660c001516102468b6025611c93565b6103408501526040820151611bbd90611b2590836002611b1b565b60e0830152611be984601b60200201516101838461014001516101428660e001516102468b6026611c93565b6103608501526060820151611c0490611b2590836003611b1b565b610100830152611c3284601c60200201516101838461014001516101428661010001516102468b6027611c93565b84601c610297565b815160015b601d811015611c8c57611c82826101838684601d8110611c6157611c61611f1a565b602002015186611c72600187611f30565b601c8110611b1b57611b1b611f1a565b9150600101611c3f565b5092915050565b600082826028811115611ca857611ca8611f51565b60298110611cb857611cb8611f1a565b602002015190505b92915050565b6000600080516020611f6883398151915282600080516020611f688339815191520384089392505050565b6000600080516020611f688339815191528284099392505050565b6000600080516020611f688339815191528284089392505050565b6000600080516020611f688339815191528210611d57576040516320a3358960e01b815260040160405180910390fd5b5090565b604051806103a00160405280601d906020820280368337509192915050565b634e487b7160e01b600052604160045260246000fd5b604051608081016001600160401b0381118282101715611db257611db2611d7a565b60405290565b604051601f8201601f191681016001600160401b0381118282101715611de057611de0611d7a565b604052919050565b6000610520611df681611db8565b915082018184821115611e0857600080fd5b835b82811015611e22578035825260209182019101611e0a565b50505092915050565b600082601f830112611e3c57600080fd5b6000610380611e4a81611db8565b915083018185821115611e5c57600080fd5b845b82811015611e76578035825260209182019101611e5e565b509195945050505050565b600080600080848603610940811215611e9957600080fd5b86601f870112611ea857600080fd5b611eb28787611de8565b9450608061051f1982011215611ec757600080fd5b50611ed0611d90565b61052086013581526105408601356020820152610560860135604082015261058086013560608201529250611f09866105a08701611e2b565b939692955092936109200135925050565b634e487b7160e01b600052603260045260246000fd5b81810381811115611cc057634e487b7160e01b600052601160045260246000fd5b634e487b7160e01b600052602160045260246000fdfe30644e72e131a029b85045b68181585d2833e84879b9709143e1f593f0000001a2646970667358221220c7455fd0d63bb1ddb529f4b11897dcbce1dedca999a58284fb510892c38aec7364736f6c634300081c0033",links:{}},T3={abi:[{type:"function",name:"generateTranscript",inputs:[{name:"proof",type:"tuple",internalType:"struct Honk.ZKProof",components:[{name:"pairingPointObject",type:"uint256[8]",internalType:"Fr[8]"},{name:"geminiMaskingPoly",type:"tuple",internalType:"struct Honk.G1Point",components:[{name:"x",type:"uint256",internalType:"uint256"},{name:"y",type:"uint256",internalType:"uint256"}]},{name:"w1",type:"tuple",internalType:"struct Honk.G1Point",components:[{name:"x",type:"uint256",internalType:"uint256"},{name:"y",type:"uint256",internalType:"uint256"}]},{name:"w2",type:"tuple",internalType:"struct Honk.G1Point",components:[{name:"x",type:"uint256",internalType:"uint256"},{name:"y",type:"uint256",internalType:"uint256"}]},{name:"w3",type:"tuple",internalType:"struct Honk.G1Point",components:[{name:"x",type:"uint256",internalType:"uint256"},{name:"y",type:"uint256",internalType:"uint256"}]},{name:"w4",type:"tuple",internalType:"struct Honk.G1Point",components:[{name:"x",type:"uint256",internalType:"uint256"},{name:"y",type:"uint256",internalType:"uint256"}]},{name:"lookupReadCounts",type:"tuple",internalType:"struct Honk.G1Point",components:[{name:"x",type:"uint256",internalType:"uint256"},{name:"y",type:"uint256",internalType:"uint256"}]},{name:"lookupReadTags",type:"tuple",internalType:"struct Honk.G1Point",components:[{name:"x",type:"uint256",internalType:"uint256"},{name:"y",type:"uint256",internalType:"uint256"}]},{name:"lookupInverses",type:"tuple",internalType:"struct Honk.G1Point",components:[{name:"x",type:"uint256",internalType:"uint256"},{name:"y",type:"uint256",internalType:"uint256"}]},{name:"zPerm",type:"tuple",internalType:"struct Honk.G1Point",components:[{name:"x",type:"uint256",internalType:"uint256"},{name:"y",type:"uint256",internalType:"uint256"}]},{name:"libraCommitments",type:"tuple[3]",internalType:"struct Honk.G1Point[3]",components:[{name:"x",type:"uint256",internalType:"uint256"},{name:"y",type:"uint256",internalType:"uint256"}]},{name:"libraSum",type:"uint256",internalType:"Fr"},{name:"sumcheckUnivariates",type:"uint256[9][25]",internalType:"Fr[9][25]"},{name:"libraEvaluation",type:"uint256",internalType:"Fr"},{name:"sumcheckEvaluations",type:"uint256[42]",internalType:"Fr[42]"},{name:"geminiFoldComms",type:"tuple[24]",internalType:"struct Honk.G1Point[24]",components:[{name:"x",type:"uint256",internalType:"uint256"},{name:"y",type:"uint256",internalType:"uint256"}]},{name:"geminiAEvaluations",type:"uint256[25]",internalType:"Fr[25]"},{name:"libraPolyEvals",type:"uint256[4]",internalType:"Fr[4]"},{name:"shplonkQ",type:"tuple",internalType:"struct Honk.G1Point",components:[{name:"x",type:"uint256",internalType:"uint256"},{name:"y",type:"uint256",internalType:"uint256"}]},{name:"kzgQuotient",type:"tuple",internalType:"struct Honk.G1Point",components:[{name:"x",type:"uint256",internalType:"uint256"},{name:"y",type:"uint256",internalType:"uint256"}]}]},{name:"publicInputs",type:"bytes32[]",internalType:"bytes32[]"},{name:"vkHash",type:"uint256",internalType:"uint256"},{name:"publicInputsSize",type:"uint256",internalType:"uint256"},{name:"logN",type:"uint256",internalType:"uint256"}],outputs:[{name:"t",type:"tuple",internalType:"struct ZKTranscript",components:[{name:"relationParameters",type:"tuple",internalType:"struct Honk.RelationParameters",components:[{name:"eta",type:"uint256",internalType:"Fr"},{name:"beta",type:"uint256",internalType:"Fr"},{name:"gamma",type:"uint256",internalType:"Fr"},{name:"publicInputsDelta",type:"uint256",internalType:"Fr"}]},{name:"alphas",type:"uint256[28]",internalType:"Fr[28]"},{name:"gateChallenges",type:"uint256[25]",internalType:"Fr[25]"},{name:"libraChallenge",type:"uint256",internalType:"Fr"},{name:"sumCheckUChallenges",type:"uint256[25]",internalType:"Fr[25]"},{name:"rho",type:"uint256",internalType:"Fr"},{name:"geminiR",type:"uint256",internalType:"Fr"},{name:"shplonkNu",type:"uint256",internalType:"Fr"},{name:"shplonkZ",type:"uint256",internalType:"Fr"},{name:"publicInputsDelta",type:"uint256",internalType:"Fr"}]}],stateMutability:"pure"},{type:"error",name:"ValueGeFieldOrder",inputs:[]}],code:"0x61184e610039600b82828239805160001a607314602c57634e487b7160e01b600052600060045260246000fd5b30600052607381538281f3fe73000000000000000000000000000000000000000030146080604052600436106100355760003560e01c8063995bf4571461003a575b600080fd5b61004d610048366004611304565b610063565b60405161005a9190611542565b60405180910390f35b61006b610e44565b600061007b88888888888661012b565b908352905061008a8189610170565b6020840191909152905061009e818461027f565b604084019190915290506100b28189610338565b606084019190915290506100c78882856103aa565b608084019190915290506100db888261048a565b60a084019190915290506100f0888285610620565b60c084019190915290506101058882856107a5565b60e084019190915290506101198882610939565b50610100830152509695505050505050565b610133610eaf565b60006101428888888888610987565b90835292506101518389610d28565b6040850191909152602084019190915291989197509095505050505050565b610178610ed7565b6000610182610ef6565b848152610100840180515160208084019190915290518101516040808401919091526101208601805151606085015251820151608084015251610203916000805160206117f9833981519152916101db91859101611605565b6040516020818303038152906040528051906020012060001c6101fe9190611639565b610dc2565b9150600061021083610df6565b50808552905060015b6102256001601d611671565b811015610275576102568561023b600184611671565b601c811061024b5761024b6115ef565b602002015183610e27565b8582601c8110610268576102686115ef565b6020020152600101610219565b5050509250929050565b610287610f14565b60006102ae6000805160206117f9833981519152856040516020016101db91815260200190565b93506102b984610df6565b50825260015b8381101561033057610311836102d6600184611671565b601981106102e6576102e66115ef565b6020020151846102f7600185611671565b60198110610307576103076115ef565b6020020151610e27565b838260198110610323576103236115ef565b60200201526001016102bf565b509093915050565b600080610343610f33565b848152610140840180515151602080840191909152905151810151604080840191909152610160860151606084015251610393916000805160206117f9833981519152916101db91859101611684565b915061039e82610df6565b50959194509092505050565b6103b2610f14565b6000805b83811015610480576103c6610f51565b85815260005b60098110156104305787610180015183601981106103ec576103ec6115ef565b60200201518160098110610402576104026115ef565b6020020151826104138360016116b8565b600a8110610423576104236115ef565b60200201526001016103cc565b506104546000805160206117f9833981519152826040516020016101db91906116cb565b955061045f86610df6565b50848360198110610472576104726115ef565b6020020152506001016103b6565b5090949293505050565b600080610495610f70565b83815260015b6104a7600160296116b8565b81116104fc576101c08601516104be600183611671565b602a81106104ce576104ce6115ef565b60200201518282603081106104e5576104e56115ef565b6020020152806104f481611700565b91505061049b565b856101a00151828260308110610514576105146115ef565b60200201526105246001826116b8565b6101408701516020015151909150828260308110610544576105446115ef565b602002015261014086015160016020020151602001518282600161056891906116b8565b60308110610578576105786115ef565b60200201526105886002826116b8565b61014087015160400151519091508282603081106105a8576105a86115ef565b60200201526101408601516002602002015160200151828260016105cc91906116b8565b603081106105dc576105dc6115ef565b6020020181815250506106086000805160206117f9833981519152836040516020016101db9190611719565b925061061383610df6565b5096929550919350505050565b6000808061062f600185611671565b61063a90600261174e565b6106459060016116b8565b6001600160401b0381111561065c5761065c610fcb565b604051908082528060200260200182016040528015610685578160200160208202803683370190505b509050848160008151811061069c5761069c6115ef565b60200260200101818152505060005b6106b6600186611671565b81101561076957866101e0015181601881106106d4576106d46115ef565b602002015151826106e683600261174e565b6106f19060016116b8565b81518110610701576107016115ef565b602002602001018181525050866101e001518160188110610724576107246115ef565b6020020151602001518282600261073b919061174e565b6107469060026116b8565b81518110610756576107566115ef565b60209081029190910101526001016106ab565b5061078d6000805160206117f9833981519152826040516020016101db9190611765565b915061079882610df6565b5096919550909350505050565b600080806107b48460016116b8565b6107bf9060046116b8565b6001600160401b038111156107d6576107d6610fcb565b6040519080825280602002602001820160405280156107ff578160200160208202803683370190505b5090508481600081518110610816576108166115ef565b602090810291909101015260015b8481116108805761020087015161083c600183611671565b6019811061084c5761084c6115ef565b6020020151828281518110610863576108636115ef565b60209081029190910101528061087881611700565b915050610824565b5060008061088f8660016116b8565b90505b61089d8660046116b8565b81116108fc5787610220015182600481106108ba576108ba6115ef565b60200201518382815181106108d1576108d16115ef565b6020908102919091010152816108e681611700565b92505080806108f490611700565b915050610892565b506109206000805160206117f9833981519152836040516020016101db9190611765565b925061092b83610df6565b509792965091945050505050565b600080610944610f8f565b8381526102408501805151602080840191909152905181015160408084019190915251610393916000805160206117f9833981519152916101db91859101611790565b600080806109968460016116b8565b6109a19060086116b8565b6001600160401b038111156109b8576109b8610fcb565b6040519080825280602002602001820160405280156109e1578160200160208202803683370190505b5090508460001b816000815181106109fb576109fb6115ef565b60200260200101818152505060005b610a15600886611671565b811015610aaf576000805160206117f9833981519152888883818110610a3d57610a3d6115ef565b9050602002013560001c10610a65576040516320a3358960e01b815260040160405180910390fd5b878782818110610a7757610a776115ef565b9050602002013582826001610a8c91906116b8565b81518110610a9c57610a9c6115ef565b6020908102919091010152600101610a0a565b5060005b6008811015610b21578851610adb908260088110610ad357610ad36115ef565b602002015190565b82826008610aea8960016116b8565b610af49190611671565b610afe91906116b8565b81518110610b0e57610b0e6115ef565b6020908102919091010152600101610ab3565b5060208801515181610b348660016116b8565b81518110610b4457610b446115ef565b60209081029190910181019190915288810151015181610b658660016116b8565b610b709060016116b8565b81518110610b8057610b806115ef565b602090810291909101015260408801515181610b9d8660016116b8565b610ba89060026116b8565b81518110610bb857610bb86115ef565b6020908102919091018101919091526040890151015181610bda8660016116b8565b610be59060036116b8565b81518110610bf557610bf56115ef565b602090810291909101015260608801515181610c128660016116b8565b610c1d9060046116b8565b81518110610c2d57610c2d6115ef565b6020908102919091018101919091526060890151015181610c4f8660016116b8565b610c5a9060056116b8565b81518110610c6a57610c6a6115ef565b602090810291909101015260808801515181610c878660016116b8565b610c929060066116b8565b81518110610ca257610ca26115ef565b6020908102919091018101919091526080890151015181610cc48660016116b8565b610ccf9060076116b8565b81518110610cdf57610cdf6115ef565b602002602001018181525050610d0e6000805160206117f9833981519152826040516020016101db9190611765565b9150610d1982610df6565b50989197509095505050505050565b6000806000610d35610fad565b85815260c0858101805151602080850191909152905181015160408085019190915260e08801805151606086015251820151608085015260a08089018051519186019190915251820151928401929092529051610da8916000805160206117f9833981519152916101db918591016117c4565b9150610db382610df6565b90979096509194509092505050565b60006000805160206117f98339815191528210610df2576040516320a3358960e01b815260040160405180910390fd5b5090565b6000808260016001607f1b038116607f82901c610e1282610dc2565b9450610e1d81610dc2565b9350505050915091565b60006000805160206117f983398151915282840990505b92915050565b604051806101400160405280610e58610eaf565b8152602001610e65610ed7565b8152602001610e72610f14565b815260200160008152602001610e86610f14565b815260200160008152602001600081526020016000815260200160008152602001600081525090565b6040518060800160405280600081526020016000815260200160008152602001600081525090565b604051806103800160405280601c906020820280368337509192915050565b6040518060a001604052806005906020820280368337509192915050565b6040518061032001604052806019906020820280368337509192915050565b60405180608001604052806004906020820280368337509192915050565b604051806101400160405280600a906020820280368337509192915050565b6040518061060001604052806030906020820280368337509192915050565b60405180606001604052806003906020820280368337509192915050565b6040518060e001604052806007906020820280368337509192915050565b634e487b7160e01b600052604160045260246000fd5b60405161028081016001600160401b038111828210171561100457611004610fcb565b60405290565b604051601f8201601f191681016001600160401b038111828210171561103257611032610fcb565b604052919050565b600082601f83011261104b57600080fd5b60006101006110598161100a565b91508301818582111561106b57600080fd5b845b8281101561108557803582526020918201910161106d565b509195945050505050565b6000604082840312156110a257600080fd5b604080519081016001600160401b03811182821017156110c4576110c4610fcb565b604052823581526020928301359281019290925250919050565b600082601f8301126110ef57600080fd5b60006110fb606061100a565b90508060c084018581111561110f57600080fd5b845b81811015611085576111238782611090565b8352602090920191604001611111565b600082601f83011261114457600080fd5b6103206111508161100a565b905080611c2084018581111561116557600080fd5b845b818110156111cc5786601f82011261117e57600080fd5b600061012061118c8161100a565b91508201818982111561119e57600080fd5b835b828110156111b85780358252602091820191016111a0565b505050845260209093019261012001611167565b509095945050505050565b600082601f8301126111e857600080fd5b60006105406110598161100a565b600082601f83011261120757600080fd5b60006103006112158161100a565b9150508061060084018581111561122b57600080fd5b845b818110156110855761123f8782611090565b835260209092019160400161122d565b600082601f83011261126057600080fd5b60006103206110598161100a565b600082601f83011261127f57600080fd5b600061128b608061100a565b905080608084018581111561129f57600080fd5b845b818110156110855780358352602092830192016112a1565b60008083601f8401126112cb57600080fd5b5081356001600160401b038111156112e257600080fd5b6020830191508360208260051b85010111156112fd57600080fd5b9250929050565b60008060008060008086880361304081121561131f57600080fd5b612fc081121561132e57600080fd5b50611337610fe1565b611341898961103a565b8152611351896101008a01611090565b6020820152611364896101408a01611090565b6040820152611377896101808a01611090565b606082015261138a896101c08a01611090565b608082015261139d896102008a01611090565b60a08201526113b0896102408a01611090565b60c08201526113c3896102808a01611090565b60e08201526113d6896102c08a01611090565b6101008201526113ea896103008a01611090565b6101208201526113fe896103408a016110de565b61014082015261040088013561016082015261141e896104208a01611133565b6101808201526120408801356101a082015261143e896120608a016111d7565b6101c0820152611452896125a08a016111f6565b6101e082015261146689612ba08a0161124f565b61020082015261147a89612ec08a0161126e565b61022082015261148e89612f408a01611090565b6102408201526114a289612f808a01611090565b6102608201529550612fc08701356001600160401b038111156114c457600080fd5b6114d089828a016112b9565b979a9099509697612fe08101359761300082013597506130209091013595509350505050565b8060005b601c8110156115195781518452602093840193909101906001016114fa565b50505050565b8060005b6019811015611519578151845260209384019390910190600101611523565b815180518252602080820151908301526040808201519083015260609081015190820152610b008101602083015161157d60808401826114f6565b50604083015161159161040084018261151f565b50606083015161072083015260808301516115b061074084018261151f565b5060a0830151610a6083015260c0830151610a8083015260e0830151610aa0830152610100830151610ac083015261012090920151610ae09091015290565b634e487b7160e01b600052603260045260246000fd5b60008183825b600581101561162a57815183526020928301929091019060010161160b565b50505060a08201905092915050565b60008261165657634e487b7160e01b600052601260045260246000fd5b500690565b634e487b7160e01b600052601160045260246000fd5b81810381811115610e3e57610e3e61165b565b60008183825b60048110156116a957815183526020928301929091019060010161168a565b50505060808201905092915050565b80820180821115610e3e57610e3e61165b565b60008183825b600a8110156116f05781518352602092830192909101906001016116d1565b5050506101408201905092915050565b6000600182016117125761171261165b565b5060010190565b60008183825b603081101561173e57815183526020928301929091019060010161171f565b5050506106008201905092915050565b8082028115828204841417610e3e57610e3e61165b565b8151600090829060208501835b82811015611085578151845260209384019390910190600101611772565b60008183825b60038110156117b5578151835260209283019290910190600101611796565b50505060608201905092915050565b60008183825b60078110156117e95781518352602092830192909101906001016117ca565b50505060e0820190509291505056fe30644e72e131a029b85045b68181585d2833e84879b9709143e1f593f0000001a264697066735822122058c68913dc37b74427f033be68c50fd8be8d1bc08db9acf439e28a9177a1b1cf64736f6c634300081c0033",links:{}},I3={abi:[{type:"constructor",inputs:[{name:"v",type:"address",internalType:"contract ITicketVerifier"},{name:"t",type:"address",internalType:"contract ITicketToken"},{name:"supply_",type:"uint256",internalType:"uint256"},{name:"price_",type:"uint256",internalType:"uint256"},{name:"depositEnd_",type:"uint256",internalType:"uint256"},{name:"joinWindow_",type:"uint256",internalType:"uint256"}],stateMutability:"nonpayable"},{type:"function",name:"FIELD",inputs:[],outputs:[{name:"",type:"uint256",internalType:"uint256"}],stateMutability:"view"},{type:"function",name:"MAX_TICKETS",inputs:[],outputs:[{name:"",type:"uint256",internalType:"uint256"}],stateMutability:"view"},{type:"function",name:"MIN_WINDOW",inputs:[],outputs:[{name:"",type:"uint256",internalType:"uint256"}],stateMutability:"view"},{type:"function",name:"ROOT_WINDOW",inputs:[],outputs:[{name:"",type:"uint256",internalType:"uint256"}],stateMutability:"view"},{type:"function",name:"claim",inputs:[{name:"recipient",type:"address",internalType:"address"}],outputs:[],stateMutability:"nonpayable"},{type:"function",name:"creator",inputs:[],outputs:[{name:"",type:"address",internalType:"address"}],stateMutability:"view"},{type:"function",name:"deposit",inputs:[{name:"leaf",type:"bytes32",internalType:"bytes32"}],outputs:[],stateMutability:"payable"},{type:"function",name:"depositEnd",inputs:[],outputs:[{name:"",type:"uint256",internalType:"uint256"}],stateMutability:"view"},{type:"function",name:"depositor",inputs:[{name:"",type:"uint256",internalType:"uint256"}],outputs:[{name:"",type:"address",internalType:"address"}],stateMutability:"view"},{type:"function",name:"fund",inputs:[],outputs:[],stateMutability:"nonpayable"},{type:"function",name:"funded",inputs:[],outputs:[{name:"",type:"bool",internalType:"bool"}],stateMutability:"view"},{type:"function",name:"join",inputs:[{name:"proof",type:"bytes",internalType:"bytes"},{name:"nullifierHash",type:"bytes32",internalType:"bytes32"},{name:"recipient",type:"address",internalType:"address"}],outputs:[],stateMutability:"nonpayable"},{type:"function",name:"joinCount",inputs:[],outputs:[{name:"",type:"uint256",internalType:"uint256"}],stateMutability:"view"},{type:"function",name:"joinEnd",inputs:[],outputs:[{name:"",type:"uint256",internalType:"uint256"}],stateMutability:"view"},{type:"function",name:"joinWindow",inputs:[],outputs:[{name:"",type:"uint256",internalType:"uint256"}],stateMutability:"view"},{type:"function",name:"joined",inputs:[{name:"",type:"address",internalType:"address"}],outputs:[{name:"",type:"uint256",internalType:"uint256"}],stateMutability:"view"},{type:"function",name:"launchId",inputs:[],outputs:[{name:"",type:"bytes32",internalType:"bytes32"}],stateMutability:"view"},{type:"function",name:"leafAt",inputs:[{name:"",type:"uint256",internalType:"uint256"}],outputs:[{name:"",type:"bytes32",internalType:"bytes32"}],stateMutability:"view"},{type:"function",name:"leafUsed",inputs:[{name:"",type:"bytes32",internalType:"bytes32"}],outputs:[{name:"",type:"bool",internalType:"bool"}],stateMutability:"view"},{type:"function",name:"nullifierUsed",inputs:[{name:"",type:"bytes32",internalType:"bytes32"}],outputs:[{name:"",type:"bool",internalType:"bool"}],stateMutability:"view"},{type:"function",name:"postRoot",inputs:[{name:"r",type:"bytes32",internalType:"bytes32"}],outputs:[],stateMutability:"nonpayable"},{type:"function",name:"price",inputs:[],outputs:[{name:"",type:"uint256",internalType:"uint256"}],stateMutability:"view"},{type:"function",name:"recoverTokens",inputs:[],outputs:[],stateMutability:"nonpayable"},{type:"function",name:"refund",inputs:[{name:"index",type:"uint256",internalType:"uint256"}],outputs:[],stateMutability:"nonpayable"},{type:"function",name:"root",inputs:[],outputs:[{name:"",type:"bytes32",internalType:"bytes32"}],stateMutability:"view"},{type:"function",name:"supply",inputs:[],outputs:[{name:"",type:"uint256",internalType:"uint256"}],stateMutability:"view"},{type:"function",name:"ticketCount",inputs:[],outputs:[{name:"",type:"uint256",internalType:"uint256"}],stateMutability:"view"},{type:"function",name:"token",inputs:[],outputs:[{name:"",type:"address",internalType:"contract ITicketToken"}],stateMutability:"view"},{type:"function",name:"verifier",inputs:[],outputs:[{name:"",type:"address",internalType:"contract ITicketVerifier"}],stateMutability:"view"},{type:"function",name:"withdraw",inputs:[],outputs:[],stateMutability:"nonpayable"},{type:"event",name:"Deposited",inputs:[{name:"index",type:"uint256",indexed:!0,internalType:"uint256"},{name:"leaf",type:"bytes32",indexed:!1,internalType:"bytes32"}],anonymous:!1},{type:"event",name:"Joined",inputs:[{name:"recipient",type:"address",indexed:!0,internalType:"address"},{name:"nullifierHash",type:"bytes32",indexed:!1,internalType:"bytes32"}],anonymous:!1},{type:"event",name:"RootPosted",inputs:[{name:"root",type:"bytes32",indexed:!1,internalType:"bytes32"},{name:"joinEnd",type:"uint256",indexed:!1,internalType:"uint256"}],anonymous:!1},{type:"error",name:"BadParams",inputs:[]},{type:"error",name:"BadProof",inputs:[]},{type:"error",name:"Full",inputs:[]},{type:"error",name:"LeafUsed",inputs:[]},{type:"error",name:"NotCreator",inputs:[]},{type:"error",name:"Nothing",inputs:[]},{type:"error",name:"NullifierUsed",inputs:[]},{type:"error",name:"TransferFailed",inputs:[]},{type:"error",name:"WrongPayment",inputs:[]},{type:"error",name:"WrongPhase",inputs:[]}],code:"0x61018060405234801561001157600080fd5b506040516116aa3803806116aa833981016040819052610030916100f5565b83158061003b575082155b80610050575061004d610e1042610153565b82105b8061005c5750610e1081105b1561007a5760405163019af63760e01b815260040160405180910390fd5b6001600160a01b039586166080529390941660a0523360c05260e091909152610100526101209190915261014052604080514660208083019190915230828401528251808303840181526060909201909252805191012060081c6101605261017a565b6001600160a01b03811681146100f257600080fd5b50565b60008060008060008060c0878903121561010e57600080fd5b8651610119816100dd565b602088015190965061012a816100dd565b6040880151606089015160808a015160a0909a0151989b929a5090989097909650945092505050565b8082018082111561017457634e487b7160e01b600052601160045260246000fd5b92915050565b60805160a05160c05160e051610100516101205161014051610160516114316102796000396000818161030201526109320152600081816103c10152610c9b0152600081816103f50152818161075301528181610bc101528181610bf101528181610d110152611020015260008181610429015281816107f00152610d540152600081816101e90152818161069001528181610f08015261110c01526000818161019d01528181610ade01528181610b4f01528181610b8101528181610e7e01528181610fcb01526110ea0152600081816105700152818161065f01528181610f3601526110bd0152600081816102ac01526109b201526114316000f3fe60806040526004361061015d5760003560e01c8063014f7f221461016257806302d05d3f1461018b578063047fc9aa146101d757806317b0cba51461020b5780631e83409a14610238578063278ecde11461025a5780632875aba01461027a5780632b7ac3f31461029a5780633237a0c6146102ce57806335f6efa9146102f05780633ccfd60b1461032457806352b65c4b146103395780637ecf686d1461034f5780639301ee641461038f57806396de63e9146103af57806399b6f607146103e3578063a035b1fe14610417578063b214faa51461044b578063b60d42881461045e578063b77f39fe14610473578063cfbd900f14610488578063d33861491461049e578063df0c0434146104b5578063ebf0c717146104cb578063f3a504f2146104e1578063f639c501146104fb578063f887d01914610531578063fc0c546a1461055e578063fca846dc14610592578063fffc0f5c146105a8575b600080fd5b34801561016e57600080fd5b5061017860045481565b6040519081526020015b60405180910390f35b34801561019757600080fd5b506101bf7f000000000000000000000000000000000000000000000000000000000000000081565b6040516001600160a01b039091168152602001610182565b3480156101e357600080fd5b506101787f000000000000000000000000000000000000000000000000000000000000000081565b34801561021757600080fd5b506101786102263660046111ad565b60066020526000908152604090205481565b34801561024457600080fd5b506102586102533660046111e2565b6105d8565b005b34801561026657600080fd5b506102586102753660046111ad565b61073f565b34801561028657600080fd5b50610258610295366004611204565b610814565b3480156102a657600080fd5b506101bf7f000000000000000000000000000000000000000000000000000000000000000081565b3480156102da57600080fd5b506101786000805160206113dc83398151915281565b3480156102fc57600080fd5b506101787f000000000000000000000000000000000000000000000000000000000000000081565b34801561033057600080fd5b50610258610ad3565b34801561034557600080fd5b50610178610e1081565b34801561035b57600080fd5b5061037f61036a3660046111ad565b60086020526000908152604090205460ff1681565b6040519015158152602001610182565b34801561039b57600080fd5b506102586103aa3660046111ad565b610b76565b3480156103bb57600080fd5b506101787f000000000000000000000000000000000000000000000000000000000000000081565b3480156103ef57600080fd5b506101787f000000000000000000000000000000000000000000000000000000000000000081565b34801561042357600080fd5b506101787f000000000000000000000000000000000000000000000000000000000000000081565b6102586104593660046111ad565b610d02565b34801561046a57600080fd5b50610258610e73565b34801561047f57600080fd5b50610258610fc0565b34801561049457600080fd5b5061017860035481565b3480156104aa57600080fd5b506101786201518081565b3480156104c157600080fd5b5061017860025481565b3480156104d757600080fd5b5061017860015481565b3480156104ed57600080fd5b5060005461037f9060ff1681565b34801561050757600080fd5b506101bf6105163660046111ad565b6005602052600090815260409020546001600160a01b031681565b34801561053d57600080fd5b5061017861054c3660046111e2565b60096020526000908152604090205481565b34801561056a57600080fd5b506101bf7f000000000000000000000000000000000000000000000000000000000000000081565b34801561059e57600080fd5b5061017861010081565b3480156105b457600080fd5b5061037f6105c33660046111ad565b60076020526000908152604090205460ff1681565b60015415806105e8575060025442105b15610606576040516338961af360e21b815260040160405180910390fd5b6001600160a01b038116600090815260096020526040812054908190036106405760405163f9820cc160e01b815260040160405180910390fd5b6001600160a01b038083166000908152600960205260408120556004547f00000000000000000000000000000000000000000000000000000000000000009091169063a9059cbb9084906106b4857f00000000000000000000000000000000000000000000000000000000000000006112a4565b6106be91906112c1565b6040518363ffffffff1660e01b81526004016106db9291906112e3565b6020604051808303816000875af11580156106fa573d6000803e3d6000fd5b505050506040513d601f19601f8201168201806040525081019061071e91906112fc565b61073b576040516312171d8360e31b815260040160405180910390fd5b5050565b60015415158061077a5750610777620151807f000000000000000000000000000000000000000000000000000000000000000061131e565b42105b15610798576040516338961af360e21b815260040160405180910390fd5b6000818152600560205260409020546001600160a01b0316806107ce5760405163f9820cc160e01b815260040160405180910390fd5b600082815260056020526040902080546001600160a01b031916905561073b817f0000000000000000000000000000000000000000000000000000000000000000611134565b600154158061082557506002544210155b15610843576040516338961af360e21b815260040160405180910390fd5b6000805160206113dc8339815191528210158061086757506001600160a01b038116155b156108855760405163019af63760e01b815260040160405180910390fd5b60008281526008602052604090205460ff16156108b557604051639281498560e01b815260040160405180910390fd5b6000828152600860209081526040808320805460ff191660011790558051600480825260a082019092529182016080803683370190505090506001548160008151811061090457610904611331565b602002602001018181525050828160018151811061092457610924611331565b6020026020010181815250507f00000000000000000000000000000000000000000000000000000000000000008160028151811061096457610964611331565b602002602001018181525050816001600160a01b031660001b8160038151811061099057610990611331565b6020908102919091010152604051633a94343960e21b81526001600160a01b037f0000000000000000000000000000000000000000000000000000000000000000169063ea50d0e4906109eb90889088908690600401611347565b6020604051808303816000875af1158015610a0a573d6000803e3d6000fd5b505050506040513d601f19601f82011682018060405250810190610a2e91906112fc565b610a4b57604051637ca55c7760e01b815260040160405180910390fd5b6001600160a01b0382166000908152600960205260408120805491610a6f836113c2565b909155505060048054906000610a84836113c2565b9190505550816001600160a01b03167fd763cfb513d09f74eac909a9eb399315527b6d99c5b61798cbd02ccbeac0ab4084604051610ac491815260200190565b60405180910390a25050505050565b336001600160a01b037f00000000000000000000000000000000000000000000000000000000000000001614610b1c576040516393687c0b60e01b815260040160405180910390fd5b6001541580610b2c575060025442105b15610b4a576040516338961af360e21b815260040160405180910390fd5b610b747f000000000000000000000000000000000000000000000000000000000000000047611134565b565b336001600160a01b037f00000000000000000000000000000000000000000000000000000000000000001614610bbf576040516393687c0b60e01b815260040160405180910390fd5b7f0000000000000000000000000000000000000000000000000000000000000000421080610c195750610c15620151807f000000000000000000000000000000000000000000000000000000000000000061131e565b4210155b15610c37576040516338961af360e21b815260040160405180910390fd5b600154151580610c45575080155b15610c63576040516338961af360e21b815260040160405180910390fd5b6000805160206113dc8339815191528110610c915760405163019af63760e01b815260040160405180910390fd5b6001819055610cc07f00000000000000000000000000000000000000000000000000000000000000004261131e565b60028190556040805183815260208101929092527f2b2fb67297efdf9b85b5fa8a5413756c3040cf7c248a4776c01000c8d68b5544910160405180910390a150565b60005460ff161580610d3457507f00000000000000000000000000000000000000000000000000000000000000004210155b15610d52576040516338961af360e21b815260040160405180910390fd5b7f00000000000000000000000000000000000000000000000000000000000000003414610d925760405163788a686f60e01b815260040160405180910390fd5b60008181526007602052604090205460ff1615610dc257604051630725855960e11b815260040160405180910390fd5b61010060035403610de65760405163f36efb6f60e01b815260040160405180910390fd5b6000818152600760209081526040808320805460ff191660011790556003805484526005835281842080546001600160a01b031916331790558054845260069092528220839055805491610e39836113c2565b909155506040518281527f0131d4fe789c9eeb7c2dd7e32aa9393d395bef62f1f67e0ba2a76d33c6dcf5ee9060200160405180910390a250565b336001600160a01b037f00000000000000000000000000000000000000000000000000000000000000001614610ebc576040516393687c0b60e01b815260040160405180910390fd5b60005460ff1615610ee0576040516338961af360e21b815260040160405180910390fd5b6000805460ff191660011790556040516323b872dd60e01b81523360048201523060248201527f000000000000000000000000000000000000000000000000000000000000000060448201526001600160a01b037f000000000000000000000000000000000000000000000000000000000000000016906323b872dd906064016020604051808303816000875af1158015610f7f573d6000803e3d6000fd5b505050506040513d601f19601f82011682018060405250810190610fa391906112fc565b610b74576040516312171d8360e31b815260040160405180910390fd5b336001600160a01b037f00000000000000000000000000000000000000000000000000000000000000001614611009576040516393687c0b60e01b815260040160405180910390fd5b6001546000901580156110485750611044620151807f000000000000000000000000000000000000000000000000000000000000000061131e565b4210155b6001549091506000901580159061106157506002544210155b801561106d5750600454155b60005490915060ff161580611088575081806110865750805b155b156110a6576040516338961af360e21b815260040160405180910390fd5b60405163a9059cbb60e01b81526001600160a01b037f0000000000000000000000000000000000000000000000000000000000000000169063a9059cbb906106db907f0000000000000000000000000000000000000000000000000000000000000000907f0000000000000000000000000000000000000000000000000000000000000000906004016112e3565b6000826001600160a01b03168260405160006040518083038185875af1925050503d8060008114611181576040519150601f19603f3d011682016040523d82523d6000602084013e611186565b606091505b50509050806111a8576040516312171d8360e31b815260040160405180910390fd5b505050565b6000602082840312156111bf57600080fd5b5035919050565b80356001600160a01b03811681146111dd57600080fd5b919050565b6000602082840312156111f457600080fd5b6111fd826111c6565b9392505050565b6000806000806060858703121561121a57600080fd5b84356001600160401b0381111561123057600080fd5b8501601f8101871361124157600080fd5b80356001600160401b0381111561125757600080fd5b87602082840101111561126957600080fd5b6020918201955093508501359150611283604086016111c6565b905092959194509250565b634e487b7160e01b600052601160045260246000fd5b80820281158282048414176112bb576112bb61128e565b92915050565b6000826112de57634e487b7160e01b600052601260045260246000fd5b500490565b6001600160a01b03929092168252602082015260400190565b60006020828403121561130e57600080fd5b815180151581146111fd57600080fd5b808201808211156112bb576112bb61128e565b634e487b7160e01b600052603260045260246000fd5b60408152826040820152828460608301376000606084830101526000601f19601f8501168201606081016060848303016020850152808551808352608084019150602087019350600092505b808310156113b65783518252602082019150602084019350600183019250611393565b50979650505050505050565b6000600182016113d4576113d461128e565b506001019056fe30644e72e131a029b85045b68181585d2833e84879b9709143e1f593f0000001a2646970667358221220c516a7ca21f3d2fc6f8e42eaac1895aed2a032eba93e840cafe4bcfbd1f56ca964736f6c634300081c0033",links:{}},N3={abi:[{type:"function",name:"allowance",inputs:[{name:"",type:"address",internalType:"address"},{name:"",type:"address",internalType:"address"}],outputs:[{name:"",type:"uint256",internalType:"uint256"}],stateMutability:"view"},{type:"function",name:"approve",inputs:[{name:"s",type:"address",internalType:"address"},{name:"a",type:"uint256",internalType:"uint256"}],outputs:[{name:"",type:"bool",internalType:"bool"}],stateMutability:"nonpayable"},{type:"function",name:"balanceOf",inputs:[{name:"",type:"address",internalType:"address"}],outputs:[{name:"",type:"uint256",internalType:"uint256"}],stateMutability:"view"},{type:"function",name:"decimals",inputs:[],outputs:[{name:"",type:"uint8",internalType:"uint8"}],stateMutability:"pure"},{type:"function",name:"mint",inputs:[{name:"to",type:"address",internalType:"address"},{name:"a",type:"uint256",internalType:"uint256"}],outputs:[],stateMutability:"nonpayable"},{type:"function",name:"transfer",inputs:[{name:"to",type:"address",internalType:"address"},{name:"a",type:"uint256",internalType:"uint256"}],outputs:[{name:"",type:"bool",internalType:"bool"}],stateMutability:"nonpayable"},{type:"function",name:"transferFrom",inputs:[{name:"f",type:"address",internalType:"address"},{name:"to",type:"address",internalType:"address"},{name:"a",type:"uint256",internalType:"uint256"}],outputs:[{name:"",type:"bool",internalType:"bool"}],stateMutability:"nonpayable"}],code:"0x6080604052348015600f57600080fd5b506103e08061001f6000396000f3fe608060405234801561001057600080fd5b506004361061006d5760003560e01c8063095ea7b31461007257806323b872dd1461009a578063313ce567146100ad57806340c10f19146100bc57806370a08231146100d1578063a9059cbb146100ff578063dd62ed3e14610112575b600080fd5b6100856100803660046102b2565b61013d565b60405190151581526020015b60405180910390f35b6100856100a83660046102dc565b61016b565b60405160128152602001610091565b6100cf6100ca3660046102b2565b610209565b005b6100f16100df366004610319565b60006020819052908152604090205481565b604051908152602001610091565b61008561010d3660046102b2565b61023a565b6100f161012036600461033b565b600160209081526000928352604080842090915290825290205481565b3360009081526001602081815260408084206001600160a01b03871685529091529091208290555b92915050565b6001600160a01b03831660009081526001602090815260408083203384529091528120805483919083906101a0908490610384565b90915550506001600160a01b038416600090815260208190526040812080548492906101cd908490610384565b90915550506001600160a01b038316600090815260208190526040812080548492906101fa908490610397565b90915550600195945050505050565b6001600160a01b03821660009081526020819052604081208054839290610231908490610397565b90915550505050565b3360009081526020819052604081208054839190839061025b908490610384565b90915550506001600160a01b03831660009081526020819052604081208054849290610288908490610397565b909155506001949350505050565b80356001600160a01b03811681146102ad57600080fd5b919050565b600080604083850312156102c557600080fd5b6102ce83610296565b946020939093013593505050565b6000806000606084860312156102f157600080fd5b6102fa84610296565b925061030860208501610296565b929592945050506040919091013590565b60006020828403121561032b57600080fd5b61033482610296565b9392505050565b6000806040838503121561034e57600080fd5b61035783610296565b915061036560208401610296565b90509250929050565b634e487b7160e01b600052601160045260246000fd5b818103818111156101655761016561036e565b808201808211156101655761016561036e56fea2646970667358221220a7192f4b1cc4b05346834cc40d0fb080dd99f02c58cdbccfb9c2be973b5c34f364736f6c634300081c0033",links:{}},Id={BaseZKHonkVerifier:A3,CommitmentSchemeLib:k3,Errors:v3,FrLib:C3,Honk:S3,HonkVerificationKey:P3,HonkVerifier:B3,IVerifier:R3,RelationsLib:F3,ZKTranscriptLib:T3,SealedTickets:I3,MockERC20:N3},Me=t=>document.getElementById(t),Kt=t=>{Me("log").textContent+=t+`
`};let G0,$n,Je,H3;const O3=()=>H3||=Promise.all([Al(fetch(u6)),pa(fetch(d6))]),v0=t=>cn(BigInt(t),32);let xl;const ni=async(t,e)=>(await O3(),xl||=new df(E3),v0((await xl.execute({a:v0(t),b:v0(e)})).returnValue));async function Nd(){if(!window.ethereum)throw new Error("Open this page in the MetaMask browser.");await window.ethereum.request({method:"eth_requestAccounts"}),await window.ethereum.request({method:"wallet_switchEthereumChain",params:[{chainId:"0x61"}]});const t=new l3(window.ethereum);if((await t.getNetwork()).chainId!==97n)throw new Error("Switch to BSC testnet.");G0=await t.getSigner(),$n=await G0.getAddress()}const Yn=async(t,e)=>{Kt(t+": confirm in your wallet…"),await(await e).wait(),Kt(t+": done")};async function Hs(t,e=[],n={}){const r=Id[t];let s=r.code.slice(2);for(const a of Object.values(r.links||{}))for(const[o,c]of Object.entries(a)){n[o]||=await(await Hs(o,[],n)).getAddress();for(const l of c)s=s.slice(0,l.start*2)+n[o].slice(2).toLowerCase()+s.slice((l.start+l.length)*2)}Kt("Deploy "+t+": confirm…");const i=await new Qo(r.abi,"0x"+s,G0).deploy(...e);return await i.waitForDeployment(),i}async function D3(){await Nd();const t=Oa("1000"),e=await Hs("HonkVerifier"),n=await Hs("MockERC20");await Yn("Mint",n.mint($n,t));const r=(await G0.provider.getBlock("latest")).timestamp,s=await Hs("SealedTickets",[await e.getAddress(),await n.getAddress(),t,Oa("0.001"),r+3900,3600]);Me("pool").value=await s.getAddress(),Kt("Pool: "+Me("pool").value+" (save this)");try{localStorage.setItem("ticket:last",Me("pool").value)}catch{}await Yn("Approve",n.approve(Me("pool").value,t)),await Yn("Fund",s.fund()),await t0()}const Hd=()=>"ticket:"+Me("pool").value.trim().toLowerCase();async function t0(){await Nd(),Je=new Dr(Me("pool").value.trim(),Id.SealedTickets.abi,G0);const[t,e,n,r,s]=await Promise.all([Je.depositEnd(),Je.joinEnd(),Je.ticketCount(),Je.joinCount(),Je.root()]),i=a=>new Date(Number(a)*1e3).toLocaleString();try{localStorage.setItem("ticket:last",Me("pool").value.trim())}catch{}Me("info").textContent="Wallet: "+$n+`
Tickets: `+n+" · joined: "+r+`
Buy until: `+i(t)+`
`+(s===js?"Root not posted yet":"Join until: "+i(e)+", then claim");try{Me("note").value||=localStorage.getItem(Hd())||""}catch{}}async function Jo(){const t=Number(await Je.ticketCount()),e=[];for(let n=0;n<t;n++)e.push(await Je.leafAt(n));return e}async function $o(t,e){let n=t,r=e;const s=[],i=[];for(let a=0;a<8;a++){s.push(n[r^1]||v0(0)),i.push((r&1)===1);const o=[];for(let c=0;c<n.length;c+=2)o.push(await ni(n[c],n[c+1]||0));n=o,r>>=1}return{root:n[0],path:s,right:i}}async function U3(){const t=()=>v0(J(Y0(31))),e=Me("note").value.trim()||t()+":"+t(),[n,r]=e.split(":");localStorage.setItem(Hd(),e),Me("note").value=e,await Yn("Buy",Je.deposit(await ni(r,n),{value:Oa("0.001")})),await t0()}async function L3(){Kt("Computing the root…");const t=await Jo();if(!t.length)throw new Error("No tickets.");await Yn("Post root",Je.postRoot((await $o(t,0)).root)),await t0()}async function M3(){const[t,e]=Me("note").value.trim().split(":");if(!e)throw new Error("Paste your ticket note.");Kt("Checking the tickets…");const n=await Jo(),r=n.indexOf(await ni(e,t));if(r<0)throw new Error("This note is not in this pool.");const{root:s,path:i,right:a}=await $o(n,r);if(s!==await Je.root())throw new Error("The posted root does not match the tickets. Do not join.");const o=await Je.launchId(),c=await ni(e,o);Kt("Making the proof on this phone (may take a few minutes)…");const{witness:l}=await new df(wl).execute({secret:t,nullifier:e,path:i,is_right:a,root:s,nullifier_hash:c,launch_id:o,recipient:$n}),f=new I8(wl.bytecode,await li.new({threads:1})),{proof:h}=await f.generateProof(l,{verifierTarget:"evm"});await Je.join.staticCall(h,c,$n),await Yn("Join",Je.join(h,c,$n)),await t0()}try{Me("pool").value=localStorage.getItem("ticket:last")||""}catch{}const z3=t=>{let e;try{e=t.revert?.name||Je.interface.parseError(t.data)?.name}catch{}return{WrongPhase:"Not allowed at this time. Check the times shown above.",NotCreator:"Only the pool creator can do this.",NullifierUsed:"This ticket has already joined.",Nothing:"Nothing to claim for this wallet.",BadProof:"The proof was rejected."}[e]||String(t.shortMessage||t.message||t).slice(0,300)},ur=t=>async()=>{document.querySelectorAll("button").forEach(e=>e.disabled=!0);try{await t()}catch(e){Kt("ERROR: "+z3(e))}document.querySelectorAll("button").forEach(e=>e.disabled=!1)};Me("create").onclick=ur(D3);Me("load").onclick=ur(t0);Me("buy").onclick=ur(U3);Me("root").onclick=ur(L3);Me("join").onclick=ur(M3);Me("check").onclick=ur(async()=>{const t=await Jo(),e=await Je.root();if(e===js)return Kt("Root not posted yet.");const n=t.length&&(await $o(t,0)).root===e;Kt(n?"Root matches the "+t.length+" tickets in the contract.":"WARNING: the root does NOT match the tickets. Do not trust this pool.")});Me("claim").onclick=ur(async()=>{await Yn("Claim",Je.claim($n)),await t0()});
