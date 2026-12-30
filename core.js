'use strict';
function pages(value, count) {
  const list = [];
  for (const part of value.replaceAll('，', ',').split(',')) {
    const m = part.trim().match(/^(\d+)(?:\s*-\s*(\d+))?$/);
    if (!m) throw Error('1, 3-5');
    const a = Number(m[1]), b = Number(m[2] || a);
    if (a < 1 || b < a || b > count || list.length+b-a > 9999) throw Error('1 … '+count+' (max 10000)');
    for (let i=a; i<=b; i++) list.push(i-1);
  }
  return list;
}
function csvRows(text) {
  const rows = [];
  let field='', row=[], quoted=false, closed=false;
  text=text.replace(/^\uFEFF/,'');
  for(let i=0;i<text.length;i++){
    const c=text[i];
    if(quoted){
      if(c!=='"') field+=c;
      else if(text[i+1]==='"'){field+='"'; i++}
      else {quoted=false; closed=true}
    } else if(c===','||c==='\n'||c==='\r'){
      row.push(field); field=''; closed=false;
      if(c!==','){
        rows.push(row); row=[];
        if(c==='\r' && text[i+1]==='\n') i++;
      }
    } else if(c==='"' && !field && !closed) quoted=true;
    else if(closed || c==='"') throw Error('CSV: "');
    else field+=c;
  }
  if(quoted) throw Error('CSV: "');
  if(row.length || field || closed) rows.push([...row,field]);
  if(rows.some(r=>r.length!==rows[0].length)) throw Error('CSV: column count / 列数不一致');
  return rows;
}
function toCSV(text) {
  const rows=JSON.parse(text);
  if(!Array.isArray(rows)||!rows.length||rows.some(r=>!Array.isArray(r)||!r.length||r.length!==rows[0].length||r.some(v=>typeof v!=='string')))
    throw Error('[["A","B"],["1","2"]]');
  return rows.map(row=>row.map(s=>'"'+s.replaceAll('"','""')+'"').join(',')).join('\r\n');
}
function transform(id,s,second=false,other=''){
  const lines=s.split(/\r?\n/);
  switch(id){
    case 'json': return JSON.stringify(JSON.parse(s),null,second?0:2);
    case 'url': return second?decodeURIComponent(s):encodeURIComponent(s);
    case 'base64': return second?new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(atob(s),c=>c.charCodeAt(0))):btoa(Array.from(new TextEncoder().encode(s),v=>String.fromCharCode(v)).join(''));
    case 'csv': return second?toCSV(s):JSON.stringify(csvRows(s),null,2);
    case 'unique': return [...new Set(lines.map(v=>second?v.trim():v))].join('\n');
    case 'count': return '字符 / Characters   '+Array.from(s).length+'\n行 / Lines   '+lines.length+'\nUTF-8 bytes   '+new TextEncoder().encode(s).length;
    case 'diff': {
      const a=new Set(lines), b=new Set(other.split(/\r?\n/));
      return [...Array.from(a).filter(x=>!b.has(x)).map(x=>'- '+x),...Array.from(b).filter(x=>!a.has(x)).map(x=>'+ '+x)].join('\n') || '=';
    }
    case 'time': {
      const value=s.trim();
      if(!second && !/^-?\d+$/.test(value)) throw Error('Unix seconds / 秒');
      const date=new Date(second?value:Number(value)*1000);
      if(!Number.isFinite(date.getTime())) throw Error('Invalid date / 无效时间');
      return second?String(Math.floor(date.getTime()/1000)):date.toISOString()+'\n'+date.toLocaleString();
    }
  }
}
if(typeof module!=='undefined') module.exports={pages,csvRows,toCSV,transform};
