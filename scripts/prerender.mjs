import {readFile, writeFile} from "node:fs/promises";
import {resolve} from "node:path";
import {createServer} from "vite";
import posts from "../content/blog-posts.json" with {type:"json"};

const routes = [
  ["/", "dist/index.html"],
  ["/productos/", "dist/productos/index.html"],
  ["/protect/", "dist/protect/index.html"],
  ["/privacidad/", "dist/privacidad/index.html"],
  ["/sesiones/", "dist/sesiones/index.html"],
  ["/sobre-eva/", "dist/sobre-eva/index.html"],
  ["/la-nueva-terapia-barcelona/", "dist/la-nueva-terapia-barcelona/index.html"],
  ["/barras-de-access-barcelona/", "dist/barras-de-access-barcelona/index.html"],
  ["/terapias-sitges/", "dist/terapias-sitges/index.html"],
  ["/404/", "dist/404.html"],
  ["/blog/", "dist/blog/index.html"],
  ...posts.map(post=>[`/blog/${post.slug}/`,`dist/blog/${post.slug}/index.html`]),
];

const vite=await createServer({
  appType:"custom",
  logLevel:"error",
  server:{middlewareMode:true},
});

try{
  const {render}=await vite.ssrLoadModule("/src/entry-server.tsx");
  for(const [route,output] of routes){
    const file=resolve(output);
    const template=await readFile(file,"utf8");
    const html=template.replace(
      /<div id="root">[\s\S]*?<\/div>/,
      `<div id="root" data-prerendered="true">${render(route)}</div>`,
    );
    await writeFile(file,html);
  }
}finally{
  await vite.close();
}
