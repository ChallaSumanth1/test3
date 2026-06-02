
const TEAM_COLORS = {'Panel Quality':'#f06292','CME':'#5b6ef5','Sampling Team':'#38d9a9','Panel Building Team':'#f5a623','Vendor Management Team':'#ab68ff',"PM's":'#4dd0e1','Others':'#8891a8','Finance Team':'#ff8a65'};
const POC_PALETTE = ['#5b6ef5','#38d9a9','#f5a623','#f06292','#ab68ff','#4dd0e1','#ff8a65','#8fa3ff'];
const pocColors = {};
let pocIdx = 0;
function pocColor(n){if(!pocColors[n])pocColors[n]=POC_PALETTE[pocIdx++%POC_PALETTE.length];return pocColors[n]}
function initials(n){return n.split(' ').map(w=>w[0]||'').join('').slice(0,2).toUpperCase()}

let DATA = [{"no":1,"name":"API Projects Dashboard","dashname":"TPS - Sampling - API Projects Dashboard","audience":"TPS","team":"Sampling Team","poc":"Deepak","db":"SQL","desc":"Displays all API vendors survey stats data and captured at sample level."},{"no":2,"name":"Daily Hourly Survey Stats","dashname":"Daily Hour Survey Stats","audience":"TPS","team":"Sampling Team","poc":"Phanendra Vasu","db":"SQL","desc":"Displays daily survey metrics & Completes Trend for Vendor group"},{"no":3,"name":"Overall MRC Dashboard","dashname":"Overall MRC Dashboard","audience":"TPS","team":"Panel Quality","poc":"Internal","db":"SQL + Excel","desc":"Dashboard has Charts & tabular data based on Revenue, Total vendorCost, Internal Project cost, MRC and Avg CPC details at GID, Client, and Vendor-level"},{"no":4,"name":"Client Dashboard (Sampling DB new)","dashname":"TPS - PQ - Client Dashboard","audience":"TPS","team":"Panel Quality","poc":"Gururaj Shetty","db":"SQL","desc":"Dashboard has Monthly, Weekly Project Stats & Trends based on Completes Vendor groups. Also has detailed info on Project Status"},{"no":5,"name":"TPS - Vendor Segregation (Sampling DB)","dashname":"TPS - PQ - VendorSegregation","audience":"TPS","team":"Sampling Team","poc":"Gururaj Shetty","db":"SQL","desc":"It displays vendors performance at Client, monthly and project level."},{"no":6,"name":"MDFL Mis Dashboard","dashname":"MDFL - Mis Report","audience":"MDFL","team":"PM's","poc":"Surbhi","db":"Excel","desc":"Displays Target & Achieved Revenue details at client and region level."},{"no":7,"name":"Active Count Trends","dashname":"Active Count Trends","audience":"TPS","team":"CME","poc":"Phanendra Vasu","db":"SQL","desc":"This shows the daily active panelist trends"},{"no":8,"name":"MDFL Survey Stats","dashname":"MDFL- Daily & Monthly Survey Completes","audience":"MDFL","team":"Sampling Team","poc":"Saddam","db":"SQL","desc":"Displays daily and monthly survey metrics."},{"no":9,"name":"MDFL dashboard active counts","dashname":"MDFL - CME -Active Count Trend","audience":"MDFL","team":"CME","poc":"Phanendra Vasu","db":"SQL","desc":"This shows the daily active panelist trends"},{"no":10,"name":"Vendor PO data Dashboard","dashname":"Vendor PO Dashboard","audience":"TPS","team":"Sampling Team","poc":"VeeraBahu","db":"SQL","desc":"This dashboard has tabular data for vendor PO. It provides a sample, PID and GID-level view of Actual Completes, PO Completes, and PO Status & Expense Status."},{"no":11,"name":"Insights Team - Project Stats","dashname":"InsightsTeam-ProjectStats","audience":"TPS","team":"Sampling Team","poc":"Dilip Kumar","db":"SQL","desc":"It captured insights team projects for vendor-wise completes & Clientrejects at GID level."},{"no":12,"name":"Redmine Dashboard-DP","dashname":"Redmine Dashboard","audience":"-","team":"Others","poc":"Raveendra","db":"SQL","desc":"This dashboard tracks the DP, SP & QA team's working hours across all projects."},{"no":13,"name":"Panelist Activity - New v/s Old","dashname":"Panelist Activity - New vs Old","audience":"TPS","team":"Panel Quality","poc":"Phanendra Vasu","db":"SQL","desc":"Charts & Data based on Monthly Unique Respondents, Clickers, Completers & new joining Panelist performance"},{"no":14,"name":"MDFL Speciality New","dashname":"MDFL - PB - Recruitment & Speciality Overview","audience":"MDFL","team":"Panel Building Team","poc":"Arul Ramakrishna","db":"SQL","desc":"Survey metrics at monthly and speciality level. Shows a complete view of Speciality and sub-speciality level active count of panelist, Invite, Click, Complete, RR and market level."},{"no":15,"name":"PO_Vendor Completes","dashname":"Partner MIS Dashboard","audience":"TPS","team":"Vendor Management Team","poc":"VeeraBahu","db":"SQL","desc":"This shows PO details at GID level. Market, Vendor, GID & Client level showing vendor cost & CPC."},{"no":16,"name":"Monthly Active Panelist","dashname":"TPS - MAP's Activity Report","audience":"TPS","team":"CME","poc":"Phanendra Vasu","db":"SQL + Excel","desc":"It shows last 30days panelist performance & survey metrics. It has market pivot which shows panelist active, reactive & churn count."},{"no":17,"name":"Vendor Module Dashboard (Sampling Database)","dashname":"Vendor Module Dashboard","audience":"TPS","team":"Panel Quality","poc":"Gururaj Shetty","db":"SQL + Excel","desc":"This dashboard highlights vendor performance across all levels. Top 10 vendor based on survey metrics and market-vendor level failure reasons count"},{"no":18,"name":"MDFL-Panel Proportion Report","dashname":"MDFL-Panel Proportion Report","audience":"MDFL","team":"CME","poc":"Phanendra Vasu","db":"SQL","desc":"Displaying Profiler wise proportion - Total count of Panelist, in 6-12 months & 6M Active %."},{"no":19,"name":"Mobile App Activity Report","dashname":"Mobile App Activity Report","audience":"TPS","team":"CME","poc":"Veera Suriyan","db":"SQL","desc":"It shows based on panelist id level their DOJ, DOL, Login, Device Used Details, SurveyStats count & Trend"},{"no":20,"name":"Panel Engagement","dashname":"Panel Engagement","audience":"TPS","team":"CME","poc":"Phanendra Vasu","db":"SQL","desc":"Displaying Marketwise Panelist count in last 6 Months status like Active, inactive."},{"no":21,"name":"Panel Engagement MDFL","dashname":"Panel Engagement-MDFL","audience":"MDFL","team":"CME","poc":"Phanendra Vasu","db":"SQL","desc":"Displaying Marketwise Panelist count in last 6 Months status like Active, inactive."},{"no":22,"name":"Profiling Que/Ans","dashname":"TPS - CME - Panel Proportion Report","audience":"TPS","team":"CME","poc":"Phanendra Vasu","db":"SQL","desc":"It showing Market wise Profiler panel proportion count like Total, 6 Months, 1Year & Active % based on DOJ & DOLP."},{"no":23,"name":"ProjectwisePIR","dashname":"TPS-Project Wise PIR","audience":"TPS","team":"Sampling Team","poc":"Deepak","db":"SQL","desc":"It represents Project Report details at PID level along with expense status (Points in Review)."},{"no":24,"name":"Reactivation","dashname":"Reactivation & MAU Retention Dashboard","audience":"TPS","team":"CME","poc":"Phanendra Vasu","db":"SQL","desc":"Reactivate Panelist Dashboard - It shows marketwise Panelist Count who reactivated within 30-180 & more than 180. Retention Dashboard - Displaying month-on-month Retention of panelist counts and % based on their lastparticipation."},{"no":25,"name":"Recruitment Efficiency","dashname":"TPS - CME - RecruitmentEfficiency","audience":"TPS","team":"CME","poc":"Phanendra Vasu","db":"SQL","desc":"This Dashboard reflects Recruitment count, clicks, complete and unique Count of Panelist and percentages Market & Month wise"},{"no":26,"name":"Recruitment efficiency MDFL","dashname":"MDFL- CME - Recruitment Efficiency","audience":"MDFL","team":"CME","poc":"Phanendra Vasu","db":"SQL","desc":"This Dashboard reflects Recruitment count, clicks, complete and unique Count of Panelist and percentages Speciality-Subspeciality & Month wise"},{"no":27,"name":"TPS/MDFL - Project Stats","dashname":"TPS & MDFL - Project Stats Report","audience":"TPS & MDFL","team":"CME","poc":"Phanendra Vasu","db":"SQL","desc":"Displaying on daily basis no. of new projects created and projectid level invites, clicks & Complete"},{"no":28,"name":"Unique Active Panelists - DOLP","dashname":"Unique Active Users Report - DOLP","audience":"TPS","team":"CME","poc":"Phanendra Vasu","db":"SQL","desc":"Showing Marketwise unique Active Panelist count with date range and detailed report of panelist id level"},{"no":29,"name":"Unsubscribed Trend","dashname":"Unsubscribed Trend - TPS & MDFL","audience":"TPS & MDFL","team":"CME","poc":"Phanendra Vasu","db":"SQL","desc":"TPS- Displaying unsubscribe count in same month & Unsubscribed DOLP Count. MDFL-Displaying unsubscribe count in same month Specility level & Unsubscribed DOLP Count."},{"no":30,"name":"MIS-MDFL (RFP vs Amount)","dashname":"MIS - MDFL RFP Value($) & Invoiced($) Report","audience":"MDFL","team":"PM's","poc":"Subrahmanya M","db":"SQL + Excel","desc":"This dashboard shows Mis Healthcare RFP VS Amount report by Audience, account, month, client and overall basis"},{"no":31,"name":"Increase Blue Line Dashboard","dashname":"Increase Blue line Dashboard","audience":"TPS","team":"Panel Building Team","poc":"Internal","db":"SQL + Excel","desc":"Displaying Surveystats Count and percentage based on completes. Reflecting no. of days between joining - 1invited & 1click. Also detailed summary based UTM Source."},{"no":32,"name":"Panel Building Dashboard - Demographics","dashname":"TPS - PB - Profiling Dashboard","audience":"TPS","team":"Panel Building Team","poc":"Nilesh","db":"SQL + Excel","desc":"Showing Panelist Profilers Demographics completion rate details."},{"no":33,"name":"Panel Building Dashboard Hourly","dashname":"PB Dashboard Hourly","audience":"TPS","team":"Panel Building Team","poc":"Deepak","db":"SQL","desc":"Displaying Daily TPS Report Count Market-wise, Vendor-wise Panelist Status, Survey Status & Leads Count"},{"no":34,"name":"Panel Building Dashboard New","dashname":"Panel Building Dashboard","audience":"TPS","team":"Panel Building Team","poc":"Saddam","db":"SQL","desc":"This Dashboard gives a complete view of Panel Building. Showing at market, recruitment cost, vendor & Campaign level details (based on date of joining)"},{"no":35,"name":"Panel Building Dashboard Updated New Terminologies","dashname":"TPS - PB - PBDashboard New View","audience":"TPS","team":"Panel Building Team","poc":"Saddam","db":"SQL + Excel","desc":"This Dashboard gives a complete view of Panel Building. Showing at market, recruitment cost, vendor & Campaign level details (based on created date aug-24)"},{"no":36,"name":"User Journey Dashboard","dashname":"User Journey Dashboard","audience":"TPS","team":"Panel Building Team","poc":"Internal","db":"SQL + Excel","desc":"Displaying User Journey based on month and market wise like - total leads, intake screened, survey (Invites, clicks, complete) counts."},{"no":37,"name":"Client - Dynata Dashboard","dashname":"Dynata Performance","audience":"TPS","team":"Panel Quality","poc":"Gururaj Shetty","db":"SQL","desc":"This Dashboard shows Client - Dynata Performance KPI metrics monthly, weekly & daily report"},{"no":38,"name":"Client - IPSOS Dashboard","dashname":"Ipsos Performance","audience":"TPS","team":"Panel Quality","poc":"Gururaj Shetty","db":"SQL","desc":"This Dashboard shows Client - IPSOS Performance KPI metrics monthly, weekly & daily report"},{"no":39,"name":"Vendor Dashboards","dashname":"Vendor Performance Dashboard","audience":"TPS","team":"Panel Quality","poc":"Gururaj Shetty","db":"SQL","desc":"This gives overall vendor report includes - KPI Monthly Report, Vendor & Market Threshold limit and top 15 vendor-market completes report"},{"no":40,"name":"MDFL","dashname":"MDFL Panelist","audience":"MDFL","team":"Panel Quality","poc":"Arup","db":"SQL","desc":"This Dashboard showing Month and Market wise segment & panelist count which focusing on approval & rejection."},{"no":41,"name":"MDFL RD Score","dashname":"MDFL RDScore","audience":"MDFL","team":"Panel Quality","poc":"Gururaj Shetty","db":"SQL","desc":"This dashboard focusing on duplicate entries, RD Score, dupe score, and reasons for failure at market & vendor level."},{"no":43,"name":"Points Liability dashboard","dashname":"Points Liability Dashboard - TPS & MDFL","audience":"TPS & MDFL","team":"Finance Team","poc":"Satish Natarajan","db":"SQL + Excel","desc":"This Dashboard shows Market level total panelist, point balance and actual liability. Also at panelist id level its reflecting. Based on thresholds points are divided."},{"no":44,"name":"Profiling Dashboard","dashname":"Profiling Progress Dashboard","audience":"TPS","team":"Panel Quality","poc":"Phanendra Vasu","db":"SQL + Excel","desc":"Provide the Marketwise distribution of panelist counts based on profiler-completion percentage buckets, and generate corresponding distributions for DOJ and DOLP."},{"no":45,"name":"Project Life Cycle Dashboard","dashname":"TPS - PQ - Project Life Cycle Dashboard","audience":"TPS","team":"Panel Quality","poc":"Gururaj Shetty","db":"SQL","desc":"Displaying Project details in terms of creation and invoiced. Focused on showing no. of days between the process."},{"no":46,"name":"RD Score","dashname":"RD Score","audience":"TPS","team":"Panel Quality","poc":"Gururaj Shetty","db":"SQL","desc":"This dashboard focusing on duplicate entries, RD Score, dupe score, and reasons for failure at market & vendor level."},{"no":47,"name":"Recruitment Funnel","dashname":"User Journey","audience":"TPS","team":"Panel Building Team","poc":"Phanendra Vasu","db":"SQL","desc":"This chart displays the recruitment funnel, showing the unique panelist count along with their status-wise counts and survey completion percentages"},{"no":48,"name":"Sample Cost Share","dashname":"Sample Cost Share Dashboard","audience":"TPS","team":"Panel Quality","poc":"Internal","db":"SQL + Excel","desc":"Displaying GID level Avg CPI, Total (completes, Revenue, Sample Cost) & Sample cost share."},{"no":49,"name":"Sampling vendor Performance Metrics","dashname":"Vendor Performance Metrics","audience":"TPS","team":"Panel Quality","poc":"VeeraBahu","db":"SQL + Excel","desc":"This dashboard shows vendor performance, including survey status-wise counts and percentages at the market and client levels, along with other key details"},{"no":50,"name":"Technical suspect","dashname":"TPS - PQ - Technical Suspect","audience":"TPS","team":"Panel Quality","poc":"Arup","db":"SQL","desc":"Displaying Panelist Status wise count and percentages (Market, Month & Vendor level)."},{"no":51,"name":"Technical suspect-2","dashname":"Technical Suspect - 2","audience":"TPS","team":"Panel Quality","poc":"Arup","db":"SQL","desc":"Displaying Panelist Status wise count and percentages (Market, Month & Vendor level)."},{"no":52,"name":"API Dashboard","dashname":"TPS - Sampling - API Projects Dashboard","audience":"TPS","team":"Sampling Team","poc":"Deepak","db":"SQL","desc":"Its showing Vendor-sample Id level project details and reflecting surveystatus wise unique count"},{"no":53,"name":"Monthly & Weekly Survey Stats (Sampling DB)","dashname":"TPS - Sampling - Sampling Dashboard New","audience":"TPS","team":"Sampling Team","poc":"Deepak","db":"SQL + Excel","desc":"Displays Monthly & Weekly survey metrics & Completes Trend for Vendor group at GID, PID, PM and Market level."},{"no":54,"name":"TPS - Device Information","dashname":"TPS - Device Information","audience":"TPS","team":"Sampling Team","poc":"Abhilash","db":"SQL","desc":"Displaying PID-GID level - Vendor wise device information (Desktop/Mobile) for completes. Adhoc Vendor-wise complete percentages."},{"no":55,"name":"PO_Vendor Completes - MDFL","dashname":"Partner MIS Dashboard - MDFL","audience":"MDFL","team":"Vendor Management Team","poc":"VeeraBahu","db":"SQL","desc":"This dashboard has tabular data for vendor PO. It provides a sample, PID and GID-level view of Actual Completes, PO Completes, and PO Status & Expense Status."},{"no":56,"name":"QA TEST Dashboard","dashname":"QA TEST Dashboard","audience":"TPS","team":"Vendor Management Team","poc":"VeeraBahu","db":"SQL","desc":"Displays ProjectID-level test client QA-wise vendor survey-stats counts."},{"no":57,"name":"Redmine Dashboard - SP & QA","dashname":"Redmine Dashboard - SP & QA","audience":"-","team":"Others","poc":"Prathmesh Khot","db":"SQL","desc":"This dashboard tracks the SP & QA team's working hours across all projects."},{"no":58,"name":"Planning & Budgeting Dashboard","dashname":"TPS - Planning and Budgeting Dashboard","audience":"TPS","team":"CME","poc":"Phanendra Vasu","db":"SQL + Excel","desc":"Displaying a broader, month-by-month aggregated view of key metrics such as invites, clicks, and completes. It also tracks engagement accruals and expenses across months"},{"no":59,"name":"Marketing Dashboard","dashname":"Marketing Dashboard - MDFL","audience":"MDFL","team":"Panel Building Team","poc":"Saddam","db":"SQL + Excel","desc":"This dashboard shows monthly marketing and survey metrics by market and specialty, including the MDFL recruitment funnel."},{"no":60,"name":"Vendor quality scoring system","dashname":"Vendor Quality Score","audience":"TPS","team":"Panel Quality","poc":"Gururaj Shetty","db":"SQL","desc":"The view reflects vendor-wise analysis using parameter weightage, assessed risk levels, cumulative three-month rolling data, and penalized values"},{"no":61,"name":"Pending PO-Vendor Details","dashname":"Pending - PO Details","audience":"TPS","team":"Panel Quality","poc":"Gururaj Shetty","db":"SQL","desc":"Shows vendor-wise pending POs with creation date, pending days, project details, project manager, completion status, and total projects."},{"no":62,"name":"Payment Status(TPS & MDFL)","dashname":"Payment Status - TPS & MDFL","audience":"TPS & MDFL","team":"Vendor Management Team","poc":"VeeraBahu","db":"SQL","desc":"This dashboard provides a comprehensive view of vendor payment status and purchase order management, tracking invoice details, payment progress, and vendor-related information."},{"no":63,"name":"Partner Usage Dashboard","dashname":"Partner Usage Dashboard","audience":"TPS","team":"Vendor Management Team","poc":"VeeraBahu","db":"SQL","desc":"This dashboard provides vendor PO details, survey statistics, and cost data, while also tracking partner extract completions."},{"no":64,"name":"Partner Search Dashboard","dashname":"Partner Search Dashboard","audience":"TPS","team":"Vendor Management Team","poc":"VeeraBahu","db":"SQL","desc":"This dashboard enables partner search at both vendor and market levels, displaying project counts, completion rates, payment terms, and survey statistics by market with corresponding percentages."},{"no":65,"name":"Project Schedule Tracker","dashname":"Project Schedule Tracker","audience":"PM","team":"PM's","poc":"Dilip Kumar","db":"Excel","desc":"Dashboard provides a detailed, team-wise view of work progress across projects at both the task and project levels"},{"no":66,"name":"Billed & Unbilled","dashname":"TPS - Sampling - Billed & Unbilled Dashboard","audience":"TPS","team":"Sampling Team","poc":"Deepak","db":"SQL + Excel","desc":"Displays total completes (internal and external), top 5 countries, clients, project managers, and GIDs. Provides billed and unbilled completes, with breakdowns by country, target audience, and GID-level billing status."},{"no":67,"name":"Detailed Analysis Dashboard","dashname":"Project Life Cycle Analysis","audience":"TPS","team":"Panel Quality","poc":"Gururaj Shetty","db":"SQL","desc":"This report provides a consolidated view of key performance metrics across GID, Client, PM, Market, and Vendor levels, helping stakeholders monitor performance, analyze trends, and support data-driven decision-making."},{"no":68,"name":"PM MIS","dashname":"PMIS Dashboard","audience":"TPS","team":"PM's","poc":"SivaKumar","db":"SQL","desc":"It provides transaction-level insights including client, project, commission values, actuals, sample sizes, vendor cost, and total MRC enabling performance tracking and financial analysis."}];

let maxNo = Math.max(...DATA.map(d=>d.no));
let filtered = [...DATA];
let sortKey = 'no', sortDir = 1;
let editIdx = null;

/* ---- BADGES ---- */
function audBadge(a){
  const map={'TPS':'b-tps','MDFL':'b-mdfl','TPS & MDFL':'b-both','PM':'b-pm'};
  return `<span class="badge ${map[a]||'b-other'}">${a||'—'}</span>`;
}
function dbBadge(d){
  if(d==='SQL')return`<span class="badge b-sql">SQL</span>`;
  if(d==='Excel')return`<span class="badge b-excel">Excel</span>`;
  return`<span class="badge b-sqlexcel">SQL+Excel</span>`;
}

/* ---- TABLE RENDER ---- */
function renderTable(){
  const tbody=document.getElementById('tableBody');
  const empty=document.getElementById('emptyState');
  document.getElementById('countDisplay').textContent=filtered.length;
  document.getElementById('totalCount').textContent=DATA.length;
  if(!filtered.length){tbody.innerHTML='';empty.style.display='block';return}
  empty.style.display='none';
  tbody.innerHTML=filtered.map((r,fi)=>{
    const realIdx=DATA.indexOf(r);
    const tc=TEAM_COLORS[r.team]||'#8891a8';
    const pc=pocColor(r.poc);
    const descId='desc-'+realIdx;
    const descSafe=r.desc.replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
    return `<tr>
      <td class="num">${r.no}</td>
      <td><div class="name-primary">${r.name}</div><div class="name-sub">${r.dashname}</div></td>
      <td>${audBadge(r.audience)}</td>
      <td><span style="font-size:12px;color:${tc}">${r.team}</span></td>
      <td><div class="poc-cell"><div class="poc-avatar" style="background:${pc}22;color:${pc}">${initials(r.poc)}</div><span class="poc-name">${r.poc}</span></div></td>
      <td>${dbBadge(r.db)}</td>
      <td>
        <div class="desc-cell">
          <div class="desc-short" id="${descId}">${descSafe}</div>
          <button class="desc-toggle" onclick="toggleDesc('${descId}',this)">Show more</button>
        </div>
      </td>
      <td>
        <div class="action-btns">
          <button class="btn-icon" onclick="openEditModal(${realIdx})" title="Edit">✎</button>
        </div>
      </td>
    </tr>`;
  }).join('');
}

function toggleDesc(id,btn){
  const el=document.getElementById(id);
  const expanded=el.classList.contains('expanded');
  el.classList.toggle('expanded',!expanded);
  el.parentElement.classList.toggle('expanded',!expanded);
  btn.textContent=expanded?'Show more':'Show less';
}

/* ---- FILTERS ---- */
function applyFilters(){
  const q=document.getElementById('searchInput').value.toLowerCase();
  const aud=document.getElementById('audFilter').value;
  const team=document.getElementById('teamFilter').value;
  const db=document.getElementById('dbFilter').value;
  filtered=DATA.filter(r=>{
    const m=!q||(r.name+r.dashname+r.team+r.poc+r.desc).toLowerCase().includes(q);
    return m&&(!aud||r.audience===aud)&&(!team||r.team===team)&&(!db||r.db===db);
  });
  filtered.sort((a,b)=>{
    const va=sortKey==='no'?a.no:a[sortKey]||'';
    const vb=sortKey==='no'?b.no:b[sortKey]||'';
    return(va>vb?1:va<vb?-1:0)*sortDir;
  });
  renderTable();
}

function sortTable(k){
  if(sortKey===k)sortDir*=-1;else{sortKey=k;sortDir=1}
  document.querySelectorAll('th').forEach(t=>t.classList.remove('sorted'));
  const map={no:0,name:1,audience:2,team:3,poc:4,db:5};
  if(map[k]!==undefined)document.querySelectorAll('th')[map[k]].classList.add('sorted');
  applyFilters();
}

/* ---- SIDEBAR FILTERS ---- */
function filterSidebar(type,val){
  if(type==='audience'){
    document.getElementById('audFilter').value=val==='All'?'':val;
    document.getElementById('teamFilter').value='';
    document.querySelectorAll('[id^="nav-t-"]').forEach(e=>e.classList.remove('active'));
  } else {
    document.getElementById('teamFilter').value=val;
    document.getElementById('audFilter').value='';
    document.querySelectorAll('[id^="nav-"]').forEach(e=>e.classList.remove('active'));
  }
  document.querySelectorAll('.nav-item').forEach(e=>e.classList.remove('active'));
  const id=type==='audience'?'nav-'+val:'nav-t-'+val;
  const el=document.getElementById(id);
  if(el)el.classList.add('active');
  applyFilters();
  setView('table');
}

/* ---- VIEW ---- */
function setView(v){
  document.getElementById('sec-overview').style.display=v==='overview'?'block':'none';
  document.getElementById('sec-table').style.display=v==='table'?'block':'none';
  document.getElementById('nav-overview').classList.toggle('active',v==='overview');
  document.getElementById('nav-table').classList.toggle('active',v==='table');
}

/* ---- MODAL ---- */
function openAddModal(){
  editIdx=null;
  document.getElementById('modalTitle').textContent='Add new dashboard';
  document.getElementById('modalSub').textContent='Fill in the details below to add a new entry';
  document.getElementById('btnDelete').style.display='none';
  ['f-name','f-dashname','f-poc','f-desc'].forEach(id=>document.getElementById(id).value='');
  ['f-audience','f-team','f-db'].forEach(id=>document.getElementById(id).value='');
  document.getElementById('modalOverlay').classList.add('open');
}

function openEditModal(idx){
  editIdx=idx;
  const r=DATA[idx];
  document.getElementById('modalTitle').textContent='Edit dashboard';
  document.getElementById('modalSub').textContent='Update the details for this dashboard entry';
  document.getElementById('btnDelete').style.display='block';
  document.getElementById('f-name').value=r.name;
  document.getElementById('f-dashname').value=r.dashname;
  document.getElementById('f-audience').value=r.audience;
  document.getElementById('f-team').value=r.team;
  document.getElementById('f-poc').value=r.poc;
  document.getElementById('f-db').value=r.db;
  document.getElementById('f-desc').value=r.desc;
  document.getElementById('modalOverlay').classList.add('open');
}

function closeModal(){document.getElementById('modalOverlay').classList.remove('open')}
function closeModalOutside(e){if(e.target===document.getElementById('modalOverlay'))closeModal()}

function saveEntry(){
  const name=document.getElementById('f-name').value.trim();
  if(!name){showToast('Report name is required','error');return}
  const entry={
    no: editIdx===null ? ++maxNo : DATA[editIdx].no,
    name,
    dashname: document.getElementById('f-dashname').value.trim(),
    audience: document.getElementById('f-audience').value,
    team: document.getElementById('f-team').value,
    poc: document.getElementById('f-poc').value.trim(),
    db: document.getElementById('f-db').value,
    desc: document.getElementById('f-desc').value.trim()
  };
  if(editIdx===null){
    DATA.push(entry);
    showToast('Dashboard added successfully','success');
  } else {
    DATA[editIdx]=entry;
    showToast('Dashboard updated','success');
  }
  closeModal();
  applyFilters();
  updateKPIs();
}

function deleteEntry(){
  if(editIdx===null)return;
  if(!confirm('Delete "'+DATA[editIdx].name+'"? This cannot be undone.'))return;
  DATA.splice(editIdx,1);
  closeModal();
  applyFilters();
  updateKPIs();
  showToast('Dashboard deleted','error');
}

function updateKPIs(){
  document.getElementById('kpi-total').textContent=DATA.length;
  document.getElementById('kpi-tps').textContent=DATA.filter(d=>d.audience==='TPS').length;
  document.getElementById('kpi-mdfl').textContent=DATA.filter(d=>d.audience==='MDFL').length;
  document.getElementById('kpi-both').textContent=DATA.filter(d=>d.audience==='TPS & MDFL').length;
  document.getElementById('kpi-sql').textContent=DATA.filter(d=>d.db==='SQL').length;
  document.getElementById('sf-total').textContent=DATA.length;
  document.getElementById('nc-all').textContent=DATA.length;
  document.getElementById('nc-tps').textContent=DATA.filter(d=>d.audience==='TPS').length;
  document.getElementById('nc-mdfl').textContent=DATA.filter(d=>d.audience==='MDFL').length;
  document.getElementById('nc-both').textContent=DATA.filter(d=>d.audience==='TPS & MDFL').length;
  document.getElementById('nc-pm').textContent=DATA.filter(d=>d.audience==='PM').length;
}

/* ---- TOAST ---- */
function showToast(msg,type='success'){
  const t=document.getElementById('toast');
  t.textContent=msg;t.className='toast '+type+' show';
  setTimeout(()=>t.className='toast',2400);
}

/* ---- CHARTS ---- */
window.addEventListener('load',()=>{
  const teams=['Panel Quality','CME','Sampling Team','Panel Building Team','Vendor Management Team',"PM's",'Others','Finance Team'];
  const tcounts=[19,15,11,9,6,4,2,1];
  new Chart(document.getElementById('teamChart'),{
    type:'bar',
    data:{labels:teams,datasets:[{data:tcounts,backgroundColor:teams.map(t=>(TEAM_COLORS[t]||'#8891a8')+'33'),borderColor:teams.map(t=>TEAM_COLORS[t]||'#8891a8'),borderWidth:1.5,borderRadius:4}]},
    options:{indexAxis:'y',responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{grid:{color:'rgba(255,255,255,.05)'},ticks:{color:'#8891a8',font:{size:11}}},y:{grid:{display:false},ticks:{color:'#e8eaf0',font:{size:11}}}}}
  });
  new Chart(document.getElementById('dbChart'),{
    type:'doughnut',
    data:{labels:['SQL only','SQL + Excel','Excel only'],datasets:[{data:[49,16,2],backgroundColor:['#5b6ef5','#f5a623','#38d9a9'],borderColor:'#1a1d27',borderWidth:3}]},
    options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},cutout:'68%'}
  });
  new Chart(document.getElementById('audChart'),{
    type:'bar',
    data:{labels:['TPS','MDFL','TPS & MDFL','PM','—'],datasets:[{data:[48,12,4,1,2],backgroundColor:['#8fa3ff33','#38d9a933','#f5a62333','#ab68ff33','#8891a833'],borderColor:['#8fa3ff','#38d9a9','#f5a623','#ab68ff','#8891a8'],borderWidth:1.5,borderRadius:5}]},
    options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{grid:{display:false},ticks:{color:'#e8eaf0',font:{size:12}}},y:{grid:{color:'rgba(255,255,255,.05)'},ticks:{color:'#8891a8',font:{size:11}}}}}
  });
  const topPocs=['Phanendra Vasu','Gururaj Shetty','VeeraBahu','Deepak','Internal','Saddam','Arup'];
  new Chart(document.getElementById('pocChart'),{
    type:'bar',
    data:{labels:topPocs,datasets:[{data:[18,12,8,6,4,4,3],backgroundColor:topPocs.map(p=>pocColor(p)+'33'),borderColor:topPocs.map(p=>pocColor(p)),borderWidth:1.5,borderRadius:4}]},
    options:{indexAxis:'y',responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{grid:{color:'rgba(255,255,255,.05)'},ticks:{color:'#8891a8',font:{size:11}}},y:{grid:{display:false},ticks:{color:'#e8eaf0',font:{size:11}}}}}
  });
  renderTable();
});
