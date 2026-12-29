var E=t=>new Date(Math.floor(t/6e4)*6e4).toISOString().replace(/[-:]|\.\d+/g,"");var T=t=>String(t).replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\r?\n/g,"\\n");function $(t){let n=[],e="",o=0;for(let a of t){let r=a.codePointAt(0),s=r<128?1:r<2048?2:r<65536?3:4;o+s>75&&(n.push(e),e=" ",o=1),e+=a,o+=s}return[...n,e].join(`\r
`)}export{E as a,T as b,$ as c};
