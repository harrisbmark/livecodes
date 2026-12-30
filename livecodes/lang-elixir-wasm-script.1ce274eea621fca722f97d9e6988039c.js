"use strict";(()=>{var D=["esm.sh","skypack","esm.run","jsdelivr.esm","fastly.jsdelivr.esm","gcore.jsdelivr.esm","testingcf.jsdelivr.esm","jsdelivr.b-cdn.esm","jspm"],O=["jsdelivr","fastly.jsdelivr","unpkg","gcore.jsdelivr","testingcf.jsdelivr","jsdelivr.b-cdn","npmcdn"],q=["jsdelivr.gh","fastly.jsdelivr.gh","statically","gcore.jsdelivr.gh","testingcf.jsdelivr.gh","jsdelivr.b-cdn.gh"],v={getModuleUrl:(r,{isModule:n=!0,defaultCDN:c="esm.sh",external:u}={})=>{r=r.replace(/#nobundle/g,"");let h=a=>!u||!a.includes("https://esm.sh")?a:a.includes("?")?`${a}&external=${u}`:`${a}?external=${u}`,b=I(r,n,c);return b?h(b):n?h("https://esm.sh/"+r):"https://cdn.jsdelivr.net/npm/"+r},getUrl:(r,n)=>r.startsWith("http")||r.startsWith("data:")?r:I(r,!1,n||ie())||r,cdnLists:{npm:O,module:D,gh:q},checkCDNs:async(r,n)=>{let c=[n,...v.cdnLists.npm].filter(Boolean);for(let u of c)try{if((await fetch(v.getUrl(r,u),{method:"HEAD"})).ok)return u}catch{}return v.cdnLists.npm[0]}},ie=()=>{if(globalThis.appCDN)return globalThis.appCDN;try{return new URL(location.href).searchParams.get("appCDN")||v.cdnLists.npm[0]}catch{return v.cdnLists.npm[0]}},I=(r,n,c)=>{let u=n&&r.startsWith("unpkg:")?"?module":"";r.startsWith("gh:")?r=r.replace("gh",q[0]):r.includes(":")||(r=(c||(n?D[0]:O[0]))+":"+r);for(let h of ae){let[b,a]=h;if(b.test(r))return r.replace(b,a)+u}return null},ae=[[/^(esm\.sh:)(.+)/i,"https://esm.sh/$2"],[/^(npm:)(.+)/i,"https://esm.sh/$2"],[/^(node:)(.+)/i,"https://esm.sh/$2"],[/^(jsr:)(.+)/i,"https://esm.sh/jsr/$2"],[/^(pr:)(.+)/i,"https://esm.sh/pr/$2"],[/^(pkg\.pr\.new:)(.+)/i,"https://esm.sh/pkg.pr.new/$2"],[/^(skypack:)(.+)/i,"https://cdn.skypack.dev/$2"],[/^(jsdelivr:)(.+)/i,"https://cdn.jsdelivr.net/npm/$2"],[/^(fastly\.jsdelivr:)(.+)/i,"https://fastly.jsdelivr.net/npm/$2"],[/^(gcore\.jsdelivr:)(.+)/i,"https://gcore.jsdelivr.net/npm/$2"],[/^(testingcf\.jsdelivr:)(.+)/i,"https://testingcf.jsdelivr.net/npm/$2"],[/^(jsdelivr\.b-cdn:)(.+)/i,"https://jsdelivr.b-cdn.net/npm/$2"],[/^(jsdelivr\.gh:)(.+)/i,"https://cdn.jsdelivr.net/gh/$2"],[/^(fastly\.jsdelivr\.gh:)(.+)/i,"https://fastly.jsdelivr.net/gh/$2"],[/^(gcore\.jsdelivr\.gh:)(.+)/i,"https://gcore.jsdelivr.net/gh/$2"],[/^(testingcf\.jsdelivr\.gh:)(.+)/i,"https://testingcf.jsdelivr.net/gh/$2"],[/^(jsdelivr\.b-cdn\.gh:)(.+)/i,"https://jsdelivr.b-cdn.net/gh/$2"],[/^(statically:)(.+)/i,"https://cdn.statically.io/gh/$2"],[/^(esm\.run:)(.+)/i,"https://esm.run/$2"],[/^(jsdelivr\.esm:)(.+)/i,"https://cdn.jsdelivr.net/npm/$2/+esm"],[/^(fastly\.jsdelivr\.esm:)(.+)/i,"https://fastly.jsdelivr.net/npm/$2/+esm"],[/^(gcore\.jsdelivr\.esm:)(.+)/i,"https://gcore.jsdelivr.net/npm/$2/+esm"],[/^(testingcf\.jsdelivr\.esm:)(.+)/i,"https://testingcf.jsdelivr.net/npm/$2/+esm"],[/^(jsdelivr\.b-cdn\.esm:)(.+)/i,"https://jsdelivr.b-cdn.net/npm/$2/+esm"],[/^(jspm:)(.+)/i,"https://jspm.dev/$2"],[/^(esbuild:)(.+)/i,"https://esbuild.vercel.app/$2"],[/^(bundle\.run:)(.+)/i,"https://bundle.run/$2"],[/^(unpkg:)(.+)/i,"https://unpkg.com/$2"],[/^(npmcdn:)(.+)/i,"https://npmcdn.com/$2"],[/^(bundlejs:)(.+)/i,"https://deno.bundlejs.com/?file&q=$2"],[/^(bundle:)(.+)/i,"https://deno.bundlejs.com/?file&q=$2"],[/^(deno:)(.+)/i,"https://deno.bundlejs.com/?file&q=https://deno.land/x/$2/mod.ts"],[/^(https:\/\/deno\.land\/.+)/i,"https://deno.bundlejs.com/?file&q=$1"],[/^(github:|https:\/\/github\.com\/)(.[^\/]+?)\/(.[^\/]+?)\/(?!releases\/)(?:(?:blob|raw)\/)?(.+?\/.+)/i,"https://deno.bundlejs.com/?file&q=https://cdn.jsdelivr.net/gh/$2/$3@$4"],[/^(gist\.github:)(.+?\/[0-9a-f]+\/raw\/(?:[0-9a-f]+\/)?.+)$/i,"https://gist.githack.com/$2"],[/^(gitlab:|https:\/\/gitlab\.com\/)([^\/]+.*\/[^\/]+)\/(?:raw|blob)\/(.+?)(?:\?.*)?$/i,"https://deno.bundlejs.com/?file&q=https://gl.githack.com/$2/raw/$3"],[/^(bitbucket:|https:\/\/bitbucket\.org\/)([^\/]+\/[^\/]+)\/(?:raw|src)\/(.+?)(?:\?.*)?$/i,"https://deno.bundlejs.com/?file&q=https://bb.githack.com/$2/raw/$3"],[/^(bitbucket:)snippets\/([^\/]+\/[^\/]+)\/revisions\/([^\/\#\?]+)(?:\?[^#]*)?(?:\#file-(.+?))$/i,"https://bb.githack.com/!api/2.0/snippets/$2/$3/files/$4"],[/^(bitbucket:)snippets\/([^\/]+\/[^\/\#\?]+)(?:\?[^#]*)?(?:\#file-(.+?))$/i,"https://bb.githack.com/!api/2.0/snippets/$2/HEAD/files/$3"],[/^(bitbucket:)\!api\/2.0\/snippets\/([^\/]+\/[^\/]+\/[^\/]+)\/files\/(.+?)(?:\?.*)?$/i,"https://bb.githack.com/!api/2.0/snippets/$2/files/$3"],[/^(api\.bitbucket:)2.0\/snippets\/([^\/]+\/[^\/]+\/[^\/]+)\/files\/(.+?)(?:\?.*)?$/i,"https://bb.githack.com/!api/2.0/snippets/$2/files/$3"],[/^(rawgit:)(.+?\/[0-9a-f]+\/raw\/(?:[0-9a-f]+\/)?.+)$/i,"https://gist.githack.com/$2"],[/^(rawgit:|https:\/\/raw\.githubusercontent\.com)(\/[^\/]+\/[^\/]+|[0-9A-Za-z-]+\/[0-9a-f]+\/raw)\/(.+)/i,"https://deno.bundlejs.com/?file&q=https://raw.githack.com/$2/$3"]];var{getUrl:N,getModuleUrl:ke}=v;var z=N("@live-codes/browser-elixir@0.1.0/runtime/wasm/");var le="5.9.3",Ue=N(`typescript@${le}/lib/typescript.js`);var V=`defmodule :livecodes_io do
  def start(stdin) do
    lines =
      stdin
      |> to_string()
      |> String.split("\\n", trim: true)
      |> Enum.map(&(&1 <> "\\n"))

    spawn(fn -> loop(lines) end)
  end

  def stop(dev), do: send(dev, :lc_stop)

  def halt, do: throw({:lc_exit, 0})
  def halt(status), do: throw({:lc_exit, status})

  defp loop(lines) do
    receive do
      :lc_stop -> :ok
      {:io_request, from, reply_as, req} ->
        {reply, rest} = handle(req, lines)
        send(from, {:io_reply, reply_as, reply})
        loop(rest)
    end
  end

  defp handle({:get_line, _enc, _prompt}, [line | rest]), do: {line, rest}
  defp handle({:get_line, _enc, _prompt}, []), do: {:eof, []}
  defp handle({:put_chars, _enc, chars}, lines) do
    IO.write(chars)
    {:ok, lines}
  end
  defp handle({:put_chars, chars}, lines) do
    IO.write(chars)
    {:ok, lines}
  end
  defp handle(other, lines), do: {{:error, {:enotsup, other}}, lines}
end`;var U=r=>r==null?"":r instanceof Error||r&&typeof r=="object"&&"message"in r&&typeof r.message=="string"?r.message:String(r);var ce=()=>window.parent===window?window.location.origin:window.location.ancestorOrigins?.[0]||(()=>{if(!document.referrer)return"*";try{return new URL(document.referrer).origin}catch{return"*"}})(),F=()=>{let r=ce();return n=>{parent.postMessage({type:"loading",payload:n},r)}};var H=`/* eslint-disable no-eval -- indirect eval is required by AtomVM JS interop (onRunTrackedJs) */
// @ts-nocheck -- vendored fixed Popcorn worker runtime (plain JS, typed as text import)
/*
 * Persistent Popcorn worker runtime for LiveCodes Beam (Elixir/Erlang) Wasm.
 *
 * Based on Software Mansion Popcorn's iframe runtime, originally vendored through
 * \`live-codes/elixir-browser-eval\`.
 * The runtime is hosted in a Worker owned by the result window, not in an
 * iframe owned by the result document. \`document.open()/write()/close()\` used
 * by LiveReload replaces the document but keeps the window (and therefore this
 * worker) alive, so a code edit no longer reboots the VM.
 *
 * Changes from the upstream iframe runtime:
 *
 * 1. \`BUNDLE_PATH\` is injected by the main thread when the Blob worker is
 *    created, so the runtime does not depend on a DOM meta element.
 * 2. Messages go through \`self\` instead of \`window.parent\`. The main thread
 *    owns the Worker object, so no cross-origin relay is required.
 * 3. The AtomVM build is single-threaded (no Emscripten pthreads), so the
 *    runtime runs entirely in this Worker. \`main()\` is started explicitly with
 *    \`Module.callMain()\` after the JS interop hooks are installed; otherwise the
 *    synchronous Elixir boot would call \`onElixirReady\` before the hooks exist.
 * 4. The Elixir boot code generated by the pinned bundle expects
 *    \`window.parent.document\` in its JS interop. A minimal shim is installed
 *    immediately before \`init()\`; it is deliberately installed after the
 *    AtomVM module is imported so Emscripten still detects a worker
 *    environment.
 *
 * Message protocol (postMessage types) is unchanged from upstream, with an
 * extra \`popcorn-timing\` diagnostic channel used by the benchmarks/tests.
 */

const MESSAGES = {
  INIT: 'popcorn-init',
  START_VM: 'popcorn-startVm',
  CALL: 'popcorn-call',
  CAST: 'popcorn-cast',
  CALL_ACK: 'popcorn-callAck',
  STDOUT: 'popcorn-stdout',
  STDERR: 'popcorn-stderr',
  HEARTBEAT: 'popcorn-heartbeat',
  RELOAD: 'popcorn-reload',
  TIMING: 'popcorn-timing',
  FATAL: 'popcorn-fatal',
};

const BUNDLE_PATH = '__LIVECODES_BEAM_BUNDLE_URL__';

const HEARTBEAT_INTERVAL_MS = 500;

let Module = null;
let binaryDir = '';

const mark = (name, detail) => {
  send(MESSAGES.TIMING, { name, at: performance.now(), detail });
};
mark('worker-start');

// The binaries sit next to the bundle, which may be a CDN mirror.
const locateBinary = (path) => binaryDir + path;

class TrackedValue {
  // eslint-disable-next-line @typescript-eslint/explicit-member-accessibility -- plain JS file, no TS modifiers
  constructor({ key, value }) {
    if (typeof key !== 'number') {
      throw new Error('key property in TrackedValue must be a number');
    }
    this.key = key;
    this.value = value;
  }
}

globalThis.TrackedValue = TrackedValue;

async function runWorker() {
  try {
    await startPopcorn();
  } catch (error) {
    // A worker that dies silently is near-impossible to debug \u2014 report it and
    // let the main thread reject the boot waiters immediately instead of
    // waiting for the init timeout.
    const detail = (error && (error.stack || error.message)) || String(error);
    send(MESSAGES.STDERR, \`Runtime failed: \${detail}\\n\`);
    send(MESSAGES.FATAL, { message: detail });
    throw error;
  }
}

async function startPopcorn() {
  const bundlePath = BUNDLE_PATH;
  binaryDir = new URL('.', bundlePath).href;

  mark('atomvm-import-start');
  const { default: init } = await import(binaryDir + 'AtomVM.mjs');
  mark('atomvm-import-end');

  mark('bundle-fetch-start');
  const bundleBuffer = await fetch(bundlePath).then((resp) => resp.arrayBuffer());
  const bundle = new Int8Array(bundleBuffer);
  mark('bundle-fetch-end', { bytes: bundle.length });
  send(MESSAGES.INIT);
  // init() hanging would leave the playground loading forever with no output,
  // so fail loudly instead: the parent surfaces everything sent before dying.
  const startTimeout = new Promise((resolve, reject) => {
    setTimeout(() => reject(new Error('AtomVM start timed out (VM did not boot).')), 100000);
  });
  mark('vm-init-start');
  const initProcess = await Promise.race([startVm(bundle, init), startTimeout]);
  mark('vm-init-end');

  self.addEventListener('message', async ({ data }) => {
    const type = data.type;

    if (type === MESSAGES.CALL) {
      await handleCall(data);
    } else if (type.startsWith('popcorn')) {
      send(MESSAGES.STDERR, \`Worker: received unhandled popcorn event: \${JSON.stringify(data)}\\n\`);
    }
  });

  send(MESSAGES.START_VM, initProcess);
  mark('vm-ready');
  setInterval(() => send(MESSAGES.HEARTBEAT, null), HEARTBEAT_INTERVAL_MS);
}

async function startVm(avmBundle, init) {
  let resolveResultPromise = null;
  const resultPromise = new Promise((resolve) => {
    resolveResultPromise = resolve;
  });
  // The pinned Elixir boot bundle was built for an iframe and its JS interop
  // reads \`globalThis.window.parent.document\` before calling back into
  // \`Module.onElixirReady\`. Install the smallest possible shim after the
  // AtomVM module has been imported (so Emscripten's worker detection is not
  // affected) and before init() starts the Elixir boot process.
  globalThis.window = globalThis;
  globalThis.window.parent = globalThis;
  globalThis.window.document = globalThis.document || {};
  Module = await init({
    noInitialRun: true,
    locateFile: locateBinary,
    preRun: [
      function ({ FS }) {
        FS.mkdir('/data');
        FS.writeFile('/data/bundle.avm', avmBundle);
      },
    ],
    print(text) {
      send(MESSAGES.STDOUT, text);
    },
    printErr(text) {
      send(MESSAGES.STDERR, text);
    },
    onAbort() {
      // Timeout so that error logs are (hopefully) printed
      // before we terminate
      setTimeout(() => send(MESSAGES.RELOAD, null), 100);
    },
  });

  Module.serialize = JSON.stringify;
  Module.deserialize = deserialize;
  Module.cleanupFunctions = new Map();
  Module.onTrackedObjectDelete = (key) => {
    const fns = Module.cleanupFunctions;
    const fn = fns.get(key);
    fns.delete(key);
    try {
      if (fn) fn();
    } catch (e) {
      send(
        MESSAGES.STDERR,
        \`onTrackedObjectDelete failed: \${(e && (e.stack || e.message)) || e}\\n\`,
      );
    } finally {
      Module.trackedObjectsMap.delete(key);
    }
  };
  const origCast = Module.cast;
  const origCall = Module.call;

  Module.cast = (process, args) => {
    const serialized = Module.serialize(args);
    origCast(process, serialized);
  };
  Module.call = (process, args) => {
    const serialized = Module.serialize(args);
    return origCall(process, serialized);
  };

  Module.onRunTrackedJs = (scriptString, isDebug) => {
    const trackValue = (tracked) => {
      const getKey = Module.nextTrackedObjectKey;
      const map = Module.trackedObjectsMap;

      if (tracked instanceof TrackedValue) {
        map.set(tracked.key, tracked.value);
        return tracked.key;
      }

      const key = getKey();
      map.set(key, tracked);
      return key;
    };

    let fn;
    try {
      const indirectEval = eval;
      fn = indirectEval(scriptString); // NOSONAR - required by AtomVM's sandboxed JS interop
    } catch (e) {
      send(MESSAGES.STDERR, \`onRunTrackedJs eval failed: \${(e && (e.stack || e.message)) || e}\\n\`);
      return null;
    }
    if (isDebug) ensureFunctionEval(fn);
    let result;
    try {
      result = fn(Module);
    } catch (e) {
      send(MESSAGES.STDERR, \`onRunTrackedJs failed: \${(e && (e.stack || e.message)) || e}\\n\`);
      return null;
    }
    if (isDebug) ensureResultKeyList(result);

    return result == null ? [] : result.map(trackValue);
  };
  Module.onGetTrackedObjects = (keys) => {
    const getTrackedObject = (key) => {
      const serialize = Module.serialize;
      const map = Module.trackedObjectsMap;

      return serialize(map.get(key));
    };
    return keys.map(getTrackedObject);
  };

  Module.onElixirReady = (initProcess) => {
    Module.onElixirReady = null;
    resolveResultPromise(initProcess);
  };

  Module.callMain(['/data/bundle.avm']);

  return resultPromise;
}

async function handleCall(data) {
  const { requestId, process, args } = data.value;
  send(MESSAGES.CALL_ACK, { requestId });
  mark('call-start', { requestId });

  try {
    const result = await Module.call(process, args);
    mark('call-end', { requestId });
    send(MESSAGES.CALL, { requestId, data: Module.deserialize(result) });
  } catch (error) {
    mark('call-error', { requestId, error: String(error) });
    if (error === 'noproc') {
      send(MESSAGES.RELOAD, null);
      send(MESSAGES.STDERR, 'Runtime VM crashed, worker will be restarted.\\n');
      return;
    }
    send(MESSAGES.CALL, { requestId, error: Module.deserialize(error) });
  }
}

function ensureFunctionEval(maybeFunction) {
  if (typeof maybeFunction !== 'function') {
    throw new Error('Script passed to onRunTrackedJs() is not wrapped in a function');
  }
}

function ensureResultKeyList(result) {
  if (!Array.isArray(result) && result !== undefined) {
    throw new Error(
      'Script passed to onRunTrackedJs() returned invalid value, accepted values are arrays and undefined',
    );
  }
}

function send(type, data) {
  self.postMessage({ type, value: data });
}

function deserialize(message) {
  return JSON.parse(message, (key, value) => {
    const isRef =
      typeof value === 'object' &&
      value !== null &&
      Object.hasOwn(value, 'popcorn_ref') &&
      Object.getOwnPropertyNames(value).length === 1;

    if (!isRef) {
      return value;
    }
    return Module.trackedObjectsMap.get(value.popcorn_ref);
  });
}

void runWorker();
`;var E=6e4,C=12e4,pe=1e4,x={init:"popcorn-init",startVm:"popcorn-startVm",call:"popcorn-call",callAck:"popcorn-callAck",stdout:"popcorn-stdout",stderr:"popcorn-stderr",heartbeat:"popcorn-heartbeat",reload:"popcorn-reload",timing:"popcorn-timing",fatal:"popcorn-fatal"},G="__LC_OK__",J="__LC_ERROR__",K="__LC_EXIT__",ue=/^\{:?lc_exit, (-?\d+)\}$/,me=/^\{:?lc_error, ([\s\S]*)\}$/,Z=r=>{try{let n=atob(r),c=Uint8Array.from(n,u=>u.charCodeAt(0));return new TextDecoder().decode(c)}catch{return r}},X=r=>{if(r==null)return"";let n=String(r);if(n.length>=2&&n.startsWith('"')&&n.endsWith('"'))try{let c=JSON.parse(n);typeof c=="string"&&(n=c)}catch{}return n},B=(r,n="Runtime error")=>{if(r.startsWith(G))return{value:Z(r.slice(G.length)),error:null,exitCode:0};if(r.startsWith(K)){let h=Number(r.slice(K.length));return{value:null,error:null,exitCode:Number.isFinite(h)?h:1}}if(r.startsWith(J)){let[h,b,a]=r.slice(J.length).split("|").map(R=>Z(R)),t=b||a||n;return{value:null,error:`${h&&h!=="error"&&h!=="syntax"?`${h}: `:""}${t}`,exitCode:1}}let c=ue.exec(r);if(c)return{value:null,error:null,exitCode:Number(c[1])};let u=me.exec(r);return u?{value:null,error:u[1],exitCode:1}:{value:r===""?null:r,error:null,exitCode:0}},ge=r=>{let n="";return document.querySelectorAll(`script[type="${r}"]`).forEach(c=>{n+=`${c.textContent??c.innerHTML}
`}),n},y=r=>{let n=r.join(`
`);return r.length=0,n},Y=r=>{var L,$;let n=F(),c=r.normalizeResult??X,u=r.stripTrailingNewline??!0;window.livecodes??(window.livecodes={});let b=window.livecodes[r.apiKey]?.timings??[],a=(i,e)=>{b.push({name:i,at:performance.now(),...e==null?{}:{detail:e}}),b.length>1e3&&b.splice(0,b.length-1e3)},t=(L=window.livecodes)[$=r.apiKey]??(L[$]={});t.ready=!1,t.evals=(t.evals??0)+1;let S=t.evals;a("script-eval",{evalId:S,isolated:window.crossOriginIsolated,sharedArrayBuffer:typeof SharedArrayBuffer<"u"});let R=()=>ge(r.scriptType);class _{constructor(e){this.worker=null;this.workerUrl=null;this.initProcess=null;this.requestId=0;this.calls=new Map;this.waiters=new Map;this.booting=null;this.ready=!1;this.failed=null;this.generation=0;this.destroyed=!1;this.onWorkerMessage=e=>{let s=e.data;if(s==null||typeof s.type!="string")return;let o=s.value;switch(s.type){case x.init:case x.startVm:this.resolveWaiter(s.type,o);break;case x.stdout:this.onStdout(typeof o=="string"?o:String(o));break;case x.stderr:this.onStderr(typeof o=="string"?o:String(o));break;case x.call:this.handleCall(o);break;case x.callAck:break;case x.heartbeat:break;case x.reload:this.stopWorker(`${this.label} runtime requested a restart`);break;case x.fatal:{let l=typeof o?.message=="string"?o.message:"unknown runtime failure";this.onStderr(`Runtime failed: ${l}
`),this.stopWorker(`${this.label} runtime failed: ${l}`)}break;case x.timing:this.recordWorkerTiming(o);break;default:break}};this.onWorkerError=e=>{let s=e.error instanceof Error&&e.error.message?e.error.message:e.message||"unknown error",o=`${this.label} worker error: ${s}`;this.onStderr(`${o}
`),this.stopWorker(o)};this.onWorkerMessageError=()=>{let e=`${this.label} worker message could not be deserialized`;this.onStderr(`${e}
`),this.stopWorker(e)};this.bundlePath=e.bundlePath,this.label=e.label,this.markTiming=e.mark,this.onStdout=e.onStdout??console.log,this.onStderr=e.onStderr??console.warn,this.onReady=e.onReady??null}get error(){return this.failed}get isReady(){return this.ready&&this.worker!=null}static async init(e){let s=new _(e);return await s.start(),s}ensureReady(){return this.start()}async call(e,s={}){if(await this.start(),!this.isReady||this.initProcess==null)throw new Error(this.failed||`${this.label} runtime is not ready`);let o=this.requestId;this.requestId+=1;let l=this.initProcess,m=s.timeoutMs??E,f=new Promise((d,g)=>{let p=setTimeout(()=>{this.calls.delete(o),this.stopWorker(`${this.label} evaluation timed out after ${m} ms`),g(new Error(`${this.label} evaluation timed out after ${m} ms`))},m);this.calls.set(o,{startTimeMs:performance.now(),resolve:d,reject:g,timer:p})});try{this.post(x.call,{requestId:o,process:l,args:e})}catch(d){let g=this.calls.get(o);g!=null&&(this.calls.delete(o),g.timer!=null&&clearTimeout(g.timer),g.reject(d))}return f}cancel(e="superseded by a newer run"){this.worker!=null&&this.stopWorker(e)}async restart(){this.stopWorker("manual restart"),await this.start()}destroy(){this.destroyed=!0,this.stopWorker("destroyed")}async start(){if(this.destroyed)throw new Error(`${this.label} runtime was destroyed`);if(this.isReady)return;if(this.booting!=null)return this.booting;let e=this.boot();this.booting=e;try{await e}finally{this.booting===e&&(this.booting=null)}}async boot(){this.stopWorker("restarting"),this.failed=null;let e=this.generation;this.markTiming("worker-create-start");let s=String(H).replace("__LIVECODES_BEAM_BUNDLE_URL__",this.bundlePath),o=URL.createObjectURL(new Blob([s],{type:"text/javascript"}));this.workerUrl=o;try{let l=new Worker(o,{type:"module"});this.worker=l,l.addEventListener("message",this.onWorkerMessage),l.addEventListener("error",this.onWorkerError),l.addEventListener("messageerror",this.onWorkerMessageError),this.markTiming("worker-created");let m=this.waitFor(x.init,C),f=this.waitFor(x.startVm,C);if(await m,this.markTiming("worker-init-message"),this.initProcess=await f,e!==this.generation)throw new Error(`${this.label} runtime was restarted`);this.markTiming("worker-vm-ready"),this.ready=!0,this.onReady!=null&&await this.onReady(this),this.markTiming("worker-prelude-ready")}catch(l){throw this.stopWorker(`boot failed: ${U(l)}`),l}}waitFor(e,s){return new Promise((o,l)=>{let m={resolve:o,reject:l,timer:null};m.timer=setTimeout(()=>{let d=this.waiters.get(e),g=d?.indexOf(m)??-1;d!=null&&g>=0&&d.splice(g,1),l(new Error(`Timed out waiting for ${e}`))},s);let f=this.waiters.get(e)??[];f.push(m),this.waiters.set(e,f)})}resolveWaiter(e,s){let o=this.waiters.get(e),l=o?.shift();o!=null&&o.length===0&&this.waiters.delete(e),l!=null&&(l.timer!=null&&clearTimeout(l.timer),l.resolve(s))}post(e,s){if(this.worker==null)throw new Error(`${this.label} worker is not running`);this.worker.postMessage({type:e,value:s})}handleCall(e){let s=this.calls.get(e.requestId);s!=null&&(this.calls.delete(e.requestId),s.timer!=null&&clearTimeout(s.timer),e.error!==void 0?s.reject(e.error):s.resolve({data:e.data}))}recordWorkerTiming(e){typeof e?.name=="string"&&this.markTiming(`worker:${e.name}`,{workerAt:typeof e.at=="number"?e.at:null,...e.detail??{}})}stopWorker(e){let s=this.calls.size;this.generation+=1,this.ready=!1,this.initProcess=null,this.failed=e,this.worker!=null&&(this.worker.removeEventListener("message",this.onWorkerMessage),this.worker.removeEventListener("error",this.onWorkerError),this.worker.removeEventListener("messageerror",this.onWorkerMessageError),this.worker.terminate(),this.worker=null),this.workerUrl!=null&&(URL.revokeObjectURL(this.workerUrl),this.workerUrl=null);for(let o of this.calls.values())o.timer!=null&&clearTimeout(o.timer),o.reject(new Error(e));this.calls.clear();for(let o of this.waiters.values())for(let l of o)l.timer!=null&&clearTimeout(l.timer),l.reject(new Error(e));this.waiters.clear(),a("worker-stopped",{reason:e,pendingCalls:s})}}let te=async()=>{a("init-start"),n(!0);let i=t.stdout??[],e=t.stderr??[];t.stdout=i,t.stderr=e;try{let s=await _.init({bundlePath:r.bundleUrl,label:r.label,mark:a,onStdout:o=>i.push(o),onStderr:o=>e.push(o),onReady:async o=>{y(i),y(e),a("prelude-start");let l=await o.call(["eval_elixir",r.prelude],{timeoutMs:E});a("prelude-end");let m=X(l?.data),d=(r.parsePreludeResult??B)(m).error;if(d!=null)throw new Error(`${r.label} prelude failed: ${d}`);y(i),y(e)}});t.popcorn=s,t.failed=!1,a("init-ready")}catch(s){throw e.length>0&&console.error(y(e)),i.length>0&&console.log(y(i)),t.failed=!0,t.error=U(s),a("init-failed",{error:t.error}),s}finally{n(!1)}};t.ensureInit??(t.ensureInit=async()=>{let i=t.popcorn;if(i!=null){await i.ensureReady();return}if(t.init==null){let e=te();t.init=e,e.catch(()=>{t.init===e&&(t.init=void 0)})}await t.init});let re=async(i,e)=>{i!==void 0&&(t.input=i);let s=`${i??t.input??""}`,o=()=>e==null||e===t.runId;t.output=null,t.error=null,t.exitCode=null,t.value=null,t.warnings=null,t.ready=!1;let l=R();if(a("run-start",{runId:e,codeBytes:l.length,inputBytes:s.length}),!l.trim())return a("run-empty",{runId:e}),o()&&(t.output=null,t.error=null,t.exitCode=0,t.value=null,t.warnings=null,t.ready=!0,t.failed=!1),a("run-end",{runId:e,exitCode:0,stdoutBytes:0,stderrBytes:0,hasError:!1,latest:o(),empty:!0}),{output:null,error:null,exitCode:0,value:null,warnings:null};try{await t.ensureInit?.();let m=t.popcorn;if(m==null)throw new Error(`${r.label} runtime is not initialized`);t.stdout.length=0,t.stderr.length=0,a("eval-start",{runId:e});let{data:f}=await m.call(r.buildCall(l,s),{timeoutMs:E}),d=y(t.stdout),g=y(t.stderr),p=r.parseResult(c(f)),T=(u&&d.endsWith(`
`)?d.slice(0,-1):d)||null,W=g||null,M=o();return M&&(t.output=T,t.error=p.error,t.exitCode=p.exitCode,t.value=p.value,t.warnings=W,t.ready=!0,t.failed=!1,p.error!=null&&console.error(p.error),T!=null&&console.log(T)),a("run-end",{runId:e,exitCode:p.exitCode,stdoutBytes:d.length,stderrBytes:g.length,hasError:p.error!=null,latest:M}),{output:T,error:p.error,exitCode:p.exitCode,value:p.value,warnings:W,...M?{}:{cancelled:!0}}}catch(m){let f=o(),d=f?y(t.stderr??[]):"",g="Error: "+U(m),p=d.trim()?`${g}
${d.trim()}`:g;return f&&(t.output=null,t.error=p,t.exitCode=1,t.value=null,t.warnings=null,t.ready=!0,t.failed=!0,console.error(p)),a("run-error",{runId:e,error:p,latest:f}),{output:null,error:p,exitCode:1,value:null,warnings:null,...f?{}:{cancelled:!0}}}},j=null,w=null,k=null,se=()=>{k!=null&&(clearTimeout(k),k=null)},oe=()=>{k==null&&(k=setTimeout(()=>{if(k=null,j==null||w==null)return;let i=t.popcorn;a("run-supersede-timeout",{pendingRunId:w.runId}),i?.cancel("superseded by a newer run")},pe))},A=i=>{if(j!==i)return;j=null,t.currentRun=null,se();let e=w;w=null,e!=null&&(a("run-dequeued",{runId:e.runId}),P(e.input,e.runId).then(e.resolve,e.reject))},P=(i,e)=>{let s=re(i,e);return j=s,t.currentRun=s.then(()=>{},()=>{}),s.then(()=>A(s),()=>A(s)),s};t.run??(t.run=async i=>{let e=(t.runId??0)+1;if(t.runId=e,a("run-queued",{runId:e,hasInput:i!=null}),j==null)return P(i,e);if(w!=null){let s=w;w=null,a("run-superseded",{runId:s.runId,by:e}),s.resolve({output:null,error:null,exitCode:null,value:null,warnings:null,cancelled:!0})}return oe(),new Promise((s,o)=>{w={input:i,runId:e,resolve:s,reject:o},a("run-pending",{runId:e})})}),t.retry??(t.retry=async()=>{t.failed=!1,t.error=null,t.ready=!1,t.init=void 0;let i=t.popcorn;try{i!=null?await i.restart():await t.ensureInit?.()}catch(e){throw t.failed=!0,t.error=U(e),e}}),(async i=>{let e=Date.now();for(;document.readyState==="loading"&&Date.now()-e<3e4;){if(t.evals!==i)return;await new Promise(s=>setTimeout(s,50))}if(t.evals===i){n(!0);try{await t.run(t.input)}finally{n(!1)}}})(S),t.timings=b;let ne=C+E;return t.loaded=new Promise((i,e)=>{let s=performance.now(),o=setInterval(()=>{t.failed?(clearInterval(o),a("loaded-rejected",{error:t.error}),e(new Error(t.error||`Failed to initialize the ${r.label} environment`))):t.ready?(clearInterval(o),a("loaded-resolved"),i()):performance.now()-s>ne&&(clearInterval(o),t.failed=!0,t.error=`Timed out initializing the ${r.label} runtime`,a("loaded-timeout"),e(new Error(t.error)))},50)}),t.loaded.catch(()=>{}),window.livecodes[r.apiKey]=t,r.apiAlias!=null&&(window.livecodes[r.apiAlias]=t),t};var he=`${z}bundle.avm`,fe="text/elixir-wasm",Q=r=>r.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\n/g,"\\n").replace(/#{/g,"#\\{"),be=(r,n)=>{let c=Q(r);return`livecodes_input = "${Q(n)}"
livecodes_source = "${c}"
gl = Process.group_leader()
dev = :livecodes_io.start(livecodes_input)
Process.group_leader(self(), dev)
result =
  try do
    case Code.string_to_quoted(livecodes_source) do
      {:error, {meta, message, _token}} ->
        line = if is_list(meta), do: Keyword.get(meta, :line, 0), else: 0
        {:lc_error, :syntax, "SyntaxError: " <> to_string(message) <> " (line " <> to_string(line) <> ")", ""}
      {:error, err} ->
        {:lc_error, :syntax, "SyntaxError: " <> inspect(err), ""}
      {:ok, _} ->
        try do
          {value, _binding} = Code.eval_string(livecodes_source, livecodes_input: livecodes_input)
          {:lc_ok, value}
        rescue
          e -> {:lc_error, :error, inspect(e.__struct__) <> ": " <> Exception.message(e), ""}
        catch
          :throw, {:lc_exit, status} -> {:lc_exit, status}
          kind, other -> {:lc_error, kind, inspect(other), ""}
        end
    end
  after
    Process.group_leader(self(), gl)
    # Terminals are line buffered: a final newline flushes an IO.write/1 that
    # did not end in a newline. The main thread drops the resulting trailing
    # newline so the observable output does not change.
    IO.write("\\n")
  end
:livecodes_io.stop(dev)
case result do
  {:lc_ok, value} ->
    text = inspect(value)
    text = if byte_size(text) > 1500, do: binary_part(text, 0, 1500) <> "...", else: text
    "__LC_OK__" <> Base.encode64(text)
  {:lc_error, kind, message, _stack} ->
    message = if byte_size(message) > 1000, do: binary_part(message, 0, 1000) <> "...", else: message
    "__LC_ERROR__" <> Base.encode64(to_string(kind)) <> "|" <> Base.encode64(message)
  {:lc_exit, status} ->
    "__LC_EXIT__" <> Integer.to_string(status)
end`},ee=r=>B(r,"Elixir error");Y({apiKey:"elixir",apiAlias:"elixir-wasm",label:"Elixir",scriptType:fe,bundleUrl:he,prelude:V,buildCall:(r,n)=>["eval_elixir",be(r,n)],parseResult:ee,parsePreludeResult:ee});})();
