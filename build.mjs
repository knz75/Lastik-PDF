import {build} from "esbuild";import fs from "fs";import zlib from "zlib";
const r=await build({entryPoints:["src/ui.js"],bundle:true,format:"esm",minify:true,write:false,external:["node:*","module"],target:"es2022",legalComments:"inline"});
const z=f=>zlib.gzipSync(fs.readFileSync(f),{level:9}).toString("base64");const v={W:z("node_modules/mupdf/dist/mupdf-wasm.wasm"),F:z("src/font.ttf"),JS:r.outputFiles[0].text.replace(/<\/script/gi,"<\\/script")};
const h=fs.readFileSync("src/page.html","utf8").replace(/@@(W|F|JS)/g,(_,k)=>v[k]);fs.writeFileSync("lastik-pdf.html",h);console.log((h.length/1e6).toFixed(1)+" MB");
