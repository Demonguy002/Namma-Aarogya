// Namma Aarogya — local-first community patient record prototype.
const $ = (id) => document.getElementById(id);
const states = ["Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa","Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal","Andaman and Nicobar Islands","Chandigarh","Dadra and Nagar Haveli and Daman and Diu","Delhi","Jammu and Kashmir","Ladakh","Lakshadweep","Puducherry"];
const statePlaces = {"Andhra Pradesh": "Tirumala Venkateswara Temple Andhra Pradesh", "Arunachal Pradesh": "Tawang Monastery Arunachal Pradesh", "Assam": "Kamakhya Temple Guwahati Assam", "Bihar": "Mahabodhi Temple Bodh Gaya Bihar", "Chhattisgarh": "Chitrakote Falls Chhattisgarh", "Goa": "Basilica of Bom Jesus Goa", "Gujarat": "Statue of Unity Gujarat", "Haryana": "Brahma Sarovar Kurukshetra Haryana", "Himachal Pradesh": "Hadimba Temple Manali Himachal Pradesh", "Jharkhand": "Hundru Falls Jharkhand", "Karnataka": "Mysore Palace Karnataka", "Kerala": "Alleppey backwaters Kerala", "Madhya Pradesh": "Khajuraho temples Madhya Pradesh", "Maharashtra": "Gateway of India Mumbai Maharashtra", "Manipur": "Loktak Lake Manipur", "Meghalaya": "Living root bridge Meghalaya", "Mizoram": "Aizawl Mizoram landscape", "Nagaland": "Kohima Dzukou Valley Nagaland", "Odisha": "Konark Sun Temple Odisha", "Punjab": "Golden Temple Amritsar Punjab", "Rajasthan": "Hawa Mahal Jaipur Rajasthan", "Sikkim": "Tsomgo Lake Sikkim", "Tamil Nadu": "Meenakshi Amman Temple Madurai Tamil Nadu", "Telangana": "Charminar Hyderabad Telangana", "Tripura": "Ujjayanta Palace Agartala Tripura", "Uttar Pradesh": "Shri Ram Janmabhoomi Mandir Ayodhya Uttar Pradesh", "Uttarakhand": "Kedarnath Temple Uttarakhand", "West Bengal": "Victoria Memorial Kolkata West Bengal", "Andaman and Nicobar Islands": "Cellular Jail Port Blair Andaman", "Chandigarh": "Capitol Complex Chandigarh", "Dadra and Nagar Haveli and Daman and Diu": "Diu Fort Daman and Diu", "Delhi": "India Gate New Delhi", "Jammu and Kashmir": "Dal Lake Srinagar Kashmir", "Ladakh": "Pangong Lake Ladakh", "Lakshadweep": "Agatti Island Lakshadweep", "Puducherry": "White Town Promenade Puducherry"};
const karnatakaDistricts = ["Bagalkot","Ballari","Belagavi","Bengaluru Rural","Bengaluru Urban","Bidar","Chamarajanagar","Chikkaballapur","Chikkamagaluru","Chitradurga","Dakshina Kannada","Davanagere","Dharwad","Gadag","Hassan","Haveri","Kalaburagi","Kodagu","Kolar","Koppal","Mandya","Mysuru","Raichur","Ramanagara","Shivamogga","Tumakuru","Udupi","Uttara Kannada","Vijayanagara","Vijayapura","Yadgir"];
// District directory is loaded from Open Admin Data (CC BY 4.0) and cached locally.
let indiaDistrictsByState = {};
async function loadIndiaDistrictDirectory(){
  try{
    const cached=JSON.parse(localStorage.getItem("nammaAarogyaDistrictDirectory")||"null");
    if(cached && cached.savedAt && Date.now()-cached.savedAt<30*24*60*60*1000) indiaDistrictsByState=cached.data||{};
    const response=await fetch("https://api.openadmindata.org/api/v1/countries/in.json");
    if(!response.ok) throw new Error("District directory unavailable");
    const payload=await response.json();
    const allStates=payload.data?.state||[]; const allDistricts=payload.data?.district||[];
    const result={};
    for(const st of allStates){
      const name=st.name_en||st.name?.en||st.name;
      if(!name) continue;
      result[name]=allDistricts.filter(d=>d.parent_id===st.id || d.parent_name_en===name).map(d=>d.name_en||d.name?.en||d.name).filter(Boolean).sort((a,b)=>a.localeCompare(b));
    }
    // Preserve the established 31-district Karnataka list and local spelling used by this project.
    result.Karnataka=karnatakaDistricts;
    indiaDistrictsByState=result;
    localStorage.setItem("nammaAarogyaDistrictDirectory",JSON.stringify({savedAt:Date.now(),data:result}));
  }catch(error){
    if(!Object.keys(indiaDistrictsByState).length) indiaDistrictsByState={Karnataka:karnatakaDistricts};
    console.warn("Using cached/fallback district directory:",error);
  }
}

// Starter locality directory around Shivamogga. Confirm exact spelling/boundaries before real deployment.
const shimogaLocalities = ["Durgigudi","Gandhi Bazaar","Gopi Circle","Jayanagar","Vinoba Nagar","Saraswathipuram","Savalanga Road","Kuvempu Road","B.H. Road","Mission Compound","Tilak Nagar","Kote Road","Gopala Gowda Extension","Vidya Nagar","Sharavathi Nagar","Sominakoppa","Navule","Kallur","Gajanoor","Holehonnur","Ayanur","Harnahalli","Kumsi","Sagara Road","Shankar Mutt Road","Ravindra Nagar","Ashoka Nagar","Shanthinagar","Basavanagudi","R.M.L. Nagar","Siddeshwara Nagar","N.T. Road","J.P. Nagar","Sharavathi Circle","M.K.K. Road","L.R. Nagar","Mandli","Gopala","Suleಬೈಲು","Bommanakatte","Bh Road Extension","Gopala Gowda Layout","Thirthahalli Road","U.R. Extension","Kenchinoppa","Kote Gangur","Malligenahalli","Anupinakatte","Guddekal","Kudligere","S.P.M. Road","Nehru Road","Tank Mohalla","Laxmi Talkies Road","Shivamogga Town"];
const districtCoords = {"Shivamogga":[13.9299,75.5681],"Bengaluru Urban":[12.9716,77.5946],"Mysuru":[12.2958,76.6394],"Mangaluru":[12.9141,74.8560]};
const localCoords = [[13.932,75.568],[13.929,75.574],[13.934,75.566],[13.923,75.570],[13.917,75.575],[13.925,75.562],[13.936,75.559],[13.930,75.558],[13.927,75.575],[13.924,75.565]];
let selected={state:"",district:"",locality:""}, map, markerLayer, patients=loadPatients(), currentDetail=null;
function loadPatients(){try{return JSON.parse(localStorage.getItem("nammaAarogyaPatients")||"[]")}catch(e){return []}}
function savePatients(){try{localStorage.setItem("nammaAarogyaPatients",JSON.stringify(patients))}catch(e){alert("Browser storage is full. Try using a smaller profile image or remove old records.");}}
function esc(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function initMap(){map=L.map("map",{scrollWheelZoom:false}).setView([22.8,79.2],4.6);L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:18,attribution:"© OpenStreetMap"}).addTo(map);markerLayer=L.layerGroup().addTo(map);setTimeout(()=>map.invalidateSize(),250)}
const statePalette = ["#247c91","#b76a3c","#567caa","#8b5d9e","#327d69","#ad7b2d","#476c9d","#9b5261","#4d8c83","#6b70a9"];
const stateImageCache = new Map();
function stateSlug(name){return name.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"")}
function populateStates(){
  const grid=$("stateGrid");
  states.forEach((s,i)=>{
    const card=document.createElement("button");
    card.type="button"; card.className="state-card"; card.dataset.state=s;
    card.style.setProperty("--state-color",statePalette[i%statePalette.length]); card.style.setProperty("--card-index",i);
    card.innerHTML=`<span class="state-card-photo"></span><span class="state-card-shade"></span><span class="state-card-place">${esc(statePlaces[s]||s)}</span><span class="state-card-name">${esc(s)}</span><span class="state-card-arrow">↗</span><span class="state-card-loading"><i></i></span>`;
    card.addEventListener("click",()=>selectState(s));
    grid.appendChild(card);
  });
  loadStatePhotos();
}
async function findCommonsPhoto(query){
  // Use a known, verified Wikimedia Commons photograph for Puducherry.
  // Exact-title lookup avoids the generic image search occasionally returning no result.
  if(query.toLowerCase().includes("puducherry")){
    const exact=new URLSearchParams({action:"query",titles:"File:Pondicherry, Promenade Beach, Rock Beach, India.jpg",prop:"imageinfo",iiprop:"url|extmetadata",iiurlwidth:"720",iiextmetadatafilter:"Artist|LicenseShortName",format:"json",origin:"*"});
    const exactResponse=await fetch("https://commons.wikimedia.org/w/api.php?"+exact.toString());
    if(exactResponse.ok){
      const exactData=await exactResponse.json();
      const exactPage=Object.values(exactData.query?.pages||{})[0];
      const info=exactPage?.imageinfo?.[0];
      if(info?.thumburl){
        const meta=info.extmetadata||{};
        return {url:info.thumburl,title:exactPage.title.replace(/^File:/,"").replace(/_/g," "),page:info.descriptionurl,credit:(meta.Artist?.value||"Vyacheslav Argenberg").replace(/<[^>]*>/g,""),license:meta.LicenseShortName?.value||"CC BY 4.0"};
      }
    }
  }
  const params=new URLSearchParams({action:"query",generator:"search",gsrsearch:query+" filetype:bitmap",gsrnamespace:"6",gsrlimit:"8",prop:"imageinfo",iiprop:"url|extmetadata",iiurlwidth:"720",iiextmetadatafilter:"Artist|LicenseShortName",format:"json",origin:"*"});
  const response=await fetch("https://commons.wikimedia.org/w/api.php?"+params.toString());
  if(!response.ok) throw new Error("Image search unavailable");
  const data=await response.json();
  const pages=Object.values(data.query?.pages||{});
  const chosen=pages.find(p=>p.imageinfo?.[0]?.thumburl && !/logo|icon|map|flag/i.test(p.title))||pages.find(p=>p.imageinfo?.[0]?.thumburl);
  if(!chosen) return null;
  const info=chosen.imageinfo[0], meta=info.extmetadata||{};
  return {url:info.thumburl,title:chosen.title.replace(/^File:/,"").replace(/_/g," "),page:info.descriptionurl,credit:(meta.Artist?.value||"Wikimedia Commons").replace(/<[^>]*>/g,""),license:meta.LicenseShortName?.value||"Commons"};
}
async function loadStatePhotos(){
  const queue=[...states];
  const workers=Array.from({length:4},async()=>{
    while(queue.length){
      const state=queue.shift(), card=document.querySelector(`.state-card[data-state="${CSS.escape(state)}"]`);
      if(!card) continue;
      try{
        // Use the exact Ram Mandir photograph supplied by the user for Uttar Pradesh.
        // Kept locally in /public so it loads reliably without an external image request.
        const photo = state === "Uttar Pradesh"
          ? {url:"/ram-mandir-ayodhya.webp",title:"User-supplied Ram Mandir, Ayodhya photograph",page:"",credit:"Image supplied by the website owner",license:"User-provided image"}
          : await findCommonsPhoto(statePlaces[state]||state);
        if(photo){
          stateImageCache.set(state,photo);
          card.style.setProperty("--state-image",`url("${photo.url}")`);
          card.classList.add("has-photo");
          card.querySelector(".state-card-loading")?.remove();
          card.title=`${photo.title} · ${photo.credit} · ${photo.license}`;
        }else card.classList.add("photo-fallback");
      }catch(e){card.classList.add("photo-fallback");card.querySelector(".state-card-loading")?.remove()}
    }
  });
  await Promise.all(workers);
  $("stateImageCredit").textContent="Place photographs: Wikimedia Commons, except the Uttar Pradesh Ram Mandir image supplied by the website owner. Internet connection is required for online place photos.";
}
function populateStateDropdown(){
  const select=$("stateSelect");
  states.forEach(state=>{const option=document.createElement("option");option.value=state;option.textContent=state;select.appendChild(option)});
}
function selectState(state){
  selected={state,district:"",locality:""};
  $("stateSelect").value=state||"";
  document.querySelectorAll(".state-card").forEach(card=>card.classList.toggle("active",card.dataset.state===state));
  resetSelect($("districtSelect"),"Select district");resetSelect($("localitySelect"),"Select locality");
  $("districtSelect").disabled=!state;$("localitySelect").disabled=true;$("useLocationBtn").disabled=true;
  $("localityCustomLabel").hidden=true;$("localityCustomInput").value="";
  const districts=indiaDistrictsByState[state]|| (state==="Karnataka"?karnatakaDistricts:[]);
  districts.forEach(d=>{let o=document.createElement("option");o.value=d;o.textContent=d;$("districtSelect").appendChild(o)});
  if(!districts.length){let o=document.createElement("option");o.value="";o.textContent="District list unavailable — reconnect and retry";$("districtSelect").appendChild(o)}
  map.setView(stateCenter(state),state==="Karnataka"?6.3:5);markerLayer.clearLayers();
  $("mapSubtitle").textContent=state+" · Select a district to continue";
  $("locationSummary").innerHTML=`<span class="summary-pin">⌖</span><div><b>${esc(state||"India")}</b><small>Choose a district, then enter or select a locality.</small></div>`;
  updateCrumb();renderPatients();
  $("districtSelect").scrollIntoView({behavior:"smooth",block:"center"});
}
$("stateSelect").addEventListener("change",e=>selectState(e.target.value));
function updateCrumb(){let parts=["India"];if(selected.state)parts.push(selected.state);if(selected.district)parts.push(selected.district);if(selected.locality)parts.push(selected.locality);$("breadcrumb").innerHTML=parts.map(esc).join(' <span>›</span> ')}
function resetSelect(el,placeholder){el.innerHTML=`<option value="">${placeholder}</option>`}
function stateCenter(s){if(s==="Karnataka")return [15.1,76.1];return [22.8,79.2]}
$("districtSelect").addEventListener("change",e=>{
  selected.district=e.target.value;selected.locality="";resetSelect($("localitySelect"),"Select locality");$("localityCustomInput").value="";
  const isShivamogga=selected.state==="Karnataka"&&selected.district==="Shivamogga";
  $("localitySelect").disabled=!selected.district;$("localityCustomLabel").hidden=!selected.district||isShivamogga;
  $("localitySelectLabel").hidden=!!selected.district&&!isShivamogga;$("useLocationBtn").disabled=true;
  if(isShivamogga){shimogaLocalities.forEach(l=>{let o=document.createElement("option");o.value=l;o.textContent=l;$("localitySelect").appendChild(o)})}
  const c=districtCoords[selected.district]||stateCenter(selected.state);map.setView(c,isShivamogga?12:8);markerLayer.clearLayers();
  $("mapSubtitle").textContent=selected.district+" district · "+selected.state;
  $("locationSummary").innerHTML=`<span class="summary-pin">⌖</span><div><b>${esc(selected.district)}</b><small>${isShivamogga?"Select one of the listed Shivamogga localities.":"Enter the village, town, ward or locality name below."}</small></div>`;
  updateCrumb();renderPatients();
});
function chooseLocality(locality){
  selected.locality=locality.trim();$("useLocationBtn").disabled=!selected.locality;
  const idx=shimogaLocalities.indexOf(selected.locality);const c=idx>=0?localCoords[idx%localCoords.length]:stateCenter(selected.state);
  map.setView(c,idx>=0?14:9);markerLayer.clearLayers();L.marker(c).addTo(markerLayer).bindPopup(`<b>${esc(selected.locality)}</b><br>${esc(selected.district)}, ${esc(selected.state)}`).openPopup();
  $("mapSubtitle").textContent=selected.locality+" · "+selected.district;
  $("locationSummary").innerHTML=`<span class="summary-pin">⌖</span><div><b>${esc(selected.locality)}</b><small>${esc(selected.district)}, ${esc(selected.state)} · Ready for patient records</small></div>`;
  updateCrumb();renderPatients();
}
$("localitySelect").addEventListener("change",e=>chooseLocality(e.target.value));
$("localityCustomInput").addEventListener("change",e=>{if(selected.district)chooseLocality(e.target.value)});
$("useLocationBtn").addEventListener("click",()=>{$("patients").scrollIntoView({behavior:"smooth"});renderPatients()});
function areaPatients(){return selected.locality?patients.filter(p=>p.state===selected.state&&p.district===selected.district&&p.locality===selected.locality):[]}
function renderPatients(){let list=areaPatients();$("areaPatientCount").textContent=list.length;$("allCount").textContent=patients.length;$("totalPatients").textContent=patients.length;$("totalAreas").textContent=new Set(patients.map(p=>p.state+"|"+p.district+"|"+p.locality)).size;$("wellCount").textContent=patients.filter(p=>p.status==="well").length;$("followCount").textContent=patients.filter(p=>p.status!=="well").length;$("recordsAreaTitle").textContent=selected.locality||"Select a locality first";$("recordsAreaSub").textContent=selected.locality?`${selected.district}, ${selected.state} · ${list.length} patient record(s)`:"Your patient list will appear here.";$("addPatientBtn").disabled=!selected.locality;let q=$("searchInput").value.toLowerCase();list=list.filter(p=>p.name.toLowerCase().includes(q)||p.id.toLowerCase().includes(q));if(!selected.locality){$("patientList").innerHTML='<div class="empty-state"><div class="empty-icon">⌖</div><b>Choose a locality to begin</b><p>Explore the map and select a community area.</p></div>';return}if(!list.length){$("patientList").innerHTML='<div class="empty-state"><div class="empty-icon">♡</div><b>No patient records yet</b><p>Add the first patient in this locality.</p></div>';return}$("patientList").innerHTML=list.map(p=>`<div class="patient-row" data-id="${p.id}">${p.photo?`<img class="patient-avatar" src="${p.photo}">`:`<div class="patient-avatar">${esc(p.name.slice(0,1).toUpperCase())}</div>`}<div class="patient-info"><b>${esc(p.name)}</b><small>${esc(p.id)} · ${esc(p.age)} yrs · ${esc(p.gender)} · Blood ${esc(p.blood)}</small></div><span class="status-pill ${p.status==="well"?"":p.status==="symptoms"?"warn":"alert"}">${p.status==="well"?"Well":p.status==="symptoms"?"Symptoms":"Follow-up"}</span></div>`).join("");document.querySelectorAll(".patient-row").forEach(el=>el.addEventListener("click",()=>showDetail(el.dataset.id)))}
$("searchInput").addEventListener("input",renderPatients);
function openModal(){if(!selected.locality)return;$("patientForm").reset();$("formLocation").textContent=`⌖ ${selected.locality}, ${selected.district}, ${selected.state}`;$("patientModal").classList.add("open")}
function closeModal(){$("patientModal").classList.remove("open")}
$("addPatientBtn").addEventListener("click",openModal);$("closeModal").addEventListener("click",closeModal);$("cancelModal").addEventListener("click",closeModal);
function healthAnalysis(p){let notes=[];let t=Number(p.temperature),pulse=Number(p.pulse),spo=Number(p.spo2);if(p.temperature&&t>=38)notes.push("Recorded temperature is elevated (38°C or above).");if(p.temperature&&t<35)notes.push("Recorded temperature is low (below 35°C).");if(p.pulse&&(pulse<50||pulse>100))notes.push("Pulse is outside the typical adult resting range (50–100 bpm); age and context matter.");if(p.spo2&&spo<95)notes.push("SpO₂ is below 95%; repeat the reading and seek medical advice promptly.");if(p.bp){let m=p.bp.match(/^(\d{2,3})\s*\/\s*(\d{2,3})$/);if(m&&(Number(m[1])>=140||Number(m[2])>=90))notes.push("Blood pressure reading is high (140/90 mmHg or above); confirm with proper repeat measurements.");}if(p.current)notes.push("Current symptoms are recorded: discuss them with a qualified healthcare professional.");if(!notes.length)notes.push("No entered vital sign crossed the simple alert thresholds. This does not confirm that the person is healthy.");return notes}
$("patientForm").addEventListener("submit",async e=>{e.preventDefault();let f=new FormData(e.target),photo="";let file=$("photoInput").files[0];if(file){if(file.size>700000){alert("Please choose an image under 700 KB to help browser storage.");return}photo=await new Promise((resolve,reject)=>{let r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(file)})}let p={id:"NA-"+Date.now().toString().slice(-8),name:f.get("name").trim(),age:f.get("age"),gender:f.get("gender"),blood:f.get("blood"),status:f.get("status"),history:f.get("history"),current:f.get("current"),temperature:f.get("temperature"),bp:f.get("bp"),pulse:f.get("pulse"),spo2:f.get("spo2"),photo,state:selected.state,district:selected.district,locality:selected.locality,created:new Date().toISOString()};p.analysis=healthAnalysis(p);patients.unshift(p);savePatients();closeModal();renderPatients()});
function showDetail(id){let p=patients.find(x=>x.id===id);if(!p)return;currentDetail=id;$("detailName").textContent=p.name;$("detailContent").innerHTML=`<div class="detail-hero">${p.photo?`<img src="${p.photo}">`:`<div class="patient-avatar">${esc(p.name[0])}</div>`}<div><b>${esc(p.id)}</b><div style="font-size:10px;color:var(--muted);margin-top:5px">${esc(p.locality)}, ${esc(p.district)}</div></div></div><div class="detail-grid">${detail("Age",p.age+" years")}${detail("Gender",p.gender)}${detail("Blood group",p.blood)}${detail("Current status",p.status)}${detail("Temperature",p.temperature?p.temperature+" °C":"Not entered")}${detail("Blood pressure",p.bp||"Not entered")}${detail("Pulse",p.pulse?p.pulse+" bpm":"Not entered")}${detail("SpO₂",p.spo2?p.spo2+"%":"Not entered")}${detail("Previous problems",p.history||"Not entered")}${detail("Current symptoms",p.current||"Not entered")}</div><div class="analysis-box"><b>Quick health notes · Not a diagnosis</b>${(p.analysis||healthAnalysis(p)).map(x=>"• "+esc(x)).join("<br>")}<br><br>For severe symptoms, chest pain, breathing difficulty, fainting or emergency concerns, seek urgent medical care.</div><button class="danger-btn" id="deletePatient">Delete this record</button>`;$("detailModal").classList.add("open");$("deletePatient").addEventListener("click",()=>{if(confirm("Delete this patient record from this browser?")){patients=patients.filter(x=>x.id!==id);savePatients();$("detailModal").classList.remove("open");renderPatients()}})}
function detail(k,v){return `<div class="detail-item"><small>${esc(k)}</small><b>${esc(v||"Not entered")}</b></div>`}
$("closeDetail").addEventListener("click",()=>$("detailModal").classList.remove("open"));
["patientModal","detailModal"].forEach(id=>$(id).addEventListener("click",e=>{if(e.target.id===id)$(id).classList.remove("open")}));
$("themeSelect").addEventListener("change",e=>{document.body.dataset.theme=e.target.value;setTimeout(()=>map.invalidateSize(),100)});
$("languageSelect").addEventListener("change",e=>applyLanguage(e.target.value));
// Complete three-mode interface language switcher (English / Kannada / Both).
const translations = {
  "Explore map":"ನಕ್ಷೆಯನ್ನು ಅನ್ವೇಷಿಸಿ","Patient records":"ರೋಗಿಗಳ ದಾಖಲೆಗಳು","About":"ನಮ್ಮ ಬಗ್ಗೆ",
  "Explore India":"ಭಾರತವನ್ನು ಅನ್ವೇಷಿಸಿ","Open patient records":"ರೋಗಿಗಳ ದಾಖಲೆಗಳನ್ನು ತೆರೆಯಿರಿ",
  "Patients recorded":"ದಾಖಲಾದ ರೋಗಿಗಳು","Areas with records":"ದಾಖಲೆಗಳಿರುವ ಪ್ರದೇಶಗಳು","Community-first":"ಸಮುದಾಯಕ್ಕೆ ಆದ್ಯತೆ",
  "Explore by location.":"ಸ್ಥಳದ ಆಧಾರದ ಮೇಲೆ ಅನ್ವೇಷಿಸಿ.","Start with India, then move into a state, district and locality.":"ಭಾರತದಿಂದ ಪ್ರಾರಂಭಿಸಿ, ನಂತರ ರಾಜ್ಯ, ಜಿಲ್ಲೆ ಮತ್ತು ಸ್ಥಳೀಯ ಪ್ರದೇಶವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
  "Explore States & Union Territories":"ರಾಜ್ಯಗಳು ಮತ್ತು ಕೇಂದ್ರಾಡಳಿತ ಪ್ರದೇಶಗಳನ್ನು ಅನ್ವೇಷಿಸಿ","DISCOVER THE INCREDIBLE INDIA":"ಅದ್ಭುತ ಭಾರತವನ್ನು ಅನ್ವೇಷಿಸಿ",
  "Community map":"ಸಮುದಾಯದ ನಕ್ಷೆ","Choose your area":"ನಿಮ್ಮ ಪ್ರದೇಶವನ್ನು ಆಯ್ಕೆಮಾಡಿ","District / ಜಿಲ್ಲೆ":"ಜಿಲ್ಲೆ","Locality / ಸ್ಥಳೀಯ ಪ್ರದೇಶ":"ಸ್ಥಳೀಯ ಪ್ರದೇಶ",
  "Select district":"ಜಿಲ್ಲೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ","Select locality":"ಸ್ಥಳೀಯ ಪ್ರದೇಶವನ್ನು ಆಯ್ಕೆಮಾಡಿ","Select state or union territory":"ರಾಜ್ಯ ಅಥವಾ ಕೇಂದ್ರಾಡಳಿತ ಪ್ರದೇಶವನ್ನು ಆಯ್ಕೆಮಾಡಿ","Enter locality / ಪ್ರದೇಶದ ಹೆಸರು":"ಸ್ಥಳೀಯ ಪ್ರದೇಶದ ಹೆಸರನ್ನು ನಮೂದಿಸಿ","View patient records":"ರೋಗಿಗಳ ದಾಖಲೆಗಳನ್ನು ವೀಕ್ಷಿಸಿ",
  "Patient records.":"ರೋಗಿಗಳ ದಾಖಲೆಗಳು.","Add and review records for the selected locality.":"ಆಯ್ಕೆಮಾಡಿದ ಪ್ರದೇಶದ ದಾಖಲೆಗಳನ್ನು ಸೇರಿಸಿ ಮತ್ತು ಪರಿಶೀಲಿಸಿ.",
  "in selected area":"ಆಯ್ಕೆಮಾಡಿದ ಪ್ರದೇಶದಲ್ಲಿ","Select a locality first":"ಮೊದಲು ಸ್ಥಳೀಯ ಪ್ರದೇಶವನ್ನು ಆಯ್ಕೆಮಾಡಿ","Your patient list will appear here.":"ನಿಮ್ಮ ರೋಗಿಗಳ ಪಟ್ಟಿ ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ.",
  "Add patient":"ರೋಗಿಯನ್ನು ಸೇರಿಸಿ","Search by patient name or record ID...":"ರೋಗಿಯ ಹೆಸರು ಅಥವಾ ದಾಖಲೆ ID ಮೂಲಕ ಹುಡುಕಿ...",
  "Your community records start here":"ನಿಮ್ಮ ಸಮುದಾಯದ ದಾಖಲೆಗಳು ಇಲ್ಲಿಂದ ಪ್ರಾರಂಭವಾಗುತ್ತವೆ","Choose a locality above, then add a patient profile.":"ಮೇಲೆ ಸ್ಥಳೀಯ ಪ್ರದೇಶವನ್ನು ಆಯ್ಕೆಮಾಡಿ, ನಂತರ ರೋಗಿಯ ವಿವರಗಳನ್ನು ಸೇರಿಸಿ.",
  "QUICK OVERVIEW":"ತ್ವರಿತ ಅವಲೋಕನ","Local health snapshot":"ಸ್ಥಳೀಯ ಆರೋಗ್ಯ ಸ್ಥಿತಿಗತಿ","Simple summaries from the records saved in this browser.":"ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಉಳಿಸಿದ ದಾಖಲೆಗಳ ಸರಳ ಸಾರಾಂಶ.",
  "Marked as feeling well":"ಆರೋಗ್ಯವಾಗಿದ್ದಾರೆ ಎಂದು ಗುರುತಿಸಿದವರು","Needs follow-up":"ಮರುಪರಿಶೀಲನೆ ಅಗತ್ಯವಿರುವವರು","Records in this browser":"ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿರುವ ದಾಖಲೆಗಳು",
  "Private to this device":"ಈ ಸಾಧನಕ್ಕೆ ಮಾತ್ರ ಖಾಸಗಿ","Records are saved in this browser only. They do not sync to your friend's device.":"ದಾಖಲೆಗಳು ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಮಾತ್ರ ಉಳಿಯುತ್ತವೆ. ನಿಮ್ಮ ಸ್ನೇಹಿತರ ಸಾಧನಕ್ಕೆ ಸಿಂಕ್ ಆಗುವುದಿಲ್ಲ.",
  "Care starts with knowing.":"ತಿಳುವಳಿಕೆಯಿಂದ ಆರೈಕೆ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ.","BUILT FOR COMMUNITY WELLBEING":"ಸಮುದಾಯದ ಕ್ಷೇಮಕ್ಕಾಗಿ ನಿರ್ಮಿಸಲಾಗಿದೆ",
  "NEW COMMUNITY RECORD":"ಹೊಸ ಸಮುದಾಯದ ದಾಖಲೆ","Full name / ಪೂರ್ಣ ಹೆಸರು":"ಪೂರ್ಣ ಹೆಸರು","Patient full name":"ರೋಗಿಯ ಪೂರ್ಣ ಹೆಸರು",
  "Age":"ವಯಸ್ಸು","Gender":"ಲಿಂಗ","Blood group":"ರಕ್ತದ ಗುಂಪು","Current status":"ಪ್ರಸ್ತುತ ಸ್ಥಿತಿ","Previous health problems":"ಹಿಂದಿನ ಆರೋಗ್ಯ ಸಮಸ್ಯೆಗಳು",
  "Current problem / symptoms":"ಪ್ರಸ್ತುತ ಸಮಸ್ಯೆ / ಲಕ್ಷಣಗಳು","Temperature (°C)":"ತಾಪಮಾನ (°C)","Blood pressure (mmHg)":"ರಕ್ತದೊತ್ತಡ (mmHg)","Pulse (bpm)":"ನಾಡಿಮಿಡಿತ (bpm)","Profile image":"ಪ್ರೊಫೈಲ್ ಚಿತ್ರ",
  "Female":"ಮಹಿಳೆ","Male":"ಪುರುಷ","Other":"ಇತರೆ","Prefer not to say":"ಹೇಳಲು ಇಷ್ಟವಿಲ್ಲ","Select":"ಆಯ್ಕೆಮಾಡಿ","Unknown":"ಗೊತ್ತಿಲ್ಲ",
  "Feeling well / ಆರೋಗ್ಯವಾಗಿದ್ದಾರೆ":"ಆರೋಗ್ಯವಾಗಿದ್ದಾರೆ","Has symptoms / ಲಕ್ಷಣಗಳಿವೆ":"ಲಕ್ಷಣಗಳಿವೆ","Needs follow-up / ಮರುಪರಿಶೀಲನೆ":"ಮರುಪರಿಶೀಲನೆ ಅಗತ್ಯವಿದೆ",
  "No patient records yet":"ಇನ್ನೂ ರೋಗಿಗಳ ದಾಖಲೆಗಳಿಲ್ಲ","Add the first patient in this locality.":"ಈ ಪ್ರದೇಶದ ಮೊದಲ ರೋಗಿಯನ್ನು ಸೇರಿಸಿ.",
  "Choose a locality to begin":"ಪ್ರಾರಂಭಿಸಲು ಸ್ಥಳೀಯ ಪ್ರದೇಶವನ್ನು ಆಯ್ಕೆಮಾಡಿ","Explore the map and select a community area.":"ನಕ್ಷೆಯನ್ನು ಅನ್ವೇಷಿಸಿ ಮತ್ತು ಸಮುದಾಯದ ಪ್ರದೇಶವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
  "Not entered":"ನಮೂದಿಸಿಲ್ಲ","Delete this record":"ಈ ದಾಖಲೆಯನ್ನು ಅಳಿಸಿ","Delete this patient record from this browser?":"ಈ ಬ್ರೌಸರ್‌ನಿಂದ ಈ ರೋಗಿಯ ದಾಖಲೆಯನ್ನು ಅಳಿಸಬೇಕೇ?",
  "Quick health notes · Not a diagnosis":"ತ್ವರಿತ ಆರೋಗ್ಯ ಟಿಪ್ಪಣಿಗಳು · ಇದು ರೋಗನಿರ್ಣಯವಲ್ಲ","Current symptoms":"ಪ್ರಸ್ತುತ ಲಕ್ಷಣಗಳು","Previous problems":"ಹಿಂದಿನ ಸಮಸ್ಯೆಗಳು",
  "Explore States & Union Territories":"ರಾಜ್ಯಗಳು ಮತ್ತು ಕೇಂದ್ರಾಡಳಿತ ಪ್ರದೇಶಗಳನ್ನು ಅನ್ವೇಷಿಸಿ","Bright":"ಪ್ರಕಾಶಮಾನ","Dark":"ಗಾಢ","Ocean":"ಸಮುದ್ರ",
  "English":"ಇಂಗ್ಲಿಷ್","ಕನ್ನಡ":"ಕನ್ನಡ","ಕನ್ನಡ + English":"ಕನ್ನಡ + ಇಂಗ್ಲಿಷ್"
};
const languageNames = {en:"English",kn:"ಕನ್ನಡ",both:"ಕನ್ನಡ + English"};
let activeLanguage = localStorage.getItem("nammaAarogyaLanguage") || "both";
function translateText(value, mode){
  let out=value;
  if(mode==="en"){
    out=out.replace(/\s*\/\s*[ಅ-೯][ಅ-೯\s,.-]*/g,"").replace(/[ಅ-೯]+(?:[ಅ-೯\s,.-]*[ಅ-೯]+)?/g,"").replace(/\s{2,}/g," ").replace(/^\s*[·|–-]\s*|\s*[·|–-]\s*$/g,"").trim();
    return out || value;
  }
  for(const [en,kn] of Object.entries(translations)){
    if(out===en) return mode==="kn"?kn:`${en} / ${kn}`;
  }
  if(mode==="kn"){
    for(const [en,kn] of Object.entries(translations)) out=out.replaceAll(en,kn);
    return out;
  }
  return out;
}
function applyLanguage(mode=activeLanguage){
  activeLanguage=mode; localStorage.setItem("nammaAarogyaLanguage",mode);
  document.documentElement.lang=mode==="kn"?"kn":"en";
  document.body.dataset.language=mode;
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  const nodes=[]; while(walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(node=>{if(!node.parentElement?.closest("script,style")){const original=node.__naOriginal??node.nodeValue;node.__naOriginal=original;node.nodeValue=translateText(original,mode)}});
  document.querySelectorAll("input[placeholder],textarea[placeholder]").forEach(el=>{el.dataset.naPlaceholder??=el.placeholder;el.placeholder=translateText(el.dataset.naPlaceholder,mode)});
  document.querySelectorAll("[aria-label]").forEach(el=>{el.dataset.naAria??=el.getAttribute("aria-label");el.setAttribute("aria-label",translateText(el.dataset.naAria,mode))});
  const selector=$("languageSelect"); if(selector) selector.value=mode;
}
const languageObserver=new MutationObserver(()=>{if(!document.body.dataset.languageApplying){document.body.dataset.languageApplying="1";queueMicrotask(()=>{applyLanguage(activeLanguage);delete document.body.dataset.languageApplying})}});
languageObserver.observe(document.body,{childList:true,subtree:true});

initMap();populateStates();populateStateDropdown();loadIndiaDistrictDirectory().then(()=>{if(selected.state)selectState(selected.state)});renderPatients();applyLanguage(activeLanguage);