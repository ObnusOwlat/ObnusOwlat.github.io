'use strict';
(() => {
  const es = {};
  document.querySelectorAll('[data-i18n]').forEach(el => { es[el.dataset.i18n] = el.textContent.trim(); });
  const en = {
    skip:'Skip to content', brandNote:'Development & integrations', navWork:'Work', navApproach:'Approach', navAbout:'About', navContact:'Contact', menu:'Menu',
    intro:"Hi, I'm Ariel Espinoza.", heroTitle:'I connect systems.\nI automate work.', heroText:'I build Python and Zoho integrations, web tools, and mobile applications. Working in support helps me understand the operation before turning it into software.', seeWork:'Explore my work', writeMe:'Get in touch', heroLocation:'Luque, Paraguay', heroLanguages:'Working in Spanish and English',
    demoTitle:'From a task to a workflow.', demoSubtitle:'Try an example integration', demoTag:'Interactive', flowNotice:'Notification', flowInvoice:'Invoice', flowService:'Service', stepInput:'Request', stepInputText:'Receive the required data', stepPythonText:'Validate and transform', stepZohoText:'Organize the information', stepResult:'Result', demoLog:'Example log', runDemo:'Try the workflow', demoNote:'Local simulation.\nNo connection to Zoho.',
    bandIntro:'From operations to development', workTitle:'Tools with\na clear purpose.', workIntro:'A personal project and the areas where I apply development to everyday processes.', personalProject:'Personal project', nutriLead:'A nutrition practice, organized in one application.', nutriText:'Patient records, recipes, planning, and internal billing information. An application built with JavaScript, Node.js, and SQLite.', projectDetails:'About this project', projectCode:'View code on GitHub',
    mockPlan:'Planning', mockPatients:'Patients', mockRecipes:'Recipes', mockFoods:'Foods', mockPractice:'Demo practice', mockWeek:'Your week, organized.', mockDemo:'Example plan', dayMonday:'Mon', dayTuesday:'Tue', dayWednesday:'Wed', dayThursday:'Thu', dayFriday:'Fri', breakfast:'Breakfast', breakfastMeal:'Yogurt with fruit', lunch:'Lunch', lunchMeal:'Chicken with vegetables', mockProgress:'Daily planning', conceptCaption:'Conceptual view with fictional data.',
    professionalExperience:'Professional experience', zohoTitle:'Zoho integrations', zohoText:'Connections between Books, Desk, and business workflows using REST APIs and Deluge.', seeApproach:'Explore the approach', pythonTitle:'Python automation', pythonText:'Tools to organize information, check processes, and reduce manual tasks with FastAPI and Playwright.',
    approachTitle:'First, I understand\nhow the work gets done.', approachIntro:'Code makes more sense when it addresses the whole process, including the cases that go wrong.', approachOne:'Understand the workflow', approachOneText:'What the person needs, where the data comes from, and what result they expect.', approachTwo:'Build the connection', approachTwoText:'Choose a tool that fits: an API, an automation, or an application.', approachThree:'Check and document', approachThreeText:'Review validation and errors, test with fictional data, and explain how to use it.',
    aboutTitle:'Development informed\nby operations.', aboutTextOne:'My IT and telecom experience dates to 2019. I have worked in support, networking, FTTH installations, and field service coordination.', aboutTextTwo:'Today, I lead a Help Desk providing technical support in English to U.S. clients and build tools for operational workflows. That combination helps me ask useful questions before I start coding.', linkedinLink:'My experience on LinkedIn', toolboxTitle:'What I work with', toolboxIntegration:'Integrations', toolboxApps:'Applications', toolboxAutomation:'Automation', toolboxInfra:'Infrastructure',
    contactIntro:"Let's talk", contactTitle:'What process\ndo you want to improve?', contactText:'Write to me about an integration, a tool, or an idea you would like to build.', copyEmail:'Copy email', contactLocation:'Luque, Paraguay · UTC−3', footer:'Development, integrations, and support.', closeDetail:'Back to the portfolio'
  };
  const messages = {
    es:{ready:'Listo para probar. Usamos datos ficticios.',busy:'Probando el ejemplo…',done:'Ejemplo completado. No se envió ningún dato.',again:'Volver a probar',copied:'Correo copiado.',copyFallback:'No se pudo copiar automáticamente. Seleccioná el correo o abrilo con el enlace.',step:['Solicitud de ejemplo recibida.','Datos de ejemplo validados en el flujo.','Paso Zoho simulado; sin conexión externa.','Ejemplo completado. No se envió ningún dato.'],results:{notice:'Un aviso listo para revisar',invoice:'Una factura de ejemplo organizada',service:'Una orden de ejemplo preparada'},close:'Cerrar',nav:'Navegación principal',language:'Idioma',flow:'Tipo de ejemplo',concept:'Vista conceptual de Nutri Aye con datos ficticios'},
    en:{ready:'Ready to try. All data is fictional.',busy:'Running the example…',done:'Example complete. No data was sent.',again:'Try again',copied:'Email copied.',copyFallback:'Automatic copying was unavailable. Select the email address or open its link.',step:['Example request received.','Example data validated in the workflow.','Zoho step simulated; no external connection.','Example complete. No data was sent.'],results:{notice:'A notification ready for review',invoice:'An organized example invoice',service:'An example service order prepared'},close:'Close',nav:'Main navigation',language:'Language',flow:'Example type',concept:'Conceptual Nutri Aye view with fictional data'}
  };
  const cases = {
    es:{
      nutri:{kind:'Proyecto personal · código público',title:'Nutri Aye',lead:'Software para organizar el trabajo de un consultorio de nutrición.',body:'<h3>Qué incluye</h3><ul><li>Registro de pacientes y recetas.</li><li>Planificación semanal y cálculos nutricionales.</li><li>Información de facturación interna.</li></ul><h3>Cómo está construido</h3><p>Interfaz en HTML, CSS y JavaScript. Servidor con Node.js y Express, almacenamiento en SQLite y validaciones con Zod. La documentación del proyecto describe permisos por rol y registro de cambios.</p><p class="case-note">La imagen del portfolio es una vista conceptual, no una captura de la aplicación. El código está disponible en el repositorio público para revisión; no hay una demo alojada enlazada. No se muestran datos reales de pacientes.</p>'},
      zoho:{kind:'Área de experiencia profesional',title:'Integraciones con Zoho',lead:'Conectar el software con la forma en que se trabaja.',body:'<p>Trabajo con las API REST de Zoho Books y Zoho Desk y con Deluge para procesos de facturación, avisos a clientes y órdenes de servicio.</p><h3>Qué importa en una integración</h3><ul><li>Mapear los datos y validar los campos necesarios.</li><li>Entender qué pasa si una solicitud falla o se repite.</li><li>Dejar un resultado que la persona pueda revisar.</li></ul><p class="case-note">Es una descripción general de mi experiencia. No se publica código, datos, capturas ni información interna del empleador.</p>'},
      python:{kind:'Área de experiencia profesional',title:'Automatización con Python',lead:'Herramientas pequeñas para resolver tareas concretas.',body:'<p>Uso Python, FastAPI y Playwright para herramientas operativas, revisión de información, reportes y automatización de tareas.</p><h3>Mi enfoque</h3><ul><li>Definir entradas, validaciones y resultado esperado.</li><li>Revisar los errores y evitar acciones duplicadas.</li><li>Probar con datos ficticios antes de usar información real.</li></ul><p class="case-note">La demo de esta página es una simulación del navegador. No ejecuta Python ni hace llamadas a servicios externos.</p>'}
    },
    en:{
      nutri:{kind:'Personal project · public code',title:'Nutri Aye',lead:'Software for the day-to-day work of a nutrition practice.',body:'<h3>What it includes</h3><ul><li>Patient records and recipes.</li><li>Weekly meal planning and nutrition calculations.</li><li>Internal billing information.</li></ul><h3>How it is built</h3><p>An HTML, CSS, and JavaScript interface, a Node.js/Express server, SQLite storage, and Zod validation. The project documentation describes role-based permissions and change tracking.</p><p class="case-note">The portfolio image is a conceptual view, not an application screenshot. The code is available in the public repository for review; no hosted demo is linked. No real patient data is shown.</p>'},
      zoho:{kind:'Professional experience area',title:'Zoho integrations',lead:'Connecting software to the way people work.',body:'<p>I work with Zoho Books and Zoho Desk REST APIs and Deluge for invoicing, customer notifications, and service orders.</p><h3>What matters in an integration</h3><ul><li>Map the data and validate required fields.</li><li>Understand what happens if a request fails or is repeated.</li><li>Provide a result the person can review.</li></ul><p class="case-note">This is a general account of my experience. Employer code, data, screenshots, and internal information are not published.</p>'},
      python:{kind:'Professional experience area',title:'Python automation',lead:'Small tools for specific tasks.',body:'<p>I use Python, FastAPI, and Playwright for operational tools, information checks, reporting, and task automation.</p><h3>My approach</h3><ul><li>Define inputs, validation, and the expected result.</li><li>Review failures and avoid duplicate actions.</li><li>Test with fictional data before using real information.</li></ul><p class="case-note">The demo on this page runs as a browser simulation. It does not execute Python or call external services.</p>'}
    }
  };
  let lang = 'es';
  let flow = 'notice';
  let demoRun = 0;
  let openedCase = null;
  const runButton = document.querySelector('#run-demo');
  const status = document.querySelector('#demo-status');
  const dialog = document.querySelector('#case-dialog');
  const menu = document.querySelector('.menu-button');
  const nav = document.querySelector('#navigation');
  const runLabel = () => runButton.querySelector('span');
  const setMenu = open => { menu.setAttribute('aria-expanded', String(open)); nav.classList.toggle('nav-open',open); };
  function resetDemo() {
    demoRun++;
    runButton.disabled = false;
    document.querySelector('.integration-demo').setAttribute('aria-busy','false');
    document.querySelectorAll('[data-step]').forEach(step => step.classList.remove('active','done'));
    status.textContent = messages[lang].ready;
    runLabel().textContent = (lang === 'en' ? en : es).runDemo;
    document.querySelector('#flow-result-label').textContent = messages[lang].results[flow];
  }
  function fillCase(name) {
    const entry = cases[lang][name];
    document.querySelector('#case-kind').textContent = entry.kind;
    document.querySelector('#case-title').textContent = entry.title;
    document.querySelector('#case-lead').textContent = entry.lead;
    // Static, locally authored copy only; no external/user-provided HTML.
    document.querySelector('#case-body').innerHTML = entry.body;
  }
  function setLanguage(next) {
    if (!['es','en'].includes(next)) next='es';
    lang=next;
    const dict=next==='en'?en:es;
    document.documentElement.lang=next;
    document.querySelectorAll('[data-i18n]').forEach(el => { const value=dict[el.dataset.i18n]; if(value!==undefined) el.textContent=value; });
    document.querySelectorAll('[data-lang]').forEach(button => button.setAttribute('aria-pressed',String(button.dataset.lang===next)));
    document.title = next==='en'?'Ariel Espinoza · Development & integrations':'Ariel Espinoza · Desarrollo e integraciones';
    document.querySelector('meta[name="description"]').content=next==='en'?'Ariel Espinoza. Software development, Python and Zoho integrations, web and mobile applications. Luque, Paraguay.':'Ariel Espinoza. Desarrollo de software, integraciones con Python y Zoho, aplicaciones web y móviles. Luque, Paraguay.';
    nav.setAttribute('aria-label',messages[next].nav);
    menu.setAttribute('aria-label',next==='en'?'Navigation menu':'Menú de navegación');
    document.querySelector('.language').setAttribute('aria-label',messages[next].language);
    document.querySelector('.flow-selector').setAttribute('aria-label',messages[next].flow);
    document.querySelector('.nutri-concept').setAttribute('aria-label',messages[next].concept);
    document.querySelector('.dialog-close').setAttribute('aria-label',messages[next].close);
    document.querySelector('.brand').setAttribute('aria-label',next==='en'?'Ariel Espinoza, home':'Ariel Espinoza, inicio');
    document.querySelector('.toolbox dl>div:last-child dd').textContent=next==='en'?'Linux, Docker / Podman, networking and VPNs':'Linux, Docker / Podman, redes y VPN';
    document.querySelector('#copy-status').textContent='';
    resetDemo();
    if(openedCase)fillCase(openedCase);
    try{localStorage.setItem('ariel-portfolio-language',next);}catch{}
  }
  document.querySelectorAll('[data-lang]').forEach(button => button.addEventListener('click',()=>setLanguage(button.dataset.lang)));
  document.querySelectorAll('[data-flow]').forEach(button => button.addEventListener('click',()=>{
    flow=button.dataset.flow;
    document.querySelectorAll('[data-flow]').forEach(el=>el.setAttribute('aria-pressed',String(el===button)));
    resetDemo();
  }));
  runButton.addEventListener('click',async()=>{
    const id=++demoRun;
    runButton.disabled=true;
    document.querySelector('.integration-demo').setAttribute('aria-busy','true');
    runLabel().textContent=messages[lang].busy;
    document.querySelectorAll('[data-step]').forEach(step=>step.classList.remove('done','active'));
    const delay=matchMedia('(prefers-reduced-motion: reduce)').matches?0:450;
    for(let i=0;i<4;i++){
      if(id!==demoRun)return;
      const step=document.querySelector(`[data-step="${i}"]`);
      step.classList.add('active');status.textContent=messages[lang].step[i];
      await new Promise(resolve=>setTimeout(resolve,delay));
      if(id!==demoRun)return;
      step.classList.remove('active');step.classList.add('done');
    }
    runButton.disabled=false;
    document.querySelector('.integration-demo').setAttribute('aria-busy','false');
    runLabel().textContent=messages[lang].again;
    status.textContent=messages[lang].done;
  });
  document.querySelectorAll('[data-case]').forEach(button=>button.addEventListener('click',()=>{
    openedCase=button.dataset.case;fillCase(openedCase);dialog.showModal();
  }));
  document.querySelectorAll('.dialog-close,#case-done').forEach(button=>button.addEventListener('click',()=>dialog.close()));
  dialog.addEventListener('close',()=>{openedCase=null;});
  dialog.addEventListener('click',event=>{
    if(event.target===dialog){const rect=dialog.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)dialog.close();}
  });
  menu.addEventListener('click',()=>setMenu(menu.getAttribute('aria-expanded')!=='true'));
  nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>setMenu(false)));
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){setMenu(false);menu.focus();}});
  matchMedia('(min-width: 761px)').addEventListener('change',()=>setMenu(false));
  document.querySelector('#copy-email').addEventListener('click',async()=>{
    const email='arielmatiasespinoza123@gmail.com';
    const output=document.querySelector('#copy-status');
    try{
      if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(email);}
      else{
        const field=document.createElement('textarea');field.value=email;field.setAttribute('readonly','');field.setAttribute('aria-hidden','true');field.style.cssText='position:fixed;left:-9999px;top:0';document.body.appendChild(field);field.select();const copied=document.execCommand('copy');field.remove();document.querySelector('#copy-email').focus();if(!copied)throw new Error('copy unavailable');
      }
      output.textContent=messages[lang].copied;
    }catch{output.textContent=messages[lang].copyFallback;}
  });
  let saved;
  try{saved=localStorage.getItem('ariel-portfolio-language');}catch{}
  const initial=new URLSearchParams(location.search).get('lang')||saved||'es';
  setLanguage(initial);
})();
