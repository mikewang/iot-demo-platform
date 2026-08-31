const state = {
  selectedDevice: 'DEV-001',
  tick: 0,
  devices: [
    {code:'DEV-001',name:'Environmental Monitoring Terminal',type:'Temperature / Humidity',protocol:'MQTT',status:'ONLINE',last:'Just now',temperature:26.5,humidity:65.2,pressure:1.25},
    {code:'DEV-002',name:'Pressure Transmitter',type:'Pressure Sensor',protocol:'Modbus TCP',status:'ONLINE',last:'3 sec ago',temperature:24.8,humidity:58.1,pressure:1.18},
    {code:'DEV-003',name:'Industrial Edge Gateway',type:'Edge Collector',protocol:'TCP',status:'ONLINE',last:'7 sec ago',temperature:25.3,humidity:61.8,pressure:1.08},
    {code:'DEV-004',name:'CAN Data Acquisition Unit',type:'Vehicle Gateway',protocol:'CAN',status:'ONLINE',last:'5 sec ago',temperature:31.2,humidity:43.5,pressure:1.03},
    {code:'DEV-005',name:'Water Level Monitor',type:'Level Sensor',protocol:'MQTT',status:'OFFLINE',last:'18 min ago',temperature:23.1,humidity:68.5,pressure:0.98},
    {code:'DEV-006',name:'Energy Meter Gateway',type:'Power Meter',protocol:'Modbus TCP',status:'ONLINE',last:'4 sec ago',temperature:27.2,humidity:52.6,pressure:1.12},
    {code:'DEV-007',name:'Vibration Monitoring Terminal',type:'Condition Monitor',protocol:'MQTT',status:'ONLINE',last:'2 sec ago',temperature:28.1,humidity:49.2,pressure:1.09},
    {code:'DEV-008',name:'PLC Collection Gateway',type:'PLC Gateway',protocol:'TCP',status:'ONLINE',last:'6 sec ago',temperature:29.3,humidity:50.4,pressure:1.16},
    {code:'DEV-009',name:'Flow Monitoring Unit',type:'Flow Sensor',protocol:'Modbus TCP',status:'OFFLINE',last:'9 min ago',temperature:22.8,humidity:66.7,pressure:1.01},
    {code:'DEV-010',name:'Temperature Acquisition Module',type:'Temperature Sensor',protocol:'MQTT',status:'ONLINE',last:'1 sec ago',temperature:25.9,humidity:57.0,pressure:1.06},
    {code:'DEV-011',name:'Remote I/O Module',type:'I/O Controller',protocol:'TCP',status:'ONLINE',last:'8 sec ago',temperature:26.8,humidity:54.3,pressure:1.11},
    {code:'DEV-012',name:'Vehicle Diagnostic Collector',type:'CAN Gateway',protocol:'CAN',status:'ALARM',last:'Just now',temperature:38.4,humidity:39.8,pressure:1.44}
  ],
  alarms: [
    {level:'Critical',name:'High Temperature',device:'DEV-012 · Vehicle Diagnostic Collector',value:'38.4 °C > 35.0 °C',time:'10:28:15',status:'Open'},
    {level:'Major',name:'Abnormal Pressure',device:'DEV-002 · Pressure Transmitter',value:'1.68 MPa > 1.50 MPa',time:'10:22:33',status:'Investigating'},
    {level:'Info',name:'Device Offline',device:'DEV-005 · Water Level Monitor',value:'Offline for 18 min',time:'10:11:07',status:'Open'},
    {level:'Info',name:'Device Offline',device:'DEV-009 · Flow Monitoring Unit',value:'Offline for 9 min',time:'10:20:20',status:'Open'},
    {level:'Major',name:'Humidity Rate Change',device:'DEV-001 · Environmental Monitoring Terminal',value:'Rate change 12.8%',time:'09:58:41',status:'Recovered'},
    {level:'Info',name:'Communication Jitter',device:'DEV-008 · PLC Collection Gateway',value:'Packet loss 2.6%',time:'09:42:09',status:'Recovered'}
  ],
  series: {}
};

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const rand = (min,max) => Math.random() * (max-min) + min;

function initSeries(){
  state.devices.forEach(d => {
    state.series[d.code] = {temperature:[],humidity:[],pressure:[]};
    for(let i=0;i<32;i++){
      state.series[d.code].temperature.push(d.temperature + Math.sin(i/4)*1.2 + rand(-.4,.4));
      state.series[d.code].humidity.push(d.humidity + Math.cos(i/5)*2.1 + rand(-.7,.7));
      state.series[d.code].pressure.push(d.pressure + Math.sin(i/6)*.05 + rand(-.02,.02));
    }
  });
}

function statusBadge(s){
  return s === 'ONLINE'
    ? '<span class="status-badge online">ONLINE</span>'
    : s === 'OFFLINE'
      ? '<span class="status-badge offline">OFFLINE</span>'
      : '<span class="status-badge warning">ALARM</span>';
}

function alarmStatus(s){
  const c = s === 'Open' ? 'warning' : s === 'Investigating' ? 'processing' : 'recovered';
  return `<span class="status-badge ${c}">${s}</span>`;
}

function levelBadge(s){
  const c = s === 'Critical' ? 'level-critical' : s === 'Major' ? 'level-major' : 'level-info';
  return `<span class="level-badge ${c}">${s}</span>`;
}

function renderMetrics(){
  const online = state.devices.filter(d=>d.status==='ONLINE').length;
  const offline = state.devices.filter(d=>d.status==='OFFLINE').length;
  const alarm = state.devices.filter(d=>d.status==='ALARM').length;
  const data = [
    ['Total Devices',state.devices.length,'units','▣','blue'],
    ['Online Devices',online,'units','●','teal'],
    ['Open Alarms',state.alarms.filter(a=>a.status!=='Recovered').length,'events','!','red'],
    ['Telemetry Today',(23560+state.tick*36).toLocaleString(),'points','▥','purple']
  ];
  $('#metric-grid').innerHTML = data.map(x=>`<div class="metric-card"><div class="metric-icon ${x[4]}">${x[3]}</div><div><span>${x[0]}</span><b>${x[1]} <small>${x[2]}</small></b></div></div>`).join('');

  const total = state.devices.length;
  const onlineP = Math.round(online/total*100);
  $('#online-percent').textContent = onlineP + '%';
  $('#status-donut').style.background = `conic-gradient(var(--green) 0 ${onlineP}%,#cfd7e3 ${onlineP}% ${Math.round((online+offline)/total*100)}%,var(--red) ${Math.round((online+offline)/total*100)}%)`;
  $('#status-list').innerHTML = [
    ['Online',online,'#22a06b'],['Offline',offline,'#cfd7e3'],['Alarm',alarm,'#ef4444']
  ].map(x=>`<div class="status-row"><span><i style="background:${x[2]}"></i>${x[0]}</span><b>${x[1]}</b></div>`).join('');
}

function renderTables(){
  $('#overview-device-table').innerHTML = state.devices.slice(0,6).map(d=>`<tr><td><b>${d.code}</b></td><td>${d.type}</td><td>${d.protocol}</td><td>${statusBadge(d.status)}</td><td>${d.last}</td></tr>`).join('');
  $('#overview-alarm-table').innerHTML = state.alarms.slice(0,5).map(a=>`<tr><td>${levelBadge(a.level)}</td><td>${a.name}</td><td>${a.device.split(' · ')[0]}</td><td>${a.time}</td><td>${alarmStatus(a.status)}</td></tr>`).join('');
}

function drawChart(svgId, seriesObj, options={}){
  const svg = $(svgId); if(!svg) return;
  const W = options.w || 760, H = options.h || 250, pad = {l:35,r:15,t:18,b:28};
  svg.innerHTML='';
  for(let i=0;i<=4;i++){
    const y = pad.t + (H-pad.t-pad.b)*i/4;
    svg.innerHTML += `<line x1="${pad.l}" y1="${y}" x2="${W-pad.r}" y2="${y}" class="chart-grid"/>`;
  }
  Object.entries(seriesObj).forEach(([key,vals])=>{
    let min=Math.min(...vals), max=Math.max(...vals);
    if(key==='pressure'){min=.8;max=1.8}
    else if(key==='temperature'){min=Math.min(15,min-2);max=Math.max(40,max+2)}
    else if(key==='humidity'){min=Math.min(30,min-3);max=Math.max(80,max+3)}
    const pts = vals.map((v,i)=>{
      const x = pad.l + (W-pad.l-pad.r)*(i/(vals.length-1));
      const y = pad.t + (H-pad.t-pad.b)*(1-(v-min)/(max-min||1));
      return [x,y];
    });
    const colors={temperature:'#1769e8',humidity:'#0aa2a0',pressure:'#f59e0b'};
    const d=pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ');
    svg.innerHTML += `<path d="${d}" class="chart-line" stroke="${colors[key]||'#1769e8'}"/>`;
  });
  for(let i=0;i<6;i++){
    const x=pad.l+(W-pad.l-pad.r)*i/5;
    svg.innerHTML += `<text x="${x}" y="${H-7}" class="chart-label" text-anchor="middle">-${(5-i)*10}s</text>`;
  }
}

function renderDeviceTable(){
  const q = ($('#device-search')?.value||'').toLowerCase();
  const p = $('#protocol-filter')?.value || 'ALL';
  const rows = state.devices
    .filter(d=>(p==='ALL'||d.protocol===p)&&(`${d.code} ${d.name}`.toLowerCase().includes(q)))
    .map(d=>`<tr><td><b>${d.code}</b></td><td>${d.name}</td><td>${d.type}</td><td>${d.protocol}</td><td>${statusBadge(d.status)}</td><td>${d.temperature.toFixed(1)}°C / ${d.humidity.toFixed(0)}% / ${d.pressure.toFixed(2)}MPa</td><td>${d.last}</td></tr>`).join('');
  $('#device-table').innerHTML = rows;
}

function renderRealtimeList(){
  const el=$('#realtime-device-list'); if(!el) return;
  el.innerHTML = state.devices.slice(0,8).map(d=>`<div class="device-choice ${d.code===state.selectedDevice?'active':''}" data-device="${d.code}"><span class="dot" style="background:${d.status==='ONLINE'?'#22a06b':d.status==='ALARM'?'#ef4444':'#cfd7e3'}"></span><div><b>${d.code} · ${d.name}</b><span>${d.protocol} · ${d.status}</span></div></div>`).join('');
  $$('.device-choice').forEach(x=>x.onclick=()=>{state.selectedDevice=x.dataset.device;renderRealtime();});
}

function renderRealtime(){
  renderRealtimeList();
  const d=state.devices.find(x=>x.code===state.selectedDevice)||state.devices[0];
  $('#sensor-grid').innerHTML = [
    ['Temperature',d.temperature.toFixed(1),'°C','Device temperature'],
    ['Humidity',d.humidity.toFixed(1),'%','Environmental humidity'],
    ['Pressure',d.pressure.toFixed(2),'MPa','Live pressure']
  ].map(x=>`<div class="sensor-card"><span>${x[0]}</span><b>${x[1]} <small>${x[2]}</small></b><small>${x[3]} · ${d.status==='OFFLINE'?'Last valid value':'Live update'}</small></div>`).join('');
  $('#realtime-chart-title').textContent=`${d.code} · Real-time Trend`;
  $('#realtime-chart-subtitle').textContent=`${d.name} · ${d.protocol}`;
  drawChart('#realtime-chart',state.series[d.code],{w:900,h:330});
}

function renderHistory(){
  const d=$('#history-device')?.value||'DEV-001', m=$('#history-metric')?.value||'temperature';
  const base=state.devices.find(x=>x.code===d); let vals=[];
  for(let i=0;i<48;i++){
    const v=m==='temperature' ? base.temperature+Math.sin(i/5)*2+rand(-.4,.4)
      : m==='humidity' ? base.humidity+Math.cos(i/7)*4+rand(-.8,.8)
      : base.pressure+Math.sin(i/6)*.09+rand(-.025,.025);
    vals.push(v);
  }
  const label=m==='temperature'?'Temperature':m==='humidity'?'Humidity':'Pressure';
  $('#history-title').textContent=`${d} · ${label} Historical Trend`;
  drawChart('#history-chart',{[m]:vals},{w:1100,h:420});
}

function renderAlarmTable(){
  const l=$('#alarm-level-filter')?.value||'ALL', s=$('#alarm-status-filter')?.value||'ALL';
  const arr=state.alarms.filter(a=>(l==='ALL'||a.level===l)&&(s==='ALL'||a.status===s));
  $('#alarm-table').innerHTML=arr.map(a=>`<tr><td>${levelBadge(a.level)}</td><td><b>${a.name}</b></td><td>${a.device}</td><td>${a.value}</td><td>${a.time}</td><td>${alarmStatus(a.status)}</td></tr>`).join('');
  $('#alarm-cards').innerHTML=[
    ['Open',state.alarms.filter(a=>a.status==='Open').length],
    ['Investigating',state.alarms.filter(a=>a.status==='Investigating').length],
    ['Recovered Today',state.alarms.filter(a=>a.status==='Recovered').length]
  ].map(x=>`<div class="alarm-summary"><span>${x[0]}</span><b>${x[1]}</b></div>`).join('');
}

function setupHistoryDevices(){
  const el=$('#history-device');
  el.innerHTML=state.devices.map(d=>`<option value="${d.code}">${d.code} · ${d.name}</option>`).join('');
}

function simulate(){
  state.tick++;
  state.devices.forEach(d=>{
    if(d.status==='OFFLINE') return;
    d.temperature=Math.max(15,Math.min(42,d.temperature+rand(-.25,.25)));
    d.humidity=Math.max(30,Math.min(85,d.humidity+rand(-.55,.55)));
    d.pressure=Math.max(.8,Math.min(1.8,d.pressure+rand(-.015,.015)));
    d.last='Just now';
    const s=state.series[d.code];
    Object.entries({temperature:d.temperature,humidity:d.humidity,pressure:d.pressure}).forEach(([k,v])=>{s[k].push(v);s[k].shift();});
  });
  renderMetrics(); drawChart('#overview-chart',state.series['DEV-001']); renderRealtime(); renderDeviceTable();
}

function switchView(name){
  $$('.view').forEach(v=>v.classList.remove('active'));
  $(`#view-${name}`).classList.add('active');
  $$('.nav-item').forEach(n=>n.classList.toggle('active',n.dataset.view===name));
  const titles={overview:'Overview',devices:'Device Management',realtime:'Real-time Monitoring',history:'Historical Trends',alarms:'Alarm Center'};
  $('#page-title').textContent=titles[name];
  if(name==='history') renderHistory();
  if(name==='alarms') renderAlarmTable();
}

function init(){
  initSeries(); renderMetrics(); renderTables(); renderDeviceTable(); renderRealtime(); setupHistoryDevices(); renderHistory(); renderAlarmTable(); drawChart('#overview-chart',state.series['DEV-001']);
  $$('.nav-item').forEach(n=>n.onclick=()=>switchView(n.dataset.view));
  $$('[data-jump]').forEach(b=>b.onclick=()=>switchView(b.dataset.jump));
  $('#device-search').oninput=renderDeviceTable;
  $('#protocol-filter').onchange=renderDeviceTable;
  $('#alarm-level-filter').onchange=renderAlarmTable;
  $('#alarm-status-filter').onchange=renderAlarmTable;
  $('#history-query').onclick=renderHistory;
  $('#history-device').onchange=renderHistory;
  $('#history-metric').onchange=renderHistory;
  $('#reset-demo').onclick=()=>location.reload();
  setInterval(simulate,2000);
}

document.addEventListener('DOMContentLoaded',init);
