const fs = require('node:fs')
process.chdir(__dirname)
const read = p => fs.readFileSync(p,'utf8')
const write = (p,d)=>fs.writeFileSync(p,d)
const dest = "website"
const assets = dest+'/assets/'
fs.mkdirSync(assets,{recursive:true})
const copy=(src,name)=>fs.copyFileSync(src,assets+name)
const services = require('./content.json')
const svg = (glyph) => read('node_modules/@phosphor-icons/core/assets/regular/'+glyph+'.svg').replace('<svg ', '<svg aria-hidden="true" class="icon" ')
function build(){
  copy('book.svg','book.svg')
  copy('node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-standard-normal.woff2','sans.woff2')
  for(const file of ['gsap','ScrollTrigger']) copy('node_modules/gsap/dist/'+file+'.min.js',file+'.min.js')
  copy('node_modules/lenis/dist/lenis.min.js','lenis.min.js')
  copy('artwork/scenes.webp','scenes.webp')
  let html=read('home.html')
  const slots = {logo:read('book.svg'),rider:read('rider.svg'),surfer:read('surfer.svg'),
    serviceLinks:services.map(([title],i)=>'<a href="#services" data-service="'+i+'">'+title+' {{icon:arrow-up-right}}</a>').join('\n'),
    cards:services.map(([title,reason,detail],i)=>'<button type="button" aria-haspopup="dialog" aria-label="View details for '+title+'" class="card tile'+i+'" data-service="'+i+'" data-copy="'+detail+'"><strong>'+title+'</strong><span class="reason">'+reason+'</span><i class="art" aria-hidden="true"></i><span class="view-label">View details {{icon:arrow-up-right}}</span></button>').join('\n'),
    options:services.map(([title])=>'<option>'+title+'</option>').join('')
  }
  html = html.replace(/{{(\w+)}}/g,(_,name)=>slots[name]).replace(/{{icon:([\w-]+)}}/g,(_,name)=>svg(name))
  const css=read('style.css')+'\n'+read('responsive.css')
  const js=read('app.js')
  write(dest+'/index.html',html)
  write(dest+'/style.css',css)
  write(dest+'/app.js',js)
  let licences=['@fontsource-variable/dm-sans','@phosphor-icons/core','lenis'].map(m=>m+'\n'+read('node_modules/'+m+'/LICENSE')).join('\n\n')
  licences+='\n\nGSAP and ScrollTrigger by GreenSock. https://gsap.com/standard-license/'
  write(dest+'/Credits.txt',licences)
  const mime={woff2:'font/woff2',webp:'image/webp',svg:'image/svg+xml'}
  const inline=(_,rel,ext)=>'data:'+mime[ext]+';base64,'+fs.readFileSync(dest+'/'+rel).toString('base64')
  html=html.replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+css+'</style>')
    .replace(/(assets\/[\w-]+\.(svg|woff2|webp))/g,inline)
    .replace(/<script src="([^"]+)"><\/script>/g,(_,name)=>'<script>'+read(dest+'/'+name).replace(/\/\/# sourceMappingURL=.+/g,'')+'<\/script>')
    .replace('</body>',()=>'<!--\n'+licences.replaceAll('--','- -')+'\n-->\n</body>')
  write('index.html',html)
}
build()
