import {build} from 'esbuild';
import path from 'node:path';
await build({entryPoints:[path.join(import.meta.dirname,'anatomy-viewer-src.mjs')],outfile:path.join(import.meta.dirname,'anatomy-viewer.js'),bundle:true,format:'iife',platform:'browser',target:['es2020'],minify:true,legalComments:'linked',logLevel:'info'});
