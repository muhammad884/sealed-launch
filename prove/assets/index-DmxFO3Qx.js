(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const l of s.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&r(l)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function r(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();const mi=globalThis||void 0||self;function to(e){const n=te.compressWitnessStack(e);if(n[3])throw Ps(n[2]);var t=lo(n[0],n[1]).slice();return te.__wbindgen_free(n[0],n[1]*1,1),t}function no(e,n,t){const r=co(e,te.__wbindgen_malloc),i=ft;return te.executeProgram(r,i,n,t)}function ro(){return{__proto__:null,"./acvm_js_bg.js":{__proto__:null,__wbg___wbindgen_debug_string_ddde1867f49c2442:function(n,t){const r=yr(t),i=Yn(r,te.__wbindgen_malloc,te.__wbindgen_realloc),s=ft;Ke().setInt32(n+4,s,!0),Ke().setInt32(n+0,i,!0)},__wbg___wbindgen_is_function_d633e708baf0d146:function(n){return typeof n=="function"},__wbg___wbindgen_is_string_7debe47dc1e045c2:function(n){return typeof n=="string"},__wbg___wbindgen_is_undefined_c18285b9fc34cb7d:function(n){return n===void 0},__wbg___wbindgen_number_get_5854912275df1894:function(n,t){const r=t,i=typeof r=="number"?r:void 0;Ke().setFloat64(n+8,et(i)?0:i,!0),Ke().setInt32(n+0,!et(i),!0)},__wbg___wbindgen_string_get_3e5751597f39a112:function(n,t){const r=t,i=typeof r=="string"?r:void 0;var s=et(i)?0:Yn(i,te.__wbindgen_malloc,te.__wbindgen_realloc),l=ft;Ke().setInt32(n+4,l,!0),Ke().setInt32(n+0,s,!0)},__wbg___wbindgen_throw_39bc967c0e5a9b58:function(n,t){throw new Error(Dt(n,t))},__wbg__wbg_cb_unref_b6d832240a919168:function(n){n._wbg_cb_unref()},__wbg_call_08ad0d89caa7cb79:function(){return Ut(function(n,t,r){return n.call(t,r)},arguments)},__wbg_call_c974f0bf2231552e:function(){return Ut(function(n,t,r,i){return n.call(t,r,i)},arguments)},__wbg_constructor_9c2bd46a7dce7d92:function(n){return new Error(n)},__wbg_constructor_dab9c5e2cb00fd27:function(n){return new Error(n)},__wbg_debug_8804c16f548276da:function(n,t,r,i){console.debug(n,t,r,i)},__wbg_debug_e69ad32e6af73f94:function(n){console.debug(n)},__wbg_error_91d10625a3b36a08:function(n,t,r,i){console.error(n,t,r,i)},__wbg_error_a6fa202b58aa1cd3:function(n,t){let r,i;try{r=n,i=t,console.error(Dt(n,t))}finally{te.__wbindgen_free(r,i,1)}},__wbg_error_ad28debb48b5c6bb:function(n){console.error(n)},__wbg_forEach_9694464cb60ea370:function(n,t,r){try{var i={a:t,b:r},s=(l,u)=>{const _=i.a;i.a=0;try{return so(_,i.b,l,u)}finally{i.a=_}};n.forEach(s)}finally{i.a=i.b=0}},__wbg_forEach_f33e388a24ae7d4f:function(n,t,r){try{var i={a:t,b:r},s=(l,u,_)=>{const d=i.a;i.a=0;try{return oo(d,i.b,l,u,_)}finally{i.a=d}};n.forEach(s)}finally{i.a=i.b=0}},__wbg_fromEntries_2f51c4024e2a7aa3:function(){return Ut(function(n){return Object.fromEntries(n)},arguments)},__wbg_from_d7e888a2e9063b32:function(n){return Array.from(n)},__wbg_get_f09c3a16f8848381:function(n,t){return n[t>>>0]},__wbg_get_unchecked_3d0f4b91c8eca4f0:function(n,t){return n[t>>>0]},__wbg_info_28d530adaabdab8c:function(n,t,r,i){console.info(n,t,r,i)},__wbg_info_72e7e65fa3fc8b25:function(n){console.info(n)},__wbg_isArray_581b02d0060c9728:function(n){return Array.isArray(n)},__wbg_length_a31e05262e09b7f8:function(n){return n.length},__wbg_new_1213b57bccbdbb66:function(n,t){return new Error(Dt(n,t))},__wbg_new_227d7c05414eb861:function(){return new Error},__wbg_new_602e1a672b1320f2:function(){return new Map},__wbg_new_92df58a8ec3bfb6b:function(){return new Map},__wbg_new_9d1883f62bc40b5c:function(){return new Array},__wbg_new_cbee8c0d5c479eac:function(){return new Array},__wbg_new_typed_8258a0d8488ef2a2:function(n,t){try{var r={a:n,b:t},i=(l,u)=>{const _=r.a;r.a=0;try{return ao(_,r.b,l,u)}finally{r.a=_}};return new Promise(i)}finally{r.a=r.b=0}},__wbg_parse_6dfe891b5bafb5cd:function(){return Ut(function(n,t){return JSON.parse(Dt(n,t))},arguments)},__wbg_push_a6f9488ffd3fae3b:function(n,t){return n.push(t)},__wbg_queueMicrotask_2c8dfd1056f24fdc:function(n){return n.queueMicrotask},__wbg_queueMicrotask_8985ad63815852e7:function(n){queueMicrotask(n)},__wbg_resolve_5d61e0d10c14730a:function(n){return Promise.resolve(n)},__wbg_reverse_fcf59127ee940f96:function(n){return n.reverse()},__wbg_set_bad5c505cc70b5f8:function(){return Ut(function(n,t,r){return Reflect.set(n,t,r)},arguments)},__wbg_set_cause_7f44b7881bde2bb6:function(n,t){n.cause=t},__wbg_set_cfc6de03f990decf:function(n,t,r){return n.set(t,r)},__wbg_stack_3b0d974bbf31e44f:function(n,t){const r=t.stack,i=Yn(r,te.__wbindgen_malloc,te.__wbindgen_realloc),s=ft;Ke().setInt32(n+4,s,!0),Ke().setInt32(n+0,i,!0)},__wbg_static_accessor_GLOBAL_THIS_14325d8cca34bb77:function(){const n=typeof globalThis>"u"?null:globalThis;return et(n)?0:Vt(n)},__wbg_static_accessor_GLOBAL_f3a1e69f9c5a7e8e:function(){const n=typeof mi>"u"?null:mi;return et(n)?0:Vt(n)},__wbg_static_accessor_SELF_50cdb5b517789aca:function(){const n=typeof self>"u"?null:self;return et(n)?0:Vt(n)},__wbg_static_accessor_WINDOW_d6c4126e4c244380:function(){const n=typeof window>"u"?null:window;return et(n)?0:Vt(n)},__wbg_then_d4163530723f56f4:function(n,t,r){return n.then(t,r)},__wbg_then_f1c954fe00733701:function(n,t){return n.then(t)},__wbg_values_623449cff68c6e40:function(n){return Object.values(n)},__wbg_warn_2540fe736f19ad5c:function(n,t,r,i){console.warn(n,t,r,i)},__wbg_warn_3310c7343993c074:function(n){console.warn(n)},__wbindgen_cast_0000000000000001:function(n,t){return fo(n,t,te.wasm_bindgen__closure__destroy__h622bad63540236e2,io)},__wbindgen_cast_0000000000000002:function(n){return n},__wbindgen_cast_0000000000000003:function(n,t){return Dt(n,t)},__wbindgen_init_externref_table:function(){const n=te.__wbindgen_externrefs,t=n.grow(4);n.set(0,void 0),n.set(t+0,void 0),n.set(t+1,null),n.set(t+2,!0),n.set(t+3,!1)}}}}function io(e,n,t){const r=te.wasm_bindgen__convert__closures_____invoke__h9b9b5ed547e2ba3f(e,n,t);if(r[1])throw Ps(r[0])}function so(e,n,t,r){te.wasm_bindgen__convert__closures_____invoke__h1e56d78f2a0bfba8(e,n,t,r)}function ao(e,n,t,r){te.wasm_bindgen__convert__closures_____invoke__h1e56d78f2a0bfba8_21(e,n,t,r)}function oo(e,n,t,r,i){te.wasm_bindgen__convert__closures_____invoke__h2a81a24b10fc6cea(e,n,t,r,i)}function Vt(e){const n=te.__externref_table_alloc();return te.__wbindgen_externrefs.set(n,e),n}const bi=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(e=>e.dtor(e.a,e.b));function yr(e){const n=typeof e;if(n=="number"||n=="boolean"||e==null)return`${e}`;if(n=="string")return`"${e}"`;if(n=="symbol"){const i=e.description;return i==null?"Symbol":`Symbol(${i})`}if(n=="function"){const i=e.name;return typeof i=="string"&&i.length>0?`Function(${i})`:"Function"}if(Array.isArray(e)){const i=e.length;let s="[";i>0&&(s+=yr(e[0]));for(let l=1;l<i;l++)s+=", "+yr(e[l]);return s+="]",s}const t=/\[object ([^\]]+)\]/.exec(toString.call(e));let r;if(t&&t.length>1)r=t[1];else return toString.call(e);if(r=="Object")try{return"Object("+JSON.stringify(e)+")"}catch{return"Object"}return e instanceof Error?`${e.name}: ${e.message}
${e.stack}`:r}function lo(e,n){return e=e>>>0,St().subarray(e/1,e/1+n)}let rt=null;function Ke(){return(rt===null||rt.buffer.detached===!0||rt.buffer.detached===void 0&&rt.buffer!==te.memory.buffer)&&(rt=new DataView(te.memory.buffer)),rt}function Dt(e,n){return e=e>>>0,ho(e,n)}let Gt=null;function St(){return(Gt===null||Gt.byteLength===0)&&(Gt=new Uint8Array(te.memory.buffer)),Gt}function Ut(e,n){try{return e.apply(this,n)}catch(t){const r=Vt(t);te.__wbindgen_exn_store(r)}}function et(e){return e==null}function fo(e,n,t,r){const i={a:e,b:n,cnt:1,dtor:t},s=(...l)=>{i.cnt++;const u=i.a;i.a=0;try{return r(u,i.b,...l)}finally{i.a=u,s._wbg_cb_unref()}};return s._wbg_cb_unref=()=>{--i.cnt===0&&(i.dtor(i.a,i.b),i.a=0,bi.unregister(i))},bi.register(s,i,i),s}function co(e,n){const t=n(e.length*1,1)>>>0;return St().set(e,t/1),ft=e.length,t}function Yn(e,n,t){if(t===void 0){const u=Kt.encode(e),_=n(u.length,1)>>>0;return St().subarray(_,_+u.length).set(u),ft=u.length,_}let r=e.length,i=n(r,1)>>>0;const s=St();let l=0;for(;l<r;l++){const u=e.charCodeAt(l);if(u>127)break;s[i+l]=u}if(l!==r){l!==0&&(e=e.slice(l)),i=t(i,r,r=l+e.length*3,1)>>>0;const u=St().subarray(i+l,i+r),_=Kt.encodeInto(e,u);l+=_.written,i=t(i,r,l,1)>>>0}return ft=l,i}function Ps(e){const n=te.__wbindgen_externrefs.get(e);return te.__externref_table_dealloc(e),n}let vn=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0});vn.decode();const uo=2146435072;let Xn=0;function ho(e,n){return Xn+=n,Xn>=uo&&(vn=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}),vn.decode(),Xn=n),vn.decode(St().subarray(e,e+n))}const Kt=new TextEncoder;"encodeInto"in Kt||(Kt.encodeInto=function(e,n){const t=Kt.encode(e);return n.set(t),{read:e.length,written:t.length}});let ft=0,te;function _o(e,n){return te=e.exports,rt=null,Gt=null,te.__wbindgen_start(),te}async function po(e,n){if(typeof Response=="function"&&e instanceof Response){if(typeof WebAssembly.instantiateStreaming=="function")try{return await WebAssembly.instantiateStreaming(e,n)}catch(i){if(e.ok&&t(e.type)&&e.headers.get("Content-Type")!=="application/wasm")console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n",i);else throw i}const r=await e.arrayBuffer();return await WebAssembly.instantiate(r,n)}else{const r=await WebAssembly.instantiate(e,n);return r instanceof WebAssembly.Instance?{instance:r,module:e}:r}function t(r){switch(r){case"basic":case"cors":case"default":return!0}return!1}}async function As(e){if(te!==void 0)return te;e!==void 0&&(Object.getPrototypeOf(e)===Object.prototype?{module_or_path:e}=e:console.warn("using deprecated parameters for the initialization function; pass a single object instead")),e===void 0&&(e=new URL(""+new URL("acvm_js_bg-Cw3_o1NH.wasm",import.meta.url).href,import.meta.url));const n=ro();(typeof e=="string"||typeof Request=="function"&&e instanceof Request||typeof URL=="function"&&e instanceof URL)&&(e=fetch(e));const{instance:t,module:r}=await po(await e,n);return _o(t)}function mo(e,n){const t=ce.abiDecode(e,n);if(t[2])throw Rt(t[1]);return Rt(t[0])}function bo(e,n){const t=ce.abiDecodeError(e,n);if(t[2])throw Rt(t[1]);return Rt(t[0])}function wo(e,n,t){const r=ce.abiEncode(e,n,Rn(t)?0:Fs(t));if(r[2])throw Rt(r[1]);return Rt(r[0])}function go(){return{__proto__:null,"./noirc_abi_wasm_bg.js":{__proto__:null,__wbg___wbindgen_is_undefined_c18285b9fc34cb7d:function(n){return n===void 0},__wbg___wbindgen_number_get_5854912275df1894:function(n,t){const r=t,i=typeof r=="number"?r:void 0;bt().setFloat64(n+8,Rn(i)?0:i,!0),bt().setInt32(n+0,!Rn(i),!0)},__wbg___wbindgen_string_get_3e5751597f39a112:function(n,t){const r=t,i=typeof r=="string"?r:void 0;var s=Rn(i)?0:gi(i,ce.__wbindgen_malloc,ce.__wbindgen_realloc),l=zn;bt().setInt32(n+4,l,!0),bt().setInt32(n+0,s,!0)},__wbg___wbindgen_throw_39bc967c0e5a9b58:function(n,t){throw new Error(pn(n,t))},__wbg_constructor_b938775810abe936:function(n){return new Error(n)},__wbg_error_a6fa202b58aa1cd3:function(n,t){let r,i;try{r=n,i=t,console.error(pn(n,t))}finally{ce.__wbindgen_free(r,i,1)}},__wbg_forEach_9694464cb60ea370:function(n,t,r){try{var i={a:t,b:r},s=(l,u)=>{const _=i.a;i.a=0;try{return yo(_,i.b,l,u)}finally{i.a=_}};n.forEach(s)}finally{i.a=i.b=0}},__wbg_new_227d7c05414eb861:function(){return new Error},__wbg_new_96dbaebe19ad979d:function(){return new Map},__wbg_parse_6dfe891b5bafb5cd:function(){return wi(function(n,t){return JSON.parse(pn(n,t))},arguments)},__wbg_set_cfc6de03f990decf:function(n,t,r){return n.set(t,r)},__wbg_stack_3b0d974bbf31e44f:function(n,t){const r=t.stack,i=gi(r,ce.__wbindgen_malloc,ce.__wbindgen_realloc),s=zn;bt().setInt32(n+4,s,!0),bt().setInt32(n+0,i,!0)},__wbg_stringify_86f4ab954f88f382:function(){return wi(function(n){return JSON.stringify(n)},arguments)},__wbindgen_cast_0000000000000001:function(n){return n},__wbindgen_cast_0000000000000002:function(n,t){return pn(n,t)},__wbindgen_init_externref_table:function(){const n=ce.__wbindgen_externrefs,t=n.grow(4);n.set(0,void 0),n.set(t+0,void 0),n.set(t+1,null),n.set(t+2,!0),n.set(t+3,!1)}}}}function yo(e,n,t,r){ce.wasm_bindgen__convert__closures_____invoke__h1e56d78f2a0bfba8(e,n,t,r)}function Fs(e){const n=ce.__externref_table_alloc();return ce.__wbindgen_externrefs.set(n,e),n}let it=null;function bt(){return(it===null||it.buffer.detached===!0||it.buffer.detached===void 0&&it.buffer!==ce.memory.buffer)&&(it=new DataView(ce.memory.buffer)),it}function pn(e,n){return e=e>>>0,Eo(e,n)}let Lt=null;function Cn(){return(Lt===null||Lt.byteLength===0)&&(Lt=new Uint8Array(ce.memory.buffer)),Lt}function wi(e,n){try{return e.apply(this,n)}catch(t){const r=Fs(t);ce.__wbindgen_exn_store(r)}}function Rn(e){return e==null}function gi(e,n,t){if(t===void 0){const u=Wt.encode(e),_=n(u.length,1)>>>0;return Cn().subarray(_,_+u.length).set(u),zn=u.length,_}let r=e.length,i=n(r,1)>>>0;const s=Cn();let l=0;for(;l<r;l++){const u=e.charCodeAt(l);if(u>127)break;s[i+l]=u}if(l!==r){l!==0&&(e=e.slice(l)),i=t(i,r,r=l+e.length*3,1)>>>0;const u=Cn().subarray(i+l,i+r),_=Wt.encodeInto(e,u);l+=_.written,i=t(i,r,l,1)>>>0}return zn=l,i}function Rt(e){const n=ce.__wbindgen_externrefs.get(e);return ce.__externref_table_dealloc(e),n}let Pn=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0});Pn.decode();const xo=2146435072;let Jn=0;function Eo(e,n){return Jn+=n,Jn>=xo&&(Pn=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}),Pn.decode(),Jn=n),Pn.decode(Cn().subarray(e,e+n))}const Wt=new TextEncoder;"encodeInto"in Wt||(Wt.encodeInto=function(e,n){const t=Wt.encode(e);return n.set(t),{read:e.length,written:t.length}});let zn=0,ce;function ko(e,n){return ce=e.exports,it=null,Lt=null,ce.__wbindgen_start(),ce}async function So(e,n){if(typeof Response=="function"&&e instanceof Response){if(typeof WebAssembly.instantiateStreaming=="function")try{return await WebAssembly.instantiateStreaming(e,n)}catch(i){if(e.ok&&t(e.type)&&e.headers.get("Content-Type")!=="application/wasm")console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n",i);else throw i}const r=await e.arrayBuffer();return await WebAssembly.instantiate(r,n)}else{const r=await WebAssembly.instantiate(e,n);return r instanceof WebAssembly.Instance?{instance:r,module:e}:r}function t(r){switch(r){case"basic":case"cors":case"default":return!0}return!1}}async function xr(e){if(ce!==void 0)return ce;e!==void 0&&(Object.getPrototypeOf(e)===Object.prototype?{module_or_path:e}=e:console.warn("using deprecated parameters for the initialization function; pass a single object instead")),e===void 0&&(e=new URL(""+new URL("noirc_abi_wasm_bg-DeaSQ9zk.wasm",import.meta.url).href,import.meta.url));const n=go();(typeof e=="string"||typeof Request=="function"&&e instanceof Request||typeof URL=="function"&&e instanceof URL)&&(e=fetch(e));const{instance:t,module:r}=await So(await e,n);return ko(t)}const vo=""+new URL("acvm_js_bg-Cw3_o1NH.wasm",import.meta.url).href,Co=""+new URL("noirc_abi_wasm_bg-DeaSQ9zk.wasm",import.meta.url).href;var Bs={},qn={};qn.byteLength=Ao;qn.toByteArray=Bo;qn.fromByteArray=Ho;var He=[],Re=[],Ro=typeof Uint8Array<"u"?Uint8Array:Array,Qn="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";for(var wt=0,Po=Qn.length;wt<Po;++wt)He[wt]=Qn[wt],Re[Qn.charCodeAt(wt)]=wt;Re[45]=62;Re[95]=63;function zs(e){var n=e.length;if(n%4>0)throw new Error("Invalid string. Length must be a multiple of 4");var t=e.indexOf("=");t===-1&&(t=n);var r=t===n?0:4-t%4;return[t,r]}function Ao(e){var n=zs(e),t=n[0],r=n[1];return(t+r)*3/4-r}function Fo(e,n,t){return(n+t)*3/4-t}function Bo(e){var n,t=zs(e),r=t[0],i=t[1],s=new Ro(Fo(e,r,i)),l=0,u=i>0?r-4:r,_;for(_=0;_<u;_+=4)n=Re[e.charCodeAt(_)]<<18|Re[e.charCodeAt(_+1)]<<12|Re[e.charCodeAt(_+2)]<<6|Re[e.charCodeAt(_+3)],s[l++]=n>>16&255,s[l++]=n>>8&255,s[l++]=n&255;return i===2&&(n=Re[e.charCodeAt(_)]<<2|Re[e.charCodeAt(_+1)]>>4,s[l++]=n&255),i===1&&(n=Re[e.charCodeAt(_)]<<10|Re[e.charCodeAt(_+1)]<<4|Re[e.charCodeAt(_+2)]>>2,s[l++]=n>>8&255,s[l++]=n&255),s}function zo(e){return He[e>>18&63]+He[e>>12&63]+He[e>>6&63]+He[e&63]}function Io(e,n,t){for(var r,i=[],s=n;s<t;s+=3)r=(e[s]<<16&16711680)+(e[s+1]<<8&65280)+(e[s+2]&255),i.push(zo(r));return i.join("")}function Ho(e){for(var n,t=e.length,r=t%3,i=[],s=16383,l=0,u=t-r;l<u;l+=s)i.push(Io(e,l,l+s>u?u:l+s));return r===1?(n=e[t-1],i.push(He[n>>2]+He[n<<4&63]+"==")):r===2&&(n=(e[t-2]<<8)+e[t-1],i.push(He[n>>10]+He[n>>4&63]+He[n<<2&63]+"=")),i.join("")}var Gr={};/*! ieee754. BSD-3-Clause License. Feross Aboukhadijeh <https://feross.org/opensource> */Gr.read=function(e,n,t,r,i){var s,l,u=i*8-r-1,_=(1<<u)-1,d=_>>1,f=-7,v=t?i-1:0,k=t?-1:1,x=e[n+v];for(v+=k,s=x&(1<<-f)-1,x>>=-f,f+=u;f>0;s=s*256+e[n+v],v+=k,f-=8);for(l=s&(1<<-f)-1,s>>=-f,f+=r;f>0;l=l*256+e[n+v],v+=k,f-=8);if(s===0)s=1-d;else{if(s===_)return l?NaN:(x?-1:1)*(1/0);l=l+Math.pow(2,r),s=s-d}return(x?-1:1)*l*Math.pow(2,s-r)};Gr.write=function(e,n,t,r,i,s){var l,u,_,d=s*8-i-1,f=(1<<d)-1,v=f>>1,k=i===23?Math.pow(2,-24)-Math.pow(2,-77):0,x=r?0:s-1,z=r?1:-1,M=n<0||n===0&&1/n<0?1:0;for(n=Math.abs(n),isNaN(n)||n===1/0?(u=isNaN(n)?1:0,l=f):(l=Math.floor(Math.log(n)/Math.LN2),n*(_=Math.pow(2,-l))<1&&(l--,_*=2),l+v>=1?n+=k/_:n+=k*Math.pow(2,1-v),n*_>=2&&(l++,_/=2),l+v>=f?(u=0,l=f):l+v>=1?(u=(n*_-1)*Math.pow(2,i),l=l+v):(u=n*Math.pow(2,v-1)*Math.pow(2,i),l=0));i>=8;e[t+x]=u&255,x+=z,u/=256,i-=8);for(l=l<<i|u,d+=i;d>0;e[t+x]=l&255,x+=z,l/=256,d-=8);e[t+x-z]|=M*128};/*!
 * The buffer module from node.js, for the browser.
 *
 * @author   Feross Aboukhadijeh <https://feross.org>
 * @license  MIT
 */(function(e){const n=qn,t=Gr,r=typeof Symbol=="function"&&typeof Symbol.for=="function"?Symbol.for("nodejs.util.inspect.custom"):null;e.Buffer=f,e.SlowBuffer=j,e.INSPECT_MAX_BYTES=50;const i=2147483647;e.kMaxLength=i;const{Uint8Array:s,ArrayBuffer:l,SharedArrayBuffer:u}=globalThis;f.TYPED_ARRAY_SUPPORT=_(),!f.TYPED_ARRAY_SUPPORT&&typeof console<"u"&&typeof console.error=="function"&&console.error("This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support.");function _(){try{const c=new s(1),a={foo:function(){return 42}};return Object.setPrototypeOf(a,s.prototype),Object.setPrototypeOf(c,a),c.foo()===42}catch{return!1}}Object.defineProperty(f.prototype,"parent",{enumerable:!0,get:function(){if(f.isBuffer(this))return this.buffer}}),Object.defineProperty(f.prototype,"offset",{enumerable:!0,get:function(){if(f.isBuffer(this))return this.byteOffset}});function d(c){if(c>i)throw new RangeError('The value "'+c+'" is invalid for option "size"');const a=new s(c);return Object.setPrototypeOf(a,f.prototype),a}function f(c,a,o){if(typeof c=="number"){if(typeof a=="string")throw new TypeError('The "string" argument must be of type string. Received type number');return z(c)}return v(c,a,o)}f.poolSize=8192;function v(c,a,o){if(typeof c=="string")return M(c,a);if(l.isView(c))return q(c);if(c==null)throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof c);if(Be(c,l)||c&&Be(c.buffer,l)||typeof u<"u"&&(Be(c,u)||c&&Be(c.buffer,u)))return K(c,a,o);if(typeof c=="number")throw new TypeError('The "value" argument must not be of type number. Received type number');const h=c.valueOf&&c.valueOf();if(h!=null&&h!==c)return f.from(h,a,o);const p=L(c);if(p)return p;if(typeof Symbol<"u"&&Symbol.toPrimitive!=null&&typeof c[Symbol.toPrimitive]=="function")return f.from(c[Symbol.toPrimitive]("string"),a,o);throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof c)}f.from=function(c,a,o){return v(c,a,o)},Object.setPrototypeOf(f.prototype,s.prototype),Object.setPrototypeOf(f,s);function k(c){if(typeof c!="number")throw new TypeError('"size" argument must be of type number');if(c<0)throw new RangeError('The value "'+c+'" is invalid for option "size"')}function x(c,a,o){return k(c),c<=0?d(c):a!==void 0?typeof o=="string"?d(c).fill(a,o):d(c).fill(a):d(c)}f.alloc=function(c,a,o){return x(c,a,o)};function z(c){return k(c),d(c<0?0:C(c)|0)}f.allocUnsafe=function(c){return z(c)},f.allocUnsafeSlow=function(c){return z(c)};function M(c,a){if((typeof a!="string"||a==="")&&(a="utf8"),!f.isEncoding(a))throw new TypeError("Unknown encoding: "+a);const o=ae(c,a)|0;let h=d(o);const p=h.write(c,a);return p!==o&&(h=h.slice(0,p)),h}function G(c){const a=c.length<0?0:C(c.length)|0,o=d(a);for(let h=0;h<a;h+=1)o[h]=c[h]&255;return o}function q(c){if(Be(c,s)){const a=new s(c);return K(a.buffer,a.byteOffset,a.byteLength)}return G(c)}function K(c,a,o){if(a<0||c.byteLength<a)throw new RangeError('"offset" is outside of buffer bounds');if(c.byteLength<a+(o||0))throw new RangeError('"length" is outside of buffer bounds');let h;return a===void 0&&o===void 0?h=new s(c):o===void 0?h=new s(c,a):h=new s(c,a,o),Object.setPrototypeOf(h,f.prototype),h}function L(c){if(f.isBuffer(c)){const a=C(c.length)|0,o=d(a);return o.length===0||c.copy(o,0,0,a),o}if(c.length!==void 0)return typeof c.length!="number"||Zn(c.length)?d(0):G(c);if(c.type==="Buffer"&&Array.isArray(c.data))return G(c.data)}function C(c){if(c>=i)throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x"+i.toString(16)+" bytes");return c|0}function j(c){return+c!=c&&(c=0),f.alloc(+c)}f.isBuffer=function(a){return a!=null&&a._isBuffer===!0&&a!==f.prototype},f.compare=function(a,o){if(Be(a,s)&&(a=f.from(a,a.offset,a.byteLength)),Be(o,s)&&(o=f.from(o,o.offset,o.byteLength)),!f.isBuffer(a)||!f.isBuffer(o))throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');if(a===o)return 0;let h=a.length,p=o.length;for(let y=0,S=Math.min(h,p);y<S;++y)if(a[y]!==o[y]){h=a[y],p=o[y];break}return h<p?-1:p<h?1:0},f.isEncoding=function(a){switch(String(a).toLowerCase()){case"hex":case"utf8":case"utf-8":case"ascii":case"latin1":case"binary":case"base64":case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return!0;default:return!1}},f.concat=function(a,o){if(!Array.isArray(a))throw new TypeError('"list" argument must be an Array of Buffers');if(a.length===0)return f.alloc(0);let h;if(o===void 0)for(o=0,h=0;h<a.length;++h)o+=a[h].length;const p=f.allocUnsafe(o);let y=0;for(h=0;h<a.length;++h){let S=a[h];if(Be(S,s))y+S.length>p.length?(f.isBuffer(S)||(S=f.from(S)),S.copy(p,y)):s.prototype.set.call(p,S,y);else if(f.isBuffer(S))S.copy(p,y);else throw new TypeError('"list" argument must be an Array of Buffers');y+=S.length}return p};function ae(c,a){if(f.isBuffer(c))return c.length;if(l.isView(c)||Be(c,l))return c.byteLength;if(typeof c!="string")throw new TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type '+typeof c);const o=c.length,h=arguments.length>2&&arguments[2]===!0;if(!h&&o===0)return 0;let p=!1;for(;;)switch(a){case"ascii":case"latin1":case"binary":return o;case"utf8":case"utf-8":return jn(c).length;case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return o*2;case"hex":return o>>>1;case"base64":return pi(c).length;default:if(p)return h?-1:jn(c).length;a=(""+a).toLowerCase(),p=!0}}f.byteLength=ae;function H(c,a,o){let h=!1;if((a===void 0||a<0)&&(a=0),a>this.length||((o===void 0||o>this.length)&&(o=this.length),o<=0)||(o>>>=0,a>>>=0,o<=a))return"";for(c||(c="utf8");;)switch(c){case"hex":return ee(this,a,o);case"utf8":case"utf-8":return R(this,a,o);case"ascii":return T(this,a,o);case"latin1":case"binary":return Q(this,a,o);case"base64":return P(this,a,o);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return Ce(this,a,o);default:if(h)throw new TypeError("Unknown encoding: "+c);c=(c+"").toLowerCase(),h=!0}}f.prototype._isBuffer=!0;function N(c,a,o){const h=c[a];c[a]=c[o],c[o]=h}f.prototype.swap16=function(){const a=this.length;if(a%2!==0)throw new RangeError("Buffer size must be a multiple of 16-bits");for(let o=0;o<a;o+=2)N(this,o,o+1);return this},f.prototype.swap32=function(){const a=this.length;if(a%4!==0)throw new RangeError("Buffer size must be a multiple of 32-bits");for(let o=0;o<a;o+=4)N(this,o,o+3),N(this,o+1,o+2);return this},f.prototype.swap64=function(){const a=this.length;if(a%8!==0)throw new RangeError("Buffer size must be a multiple of 64-bits");for(let o=0;o<a;o+=8)N(this,o,o+7),N(this,o+1,o+6),N(this,o+2,o+5),N(this,o+3,o+4);return this},f.prototype.toString=function(){const a=this.length;return a===0?"":arguments.length===0?R(this,0,a):H.apply(this,arguments)},f.prototype.toLocaleString=f.prototype.toString,f.prototype.equals=function(a){if(!f.isBuffer(a))throw new TypeError("Argument must be a Buffer");return this===a?!0:f.compare(this,a)===0},f.prototype.inspect=function(){let a="";const o=e.INSPECT_MAX_BYTES;return a=this.toString("hex",0,o).replace(/(.{2})/g,"$1 ").trim(),this.length>o&&(a+=" ... "),"<Buffer "+a+">"},r&&(f.prototype[r]=f.prototype.inspect),f.prototype.compare=function(a,o,h,p,y){if(Be(a,s)&&(a=f.from(a,a.offset,a.byteLength)),!f.isBuffer(a))throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type '+typeof a);if(o===void 0&&(o=0),h===void 0&&(h=a?a.length:0),p===void 0&&(p=0),y===void 0&&(y=this.length),o<0||h>a.length||p<0||y>this.length)throw new RangeError("out of range index");if(p>=y&&o>=h)return 0;if(p>=y)return-1;if(o>=h)return 1;if(o>>>=0,h>>>=0,p>>>=0,y>>>=0,this===a)return 0;let S=y-p,W=h-o;const ue=Math.min(S,W),oe=this.slice(p,y),de=a.slice(o,h);for(let re=0;re<ue;++re)if(oe[re]!==de[re]){S=oe[re],W=de[re];break}return S<W?-1:W<S?1:0};function V(c,a,o,h,p){if(c.length===0)return-1;if(typeof o=="string"?(h=o,o=0):o>2147483647?o=2147483647:o<-2147483648&&(o=-2147483648),o=+o,Zn(o)&&(o=p?0:c.length-1),o<0&&(o=c.length+o),o>=c.length){if(p)return-1;o=c.length-1}else if(o<0)if(p)o=0;else return-1;if(typeof a=="string"&&(a=f.from(a,h)),f.isBuffer(a))return a.length===0?-1:D(c,a,o,h,p);if(typeof a=="number")return a=a&255,typeof s.prototype.indexOf=="function"?p?s.prototype.indexOf.call(c,a,o):s.prototype.lastIndexOf.call(c,a,o):D(c,[a],o,h,p);throw new TypeError("val must be string, number or Buffer")}function D(c,a,o,h,p){let y=1,S=c.length,W=a.length;if(h!==void 0&&(h=String(h).toLowerCase(),h==="ucs2"||h==="ucs-2"||h==="utf16le"||h==="utf-16le")){if(c.length<2||a.length<2)return-1;y=2,S/=2,W/=2,o/=2}function ue(de,re){return y===1?de[re]:de.readUInt16BE(re*y)}let oe;if(p){let de=-1;for(oe=o;oe<S;oe++)if(ue(c,oe)===ue(a,de===-1?0:oe-de)){if(de===-1&&(de=oe),oe-de+1===W)return de*y}else de!==-1&&(oe-=oe-de),de=-1}else for(o+W>S&&(o=S-W),oe=o;oe>=0;oe--){let de=!0;for(let re=0;re<W;re++)if(ue(c,oe+re)!==ue(a,re)){de=!1;break}if(de)return oe}return-1}f.prototype.includes=function(a,o,h){return this.indexOf(a,o,h)!==-1},f.prototype.indexOf=function(a,o,h){return V(this,a,o,h,!0)},f.prototype.lastIndexOf=function(a,o,h){return V(this,a,o,h,!1)};function $(c,a,o,h){o=Number(o)||0;const p=c.length-o;h?(h=Number(h),h>p&&(h=p)):h=p;const y=a.length;h>y/2&&(h=y/2);let S;for(S=0;S<h;++S){const W=parseInt(a.substr(S*2,2),16);if(Zn(W))return S;c[o+S]=W}return S}function ve(c,a,o,h){return _n(jn(a,c.length-o),c,o,h)}function w(c,a,o,h){return _n(Xa(a),c,o,h)}function F(c,a,o,h){return _n(pi(a),c,o,h)}function A(c,a,o,h){return _n(Ja(a,c.length-o),c,o,h)}f.prototype.write=function(a,o,h,p){if(o===void 0)p="utf8",h=this.length,o=0;else if(h===void 0&&typeof o=="string")p=o,h=this.length,o=0;else if(isFinite(o))o=o>>>0,isFinite(h)?(h=h>>>0,p===void 0&&(p="utf8")):(p=h,h=void 0);else throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");const y=this.length-o;if((h===void 0||h>y)&&(h=y),a.length>0&&(h<0||o<0)||o>this.length)throw new RangeError("Attempt to write outside buffer bounds");p||(p="utf8");let S=!1;for(;;)switch(p){case"hex":return $(this,a,o,h);case"utf8":case"utf-8":return ve(this,a,o,h);case"ascii":case"latin1":case"binary":return w(this,a,o,h);case"base64":return F(this,a,o,h);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return A(this,a,o,h);default:if(S)throw new TypeError("Unknown encoding: "+p);p=(""+p).toLowerCase(),S=!0}},f.prototype.toJSON=function(){return{type:"Buffer",data:Array.prototype.slice.call(this._arr||this,0)}};function P(c,a,o){return a===0&&o===c.length?n.fromByteArray(c):n.fromByteArray(c.slice(a,o))}function R(c,a,o){o=Math.min(c.length,o);const h=[];let p=a;for(;p<o;){const y=c[p];let S=null,W=y>239?4:y>223?3:y>191?2:1;if(p+W<=o){let ue,oe,de,re;switch(W){case 1:y<128&&(S=y);break;case 2:ue=c[p+1],(ue&192)===128&&(re=(y&31)<<6|ue&63,re>127&&(S=re));break;case 3:ue=c[p+1],oe=c[p+2],(ue&192)===128&&(oe&192)===128&&(re=(y&15)<<12|(ue&63)<<6|oe&63,re>2047&&(re<55296||re>57343)&&(S=re));break;case 4:ue=c[p+1],oe=c[p+2],de=c[p+3],(ue&192)===128&&(oe&192)===128&&(de&192)===128&&(re=(y&15)<<18|(ue&63)<<12|(oe&63)<<6|de&63,re>65535&&re<1114112&&(S=re))}}S===null?(S=65533,W=1):S>65535&&(S-=65536,h.push(S>>>10&1023|55296),S=56320|S&1023),h.push(S),p+=W}return O(h)}const U=4096;function O(c){const a=c.length;if(a<=U)return String.fromCharCode.apply(String,c);let o="",h=0;for(;h<a;)o+=String.fromCharCode.apply(String,c.slice(h,h+=U));return o}function T(c,a,o){let h="";o=Math.min(c.length,o);for(let p=a;p<o;++p)h+=String.fromCharCode(c[p]&127);return h}function Q(c,a,o){let h="";o=Math.min(c.length,o);for(let p=a;p<o;++p)h+=String.fromCharCode(c[p]);return h}function ee(c,a,o){const h=c.length;(!a||a<0)&&(a=0),(!o||o<0||o>h)&&(o=h);let p="";for(let y=a;y<o;++y)p+=Qa[c[y]];return p}function Ce(c,a,o){const h=c.slice(a,o);let p="";for(let y=0;y<h.length-1;y+=2)p+=String.fromCharCode(h[y]+h[y+1]*256);return p}f.prototype.slice=function(a,o){const h=this.length;a=~~a,o=o===void 0?h:~~o,a<0?(a+=h,a<0&&(a=0)):a>h&&(a=h),o<0?(o+=h,o<0&&(o=0)):o>h&&(o=h),o<a&&(o=a);const p=this.subarray(a,o);return Object.setPrototypeOf(p,f.prototype),p};function ne(c,a,o){if(c%1!==0||c<0)throw new RangeError("offset is not uint");if(c+a>o)throw new RangeError("Trying to access beyond buffer length")}f.prototype.readUintLE=f.prototype.readUIntLE=function(a,o,h){a=a>>>0,o=o>>>0,h||ne(a,o,this.length);let p=this[a],y=1,S=0;for(;++S<o&&(y*=256);)p+=this[a+S]*y;return p},f.prototype.readUintBE=f.prototype.readUIntBE=function(a,o,h){a=a>>>0,o=o>>>0,h||ne(a,o,this.length);let p=this[a+--o],y=1;for(;o>0&&(y*=256);)p+=this[a+--o]*y;return p},f.prototype.readUint8=f.prototype.readUInt8=function(a,o){return a=a>>>0,o||ne(a,1,this.length),this[a]},f.prototype.readUint16LE=f.prototype.readUInt16LE=function(a,o){return a=a>>>0,o||ne(a,2,this.length),this[a]|this[a+1]<<8},f.prototype.readUint16BE=f.prototype.readUInt16BE=function(a,o){return a=a>>>0,o||ne(a,2,this.length),this[a]<<8|this[a+1]},f.prototype.readUint32LE=f.prototype.readUInt32LE=function(a,o){return a=a>>>0,o||ne(a,4,this.length),(this[a]|this[a+1]<<8|this[a+2]<<16)+this[a+3]*16777216},f.prototype.readUint32BE=f.prototype.readUInt32BE=function(a,o){return a=a>>>0,o||ne(a,4,this.length),this[a]*16777216+(this[a+1]<<16|this[a+2]<<8|this[a+3])},f.prototype.readBigUInt64LE=$e(function(a){a=a>>>0,mt(a,"offset");const o=this[a],h=this[a+7];(o===void 0||h===void 0)&&Tt(a,this.length-8);const p=o+this[++a]*2**8+this[++a]*2**16+this[++a]*2**24,y=this[++a]+this[++a]*2**8+this[++a]*2**16+h*2**24;return BigInt(p)+(BigInt(y)<<BigInt(32))}),f.prototype.readBigUInt64BE=$e(function(a){a=a>>>0,mt(a,"offset");const o=this[a],h=this[a+7];(o===void 0||h===void 0)&&Tt(a,this.length-8);const p=o*2**24+this[++a]*2**16+this[++a]*2**8+this[++a],y=this[++a]*2**24+this[++a]*2**16+this[++a]*2**8+h;return(BigInt(p)<<BigInt(32))+BigInt(y)}),f.prototype.readIntLE=function(a,o,h){a=a>>>0,o=o>>>0,h||ne(a,o,this.length);let p=this[a],y=1,S=0;for(;++S<o&&(y*=256);)p+=this[a+S]*y;return y*=128,p>=y&&(p-=Math.pow(2,8*o)),p},f.prototype.readIntBE=function(a,o,h){a=a>>>0,o=o>>>0,h||ne(a,o,this.length);let p=o,y=1,S=this[a+--p];for(;p>0&&(y*=256);)S+=this[a+--p]*y;return y*=128,S>=y&&(S-=Math.pow(2,8*o)),S},f.prototype.readInt8=function(a,o){return a=a>>>0,o||ne(a,1,this.length),this[a]&128?(255-this[a]+1)*-1:this[a]},f.prototype.readInt16LE=function(a,o){a=a>>>0,o||ne(a,2,this.length);const h=this[a]|this[a+1]<<8;return h&32768?h|4294901760:h},f.prototype.readInt16BE=function(a,o){a=a>>>0,o||ne(a,2,this.length);const h=this[a+1]|this[a]<<8;return h&32768?h|4294901760:h},f.prototype.readInt32LE=function(a,o){return a=a>>>0,o||ne(a,4,this.length),this[a]|this[a+1]<<8|this[a+2]<<16|this[a+3]<<24},f.prototype.readInt32BE=function(a,o){return a=a>>>0,o||ne(a,4,this.length),this[a]<<24|this[a+1]<<16|this[a+2]<<8|this[a+3]},f.prototype.readBigInt64LE=$e(function(a){a=a>>>0,mt(a,"offset");const o=this[a],h=this[a+7];(o===void 0||h===void 0)&&Tt(a,this.length-8);const p=this[a+4]+this[a+5]*2**8+this[a+6]*2**16+(h<<24);return(BigInt(p)<<BigInt(32))+BigInt(o+this[++a]*2**8+this[++a]*2**16+this[++a]*2**24)}),f.prototype.readBigInt64BE=$e(function(a){a=a>>>0,mt(a,"offset");const o=this[a],h=this[a+7];(o===void 0||h===void 0)&&Tt(a,this.length-8);const p=(o<<24)+this[++a]*2**16+this[++a]*2**8+this[++a];return(BigInt(p)<<BigInt(32))+BigInt(this[++a]*2**24+this[++a]*2**16+this[++a]*2**8+h)}),f.prototype.readFloatLE=function(a,o){return a=a>>>0,o||ne(a,4,this.length),t.read(this,a,!0,23,4)},f.prototype.readFloatBE=function(a,o){return a=a>>>0,o||ne(a,4,this.length),t.read(this,a,!1,23,4)},f.prototype.readDoubleLE=function(a,o){return a=a>>>0,o||ne(a,8,this.length),t.read(this,a,!0,52,8)},f.prototype.readDoubleBE=function(a,o){return a=a>>>0,o||ne(a,8,this.length),t.read(this,a,!1,52,8)};function _e(c,a,o,h,p,y){if(!f.isBuffer(c))throw new TypeError('"buffer" argument must be a Buffer instance');if(a>p||a<y)throw new RangeError('"value" argument is out of bounds');if(o+h>c.length)throw new RangeError("Index out of range")}f.prototype.writeUintLE=f.prototype.writeUIntLE=function(a,o,h,p){if(a=+a,o=o>>>0,h=h>>>0,!p){const W=Math.pow(2,8*h)-1;_e(this,a,o,h,W,0)}let y=1,S=0;for(this[o]=a&255;++S<h&&(y*=256);)this[o+S]=a/y&255;return o+h},f.prototype.writeUintBE=f.prototype.writeUIntBE=function(a,o,h,p){if(a=+a,o=o>>>0,h=h>>>0,!p){const W=Math.pow(2,8*h)-1;_e(this,a,o,h,W,0)}let y=h-1,S=1;for(this[o+y]=a&255;--y>=0&&(S*=256);)this[o+y]=a/S&255;return o+h},f.prototype.writeUint8=f.prototype.writeUInt8=function(a,o,h){return a=+a,o=o>>>0,h||_e(this,a,o,1,255,0),this[o]=a&255,o+1},f.prototype.writeUint16LE=f.prototype.writeUInt16LE=function(a,o,h){return a=+a,o=o>>>0,h||_e(this,a,o,2,65535,0),this[o]=a&255,this[o+1]=a>>>8,o+2},f.prototype.writeUint16BE=f.prototype.writeUInt16BE=function(a,o,h){return a=+a,o=o>>>0,h||_e(this,a,o,2,65535,0),this[o]=a>>>8,this[o+1]=a&255,o+2},f.prototype.writeUint32LE=f.prototype.writeUInt32LE=function(a,o,h){return a=+a,o=o>>>0,h||_e(this,a,o,4,4294967295,0),this[o+3]=a>>>24,this[o+2]=a>>>16,this[o+1]=a>>>8,this[o]=a&255,o+4},f.prototype.writeUint32BE=f.prototype.writeUInt32BE=function(a,o,h){return a=+a,o=o>>>0,h||_e(this,a,o,4,4294967295,0),this[o]=a>>>24,this[o+1]=a>>>16,this[o+2]=a>>>8,this[o+3]=a&255,o+4};function li(c,a,o,h,p){_i(a,h,p,c,o,7);let y=Number(a&BigInt(4294967295));c[o++]=y,y=y>>8,c[o++]=y,y=y>>8,c[o++]=y,y=y>>8,c[o++]=y;let S=Number(a>>BigInt(32)&BigInt(4294967295));return c[o++]=S,S=S>>8,c[o++]=S,S=S>>8,c[o++]=S,S=S>>8,c[o++]=S,o}function fi(c,a,o,h,p){_i(a,h,p,c,o,7);let y=Number(a&BigInt(4294967295));c[o+7]=y,y=y>>8,c[o+6]=y,y=y>>8,c[o+5]=y,y=y>>8,c[o+4]=y;let S=Number(a>>BigInt(32)&BigInt(4294967295));return c[o+3]=S,S=S>>8,c[o+2]=S,S=S>>8,c[o+1]=S,S=S>>8,c[o]=S,o+8}f.prototype.writeBigUInt64LE=$e(function(a,o=0){return li(this,a,o,BigInt(0),BigInt("0xffffffffffffffff"))}),f.prototype.writeBigUInt64BE=$e(function(a,o=0){return fi(this,a,o,BigInt(0),BigInt("0xffffffffffffffff"))}),f.prototype.writeIntLE=function(a,o,h,p){if(a=+a,o=o>>>0,!p){const ue=Math.pow(2,8*h-1);_e(this,a,o,h,ue-1,-ue)}let y=0,S=1,W=0;for(this[o]=a&255;++y<h&&(S*=256);)a<0&&W===0&&this[o+y-1]!==0&&(W=1),this[o+y]=(a/S>>0)-W&255;return o+h},f.prototype.writeIntBE=function(a,o,h,p){if(a=+a,o=o>>>0,!p){const ue=Math.pow(2,8*h-1);_e(this,a,o,h,ue-1,-ue)}let y=h-1,S=1,W=0;for(this[o+y]=a&255;--y>=0&&(S*=256);)a<0&&W===0&&this[o+y+1]!==0&&(W=1),this[o+y]=(a/S>>0)-W&255;return o+h},f.prototype.writeInt8=function(a,o,h){return a=+a,o=o>>>0,h||_e(this,a,o,1,127,-128),a<0&&(a=255+a+1),this[o]=a&255,o+1},f.prototype.writeInt16LE=function(a,o,h){return a=+a,o=o>>>0,h||_e(this,a,o,2,32767,-32768),this[o]=a&255,this[o+1]=a>>>8,o+2},f.prototype.writeInt16BE=function(a,o,h){return a=+a,o=o>>>0,h||_e(this,a,o,2,32767,-32768),this[o]=a>>>8,this[o+1]=a&255,o+2},f.prototype.writeInt32LE=function(a,o,h){return a=+a,o=o>>>0,h||_e(this,a,o,4,2147483647,-2147483648),this[o]=a&255,this[o+1]=a>>>8,this[o+2]=a>>>16,this[o+3]=a>>>24,o+4},f.prototype.writeInt32BE=function(a,o,h){return a=+a,o=o>>>0,h||_e(this,a,o,4,2147483647,-2147483648),a<0&&(a=4294967295+a+1),this[o]=a>>>24,this[o+1]=a>>>16,this[o+2]=a>>>8,this[o+3]=a&255,o+4},f.prototype.writeBigInt64LE=$e(function(a,o=0){return li(this,a,o,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))}),f.prototype.writeBigInt64BE=$e(function(a,o=0){return fi(this,a,o,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))});function ci(c,a,o,h,p,y){if(o+h>c.length)throw new RangeError("Index out of range");if(o<0)throw new RangeError("Index out of range")}function ui(c,a,o,h,p){return a=+a,o=o>>>0,p||ci(c,a,o,4),t.write(c,a,o,h,23,4),o+4}f.prototype.writeFloatLE=function(a,o,h){return ui(this,a,o,!0,h)},f.prototype.writeFloatBE=function(a,o,h){return ui(this,a,o,!1,h)};function di(c,a,o,h,p){return a=+a,o=o>>>0,p||ci(c,a,o,8),t.write(c,a,o,h,52,8),o+8}f.prototype.writeDoubleLE=function(a,o,h){return di(this,a,o,!0,h)},f.prototype.writeDoubleBE=function(a,o,h){return di(this,a,o,!1,h)},f.prototype.copy=function(a,o,h,p){if(!f.isBuffer(a))throw new TypeError("argument should be a Buffer");if(h||(h=0),!p&&p!==0&&(p=this.length),o>=a.length&&(o=a.length),o||(o=0),p>0&&p<h&&(p=h),p===h||a.length===0||this.length===0)return 0;if(o<0)throw new RangeError("targetStart out of bounds");if(h<0||h>=this.length)throw new RangeError("Index out of range");if(p<0)throw new RangeError("sourceEnd out of bounds");p>this.length&&(p=this.length),a.length-o<p-h&&(p=a.length-o+h);const y=p-h;return this===a&&typeof s.prototype.copyWithin=="function"?this.copyWithin(o,h,p):s.prototype.set.call(a,this.subarray(h,p),o),y},f.prototype.fill=function(a,o,h,p){if(typeof a=="string"){if(typeof o=="string"?(p=o,o=0,h=this.length):typeof h=="string"&&(p=h,h=this.length),p!==void 0&&typeof p!="string")throw new TypeError("encoding must be a string");if(typeof p=="string"&&!f.isEncoding(p))throw new TypeError("Unknown encoding: "+p);if(a.length===1){const S=a.charCodeAt(0);(p==="utf8"&&S<128||p==="latin1")&&(a=S)}}else typeof a=="number"?a=a&255:typeof a=="boolean"&&(a=Number(a));if(o<0||this.length<o||this.length<h)throw new RangeError("Out of range index");if(h<=o)return this;o=o>>>0,h=h===void 0?this.length:h>>>0,a||(a=0);let y;if(typeof a=="number")for(y=o;y<h;++y)this[y]=a;else{const S=f.isBuffer(a)?a:f.from(a,p),W=S.length;if(W===0)throw new TypeError('The value "'+a+'" is invalid for argument "value"');for(y=0;y<h-o;++y)this[y+o]=S[y%W]}return this};const pt={};function Wn(c,a,o){pt[c]=class extends o{constructor(){super(),Object.defineProperty(this,"message",{value:a.apply(this,arguments),writable:!0,configurable:!0}),this.name=`${this.name} [${c}]`,this.stack,delete this.name}get code(){return c}set code(p){Object.defineProperty(this,"code",{configurable:!0,enumerable:!0,value:p,writable:!0})}toString(){return`${this.name} [${c}]: ${this.message}`}}}Wn("ERR_BUFFER_OUT_OF_BOUNDS",function(c){return c?`${c} is outside of buffer bounds`:"Attempt to access memory outside buffer bounds"},RangeError),Wn("ERR_INVALID_ARG_TYPE",function(c,a){return`The "${c}" argument must be of type number. Received type ${typeof a}`},TypeError),Wn("ERR_OUT_OF_RANGE",function(c,a,o){let h=`The value of "${c}" is out of range.`,p=o;return Number.isInteger(o)&&Math.abs(o)>2**32?p=hi(String(o)):typeof o=="bigint"&&(p=String(o),(o>BigInt(2)**BigInt(32)||o<-(BigInt(2)**BigInt(32)))&&(p=hi(p)),p+="n"),h+=` It must be ${a}. Received ${p}`,h},RangeError);function hi(c){let a="",o=c.length;const h=c[0]==="-"?1:0;for(;o>=h+4;o-=3)a=`_${c.slice(o-3,o)}${a}`;return`${c.slice(0,o)}${a}`}function ja(c,a,o){mt(a,"offset"),(c[a]===void 0||c[a+o]===void 0)&&Tt(a,c.length-(o+1))}function _i(c,a,o,h,p,y){if(c>o||c<a){const S=typeof a=="bigint"?"n":"";let W;throw a===0||a===BigInt(0)?W=`>= 0${S} and < 2${S} ** ${(y+1)*8}${S}`:W=`>= -(2${S} ** ${(y+1)*8-1}${S}) and < 2 ** ${(y+1)*8-1}${S}`,new pt.ERR_OUT_OF_RANGE("value",W,c)}ja(h,p,y)}function mt(c,a){if(typeof c!="number")throw new pt.ERR_INVALID_ARG_TYPE(a,"number",c)}function Tt(c,a,o){throw Math.floor(c)!==c?(mt(c,o),new pt.ERR_OUT_OF_RANGE("offset","an integer",c)):a<0?new pt.ERR_BUFFER_OUT_OF_BOUNDS:new pt.ERR_OUT_OF_RANGE("offset",`>= 0 and <= ${a}`,c)}const Za=/[^+/0-9A-Za-z-_]/g;function Ya(c){if(c=c.split("=")[0],c=c.trim().replace(Za,""),c.length<2)return"";for(;c.length%4!==0;)c=c+"=";return c}function jn(c,a){a=a||1/0;let o;const h=c.length;let p=null;const y=[];for(let S=0;S<h;++S){if(o=c.charCodeAt(S),o>55295&&o<57344){if(!p){if(o>56319){(a-=3)>-1&&y.push(239,191,189);continue}else if(S+1===h){(a-=3)>-1&&y.push(239,191,189);continue}p=o;continue}if(o<56320){(a-=3)>-1&&y.push(239,191,189),p=o;continue}o=(p-55296<<10|o-56320)+65536}else p&&(a-=3)>-1&&y.push(239,191,189);if(p=null,o<128){if((a-=1)<0)break;y.push(o)}else if(o<2048){if((a-=2)<0)break;y.push(o>>6|192,o&63|128)}else if(o<65536){if((a-=3)<0)break;y.push(o>>12|224,o>>6&63|128,o&63|128)}else if(o<1114112){if((a-=4)<0)break;y.push(o>>18|240,o>>12&63|128,o>>6&63|128,o&63|128)}else throw new Error("Invalid code point")}return y}function Xa(c){const a=[];for(let o=0;o<c.length;++o)a.push(c.charCodeAt(o)&255);return a}function Ja(c,a){let o,h,p;const y=[];for(let S=0;S<c.length&&!((a-=2)<0);++S)o=c.charCodeAt(S),h=o>>8,p=o%256,y.push(p),y.push(h);return y}function pi(c){return n.toByteArray(Ya(c))}function _n(c,a,o,h){let p;for(p=0;p<h&&!(p+o>=a.length||p>=c.length);++p)a[p+o]=c[p];return p}function Be(c,a){return c instanceof a||c!=null&&c.constructor!=null&&c.constructor.name!=null&&c.constructor.name===a.name}function Zn(c){return c!==c}const Qa=function(){const c="0123456789abcdef",a=new Array(256);for(let o=0;o<16;++o){const h=o*16;for(let p=0;p<16;++p)a[h+p]=c[o]+c[p]}return a}();function $e(c){return typeof BigInt>"u"?eo:c}function eo(){throw new Error("BigInt not supported")}})(Bs);const Ve=Bs.Buffer;function Is(e){if(typeof Ve<"u")return Ve.from(e,"base64");if(typeof atob=="function")return Uint8Array.from(atob(e),n=>n.charCodeAt(0));throw new Error("No implementation found for base64 decoding.")}/*! pako 2.2.0 https://github.com/nodeca/pako @license (MIT AND Zlib) */const To=4,yi=0,xi=1,Do=2;function zt(e){let n=e.length;for(;--n>=0;)e[n]=0}const Uo=0,Hs=1,Oo=2,Mo=3,qo=258,Lr=29,an=256,Xt=an+1+Lr,vt=30,Nr=19,Ts=2*Xt+1,at=15,er=16,Vo=7,$r=256,Ds=16,Us=17,Os=18,Er=new Uint8Array([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0]),An=new Uint8Array([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13]),Go=new Uint8Array([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7]),Ms=new Uint8Array([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Lo=512,Le=new Array((Xt+2)*2);zt(Le);const jt=new Array(vt*2);zt(jt);const Jt=new Array(Lo);zt(Jt);const Qt=new Array(qo-Mo+1);zt(Qt);const Kr=new Array(Lr);zt(Kr);const In=new Array(vt);zt(In);function tr(e,n,t,r,i){this.static_tree=e,this.extra_bits=n,this.extra_base=t,this.elems=r,this.max_length=i,this.has_stree=e&&e.length}let qs,Vs,Gs;function nr(e,n){this.dyn_tree=e,this.max_code=0,this.stat_desc=n}const Ls=e=>e<256?Jt[e]:Jt[256+(e>>>7)],en=(e,n)=>{e.pending_buf[e.pending++]=n&255,e.pending_buf[e.pending++]=n>>>8&255},xe=(e,n,t)=>{e.bi_valid>er-t?(e.bi_buf|=n<<e.bi_valid&65535,en(e,e.bi_buf),e.bi_buf=n>>er-e.bi_valid,e.bi_valid+=t-er):(e.bi_buf|=n<<e.bi_valid&65535,e.bi_valid+=t)},Te=(e,n,t)=>{xe(e,t[n*2],t[n*2+1])},Ns=(e,n)=>{let t=0;do t|=e&1,e>>>=1,t<<=1;while(--n>0);return t>>>1},No=e=>{e.bi_valid===16?(en(e,e.bi_buf),e.bi_buf=0,e.bi_valid=0):e.bi_valid>=8&&(e.pending_buf[e.pending++]=e.bi_buf&255,e.bi_buf>>=8,e.bi_valid-=8)},$o=(e,n)=>{const t=n.dyn_tree,r=n.max_code,i=n.stat_desc.static_tree,s=n.stat_desc.has_stree,l=n.stat_desc.extra_bits,u=n.stat_desc.extra_base,_=n.stat_desc.max_length;let d,f,v,k,x,z,M=0;for(k=0;k<=at;k++)e.bl_count[k]=0;for(t[e.heap[e.heap_max]*2+1]=0,d=e.heap_max+1;d<Ts;d++)f=e.heap[d],k=t[t[f*2+1]*2+1]+1,k>_&&(k=_,M++),t[f*2+1]=k,!(f>r)&&(e.bl_count[k]++,x=0,f>=u&&(x=l[f-u]),z=t[f*2],e.opt_len+=z*(k+x),s&&(e.static_len+=z*(i[f*2+1]+x)));if(M!==0){do{for(k=_-1;e.bl_count[k]===0;)k--;e.bl_count[k]--,e.bl_count[k+1]+=2,e.bl_count[_]--,M-=2}while(M>0);for(k=_;k!==0;k--)for(f=e.bl_count[k];f!==0;)v=e.heap[--d],!(v>r)&&(t[v*2+1]!==k&&(e.opt_len+=(k-t[v*2+1])*t[v*2],t[v*2+1]=k),f--)}},$s=(e,n,t)=>{const r=new Array(at+1);let i=0,s,l;for(s=1;s<=at;s++)i=i+t[s-1]<<1,r[s]=i;for(l=0;l<=n;l++){let u=e[l*2+1];u!==0&&(e[l*2]=Ns(r[u]++,u))}},Ko=()=>{let e,n,t,r,i;const s=new Array(at+1);for(t=0,r=0;r<Lr-1;r++)for(Kr[r]=t,e=0;e<1<<Er[r];e++)Qt[t++]=r;for(Qt[t-1]=r,i=0,r=0;r<16;r++)for(In[r]=i,e=0;e<1<<An[r];e++)Jt[i++]=r;for(i>>=7;r<vt;r++)for(In[r]=i<<7,e=0;e<1<<An[r]-7;e++)Jt[256+i++]=r;for(n=0;n<=at;n++)s[n]=0;for(e=0;e<=143;)Le[e*2+1]=8,e++,s[8]++;for(;e<=255;)Le[e*2+1]=9,e++,s[9]++;for(;e<=279;)Le[e*2+1]=7,e++,s[7]++;for(;e<=287;)Le[e*2+1]=8,e++,s[8]++;for($s(Le,Xt+1,s),e=0;e<vt;e++)jt[e*2+1]=5,jt[e*2]=Ns(e,5);qs=new tr(Le,Er,an+1,Xt,at),Vs=new tr(jt,An,0,vt,at),Gs=new tr(new Array(0),Go,0,Nr,Vo)},Ks=e=>{let n;for(n=0;n<Xt;n++)e.dyn_ltree[n*2]=0;for(n=0;n<vt;n++)e.dyn_dtree[n*2]=0;for(n=0;n<Nr;n++)e.bl_tree[n*2]=0;e.dyn_ltree[$r*2]=1,e.opt_len=e.static_len=0,e.sym_next=e.matches=0},Ws=e=>{e.bi_valid>8?en(e,e.bi_buf):e.bi_valid>0&&(e.pending_buf[e.pending++]=e.bi_buf),e.bi_buf=0,e.bi_valid=0},Ei=(e,n,t,r)=>{const i=n*2,s=t*2;return e[i]<e[s]||e[i]===e[s]&&r[n]<=r[t]},rr=(e,n,t)=>{const r=e.heap[t];let i=t<<1;for(;i<=e.heap_len&&(i<e.heap_len&&Ei(n,e.heap[i+1],e.heap[i],e.depth)&&i++,!Ei(n,r,e.heap[i],e.depth));)e.heap[t]=e.heap[i],t=i,i<<=1;e.heap[t]=r},ki=(e,n,t)=>{let r,i,s=0,l,u;if(e.sym_next!==0)do r=e.pending_buf[e.sym_buf+s++]&255,r+=(e.pending_buf[e.sym_buf+s++]&255)<<8,i=e.pending_buf[e.sym_buf+s++],r===0?Te(e,i,n):(l=Qt[i],Te(e,l+an+1,n),u=Er[l],u!==0&&(i-=Kr[l],xe(e,i,u)),r--,l=Ls(r),Te(e,l,t),u=An[l],u!==0&&(r-=In[l],xe(e,r,u)));while(s<e.sym_next);Te(e,$r,n)},kr=(e,n)=>{const t=n.dyn_tree,r=n.stat_desc.static_tree,i=n.stat_desc.has_stree,s=n.stat_desc.elems;let l,u,_=-1,d;for(e.heap_len=0,e.heap_max=Ts,l=0;l<s;l++)t[l*2]!==0?(e.heap[++e.heap_len]=_=l,e.depth[l]=0):t[l*2+1]=0;for(;e.heap_len<2;)d=e.heap[++e.heap_len]=_<2?++_:0,t[d*2]=1,e.depth[d]=0,e.opt_len--,i&&(e.static_len-=r[d*2+1]);for(n.max_code=_,l=e.heap_len>>1;l>=1;l--)rr(e,t,l);d=s;do l=e.heap[1],e.heap[1]=e.heap[e.heap_len--],rr(e,t,1),u=e.heap[1],e.heap[--e.heap_max]=l,e.heap[--e.heap_max]=u,t[d*2]=t[l*2]+t[u*2],e.depth[d]=(e.depth[l]>=e.depth[u]?e.depth[l]:e.depth[u])+1,t[l*2+1]=t[u*2+1]=d,e.heap[1]=d++,rr(e,t,1);while(e.heap_len>=2);e.heap[--e.heap_max]=e.heap[1],$o(e,n),$s(t,_,e.bl_count)},Si=(e,n,t)=>{let r,i=-1,s,l=n[0*2+1],u=0,_=7,d=4;for(l===0&&(_=138,d=3),n[(t+1)*2+1]=65535,r=0;r<=t;r++)s=l,l=n[(r+1)*2+1],!(++u<_&&s===l)&&(u<d?e.bl_tree[s*2]+=u:s!==0?(s!==i&&e.bl_tree[s*2]++,e.bl_tree[Ds*2]++):u<=10?e.bl_tree[Us*2]++:e.bl_tree[Os*2]++,u=0,i=s,l===0?(_=138,d=3):s===l?(_=6,d=3):(_=7,d=4))},vi=(e,n,t)=>{let r,i=-1,s,l=n[0*2+1],u=0,_=7,d=4;for(l===0&&(_=138,d=3),r=0;r<=t;r++)if(s=l,l=n[(r+1)*2+1],!(++u<_&&s===l)){if(u<d)do Te(e,s,e.bl_tree);while(--u!==0);else s!==0?(s!==i&&(Te(e,s,e.bl_tree),u--),Te(e,Ds,e.bl_tree),xe(e,u-3,2)):u<=10?(Te(e,Us,e.bl_tree),xe(e,u-3,3)):(Te(e,Os,e.bl_tree),xe(e,u-11,7));u=0,i=s,l===0?(_=138,d=3):s===l?(_=6,d=3):(_=7,d=4)}},Wo=e=>{let n;for(Si(e,e.dyn_ltree,e.l_desc.max_code),Si(e,e.dyn_dtree,e.d_desc.max_code),kr(e,e.bl_desc),n=Nr-1;n>=3&&e.bl_tree[Ms[n]*2+1]===0;n--);return e.opt_len+=3*(n+1)+5+5+4,n},jo=(e,n,t,r)=>{let i;for(xe(e,n-257,5),xe(e,t-1,5),xe(e,r-4,4),i=0;i<r;i++)xe(e,e.bl_tree[Ms[i]*2+1],3);vi(e,e.dyn_ltree,n-1),vi(e,e.dyn_dtree,t-1)},Zo=e=>{let n=4093624447,t;for(t=0;t<=31;t++,n>>>=1)if(n&1&&e.dyn_ltree[t*2]!==0)return yi;if(e.dyn_ltree[9*2]!==0||e.dyn_ltree[10*2]!==0||e.dyn_ltree[13*2]!==0)return xi;for(t=32;t<an;t++)if(e.dyn_ltree[t*2]!==0)return xi;return yi};let Ci=!1;const Yo=e=>{Ci||(Ko(),Ci=!0),e.l_desc=new nr(e.dyn_ltree,qs),e.d_desc=new nr(e.dyn_dtree,Vs),e.bl_desc=new nr(e.bl_tree,Gs),e.bi_buf=0,e.bi_valid=0,Ks(e)},js=(e,n,t,r)=>{xe(e,(Uo<<1)+(r?1:0),3),Ws(e),en(e,t),en(e,~t),t&&e.pending_buf.set(e.window.subarray(n,n+t),e.pending),e.pending+=t},Xo=e=>{xe(e,Hs<<1,3),Te(e,$r,Le),No(e)},Jo=(e,n,t,r)=>{let i,s,l=0;e.level>0?(e.strm.data_type===Do&&(e.strm.data_type=Zo(e)),kr(e,e.l_desc),kr(e,e.d_desc),l=Wo(e),i=e.opt_len+3+7>>>3,s=e.static_len+3+7>>>3,s<=i&&(i=s)):i=s=t+5,t+4<=i&&n!==-1?js(e,n,t,r):e.strategy===To||s===i?(xe(e,(Hs<<1)+(r?1:0),3),ki(e,Le,jt)):(xe(e,(Oo<<1)+(r?1:0),3),jo(e,e.l_desc.max_code+1,e.d_desc.max_code+1,l+1),ki(e,e.dyn_ltree,e.dyn_dtree)),Ks(e),r&&Ws(e)},Qo=(e,n,t)=>(e.pending_buf[e.sym_buf+e.sym_next++]=n,e.pending_buf[e.sym_buf+e.sym_next++]=n>>8,e.pending_buf[e.sym_buf+e.sym_next++]=t,n===0?e.dyn_ltree[t*2]++:(e.matches++,n--,e.dyn_ltree[(Qt[t]+an+1)*2]++,e.dyn_dtree[Ls(n)*2]++),e.sym_next===e.sym_end);var el=Yo,tl=js,nl=Jo,rl=Qo,il=Xo,sl={_tr_init:el,_tr_stored_block:tl,_tr_flush_block:nl,_tr_tally:rl,_tr_align:il};const al=(e,n,t,r)=>{let i=e&65535|0,s=e>>>16&65535|0,l=0;for(;t!==0;){l=t>2e3?2e3:t,t-=l;do i=i+n[r++]|0,s=s+i|0;while(--l);i%=65521,s%=65521}return i|s<<16|0};var tn=al;const ol=()=>{let e,n=[];for(var t=0;t<256;t++){e=t;for(var r=0;r<8;r++)e=e&1?3988292384^e>>>1:e>>>1;n[t]=e}return n},ll=new Uint32Array(ol()),fl=(e,n,t,r)=>{const i=ll,s=r+t;e^=-1;for(let l=r;l<s;l++)e=e>>>8^i[(e^n[l])&255];return e^-1};var me=fl,ct={2:"need dictionary",1:"stream end",0:"","-1":"file error","-2":"stream error","-3":"data error","-4":"insufficient memory","-5":"buffer error","-6":"incompatible version"},on={Z_NO_FLUSH:0,Z_PARTIAL_FLUSH:1,Z_SYNC_FLUSH:2,Z_FULL_FLUSH:3,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_ERRNO:-1,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_MEM_ERROR:-4,Z_BUF_ERROR:-5,Z_NO_COMPRESSION:0,Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRESSION:-1,Z_FILTERED:1,Z_HUFFMAN_ONLY:2,Z_RLE:3,Z_FIXED:4,Z_DEFAULT_STRATEGY:0,Z_BINARY:0,Z_TEXT:1,Z_UNKNOWN:2,Z_DEFLATED:8};const{_tr_init:cl,_tr_stored_block:Sr,_tr_flush_block:ul,_tr_tally:Xe,_tr_align:dl}=sl,{Z_NO_FLUSH:Je,Z_PARTIAL_FLUSH:hl,Z_FULL_FLUSH:_l,Z_FINISH:Ae,Z_BLOCK:Ri,Z_OK:we,Z_STREAM_END:Pi,Z_STREAM_ERROR:Oe,Z_DATA_ERROR:pl,Z_BUF_ERROR:ir,Z_DEFAULT_COMPRESSION:ml,Z_FILTERED:bl,Z_HUFFMAN_ONLY:mn,Z_RLE:wl,Z_FIXED:gl,Z_DEFAULT_STRATEGY:yl,Z_UNKNOWN:xl,Z_DEFLATED:Vn}=on,El=9,kl=15,Sl=8,vl=29,Cl=256,vr=Cl+1+vl,Rl=30,Pl=19,Al=2*vr+1,Fl=15,X=3,Ze=258,Me=Ze+X+1,Bl=32,Pt=42,Wr=57,Cr=69,Rr=73,Pr=91,Ar=103,ot=113,Nt=666,ye=1,It=2,ut=3,Ht=4,zl=3,lt=(e,n)=>(e.msg=ct[n],n),Ai=e=>e*2-(e>4?9:0),je=e=>{let n=e.length;for(;--n>=0;)e[n]=0},Il=e=>{let n,t,r,i=e.w_size;n=e.hash_size,r=n;do t=e.head[--r],e.head[r]=t>=i?t-i:0;while(--n);n=i,r=n;do t=e.prev[--r],e.prev[r]=t>=i?t-i:0;while(--n)};let jr=(e,n,t)=>(n<<e.hash_shift^t)&e.hash_mask;const dt=(e,n)=>{let t;if(e.legacy_hash)t=e.ins_h=jr(e,e.ins_h,e.window[n+X-1]);else{const i=e.window,s=i[n]|i[n+1]<<8|i[n+2]<<16|i[n+3]<<24;t=e.ins_h=Math.imul(s,66521)+66521>>>16&e.hash_mask}const r=e.prev[n&e.w_mask]=e.head[t];return e.head[t]=n,r},ke=e=>{const n=e.state;let t=n.pending;t>e.avail_out&&(t=e.avail_out),t!==0&&(e.output.set(n.pending_buf.subarray(n.pending_out,n.pending_out+t),e.next_out),e.next_out+=t,n.pending_out+=t,e.total_out+=t,e.avail_out-=t,n.pending-=t,n.pending===0&&(n.pending_out=0))},Se=(e,n)=>{ul(e,e.block_start>=0?e.block_start:-1,e.strstart-e.block_start,n),e.block_start=e.strstart,ke(e.strm)},J=(e,n)=>{e.pending_buf[e.pending++]=n},Ot=(e,n)=>{e.pending_buf[e.pending++]=n>>>8&255,e.pending_buf[e.pending++]=n&255},Fr=(e,n,t,r)=>{let i=e.avail_in;return i>r&&(i=r),i===0?0:(e.avail_in-=i,n.set(e.input.subarray(e.next_in,e.next_in+i),t),e.state.wrap===1?e.adler=tn(e.adler,n,i,t):e.state.wrap===2&&(e.adler=me(e.adler,n,i,t)),e.next_in+=i,e.total_in+=i,i)},Zs=(e,n)=>{let t=e.max_chain_length,r=e.strstart,i,s,l=e.prev_length,u=e.nice_match;const _=e.strstart>e.w_size-Me?e.strstart-(e.w_size-Me):0,d=e.window,f=e.w_mask,v=e.prev,k=e.strstart+Ze;let x=d[r+l-1],z=d[r+l];e.prev_length>=e.good_match&&(t>>=2),u>e.lookahead&&(u=e.lookahead);do if(i=n,!(d[i+l]!==z||d[i+l-1]!==x||d[i]!==d[r]||d[++i]!==d[r+1])){r+=2,i++;do;while(d[++r]===d[++i]&&d[++r]===d[++i]&&d[++r]===d[++i]&&d[++r]===d[++i]&&d[++r]===d[++i]&&d[++r]===d[++i]&&d[++r]===d[++i]&&d[++r]===d[++i]&&r<k);if(s=Ze-(k-r),r=k-Ze,s>l){if(e.match_start=n,l=s,s>=u)break;x=d[r+l-1],z=d[r+l]}}while((n=v[n&f])>_&&--t!==0);return l<=e.lookahead?l:e.lookahead},At=e=>{const n=e.w_size;let t,r,i;do{if(r=e.window_size-e.lookahead-e.strstart,e.strstart>=n+(n-Me)&&(e.window.set(e.window.subarray(n,n+n-r),0),e.match_start-=n,e.strstart-=n,e.block_start-=n,e.insert>e.strstart&&(e.insert=e.strstart),Il(e),r+=n),e.strm.avail_in===0)break;if(t=Fr(e.strm,e.window,e.strstart+e.lookahead,r),e.lookahead+=t,e.legacy_hash){if(e.lookahead+e.insert>=X)for(i=e.strstart-e.insert,e.ins_h=e.window[i],e.ins_h=jr(e,e.ins_h,e.window[i+1]);e.insert&&(dt(e,i),i++,e.insert--,!(e.lookahead+e.insert<X)););}else if(e.lookahead+e.insert>X)for(i=e.strstart-e.insert;e.insert&&(dt(e,i),i++,e.insert--,!(e.lookahead+e.insert<=X)););}while(e.lookahead<Me&&e.strm.avail_in!==0)},Ys=(e,n)=>{let t=e.pending_buf_size-5>e.w_size?e.w_size:e.pending_buf_size-5,r,i,s,l=0,u=e.strm.avail_in;do{if(r=65535,s=e.bi_valid+42>>3,e.strm.avail_out<s||(s=e.strm.avail_out-s,i=e.strstart-e.block_start,r>i+e.strm.avail_in&&(r=i+e.strm.avail_in),r>s&&(r=s),r<t&&(r===0&&n!==Ae||n===Je||r!==i+e.strm.avail_in)))break;l=n===Ae&&r===i+e.strm.avail_in?1:0,Sr(e,0,0,l),e.pending_buf[e.pending-4]=r,e.pending_buf[e.pending-3]=r>>8,e.pending_buf[e.pending-2]=~r,e.pending_buf[e.pending-1]=~r>>8,ke(e.strm),i&&(i>r&&(i=r),e.strm.output.set(e.window.subarray(e.block_start,e.block_start+i),e.strm.next_out),e.strm.next_out+=i,e.strm.avail_out-=i,e.strm.total_out+=i,e.block_start+=i,r-=i),r&&(Fr(e.strm,e.strm.output,e.strm.next_out,r),e.strm.next_out+=r,e.strm.avail_out-=r,e.strm.total_out+=r)}while(l===0);return u-=e.strm.avail_in,u&&(u>=e.w_size?(e.matches=2,e.window.set(e.strm.input.subarray(e.strm.next_in-e.w_size,e.strm.next_in),0),e.strstart=e.w_size,e.insert=e.strstart):(e.window_size-e.strstart<=u&&(e.strstart-=e.w_size,e.window.set(e.window.subarray(e.w_size,e.w_size+e.strstart),0),e.matches<2&&e.matches++,e.insert>e.strstart&&(e.insert=e.strstart)),e.window.set(e.strm.input.subarray(e.strm.next_in-u,e.strm.next_in),e.strstart),e.strstart+=u,e.insert+=u>e.w_size-e.insert?e.w_size-e.insert:u),e.block_start=e.strstart),e.high_water<e.strstart&&(e.high_water=e.strstart),l?Ht:n!==Je&&n!==Ae&&e.strm.avail_in===0&&e.strstart===e.block_start?It:(s=e.window_size-e.strstart,e.strm.avail_in>s&&e.block_start>=e.w_size&&(e.block_start-=e.w_size,e.strstart-=e.w_size,e.window.set(e.window.subarray(e.w_size,e.w_size+e.strstart),0),e.matches<2&&e.matches++,s+=e.w_size,e.insert>e.strstart&&(e.insert=e.strstart)),s>e.strm.avail_in&&(s=e.strm.avail_in),s&&(Fr(e.strm,e.window,e.strstart,s),e.strstart+=s,e.insert+=s>e.w_size-e.insert?e.w_size-e.insert:s),e.high_water<e.strstart&&(e.high_water=e.strstart),s=e.bi_valid+42>>3,s=e.pending_buf_size-s>65535?65535:e.pending_buf_size-s,t=s>e.w_size?e.w_size:s,i=e.strstart-e.block_start,(i>=t||(i||n===Ae)&&n!==Je&&e.strm.avail_in===0&&i<=s)&&(r=i>s?s:i,l=n===Ae&&e.strm.avail_in===0&&r===i?1:0,Sr(e,e.block_start,r,l),e.block_start+=r,ke(e.strm)),l?ut:ye)},sr=(e,n)=>{let t,r;for(;;){if(e.lookahead<Me){if(At(e),e.lookahead<Me&&n===Je)return ye;if(e.lookahead===0)break}if(t=0,e.lookahead>=X&&(t=dt(e,e.strstart)),t!==0&&e.strstart-t<=e.w_size-Me&&(e.match_length=Zs(e,t)),e.match_length>=X)if(r=Xe(e,e.strstart-e.match_start,e.match_length-X),e.lookahead-=e.match_length,e.match_length<=e.max_lazy_match&&e.lookahead>=X){e.match_length--;do e.strstart++,t=dt(e,e.strstart);while(--e.match_length!==0);e.strstart++}else e.strstart+=e.match_length,e.match_length=0,e.legacy_hash&&(e.ins_h=e.window[e.strstart],e.ins_h=jr(e,e.ins_h,e.window[e.strstart+1]));else r=Xe(e,0,e.window[e.strstart]),e.lookahead--,e.strstart++;if(r&&(Se(e,!1),e.strm.avail_out===0))return ye}return e.insert=e.strstart<X-1?e.strstart:X-1,n===Ae?(Se(e,!0),e.strm.avail_out===0?ut:Ht):e.sym_next&&(Se(e,!1),e.strm.avail_out===0)?ye:It},gt=(e,n)=>{let t,r,i;for(;;){if(e.lookahead<Me){if(At(e),e.lookahead<Me&&n===Je)return ye;if(e.lookahead===0)break}if(t=0,e.lookahead>=X&&(t=dt(e,e.strstart)),e.prev_length=e.match_length,e.prev_match=e.match_start,e.match_length=X-1,t!==0&&e.prev_length<e.max_lazy_match&&e.strstart-t<=e.w_size-Me&&(e.match_length=Zs(e,t),e.match_length<=5&&(e.strategy===bl||e.match_length===X&&e.strstart-e.match_start>4096)&&(e.match_length=X-1)),e.prev_length>=X&&e.match_length<=e.prev_length){i=e.strstart+e.lookahead-X,r=Xe(e,e.strstart-1-e.prev_match,e.prev_length-X),e.lookahead-=e.prev_length-1,e.prev_length-=2;do++e.strstart<=i&&(t=dt(e,e.strstart));while(--e.prev_length!==0);if(e.match_available=0,e.match_length=X-1,e.strstart++,r&&(Se(e,!1),e.strm.avail_out===0))return ye}else if(e.match_available){if(r=Xe(e,0,e.window[e.strstart-1]),r&&Se(e,!1),e.strstart++,e.lookahead--,e.strm.avail_out===0)return ye}else e.match_available=1,e.strstart++,e.lookahead--}return e.match_available&&(r=Xe(e,0,e.window[e.strstart-1]),e.match_available=0),e.insert=e.strstart<X-1?e.strstart:X-1,n===Ae?(Se(e,!0),e.strm.avail_out===0?ut:Ht):e.sym_next&&(Se(e,!1),e.strm.avail_out===0)?ye:It},Hl=(e,n)=>{let t,r,i,s;const l=e.window;for(;;){if(e.lookahead<=Ze){if(At(e),e.lookahead<=Ze&&n===Je)return ye;if(e.lookahead===0)break}if(e.match_length=0,e.lookahead>=X&&e.strstart>0&&(i=e.strstart-1,r=l[i],r===l[++i]&&r===l[++i]&&r===l[++i])){s=e.strstart+Ze;do;while(r===l[++i]&&r===l[++i]&&r===l[++i]&&r===l[++i]&&r===l[++i]&&r===l[++i]&&r===l[++i]&&r===l[++i]&&i<s);e.match_length=Ze-(s-i),e.match_length>e.lookahead&&(e.match_length=e.lookahead)}if(e.match_length>=X?(t=Xe(e,1,e.match_length-X),e.lookahead-=e.match_length,e.strstart+=e.match_length,e.match_length=0):(t=Xe(e,0,e.window[e.strstart]),e.lookahead--,e.strstart++),t&&(Se(e,!1),e.strm.avail_out===0))return ye}return e.insert=0,n===Ae?(Se(e,!0),e.strm.avail_out===0?ut:Ht):e.sym_next&&(Se(e,!1),e.strm.avail_out===0)?ye:It},Tl=(e,n)=>{let t;for(;;){if(e.lookahead===0&&(At(e),e.lookahead===0)){if(n===Je)return ye;break}if(e.match_length=0,t=Xe(e,0,e.window[e.strstart]),e.lookahead--,e.strstart++,t&&(Se(e,!1),e.strm.avail_out===0))return ye}return e.insert=0,n===Ae?(Se(e,!0),e.strm.avail_out===0?ut:Ht):e.sym_next&&(Se(e,!1),e.strm.avail_out===0)?ye:It};function ze(e,n,t,r,i){this.good_length=e,this.max_lazy=n,this.nice_length=t,this.max_chain=r,this.func=i}const $t=[new ze(0,0,0,0,Ys),new ze(4,4,8,4,sr),new ze(4,5,16,8,sr),new ze(4,6,32,32,sr),new ze(4,4,16,16,gt),new ze(8,16,32,32,gt),new ze(8,16,128,128,gt),new ze(8,32,128,256,gt),new ze(32,128,258,1024,gt),new ze(32,258,258,4096,gt)],Dl=e=>{e.window_size=2*e.w_size,je(e.head),e.max_lazy_match=$t[e.level].max_lazy,e.good_match=$t[e.level].good_length,e.nice_match=$t[e.level].nice_length,e.max_chain_length=$t[e.level].max_chain,e.strstart=0,e.block_start=0,e.lookahead=0,e.insert=0,e.match_length=e.prev_length=X-1,e.match_available=0,e.ins_h=0};function Ul(){this.strm=null,this.status=0,this.pending_buf=null,this.pending_buf_size=0,this.pending_out=0,this.pending=0,this.wrap=0,this.gzhead=null,this.gzindex=0,this.method=Vn,this.last_flush=-1,this.w_size=0,this.w_bits=0,this.w_mask=0,this.window=null,this.window_size=0,this.prev=null,this.head=null,this.ins_h=0,this.legacy_hash=0,this.hash_size=0,this.hash_bits=0,this.hash_mask=0,this.hash_shift=0,this.block_start=0,this.match_length=0,this.prev_match=0,this.match_available=0,this.strstart=0,this.match_start=0,this.lookahead=0,this.prev_length=0,this.max_chain_length=0,this.max_lazy_match=0,this.level=0,this.strategy=0,this.good_match=0,this.nice_match=0,this.dyn_ltree=new Uint16Array(Al*2),this.dyn_dtree=new Uint16Array((2*Rl+1)*2),this.bl_tree=new Uint16Array((2*Pl+1)*2),je(this.dyn_ltree),je(this.dyn_dtree),je(this.bl_tree),this.l_desc=null,this.d_desc=null,this.bl_desc=null,this.bl_count=new Uint16Array(Fl+1),this.heap=new Uint16Array(2*vr+1),je(this.heap),this.heap_len=0,this.heap_max=0,this.depth=new Uint16Array(2*vr+1),je(this.depth),this.sym_buf=0,this.lit_bufsize=0,this.sym_next=0,this.sym_end=0,this.opt_len=0,this.static_len=0,this.matches=0,this.insert=0,this.bi_buf=0,this.bi_valid=0}const ln=e=>{if(!e)return 1;const n=e.state;return!n||n.strm!==e||n.status!==Pt&&n.status!==Wr&&n.status!==Cr&&n.status!==Rr&&n.status!==Pr&&n.status!==Ar&&n.status!==ot&&n.status!==Nt?1:0},Xs=e=>{if(ln(e))return lt(e,Oe);e.total_in=e.total_out=0,e.data_type=xl;const n=e.state;return n.pending=0,n.pending_out=0,n.wrap<0&&(n.wrap=-n.wrap),n.status=n.wrap===2?Wr:n.wrap?Pt:ot,e.adler=n.wrap===2?0:1,n.last_flush=-2,cl(n),we},Js=e=>{const n=Xs(e);return n===we&&Dl(e.state),n},Ol=(e,n)=>ln(e)||e.state.wrap!==2?Oe:(e.state.gzhead=n,we),Qs=(e,n,t,r,i,s,l)=>{if(!e)return Oe;let u=1;if(n===ml&&(n=6),r<0?(u=0,r=-r):r>15&&(u=2,r-=16),i<1||i>El||t!==Vn||r<8||r>15||n<0||n>9||s<0||s>gl||r===8&&u!==1)return lt(e,Oe);r===8&&(r=9);const _=new Ul;return e.state=_,_.strm=e,_.status=Pt,_.wrap=u,_.gzhead=null,_.w_bits=r,_.w_size=1<<_.w_bits,_.w_mask=_.w_size-1,_.legacy_hash=l?1:0,_.hash_bits=i+7,!_.legacy_hash&&_.hash_bits<15&&(_.hash_bits=15),_.hash_size=1<<_.hash_bits,_.hash_mask=_.hash_size-1,_.hash_shift=~~((_.hash_bits+X-1)/X),_.window=new Uint8Array(_.w_size*2),_.head=new Uint16Array(_.hash_size),_.prev=new Uint16Array(_.w_size),_.lit_bufsize=1<<i+6,_.pending_buf_size=_.lit_bufsize*4,_.pending_buf=new Uint8Array(_.pending_buf_size),_.sym_buf=_.lit_bufsize,_.sym_end=(_.lit_bufsize-1)*3,_.level=n,_.strategy=s,_.method=t,Js(e)},Ml=(e,n)=>Qs(e,n,Vn,kl,Sl,yl),ql=(e,n)=>{if(ln(e)||n>Ri||n<0)return e?lt(e,Oe):Oe;const t=e.state;if(!e.output||e.avail_in!==0&&!e.input||t.status===Nt&&n!==Ae)return lt(e,e.avail_out===0?ir:Oe);const r=t.last_flush;if(t.last_flush=n,t.pending!==0){if(ke(e),e.avail_out===0)return t.last_flush=-1,we}else if(e.avail_in===0&&Ai(n)<=Ai(r)&&n!==Ae)return lt(e,ir);if(t.status===Nt&&e.avail_in!==0)return lt(e,ir);if(t.status===Pt&&t.wrap===0&&(t.status=ot),t.status===Pt){let i=Vn+(t.w_bits-8<<4)<<8,s=-1;if(t.strategy>=mn||t.level<2?s=0:t.level<6?s=1:t.level===6?s=2:s=3,i|=s<<6,t.strstart!==0&&(i|=Bl),i+=31-i%31,Ot(t,i),t.strstart!==0&&(Ot(t,e.adler>>>16),Ot(t,e.adler&65535)),e.adler=1,t.status=ot,ke(e),t.pending!==0)return t.last_flush=-1,we}if(t.status===Wr){if(e.adler=0,J(t,31),J(t,139),J(t,8),t.gzhead)J(t,(t.gzhead.text?1:0)+(t.gzhead.hcrc?2:0)+(t.gzhead.extra?4:0)+(t.gzhead.name?8:0)+(t.gzhead.comment?16:0)),J(t,t.gzhead.time&255),J(t,t.gzhead.time>>8&255),J(t,t.gzhead.time>>16&255),J(t,t.gzhead.time>>24&255),J(t,t.level===9?2:t.strategy>=mn||t.level<2?4:0),J(t,t.gzhead.os&255),t.gzhead.extra&&t.gzhead.extra.length&&(J(t,t.gzhead.extra.length&255),J(t,t.gzhead.extra.length>>8&255)),t.gzhead.hcrc&&(e.adler=me(e.adler,t.pending_buf,t.pending,0)),t.gzindex=0,t.status=Cr;else if(J(t,0),J(t,0),J(t,0),J(t,0),J(t,0),J(t,t.level===9?2:t.strategy>=mn||t.level<2?4:0),J(t,zl),t.status=ot,ke(e),t.pending!==0)return t.last_flush=-1,we}if(t.status===Cr){if(t.gzhead.extra){let i=t.pending,s=(t.gzhead.extra.length&65535)-t.gzindex;for(;t.pending+s>t.pending_buf_size;){let u=t.pending_buf_size-t.pending;if(t.pending_buf.set(t.gzhead.extra.subarray(t.gzindex,t.gzindex+u),t.pending),t.pending=t.pending_buf_size,t.gzhead.hcrc&&t.pending>i&&(e.adler=me(e.adler,t.pending_buf,t.pending-i,i)),t.gzindex+=u,ke(e),t.pending!==0)return t.last_flush=-1,we;i=0,s-=u}let l=new Uint8Array(t.gzhead.extra);t.pending_buf.set(l.subarray(t.gzindex,t.gzindex+s),t.pending),t.pending+=s,t.gzhead.hcrc&&t.pending>i&&(e.adler=me(e.adler,t.pending_buf,t.pending-i,i)),t.gzindex=0}t.status=Rr}if(t.status===Rr){if(t.gzhead.name){let i=t.pending,s;do{if(t.pending===t.pending_buf_size){if(t.gzhead.hcrc&&t.pending>i&&(e.adler=me(e.adler,t.pending_buf,t.pending-i,i)),ke(e),t.pending!==0)return t.last_flush=-1,we;i=0}t.gzindex<t.gzhead.name.length?s=t.gzhead.name.charCodeAt(t.gzindex++)&255:s=0,J(t,s)}while(s!==0);t.gzhead.hcrc&&t.pending>i&&(e.adler=me(e.adler,t.pending_buf,t.pending-i,i)),t.gzindex=0}t.status=Pr}if(t.status===Pr){if(t.gzhead.comment){let i=t.pending,s;do{if(t.pending===t.pending_buf_size){if(t.gzhead.hcrc&&t.pending>i&&(e.adler=me(e.adler,t.pending_buf,t.pending-i,i)),ke(e),t.pending!==0)return t.last_flush=-1,we;i=0}t.gzindex<t.gzhead.comment.length?s=t.gzhead.comment.charCodeAt(t.gzindex++)&255:s=0,J(t,s)}while(s!==0);t.gzhead.hcrc&&t.pending>i&&(e.adler=me(e.adler,t.pending_buf,t.pending-i,i))}t.status=Ar}if(t.status===Ar){if(t.gzhead.hcrc){if(t.pending+2>t.pending_buf_size&&(ke(e),t.pending!==0))return t.last_flush=-1,we;J(t,e.adler&255),J(t,e.adler>>8&255),e.adler=0}if(t.status=ot,ke(e),t.pending!==0)return t.last_flush=-1,we}if(e.avail_in!==0||t.lookahead!==0||n!==Je&&t.status!==Nt){let i=t.level===0?Ys(t,n):t.strategy===mn?Tl(t,n):t.strategy===wl?Hl(t,n):$t[t.level].func(t,n);if((i===ut||i===Ht)&&(t.status=Nt),i===ye||i===ut)return e.avail_out===0&&(t.last_flush=-1),we;if(i===It&&(n===hl?dl(t):n!==Ri&&(Sr(t,0,0,!1),n===_l&&(je(t.head),t.lookahead===0&&(t.strstart=0,t.block_start=0,t.insert=0))),ke(e),e.avail_out===0))return t.last_flush=-1,we}return n!==Ae?we:t.wrap<=0?Pi:(t.wrap===2?(J(t,e.adler&255),J(t,e.adler>>8&255),J(t,e.adler>>16&255),J(t,e.adler>>24&255),J(t,e.total_in&255),J(t,e.total_in>>8&255),J(t,e.total_in>>16&255),J(t,e.total_in>>24&255)):(Ot(t,e.adler>>>16),Ot(t,e.adler&65535)),ke(e),t.wrap>0&&(t.wrap=-t.wrap),t.pending!==0?we:Pi)},Vl=e=>{if(ln(e))return Oe;const n=e.state.status;return e.state=null,n===ot?lt(e,pl):we},Gl=(e,n)=>{let t=n.length;if(ln(e))return Oe;const r=e.state,i=r.wrap;if(i===2||i===1&&r.status!==Pt||r.lookahead)return Oe;if(i===1&&(e.adler=tn(e.adler,n,t,0)),r.wrap=0,t>=r.w_size){i===0&&(je(r.head),r.strstart=0,r.block_start=0,r.insert=0);let _=new Uint8Array(r.w_size);_.set(n.subarray(t-r.w_size,t),0),n=_,t=r.w_size}const s=e.avail_in,l=e.next_in,u=e.input;for(e.avail_in=t,e.next_in=0,e.input=n,At(r);r.lookahead>=X;){let _=r.strstart,d=r.lookahead-(X-1);do dt(r,_),_++;while(--d);r.strstart=_,r.lookahead=X-1,At(r)}return r.strstart+=r.lookahead,r.block_start=r.strstart,r.insert=r.lookahead,r.lookahead=0,r.match_length=r.prev_length=X-1,r.match_available=0,e.next_in=l,e.input=u,e.avail_in=s,r.wrap=i,we};var Ll=Ml,Nl=Qs,$l=Js,Kl=Xs,Wl=Ol,jl=ql,Zl=Vl,Yl=Gl,Xl="pako deflate (from Nodeca project)",Zt={deflateInit:Ll,deflateInit2:Nl,deflateReset:$l,deflateResetKeep:Kl,deflateSetHeader:Wl,deflate:jl,deflateEnd:Zl,deflateSetDictionary:Yl,deflateInfo:Xl};const Jl=(e,n)=>Object.prototype.hasOwnProperty.call(e,n);var Ql=function(e){const n=Array.prototype.slice.call(arguments,1);for(;n.length;){const t=n.shift();if(t){if(typeof t!="object")throw new TypeError(t+"must be non-object");for(const r in t)Jl(t,r)&&(e[r]=t[r])}}return e},ef=e=>{let n=0;for(let r=0,i=e.length;r<i;r++)n+=e[r].length;const t=new Uint8Array(n);for(let r=0,i=0,s=e.length;r<s;r++){let l=e[r];t.set(l,i),i+=l.length}return t},Gn={assign:Ql,flattenChunks:ef};let ea=!0;try{String.fromCharCode.apply(null,new Uint8Array(1))}catch{ea=!1}const nn=new Uint8Array(256);for(let e=0;e<256;e++)nn[e]=e>=252?6:e>=248?5:e>=240?4:e>=224?3:e>=192?2:1;nn[254]=nn[255]=1;var tf=e=>{if(typeof TextEncoder=="function"&&TextEncoder.prototype.encode)return new TextEncoder().encode(e);let n,t,r,i,s,l=e.length,u=0;for(i=0;i<l;i++)t=e.charCodeAt(i),(t&64512)===55296&&i+1<l&&(r=e.charCodeAt(i+1),(r&64512)===56320&&(t=65536+(t-55296<<10)+(r-56320),i++)),u+=t<128?1:t<2048?2:t<65536?3:4;for(n=new Uint8Array(u),s=0,i=0;s<u;i++)t=e.charCodeAt(i),(t&64512)===55296&&i+1<l&&(r=e.charCodeAt(i+1),(r&64512)===56320&&(t=65536+(t-55296<<10)+(r-56320),i++)),t<128?n[s++]=t:t<2048?(n[s++]=192|t>>>6,n[s++]=128|t&63):t<65536?(n[s++]=224|t>>>12,n[s++]=128|t>>>6&63,n[s++]=128|t&63):(n[s++]=240|t>>>18,n[s++]=128|t>>>12&63,n[s++]=128|t>>>6&63,n[s++]=128|t&63);return n};const nf=(e,n)=>{if(n<65534&&e.subarray&&ea)return String.fromCharCode.apply(null,e.length===n?e:e.subarray(0,n));let t="";for(let r=0;r<n;r++)t+=String.fromCharCode(e[r]);return t};var rf=(e,n)=>{const t=n||e.length;if(typeof TextDecoder=="function"&&TextDecoder.prototype.decode)return new TextDecoder().decode(e.subarray(0,n));let r,i;const s=new Array(t*2);for(i=0,r=0;r<t;){let l=e[r++];if(l<128){s[i++]=l;continue}let u=nn[l];if(u>4){s[i++]=65533,r+=u-1;continue}for(l&=u===2?31:u===3?15:7;u>1&&r<t;)l=l<<6|e[r++]&63,u--;if(u>1){s[i++]=65533;continue}l<65536?s[i++]=l:(l-=65536,s[i++]=55296|l>>10&1023,s[i++]=56320|l&1023)}return nf(s,i)},sf=(e,n)=>{n=n||e.length,n>e.length&&(n=e.length);let t=n-1;for(;t>=0&&(e[t]&192)===128;)t--;return t<0||t===0?n:t+nn[e[t]]>n?t:n},rn={string2buf:tf,buf2string:rf,utf8border:sf};function af(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg="",this.state=null,this.data_type=2,this.adler=0}var ta=af;const na=Object.prototype.toString,{Z_NO_FLUSH:of,Z_SYNC_FLUSH:lf,Z_FULL_FLUSH:ff,Z_FINISH:cf,Z_OK:Hn,Z_STREAM_END:uf,Z_DEFAULT_COMPRESSION:df,Z_DEFAULT_STRATEGY:hf,Z_DEFLATED:_f}=on,pf={level:df,method:_f,chunkSize:16384,windowBits:15,memLevel:8,strategy:hf,legacyHash:!0};function fn(e){this.options=Gn.assign({},pf,e||{});let n=this.options;n.raw&&n.windowBits>0?n.windowBits=-n.windowBits:n.gzip&&n.windowBits>0&&n.windowBits<16&&(n.windowBits+=16),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new ta,this.strm.avail_out=0;let t=Zt.deflateInit2(this.strm,n.level,n.method,n.windowBits,n.memLevel,n.strategy,n.legacyHash);if(t!==Hn)throw new Error(ct[t]);if(n.header&&Zt.deflateSetHeader(this.strm,n.header),n.dictionary){let r;if(typeof n.dictionary=="string"?r=rn.string2buf(n.dictionary):na.call(n.dictionary)==="[object ArrayBuffer]"?r=new Uint8Array(n.dictionary):r=n.dictionary,t=Zt.deflateSetDictionary(this.strm,r),t!==Hn)throw new Error(ct[t]);this._dict_set=!0}}fn.prototype.push=function(e,n){const t=this.strm,r=this.options.chunkSize;let i,s;if(this.ended)return!1;for(n===~~n?s=n:s=n===!0?cf:of,typeof e=="string"?t.input=rn.string2buf(e):na.call(e)==="[object ArrayBuffer]"?t.input=new Uint8Array(e):t.input=e,t.next_in=0,t.avail_in=t.input.length;;){if(t.avail_out===0&&(t.output=new Uint8Array(r),t.next_out=0,t.avail_out=r),(s===lf||s===ff)&&t.avail_out<=6){this.onData(t.output.subarray(0,t.next_out)),t.avail_out=0;continue}if(i=Zt.deflate(t,s),i===uf)return t.next_out>0&&this.onData(t.output.subarray(0,t.next_out)),i=Zt.deflateEnd(this.strm),this.onEnd(i),this.ended=!0,i===Hn;if(t.avail_out===0){this.onData(t.output);continue}if(s>0&&t.next_out>0){this.onData(t.output.subarray(0,t.next_out)),t.avail_out=0;continue}if(t.avail_in===0)break}return!0};fn.prototype.onData=function(e){this.chunks.push(e)};fn.prototype.onEnd=function(e){e===Hn&&(this.result=Gn.flattenChunks(this.chunks)),this.chunks=[],this.err=e,this.msg=this.strm.msg};function Zr(e,n){const t=new fn(n);if(t.push(e,!0),t.err)throw t.msg||ct[t.err];return t.result}function mf(e,n){return n=n||{},n.raw=!0,Zr(e,n)}function bf(e,n){return n=n||{},n.gzip=!0,Zr(e,n)}var wf=fn,gf=Zr,yf=mf,xf=bf,Ef={Deflate:wf,deflate:gf,deflateRaw:yf,gzip:xf};const bn=16209,kf=16191;var Sf=function(n,t){let r,i,s,l,u,_,d,f,v,k,x,z,M,G,q,K,L,C,j,ae,H,N,V,D;const $=n.state;r=n.next_in,V=n.input,i=r+(n.avail_in-5),s=n.next_out,D=n.output,l=s-(t-n.avail_out),u=s+(n.avail_out-257),_=$.dmax,d=$.wsize,f=$.whave,v=$.wnext,k=$.window,x=$.hold,z=$.bits,M=$.lencode,G=$.distcode,q=(1<<$.lenbits)-1,K=(1<<$.distbits)-1;e:do{z<15&&(x+=V[r++]<<z,z+=8,x+=V[r++]<<z,z+=8),L=M[x&q];t:for(;;){if(C=L>>>24,x>>>=C,z-=C,C=L>>>16&255,C===0)D[s++]=L&65535;else if(C&16){j=L&65535,C&=15,C&&(z<C&&(x+=V[r++]<<z,z+=8),j+=x&(1<<C)-1,x>>>=C,z-=C),z<15&&(x+=V[r++]<<z,z+=8,x+=V[r++]<<z,z+=8),L=G[x&K];n:for(;;){if(C=L>>>24,x>>>=C,z-=C,C=L>>>16&255,C&16){if(ae=L&65535,C&=15,z<C&&(x+=V[r++]<<z,z+=8,z<C&&(x+=V[r++]<<z,z+=8)),ae+=x&(1<<C)-1,ae>_){n.msg="invalid distance too far back",$.mode=bn;break e}if(x>>>=C,z-=C,C=s-l,ae>C){if(C=ae-C,C>f&&$.sane){n.msg="invalid distance too far back",$.mode=bn;break e}if(H=0,N=k,v===0){if(H+=d-C,C<j){j-=C;do D[s++]=k[H++];while(--C);H=s-ae,N=D}}else if(v<C){if(H+=d+v-C,C-=v,C<j){j-=C;do D[s++]=k[H++];while(--C);if(H=0,v<j){C=v,j-=C;do D[s++]=k[H++];while(--C);H=s-ae,N=D}}}else if(H+=v-C,C<j){j-=C;do D[s++]=k[H++];while(--C);H=s-ae,N=D}for(;j>2;)D[s++]=N[H++],D[s++]=N[H++],D[s++]=N[H++],j-=3;j&&(D[s++]=N[H++],j>1&&(D[s++]=N[H++]))}else{H=s-ae;do D[s++]=D[H++],D[s++]=D[H++],D[s++]=D[H++],j-=3;while(j>2);j&&(D[s++]=D[H++],j>1&&(D[s++]=D[H++]))}}else if(C&64){n.msg="invalid distance code",$.mode=bn;break e}else{L=G[(L&65535)+(x&(1<<C)-1)];continue n}break}}else if(C&64)if(C&32){$.mode=kf;break e}else{n.msg="invalid literal/length code",$.mode=bn;break e}else{L=M[(L&65535)+(x&(1<<C)-1)];continue t}break}}while(r<i&&s<u);j=z>>3,r-=j,z-=j<<3,x&=(1<<z)-1,n.next_in=r,n.next_out=s,n.avail_in=r<i?5+(i-r):5-(r-i),n.avail_out=s<u?257+(u-s):257-(s-u),$.hold=x,$.bits=z};const yt=15,Fi=852,Bi=592,zi=0,ar=1,Ii=2,vf=new Uint16Array([3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0]),Cf=new Uint8Array([16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,199,75]),Rf=new Uint16Array([1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0]),Pf=new Uint8Array([16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64]),Af=(e,n,t,r,i,s,l,u)=>{const _=u.bits;let d=0,f=0,v=0,k=0,x=0,z=0,M=0,G=0,q=0,K=0,L,C,j,ae,H,N=null,V;const D=new Uint16Array(yt+1),$=new Uint16Array(yt+1);let ve=null,w,F,A;for(d=0;d<=yt;d++)D[d]=0;for(f=0;f<r;f++)D[n[t+f]]++;for(x=_,k=yt;k>=1&&D[k]===0;k--);if(x>k&&(x=k),k===0)return i[s++]=1<<24|64<<16|0,i[s++]=1<<24|64<<16|0,u.bits=1,0;for(v=1;v<k&&D[v]===0;v++);for(x<v&&(x=v),G=1,d=1;d<=yt;d++)if(G<<=1,G-=D[d],G<0)return-1;if(G>0&&(e===zi||k!==1))return-1;for($[1]=0,d=1;d<yt;d++)$[d+1]=$[d]+D[d];for(f=0;f<r;f++)n[t+f]!==0&&(l[$[n[t+f]]++]=f);if(e===zi?(N=ve=l,V=20):e===ar?(N=vf,ve=Cf,V=257):(N=Rf,ve=Pf,V=0),K=0,f=0,d=v,H=s,z=x,M=0,j=-1,q=1<<x,ae=q-1,e===ar&&q>Fi||e===Ii&&q>Bi)return 1;for(;;){w=d-M,l[f]+1<V?(F=0,A=l[f]):l[f]>=V?(F=ve[l[f]-V],A=N[l[f]-V]):(F=96,A=0),L=1<<d-M,C=1<<z,v=C;do C-=L,i[H+(K>>M)+C]=w<<24|F<<16|A|0;while(C!==0);for(L=1<<d-1;K&L;)L>>=1;if(L!==0?(K&=L-1,K+=L):K=0,f++,--D[d]===0){if(d===k)break;d=n[t+l[f]]}if(d>x&&(K&ae)!==j){for(M===0&&(M=x),H+=v,z=d-M,G=1<<z;z+M<k&&(G-=D[z+M],!(G<=0));)z++,G<<=1;if(q+=1<<z,e===ar&&q>Fi||e===Ii&&q>Bi)return 1;j=K&ae,i[j]=x<<24|z<<16|H-s|0}}return K!==0&&(i[H+K]=d-M<<24|64<<16|0),u.bits=x,0};var Yt=Af;const Ff=0,ra=1,ia=2,{Z_FINISH:Hi,Z_BLOCK:Bf,Z_TREES:wn,Z_OK:ht,Z_STREAM_END:zf,Z_NEED_DICT:If,Z_STREAM_ERROR:Fe,Z_DATA_ERROR:sa,Z_MEM_ERROR:aa,Z_BUF_ERROR:Hf,Z_DEFLATED:Ti}=on,Ln=16180,Di=16181,Ui=16182,Oi=16183,Mi=16184,qi=16185,Vi=16186,Gi=16187,Li=16188,Ni=16189,Tn=16190,Ge=16191,or=16192,$i=16193,lr=16194,Ki=16195,Wi=16196,ji=16197,Zi=16198,gn=16199,yn=16200,Yi=16201,Xi=16202,Ji=16203,Qi=16204,es=16205,fr=16206,ts=16207,ns=16208,le=16209,oa=16210,la=16211,Tf=852,Df=592,Uf=15,Of=Uf,rs=e=>(e>>>24&255)+(e>>>8&65280)+((e&65280)<<8)+((e&255)<<24);function Mf(){this.strm=null,this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new Uint16Array(320),this.work=new Uint16Array(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}const _t=e=>{if(!e)return 1;const n=e.state;return!n||n.strm!==e||n.mode<Ln||n.mode>la?1:0},fa=e=>{if(_t(e))return Fe;const n=e.state;return e.total_in=e.total_out=n.total=0,e.msg="",n.wrap&&(e.adler=n.wrap&1),n.mode=Ln,n.last=0,n.havedict=0,n.flags=-1,n.dmax=32768,n.head=null,n.hold=0,n.bits=0,n.lencode=n.lendyn=new Int32Array(Tf),n.distcode=n.distdyn=new Int32Array(Df),n.sane=1,n.back=-1,ht},ca=e=>{if(_t(e))return Fe;const n=e.state;return n.wsize=0,n.whave=0,n.wnext=0,fa(e)},ua=(e,n)=>{let t;if(_t(e))return Fe;const r=e.state;return n<0?(t=0,n=-n):(t=(n>>4)+5,n<48&&(n&=15)),n&&(n<8||n>15)?Fe:(r.window!==null&&r.wbits!==n&&(r.window=null),r.wrap=t,r.wbits=n,ca(e))},da=(e,n)=>{if(!e)return Fe;const t=new Mf;e.state=t,t.strm=e,t.window=null,t.mode=Ln;const r=ua(e,n);return r!==ht&&(e.state=null),r},qf=e=>da(e,Of);let is=!0,cr,ur;const Vf=e=>{if(is){cr=new Int32Array(512),ur=new Int32Array(32);let n=0;for(;n<144;)e.lens[n++]=8;for(;n<256;)e.lens[n++]=9;for(;n<280;)e.lens[n++]=7;for(;n<288;)e.lens[n++]=8;for(Yt(ra,e.lens,0,288,cr,0,e.work,{bits:9}),n=0;n<32;)e.lens[n++]=5;Yt(ia,e.lens,0,32,ur,0,e.work,{bits:5}),is=!1}e.lencode=cr,e.lenbits=9,e.distcode=ur,e.distbits=5},ha=(e,n,t,r)=>{let i;const s=e.state;return s.window===null&&(s.window=new Uint8Array(1<<s.wbits)),s.wsize===0&&(s.wsize=1<<s.wbits,s.wnext=0,s.whave=0),r>=s.wsize?(s.window.set(n.subarray(t-s.wsize,t),0),s.wnext=0,s.whave=s.wsize):(i=s.wsize-s.wnext,i>r&&(i=r),s.window.set(n.subarray(t-r,t-r+i),s.wnext),r-=i,r?(s.window.set(n.subarray(t-r,t),0),s.wnext=r,s.whave=s.wsize):(s.wnext+=i,s.wnext===s.wsize&&(s.wnext=0),s.whave<s.wsize&&(s.whave+=i))),0},Gf=(e,n)=>{let t,r,i,s,l,u,_,d,f,v,k,x,z,M,G=0,q,K,L,C,j,ae,H,N;const V=new Uint8Array(4);let D,$;const ve=new Uint8Array([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]);if(_t(e)||!e.output||!e.input&&e.avail_in!==0)return Fe;t=e.state,t.mode===Ge&&(t.mode=or),l=e.next_out,i=e.output,_=e.avail_out,s=e.next_in,r=e.input,u=e.avail_in,d=t.hold,f=t.bits,v=u,k=_,N=ht;e:for(;;)switch(t.mode){case Ln:if(t.wrap===0){t.mode=or;break}for(;f<16;){if(u===0)break e;u--,d+=r[s++]<<f,f+=8}if(t.wrap&2&&d===35615){t.wbits===0&&(t.wbits=15),t.check=0,V[0]=d&255,V[1]=d>>>8&255,t.check=me(t.check,V,2,0),d=0,f=0,t.mode=Di;break}if(t.head&&(t.head.done=!1),!(t.wrap&1)||(((d&255)<<8)+(d>>8))%31){e.msg="incorrect header check",t.mode=le;break}if((d&15)!==Ti){e.msg="unknown compression method",t.mode=le;break}if(d>>>=4,f-=4,H=(d&15)+8,t.wbits===0&&(t.wbits=H),H>15||H>t.wbits){e.msg="invalid window size",t.mode=le;break}t.dmax=1<<t.wbits,t.flags=0,e.adler=t.check=1,t.mode=d&512?Ni:Ge,d=0,f=0;break;case Di:for(;f<16;){if(u===0)break e;u--,d+=r[s++]<<f,f+=8}if(t.flags=d,(t.flags&255)!==Ti){e.msg="unknown compression method",t.mode=le;break}if(t.flags&57344){e.msg="unknown header flags set",t.mode=le;break}t.head&&(t.head.text=d>>8&1),t.flags&512&&t.wrap&4&&(V[0]=d&255,V[1]=d>>>8&255,t.check=me(t.check,V,2,0)),d=0,f=0,t.mode=Ui;case Ui:for(;f<32;){if(u===0)break e;u--,d+=r[s++]<<f,f+=8}t.head&&(t.head.time=d),t.flags&512&&t.wrap&4&&(V[0]=d&255,V[1]=d>>>8&255,V[2]=d>>>16&255,V[3]=d>>>24&255,t.check=me(t.check,V,4,0)),d=0,f=0,t.mode=Oi;case Oi:for(;f<16;){if(u===0)break e;u--,d+=r[s++]<<f,f+=8}t.head&&(t.head.xflags=d&255,t.head.os=d>>8),t.flags&512&&t.wrap&4&&(V[0]=d&255,V[1]=d>>>8&255,t.check=me(t.check,V,2,0)),d=0,f=0,t.mode=Mi;case Mi:if(t.flags&1024){for(;f<16;){if(u===0)break e;u--,d+=r[s++]<<f,f+=8}t.length=d,t.head&&(t.head.extra_len=d),t.flags&512&&t.wrap&4&&(V[0]=d&255,V[1]=d>>>8&255,t.check=me(t.check,V,2,0)),d=0,f=0}else t.head&&(t.head.extra=null);t.mode=qi;case qi:if(t.flags&1024&&(x=t.length,x>u&&(x=u),x&&(t.head&&(H=t.head.extra_len-t.length,t.head.extra||(t.head.extra=new Uint8Array(t.head.extra_len)),t.head.extra.set(r.subarray(s,s+x),H)),t.flags&512&&t.wrap&4&&(t.check=me(t.check,r,x,s)),u-=x,s+=x,t.length-=x),t.length))break e;t.length=0,t.mode=Vi;case Vi:if(t.flags&2048){if(u===0)break e;x=0;do H=r[s+x++],t.head&&H&&t.length<65536&&(t.head.name+=String.fromCharCode(H));while(H&&x<u);if(t.flags&512&&t.wrap&4&&(t.check=me(t.check,r,x,s)),u-=x,s+=x,H)break e}else t.head&&(t.head.name=null);t.length=0,t.mode=Gi;case Gi:if(t.flags&4096){if(u===0)break e;x=0;do H=r[s+x++],t.head&&H&&t.length<65536&&(t.head.comment+=String.fromCharCode(H));while(H&&x<u);if(t.flags&512&&t.wrap&4&&(t.check=me(t.check,r,x,s)),u-=x,s+=x,H)break e}else t.head&&(t.head.comment=null);t.mode=Li;case Li:if(t.flags&512){for(;f<16;){if(u===0)break e;u--,d+=r[s++]<<f,f+=8}if(t.wrap&4&&d!==(t.check&65535)){e.msg="header crc mismatch",t.mode=le;break}d=0,f=0}t.head&&(t.head.hcrc=t.flags>>9&1,t.head.done=!0),e.adler=t.check=0,t.mode=Ge;break;case Ni:for(;f<32;){if(u===0)break e;u--,d+=r[s++]<<f,f+=8}e.adler=t.check=rs(d),d=0,f=0,t.mode=Tn;case Tn:if(t.havedict===0)return e.next_out=l,e.avail_out=_,e.next_in=s,e.avail_in=u,t.hold=d,t.bits=f,If;e.adler=t.check=1,t.mode=Ge;case Ge:if(n===Bf||n===wn)break e;case or:if(t.last){d>>>=f&7,f-=f&7,t.mode=fr;break}for(;f<3;){if(u===0)break e;u--,d+=r[s++]<<f,f+=8}switch(t.last=d&1,d>>>=1,f-=1,d&3){case 0:t.mode=$i;break;case 1:if(Vf(t),t.mode=gn,n===wn){d>>>=2,f-=2;break e}break;case 2:t.mode=Wi;break;case 3:e.msg="invalid block type",t.mode=le}d>>>=2,f-=2;break;case $i:for(d>>>=f&7,f-=f&7;f<32;){if(u===0)break e;u--,d+=r[s++]<<f,f+=8}if((d&65535)!==(d>>>16^65535)){e.msg="invalid stored block lengths",t.mode=le;break}if(t.length=d&65535,d=0,f=0,t.mode=lr,n===wn)break e;case lr:t.mode=Ki;case Ki:if(x=t.length,x){if(x>u&&(x=u),x>_&&(x=_),x===0)break e;i.set(r.subarray(s,s+x),l),u-=x,s+=x,_-=x,l+=x,t.length-=x;break}t.mode=Ge;break;case Wi:for(;f<14;){if(u===0)break e;u--,d+=r[s++]<<f,f+=8}if(t.nlen=(d&31)+257,d>>>=5,f-=5,t.ndist=(d&31)+1,d>>>=5,f-=5,t.ncode=(d&15)+4,d>>>=4,f-=4,t.nlen>286||t.ndist>30){e.msg="too many length or distance symbols",t.mode=le;break}t.have=0,t.mode=ji;case ji:for(;t.have<t.ncode;){for(;f<3;){if(u===0)break e;u--,d+=r[s++]<<f,f+=8}t.lens[ve[t.have++]]=d&7,d>>>=3,f-=3}for(;t.have<19;)t.lens[ve[t.have++]]=0;if(t.lencode=t.lendyn,t.lenbits=7,D={bits:t.lenbits},N=Yt(Ff,t.lens,0,19,t.lencode,0,t.work,D),t.lenbits=D.bits,N){e.msg="invalid code lengths set",t.mode=le;break}t.have=0,t.mode=Zi;case Zi:for(;t.have<t.nlen+t.ndist;){for(;G=t.lencode[d&(1<<t.lenbits)-1],q=G>>>24,K=G>>>16&255,L=G&65535,!(q<=f);){if(u===0)break e;u--,d+=r[s++]<<f,f+=8}if(L<16)d>>>=q,f-=q,t.lens[t.have++]=L;else{if(L===16){for($=q+2;f<$;){if(u===0)break e;u--,d+=r[s++]<<f,f+=8}if(d>>>=q,f-=q,t.have===0){e.msg="invalid bit length repeat",t.mode=le;break}H=t.lens[t.have-1],x=3+(d&3),d>>>=2,f-=2}else if(L===17){for($=q+3;f<$;){if(u===0)break e;u--,d+=r[s++]<<f,f+=8}d>>>=q,f-=q,H=0,x=3+(d&7),d>>>=3,f-=3}else{for($=q+7;f<$;){if(u===0)break e;u--,d+=r[s++]<<f,f+=8}d>>>=q,f-=q,H=0,x=11+(d&127),d>>>=7,f-=7}if(t.have+x>t.nlen+t.ndist){e.msg="invalid bit length repeat",t.mode=le;break}for(;x--;)t.lens[t.have++]=H}}if(t.mode===le)break;if(t.lens[256]===0){e.msg="invalid code -- missing end-of-block",t.mode=le;break}if(t.lenbits=9,D={bits:t.lenbits},N=Yt(ra,t.lens,0,t.nlen,t.lencode,0,t.work,D),t.lenbits=D.bits,N){e.msg="invalid literal/lengths set",t.mode=le;break}if(t.distbits=6,t.distcode=t.distdyn,D={bits:t.distbits},N=Yt(ia,t.lens,t.nlen,t.ndist,t.distcode,0,t.work,D),t.distbits=D.bits,N){e.msg="invalid distances set",t.mode=le;break}if(t.mode=gn,n===wn)break e;case gn:t.mode=yn;case yn:if(u>=6&&_>=258){e.next_out=l,e.avail_out=_,e.next_in=s,e.avail_in=u,t.hold=d,t.bits=f,Sf(e,k),l=e.next_out,i=e.output,_=e.avail_out,s=e.next_in,r=e.input,u=e.avail_in,d=t.hold,f=t.bits,t.mode===Ge&&(t.back=-1);break}for(t.back=0;G=t.lencode[d&(1<<t.lenbits)-1],q=G>>>24,K=G>>>16&255,L=G&65535,!(q<=f);){if(u===0)break e;u--,d+=r[s++]<<f,f+=8}if(K&&!(K&240)){for(C=q,j=K,ae=L;G=t.lencode[ae+((d&(1<<C+j)-1)>>C)],q=G>>>24,K=G>>>16&255,L=G&65535,!(C+q<=f);){if(u===0)break e;u--,d+=r[s++]<<f,f+=8}d>>>=C,f-=C,t.back+=C}if(d>>>=q,f-=q,t.back+=q,t.length=L,K===0){t.mode=es;break}if(K&32){t.back=-1,t.mode=Ge;break}if(K&64){e.msg="invalid literal/length code",t.mode=le;break}t.extra=K&15,t.mode=Yi;case Yi:if(t.extra){for($=t.extra;f<$;){if(u===0)break e;u--,d+=r[s++]<<f,f+=8}t.length+=d&(1<<t.extra)-1,d>>>=t.extra,f-=t.extra,t.back+=t.extra}t.was=t.length,t.mode=Xi;case Xi:for(;G=t.distcode[d&(1<<t.distbits)-1],q=G>>>24,K=G>>>16&255,L=G&65535,!(q<=f);){if(u===0)break e;u--,d+=r[s++]<<f,f+=8}if(!(K&240)){for(C=q,j=K,ae=L;G=t.distcode[ae+((d&(1<<C+j)-1)>>C)],q=G>>>24,K=G>>>16&255,L=G&65535,!(C+q<=f);){if(u===0)break e;u--,d+=r[s++]<<f,f+=8}d>>>=C,f-=C,t.back+=C}if(d>>>=q,f-=q,t.back+=q,K&64){e.msg="invalid distance code",t.mode=le;break}t.offset=L,t.extra=K&15,t.mode=Ji;case Ji:if(t.extra){for($=t.extra;f<$;){if(u===0)break e;u--,d+=r[s++]<<f,f+=8}t.offset+=d&(1<<t.extra)-1,d>>>=t.extra,f-=t.extra,t.back+=t.extra}if(t.offset>t.dmax){e.msg="invalid distance too far back",t.mode=le;break}t.mode=Qi;case Qi:if(_===0)break e;if(x=k-_,t.offset>x){if(x=t.offset-x,x>t.whave&&t.sane){e.msg="invalid distance too far back",t.mode=le;break}x>t.wnext?(x-=t.wnext,z=t.wsize-x):z=t.wnext-x,x>t.length&&(x=t.length),M=t.window}else M=i,z=l-t.offset,x=t.length;x>_&&(x=_),_-=x,t.length-=x;do i[l++]=M[z++];while(--x);t.length===0&&(t.mode=yn);break;case es:if(_===0)break e;i[l++]=t.length,_--,t.mode=yn;break;case fr:if(t.wrap){for(;f<32;){if(u===0)break e;u--,d|=r[s++]<<f,f+=8}if(k-=_,e.total_out+=k,t.total+=k,t.wrap&4&&k&&(e.adler=t.check=t.flags?me(t.check,i,k,l-k):tn(t.check,i,k,l-k)),k=_,t.wrap&4&&(t.flags?d:rs(d))!==t.check){e.msg="incorrect data check",t.mode=le;break}d=0,f=0}t.mode=ts;case ts:if(t.wrap&&t.flags){for(;f<32;){if(u===0)break e;u--,d+=r[s++]<<f,f+=8}if(t.wrap&4&&d!==(t.total&4294967295)){e.msg="incorrect length check",t.mode=le;break}d=0,f=0}t.mode=ns;case ns:N=zf;break e;case le:N=sa;break e;case oa:return aa;case la:default:return Fe}return e.next_out=l,e.avail_out=_,e.next_in=s,e.avail_in=u,t.hold=d,t.bits=f,(t.wsize||k!==e.avail_out&&t.mode<le&&(t.mode<fr||n!==Hi))&&ha(e,e.output,e.next_out,k-e.avail_out),v-=e.avail_in,k-=e.avail_out,e.total_in+=v,e.total_out+=k,t.total+=k,t.wrap&4&&k&&(e.adler=t.check=t.flags?me(t.check,i,k,e.next_out-k):tn(t.check,i,k,e.next_out-k)),e.data_type=t.bits+(t.last?64:0)+(t.mode===Ge?128:0)+(t.mode===gn||t.mode===lr?256:0),(v===0&&k===0||n===Hi)&&N===ht&&(N=Hf),N},Lf=e=>{if(_t(e))return Fe;let n=e.state;return n.window&&(n.window=null),e.state=null,ht},Nf=(e,n)=>{if(_t(e))return Fe;const t=e.state;return t.wrap&2?(t.head=n,n.done=!1,ht):Fe},$f=(e,n)=>{const t=n.length;let r,i,s;return _t(e)||(r=e.state,r.wrap!==0&&r.mode!==Tn)?Fe:r.mode===Tn&&(i=1,i=tn(i,n,t,0),i!==r.check)?sa:(s=ha(e,n,t,t),s?(r.mode=oa,aa):(r.havedict=1,ht))};var Kf=ca,Wf=ua,jf=fa,Zf=qf,Yf=da,Xf=Gf,Jf=Lf,Qf=Nf,ec=$f,tc="pako inflate (from Nodeca project)",Ie={inflateReset:Kf,inflateReset2:Wf,inflateResetKeep:jf,inflateInit:Zf,inflateInit2:Yf,inflate:Xf,inflateEnd:Jf,inflateGetHeader:Qf,inflateSetDictionary:ec,inflateInfo:tc};function nc(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra=null,this.extra_len=0,this.name="",this.comment="",this.hcrc=0,this.done=!1}var rc=nc;const _a=Object.prototype.toString,{Z_NO_FLUSH:ic,Z_FINISH:ss,Z_OK:Ct,Z_STREAM_END:dr,Z_NEED_DICT:hr,Z_STREAM_ERROR:sc,Z_DATA_ERROR:as,Z_MEM_ERROR:ac,Z_BUF_ERROR:os}=on,oc={chunkSize:1024*64,windowBits:15,to:""};function cn(e){this.options=Gn.assign({},oc,e||{});const n=this.options;n.raw&&n.windowBits>=0&&n.windowBits<16&&(n.windowBits=-n.windowBits,n.windowBits===0&&(n.windowBits=-15)),n.windowBits>=0&&n.windowBits<16&&!(e&&e.windowBits)&&(n.windowBits+=32),n.windowBits>15&&n.windowBits<48&&(n.windowBits&15||(n.windowBits|=15)),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new ta,this.strm.avail_out=0;let t=Ie.inflateInit2(this.strm,n.windowBits);if(t!==Ct)throw new Error(ct[t]);if(this.header=new rc,Ie.inflateGetHeader(this.strm,this.header),n.dictionary&&(typeof n.dictionary=="string"?n.dictionary=rn.string2buf(n.dictionary):_a.call(n.dictionary)==="[object ArrayBuffer]"&&(n.dictionary=new Uint8Array(n.dictionary)),n.raw&&(t=Ie.inflateSetDictionary(this.strm,n.dictionary),t!==Ct)))throw new Error(ct[t])}cn.prototype.push=function(e,n){const t=this.strm,r=this.options.chunkSize,i=this.options.dictionary;let s,l,u;if(this.ended)return!1;for(n===~~n?l=n:l=n===!0?ss:ic,_a.call(e)==="[object ArrayBuffer]"?t.input=new Uint8Array(e):t.input=e,t.next_in=0,t.avail_in=t.input.length;;){for(t.avail_out===0&&(t.output=new Uint8Array(r),t.next_out=0,t.avail_out=r),s=Ie.inflate(t,l),s===hr&&i&&(s=Ie.inflateSetDictionary(t,i),s===Ct?s=Ie.inflate(t,l):s===as&&(s=hr));t.avail_in>0&&s===dr&&t.state.wrap&2&&t.state.flags!==0&&t.input[t.next_in]!==0;)Ie.inflateReset(t),s=Ie.inflate(t,l);switch(s){case sc:case as:case hr:case ac:return this.onEnd(s),this.ended=!0,!1}if(u=t.avail_out,t.next_out&&(t.avail_out===0||s===dr||l>0))if(this.options.to==="string"){let _=rn.utf8border(t.output,t.next_out),d=t.next_out-_,f=rn.buf2string(t.output,_);t.next_out=d,t.avail_out=r-d,d&&t.output.set(t.output.subarray(_,_+d),0),this.onData(f)}else this.onData(t.output.length===t.next_out?t.output:t.output.subarray(0,t.next_out)),t.avail_out=0,t.next_out=0;if(!((s===Ct||s===os)&&u===0)){if(s===dr)return s=Ie.inflateEnd(this.strm),this.onEnd(s),this.ended=!0,!0;if(t.avail_in===0){if(l===ss)return s=Ie.inflateEnd(this.strm),this.onEnd(s===Ct?os:s),this.ended=!0,!1;break}}}return!0};cn.prototype.onData=function(e){this.chunks.push(e)};cn.prototype.onEnd=function(e){e===Ct&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=Gn.flattenChunks(this.chunks)),this.chunks=[],this.err=e,this.msg=this.strm.msg};function Yr(e,n){const t=new cn(n);if(t.push(e,!0),t.err)throw t.msg||ct[t.err];return t.result}function lc(e,n){return n=n||{},n.raw=!0,Yr(e,n)}var fc=cn,cc=Yr,uc=lc,dc=Yr,hc={Inflate:fc,inflate:cc,inflateRaw:uc,ungzip:dc};const{Deflate:_c,deflate:pc,deflateRaw:mc,gzip:bc}=Ef,{Inflate:wc,inflate:gc,inflateRaw:yc,ungzip:xc}=hc;var Ec=_c,kc=pc,Sc=mc,vc=bc,Cc=wc,pa=gc,Rc=yc,Xr=xc,Pc=on,Ac={Deflate:Ec,deflate:kc,deflateRaw:Sc,gzip:vc,Inflate:Cc,inflate:pa,inflateRaw:Rc,ungzip:Xr,constants:Pc};function Fc(e){return JSON.parse(pa(Is(e),{to:"string",raw:!0})).debug_infos}function Bc(e,n,t){if(!("callStack"in e)||!e.callStack)return;const{callStack:r,brilligFunctionId:i}=e;if(!n)return r;try{return zc(r,n,t,i)}catch{return r}}function zc(e,n,t,r){let i=e.flatMap(s=>Ic(s,n,t,r));if(i.length>0){const s=e[e.length-1].split(".");if(s.length===2){const l=n.acir_locations[s[0]];if(l!==void 0){const u=n.location_tree.locations[l];i=ma(u,n.location_tree.locations,t).concat(i)}}}return i}function ma(e,n,t){const r=[];for(;e.parent!==null;){const{file:i,span:s}=e.value,{path:l,source:u}=t[i],_=u.substring(s.start,s.end),f=u.substring(0,s.start).split(`
`),v=f.length,k=f[f.length-1].length+1;r.push({filePath:l,line:v,column:k,locationText:_}),e=n[e.parent]}return r.reverse()}function Ic(e,n,t,r){let i=n.acir_locations[e];const s=Hc(e);if(r!==void 0&&s!==void 0&&(i=n.brillig_locations[r][s],i===void 0))return[];if(i===void 0)return[];const l=n.location_tree.locations[i];return ma(l,n.location_tree.locations,t)}function Hc(e){const n=e.split(".");if(n.length===2)return n[1]}const Tc=async(e,n)=>{if(e=="print")return[];throw Error(`Unexpected oracle during execution: ${e}(${n.join(", ")})`)};function Dc(e,n){const t=n;if(n.rawAssertionPayload)try{const r=bo(e.abi,n.rawAssertionPayload);typeof r=="string"?t.message=`Circuit execution failed: ${r}`:t.decodedAssertionPayload=r}catch{}try{const r=Bc(n,Fc(e.debug_symbols)[n.acirFunctionId],e.file_map);t.noirCallStack=r?.map(i=>typeof i=="string"?`at opcode ${i}`:`at ${i.locationText} (${i.filePath}:${i.line}:${i.column})`)}catch{}return t}async function Uc(e,n,t=Tc){const r=wo(e.abi,n);try{return await no(Is(e.bytecode),r,t)}catch(i){throw typeof i=="object"&&i!==null&&"rawAssertionPayload"in i?Dc(e,i):new Error(`Circuit execution failed: ${i}`,{cause:i})}}class Oc{circuit;constructor(n){this.circuit=n}async init(){typeof xr=="function"&&await Promise.all([xr(),As()])}async execute(n,t){await this.init();const r=await Uc(this.circuit,n,t),i=r[0].witness,{return_value:s}=mo(this.circuit.abi,i);return{witness:to(r),returnValue:s}}}function*Mc(){const e=[1,1,1,2,4,8,16,32,64];let n=0;for(;;)yield e[Math.min(n++,e.length-1)]}function*qc(e){for(const n of e)yield n}async function Vc(e,n=Mc()){for(;;)try{return await e()}catch(t){const r=n.next().value;if(r===void 0)throw t;await new Promise(i=>setTimeout(i,r*1e3));continue}}const Br="https://crs.aztec-cdn.foundation",zr="https://crs.aztec-labs.com";async function Ir(e,n,t){try{const r=await fetch(e,t);if(r.ok||r.status===206)return r;throw new Error(`HTTP ${r.status}`)}catch{return await fetch(n,t)}}class ls{numPoints;data;g2Data;constructor(n){this.numPoints=n}async init(){await this.downloadG1Data(),await this.downloadG2Data()}async streamG1Data(){return(await this.fetchG1Data()).body}async streamG2Data(){return(await this.fetchG2Data()).body}async downloadG1Data(){const n=await this.fetchG1Data();return this.data=new Uint8Array(await n.arrayBuffer())}async downloadG2Data(){const n=await this.fetchG2Data();return this.g2Data=new Uint8Array(await n.arrayBuffer())}getG1Data(){return this.data}getG2Data(){return this.g2Data}async fetchG1Data(){if(this.numPoints===0)return new Response(new Uint8Array([]));const t={headers:{Range:`bytes=0-${this.numPoints*32-1}`},cache:"force-cache"};return await Ir(`${Br}/g1_compressed.dat`,`${zr}/g1_compressed.dat`,t)}async fetchG2Data(){const n={cache:"force-cache"};return await Vc(()=>Ir(`${Br}/g2.dat`,`${zr}/g2.dat`,n),qc([5,5,5]))}}class Gc{numPoints;data;constructor(n){this.numPoints=n}async init(){await this.downloadG1Data()}async downloadG1Data(){const n=await this.fetchG1Data();return this.data=new Uint8Array(await n.arrayBuffer())}async streamG1Data(){return(await this.fetchG1Data()).body}getG1Data(){return this.data}async fetchG1Data(){if(this.numPoints===0)return new Response(new Uint8Array([]));const t={headers:{Range:`bytes=0-${this.numPoints*64-1}`},cache:"force-cache"};return await Ir(`${Br}/grumpkin_g1.dat`,`${zr}/grumpkin_g1.dat`,t)}}function Jr(e){return new Promise((n,t)=>{e.oncomplete=e.onsuccess=()=>n(e.result),e.onabort=e.onerror=()=>t(e.error)})}function Lc(e,n){let t;const r=()=>{if(t)return t;const i=indexedDB.open(e);return i.onupgradeneeded=()=>i.result.createObjectStore(n),t=Jr(i),t.then(s=>{s.onclose=()=>t=void 0},()=>{t=void 0}),t};return(i,s)=>r().then(l=>s(l.transaction(n,i).objectStore(n)))}let _r;function ba(){return _r||(_r=Lc("keyval-store","keyval")),_r}function Hr(e,n=ba()){return n("readonly",t=>Jr(t.get(e)))}function Tr(e,n,t=ba()){return t("readwrite",r=>(r.put(n,e),Jr(r.transaction)))}class Qr{numPoints;g1Data;g2Data;constructor(n){this.numPoints=n}static async new(n){const t=new Qr(n);return await t.init(),t}async init(){const n=await Hr("g2Data"),t=await Hr("g1Data"),r=this.numPoints*64;if(t&&t.length>=r)this.g1Data=t;else{const i=new ls(this.numPoints);this.g1Data=await i.downloadG1Data()}if(n)this.g2Data=n;else{const i=new ls(this.numPoints);this.g2Data=await i.downloadG2Data(),await Tr("g2Data",this.g2Data)}}getG1Data(){return this.g1Data}async cacheUncompressed(n){await Tr("g1Data",n)}getG2Data(){return this.g2Data}}class ei{numPoints;g1Data;constructor(n){this.numPoints=n}static async new(n){const t=new ei(n);return await t.init(),t}async init(){const n=await Hr("grumpkinG1Data"),t=new Gc(this.numPoints),r=this.numPoints*64;!n||n.length<r?(this.g1Data=await t.downloadG1Data(),await Tr("grumpkinG1Data",this.g1Data)):this.g1Data=n}getG1Data(){return this.g1Data}}var Dr;try{Dr=new TextDecoder}catch{}var B,qe,m=0,se={},Y,Ye,Pe=0,De=0,be,Ne,Ee=[],Z,fs={useRecords:!1,mapsAsObjects:!0};class wa{}const ga=new wa;ga.name="MessagePack 0xC1";var Qe=!1,cs=2,Nc;class Ft{constructor(n){n&&(n.useRecords===!1&&n.mapsAsObjects===void 0&&(n.mapsAsObjects=!0),n.sequential&&n.trusted!==!1&&(n.trusted=!0,!n.structures&&n.useRecords!=!1&&(n.structures=[],n.maxSharedStructures||(n.maxSharedStructures=0))),n.structures?n.structures.sharedLength=n.structures.length:n.getStructures&&((n.structures=[]).uninitialized=!0,n.structures.sharedLength=0),n.int64AsNumber&&(n.int64AsType="number")),Object.assign(this,n)}unpack(n,t){if(B)return va(()=>(Or(),this?this.unpack(n,t):Ft.prototype.unpack.call(fs,n,t)));!n.buffer&&n.constructor===ArrayBuffer&&(n=typeof Ve<"u"?Ve.from(n):new Uint8Array(n)),typeof t=="object"?(qe=t.end||n.length,m=t.start||0):(m=0,qe=t>-1?t:n.length),De=0,Ye=null,be=null,B=n;try{Z=n.dataView||(n.dataView=new DataView(n.buffer,n.byteOffset,n.byteLength))}catch(r){throw B=null,n instanceof Uint8Array?r:new Error("Source must be a Uint8Array or Buffer but was a "+(n&&typeof n=="object"?n.constructor.name:typeof n))}if(this instanceof Ft){if(se=this,this.structures)return Y=this.structures,xn(t);(!Y||Y.length>0)&&(Y=[])}else se=fs,(!Y||Y.length>0)&&(Y=[]);return xn(t)}unpackMultiple(n,t){let r,i=0;try{Qe=!0;let s=n.length,l=this?this.unpack(n,s):Nn.unpack(n,s);if(t){if(t(l,i,m)===!1)return;for(;m<s;)if(i=m,t(xn(),i,m)===!1)return}else{for(r=[l];m<s;)i=m,r.push(xn());return r}}catch(s){throw s.lastPosition=i,s.values=r,s}finally{Qe=!1,Or()}}_mergeStructures(n,t){n=n||[],Object.isFrozen(n)&&(n=n.map(r=>r.slice(0)));for(let r=0,i=n.length;r<i;r++){let s=n[r];s&&(s.isShared=!0,r>=32&&(s.highByte=r-32>>5))}n.sharedLength=n.length;for(let r in t||[])if(r>=0){let i=n[r],s=t[r];s&&(i&&((n.restoreStructures||(n.restoreStructures=[]))[r]=i),n[r]=s)}return this.structures=n}decode(n,t){return this.unpack(n,t)}}function xn(e){try{if(!se.trusted&&!Qe){let t=Y.sharedLength||0;t<Y.length&&(Y.length=t)}let n;if(se.randomAccessStructure&&B[m]<64&&B[m]>=32&&Nc||(n=he()),be&&(m=be.postBundlePosition,be=null),Qe&&(Y.restoreStructures=null),m==qe)Y&&Y.restoreStructures&&us(),Y=null,B=null,Ne&&(Ne=null);else{if(m>qe)throw new Error("Unexpected end of MessagePack data");if(!Qe){let t;try{t=JSON.stringify(n,(r,i)=>typeof i=="bigint"?`${i}n`:i).slice(0,100)}catch(r){t="(JSON view not available "+r+")"}throw new Error("Data read, but end of buffer not reached "+t)}}return n}catch(n){throw Y&&Y.restoreStructures&&us(),Or(),(n instanceof RangeError||n.message.startsWith("Unexpected end of buffer")||m>qe)&&(n.incomplete=!0),n}}function us(){for(let e in Y.restoreStructures)Y[e]=Y.restoreStructures[e];Y.restoreStructures=null}function he(){let e=B[m++];if(e<160)if(e<128){if(e<64)return e;{let n=Y[e&63]||se.getStructures&&ya()[e&63];return n?(n.read||(n.read=ti(n,e&63)),n.read()):e}}else if(e<144)if(e-=128,se.mapsAsObjects){let n={};for(let t=0;t<e;t++){let r=Ea();r==="__proto__"&&(r="__proto_"),n[r]=he()}return n}else{let n=new Map;for(let t=0;t<e;t++)n.set(he(),he());return n}else{e-=144;let n=new Array(e);for(let t=0;t<e;t++)n[t]=he();return se.freezeData?Object.freeze(n):n}else if(e<192){let n=e-160;if(De>=m)return Ye.slice(m-Pe,(m+=n)-Pe);if(De==0&&qe<140){let t=n<16?ni(n):xa(n);if(t!=null)return t}return Ur(n)}else{let n;switch(e){case 192:return null;case 193:return be?(n=he(),n>0?be[1].slice(be.position1,be.position1+=n):be[0].slice(be.position0,be.position0-=n)):ga;case 194:return!1;case 195:return!0;case 196:if(n=B[m++],n===void 0)throw new Error("Unexpected end of buffer");return pr(n);case 197:return n=Z.getUint16(m),m+=2,pr(n);case 198:return n=Z.getUint32(m),m+=4,pr(n);case 199:return tt(B[m++]);case 200:return n=Z.getUint16(m),m+=2,tt(n);case 201:return n=Z.getUint32(m),m+=4,tt(n);case 202:if(n=Z.getFloat32(m),se.useFloat32>2){let t=ri[(B[m]&127)<<1|B[m+1]>>7];return m+=4,(t*n+(n>0?.5:-.5)>>0)/t}return m+=4,n;case 203:return n=Z.getFloat64(m),m+=8,n;case 204:return B[m++];case 205:return n=Z.getUint16(m),m+=2,n;case 206:return n=Z.getUint32(m),m+=4,n;case 207:return se.int64AsType==="number"?(n=Z.getUint32(m)*4294967296,n+=Z.getUint32(m+4)):se.int64AsType==="string"?n=Z.getBigUint64(m).toString():se.int64AsType==="auto"?(n=Z.getBigUint64(m),n<=BigInt(2)<<BigInt(52)&&(n=Number(n))):n=Z.getBigUint64(m),m+=8,n;case 208:return Z.getInt8(m++);case 209:return n=Z.getInt16(m),m+=2,n;case 210:return n=Z.getInt32(m),m+=4,n;case 211:return se.int64AsType==="number"?(n=Z.getInt32(m)*4294967296,n+=Z.getUint32(m+4)):se.int64AsType==="string"?n=Z.getBigInt64(m).toString():se.int64AsType==="auto"?(n=Z.getBigInt64(m),n>=BigInt(-2)<<BigInt(52)&&n<=BigInt(2)<<BigInt(52)&&(n=Number(n))):n=Z.getBigInt64(m),m+=8,n;case 212:if(n=B[m++],n==114)return bs(B[m++]&63);{let t=Ee[n];if(t)return t.read?(m++,t.read(he())):t.noBuffer?(m++,t()):t(B.subarray(m,++m));throw new Error("Unknown extension "+n)}case 213:return n=B[m],n==114?(m++,bs(B[m++]&63,B[m++])):tt(2);case 214:return tt(4);case 215:return tt(8);case 216:return tt(16);case 217:return n=B[m++],De>=m?Ye.slice(m-Pe,(m+=n)-Pe):Kc(n);case 218:return n=Z.getUint16(m),m+=2,De>=m?Ye.slice(m-Pe,(m+=n)-Pe):Wc(n);case 219:return n=Z.getUint32(m),m+=4,De>=m?Ye.slice(m-Pe,(m+=n)-Pe):jc(n);case 220:return n=Z.getUint16(m),m+=2,hs(n);case 221:return n=Z.getUint32(m),m+=4,hs(n);case 222:return n=Z.getUint16(m),m+=2,_s(n);case 223:return n=Z.getUint32(m),m+=4,_s(n);default:if(e>=224)return e-256;if(e===void 0){let t=new Error("Unexpected end of MessagePack data");throw t.incomplete=!0,t}throw new Error("Unknown MessagePack token "+e)}}}const $c=/^[a-zA-Z_$][a-zA-Z\d_$]*$/;function ti(e,n){function t(){if(t.count++>cs){let i;try{i=e.read=new Function("r","return function(){return "+(se.freezeData?"Object.freeze":"")+"({"+e.map(s=>s==="__proto__"?"__proto_:r()":$c.test(s)?s+":r()":"["+JSON.stringify(s)+"]:r()").join(",")+"})}")(he)}catch{return cs=1/0,t()}return e.read0=i,e.highByte===0&&(e.read=ds(n,e.read)),i()}let r={};for(let i=0,s=e.length;i<s;i++){let l=e[i];l==="__proto__"&&(l="__proto_"),r[l]=he()}return se.freezeData?Object.freeze(r):r}return t.count=0,e.read0=t,e.highByte===0?ds(n,t):t}const ds=(e,n)=>function(){let t=B[m++];if(t===0)return n();let r=e<32?-(e+(t<<5)):e+(t<<5),i=Y[r]||ya()[r];if(!i)throw new Error("Record id is not defined for "+r);return i.read||(i.read=ti(i,e)),i.read()};function ya(){let e=va(()=>(B=null,se.getStructures()));return Y=se._mergeStructures(e,Y)}var Ur=un,Kc=un,Wc=un,jc=un;function un(e){let n;if(e<16&&(n=ni(e)))return n;if(e>64&&Dr)return Dr.decode(B.subarray(m,m+=e));const t=m+e,r=[];for(n="";m<t;){const i=B[m++];if(!(i&128))r.push(i);else if((i&224)===192){const s=B[m++]&63,l=(i&31)<<6|s;l<128?r.push(65533):r.push(l)}else if((i&240)===224){const s=B[m++]&63,l=B[m++]&63,u=(i&31)<<12|s<<6|l;u<2048||u>=55296&&u<=57343?r.push(65533):r.push(u)}else if((i&248)===240){const s=B[m++]&63,l=B[m++]&63,u=B[m++]&63;let _=(i&7)<<18|s<<12|l<<6|u;_<65536||_>1114111?r.push(65533):(_>65535&&(_-=65536,r.push(_>>>10&1023|55296),_=56320|_&1023),r.push(_))}else r.push(65533);r.length>=4096&&(n+=pe.apply(String,r),r.length=0)}return r.length>0&&(n+=pe.apply(String,r)),n}function hs(e){let n=new Array(e);for(let t=0;t<e;t++)n[t]=he();return se.freezeData?Object.freeze(n):n}function _s(e){if(se.mapsAsObjects){let n={};for(let t=0;t<e;t++){let r=Ea();r==="__proto__"&&(r="__proto_"),n[r]=he()}return n}else{let n=new Map;for(let t=0;t<e;t++)n.set(he(),he());return n}}var pe=String.fromCharCode;function xa(e){let n=m,t=new Array(e);for(let r=0;r<e;r++){const i=B[m++];if((i&128)>0){m=n;return}t[r]=i}return pe.apply(String,t)}function ni(e){if(e<4)if(e<2){if(e===0)return"";{let n=B[m++];if((n&128)>1){m-=1;return}return pe(n)}}else{let n=B[m++],t=B[m++];if((n&128)>0||(t&128)>0){m-=2;return}if(e<3)return pe(n,t);let r=B[m++];if((r&128)>0){m-=3;return}return pe(n,t,r)}else{let n=B[m++],t=B[m++],r=B[m++],i=B[m++];if((n&128)>0||(t&128)>0||(r&128)>0||(i&128)>0){m-=4;return}if(e<6){if(e===4)return pe(n,t,r,i);{let s=B[m++];if((s&128)>0){m-=5;return}return pe(n,t,r,i,s)}}else if(e<8){let s=B[m++],l=B[m++];if((s&128)>0||(l&128)>0){m-=6;return}if(e<7)return pe(n,t,r,i,s,l);let u=B[m++];if((u&128)>0){m-=7;return}return pe(n,t,r,i,s,l,u)}else{let s=B[m++],l=B[m++],u=B[m++],_=B[m++];if((s&128)>0||(l&128)>0||(u&128)>0||(_&128)>0){m-=8;return}if(e<10){if(e===8)return pe(n,t,r,i,s,l,u,_);{let d=B[m++];if((d&128)>0){m-=9;return}return pe(n,t,r,i,s,l,u,_,d)}}else if(e<12){let d=B[m++],f=B[m++];if((d&128)>0||(f&128)>0){m-=10;return}if(e<11)return pe(n,t,r,i,s,l,u,_,d,f);let v=B[m++];if((v&128)>0){m-=11;return}return pe(n,t,r,i,s,l,u,_,d,f,v)}else{let d=B[m++],f=B[m++],v=B[m++],k=B[m++];if((d&128)>0||(f&128)>0||(v&128)>0||(k&128)>0){m-=12;return}if(e<14){if(e===12)return pe(n,t,r,i,s,l,u,_,d,f,v,k);{let x=B[m++];if((x&128)>0){m-=13;return}return pe(n,t,r,i,s,l,u,_,d,f,v,k,x)}}else{let x=B[m++],z=B[m++];if((x&128)>0||(z&128)>0){m-=14;return}if(e<15)return pe(n,t,r,i,s,l,u,_,d,f,v,k,x,z);let M=B[m++];if((M&128)>0){m-=15;return}return pe(n,t,r,i,s,l,u,_,d,f,v,k,x,z,M)}}}}}function ps(){let e=B[m++],n;if(e<192)n=e-160;else switch(e){case 217:n=B[m++];break;case 218:n=Z.getUint16(m),m+=2;break;case 219:n=Z.getUint32(m),m+=4;break;default:throw new Error("Expected string")}return un(n)}function pr(e){return se.copyBuffers?Uint8Array.prototype.slice.call(B,m,m+=e):B.subarray(m,m+=e)}function tt(e){let n=B[m++];if(Ee[n]){let t;return Ee[n](B.subarray(m,t=m+=e),r=>{m=r;try{return he()}finally{m=t}})}else throw new Error("Unknown extension type "+n)}var ms=new Array(4096);function Ea(){let e=B[m++];if(e>=160&&e<192){if(e=e-160,De>=m)return Ye.slice(m-Pe,(m+=e)-Pe);if(!(De==0&&qe<180))return Ur(e)}else return m--,ka(he());let n=(e<<5^(e>1?Z.getUint16(m):e>0?B[m]:0))&4095,t=ms[n],r=m,i=m+e-3,s,l=0;if(t&&t.bytes==e){for(;r<i;){if(s=Z.getUint32(r),s!=t[l++]){r=1879048192;break}r+=4}for(i+=3;r<i;)if(s=B[r++],s!=t[l++]){r=1879048192;break}if(r===i)return m=r,t.string;i-=3,r=m}for(t=[],ms[n]=t,t.bytes=e;r<i;)s=Z.getUint32(r),t.push(s),r+=4;for(i+=3;r<i;)s=B[r++],t.push(s);let u=e<16?ni(e):xa(e);return u!=null?t.string=u:t.string=Ur(e)}function ka(e){if(typeof e=="string")return e;if(typeof e=="number"||typeof e=="boolean"||typeof e=="bigint")return e.toString();if(e==null)return e+"";if(se.allowArraysInMapKeys&&Array.isArray(e)&&e.flat().every(n=>["string","number","boolean","bigint"].includes(typeof n)))return e.flat().toString();throw new Error(`Invalid property type for record: ${typeof e}`)}const bs=(e,n)=>{let t=he().map(ka),r=e;n!==void 0&&(e=e<32?-((n<<5)+e):(n<<5)+e,t.highByte=n);let i=Y[e];return i&&(i.isShared||Qe)&&((Y.restoreStructures||(Y.restoreStructures=[]))[e]=i),Y[e]=t,t.read=ti(t,r),(t.read0||t.read)()};Ee[0]=()=>{};Ee[0].noBuffer=!0;Ee[66]=e=>{let n=e.byteLength%8||8,t=BigInt(e[0]&128?e[0]-256:e[0]);for(let r=1;r<n;r++)t<<=BigInt(8),t+=BigInt(e[r]);if(e.byteLength!==n){let r=new DataView(e.buffer,e.byteOffset,e.byteLength),i=(s,l)=>{let u=l-s;if(u<=40){let v=r.getBigUint64(s);for(let k=s+8;k<l;k+=8)v<<=BigInt(64),v|=r.getBigUint64(k);return v}let _=s+(u>>4<<3),d=i(s,_),f=i(_,l);return d<<BigInt((l-_)*8)|f};t=t<<BigInt((r.byteLength-n)*8)|i(n,r.byteLength)}return t};let ws={Error,EvalError,RangeError,ReferenceError,SyntaxError,TypeError,URIError,AggregateError:typeof AggregateError=="function"?AggregateError:null};Ee[101]=()=>{let e=he();if(!ws[e[0]]){let n=Error(e[1],{cause:e[2]});return n.name=e[0],n}return ws[e[0]](e[1],{cause:e[2]})};Ee[105]=e=>{if(se.structuredClone===!1)throw new Error("Structured clone extension is disabled");let n=Z.getUint32(m-4);Ne||(Ne=new Map);let t=B[m],r;t>=144&&t<160||t==220||t==221?r=[]:t>=128&&t<144||t==222||t==223?r=new Map:(t>=199&&t<=201||t>=212&&t<=216)&&B[m+1]===115?r=new Set:r={};let i={target:r};Ne.set(n,i);let s=he();if(i.used)Object.assign(r,s);else return i.target=s;if(r instanceof Map)for(let[l,u]of s.entries())r.set(l,u);if(r instanceof Set)for(let l of Array.from(s))r.add(l);return r};Ee[112]=e=>{if(se.structuredClone===!1)throw new Error("Structured clone extension is disabled");let n=Z.getUint32(m-4),t=Ne.get(n);return t.used=!0,t.target};Ee[115]=()=>new Set(he());const Sa=["Int8","Uint8","Uint8Clamped","Int16","Uint16","Int32","Uint32","Float32","Float64","BigInt64","BigUint64"].map(e=>e+"Array");let Zc=typeof globalThis=="object"?globalThis:window;Ee[116]=e=>{let n=e[0],t=Uint8Array.prototype.slice.call(e,1).buffer,r=Sa[n];if(!r){if(n===16)return t;if(n===17)return new DataView(t);throw new Error("Could not find typed array for code "+n)}return new Zc[r](t)};Ee[120]=()=>{let e=he();return new RegExp(e[0],e[1])};const Yc=[];Ee[98]=e=>{let n=(e[0]<<24)+(e[1]<<16)+(e[2]<<8)+e[3],t=m;return m+=n-e.length,be=Yc,be=[ps(),ps()],be.position0=0,be.position1=0,be.postBundlePosition=m,m=t,he()};Ee[255]=e=>e.length==4?new Date((e[0]*16777216+(e[1]<<16)+(e[2]<<8)+e[3])*1e3):e.length==8?new Date(((e[0]<<22)+(e[1]<<14)+(e[2]<<6)+(e[3]>>2))/1e6+((e[3]&3)*4294967296+e[4]*16777216+(e[5]<<16)+(e[6]<<8)+e[7])*1e3):e.length==12?new Date(((e[0]<<24)+(e[1]<<16)+(e[2]<<8)+e[3])/1e6+((e[4]&128?-281474976710656:0)+e[6]*1099511627776+e[7]*4294967296+e[8]*16777216+(e[9]<<16)+(e[10]<<8)+e[11])*1e3):new Date("invalid");function va(e){let n=qe,t=m,r=Pe,i=De,s=Ye,l=Ne,u=be,_=new Uint8Array(B.slice(0,qe)),d=Y,f=Y.slice(0,Y.length),v=se,k=Qe,x=e();return qe=n,m=t,Pe=r,De=i,Ye=s,Ne=l,be=u,B=_,Qe=k,Y=d,Y.splice(0,Y.length,...f),se=v,Z=new DataView(B.buffer,B.byteOffset,B.byteLength),x}function Or(){B=null,Ne=null,Y=null}const ri=new Array(147);for(let e=0;e<256;e++)ri[e]=+("1e"+Math.floor(45.15-e*.30103));const Xc=Ft;var Nn=new Ft({useRecords:!1});Nn.unpack;Nn.unpackMultiple;Nn.unpack;let Jc=new Float32Array(1);new Uint8Array(Jc.buffer,0,4);let Fn;try{Fn=new TextEncoder}catch{}let Mr,qr;const Bt=typeof Ve<"u",En=Bt?function(e){return Ve.allocUnsafeSlow(e)}:Uint8Array,Ca=Bt?Ve:Uint8Array,gs=Bt?4294967296:2144337920;let g,Mt,ie,b=0,ge,fe=null,Qc;const eu=21760,tu=/[\u0080-\uFFFF]/,xt=Symbol("record-id");class Ra extends Ft{constructor(n){super(n),this.offset=0;let t,r,i,s,l=Ca.prototype.utf8Write?function(w,F){return g.utf8Write(w,F,g.byteLength-F)}:Fn&&Fn.encodeInto?function(w,F){return Fn.encodeInto(w,g.subarray(F)).written}:!1,u=this;n||(n={});let _=n&&n.sequential,d=n.structures||n.saveStructures,f=n.maxSharedStructures;if(f==null&&(f=d?32:0),f>8160)throw new Error("Maximum maxSharedStructure is 8160");n.structuredClone&&n.moreTypes==null&&(this.moreTypes=!0);let v=n.maxOwnStructures;v==null&&(v=d?32:64),!this.structures&&n.useRecords!=!1&&(this.structures=[]);let k=f>32||v+f>64,x=f+64,z=f+v+64;if(z>8256)throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");let M=[],G=0,q=0;this.pack=this.encode=function(w,F){if(g||(g=new En(8192),ie=g.dataView||(g.dataView=new DataView(g.buffer,0,8192)),b=0),ge=g.length-10,ge-b<2048?(g=new En(g.length),ie=g.dataView||(g.dataView=new DataView(g.buffer,0,g.length)),ge=g.length-10,b=0):b=b+7&2147483640,t=b,F&ou&&(b+=F&255),s=u.structuredClone?new Map:null,u.bundleStrings&&typeof w!="string"?(fe=[],fe.size=1/0):fe=null,i=u.structures,i){i.uninitialized&&(i=u._mergeStructures(u.getStructures()));let P=i.sharedLength||0;if(P>f)throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to "+i.sharedLength);if(!i.transitions){i.transitions=Object.create(null);for(let R=0;R<P;R++){let U=i[R];if(!U)continue;let O,T=i.transitions;for(let Q=0,ee=U.length;Q<ee;Q++){let Ce=U[Q];O=T[Ce],O||(O=T[Ce]=Object.create(null)),T=O}T[xt]=R+64}this.lastNamedStructuresLength=P}_||(i.nextId=P+64)}r&&(r=!1);let A;try{u.randomAccessStructure&&!u.readOnlyStructures&&w&&typeof w=="object"?w.constructor===Object?ve(w):w.constructor!==Map&&!Array.isArray(w)&&!qr.some(R=>w instanceof R)?ve(w.toJSON?w.toJSON():w):C(w):C(w);let P=fe;if(fe&&xs(t,C,0),s&&s.idsToInsert){let R=s.idsToInsert.sort((Q,ee)=>Q.offset>ee.offset?1:-1),U=R.length,O=-1;for(;P&&U>0;){let Q=R[--U].offset+t;Q<P.stringsPosition+t&&O===-1&&(O=0),Q>P.position+t?O>=0&&(O+=6):(O>=0&&(ie.setUint32(P.position+t,ie.getUint32(P.position+t)+O),O=-1),P=P.previous,U++)}O>=0&&P&&ie.setUint32(P.position+t,ie.getUint32(P.position+t)+O),b+=R.length*6,b>ge&&V(b),u.offset=b;let T=nu(g.subarray(t,b),R);return s=null,T}return u.offset=b,F&su?(g.start=t,g.end=b,g):g.subarray(t,b)}catch(P){throw A=P,P}finally{if(i&&(K(),r&&u.saveStructures)){let P=i.sharedLength||0,R=g.subarray(t,b),U=ru(i,u);if(!A)return u.saveStructures(U,U.isCompatible)===!1?(i.uninitialized=!0,u.pack(w,F)):(u.lastNamedStructuresLength=P,g.length>1073741824&&(g=null),R)}g.length>1073741824&&(g=null),F&au&&(b=t)}};const K=()=>{q<10&&q++;let w=i.sharedLength||0;if(i.length>w&&!_&&(i.length=w),G>1e4)i.transitions=null,q=0,G=0,M.length>0&&(M=[]);else if(M.length>0&&!_){for(let F=0,A=M.length;F<A;F++)M[F][xt]=0;M=[]}},L=w=>{var F=w.length;F<16?g[b++]=144|F:F<65536?(g[b++]=220,g[b++]=F>>8,g[b++]=F&255):(g[b++]=221,ie.setUint32(b,F),b+=4);for(let A=0;A<F;A++)C(w[A])},C=w=>{b>ge&&(g=V(b));var F=typeof w,A;if(F==="string"){let P=w.length;if(fe&&P>=4&&P<4096){if((fe.size+=P)>eu){let T,Q=(fe[0]?fe[0].length*3+fe[1].length:0)+10;b+Q>ge&&(g=V(b+Q));let ee;fe.position?(ee=fe,g[b]=200,b+=3,g[b++]=98,T=b-t,b+=4,xs(t,C,0),ie.setUint16(T+t-3,b-t-T)):(g[b++]=214,g[b++]=98,T=b-t,b+=4),fe=["",""],fe.previous=ee,fe.size=0,fe.position=T}let O=tu.test(w);fe[O?0:1]+=w,g[b++]=193,C(O?-P:P);return}let R;P<32?R=1:P<256?R=2:P<65536?R=3:R=5;let U=P*3;if(b+U>ge&&(g=V(b+U)),P<64||!l){let O,T,Q,ee=b+R;for(O=0;O<P;O++)T=w.charCodeAt(O),T<128?g[ee++]=T:T<2048?(g[ee++]=T>>6|192,g[ee++]=T&63|128):(T&64512)===55296&&((Q=w.charCodeAt(O+1))&64512)===56320?(T=65536+((T&1023)<<10)+(Q&1023),O++,g[ee++]=T>>18|240,g[ee++]=T>>12&63|128,g[ee++]=T>>6&63|128,g[ee++]=T&63|128):(g[ee++]=T>>12|224,g[ee++]=T>>6&63|128,g[ee++]=T&63|128);A=ee-b-R}else A=l(w,b+R);A<32?g[b++]=160|A:A<256?(R<2&&g.copyWithin(b+2,b+1,b+1+A),g[b++]=217,g[b++]=A):A<65536?(R<3&&g.copyWithin(b+3,b+2,b+2+A),g[b++]=218,g[b++]=A>>8,g[b++]=A&255):(R<5&&g.copyWithin(b+5,b+3,b+3+A),g[b++]=219,ie.setUint32(b,A),b+=4),b+=A}else if(F==="number")if(w>>>0===w)w<32||w<128&&this.useRecords===!1||w<64&&!this.randomAccessStructure?g[b++]=w:w<256?(g[b++]=204,g[b++]=w):w<65536?(g[b++]=205,g[b++]=w>>8,g[b++]=w&255):(g[b++]=206,ie.setUint32(b,w),b+=4);else if(w>>0===w)w>=-32?g[b++]=256+w:w>=-128?(g[b++]=208,g[b++]=w+256):w>=-32768?(g[b++]=209,ie.setInt16(b,w),b+=2):(g[b++]=210,ie.setInt32(b,w),b+=4);else{let P;if((P=this.useFloat32)>0&&w<4294967296&&w>=-2147483648){g[b++]=202,ie.setFloat32(b,w);let R;if(P<4||(R=w*ri[(g[b]&127)<<1|g[b+1]>>7])>>0===R){b+=4;return}else b--}g[b++]=203,ie.setFloat64(b,w),b+=8}else if(F==="object"||F==="function")if(!w)g[b++]=192;else{if(s){let R=s.get(w);if(R){if(!R.id){let U=s.idsToInsert||(s.idsToInsert=[]);R.id=U.push(R)}g[b++]=214,g[b++]=112,ie.setUint32(b,R.id),b+=4;return}else s.set(w,{offset:b-t})}let P=w.constructor;if(P===Object)N(w);else if(P===Array)L(w);else if(P===Map)if(this.mapAsEmptyObject)g[b++]=128;else{A=w.size,A<16?g[b++]=128|A:A<65536?(g[b++]=222,g[b++]=A>>8,g[b++]=A&255):(g[b++]=223,ie.setUint32(b,A),b+=4);for(let[R,U]of w)C(R),C(U)}else{for(let R=0,U=Mr.length;R<U;R++){let O=qr[R];if(w instanceof O){let T=Mr[R];if(T.write){T.type&&(g[b++]=212,g[b++]=T.type,g[b++]=0);let _e=T.write.call(this,w);_e===w?Array.isArray(w)?L(w):N(w):C(_e);return}let Q=g,ee=ie,Ce=b;g=null;let ne;try{ne=T.pack.call(this,w,_e=>(g=Q,Q=null,b+=_e,b>ge&&V(b),{target:g,targetView:ie,position:b-_e}),C)}finally{Q&&(g=Q,ie=ee,b=Ce,ge=g.length-10)}ne&&(ne.length+b>ge&&V(ne.length+b),b=ys(ne,g,b,T.type));return}}if(Array.isArray(w))L(w);else{if(w.toJSON){const R=w.toJSON();if(R!==w)return C(R)}if(F==="function")return C(this.writeFunction&&this.writeFunction(w));N(w)}}}else if(F==="boolean")g[b++]=w?195:194;else if(F==="bigint"){if(w<9223372036854776e3&&w>=-9223372036854776e3)g[b++]=211,ie.setBigInt64(b,w);else if(w<18446744073709552e3&&w>0)g[b++]=207,ie.setBigUint64(b,w);else if(this.largeBigIntToFloat)g[b++]=203,ie.setFloat64(b,Number(w));else{if(this.largeBigIntToString)return C(w.toString());if(this.useBigIntExtension||this.moreTypes){let P=w<0?BigInt(-1):BigInt(0),R;if(w>>BigInt(65536)===P){let U=BigInt(18446744073709552e3)-BigInt(1),O=[];for(;O.push(w&U),w>>BigInt(63)!==P;)w>>=BigInt(64);R=new Uint8Array(new BigUint64Array(O).buffer),R.reverse()}else{let U=w<0,O=(U?~w:w).toString(16);if(O.length%2?O="0"+O:parseInt(O.charAt(0),16)>=8&&(O="00"+O),Bt)R=Ve.from(O,"hex");else{R=new Uint8Array(O.length/2);for(let T=0;T<R.length;T++)R[T]=parseInt(O.slice(T*2,T*2+2),16)}if(U)for(let T=0;T<R.length;T++)R[T]=~R[T]}R.length+b>ge&&V(R.length+b),b=ys(R,g,b,66);return}else throw new RangeError(w+" was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")}b+=8}else if(F==="undefined")this.encodeUndefinedAsNil?g[b++]=192:(g[b++]=212,g[b++]=0,g[b++]=0);else throw new Error("Unknown type: "+F)},j=this.variableMapSize||this.coercibleKeyAsNumber||this.skipValues?w=>{let F;if(this.skipValues){F=[];for(let R in w)(typeof w.hasOwnProperty!="function"||w.hasOwnProperty(R))&&!this.skipValues.includes(w[R])&&F.push(R)}else F=Object.keys(w);let A=F.length;A<16?g[b++]=128|A:A<65536?(g[b++]=222,g[b++]=A>>8,g[b++]=A&255):(g[b++]=223,ie.setUint32(b,A),b+=4);let P;if(this.coercibleKeyAsNumber)for(let R=0;R<A;R++){P=F[R];let U=Number(P);C(isNaN(U)?P:U),C(w[P])}else for(let R=0;R<A;R++)C(P=F[R]),C(w[P])}:w=>{g[b++]=222;let F=b-t;b+=2;let A=0;for(let P in w)(typeof w.hasOwnProperty!="function"||w.hasOwnProperty(P))&&(C(P),C(w[P]),A++);if(A>65535)throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');g[F+++t]=A>>8,g[F+t]=A&255},ae=this.useRecords===!1?j:n.progressiveRecords&&!k?w=>{let F,A=i.transitions||(i.transitions=Object.create(null)),P=b++-t,R;for(let U in w)if(typeof w.hasOwnProperty!="function"||w.hasOwnProperty(U)){if(F=A[U],F)A=F;else{let O=Object.keys(w),T=A;A=i.transitions;let Q=0;for(let ee=0,Ce=O.length;ee<Ce;ee++){let ne=O[ee];F=A[ne],F||(F=A[ne]=Object.create(null),Q++),A=F}P+t+1==b?(b--,D(A,O,Q)):$(A,O,P,Q),R=!0,A=T[U]}C(w[U])}if(!R){let U=A[xt];U?g[P+t]=U:$(A,Object.keys(w),P,0)}}:w=>{let F,A=i.transitions||(i.transitions=Object.create(null)),P=0;for(let U in w)(typeof w.hasOwnProperty!="function"||w.hasOwnProperty(U))&&(F=A[U],F||(F=A[U]=Object.create(null),P++),A=F);let R=A[xt];R?R>=96&&k?(g[b++]=((R-=96)&31)+96,g[b++]=R>>5):g[b++]=R:D(A,A.__keys__||Object.keys(w),P);for(let U in w)(typeof w.hasOwnProperty!="function"||w.hasOwnProperty(U))&&C(w[U])},H=typeof this.useRecords=="function"&&this.useRecords,N=H?w=>{H(w)?ae(w):j(w)}:ae,V=w=>{let F;if(w>16777216){if(w-t>gs)throw new Error("Packed buffer would be larger than maximum buffer size");F=Math.min(gs,Math.round(Math.max((w-t)*(w>67108864?1.25:2),4194304)/4096)*4096)}else F=(Math.max(w-t<<2,g.length-1)>>12)+1<<12;let A=new En(F);return ie=A.dataView||(A.dataView=new DataView(A.buffer,0,F)),w=Math.min(w,g.length),g.copy?g.copy(A,0,t,w):A.set(g.slice(t,w)),b-=t,t=0,ge=A.length-10,g=A},D=(w,F,A)=>{let P=i.nextId;P||(P=64),P<x&&this.shouldShareStructure&&!this.shouldShareStructure(F)?(P=i.nextOwnId,P<z||(P=x),i.nextOwnId=P+1):(P>=z&&(P=x),i.nextId=P+1);let R=F.highByte=P>=96&&k?P-96>>5:-1;w[xt]=P,w.__keys__=F,i[P-64]=F,P<x?(F.isShared=!0,i.sharedLength=P-63,r=!0,R>=0?(g[b++]=(P&31)+96,g[b++]=R):g[b++]=P):(R>=0?(g[b++]=213,g[b++]=114,g[b++]=(P&31)+96,g[b++]=R):(g[b++]=212,g[b++]=114,g[b++]=P),A&&(G+=q*A),M.length>=v&&(M.shift()[xt]=0),M.push(w),C(F))},$=(w,F,A,P)=>{let R=g,U=b,O=ge,T=t;g=Mt,b=0,t=0,g||(Mt=g=new En(8192)),ge=g.length-10,D(w,F,P),Mt=g;let Q=b;if(g=R,b=U,ge=O,t=T,Q>1){let ee=b+Q-1;ee>ge&&V(ee);let Ce=A+t;g.copyWithin(Ce+Q,Ce+1,b),g.set(Mt.slice(0,Q),Ce),b=ee}else g[A+t]=Mt[0]},ve=w=>{let F=Qc(w,g,t,b,i,V,(A,P,R)=>{if(R)return r=!0;b=P;let U=g;return C(A),K(),U!==g?{position:b,targetView:ie,target:g}:b},this);if(F===0)return N(w);b=F}}useBuffer(n){g=n,g.dataView||(g.dataView=new DataView(g.buffer,g.byteOffset,g.byteLength)),ie=g.dataView,b=0}set position(n){b=n}get position(){return b}clearSharedData(){this.structures&&(this.structures=[]),this.typedStructs&&(this.typedStructs=[])}}qr=[Date,Set,Error,RegExp,ArrayBuffer,Object.getPrototypeOf(Uint8Array.prototype).constructor,DataView,wa];Mr=[{pack(e,n,t){let r=e.getTime()/1e3;if((this.useTimestamp32||e.getMilliseconds()===0)&&r>=0&&r<4294967296){let{target:i,targetView:s,position:l}=n(6);i[l++]=214,i[l++]=255,s.setUint32(l,r)}else if(r>0&&r<4294967296){let{target:i,targetView:s,position:l}=n(10);i[l++]=215,i[l++]=255,s.setUint32(l,e.getMilliseconds()*4e6+(r/1e3/4294967296>>0)),s.setUint32(l+4,r)}else if(isNaN(r)){if(this.onInvalidDate)return n(0),t(this.onInvalidDate());let{target:i,targetView:s,position:l}=n(3);i[l++]=212,i[l++]=255,i[l++]=255}else{let{target:i,targetView:s,position:l}=n(15);i[l++]=199,i[l++]=12,i[l++]=255,s.setUint32(l,e.getMilliseconds()*1e6),s.setBigInt64(l+4,BigInt(Math.floor(r)))}}},{pack(e,n,t){if(this.setAsEmptyObject)return n(0),t({});let r=Array.from(e),{target:i,position:s}=n(this.moreTypes?3:0);this.moreTypes&&(i[s++]=212,i[s++]=115,i[s++]=0),t(r)}},{pack(e,n,t){let{target:r,position:i}=n(this.moreTypes?3:0);this.moreTypes&&(r[i++]=212,r[i++]=101,r[i++]=0),t([e.name,e.message,e.cause])}},{pack(e,n,t){let{target:r,position:i}=n(this.moreTypes?3:0);this.moreTypes&&(r[i++]=212,r[i++]=120,r[i++]=0),t([e.source,e.flags])}},{pack(e,n){this.moreTypes?mr(e,16,n):br(Bt?Ve.from(e):new Uint8Array(e),n)}},{pack(e,n){let t=e.constructor;t!==Ca&&this.moreTypes?mr(e,Sa.indexOf(t.name),n):br(e,n)}},{pack(e,n){this.moreTypes?mr(e,17,n):br(Bt?Ve.from(e):new Uint8Array(e),n)}},{pack(e,n){let{target:t,position:r}=n(1);t[r]=193}}];function mr(e,n,t,r){let i=e.byteLength;if(i+1<256){var{target:s,position:l}=t(4+i);s[l++]=199,s[l++]=i+1}else if(i+1<65536){var{target:s,position:l}=t(5+i);s[l++]=200,s[l++]=i+1>>8,s[l++]=i+1&255}else{var{target:s,position:l,targetView:u}=t(7+i);s[l++]=201,u.setUint32(l,i+1),l+=4}s[l++]=116,s[l++]=n,e.buffer||(e=new Uint8Array(e)),s.set(new Uint8Array(e.buffer,e.byteOffset,e.byteLength),l)}function br(e,n){let t=e.byteLength;var r,i;if(t<256){var{target:r,position:i}=n(t+2);r[i++]=196,r[i++]=t}else if(t<65536){var{target:r,position:i}=n(t+3);r[i++]=197,r[i++]=t>>8,r[i++]=t&255}else{var{target:r,position:i,targetView:s}=n(t+5);r[i++]=198,s.setUint32(i,t),i+=4}r.set(e,i)}function ys(e,n,t,r){let i=e.length;switch(i){case 1:n[t++]=212;break;case 2:n[t++]=213;break;case 4:n[t++]=214;break;case 8:n[t++]=215;break;case 16:n[t++]=216;break;default:i<256?(n[t++]=199,n[t++]=i):i<65536?(n[t++]=200,n[t++]=i>>8,n[t++]=i&255):(n[t++]=201,n[t++]=i>>24,n[t++]=i>>16&255,n[t++]=i>>8&255,n[t++]=i&255)}return n[t++]=r,n.set(e,t),t+=i,t}function nu(e,n){let t,r=n.length*6,i=e.length-r;for(;t=n.pop();){let s=t.offset,l=t.id;e.copyWithin(s+r,s,i),r-=6;let u=s+r;e[u++]=214,e[u++]=105,e[u++]=l>>24,e[u++]=l>>16&255,e[u++]=l>>8&255,e[u++]=l&255,i=s}return e}function xs(e,n,t){if(fe.length>0){ie.setUint32(fe.position+e,b+t-fe.position-e),fe.stringsPosition=b-e;let r=fe;fe=null,n(r[0]),n(r[1])}}function ru(e,n){return e.isCompatible=t=>{let r=!t||(n.lastNamedStructuresLength||0)===t.length;return r||n._mergeStructures(t),r},e}let Pa=new Ra({useRecords:!1});Pa.pack;Pa.pack;const iu=Ra,su=512,au=1024,ou=2048;class E extends Error{constructor(n){super(n),this.name="BBApiException",Error.captureStackTrace&&Error.captureStackTrace(this,E)}}function Aa(e){if(e.name===void 0)throw new Error("Expected name in AvmStat deserialization");if(e.value_ms===void 0)throw new Error("Expected value_ms in AvmStat deserialization");return{name:e.name,valueMs:e.value_ms}}function Fa(e){if(e.bytes===void 0)throw new Error("Expected bytes in CircuitComputeVkResponse deserialization");if(e.fields===void 0)throw new Error("Expected fields in CircuitComputeVkResponse deserialization");if(e.hash===void 0)throw new Error("Expected hash in CircuitComputeVkResponse deserialization");return{bytes:e.bytes,fields:e.fields,hash:e.hash}}function Ba(e){if(e.hiding_oink_proof===void 0)throw new Error("Expected hiding_oink_proof in ChonkProof deserialization");if(e.merge_proof===void 0)throw new Error("Expected merge_proof in ChonkProof deserialization");if(e.eccvm_proof===void 0)throw new Error("Expected eccvm_proof in ChonkProof deserialization");if(e.ipa_proof===void 0)throw new Error("Expected ipa_proof in ChonkProof deserialization");if(e.joint_proof===void 0)throw new Error("Expected joint_proof in ChonkProof deserialization");return{hidingOinkProof:e.hiding_oink_proof,mergeProof:e.merge_proof,eccvmProof:e.eccvm_proof,ipaProof:e.ipa_proof,jointProof:e.joint_proof}}function dn(e){if(e.x===void 0)throw new Error("Expected x in GrumpkinPoint deserialization");if(e.y===void 0)throw new Error("Expected y in GrumpkinPoint deserialization");return{x:e.x,y:e.y}}function ii(e){if(e.x===void 0)throw new Error("Expected x in Secp256k1Point deserialization");if(e.y===void 0)throw new Error("Expected y in Secp256k1Point deserialization");return{x:e.x,y:e.y}}function za(e){if(e.x===void 0)throw new Error("Expected x in Bn254G1Point deserialization");if(e.y===void 0)throw new Error("Expected y in Bn254G1Point deserialization");return{x:e.x,y:e.y}}function lu(e){if(e.x===void 0)throw new Error("Expected x in Bn254G2Point deserialization");if(e.y===void 0)throw new Error("Expected y in Bn254G2Point deserialization");return{x:e.x,y:e.y}}function Ia(e){if(e.x===void 0)throw new Error("Expected x in Secp256r1Point deserialization");if(e.y===void 0)throw new Error("Expected y in Secp256r1Point deserialization");return{x:e.x,y:e.y}}function fu(e){if(e.proof===void 0)throw new Error("Expected proof in AvmProveResponse deserialization");if(e.stats===void 0)throw new Error("Expected stats in AvmProveResponse deserialization");return{proof:e.proof,stats:e.stats.map(n=>Aa(n))}}function cu(e){if(e.verified===void 0)throw new Error("Expected verified in AvmVerifyResponse deserialization");return{verified:e.verified}}function uu(e){if(e.passed===void 0)throw new Error("Expected passed in AvmCheckCircuitResponse deserialization");if(e.stats===void 0)throw new Error("Expected stats in AvmCheckCircuitResponse deserialization");return{passed:e.passed,stats:e.stats.map(n=>Aa(n))}}function du(e){if(e.public_inputs===void 0)throw new Error("Expected public_inputs in CircuitProveResponse deserialization");if(e.proof===void 0)throw new Error("Expected proof in CircuitProveResponse deserialization");if(e.vk===void 0)throw new Error("Expected vk in CircuitProveResponse deserialization");return{publicInputs:e.public_inputs,proof:e.proof,vk:Fa(e.vk)}}function hu(e){if(e.num_gates===void 0)throw new Error("Expected num_gates in CircuitInfoResponse deserialization");if(e.num_gates_dyadic===void 0)throw new Error("Expected num_gates_dyadic in CircuitInfoResponse deserialization");if(e.num_acir_opcodes===void 0)throw new Error("Expected num_acir_opcodes in CircuitInfoResponse deserialization");if(e.gates_per_opcode===void 0)throw new Error("Expected gates_per_opcode in CircuitInfoResponse deserialization");return{numGates:e.num_gates,numGatesDyadic:e.num_gates_dyadic,numAcirOpcodes:e.num_acir_opcodes,gatesPerOpcode:e.gates_per_opcode}}function _u(e){if(e.verified===void 0)throw new Error("Expected verified in CircuitVerifyResponse deserialization");return{verified:e.verified}}function pu(e){if(e.bytes===void 0)throw new Error("Expected bytes in ChonkComputeVkResponse deserialization");if(e.fields===void 0)throw new Error("Expected fields in ChonkComputeVkResponse deserialization");return{bytes:e.bytes,fields:e.fields}}function mu(e){return{}}function bu(e){return{}}function wu(e){return{}}function gu(e){if(e.proof===void 0)throw new Error("Expected proof in ChonkProveResponse deserialization");return{proof:Ba(e.proof)}}function yu(e){if(e.valid===void 0)throw new Error("Expected valid in ChonkVerifyResponse deserialization");return{valid:e.valid}}function xu(e){if(e.valid===void 0)throw new Error("Expected valid in ChonkVerifyFromFieldsResponse deserialization");return{valid:e.valid}}function Eu(e){if(e.valid===void 0)throw new Error("Expected valid in ChonkBatchVerifyResponse deserialization");return{valid:e.valid}}function ku(e){if(e.fields===void 0)throw new Error("Expected fields in VkAsFieldsResponse deserialization");return{fields:e.fields}}function Su(e){if(e.fields===void 0)throw new Error("Expected fields in MegaVkAsFieldsResponse deserialization");return{fields:e.fields}}function vu(e){if(e.solidity_code===void 0)throw new Error("Expected solidity_code in CircuitWriteSolidityVerifierResponse deserialization");return{solidityCode:e.solidity_code}}function Cu(e){if(e.valid===void 0)throw new Error("Expected valid in ChonkCheckPrecomputedVkResponse deserialization");if(e.actual_vk===void 0)throw new Error("Expected actual_vk in ChonkCheckPrecomputedVkResponse deserialization");return{valid:e.valid,actualVk:e.actual_vk}}function Ru(e){if(e.acir_opcodes===void 0)throw new Error("Expected acir_opcodes in ChonkStatsResponse deserialization");if(e.circuit_size===void 0)throw new Error("Expected circuit_size in ChonkStatsResponse deserialization");if(e.gates_per_opcode===void 0)throw new Error("Expected gates_per_opcode in ChonkStatsResponse deserialization");return{acirOpcodes:e.acir_opcodes,circuitSize:e.circuit_size,gatesPerOpcode:e.gates_per_opcode}}function Pu(e){if(e.compressed_proof===void 0)throw new Error("Expected compressed_proof in ChonkCompressProofResponse deserialization");return{compressedProof:e.compressed_proof}}function Au(e){if(e.proof===void 0)throw new Error("Expected proof in ChonkDecompressProofResponse deserialization");return{proof:Ba(e.proof)}}function Fu(e){if(e.hash===void 0)throw new Error("Expected hash in Poseidon2HashResponse deserialization");return{hash:e.hash}}function Bu(e){if(e.outputs===void 0)throw new Error("Expected outputs in Poseidon2PermutationResponse deserialization");return{outputs:e.outputs}}function zu(e){if(e.point===void 0)throw new Error("Expected point in PedersenCommitResponse deserialization");return{point:dn(e.point)}}function Iu(e){if(e.hash===void 0)throw new Error("Expected hash in PedersenHashResponse deserialization");return{hash:e.hash}}function Hu(e){if(e.hash===void 0)throw new Error("Expected hash in PedersenHashBufferResponse deserialization");return{hash:e.hash}}function Tu(e){if(e.hash===void 0)throw new Error("Expected hash in Blake2sResponse deserialization");return{hash:e.hash}}function Du(e){if(e.field===void 0)throw new Error("Expected field in Blake2sToFieldResponse deserialization");return{field:e.field}}function Uu(e){if(e.ciphertext===void 0)throw new Error("Expected ciphertext in AesEncryptResponse deserialization");return{ciphertext:e.ciphertext}}function Ou(e){if(e.plaintext===void 0)throw new Error("Expected plaintext in AesDecryptResponse deserialization");return{plaintext:e.plaintext}}function Mu(e){if(e.point===void 0)throw new Error("Expected point in GrumpkinMulResponse deserialization");return{point:dn(e.point)}}function qu(e){if(e.point===void 0)throw new Error("Expected point in GrumpkinAddResponse deserialization");return{point:dn(e.point)}}function Vu(e){if(e.points===void 0)throw new Error("Expected points in GrumpkinBatchMulResponse deserialization");return{points:e.points.map(n=>dn(n))}}function Gu(e){if(e.value===void 0)throw new Error("Expected value in GrumpkinGetRandomFrResponse deserialization");return{value:e.value}}function Lu(e){if(e.value===void 0)throw new Error("Expected value in GrumpkinReduce512Response deserialization");return{value:e.value}}function Nu(e){if(e.point===void 0)throw new Error("Expected point in Secp256k1MulResponse deserialization");return{point:ii(e.point)}}function $u(e){if(e.value===void 0)throw new Error("Expected value in Secp256k1GetRandomFrResponse deserialization");return{value:e.value}}function Ku(e){if(e.value===void 0)throw new Error("Expected value in Secp256k1Reduce512Response deserialization");return{value:e.value}}function Wu(e){if(e.is_square_root===void 0)throw new Error("Expected is_square_root in Bn254FrSqrtResponse deserialization");if(e.value===void 0)throw new Error("Expected value in Bn254FrSqrtResponse deserialization");return{isSquareRoot:e.is_square_root,value:e.value}}function ju(e){if(e.is_square_root===void 0)throw new Error("Expected is_square_root in Bn254FqSqrtResponse deserialization");if(e.value===void 0)throw new Error("Expected value in Bn254FqSqrtResponse deserialization");return{isSquareRoot:e.is_square_root,value:e.value}}function Zu(e){if(e.point===void 0)throw new Error("Expected point in Bn254G1MulResponse deserialization");return{point:za(e.point)}}function Yu(e){if(e.point===void 0)throw new Error("Expected point in Bn254G2MulResponse deserialization");return{point:lu(e.point)}}function Xu(e){if(e.is_on_curve===void 0)throw new Error("Expected is_on_curve in Bn254G1IsOnCurveResponse deserialization");return{isOnCurve:e.is_on_curve}}function Ju(e){if(e.point===void 0)throw new Error("Expected point in Bn254G1FromCompressedResponse deserialization");return{point:za(e.point)}}function Qu(e){if(e.public_key===void 0)throw new Error("Expected public_key in SchnorrComputePublicKeyResponse deserialization");return{publicKey:dn(e.public_key)}}function ed(e){if(e.s===void 0)throw new Error("Expected s in SchnorrConstructSignatureResponse deserialization");if(e.e===void 0)throw new Error("Expected e in SchnorrConstructSignatureResponse deserialization");return{s:e.s,e:e.e}}function td(e){if(e.verified===void 0)throw new Error("Expected verified in SchnorrVerifySignatureResponse deserialization");return{verified:e.verified}}function nd(e){if(e.public_key===void 0)throw new Error("Expected public_key in EcdsaSecp256k1ComputePublicKeyResponse deserialization");return{publicKey:ii(e.public_key)}}function rd(e){if(e.public_key===void 0)throw new Error("Expected public_key in EcdsaSecp256r1ComputePublicKeyResponse deserialization");return{publicKey:Ia(e.public_key)}}function id(e){if(e.r===void 0)throw new Error("Expected r in EcdsaSecp256k1ConstructSignatureResponse deserialization");if(e.s===void 0)throw new Error("Expected s in EcdsaSecp256k1ConstructSignatureResponse deserialization");if(e.v===void 0)throw new Error("Expected v in EcdsaSecp256k1ConstructSignatureResponse deserialization");return{r:e.r,s:e.s,v:e.v}}function sd(e){if(e.r===void 0)throw new Error("Expected r in EcdsaSecp256r1ConstructSignatureResponse deserialization");if(e.s===void 0)throw new Error("Expected s in EcdsaSecp256r1ConstructSignatureResponse deserialization");if(e.v===void 0)throw new Error("Expected v in EcdsaSecp256r1ConstructSignatureResponse deserialization");return{r:e.r,s:e.s,v:e.v}}function ad(e){if(e.public_key===void 0)throw new Error("Expected public_key in EcdsaSecp256k1RecoverPublicKeyResponse deserialization");return{publicKey:ii(e.public_key)}}function od(e){if(e.public_key===void 0)throw new Error("Expected public_key in EcdsaSecp256r1RecoverPublicKeyResponse deserialization");return{publicKey:Ia(e.public_key)}}function ld(e){if(e.verified===void 0)throw new Error("Expected verified in EcdsaSecp256k1VerifySignatureResponse deserialization");return{verified:e.verified}}function fd(e){if(e.verified===void 0)throw new Error("Expected verified in EcdsaSecp256r1VerifySignatureResponse deserialization");return{verified:e.verified}}function cd(e){if(e.points_buf===void 0)throw new Error("Expected points_buf in SrsInitSrsResponse deserialization");return{pointsBuf:e.points_buf}}function ud(e){return{}}function dd(e){return{}}function hd(e){return{}}function _d(e){if(e.dummy===void 0)throw new Error("Expected dummy in SrsInitGrumpkinSrsResponse deserialization");return{dummy:e.dummy}}function pd(e){return{}}function md(e){if(e.inputs===void 0)throw new Error("Expected inputs in AvmProve serialization");return{inputs:e.inputs}}function bd(e){if(e.proof===void 0)throw new Error("Expected proof in AvmVerify serialization");if(e.publicInputs===void 0)throw new Error("Expected publicInputs in AvmVerify serialization");return{proof:e.proof,public_inputs:e.publicInputs}}function wd(e){if(e.inputs===void 0)throw new Error("Expected inputs in AvmCheckCircuit serialization");return{inputs:e.inputs}}function $n(e){if(e.name===void 0)throw new Error("Expected name in CircuitInput serialization");if(e.bytecode===void 0)throw new Error("Expected bytecode in CircuitInput serialization");if(e.verificationKey===void 0)throw new Error("Expected verificationKey in CircuitInput serialization");return{name:e.name,bytecode:e.bytecode,verification_key:e.verificationKey}}function hn(e){if(e.ipaAccumulation===void 0)throw new Error("Expected ipaAccumulation in ProofSystemSettings serialization");if(e.oracleHashType===void 0)throw new Error("Expected oracleHashType in ProofSystemSettings serialization");if(e.disableZk===void 0)throw new Error("Expected disableZk in ProofSystemSettings serialization");if(e.optimizedSolidityVerifier===void 0)throw new Error("Expected optimizedSolidityVerifier in ProofSystemSettings serialization");return{ipa_accumulation:e.ipaAccumulation,oracle_hash_type:e.oracleHashType,disable_zk:e.disableZk,optimized_solidity_verifier:e.optimizedSolidityVerifier}}function gd(e){if(e.circuit===void 0)throw new Error("Expected circuit in CircuitProve serialization");if(e.witness===void 0)throw new Error("Expected witness in CircuitProve serialization");if(e.settings===void 0)throw new Error("Expected settings in CircuitProve serialization");return{circuit:$n(e.circuit),witness:e.witness,settings:hn(e.settings)}}function si(e){if(e.name===void 0)throw new Error("Expected name in CircuitInputNoVK serialization");if(e.bytecode===void 0)throw new Error("Expected bytecode in CircuitInputNoVK serialization");return{name:e.name,bytecode:e.bytecode}}function yd(e){if(e.circuit===void 0)throw new Error("Expected circuit in CircuitComputeVk serialization");if(e.settings===void 0)throw new Error("Expected settings in CircuitComputeVk serialization");return{circuit:si(e.circuit),settings:hn(e.settings)}}function xd(e){if(e.circuit===void 0)throw new Error("Expected circuit in CircuitStats serialization");if(e.includeGatesPerOpcode===void 0)throw new Error("Expected includeGatesPerOpcode in CircuitStats serialization");if(e.settings===void 0)throw new Error("Expected settings in CircuitStats serialization");return{circuit:$n(e.circuit),include_gates_per_opcode:e.includeGatesPerOpcode,settings:hn(e.settings)}}function Ed(e){if(e.verificationKey===void 0)throw new Error("Expected verificationKey in CircuitVerify serialization");if(e.publicInputs===void 0)throw new Error("Expected publicInputs in CircuitVerify serialization");if(e.proof===void 0)throw new Error("Expected proof in CircuitVerify serialization");if(e.settings===void 0)throw new Error("Expected settings in CircuitVerify serialization");return{verification_key:e.verificationKey,public_inputs:e.publicInputs,proof:e.proof,settings:hn(e.settings)}}function kd(e){if(e.circuit===void 0)throw new Error("Expected circuit in ChonkComputeVk serialization");if(e.useZkFlavor===void 0)throw new Error("Expected useZkFlavor in ChonkComputeVk serialization");return{circuit:si(e.circuit),use_zk_flavor:e.useZkFlavor}}function Sd(e){if(e.numCircuits===void 0)throw new Error("Expected numCircuits in ChonkStart serialization");return{num_circuits:e.numCircuits}}function vd(e){if(e.circuit===void 0)throw new Error("Expected circuit in ChonkLoad serialization");return{circuit:$n(e.circuit)}}function Cd(e){if(e.witness===void 0)throw new Error("Expected witness in ChonkAccumulate serialization");return{witness:e.witness}}function Rd(e){return{}}function ai(e){if(e.hidingOinkProof===void 0)throw new Error("Expected hidingOinkProof in ChonkProof serialization");if(e.mergeProof===void 0)throw new Error("Expected mergeProof in ChonkProof serialization");if(e.eccvmProof===void 0)throw new Error("Expected eccvmProof in ChonkProof serialization");if(e.ipaProof===void 0)throw new Error("Expected ipaProof in ChonkProof serialization");if(e.jointProof===void 0)throw new Error("Expected jointProof in ChonkProof serialization");return{hiding_oink_proof:e.hidingOinkProof,merge_proof:e.mergeProof,eccvm_proof:e.eccvmProof,ipa_proof:e.ipaProof,joint_proof:e.jointProof}}function Pd(e){if(e.proof===void 0)throw new Error("Expected proof in ChonkVerify serialization");if(e.vk===void 0)throw new Error("Expected vk in ChonkVerify serialization");return{proof:ai(e.proof),vk:e.vk}}function Ad(e){if(e.proof===void 0)throw new Error("Expected proof in ChonkVerifyFromFields serialization");if(e.vk===void 0)throw new Error("Expected vk in ChonkVerifyFromFields serialization");return{proof:e.proof,vk:e.vk}}function Fd(e){if(e.proofs===void 0)throw new Error("Expected proofs in ChonkBatchVerify serialization");if(e.vks===void 0)throw new Error("Expected vks in ChonkBatchVerify serialization");return{proofs:e.proofs.map(n=>ai(n)),vks:e.vks}}function Bd(e){if(e.verificationKey===void 0)throw new Error("Expected verificationKey in VkAsFields serialization");return{verification_key:e.verificationKey}}function zd(e){if(e.verificationKey===void 0)throw new Error("Expected verificationKey in MegaVkAsFields serialization");return{verification_key:e.verificationKey}}function Id(e){if(e.verificationKey===void 0)throw new Error("Expected verificationKey in CircuitWriteSolidityVerifier serialization");if(e.settings===void 0)throw new Error("Expected settings in CircuitWriteSolidityVerifier serialization");return{verification_key:e.verificationKey,settings:hn(e.settings)}}function Hd(e){if(e.circuit===void 0)throw new Error("Expected circuit in ChonkCheckPrecomputedVk serialization");if(e.useZkFlavor===void 0)throw new Error("Expected useZkFlavor in ChonkCheckPrecomputedVk serialization");return{circuit:$n(e.circuit),use_zk_flavor:e.useZkFlavor}}function Td(e){if(e.circuit===void 0)throw new Error("Expected circuit in ChonkStats serialization");if(e.includeGatesPerOpcode===void 0)throw new Error("Expected includeGatesPerOpcode in ChonkStats serialization");return{circuit:si(e.circuit),include_gates_per_opcode:e.includeGatesPerOpcode}}function Dd(e){if(e.proof===void 0)throw new Error("Expected proof in ChonkCompressProof serialization");return{proof:ai(e.proof)}}function Ud(e){if(e.compressedProof===void 0)throw new Error("Expected compressedProof in ChonkDecompressProof serialization");return{compressed_proof:e.compressedProof}}function Od(e){if(e.inputs===void 0)throw new Error("Expected inputs in Poseidon2Hash serialization");return{inputs:e.inputs}}function Md(e){if(e.inputs===void 0)throw new Error("Expected inputs in Poseidon2Permutation serialization");return{inputs:e.inputs}}function qd(e){if(e.inputs===void 0)throw new Error("Expected inputs in PedersenCommit serialization");if(e.hashIndex===void 0)throw new Error("Expected hashIndex in PedersenCommit serialization");return{inputs:e.inputs,hash_index:e.hashIndex}}function Vd(e){if(e.inputs===void 0)throw new Error("Expected inputs in PedersenHash serialization");if(e.hashIndex===void 0)throw new Error("Expected hashIndex in PedersenHash serialization");return{inputs:e.inputs,hash_index:e.hashIndex}}function Gd(e){if(e.input===void 0)throw new Error("Expected input in PedersenHashBuffer serialization");if(e.hashIndex===void 0)throw new Error("Expected hashIndex in PedersenHashBuffer serialization");return{input:e.input,hash_index:e.hashIndex}}function Ld(e){if(e.data===void 0)throw new Error("Expected data in Blake2s serialization");return{data:e.data}}function Nd(e){if(e.data===void 0)throw new Error("Expected data in Blake2sToField serialization");return{data:e.data}}function $d(e){if(e.plaintext===void 0)throw new Error("Expected plaintext in AesEncrypt serialization");if(e.iv===void 0)throw new Error("Expected iv in AesEncrypt serialization");if(e.key===void 0)throw new Error("Expected key in AesEncrypt serialization");if(e.length===void 0)throw new Error("Expected length in AesEncrypt serialization");return{plaintext:e.plaintext,iv:e.iv,key:e.key,length:e.length}}function Kd(e){if(e.ciphertext===void 0)throw new Error("Expected ciphertext in AesDecrypt serialization");if(e.iv===void 0)throw new Error("Expected iv in AesDecrypt serialization");if(e.key===void 0)throw new Error("Expected key in AesDecrypt serialization");if(e.length===void 0)throw new Error("Expected length in AesDecrypt serialization");return{ciphertext:e.ciphertext,iv:e.iv,key:e.key,length:e.length}}function sn(e){if(e.x===void 0)throw new Error("Expected x in GrumpkinPoint serialization");if(e.y===void 0)throw new Error("Expected y in GrumpkinPoint serialization");return{x:e.x,y:e.y}}function Wd(e){if(e.point===void 0)throw new Error("Expected point in GrumpkinMul serialization");if(e.scalar===void 0)throw new Error("Expected scalar in GrumpkinMul serialization");return{point:sn(e.point),scalar:e.scalar}}function jd(e){if(e.pointA===void 0)throw new Error("Expected pointA in GrumpkinAdd serialization");if(e.pointB===void 0)throw new Error("Expected pointB in GrumpkinAdd serialization");return{point_a:sn(e.pointA),point_b:sn(e.pointB)}}function Zd(e){if(e.points===void 0)throw new Error("Expected points in GrumpkinBatchMul serialization");if(e.scalar===void 0)throw new Error("Expected scalar in GrumpkinBatchMul serialization");return{points:e.points.map(n=>sn(n)),scalar:e.scalar}}function Yd(e){if(e.dummy===void 0)throw new Error("Expected dummy in GrumpkinGetRandomFr serialization");return{dummy:e.dummy}}function Xd(e){if(e.input===void 0)throw new Error("Expected input in GrumpkinReduce512 serialization");return{input:e.input}}function Ha(e){if(e.x===void 0)throw new Error("Expected x in Secp256k1Point serialization");if(e.y===void 0)throw new Error("Expected y in Secp256k1Point serialization");return{x:e.x,y:e.y}}function Jd(e){if(e.point===void 0)throw new Error("Expected point in Secp256k1Mul serialization");if(e.scalar===void 0)throw new Error("Expected scalar in Secp256k1Mul serialization");return{point:Ha(e.point),scalar:e.scalar}}function Qd(e){if(e.dummy===void 0)throw new Error("Expected dummy in Secp256k1GetRandomFr serialization");return{dummy:e.dummy}}function eh(e){if(e.input===void 0)throw new Error("Expected input in Secp256k1Reduce512 serialization");return{input:e.input}}function th(e){if(e.input===void 0)throw new Error("Expected input in Bn254FrSqrt serialization");return{input:e.input}}function nh(e){if(e.input===void 0)throw new Error("Expected input in Bn254FqSqrt serialization");return{input:e.input}}function Ta(e){if(e.x===void 0)throw new Error("Expected x in Bn254G1Point serialization");if(e.y===void 0)throw new Error("Expected y in Bn254G1Point serialization");return{x:e.x,y:e.y}}function rh(e){if(e.point===void 0)throw new Error("Expected point in Bn254G1Mul serialization");if(e.scalar===void 0)throw new Error("Expected scalar in Bn254G1Mul serialization");return{point:Ta(e.point),scalar:e.scalar}}function ih(e){if(e.x===void 0)throw new Error("Expected x in Bn254G2Point serialization");if(e.y===void 0)throw new Error("Expected y in Bn254G2Point serialization");return{x:e.x,y:e.y}}function sh(e){if(e.point===void 0)throw new Error("Expected point in Bn254G2Mul serialization");if(e.scalar===void 0)throw new Error("Expected scalar in Bn254G2Mul serialization");return{point:ih(e.point),scalar:e.scalar}}function ah(e){if(e.point===void 0)throw new Error("Expected point in Bn254G1IsOnCurve serialization");return{point:Ta(e.point)}}function oh(e){if(e.compressed===void 0)throw new Error("Expected compressed in Bn254G1FromCompressed serialization");return{compressed:e.compressed}}function lh(e){if(e.privateKey===void 0)throw new Error("Expected privateKey in SchnorrComputePublicKey serialization");return{private_key:e.privateKey}}function fh(e){if(e.messageField===void 0)throw new Error("Expected messageField in SchnorrConstructSignature serialization");if(e.privateKey===void 0)throw new Error("Expected privateKey in SchnorrConstructSignature serialization");return{message_field:e.messageField,private_key:e.privateKey}}function ch(e){if(e.messageField===void 0)throw new Error("Expected messageField in SchnorrVerifySignature serialization");if(e.publicKey===void 0)throw new Error("Expected publicKey in SchnorrVerifySignature serialization");if(e.s===void 0)throw new Error("Expected s in SchnorrVerifySignature serialization");if(e.e===void 0)throw new Error("Expected e in SchnorrVerifySignature serialization");return{message_field:e.messageField,public_key:sn(e.publicKey),s:e.s,e:e.e}}function uh(e){if(e.privateKey===void 0)throw new Error("Expected privateKey in EcdsaSecp256k1ComputePublicKey serialization");return{private_key:e.privateKey}}function dh(e){if(e.privateKey===void 0)throw new Error("Expected privateKey in EcdsaSecp256r1ComputePublicKey serialization");return{private_key:e.privateKey}}function hh(e){if(e.message===void 0)throw new Error("Expected message in EcdsaSecp256k1ConstructSignature serialization");if(e.privateKey===void 0)throw new Error("Expected privateKey in EcdsaSecp256k1ConstructSignature serialization");return{message:e.message,private_key:e.privateKey}}function _h(e){if(e.message===void 0)throw new Error("Expected message in EcdsaSecp256r1ConstructSignature serialization");if(e.privateKey===void 0)throw new Error("Expected privateKey in EcdsaSecp256r1ConstructSignature serialization");return{message:e.message,private_key:e.privateKey}}function ph(e){if(e.message===void 0)throw new Error("Expected message in EcdsaSecp256k1RecoverPublicKey serialization");if(e.r===void 0)throw new Error("Expected r in EcdsaSecp256k1RecoverPublicKey serialization");if(e.s===void 0)throw new Error("Expected s in EcdsaSecp256k1RecoverPublicKey serialization");if(e.v===void 0)throw new Error("Expected v in EcdsaSecp256k1RecoverPublicKey serialization");return{message:e.message,r:e.r,s:e.s,v:e.v}}function mh(e){if(e.message===void 0)throw new Error("Expected message in EcdsaSecp256r1RecoverPublicKey serialization");if(e.r===void 0)throw new Error("Expected r in EcdsaSecp256r1RecoverPublicKey serialization");if(e.s===void 0)throw new Error("Expected s in EcdsaSecp256r1RecoverPublicKey serialization");if(e.v===void 0)throw new Error("Expected v in EcdsaSecp256r1RecoverPublicKey serialization");return{message:e.message,r:e.r,s:e.s,v:e.v}}function bh(e){if(e.message===void 0)throw new Error("Expected message in EcdsaSecp256k1VerifySignature serialization");if(e.publicKey===void 0)throw new Error("Expected publicKey in EcdsaSecp256k1VerifySignature serialization");if(e.r===void 0)throw new Error("Expected r in EcdsaSecp256k1VerifySignature serialization");if(e.s===void 0)throw new Error("Expected s in EcdsaSecp256k1VerifySignature serialization");if(e.v===void 0)throw new Error("Expected v in EcdsaSecp256k1VerifySignature serialization");return{message:e.message,public_key:Ha(e.publicKey),r:e.r,s:e.s,v:e.v}}function wh(e){if(e.x===void 0)throw new Error("Expected x in Secp256r1Point serialization");if(e.y===void 0)throw new Error("Expected y in Secp256r1Point serialization");return{x:e.x,y:e.y}}function gh(e){if(e.message===void 0)throw new Error("Expected message in EcdsaSecp256r1VerifySignature serialization");if(e.publicKey===void 0)throw new Error("Expected publicKey in EcdsaSecp256r1VerifySignature serialization");if(e.r===void 0)throw new Error("Expected r in EcdsaSecp256r1VerifySignature serialization");if(e.s===void 0)throw new Error("Expected s in EcdsaSecp256r1VerifySignature serialization");if(e.v===void 0)throw new Error("Expected v in EcdsaSecp256r1VerifySignature serialization");return{message:e.message,public_key:wh(e.publicKey),r:e.r,s:e.s,v:e.v}}function yh(e){if(e.pointsBuf===void 0)throw new Error("Expected pointsBuf in SrsInitSrs serialization");if(e.numPoints===void 0)throw new Error("Expected numPoints in SrsInitSrs serialization");if(e.g2Point===void 0)throw new Error("Expected g2Point in SrsInitSrs serialization");return{points_buf:e.pointsBuf,num_points:e.numPoints,g2_point:e.g2Point}}function xh(e){if(e.vks===void 0)throw new Error("Expected vks in ChonkBatchVerifierStart serialization");if(e.numCores===void 0)throw new Error("Expected numCores in ChonkBatchVerifierStart serialization");if(e.batchSize===void 0)throw new Error("Expected batchSize in ChonkBatchVerifierStart serialization");if(e.fifoPath===void 0)throw new Error("Expected fifoPath in ChonkBatchVerifierStart serialization");return{vks:e.vks,num_cores:e.numCores,batch_size:e.batchSize,fifo_path:e.fifoPath}}function Eh(e){if(e.requestId===void 0)throw new Error("Expected requestId in ChonkBatchVerifierQueue serialization");if(e.vkIndex===void 0)throw new Error("Expected vkIndex in ChonkBatchVerifierQueue serialization");if(e.proofFields===void 0)throw new Error("Expected proofFields in ChonkBatchVerifierQueue serialization");return{request_id:e.requestId,vk_index:e.vkIndex,proof_fields:e.proofFields}}function kh(e){return{}}function Sh(e){if(e.pointsBuf===void 0)throw new Error("Expected pointsBuf in SrsInitGrumpkinSrs serialization");if(e.numPoints===void 0)throw new Error("Expected numPoints in SrsInitGrumpkinSrs serialization");return{points_buf:e.pointsBuf,num_points:e.numPoints}}function vh(e){return{}}async function I(e,n){const t=new iu({useRecords:!1}).pack(n),r=await e.call(t);return new Xc({useRecords:!1}).unpack(r)}class Ch{backend;constructor(n){this.backend=n}avmProve(n){const t=md(n);return I(this.backend,[["AvmProve",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="AvmProveResponse")throw new E(`Expected variant name 'AvmProveResponse' but got '${r}'`);return fu(i)})}avmVerify(n){const t=bd(n);return I(this.backend,[["AvmVerify",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="AvmVerifyResponse")throw new E(`Expected variant name 'AvmVerifyResponse' but got '${r}'`);return cu(i)})}avmCheckCircuit(n){const t=wd(n);return I(this.backend,[["AvmCheckCircuit",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="AvmCheckCircuitResponse")throw new E(`Expected variant name 'AvmCheckCircuitResponse' but got '${r}'`);return uu(i)})}circuitProve(n){const t=gd(n);return I(this.backend,[["CircuitProve",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="CircuitProveResponse")throw new E(`Expected variant name 'CircuitProveResponse' but got '${r}'`);return du(i)})}circuitComputeVk(n){const t=yd(n);return I(this.backend,[["CircuitComputeVk",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="CircuitComputeVkResponse")throw new E(`Expected variant name 'CircuitComputeVkResponse' but got '${r}'`);return Fa(i)})}circuitStats(n){const t=xd(n);return I(this.backend,[["CircuitStats",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="CircuitInfoResponse")throw new E(`Expected variant name 'CircuitInfoResponse' but got '${r}'`);return hu(i)})}circuitVerify(n){const t=Ed(n);return I(this.backend,[["CircuitVerify",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="CircuitVerifyResponse")throw new E(`Expected variant name 'CircuitVerifyResponse' but got '${r}'`);return _u(i)})}chonkComputeVk(n){const t=kd(n);return I(this.backend,[["ChonkComputeVk",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="ChonkComputeVkResponse")throw new E(`Expected variant name 'ChonkComputeVkResponse' but got '${r}'`);return pu(i)})}chonkStart(n){const t=Sd(n);return I(this.backend,[["ChonkStart",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="ChonkStartResponse")throw new E(`Expected variant name 'ChonkStartResponse' but got '${r}'`);return mu()})}chonkLoad(n){const t=vd(n);return I(this.backend,[["ChonkLoad",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="ChonkLoadResponse")throw new E(`Expected variant name 'ChonkLoadResponse' but got '${r}'`);return bu()})}chonkAccumulate(n){const t=Cd(n);return I(this.backend,[["ChonkAccumulate",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="ChonkAccumulateResponse")throw new E(`Expected variant name 'ChonkAccumulateResponse' but got '${r}'`);return wu()})}chonkProve(n){const t=Rd();return I(this.backend,[["ChonkProve",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="ChonkProveResponse")throw new E(`Expected variant name 'ChonkProveResponse' but got '${r}'`);return gu(i)})}chonkVerify(n){const t=Pd(n);return I(this.backend,[["ChonkVerify",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="ChonkVerifyResponse")throw new E(`Expected variant name 'ChonkVerifyResponse' but got '${r}'`);return yu(i)})}chonkVerifyFromFields(n){const t=Ad(n);return I(this.backend,[["ChonkVerifyFromFields",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="ChonkVerifyFromFieldsResponse")throw new E(`Expected variant name 'ChonkVerifyFromFieldsResponse' but got '${r}'`);return xu(i)})}chonkBatchVerify(n){const t=Fd(n);return I(this.backend,[["ChonkBatchVerify",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="ChonkBatchVerifyResponse")throw new E(`Expected variant name 'ChonkBatchVerifyResponse' but got '${r}'`);return Eu(i)})}vkAsFields(n){const t=Bd(n);return I(this.backend,[["VkAsFields",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="VkAsFieldsResponse")throw new E(`Expected variant name 'VkAsFieldsResponse' but got '${r}'`);return ku(i)})}megaVkAsFields(n){const t=zd(n);return I(this.backend,[["MegaVkAsFields",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="MegaVkAsFieldsResponse")throw new E(`Expected variant name 'MegaVkAsFieldsResponse' but got '${r}'`);return Su(i)})}circuitWriteSolidityVerifier(n){const t=Id(n);return I(this.backend,[["CircuitWriteSolidityVerifier",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="CircuitWriteSolidityVerifierResponse")throw new E(`Expected variant name 'CircuitWriteSolidityVerifierResponse' but got '${r}'`);return vu(i)})}chonkCheckPrecomputedVk(n){const t=Hd(n);return I(this.backend,[["ChonkCheckPrecomputedVk",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="ChonkCheckPrecomputedVkResponse")throw new E(`Expected variant name 'ChonkCheckPrecomputedVkResponse' but got '${r}'`);return Cu(i)})}chonkStats(n){const t=Td(n);return I(this.backend,[["ChonkStats",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="ChonkStatsResponse")throw new E(`Expected variant name 'ChonkStatsResponse' but got '${r}'`);return Ru(i)})}chonkCompressProof(n){const t=Dd(n);return I(this.backend,[["ChonkCompressProof",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="ChonkCompressProofResponse")throw new E(`Expected variant name 'ChonkCompressProofResponse' but got '${r}'`);return Pu(i)})}chonkDecompressProof(n){const t=Ud(n);return I(this.backend,[["ChonkDecompressProof",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="ChonkDecompressProofResponse")throw new E(`Expected variant name 'ChonkDecompressProofResponse' but got '${r}'`);return Au(i)})}poseidon2Hash(n){const t=Od(n);return I(this.backend,[["Poseidon2Hash",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="Poseidon2HashResponse")throw new E(`Expected variant name 'Poseidon2HashResponse' but got '${r}'`);return Fu(i)})}poseidon2Permutation(n){const t=Md(n);return I(this.backend,[["Poseidon2Permutation",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="Poseidon2PermutationResponse")throw new E(`Expected variant name 'Poseidon2PermutationResponse' but got '${r}'`);return Bu(i)})}pedersenCommit(n){const t=qd(n);return I(this.backend,[["PedersenCommit",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="PedersenCommitResponse")throw new E(`Expected variant name 'PedersenCommitResponse' but got '${r}'`);return zu(i)})}pedersenHash(n){const t=Vd(n);return I(this.backend,[["PedersenHash",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="PedersenHashResponse")throw new E(`Expected variant name 'PedersenHashResponse' but got '${r}'`);return Iu(i)})}pedersenHashBuffer(n){const t=Gd(n);return I(this.backend,[["PedersenHashBuffer",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="PedersenHashBufferResponse")throw new E(`Expected variant name 'PedersenHashBufferResponse' but got '${r}'`);return Hu(i)})}blake2s(n){const t=Ld(n);return I(this.backend,[["Blake2s",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="Blake2sResponse")throw new E(`Expected variant name 'Blake2sResponse' but got '${r}'`);return Tu(i)})}blake2sToField(n){const t=Nd(n);return I(this.backend,[["Blake2sToField",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="Blake2sToFieldResponse")throw new E(`Expected variant name 'Blake2sToFieldResponse' but got '${r}'`);return Du(i)})}aesEncrypt(n){const t=$d(n);return I(this.backend,[["AesEncrypt",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="AesEncryptResponse")throw new E(`Expected variant name 'AesEncryptResponse' but got '${r}'`);return Uu(i)})}aesDecrypt(n){const t=Kd(n);return I(this.backend,[["AesDecrypt",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="AesDecryptResponse")throw new E(`Expected variant name 'AesDecryptResponse' but got '${r}'`);return Ou(i)})}grumpkinMul(n){const t=Wd(n);return I(this.backend,[["GrumpkinMul",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="GrumpkinMulResponse")throw new E(`Expected variant name 'GrumpkinMulResponse' but got '${r}'`);return Mu(i)})}grumpkinAdd(n){const t=jd(n);return I(this.backend,[["GrumpkinAdd",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="GrumpkinAddResponse")throw new E(`Expected variant name 'GrumpkinAddResponse' but got '${r}'`);return qu(i)})}grumpkinBatchMul(n){const t=Zd(n);return I(this.backend,[["GrumpkinBatchMul",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="GrumpkinBatchMulResponse")throw new E(`Expected variant name 'GrumpkinBatchMulResponse' but got '${r}'`);return Vu(i)})}grumpkinGetRandomFr(n){const t=Yd(n);return I(this.backend,[["GrumpkinGetRandomFr",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="GrumpkinGetRandomFrResponse")throw new E(`Expected variant name 'GrumpkinGetRandomFrResponse' but got '${r}'`);return Gu(i)})}grumpkinReduce512(n){const t=Xd(n);return I(this.backend,[["GrumpkinReduce512",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="GrumpkinReduce512Response")throw new E(`Expected variant name 'GrumpkinReduce512Response' but got '${r}'`);return Lu(i)})}secp256k1Mul(n){const t=Jd(n);return I(this.backend,[["Secp256k1Mul",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="Secp256k1MulResponse")throw new E(`Expected variant name 'Secp256k1MulResponse' but got '${r}'`);return Nu(i)})}secp256k1GetRandomFr(n){const t=Qd(n);return I(this.backend,[["Secp256k1GetRandomFr",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="Secp256k1GetRandomFrResponse")throw new E(`Expected variant name 'Secp256k1GetRandomFrResponse' but got '${r}'`);return $u(i)})}secp256k1Reduce512(n){const t=eh(n);return I(this.backend,[["Secp256k1Reduce512",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="Secp256k1Reduce512Response")throw new E(`Expected variant name 'Secp256k1Reduce512Response' but got '${r}'`);return Ku(i)})}bn254FrSqrt(n){const t=th(n);return I(this.backend,[["Bn254FrSqrt",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="Bn254FrSqrtResponse")throw new E(`Expected variant name 'Bn254FrSqrtResponse' but got '${r}'`);return Wu(i)})}bn254FqSqrt(n){const t=nh(n);return I(this.backend,[["Bn254FqSqrt",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="Bn254FqSqrtResponse")throw new E(`Expected variant name 'Bn254FqSqrtResponse' but got '${r}'`);return ju(i)})}bn254G1Mul(n){const t=rh(n);return I(this.backend,[["Bn254G1Mul",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="Bn254G1MulResponse")throw new E(`Expected variant name 'Bn254G1MulResponse' but got '${r}'`);return Zu(i)})}bn254G2Mul(n){const t=sh(n);return I(this.backend,[["Bn254G2Mul",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="Bn254G2MulResponse")throw new E(`Expected variant name 'Bn254G2MulResponse' but got '${r}'`);return Yu(i)})}bn254G1IsOnCurve(n){const t=ah(n);return I(this.backend,[["Bn254G1IsOnCurve",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="Bn254G1IsOnCurveResponse")throw new E(`Expected variant name 'Bn254G1IsOnCurveResponse' but got '${r}'`);return Xu(i)})}bn254G1FromCompressed(n){const t=oh(n);return I(this.backend,[["Bn254G1FromCompressed",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="Bn254G1FromCompressedResponse")throw new E(`Expected variant name 'Bn254G1FromCompressedResponse' but got '${r}'`);return Ju(i)})}schnorrComputePublicKey(n){const t=lh(n);return I(this.backend,[["SchnorrComputePublicKey",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="SchnorrComputePublicKeyResponse")throw new E(`Expected variant name 'SchnorrComputePublicKeyResponse' but got '${r}'`);return Qu(i)})}schnorrConstructSignature(n){const t=fh(n);return I(this.backend,[["SchnorrConstructSignature",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="SchnorrConstructSignatureResponse")throw new E(`Expected variant name 'SchnorrConstructSignatureResponse' but got '${r}'`);return ed(i)})}schnorrVerifySignature(n){const t=ch(n);return I(this.backend,[["SchnorrVerifySignature",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="SchnorrVerifySignatureResponse")throw new E(`Expected variant name 'SchnorrVerifySignatureResponse' but got '${r}'`);return td(i)})}ecdsaSecp256k1ComputePublicKey(n){const t=uh(n);return I(this.backend,[["EcdsaSecp256k1ComputePublicKey",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="EcdsaSecp256k1ComputePublicKeyResponse")throw new E(`Expected variant name 'EcdsaSecp256k1ComputePublicKeyResponse' but got '${r}'`);return nd(i)})}ecdsaSecp256r1ComputePublicKey(n){const t=dh(n);return I(this.backend,[["EcdsaSecp256r1ComputePublicKey",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="EcdsaSecp256r1ComputePublicKeyResponse")throw new E(`Expected variant name 'EcdsaSecp256r1ComputePublicKeyResponse' but got '${r}'`);return rd(i)})}ecdsaSecp256k1ConstructSignature(n){const t=hh(n);return I(this.backend,[["EcdsaSecp256k1ConstructSignature",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="EcdsaSecp256k1ConstructSignatureResponse")throw new E(`Expected variant name 'EcdsaSecp256k1ConstructSignatureResponse' but got '${r}'`);return id(i)})}ecdsaSecp256r1ConstructSignature(n){const t=_h(n);return I(this.backend,[["EcdsaSecp256r1ConstructSignature",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="EcdsaSecp256r1ConstructSignatureResponse")throw new E(`Expected variant name 'EcdsaSecp256r1ConstructSignatureResponse' but got '${r}'`);return sd(i)})}ecdsaSecp256k1RecoverPublicKey(n){const t=ph(n);return I(this.backend,[["EcdsaSecp256k1RecoverPublicKey",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="EcdsaSecp256k1RecoverPublicKeyResponse")throw new E(`Expected variant name 'EcdsaSecp256k1RecoverPublicKeyResponse' but got '${r}'`);return ad(i)})}ecdsaSecp256r1RecoverPublicKey(n){const t=mh(n);return I(this.backend,[["EcdsaSecp256r1RecoverPublicKey",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="EcdsaSecp256r1RecoverPublicKeyResponse")throw new E(`Expected variant name 'EcdsaSecp256r1RecoverPublicKeyResponse' but got '${r}'`);return od(i)})}ecdsaSecp256k1VerifySignature(n){const t=bh(n);return I(this.backend,[["EcdsaSecp256k1VerifySignature",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="EcdsaSecp256k1VerifySignatureResponse")throw new E(`Expected variant name 'EcdsaSecp256k1VerifySignatureResponse' but got '${r}'`);return ld(i)})}ecdsaSecp256r1VerifySignature(n){const t=gh(n);return I(this.backend,[["EcdsaSecp256r1VerifySignature",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="EcdsaSecp256r1VerifySignatureResponse")throw new E(`Expected variant name 'EcdsaSecp256r1VerifySignatureResponse' but got '${r}'`);return fd(i)})}srsInitSrs(n){const t=yh(n);return I(this.backend,[["SrsInitSrs",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="SrsInitSrsResponse")throw new E(`Expected variant name 'SrsInitSrsResponse' but got '${r}'`);return cd(i)})}chonkBatchVerifierStart(n){const t=xh(n);return I(this.backend,[["ChonkBatchVerifierStart",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="ChonkBatchVerifierStartResponse")throw new E(`Expected variant name 'ChonkBatchVerifierStartResponse' but got '${r}'`);return ud()})}chonkBatchVerifierQueue(n){const t=Eh(n);return I(this.backend,[["ChonkBatchVerifierQueue",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="ChonkBatchVerifierQueueResponse")throw new E(`Expected variant name 'ChonkBatchVerifierQueueResponse' but got '${r}'`);return dd()})}chonkBatchVerifierStop(n){const t=kh();return I(this.backend,[["ChonkBatchVerifierStop",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="ChonkBatchVerifierStopResponse")throw new E(`Expected variant name 'ChonkBatchVerifierStopResponse' but got '${r}'`);return hd()})}srsInitGrumpkinSrs(n){const t=Sh(n);return I(this.backend,[["SrsInitGrumpkinSrs",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="SrsInitGrumpkinSrsResponse")throw new E(`Expected variant name 'SrsInitGrumpkinSrsResponse' but got '${r}'`);return _d(i)})}shutdown(n){const t=vh();return I(this.backend,[["Shutdown",t]]).then(([r,i])=>{if(r==="ErrorResponse")throw new E(i.message||"Unknown error from barretenberg");if(r!=="ShutdownResponse")throw new E(`Expected variant name 'ShutdownResponse' but got '${r}'`);return pd()})}destroy(){return this.backend.destroy?this.backend.destroy():Promise.resolve()}}var Ue;(function(e){e.Wasm="Wasm",e.WasmWorker="WasmWorker",e.NativeUnixSocket="NativeUnixSocket",e.NativeSharedMemory="NativeSharedMemory"})(Ue||(Ue={}));/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const Da=Symbol("Comlink.proxy"),Rh=Symbol("Comlink.endpoint"),Ph=Symbol("Comlink.releaseProxy"),wr=Symbol("Comlink.finalizer"),Bn=Symbol("Comlink.thrown"),Ua=e=>typeof e=="object"&&e!==null||typeof e=="function",Ah={canHandle:e=>Ua(e)&&e[Da],serialize(e){const{port1:n,port2:t}=new MessageChannel;return Ma(e,n),[t,[t]]},deserialize(e){return e.start(),Va(e)}},Fh={canHandle:e=>Ua(e)&&Bn in e,serialize({value:e}){let n;return e instanceof Error?n={isError:!0,value:{message:e.message,name:e.name,stack:e.stack}}:n={isError:!1,value:e},[n,[]]},deserialize(e){throw e.isError?Object.assign(new Error(e.value.message),e.value):e.value}},Oa=new Map([["proxy",Ah],["throw",Fh]]);function Bh(e,n){for(const t of e)if(n===t||t==="*"||t instanceof RegExp&&t.test(n))return!0;return!1}function Ma(e,n=globalThis,t=["*"]){n.addEventListener("message",function r(i){if(!i||!i.data)return;if(!Bh(t,i.origin)){console.warn(`Invalid origin '${i.origin}' for comlink proxy`);return}const{id:s,type:l,path:u}=Object.assign({path:[]},i.data),_=(i.data.argumentList||[]).map(st);let d;try{const f=u.slice(0,-1).reduce((k,x)=>k[x],e),v=u.reduce((k,x)=>k[x],e);switch(l){case"GET":d=v;break;case"SET":f[u.slice(-1)[0]]=st(i.data.value),d=!0;break;case"APPLY":d=v.apply(f,_);break;case"CONSTRUCT":{const k=new v(..._);d=Na(k)}break;case"ENDPOINT":{const{port1:k,port2:x}=new MessageChannel;Ma(e,x),d=Dh(k,[k])}break;case"RELEASE":d=void 0;break;default:return}}catch(f){d={value:f,[Bn]:0}}Promise.resolve(d).catch(f=>({value:f,[Bn]:0})).then(f=>{const[v,k]=On(f);n.postMessage(Object.assign(Object.assign({},v),{id:s}),k),l==="RELEASE"&&(n.removeEventListener("message",r),qa(n),wr in e&&typeof e[wr]=="function"&&e[wr]())}).catch(f=>{const[v,k]=On({value:new TypeError("Unserializable return value"),[Bn]:0});n.postMessage(Object.assign(Object.assign({},v),{id:s}),k)})}),n.start&&n.start()}function zh(e){return e.constructor.name==="MessagePort"}function qa(e){zh(e)&&e.close()}function Va(e,n){const t=new Map;return e.addEventListener("message",function(i){const{data:s}=i;if(!s||!s.id)return;const l=t.get(s.id);if(l)try{l(s)}finally{t.delete(s.id)}}),Vr(e,t,[],n)}function kn(e){if(e)throw new Error("Proxy has been released and is not useable")}function Ga(e){return kt(e,new Map,{type:"RELEASE"}).then(()=>{qa(e)})}const Dn=new WeakMap,Un="FinalizationRegistry"in globalThis&&new FinalizationRegistry(e=>{const n=(Dn.get(e)||0)-1;Dn.set(e,n),n===0&&Ga(e)});function Ih(e,n){const t=(Dn.get(n)||0)+1;Dn.set(n,t),Un&&Un.register(e,n,e)}function Hh(e){Un&&Un.unregister(e)}function Vr(e,n,t=[],r=function(){}){let i=!1;const s=new Proxy(r,{get(l,u){if(kn(i),u===Ph)return()=>{Hh(s),Ga(e),n.clear(),i=!0};if(u==="then"){if(t.length===0)return{then:()=>s};const _=kt(e,n,{type:"GET",path:t.map(d=>d.toString())}).then(st);return _.then.bind(_)}return Vr(e,n,[...t,u])},set(l,u,_){kn(i);const[d,f]=On(_);return kt(e,n,{type:"SET",path:[...t,u].map(v=>v.toString()),value:d},f).then(st)},apply(l,u,_){kn(i);const d=t[t.length-1];if(d===Rh)return kt(e,n,{type:"ENDPOINT"}).then(st);if(d==="bind")return Vr(e,n,t.slice(0,-1));const[f,v]=Es(_);return kt(e,n,{type:"APPLY",path:t.map(k=>k.toString()),argumentList:f},v).then(st)},construct(l,u){kn(i);const[_,d]=Es(u);return kt(e,n,{type:"CONSTRUCT",path:t.map(f=>f.toString()),argumentList:_},d).then(st)}});return Ih(s,e),s}function Th(e){return Array.prototype.concat.apply([],e)}function Es(e){const n=e.map(On);return[n.map(t=>t[0]),Th(n.map(t=>t[1]))]}const La=new WeakMap;function Dh(e,n){return La.set(e,n),e}function Na(e){return Object.assign(e,{[Da]:!0})}function On(e){for(const[n,t]of Oa)if(t.canHandle(e)){const[r,i]=t.serialize(e);return[{type:"HANDLER",name:n,value:r},i]}return[{type:"RAW",value:e},La.get(e)||[]]}function st(e){switch(e.type){case"HANDLER":return Oa.get(e.name).deserialize(e.value);case"RAW":return e.value}}function kt(e,n,t,r){return new Promise(i=>{const s=Uh();n.set(s,i),e.start&&e.start(),e.postMessage(Object.assign({id:s},t),r)})}function Uh(){return new Array(4).fill(0).map(()=>Math.floor(Math.random()*Number.MAX_SAFE_INTEGER).toString(16)).join("-")}function $a(){const e=typeof window<"u"?window:globalThis;return typeof SharedArrayBuffer<"u"&&e.crossOriginIsolated}function Ka(e){return Va(e)}function Oh(){return navigator.hardwareConcurrency}function Mh(e){return typeof navigator<"u"&&navigator.hardwareConcurrency?navigator.hardwareConcurrency:(e("Could not detect environment to query number of threads. Falling back to one thread."),1)}function Wa(e,n){e.addEventListener("message",function t(r){r.data&&r.data.ready===!0&&(e.removeEventListener("message",t),n())})}async function qh(){const e=new Worker(new URL(""+new URL("thread.worker-BlDTM8eN.js",import.meta.url).href,import.meta.url),{type:"module"});return await new Promise(n=>Wa(e,n)),e}const Vh=e=>{const t=(()=>{if(typeof window<"u"&&window.crypto)return window.crypto;if(typeof globalThis<"u"&&globalThis.crypto)return globalThis.crypto})();if(!t)throw new Error("randomBytes UnsupportedEnvironment");const r=new Uint8Array(e),i=65536;if(e>i)for(let s=0;s<e;s+=i)t.getRandomValues(r.subarray(s,s+i));else t.getRandomValues(r);return r};class Gh{memory;instance;logger=()=>{};getImportObj(n){return{wasi_snapshot_preview1:{random_get:(r,i)=>{r=r>>>0;const s=Vh(i);this.getMemory().set(s,r)},clock_time_get:(r,i,s)=>{s=s>>>0;const l=BigInt(new Date().getTime())*1000000n;new DataView(this.getMemory().buffer).setBigUint64(s,l,!0)},proc_exit:()=>{throw this.logger("PANIC: proc_exit was called."),new Error}},env:{logstr:r=>{const i=this.stringFromAddress(r),s=this.getMemory(),l=`${i} (mem: ${(s.length/(1024*1024)).toFixed(2)}MiB)`;this.logger(l)},throw_or_abort_impl:r=>{const i=this.stringFromAddress(r);throw new Error(i)},memory:n}}}exports(){return this.instance.exports}call(n,...t){if(!this.exports()[n])throw new Error(`WASM function ${n} not found.`);try{return this.exports()[n](...t)>>>0}catch(r){const i=`WASM function ${n} aborted, error: ${r}`;throw this.logger(i),this.logger(r.stack),r}}memSize(){return this.getMemory().length}getMemorySlice(n,t){return this.getMemory().subarray(n,t).slice()}writeMemory(n,t){this.getMemory().set(t,n)}getMemory(){return new Uint8Array(this.memory.buffer)}stringFromAddress(n){n=n>>>0;const t=this.getMemory();let r=n;for(;t[r]!==0;++r);return new TextDecoder("ascii").decode(t.slice(n,r))}}class Lh{wasm;allocs=[];inScratchPtr=0;outScratchPtr=1024;constructor(n){this.wasm=n}getInputs(n){return n.map(t=>{if(typeof t=="object"){const r=t.length;if(this.inScratchPtr+r<=this.outScratchPtr){const i=this.inScratchPtr;return this.inScratchPtr+=r,this.wasm.writeMemory(i,t),i}else{const i=this.wasm.call("bbmalloc",r);return this.wasm.writeMemory(i,t),this.allocs.push(i),i}}else return t})}getOutputPtrs(n){return n.map(t=>{const r=t||4;if(this.inScratchPtr+r<=this.outScratchPtr)return this.outScratchPtr-=r,this.outScratchPtr;{const i=this.wasm.call("bbmalloc",r);return this.allocs.push(i),i}})}addOutputPtr(n){n>=1024&&this.allocs.push(n)}freeAll(){for(const n of this.allocs)this.wasm.call("bbfree",n)}}class oi extends Gh{static MAX_THREADS=32;workers=[];remoteWasms=[];nextWorker=0;nextThreadId=1;useCustomLogger=!1;msgpackInputScratch=0;msgpackOutputScratch=0;MSGPACK_SCRATCH_SIZE=1024*1024*8;getNumThreads(){return this.workers.length+1}async init(n,t=Math.min(Oh(),oi.MAX_THREADS),r,i=35,s=this.getDefaultMaximumMemoryPages(),l=!1){this.useCustomLogger=r!==void 0,this.logger=r??(()=>{});const u=i*2**16/(1024*1024),_=s*2**16/(1024*1024),d=$a();this.logger(`Initializing bb wasm: initial memory ${i} pages ${u}MiB; max memory: ${s} pages, ${_}MiB; threads: ${t}; shared memory: ${d}`),this.memory=new WebAssembly.Memory({initial:i,maximum:s,shared:d});const f=await WebAssembly.instantiate(n,this.getImportObj(this.memory));if(this.instance=f,this.call("_initialize"),this.msgpackInputScratch=this.call("bbmalloc",this.MSGPACK_SCRATCH_SIZE),this.msgpackOutputScratch=this.call("bbmalloc",this.MSGPACK_SCRATCH_SIZE),this.logger(`Allocated msgpack scratch buffers: input @ ${this.msgpackInputScratch}, output @ ${this.msgpackOutputScratch} (${this.MSGPACK_SCRATCH_SIZE} bytes each)`),t>1&&(this.logger(`Creating ${t} worker threads`),this.workers=await Promise.all(Array.from({length:t-1}).map(qh)),this.useCustomLogger&&this.workers.forEach(v=>this.setupWorkerLogForwarding(v)),this.remoteWasms=await Promise.all(this.workers.map(Ka)),await Promise.all(this.remoteWasms.map(v=>v.initThread(n,this.memory,this.useCustomLogger))),l))for(const v of this.workers)v.unref()}getDefaultMaximumMemoryPages(){return typeof self<"u"&&typeof self.navigator<"u"&&/iPad|iPhone/.test(self.navigator.userAgent)?2**14:2**16}setupWorkerLogForwarding(n){const t=r=>{r&&typeof r=="object"&&"type"in r&&r.type==="log"&&"msg"in r&&this.logger(r.msg)};"on"in n&&typeof n.on=="function"?n.on("message",t):"addEventListener"in n&&n.addEventListener("message",r=>{t(r.data)})}async destroy(){await Promise.all(this.workers.map(n=>n.terminate()))}getImportObj(n){const t=super.getImportObj(n);return{...t,wasi:{"thread-spawn":r=>{r=r>>>0;const i=this.nextThreadId++,s=this.nextWorker++%this.remoteWasms.length;return this.remoteWasms[s].call("wasi_thread_start",i,r).catch(this.logger),i}},env:{...t.env,env_hardware_concurrency:()=>this.remoteWasms.length+1}}}callWasmExport(n,t,r){const i=new Lh(this),s=i.getInputs(t),l=i.getOutputPtrs(r);this.call(n,...s,...l);const u=this.getOutputArgs(r,l,i);return i.freeAll(),u}getOutputArgs(n,t,r){return n.map((i,s)=>{if(i)return this.getMemorySlice(t[s],t[s]+i);const l=this.getMemorySlice(t[s],t[s]+4),u=new DataView(l.buffer,l.byteOffset,l.byteLength).getUint32(0,!0);r.addOutputPtr(u);const _=this.getMemorySlice(u,u+4),d=new DataView(_.buffer,_.byteOffset,_.byteLength).getUint32(0,!1);return this.getMemorySlice(u+4,u+4+d)})}cbindCall(n,t){const r=t.length>this.MSGPACK_SCRATCH_SIZE;let i;r?i=this.call("bbmalloc",t.length):i=this.msgpackInputScratch,this.writeMemory(i,t);const s=8,l=this.msgpackOutputScratch,u=this.msgpackOutputScratch+4,_=this.msgpackOutputScratch+s,d=this.MSGPACK_SCRATCH_SIZE-s;let f=this.getMemory(),v=new DataView(f.buffer);v.setUint32(l,_,!0),v.setUint32(u,d,!0),this.call(n,i,t.length,l,u),r&&this.call("bbfree",i),f=this.getMemory(),v=new DataView(f.buffer);const k=v.getUint32(l,!0),x=v.getUint32(u,!0),z=k===_,M=this.getMemorySlice(k,k+x);return z||this.call("bbfree",k),M}}const Nh="modulepreload",$h=function(e,n){return new URL(e,n).href},ks={},Ss=function(n,t,r){let i=Promise.resolve();if(t&&t.length>0){const l=document.getElementsByTagName("link"),u=document.querySelector("meta[property=csp-nonce]"),_=u?.nonce||u?.getAttribute("nonce");i=Promise.allSettled(t.map(d=>{if(d=$h(d,r),d in ks)return;ks[d]=!0;const f=d.endsWith(".css"),v=f?'[rel="stylesheet"]':"";if(!!r)for(let z=l.length-1;z>=0;z--){const M=l[z];if(M.href===d&&(!f||M.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${d}"]${v}`))return;const x=document.createElement("link");if(x.rel=f?"stylesheet":Nh,f||(x.as="script"),x.crossOrigin="",x.href=d,_&&x.setAttribute("nonce",_),document.head.appendChild(x),f)return new Promise((z,M)=>{x.addEventListener("load",z),x.addEventListener("error",()=>M(new Error(`Unable to preload CSS for ${d}`)))})}))}function s(l){const u=new Event("vite:preloadError",{cancelable:!0});if(u.payload=l,window.dispatchEvent(u),!u.defaultPrevented)throw l}return i.then(l=>{for(const u of l||[])u.status==="rejected"&&s(u.reason);return n().catch(s)})};async function Kh(e,n){let t;if(n){const u=e?"-threads":"",_=n.split("/").slice(0,-1).join("/"),d=n.split("/").pop(),[f,...v]=d.split(".");t=`${_}/${f}${u}.${v.join(".")}`}else t=e?(await Ss(async()=>{const{default:u}=await import("./barretenberg-threads-Dcjt-VDe.js");return{default:u}},[],import.meta.url)).default:(await Ss(async()=>{const{default:u}=await import("./barretenberg-DpEIVMzh.js");return{default:u}},[],import.meta.url)).default;const i=await(await fetch(t)).arrayBuffer(),s=new Uint8Array(i);return s[0]===31&&s[1]===139&&s[2]===8?Ac.ungzip(s).buffer:s}async function vs(e=32,n,t=()=>{}){const r=$a(),i=r?await Mh(t):1,s=Math.min(e,i,32);t(`Fetching bb wasm from ${n??"default location"}`);const l=await Kh(r,n);t(`Compiling bb wasm of ${l.byteLength} bytes`);const u=await WebAssembly.compile(l);return t("Compilation of bb wasm complete"),{module:u,threads:s}}async function Wh(){const e=new Worker(new URL(""+new URL("main.worker-LHRgRRxR.js",import.meta.url).href,import.meta.url),{type:"module"});return await new Promise(n=>Wa(e,n)),e}class Mn{wasm;worker;constructor(n,t){this.wasm=n,this.worker=t}static async new(n={}){if(n.useWorker??!0){const r=await Wh(),i=Ka(r),{module:s,threads:l}=await vs(n.threads,n.wasmPath,n.logger);return await i.init(s,l,Na(n.logger??(()=>{})),n.memory?.initial,n.memory?.maximum),n.unref&&r.unref(),new Mn(i,r)}else{const r=new oi,{module:i,threads:s}=await vs(n.threads,n.wasmPath,n.logger);return await r.init(i,s,n.logger,n.memory?.initial,n.memory?.maximum,n.unref),new Mn(r)}}async call(n){return this.wasm.cbindCall("bbapi",n)}async destroy(){await this.wasm.destroy(),this.worker&&await this.worker.terminate()}}async function Sn(e,n,t){switch(e){case Ue.Wasm:case Ue.WasmWorker:{const r=e===Ue.WasmWorker;t(`Using WASM backend (worker: ${r})`);const i=await Mn.new({threads:n.threads,wasmPath:n.wasmPath,logger:t,memory:n.memory,useWorker:r});return new Kn(i,n)}default:throw new Error(`Unknown backend type: ${e}`)}}function gr(e){const n=[];return e.forEach(function(t){let r=t.toString(16);r.length%2&&(r="0"+r),n.push(r)}),"0x"+n.join("")}function jh(e){const n=BigInt(e).toString(16).padStart(64,"0"),t=n.length/2,r=new Uint8Array(t);let i=0,s=0;for(;i<t;)r[i]=parseInt(n.slice(s,s+2),16),i+=1,s+=2;return r}function Et(e){if(e?.verifierTarget){if([e.keccak,e.keccakZK,e.starknet,e.starknetZK].filter(Boolean).length>0)throw new Error("Cannot use verifierTarget with legacy options (keccak, keccakZK, starknet, starknetZK). Use verifierTarget alone.");switch(e.verifierTarget){case"evm":return{ipaAccumulation:!1,oracleHashType:"keccak",disableZk:!1,optimizedSolidityVerifier:!1};case"evm-no-zk":return{ipaAccumulation:!1,oracleHashType:"keccak",disableZk:!0,optimizedSolidityVerifier:!1};case"noir-recursive":return{ipaAccumulation:!1,oracleHashType:"poseidon2",disableZk:!1,optimizedSolidityVerifier:!1};case"noir-recursive-no-zk":return{ipaAccumulation:!1,oracleHashType:"poseidon2",disableZk:!0,optimizedSolidityVerifier:!1};case"noir-rollup":return{ipaAccumulation:!0,oracleHashType:"poseidon2",disableZk:!1,optimizedSolidityVerifier:!1};case"noir-rollup-no-zk":return{ipaAccumulation:!0,oracleHashType:"poseidon2",disableZk:!0,optimizedSolidityVerifier:!1};case"starknet":return{ipaAccumulation:!1,oracleHashType:"starknet",disableZk:!1,optimizedSolidityVerifier:!1};case"starknet-no-zk":return{ipaAccumulation:!1,oracleHashType:"starknet",disableZk:!0,optimizedSolidityVerifier:!1}}}return{ipaAccumulation:!1,oracleHashType:e?.keccak||e?.keccakZK?"keccak":e?.starknet||e?.starknetZK?"starknet":"poseidon2",disableZk:!!(e?.keccak||e?.starknet),optimizedSolidityVerifier:!1}}class Zh{api;acirUncompressedBytecode;constructor(n,t){this.api=t,this.acirUncompressedBytecode=Yh(n)}async generateProof(n,t){const r=Xr(n),{proof:i,publicInputs:s}=await this.api.circuitProve({witness:r,circuit:{name:"circuit",bytecode:this.acirUncompressedBytecode,verificationKey:new Uint8Array(0)},settings:Et(t)});console.log(`Generated proof for circuit with ${s.length} public inputs and ${i.length} fields.`);const l=new Uint8Array(i.length*32);return i.forEach((u,_)=>{l.set(u,_*32)}),{proof:l,publicInputs:s.map(gr)}}async verifyProof(n,t){const r=[];for(let l=0;l<n.proof.length;l+=32)r.push(n.proof.slice(l,l+32));const i=await this.api.circuitComputeVk({circuit:{name:"circuit",bytecode:this.acirUncompressedBytecode},settings:Et(t)}),{verified:s}=await this.api.circuitVerify({verificationKey:i.bytes,publicInputs:n.publicInputs.map(jh),proof:r,settings:Et(t)});return s}async getVerificationKey(n){return(await this.api.circuitComputeVk({circuit:{name:"circuit",bytecode:this.acirUncompressedBytecode},settings:Et(n)})).bytes}async getSolidityVerifier(n,t){return(await this.api.circuitWriteSolidityVerifier({verificationKey:n,settings:Et(t)})).solidityCode}async generateRecursiveProofArtifacts(n,t,r){const i=await this.api.circuitComputeVk({circuit:{name:"circuit",bytecode:this.acirUncompressedBytecode},settings:Et(r)}),s=[];for(let l=0;l<i.bytes.length;l+=32){const u=i.bytes.slice(l,l+32);s.push(gr(u))}return{proofAsFields:[],vkAsFields:s,vkHash:gr(i.hash)}}}function Yh(e){const n=Xh(e);return Xr(n)}function Xh(e){if(typeof atob=="function")return Uint8Array.from(atob(e),n=>n.charCodeAt(0));throw new Error("atob is not available. Node.js 18+ or browser required.")}const Jh=2**19,Qh=2**18;class Kn extends Ch{options;constructor(n,t){super(n),this.options=t}static async new(n={}){const t=n.logger??(()=>{});if(n.backend){const r=await Sn(n.backend,n,t);return!n.skipSrsInit&&(n.backend===Ue.Wasm||n.backend===Ue.WasmWorker)&&await r.initSRSChonk(n.srsSize),r}if(typeof window>"u")try{return await Sn(Ue.NativeUnixSocket,n,t)}catch(r){t(`Unix socket unavailable (${r.message}), falling back to WASM`);const i=await Sn(Ue.Wasm,n,t);return n.skipSrsInit||await i.initSRSChonk(n.srsSize),i}else{t("In browser, using WASM over worker backend.");const r=await Sn(Ue.WasmWorker,n,t);return n.skipSrsInit||await r.initSRSChonk(n.srsSize),r}}async initSRSChonk(n=this.getDefaultSrsSize()){const t=await Qr.new(n,this.options.crsPath,this.options.logger),r=await ei.new(2**16,this.options.crsPath,this.options.logger),i=await this.srsInitSrs({pointsBuf:t.getG1Data(),numPoints:t.numPoints,g2Point:t.getG2Data()});i.pointsBuf.length>0&&await t.cacheUncompressed(i.pointsBuf),await this.srsInitGrumpkinSrs({pointsBuf:r.getG1Data(),numPoints:r.numPoints})}getDefaultSrsSize(){return typeof self<"u"&&typeof self.navigator<"u"&&/iPad|iPhone/.test(self.navigator.userAgent)?Qh:Jh}async acirGetCircuitSizes(n,t,r){const i=await this.circuitStats({circuit:{name:"",bytecode:n,verificationKey:new Uint8Array},includeGatesPerOpcode:!1,settings:{ipaAccumulation:!1,oracleHashType:r?"poseidon2":"keccak",disableZk:!t,optimizedSolidityVerifier:!1}});return[i.numGates,i.numGatesDyadic]}async destroy(){return super.destroy()}static async initSingleton(n={}){qt||(qt=Kn.new({...n,unref:!0}));try{return We=await qt,We}catch(t){throw We=void 0,qt=void 0,t}}static async destroySingleton(){We&&(await We.destroy(),We=void 0,qt=void 0)}static getSingleton(){if(!We)throw new Error("First call Barretenberg.initSingleton() on @aztec/bb.js module.");return We}}let qt,We;const e_="1.0.0-beta.22+c57152f91260ecdb9faad4efc20abb14b6d2ece7",t_="10580617638098286670",n_={parameters:[{name:"secret",type:{kind:"field"},visibility:"private"},{name:"nullifier",type:{kind:"field"},visibility:"private"},{name:"path",type:{kind:"array",length:8,type:{kind:"field"}},visibility:"private"},{name:"is_right",type:{kind:"array",length:8,type:{kind:"boolean"}},visibility:"private"},{name:"root",type:{kind:"field"},visibility:"public"},{name:"nullifier_hash",type:{kind:"field"},visibility:"public"},{name:"launch_id",type:{kind:"field"},visibility:"public"},{name:"recipient",type:{kind:"field"},visibility:"public"}],return_type:null,error_types:{"12469291177396340830":{error_kind:"string",string:"call to assert_max_bit_size"}}},r_="H4sIAAAAAAAA/+1da1BU5xleEBTlrtwELxSVSzSUBcFLKHdQKRe5KQEEF1hgddnFZXcBQWWNoKAxeyGk03sLIk1i0nY6TjKTtJOOvZnjZNrO1P5gajOTpp3pTJpppx217UzAuIfDngM837ffzpzJLL9e3333Pef9nu99noc/ssZum5zuVml0c4qfWH5YoFW1nS7Q95eYdG2FKq3WcqM6v+JQsd1y87jGqFP39m7wAYoCkaIgpCgYKQpBikKRojCkKNzH8lqBQaPVajoXPp9Q2CwzNRpdp1btsNrsd+IVK//4+KxaorAvdOzu0aqjnEG0w2pdvbXl1fzeXrXB2KA26B1WB/Iy8zVp7RWGD5XfTXnraPFti6X+RHLG3w4PvN1jK/zw345P54uixDVNLjU+0asPtfTUfOyLpyYxmWt/siOOWv1tbM6TjcFOdvV7ESNx/MjRuj7K9dkxQJ/Nq56gAphgMzdMPkI0UIOMECsewfUrwAix8yO4tZ0Kgu2McwZbPLSdCuDc4oDt3CKr7Ywj2M6trLZzK8V2xgHbuRXos43Jdm6j2c4tQA0ywnYm27l9fgRx1RvlJq1RU9Om0qoM8+HEpGW2UK/rNap0xjvxATkD4X/MXG9O+XStSfm/yLv/H5j9xifvH7Dmao7vadOXNghrYy80P751Qdm06wcx/wr69f2MXO61s/d/ExrxJ8s7v0h+5DghrPUvnT3V+/743urmxp/+4aPnvrf5+mhoy4GjiS+deVBse/cjX2Ft/Lc++Nme/x5/9B8/fdH92F8+fmioffNXeUN+f2+Nbb18971EYe2zD9/O+8tYSMWmvj/X9D7++OtbTZWazI9vDt/umDAq/3nvnrA29d6V3z7f+U7NWyO21OCoUVXt67df/fnvHzYn3T3/jx+/Z31hkj+4KD6K5qM4PtoibKpY+ceXoFZBUOtjj/+Se8zrS8C8Cc5gh4eY1xfYiQSAeXfIinkTCJh3Jyvm3UnBvAkA8+4E+uxiwry7aJh3B1CDjJDIhHkT3fVF8QTbmeQMkj20nfHAuSUB25ksq+1MItjOFFbbmUKxnUnAdqYAfZ5hsp3P0GxnMlCDjLCbyXbu9voiOl+UwEc7+CiJj5Jl4Yv2POvFlgZbIY5SeMsB29Qvu6eqawhUNc0ZKD2kqmsAvksDVFUpK1VNI1DVdFaqmk6hqmmAqqYDfTKYqGoGjaoqgRpkhL1MVHXvCp7X7lgd5w17HKu/6oZU5BKmEux5pjPIIt9zhmMhjJEKYJkJMEaWrBgjk4Ax9rFijH0UjJEJMMY+oM9+Joyxn4YxsoAaZIQDTBjjgNeH03m1ND5S8lEmH2XJwqsdfM6LLQ22Qhyl8JYDttlfcc+H+xHoc44zyPWQD/cD+C4HUNVcWalqDoGq5rFS1TwKVc0BVDUP6JPPRFXzaVQ1F6hBRihgoqoFbvrwwIOAYQ3MRi5hNsGeFzqDIs/4cHAshDGyASwLAcYokhVjFBIwRjErxiimYIxCgDGKgT4lTBijhIYxioAaZIRDTBjjkNeH03m1HD7K5aNCPiqShVc7fMSLLQ22Qhyl8JYDtqVfdc+H+xPoc5kzKPeQD/cH+K4MUNVyWalqGYGqVrBS1QoKVS0DVLUC6FPJRFUraVS1HKhBRjjKRFWPuunDgw4DhjWoFLmEpQR7XuUMqj3jw8GxEMYoBbCsAhijWlaMUUXAGDWsGKOGgjGqAMaoAfrUMmGMWhrGqAZqkBHqmDBGndeH03m1Mj4q56MqPqqWhVc7dtyLLQ22Qhyl8JYDtvXPu+fD1xLoc4MzaPSQD18L8F0DoKqNslLVBgJVbWKlqk0UqtoAqGoT0OcEE1U9QaOqjUANMkIzE1VtdtOHBx8DDGtwPXIJ6wn2vMUZnPSMDwfHQhijHsCyBWCMk7JijBYCxlCxYgwVBWO0AIyhAvq0MmGMVhrGOAnUICO0MWGMNq8Pp/NqDXzUyEctfHRSFl6tXe3FlgZbIY5SeMsB245O93z4OgJ97nIGGg/58HUA33UBqqqRlap2EajqKVaqeopCVbsAVT0F9DnNRFVP06iqBqhBRtAyUVWtmz48pB0wrCEdyCXsINjzbmeg84wPB8dCGKMDwLIbYAydrBijm4Ax9KwYQ0/BGN0AY+iBPj1MGKOHhjF0QA0ywhkmjHHG68PpvFoXH2n4qJuPdLLwaoZeL7Y02ApxlMJbDtgaTe758AACfTY7gz4P+fAAgO/MgKr2yUpVzQSq2s9KVfspVNUMqGo/0GeAiaoO0KhqH1CDjHCWiaqeddOHhxoAwxpqRC6hkWDPB53BkGd8ODgWwhhGAMtBgDGGZMUYgwSMcY4VY5yjYIxBgDHOAX3OM2GM8zSMMQTUICNcYMIYF7w+nM6rmfmoj48G+WhIFl6NG+YsXnRp0BUiKYW4LNC9yL3gnhdfT6DR3CU+GvGQG18PsB53CRBXbkRW6spdIpBXbpSVvnKjFAL75HxdH+b6dG4U6XSZicZyl2lElhtBiqAxrjDRWe6Km9Y8jBsGTGwYdxG6kRdJNn+Mj8Y948/h2RzQbAiqYwiNjMuLRsZIaOQqMxq5SkMjYwiNXEU6XWNDI9eoaGQcKYLGeJENjbzo9et0jm7ev/DhyGI4thiOy8PVXede8iJMhfASLKVxlwXCVs5GLJHh3HVAIsM5qx0go42I2lhJxY/0t48IEg+yGDk89NtHBMLidsQ2OORlG+wktmGCmW2YoLENdsQ2TCCdXmZjG16msg1QETTGJBvbMOm1DXSiIvXnIjjBwTrkISmvcF9bek0RGdiEsMcrq7/qnGKjwsd3jZ//2nUB6zcEBgWHhIaFT2zcFBFpnVMk2i3T+W0aQ7D9g1uBvyt49zsBzdanqVBxKlKcihantolT8eJUojiVLE6liVPp4tR+ceqgOFUgThWJU6XiVJk4VStOHROnmsSpZnGqQ5zqEqd04lSPONUvTp0Vp7hhidxFidy4RO6aRM4ukZuQyH1TIvdtidy0RG5GIvemRO5Hwpz9jXZ1m767R9+rbunS6IxzikjLjSer67DMFGkM6jajr+XmEZ1R3ak2TNVlpAPq6vJ9H6LvD5e4fl9B9vzF789Wq7Uqo8asXkM7Ad/Bj6yDwvL6gkK1q4yqQn3PAD9KofCdBM2nyvVm+2LCd7F+eqGPLfhpxdN0kbB0ySfFwge4O0WRuIM/WQdfy3SNUd9jswvfQdBsfjqXFxQM5nzSdJ0yfb+oVHh+N0o0am275VaBRqcyDDz5R2XPhKBgqsbUKmy90iH5ft7tTvwmpeL+9geZA7ujsvSV5ksPam+dj5hK+WtozCembPOjOf3yz/Ofmrcjy0wlglrwLi6fCUb0n6lWG03zHDerNToXNfqLt6h+pNfL3QsKLOqSC7v8ooqw43dVcoWLhU3cJaxit0/SR7yoSwhq+as+U3zGpNL2LnOjZ0pN3T1HOgRt/TdapheStrAV9nW2bOG/zehS6ZZp+3mHSInl5cf+fp0SmNoFtSWb6nzI8hvr93QrPwOv89JUO3cAAA==",i_="tZrdbhs5DIXfZa59oUNRf3mVxSJwErcwYDiBmxRYBHn3lSxybBcdRR01NyUT+3zhZEjq1JP36Wn38Pb9fn/89vxjuvvnfXo47Q+H/ff7w/Pj9nX/fMzffZ9M+Qd2uqPNBK7BTXc2Bz/dcQ4hh48c9Y2uvhQ+8jcVdf962u3KG67Y+Se+bE+74+t0d3w7HDbTz+3h7fymHy/b4zm+bk/5VbOZdsenHDPw2/6wK9nH5qI2y9JILOLIcZbD3eixrPfei94Ht0IfjBV9gFmlJ9XT4s9vXH+CE30irNG7qPqQlvR+WQ/rkISQc6YLw/fWwEkbwIFnvcONPjZ+h1H1EbSkT8t6slGbgJguFSDc3sXGJVDyEIQ1hhYRjU6wCEERhKte4FsENW5GctqNSGG5HRsIMqQNSYaXJ4KXES5oEf56JPwf1ODjXENa7Gr4r6wBUduacj2rfpWIdhgRzAURViEstDPJusWeILRmPOmSAcOuQrDlGcF/ARHWIRxmhPcrEWZGRAxfyEqEM/OFOJhhhF2J4AvC8xLCmsE5bdcwDxn88pBZGt0VjYuwxpt5+V+v3f7zw9LcmZY8r0Mk3dzWXnuhlQiHJUTrfpKeYc5j6Si2jbM8zQsvxXWA2UykFFYB4jydxizaEcagH2EaNiRshw0J87AhYTdsSFqITkPCYXDA2zV0GRJOX1lDnyH5BGGHEV2GpInoMySOhw1JE9FnSPoRYR2iy5B8gugxJN0XshLRZ0i6EXYlosuQeDs4p+0augyJd6O7wg4bkiaiz010I5bdROsshsHlMLaLh3Ewg4dxwPBhHGj4fjQRffejG7HS3c0f1FxdxS+/y5Y+/q6xf70XYfRmxvGbmYadVTTDzipi2Fm1EJ3OKo5uy3YNXc4quq+soc9ZfYKww4guZ9VE9DmrZIadVRPR56z6EWEdostZfYLocVbdF7IS0eesuhF2JaLLWaXR/wG1a+hyVjAYLKK1/XuP8jR+lKcvPcrD/NyL0s1J+m/+avu4P90+JYxlN2ymVPZ0fvxnypbKERKpHGqb89PBc+RSmDxIlCeJRV4eJZ71UXSpRjJVR5BIVUdWYuHlginzuMTMK+cfZZ7LC4uixMzzeeKskYjyhC9Hkmir3nLVW1d11ksMoosSU9WxkVh4+cDizAv5dRYeC4+Fx8Jj4bHwWHhOeA5V76jqna06xxJd1TkvMYguSky1Hm9qPV54XnheeF54XnheeF54Xng+VX0wVR9QdYEk2qoLLNFVXfASQ60nxFpPEF4UXhReFF4UXhReFF4UXgyij6JPVZeMRFRdIom26hJLdLWe5Gs9SXhJeEl4+ZM+TYQIQ5oIE4Y1kS6EkTaECSqPmkgnAkYT6UWANLG1OpRxCef3KBlKhpKhZCiZlExKJiWT9CVIGhMknQnymgSVR02kO2GNJtLvsNLw0AmCjhB0hqBDBJ0i6BhB5wg6SGDpVLC0Klh6FcyaSLeCvSZB5VETmQA4GQHoTEGHCjpV0LGCzhV0sKCTBR0tOOldeGleeOleeNJE+heeNZEOhveayEzAy1CgTFlZvyhjFssaLHNWTCjKoKWyQMuk1YTPH0SXzM1ZWafmLAxzVja0Of+5RipZOR9/bk/77cNhVzZ42fFvx0dd6PnL1/9e9BX9w5CX0/Pj7unttCvL//xaPg7+Bw==",s_={14:{source:`use crate::cmp::Eq;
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
`,path:"/home/runner/work/sealed-launch/sealed-launch/build-ticket/src/main.nr",function_locations:[{start:473,name:"main"},{start:774,name:"hash2"},{start:901,name:"compute_root"},{start:1109,name:"root_of"},{start:1216,name:"test_valid_ticket"},{start:1349,name:"test_wrong_secret"},{start:1490,name:"test_wrong_nullifier_hash"},{start:1623,name:"test_other_launch"}]}},Cs={noir_version:e_,hash:t_,abi:n_,bytecode:r_,debug_symbols:i_,file_map:s_},a_="11",o_="22",l_=["0","0","0","0","0","0","0","0"],f_=[!1,!1,!1,!1,!1,!1,!1,!1],c_="0x1b42244067bc5e03511d0d5c5143ec8b6b0c227a1c02767fe0f963a8b5954718",u_="0x1384e2313feb55ad70189e2146ca49a6232801baa584cc6d96c0fa0b234cbf53",d_="7",h_="99",__={secret:a_,nullifier:o_,path:l_,is_right:f_,root:c_,nullifier_hash:u_,launch_id:d_,recipient:h_},nt=e=>{document.getElementById("log").textContent+=e+`
`},Rs=e=>((performance.now()-e)/1e3).toFixed(1)+" s";document.getElementById("go").onclick=async e=>{e.target.disabled=!0;const n=performance.now();try{nt("1. Loading…"),await Promise.all([As(fetch(vo)),xr(fetch(Co))]);const t=await Kn.new({threads:1}),r=new Oc(Cs),i=new Zh(Cs.bytecode,t);nt("2. Computing the witness…");const{witness:s}=await r.execute(__);nt("3. Proving (this can take a while)…");const l=performance.now(),u=await i.generateProof(s,{verifierTarget:"evm"});nt("   proof: "+u.proof.length+" bytes in "+Rs(l)),nt("4. Checking the proof…");const _=await i.verifyProof(u,{verifierTarget:"evm"});nt(_?"PROOF OK. Total "+Rs(n):"PROOF FAILED")}catch(t){nt("ERROR: "+String(t&&t.message||t).slice(0,400)),e.target.disabled=!1}};
