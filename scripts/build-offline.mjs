import fs from 'node:fs';import path from 'node:path';
const dist=path.resolve(import.meta.dirname,'../site');let html=fs.readFileSync(path.join(dist,'index.html'),'utf8').replace('<html lang="en">','<html lang="en" data-offline="true">');
const fonts=css=>css.replace(/url\("(assets\/fonts\/[^"]+\.woff2)"\)/g,(_all,file)=>'url("data:font/woff2;base64,'+fs.readFileSync(path.join(dist,file)).toString('base64')+'")');
html=html.replace(/<link rel="stylesheet" href="((?:style|design)\.css)(?:\?[^\"]*)?">/g,(_all,file)=>'<style>'+fonts(fs.readFileSync(path.join(dist,file),'utf8'))+'</style>');
const mediaTypes={'.png':'image/png','.jpg':'image/jpeg','.docx':'application/vnd.openxmlformats-officedocument.wordprocessingml.document'};
const assets=new Map(fs.readdirSync(path.join(dist,'assets'),{recursive:true})
  .map(n=>String(n).split(path.sep).join('/'))
  .filter(n=>mediaTypes[path.extname(n)])
  .map(n=>['assets/'+n,'data:'+mediaTypes[path.extname(n)]+';base64,'+fs.readFileSync(path.join(dist,'assets',n)).toString('base64')]));

html=html.replace(/<script src="([^"]+)"><\/script>/g,(_all,src)=>{const name=src.split('?')[0];if(['assets/supabase.js','access-monitor.js','assistant.js'].includes(name))return '';let code=fs.readFileSync(path.join(dist,name),'utf8');for(const [ref,data] of assets)code=code.split(ref).join(data);return '<script>'+code.replace(/<\/script/gi,'<\\/script')+'</script>';});
html=html.replace('id="offlineDownload"','id="offlineDownload" hidden');fs.writeFileSync(path.join(dist,'offline.html'),html);console.log('Updated self-contained offline edition ('+Math.round(Buffer.byteLength(html)/1024)+' KB).');
