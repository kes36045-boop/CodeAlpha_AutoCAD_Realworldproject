const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const svg = (width, height, content) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" role="img">${content}</svg>`;

function line(x1,y1,x2,y2,stroke="#20313a",width=2) {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${width}" />`;
}

function text(x,y,value,size=18,anchor="start") {
  return `<text x="${x}" y="${y}" font-family="Arial" font-size="${size}" text-anchor="${anchor}">${value}</text>`;
}

function rect(x,y,w,h,fill="none",stroke="#20313a",width=2) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" />`;
}

function circle(cx,cy,r,fill="none",stroke="#20313a",width=2) {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" />`;
}

function architectureDrawing() {
  const parts = [];
  parts.push(rect(120,70,720,540,"#f8fafb","#20313a",8));
  parts.push(line(120,340,840,340));
  parts.push(line(430,70,430,610));
  parts.push(line(430,250,840,250));
  parts.push(line(650,250,650,610));
  parts.push(text(175,150,"LIVING",22));
  parts.push(text(500,150,"KITCHEN / DINING",20));
  parts.push(text(500,390,"BEDROOM 1",20));
  parts.push(text(700,390,"BEDROOM 2",18));
  parts.push(text(175,430,"CIRCULATION",18));
  parts.push(rect(665,520,95,55,"#dfeaf1"));
  parts.push(text(710,552,"BATH",16,"middle"));
  parts.push(line(120,70,840,70,"#a2aeb5",1));
  parts.push(line(120,610,840,610,"#a2aeb5",1));
  parts.push(text(480,665,"ARCHITECTURE - CONCEPT FLOOR PLAN (NOT FOR CONSTRUCTION)",18,"middle"));
  return svg(960,720, parts.join(""));
}

function civilDrawing() {
  const parts = [];
  parts.push(rect(90,55,780,510,"#f8fafb","#20313a",6));
  parts.push(rect(310,190,340,220,"#dfeaf1","#20313a",4));
  parts.push(rect(90,565,780,75,"#d9c49a","#20313a",3));
  parts.push(text(480,620,"ROAD / ACCESS",20,"middle"));
  parts.push(rect(180,105,60,70,"none","#20313a",3));
  parts.push(rect(730,105,60,70,"none","#20313a",3));
  parts.push(text(480,180,"12 m x 9 m BUILDING",18,"middle"));
  parts.push(line(480,105,480,135));
  parts.push(text(480,100,"N",22,"middle"));
  parts.push(text(480,90,"NORTH",14,"middle"));
  parts.push(text(480,690,"CIVIL - CONCEPT SITE PLAN (NOT FOR CONSTRUCTION)",18,"middle"));
  return svg(960,730, parts.join(""));
}

function mechanicalDrawing() {
  const parts = [];
  parts.push(rect(120,380,700,65,"#cfd7db","#20313a",3));
  parts.push(rect(300,220,190,160,"#e6edf1","#20313a",3));
  parts.push(rect(650,245,90,135,"#dfe7ea","#20313a",3));
  parts.push(circle(535,412,35,"#fff","#20313a",3));
  parts.push(line(535,412,535,255));
  parts.push(line(535,255,650,255));
  parts.push(circle(535,255,12,"#20313a","#20313a",1));
  parts.push(text(470,420,"SHAFT",16,"middle"));
  parts.push(text(395,190,"FIXED BRACKET",16,"middle"));
  parts.push(text(695,230,"MOVING JAW",14,"middle"));
  parts.push(text(470,500,"MECHANICAL - CONCEPT ASSEMBLY (NOT FOR MANUFACTURE)",18,"middle"));
  return svg(940,540, parts.join(""));
}

function dxfHeader() {
  return "0\nSECTION\n2\nENTITIES\n";
}

function dxfLine(x1,y1,x2,y2,layer="0") {
  return `0\nLINE\n8\n${layer}\n10\n${x1}\n20\n${y1}\n30\n0\n11\n${x2}\n21\n${y2}\n31\n0\n`;
}

function dxfRect(x,y,w,h,layer="0") {
  return dxfLine(x,y,x+w,y,layer)+dxfLine(x+w,y,x+w,y+h,layer)+dxfLine(x+w,y+h,x,y+h,layer)+dxfLine(x,y+h,x,y,layer);
}

function dxfText(x,y,value,height=250,layer="0") {
  return `0\nTEXT\n8\n${layer}\n10\n${x}\n20\n${y}\n30\n0\n40\n${height}\n1\n${value}\n`;
}

function dxfCircle(cx,cy,r,layer="0") {
  return `0\nCIRCLE\n8\n${layer}\n10\n${cx}\n20\n${cy}\n30\n0\n40\n${r}\n`;
}

function dxfFooter() {
  return "0\nENDSEC\n0\nEOF\n";
}

function downloadText(filename,text) {
  const blob = new Blob([text], {type:"application/dxf"});
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href=url;
  anchor.download=filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

function showView(view) {
  $$(".view").forEach(section => section.classList.toggle("active", section.id === view));
  $$(".nav-button").forEach(button => button.classList.toggle("active", button.dataset.view === view));
  if (view === "report") updateReport();
}

function updateReport() {
  const title = $("#projectTitle").value || "Real-World AutoCAD Mini Project";
  const student = $("#studentName").value.trim();
  $("#reportTitle").textContent = title;
  $("#reportStudent").textContent = student ? `Prepared by: ${student}` : "";
}

$("#architectureSvg").innerHTML = architectureDrawing();
$("#civilSvg").innerHTML = civilDrawing();
$("#mechanicalSvg").innerHTML = mechanicalDrawing();

$$(".nav-button").forEach(button => button.addEventListener("click", () => showView(button.dataset.view)));
$$("[data-open]").forEach(button => button.addEventListener("click", () => showView(button.dataset.open)));

$("#saveDetails").addEventListener("click", () => {
  localStorage.setItem("autoCadProjectTitle", $("#projectTitle").value);
  localStorage.setItem("autoCadStudentName", $("#studentName").value);
  $("#saveStatus").textContent = "Saved in this browser.";
  updateReport();
});

$("#projectTitle").value = localStorage.getItem("autoCadProjectTitle") || "Real-World AutoCAD Mini Project";
$("#studentName").value = localStorage.getItem("autoCadStudentName") || "";

$("#downloadArchitectureDxf").addEventListener("click", () => {
  let dxf=dxfHeader();
  dxf += dxfRect(0,0,12000,9000,"A-WALL");
  dxf += dxfLine(0,4500,12000,4500,"A-WALL");
  dxf += dxfLine(6000,0,6000,9000,"A-WALL");
  dxf += dxfText(1000,7500,"LIVING",300,"A-TEXT");
  dxf += dxfText(7000,7500,"KITCHEN / DINING",300,"A-TEXT");
  dxf += dxfText(7000,2500,"BEDROOM",300,"A-TEXT");
  dxf += dxfFooter();
  downloadText("Architecture_FloorPlan.dxf",dxf);
});

$("#downloadCivilDxf").addEventListener("click", () => {
  let dxf=dxfHeader();
  dxf += dxfRect(0,0,30000,20000,"C-BOUNDARY");
  dxf += dxfRect(9000,5500,12000,9000,"C-BUILDING");
  dxf += dxfRect(-1000,-3000,32000,3000,"C-ROAD");
  dxf += dxfText(14000,9500,"BUILDING",500,"C-TEXT");
  dxf += dxfText(14000,-1500,"ROAD / ACCESS",500,"C-TEXT");
  dxf += dxfFooter();
  downloadText("Civil_SitePlan.dxf",dxf);
});

$("#downloadMechanicalDxf").addEventListener("click", () => {
  let dxf=dxfHeader();
  dxf += dxfRect(0,0,120,80,"M-BASE");
  dxf += dxfRect(45,80,35,80,"M-BRACKET");
  dxf += dxfCircle(62.5,120,10,"M-SHAFT");
  dxf += dxfRect(95,95,20,55,"M-JAW");
  dxf += dxfText(45,-25,"MECHANICAL CONCEPT ASSEMBLY",5,"M-TEXT");
  dxf += dxfFooter();
  downloadText("Mechanical_Assembly.dxf",dxf);
});

$("#printReport").addEventListener("click", () => {
  updateReport();
  showView("report");
  window.print();
});

$("#downloadChecklist").addEventListener("click", () => {
  const items = $$(".check").map((box,index) => `${box.checked ? "[x]" : "[ ]"} ${box.parentElement.textContent.trim()}`);
  downloadText("submission_checklist.txt", items.join("\n"));
});
