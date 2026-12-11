const pptxgen = require('pptxgenjs');
const { applyTheme } = require('/root/.claude/skills/synced/5fc59890-02af-4a0e-864c-6ce8675ec409_df0390f1-1bb8-4b5b-b72d-73d3d7135910/pptx/scripts/apply_theme.js');
const IMG='/home/claude/la-baja-report/img/';
const THEME={name:'COMIND',headFontFace:'Arial',bodyFontFace:'Arial',colors:{dk1:'1F2430',lt1:'FFFFFF',dk2:'032177',lt2:'EEF3FC',accent1:'0033A1',accent2:'FF8300',accent3:'8B0000',accent4:'8A93A6',accent5:'D7E0F2',accent6:'FFE3C2',hlink:'0033A1',folHlink:'032177'}};
const pres=new pptxgen(); pres.layout='LAYOUT_16x9'; pres.theme={headFontFace:'Arial',bodyFontFace:'Arial'};
pres.title='La Baja · Punto de partida de la medición'; pres.author='COMIND';
const C=pres.SchemeColor;
const foot={text:{text:'COMIND · La Baja · Revisión de la medición · 11/12/2026',options:{x:0.5,y:5.2,w:7,h:0.3,fontSize:10,color:C.accent4}}};
pres.defineSlideMaster({title:'CONTENIDO',background:{color:C.background1},objects:[foot],slideNumber:{x:9.0,y:5.2,w:0.5,h:0.3,fontSize:10,color:C.accent4,align:'right'},
 placeholders:[]});
pres.defineSlideMaster({title:'CONTENIDO_SUAVE',background:{color:C.background2},objects:[foot],slideNumber:{x:9.0,y:5.2,w:0.5,h:0.3,fontSize:10,color:C.accent4,align:'right'}});
pres.defineSlideMaster({title:'OSCURO',background:{color:C.text2}});
const title=(s,t,dark)=>s.addText(t,{x:0.5,y:0.35,w:9,h:0.8,fontSize:26,bold:true,color:dark?C.background1:C.accent1,margin:0,valign:'top',isTextBox:true,objectName:'Título'});
const card=(s,x,y,w,h,head,body,opts={})=>{
  s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x,y,w,h,rectRadius:0.12,fill:{color:opts.fill||C.background2},line:{color:opts.fill||C.background2},objectName:'Tarjeta '+head});
  let yy=y+0.15;
  if(opts.tag){s.addText(opts.tag,{x:x+0.2,y:yy,w:w-0.4,h:0.28,fontSize:10,bold:true,color:C.text2,fill:{color:C.accent6},margin:[0,6,0,6],isTextBox:true,objectName:'Etiqueta'});yy+=0.36;}
  const hh=opts.headH||0.4; s.addText(head,{x:x+0.2,y:yy,w:w-0.4,h:hh,fontSize:15,bold:true,color:C.accent1,margin:0,valign:'top',isTextBox:true});
  s.addText(body,{x:x+0.2,y:yy+hh+0.05,w:w-0.4,h:h-(yy-y)-hh-0.2,fontSize:12,color:C.text1,margin:0,valign:'top',isTextBox:true});
  if(opts.ids) s.addText(opts.ids,{x:x+0.2,y:y+h-0.38,w:w-0.4,h:0.25,fontSize:10,color:C.accent4,margin:0,isTextBox:true});
};

// 1 Portada
pres.addSection({title:'Portada'});
let s=pres.addSlide({masterName:'OSCURO',sectionTitle:'Portada'});
s.addText('COMIND',{x:0.5,y:0.4,w:3,h:0.5,fontSize:22,bold:true,color:C.background1,margin:0,isTextBox:true});
s.addImage({path:IMG+'logo-la-baja.png',x:5.6,y:1.25,w:3.9,h:3.9*430/677,rounding:false,objectName:'Logo La Baja'});
s.addText('Punto de partida de la medición',{x:0.5,y:1.5,w:4.8,h:1.5,fontSize:34,bold:true,color:C.background1,margin:0,valign:'top',isTextBox:true});
s.addText('La Baja Marisquería Mexicana\nPrimera visión para Bernardo · 11/12/2026\nRevisión rápida desde fuera, sin accesos todavía',{x:0.5,y:3.2,w:4.8,h:1.1,fontSize:15,color:C.accent5,margin:0,isTextBox:true});
s.addNotes('Revisión hecha desde fuera, sin accesos, navegando la web, haciendo una reserva de prueba y enviando el formulario de contacto.');

// 2 Conclusión + matriz
pres.addSection({title:'Situación'});
s=pres.addSlide({masterName:'CONTENIDO',sectionTitle:'Situación'});
title(s,'La reserva ya llega a Google Ads y a Meta, pero GA4 no la ve y no hay consentimiento');
const Y={text:'● Sí',options:{color:C.accent1,bold:true}}, N=t=>({text:'○ '+t,options:{color:C.accent4}}), R=t=>({text:'● '+t,options:{color:C.accent2,bold:true}});
const hdr=['Acción','GA4','Google Ads','Meta'].map(t=>({text:t,options:{bold:true,color:C.background1,fill:{color:C.accent1}}}));
const row=(a,...c)=>[{text:a,options:{bold:true,color:C.accent1}},...c];
s.addTable([hdr,
 row('Visitas a la web',Y,Y,Y),
 row('Reserva en Cover Manager',N('No'),R('Sí, doble'),R('Sí, como compra')),
 row('Formulario de contacto',N('Solo el inicio'),N('No'),N('No')),
 row('Llamar, WhatsApp, cómo llegar',N('Sin botones'),N('Sin botones'),N('Sin botones')),
 row('Banner de cookies',N('No hay'),N('No hay'),N('No hay'))
],{x:0.5,y:1.45,w:9,colW:[3,2,2,2],fontSize:13,fill:{color:C.background2},border:{type:'solid',pt:1,color:'D7E0F2'},rowH:0.46,valign:'middle',objectName:'Matriz de medición'});
s.addText([{text:'● Se mide   ',options:{color:C.accent1}},{text:'● Se mide, a revisar   ',options:{color:C.accent2}},{text:'○ No se mide',options:{color:C.accent4}}],{x:0.5,y:4.45,w:9,h:0.3,fontSize:11,margin:0,isTextBox:true});
s.addNotes('El punto de partida es mejor de lo esperado: hay etiquetas, la reserva ya cuenta como conversión y termina en una página de gracias de la propia web.');

// 3 Instalado
s=pres.addSlide({masterName:'CONTENIDO',sectionTitle:'Situación'});
title(s,'Hay dos Tag Manager y dos GA4: uno en la web y otro en el módulo de reserva');
card(s,0.5,1.4,4.4,1.75,'En la web','Un Tag Manager con Google Ads y una GA4. Es lo que envía los datos hoy.',{ids:'GTM-NGK54H7K · AW-16801398129 · G-XLEEWYJWHE'});
card(s,5.1,1.4,4.4,1.75,'En el módulo de reserva','Un segundo Tag Manager con otra GA4, que no envía datos.',{tag:'Hipótesis: de Cover Manager o antiguo',ids:'GTM-K5SP3SZ · G-8JEQGRT5G0'});
card(s,0.5,3.3,4.4,1.75,'Meta','La web envía «Purchase» desde su página de gracias, configurado a mano y sin valor.',{ids:'Píxel 814326154178661 · /gracias-por-reservar/'});
card(s,5.1,3.3,4.4,1.75,'Propiedad de las cuentas','Sin acceso todavía, no se sabe con qué cuenta se crearon el Tag Manager, las GA4 y Google Ads.',{tag:'Puede venir de la agencia de enero a junio'});

// 4 Revisar
pres.addSection({title:'A revisar'});
s=pres.addSlide({masterName:'CONTENIDO_SUAVE',sectionTitle:'A revisar'});
title(s,'Cinco puntos que conviene revisar antes de lanzar campañas');
const rev=[['Dos conversiones por reserva','Google Ads recibe dos por cada reserva: duplicado o dos acciones. Se confirma en la cuenta.'],
['Reserva como compra en Meta','«Purchase» sin valor. Mejor como reserva, y sin contar dos veces si se recarga la página.'],
['Sin consentimiento','No hay banner: todo carga sin permiso. Banner y Consent Mode v2.'],
['Sin clics de contacto','No hay WhatsApp ni cómo llegar; teléfono, email y dirección no se pulsan. Hay que añadirlos en la web.'],
['Formulario sin aviso de privacidad','Fuera de la medición: sin casilla ni aviso. A revisar con quien lleve lo legal.']];
const cw=(9-2*0.25)/3;
rev.forEach((r,i)=>{const col=i%3,rw=Math.floor(i/3);card(s,0.5+col*(cw+0.25),1.35+rw*1.9,cw,1.75,r[0],r[1],{fill:C.background1,headH:0.55});});

// 5-7 Evidencias
pres.addSection({title:'Evidencias'});
const ev=(t,a,b,ca,cb,wa,wb)=>{const sl=pres.addSlide({masterName:'CONTENIDO',sectionTitle:'Evidencias'});title(sl,t);
 const put=(f,cap,x,w)=>{const im=require('fs').readFileSync(IMG+f);const {w:pw,h:ph}=require('child_process').execSync(`python3 -c "from PIL import Image;i=Image.open('${IMG+f}');print(i.size[0],i.size[1])"`).toString().trim().split(' ').reduce((o,v,i)=>(o[i?'h':'w']=+v,o),{});
  let iw=w, ih=iw*ph/pw; if(ih>2.85){ih=2.85;iw=ih*pw/ph;}
  sl.addImage({path:IMG+f,x:x+(w-iw)/2,y:1.35,w:iw,h:ih,objectName:cap});
  sl.addText(cap,{x,y:4.35,w,h:0.6,fontSize:12,color:C.text1,margin:0,valign:'top',isTextBox:true});};
 put(a,ca,0.5,wa); put(b,cb,0.5+wa+0.3,wb); return sl;};
ev('Al reservar, Google Ads recibe dos conversiones y Meta un «Purchase» sin valor','04-reserva-ads.png','08-purchase-detalle.png','Google Ads: dos «Conversion». GA4 solo registra la visita y la interacción.','Meta: «Purchase» en /gracias-por-reservar/, configurado a mano, sin valor ni moneda.',6.0,2.7);
ev('El envío del formulario de contacto no se registra en ninguna herramienta','07-formulario-ga4-ads.png','06-formulario-meta.png','GA4 recoge el inicio del formulario; Google Ads, solo la visita.','Meta: solo un clic detectado automáticamente, no un contacto.',4.2,4.5);
ev('Cuatro etiquetas de Google: la segunda GA4 está en el módulo de reserva y no envía nada','01-gtm-web.png','03-ga4-modulo-reserva.png','En la web: dos Tag Manager, Google Ads y una GA4. Sin acceso al principal.','En el módulo de reserva: la segunda GA4, sin hits.',4.35,4.35);

// 8 Pasos
pres.addSection({title:'Próximos pasos'});
s=pres.addSlide({masterName:'CONTENIDO',sectionTitle:'Próximos pasos'});
title(s,'Próximos pasos: dejar la reserva medida de punta a punta');
const st=[['Accesos y propiedad','Todo a nombre del cliente: GA4, Tag Manager, Ads, Meta, WordPress y hosting.'],['Cookies y Consent Mode v2','Cumplir la ley y recuperar con Google el dato posible.'],['Reserva en las tres plataformas','GA4, Google Ads y Meta por canal, sin duplicados.'],['Contactos','Envío del formulario; llamar, WhatsApp y cómo llegar cuando existan en la web.'],['API de conversiones de Meta','La reserva también por servidor, no solo por el navegador.']];
st.forEach((p,i)=>{const y=1.3+i*0.68;
 s.addShape(pres.shapes.OVAL,{x:0.5,y,w:0.5,h:0.5,fill:{color:C.accent2},line:{color:C.accent2},objectName:'Paso '+(i+1)});
 s.addText(String(i+1),{x:0.5,y,w:0.5,h:0.5,fontSize:16,bold:true,color:C.text2,align:'center',valign:'middle',margin:0,isTextBox:true});
 s.addText([{text:p[0]+'  ',options:{bold:true,color:C.accent1}},{text:p[1],options:{color:C.text1}}],{x:1.2,y,w:8.3,h:0.5,fontSize:14,valign:'middle',margin:0,isTextBox:true});});
s.addText('Si quedan horas: guardar el identificador del clic de Google en cada reserva y asociar la reserva con el ticket de Ágora, para llegar hasta la venta.',{x:0.5,y:4.75,w:9,h:0.4,fontSize:12,italic:true,color:C.text1,margin:0,isTextBox:true});

// 9 Llamada
s=pres.addSlide({masterName:'OSCURO',sectionTitle:'Próximos pasos'});
title(s,'Para la llamada de accesos hace falta saber de quién es cada cuenta',true);
s.addText('Miércoles 16/12, de 11:30 a 12:30, con Poncho',{x:0.5,y:1.2,w:9,h:0.35,fontSize:14,color:C.accent2,bold:true,margin:0,isTextBox:true});
const need=['Con qué cuenta se crearon Tag Manager, las dos GA4 y Google Ads','Acceso a Meta Business: píxel y cuenta publicitaria','Acceso a WordPress, al hosting y al dominio','Si el segundo Tag Manager es suyo o de Cover Manager','Acceso a Cover Manager y un contacto allí','Acceso a Ágora: cómo se asocia reserva y ticket','Qué dejó montado la agencia de enero a junio','Si se añaden en la web WhatsApp, llamar y cómo llegar'];
const half=n=>n.map((t,i)=>({text:t,options:{bullet:{code:'25CF'},breakLine:i<n.length-1,paraSpaceAfter:8}}));
s.addText(half(need.slice(0,4)),{x:0.5,y:1.75,w:4.3,h:3.2,fontSize:14,color:C.background1,valign:'top',margin:0,isTextBox:true});
s.addText(half(need.slice(4)),{x:5.1,y:1.75,w:4.4,h:3.2,fontSize:14,color:C.background1,valign:'top',margin:0,isTextBox:true});
s.addText('En la reunión lo presento, lo repasamos y vemos qué falta para dejarlo todo bien montado.',{x:0.5,y:4.55,w:9,h:0.4,fontSize:14,italic:true,color:C.accent2,margin:0,isTextBox:true});
s.addText('COMIND · Tu Departamento de Marketing Externo',{x:0.5,y:5.1,w:9,h:0.3,fontSize:10,color:C.accent5,margin:0,isTextBox:true});

(async()=>{await pres.writeFile({fileName:'La Baja - Punto de partida de la medicion.pptx'});await applyTheme('La Baja - Punto de partida de la medicion.pptx',THEME);console.log('ok');})();
