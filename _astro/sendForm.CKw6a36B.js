import{c}from"./Footer.BfssJau5.js";/**
 * @license lucide-react v0.575.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const r=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],n=c("loader-circle",r);async function i(o,a){const e=await fetch("/api/send.php",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({kind:o,fields:a,website:""})});let t={};try{t=await e.json()}catch{}if(!e.ok||!t.ok)throw new Error(t.error||`Request failed (${e.status})`)}export{n as L,i as s};
