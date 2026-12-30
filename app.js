'use strict';
const $=q=>document.querySelector(q);
let en=navigator.language.startsWith('en'), category=0;
const t=s=>s.split('|')[en?1:0]||s.split('|')[0];
try {
  en=localStorage.lang?localStorage.lang==='en':en;
  document.body.classList.toggle('dark',localStorage.theme==='dark');
} catch {}
const categories=['全部工具|All tools','图片|Images','文档|Documents','开发|Developer','文本|Text'];
const colors=[['#315deb','#e6edff'],['#bf4536','#ffebe6'],['#7651ce','#f1ebff'],['#087c68','#dcf8ee']];
const tools=[
 ['image',1,'图片压缩与转换|Image converter','调整尺寸和质量，导出 JPG、PNG 或 WebP|Resize and export JPG, PNG or WebP','M3 4H21V20H3ZM3 17L9 11L14 16L17 13L21 17M16 8h.1','导出|Export'],
 ['merge',2,'PDF 合并|Merge PDFs','按选择顺序合并多份 PDF 文件|Combine documents in selection order','M7 3H20V16H7ZM4 8V21H16M10 10H17M13.5 6.5V13.5','合并|Merge'],
 ['qr',1,'二维码生成|QR generator','将网址或文字转换为二维码图片|Turn a link or text into a QR image','M3 3H9V9H3ZM15 3H21V9H15ZM3 15H9V21H3ZM15 15H17V18H21V21M21 14V15M15 21H16','生成二维码|Generate'],
 ['split',2,'PDF 页面提取|Extract PDF pages','选择单页或页码范围，另存为新 PDF|Save selected pages as a new PDF','M4 3H15L20 8V21H4ZM14 3V9H20M8 15H16M13 12L16 15L13 18','提取|Extract'],
 ['json',3,'JSON 格式化|JSON formatter','校验、缩进或压缩 JSON 数据|Validate, indent or minify JSON','M9 3Q6 3 6 6V9Q6 12 3 12Q6 12 6 15V18Q6 21 9 21M15 3Q18 3 18 6V9Q18 12 21 12Q18 12 18 15V18Q18 21 15 21','格式化|Format','压缩|Minify'],
 ['unique',4,'文本去重|Remove duplicates','去除重复行，保留首次出现的顺序|Keep the first occurrence of each line','M3 5H21M3 11H14M3 17H10M13 17L16 20L22 13','逐行去重|Deduplicate','先去首尾空格|Trim first'],
 ['csv',2,'CSV ⇄ JSON','在 CSV 和二维字符串数组之间转换|Convert CSV to and from string tables','M3 4H21V20H3ZM3 10H21M3 15H21M10 4V20','CSV → JSON','JSON → CSV'],
 ['base64',3,'Base64 编解码|Base64 codec','支持中文和表情符号的 UTF-8 文本转换|Encode and decode UTF-8 text','M7 6L1 12L7 18M17 6L23 12L17 18M14 3L10 21','编码|Encode','解码|Decode'],
 ['diff',4,'文本对比|Compare lines','对比两组文本中独有的行，忽略顺序|Find unique lines, ignoring order','M3 7H21M17 3L21 7L17 11M21 17H3M7 13L3 17L7 21','对比|Compare'],
 ['url',3,'URL 编解码|URL codec','转换网址参数中的中文和特殊字符|Escape and restore URL components','M10 13Q7 10 12 6L14 4Q21 0 21 8L17 12M14 11Q17 14 12 18L10 20Q3 24 3 16L7 12','编码|Encode','解码|Decode'],
 ['count',4,'字数统计|Text statistics','统计字符数、行数和 UTF-8 字节数|Count characters, lines and UTF-8 bytes','M4 6V3H20V6M12 3V21M8 21H16','统计|Count'],
 ['time',3,'时间戳转换|Unix time','在秒级时间戳和日期之间转换|Convert Unix seconds and dates','M12 3A9 9 0 1 1 11.99 3M12 7V12L16 15','秒 → 日期|Seconds → Date','日期 → 秒|Date → Seconds']
];
function render(){
  document.documentElement.lang=en?'en':'zh-CN';
  $('#lang').textContent=en?'中文':'EN';
  $('#mode').textContent=document.body.classList.contains('dark')?'☀':'☾';
  $('#mode').title=t('切换主题|Change theme');
  $('#feedback').textContent=t('反馈问题 ↗|Report an issue ↗');
  $('#intro').innerHTML='<small>● &nbsp; '+t('本地运行|RUNS LOCALLY')+'</small><h1>'+t('日常工具，触手可及。|Everyday tools, in one place.')+'</h1><p>'+t('12 个免费工具，无需登录。文件和文本都留在你的浏览器里。|12 free tools. No sign-in. Your files and text stay in your browser.')+'</p>';
  $('#search').placeholder=t('搜索工具…|Search tools…');
  $('nav').replaceChildren();
  categories.forEach((label,i)=>{
    const b=document.createElement('button');
    b.textContent=t(label); b.className=category===i?'active':'';
    b.onclick=()=>{category=i; render()}; $('nav').append(b);
  });
  cards();
}
function cards(){
  const grid=$('#grid'); grid.replaceChildren();
  for(const tool of tools){
    const [id,c,title,desc,path]=tool;
    if(category && c!==category || ![id,title,desc].join(' ').toLowerCase().includes($('#search').value.trim().toLowerCase())) continue;
    const b=document.createElement('button');
    const [tone,tint]=colors[c-1];
    b.className='card'; b.id=id; b.style.cssText='--tone:'+tone+';--tint:'+tint;
    b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/></svg><span class="arrow">↗</span><b>'+t(title)+'</b><p>'+t(desc)+'</p>';
    b.onclick=()=>openTool(tool); grid.append(b);
  }
  if(!grid.childElementCount)grid.textContent=t('没有匹配的工具，请换个关键词或分类。|Try a different search or category.');
}
$('#search').oninput=cards;
$('#lang').onclick=()=>{en=!en;render();try{localStorage.lang=en?'en':'zh'}catch{}};
$('#mode').onclick=()=>{const dark=document.body.classList.toggle('dark');render();try{localStorage.theme=dark?'dark':'light'}catch{}};
const dialog=$('dialog'),panel=$('#panel');
let link;
function clearLink(){if(link) URL.revokeObjectURL(link); link=null}
$('#close').onclick=()=>dialog.close();
dialog.onclose=()=>{clearLink();panel.replaceChildren()};
function openTool([id,c,title,desc,path,first,second]){
  $('h2').textContent=t(title);
  const photo=id==='image', merge=id==='merge', pdf=merge||id==='split';
  let form='<textarea id="source" placeholder="'+t('在这里输入或粘贴文本|Type or paste text')+'"></textarea>';
  if(photo||pdf) form='<input type="file" id="file" accept="'+(photo?'image/png,image/jpeg,image/webp':'application/pdf')+'" '+(merge?'multiple':'')+'><p id="names"></p>';
  if(photo) form+='<div class="actions"><select id="fmt"><option>JPEG</option><option>PNG</option><option>WebP</option></select><label>'+t('最大宽度|Max width')+' <input type="number" id="width" value="1920" min="1" max="16384"> px</label></div><label>'+t('质量（PNG 除外）|Quality (except PNG)')+' <input type="range" min="1" max="100" value="85" id="quality"></label>';
  if(id==='split')form+='<input id="range" placeholder="'+t('页码，例如 1,3-5|Pages, e.g. 1,3-5')+'">';
  if(id==='diff')form+='<textarea id="other" placeholder="'+t('第二段文本（− 仅第一段，+ 仅第二段）|Second text (− first only, + second only)')+'"></textarea>';
  panel.innerHTML='<p>'+t(desc)+'</p>'+form+'<div class="actions"><button class="primary">'+t(first)+'</button>'+(second?'<button>'+t(second)+'</button>':'')+'</div><div id="result" aria-live="polite"></div>';
  if(id==='time')$('#source').value=Math.floor(Date.now()/1000);
  if(id==='csv')$('#source').placeholder='A,B\n1,2  ⇄  [["A","B"],["1","2"]]';
  if($('#file'))$('#file').onchange=()=>{$('#names').textContent=Array.from($('#file').files,f=>f.name).join(' → ')};
  const result=$('#result'), buttons=panel.querySelectorAll('button');
  buttons.forEach((btn,i)=>btn.onclick=async()=>{
    clearLink(); result.textContent=t('处理中…|Working…');
    buttons.forEach(b=>b.disabled=true);
    try {
      const s=$('#source')?.value, files=$('#file')?.files;
      if(files && files.length<(merge?2:1))throw Error(t(merge?'请选择至少两个 PDF|Select at least two PDFs':'请选择文件|Choose a file'));
      if(s==='')throw Error(t('请输入内容|Enter some text'));
      let blob,name;
      if(pdf){
        const doc=await PDFLib.PDFDocument.create(), range=$('#range')?.value;
        for(const f of Array.from(files)){
          const src=await PDFLib.PDFDocument.load(await f.arrayBuffer());
          const indices=merge?src.getPageIndices():pages(range,src.getPageCount());
          for(const page of await doc.copyPages(src,indices)) doc.addPage(page);
        }
        blob=new Blob([await doc.save()],{type:'application/pdf'}); name=id+'.pdf';
      } else if(photo||id==='qr'){
        const canvas=document.createElement('canvas'), ctx=canvas.getContext('2d');
        let fmt='png',quality=1;
        if(photo){
          fmt=$('#fmt').value.toLowerCase(); quality=$('#quality').value/100;
          const width=$('#width').valueAsNumber;
          if(!Number.isInteger(width)||width<1||width>16384) throw Error('1–16384 px');
          const img=await createImageBitmap(files[0]);
          canvas.width=Math.min(width,img.width); canvas.height=Math.max(1,Math.round(canvas.width*img.height/img.width));
          if(fmt==='jpeg'){ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height)}
          ctx.drawImage(img,0,0,canvas.width,canvas.height); img.close();
        }else{
          qrcode.stringToBytes=str=>Array.from(new TextEncoder().encode(str));
          const qr=qrcode(0,'M');qr.addData(s);qr.make();
          const n=qr.getModuleCount(), k=Math.ceil(512/(n+8));
          canvas.width=canvas.height=(n+8)*k;
          ctx.fillStyle='white'; ctx.fillRect(0,0,canvas.width,canvas.height);ctx.fillStyle='black';
          for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(qr.isDark(y,x))ctx.fillRect((x+4)*k,(y+4)*k,k,k);
        }
        blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/'+fmt,quality));
        if(!blob) throw Error(t('图片过大|Image too large'));
        name=id+'.'+blob.type.split('/')[1];
      }else{
        const out=document.createElement('textarea'),copy=document.createElement('button');
        out.readOnly=true;out.value=transform(id,s,!!i,$('#other')?.value);
        copy.id='copy';copy.textContent=t('复制结果|Copy result');
        copy.onclick=async()=>{out.select();try{await navigator.clipboard.writeText(out.value);copy.textContent=t('已复制|Copied')}catch{copy.textContent='Ctrl / Cmd + C'}};
        result.replaceChildren(out,copy); return;
      }
      if(!result.isConnected||!dialog.open)return;
      result.replaceChildren(); link=URL.createObjectURL(blob);
      if(!pdf){const preview=new Image();preview.src=link;result.append(preview)}
      const a=document.createElement('a'); a.href=link;a.download=name;
      a.textContent='↓ '+t('下载|Download')+' '+name+' · '+(blob.size/1024).toFixed(1)+' KB'; result.append(a);
    }catch(error){result.textContent=t('请检查输入：|Check input: ')+(error.message||String(error))}
    finally{buttons.forEach(b=>b.disabled=false)}
  });
  dialog.showModal();
}
render();
