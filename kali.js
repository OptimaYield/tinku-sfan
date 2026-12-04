const flames=Array.from({length:9},(_,i)=>{
  const x=40+i*40,h=50+(i*37%40);
  return `<path d="M${x} 486 Q${x-14} ${486-h*.6} ${x+4} ${486-h} Q${x+8} ${486-h*.5} ${x+22} 486Z"/>`;
}).join('');

document.getElementById('kali').innerHTML=`
<svg viewBox="0 0 400 520" role="img" aria-label="শ্মশানকালীর জীবন্ত চিত্র">
<defs>
<radialGradient id="au"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<filter id="gl"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="bl"><feGaussianBlur stdDeviation="2.5"/></filter>
</defs>
<circle class="aura" cx="200" cy="230" r="200" fill="url(#au)"/>
<circle class="ring r1" cx="200" cy="230" r="190" fill="none" stroke="#fff" stroke-opacity=".4" stroke-dasharray="2 10"/>
<circle class="ring r2" cx="200" cy="230" r="165" fill="none" stroke="#fff" stroke-opacity=".6" stroke-dasharray="30 14 4 14"/>
<g class="fire" fill="#fff" filter="url(#bl)">${flames}</g>
<g class="breath">
<rect x="70" y="462" width="260" height="22" rx="11" fill="#111" stroke="#bbb"/>
<g class="dance" stroke="#eee" stroke-width="16" stroke-linecap="round" fill="none"><path d="M180 340 L150 452"/><path d="M222 340 L262 440"/></g>
<g class="arm a1" stroke="#eee" stroke-width="10" stroke-linecap="round" fill="none"><path d="M158 220 L60 150"/><circle cx="56" cy="146" r="9" fill="#fff"/></g>
<g class="arm a2" stroke="#eee" stroke-width="10" stroke-linecap="round" fill="none"><path d="M158 258 L50 310"/><circle cx="46" cy="314" r="12" fill="#111"/></g>
<g class="arm a3" stroke="#eee" stroke-width="10" stroke-linecap="round" fill="none"><path d="M242 220 L340 150"/><path d="M340 150 L372 30" stroke-width="5"/></g>
<g class="arm a4" stroke="#eee" stroke-width="10" stroke-linecap="round" fill="none"><path d="M242 258 L350 310"/><circle cx="354" cy="314" r="9" fill="#fff"/></g>
<path d="M155 205 Q200 190 245 205 L238 345 Q200 362 162 345Z" fill="#0a0a0a" stroke="#eee" stroke-width="3"/>
<g class="garland" fill="#fff"><circle cx="168" cy="215" r="7"/><circle cx="182" cy="232" r="7"/><circle cx="200" cy="240" r="8"/><circle cx="218" cy="232" r="7"/><circle cx="232" cy="215" r="7"/><circle cx="176" cy="320" r="6"/><circle cx="192" cy="328" r="6"/><circle cx="208" cy="328" r="6"/><circle cx="224" cy="320" r="6"/></g>
<g class="hair" stroke="#ddd" stroke-width="5" fill="none" stroke-linecap="round"><path d="M170 95 Q110 130 105 250 Q100 340 130 400"/><path d="M176 90 Q130 140 140 260 Q145 340 160 380"/><path d="M230 95 Q290 130 295 250 Q300 340 270 400"/><path d="M224 90 Q270 140 260 260 Q255 340 240 380"/></g>
<ellipse cx="200" cy="130" rx="38" ry="46" fill="#0a0a0a" stroke="#fff" stroke-width="3"/>
<path d="M165 88 L200 62 L235 88" fill="none" stroke="#fff" stroke-width="3"/>
<g class="eyes" filter="url(#gl)" fill="#fff"><path d="M176 120 Q186 110 194 122 Q186 126 176 120Z"/><path d="M224 120 Q214 110 206 122 Q214 126 224 120Z"/><ellipse cx="200" cy="106" rx="3" ry="8"/></g>
<path d="M188 148 Q200 156 212 148" stroke="#fff" stroke-width="3" fill="none"/>
<path class="tongue" d="M193 152 Q200 200 207 152Z" fill="#fff"/>
</g></svg>`;