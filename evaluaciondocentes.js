const DATA = {
"1° A - Robótica y Automatización":{carrera:"Robótica",semestre:"1°",profes:[["Uriel Sebastián González Cruz","Lengua y comunicación I"],["Rosa María Navarro Torres","Inglés I"],["Adrián Rodríguez Moreno","Pensamiento matemático I"],["Irlanda Yuritzi Martínez Orozco","Cultura digital I"],["Laura Edith Molina De León","Ciencias Naturales I + Formación socioemocional"],["Julio Rangel Mendoza","Pensamiento Filosófico y Humanidades I"],["María Del Socorro Ramírez Loera","Ciencias sociales I"]]},
"1° B - Arquitectura de Software":{carrera:"Programación",semestre:"1°",profes:[["Uriel Sebastián González Cruz","Lengua y comunicación I"],["Rosa María Navarro Torres","Inglés I"],["Adrián Rodríguez Moreno","Pensamiento matemático I"],["Armando Martínez Orozco","Cultura digital I + Formación socioemocional"],["Laura Edith Molina De León","Ciencias Naturales I"],["Julio Rangel Mendoza","Pensamiento Filosófico y Humanidades I"],["María Del Socorro Ramírez Loera","Ciencias sociales I"]]},
"1° C - Contabilidad":{carrera:"Contabilidad",semestre:"1°",profes:[["Uriel Sebastián González Cruz","Lengua y comunicación I"],["Leslie Noemí Juárez Hernández","Inglés I"],["Felipe De León Reyna","Pensamiento matemático I"],["Brenda Lizette Hernández Lillán","Cultura digital I"],["Cecilia Ulloa Torres","Ciencias Naturales I"],["Julio Rangel Mendoza","Pensamiento Filosófico y Humanidades I"],["María Del Socorro Ramírez Loera","Ciencias sociales I"],["Rocío Berenice Salazar Moreno","Formación socioemocional"]]},
"1° D - Administración de Recursos Humanos":{carrera:"RH",semestre:"1°",profes:[["Uriel Sebastián González Cruz","Lengua y comunicación I"],["Gabriela Limón de los Santos","Inglés I"],["Felipe De León Reyna","Pensamiento matemático I"],["Cecilia Ulloa Torres","Cultura digital I"],["Brenda Lizette Hernández Lillán","Ciencias Naturales I"],["Julio Rangel Mendoza","Pensamiento Filosófico y Humanidades I"],["María Del Socorro Ramírez Loera","Ciencias sociales I + Formación socioemocional"]]},
"1° E - Inteligencia de Negocios":{carrera:"Negocios",semestre:"1°",profes:[["Silvia Naxhielly Zapata Gallegos","Lengua y comunicación I"],["Rosa María Navarro Torres","Inglés I"],["Víctor Manuel Cedillo Tovar","Pensamiento matemático I"],["Brenda Lizette Hernández Lillán","Cultura digital I"],["Laura Edith Molina De León","Ciencias Naturales I + Pensamiento Filosófico"],["María Del Socorro Ramírez Loera","Ciencias sociales I"],["Yolanda Ortiz Eguía","Formación socioemocional"]]},
"1° AE - Enfermería General":{carrera:"Enfermería",semestre:"1°",profes:[["Silvia Naxhielly Zapata Gallegos","Lengua y comunicación I"],["Adriana Del Rocío Castañeda Torres","Inglés I"],["Víctor Manuel Cedillo Tovar","Pensamiento matemático I"],["Felipe De León Reyna","Cultura digital I"],["Laura Edith Molina De León","Ciencias Naturales I"],["Luz Karen Ortiz Merla","Pensamiento Filosófico y Humanidades I"],["María Del Socorro Ramírez Loera","Ciencias sociales I"],["José Benjamín Castillo Rodríguez","Formación socioemocional"],["Diana Laura López Saucedo","Anatomía y Fisiología / Fundamentos de Enfermería"]]},
"1° BE - Enfermería General":{carrera:"Enfermería",semestre:"1°",profes:[["Silvia Naxhielly Zapata Gallegos","Lengua y comunicación I"],["Adriana Del Rocío Castañeda Torres","Inglés I"],["Víctor Manuel Cedillo Tovar","Pensamiento matemático I"],["Felipe De León Reyna","Cultura digital I"],["Esteban Zapata Cossío","Ciencias Naturales I"],["Luz Karen Ortiz Merla","Pensamiento Filosófico y Humanidades I"],["María Del Socorro Ramírez Loera","Ciencias sociales I"],["Liliana Covarrubias Delgado","Formación socioemocional"],["Diana Laura López Saucedo","Anatomía y Fisiología / Fundamentos de Enfermería"]]},
"3° ARA - Robótica y Automatización":{carrera:"Robótica",semestre:"3°",profes:[["Uriel Sebastián González Cruz","Lengua y comunicación III"],["Adriana Del Rocío Castañeda Torres","Inglés III"],["Adrián Rodríguez Moreno","Pensamiento matemático III"],["Cecilia Ulloa Torres","Ciencias Naturales III"],["Luz Karen Ortiz Merla","Pensamiento Filosófico y Humanidades II"],["Germán Garay Medellín","Formación socioemocional + Ensamble y mantenimiento de sistemas robóticos"],["Juan José Salazar Quintanilla","Ensamble y mantenimiento de sistemas robóticos y automatizados"]]},
"3° AP - Programación":{carrera:"Programación",semestre:"3°",profes:[["Silvia Naxhielly Zapata Gallegos","Lengua y comunicación III"],["Rosa María Navarro Torres","Inglés III"],["Cuthberto Villasana Niño","Pensamiento matemático III"],["Cecilia Ulloa Torres","Ciencias Naturales III"],["Luz Karen Ortiz Merla","Pensamiento Filosófico y Humanidades II"],["Julio Rangel Mendoza","Formación socioemocional"],["Víctor Manuel Tovar Olvera","Instala sensores y actuadores para el desarrollo de software"],["Sergio Manuel Tovar Olvera","Aplica metodología ágil para el desarrollo de software"]]},
"3° AC - Contabilidad":{carrera:"Contabilidad",semestre:"3°",profes:[["Uriel Sebastián González Cruz","Lengua y comunicación III + Formación socioemocional"],["Paola Magaldi Torres Manzanares","Inglés III"],["Marco Antonio Barajas Gómez","Pensamiento matemático III"],["Yuri Alberto García Cárdenas","Ciencias Naturales III"],["Luz Karen Ortiz Merla","Pensamiento Filosófico y Humanidades II"],["José Luis Mejía Cruz","Elabora contabilidad de costos"],["Rocío Berenice Salazar Moreno","Realiza nómina electrónica"]]},
"3° ARH - Administración de Recursos Humanos":{carrera:"RH",semestre:"3°",profes:[["Silvia Naxhielly Zapata Gallegos","Lengua y comunicación III"],["Adriana Del Rocío Castañeda Torres","Inglés III"],["Adrián Rodríguez Moreno","Pensamiento matemático III + Formación socioemocional"],["Luz Karen Ortiz Merla","Ciencias Naturales III + Pensamiento Filosófico y Humanidades II"],["María Del Socorro Ramírez Loera","Gestiona el proceso de reclutamiento, selección y admisión del talento humano"],["Yolanda Ortiz Eguía","Gestiona el proceso de inducción y permanencia del talento humano"]]},
"3° AE - Enfermería General":{carrera:"Enfermería",semestre:"3°",profes:[["Silvia Naxhielly Zapata Gallegos","Lengua y comunicación III"],["Adriana Del Rocío Castañeda Torres","Inglés III"],["Marco Antonio Barajas Gómez","Pensamiento matemático III"],["Cuthberto Villasana Niño","Ciencias Naturales III"],["Bianca Jazmín Ortiz Mata","Pensamiento Filosófico y Humanidades II"],["Nancy Elizabeth Correa Sosa","Formación socioemocional + Ejecuta cuidados de baja y mediana complejidad"],["Esteban Zapata Cossío","Aplica terapéuticas con base en patología"],["José Benjamín Castillo Rodríguez","Aplica cuidados en el adulto"]]},
"3° BE - Enfermería General":{carrera:"Enfermería",semestre:"3°",profes:[["Silvia Naxhielly Zapata Gallegos","Lengua y comunicación III"],["Adriana Del Rocío Castañeda Torres","Inglés III"],["Cuthberto Villasana Niño","Pensamiento matemático III"],["Cecilia Ulloa Torres","Ciencias Naturales III"],["Bianca Jazmín Ortiz Mata","Pensamiento Filosófico y Humanidades II"],["Diana Laura López Saucedo","Formación socioemocional"],["Abelina Ulloa Torres","Ejecuta cuidados de baja y mediana complejidad"],["Esteban Zapata Cossío","Aplica terapéuticas con base en patología"],["José Benjamín Castillo Rodríguez","Aplica cuidados en el adulto"]]},
"5° AM - Mantenimiento Industrial":{carrera:"Mantenimiento",semestre:"5°",profes:[["Paola Magaldi Torres Manzanares","Inglés V"],["Marco Antonio Barajas Gómez","Temas selectos de matemáticas II"],["Uriel Sebastián González Cruz","Conciencia histórica II"],["Cuthberto Villasana Niño","La energía en los procesos de la vida diaria"],["Víctor Manuel Cedillo Tovar","Aplicaciones del pensamiento matemático"],["Juan José Salazar Quintanilla","Realiza mantenimiento preventivo a los sistemas industriales"],["Yuri Alberto García Cárdenas","Repara fallas de los sistemas industriales"]]},
"5° AP - Programación":{carrera:"Programación",semestre:"5°",profes:[["Rosa María Navarro Torres","Inglés V"],["Marco Antonio Barajas Gómez","Temas selectos de matemáticas II"],["Cuthberto Villasana Niño","Conciencia histórica II + La energía en los procesos de la vida diaria"],["Víctor Manuel Cedillo Tovar","Aplicaciones del pensamiento matemático"],["Uriel Sebastian Gonzalez Cruz","Conciencia Historica II"],["Sergio Luis Avilés Ortiz","Construye aplicaciones web"],["Víctor Manuel Tovar Olvera","Implementa aplicaciones web"]]},
"5° AC - Contabilidad":{carrera:"Contabilidad",semestre:"5°",profes:[["Rosa María Navarro Torres","Inglés V"],["Silvia Naxhielly Zapata Gallegos","Temas selectos de matemáticas II + Conciencia histórica II"],["Felipe De León Reyna","La energía en los procesos de la vida diaria"],["María Isabel Alfaro Lavat","Economía pública y social"],["Rocío Berenice Salazar Moreno","Verifica operaciones contables"],["José Luis Mejía Cruz","Asiste en el cierre de auditoría"]]},
"5° ARH - Administración de Recursos Humanos":{carrera:"RH",semestre:"5°",profes:[["Rosa María Navarro Torres","Inglés V"],["Silvia Naxhielly Zapata Gallegos","Temas selectos de matemáticas II + Conciencia histórica II"],["Felipe De León Reyna","La energía en los procesos de la vida diaria"],["Rocío Berenice Salazar Moreno","Economía pública y social"],["Yolanda Ortiz Eguía","Gestiona la aplicación de la evaluación del desempeño humano"],["María Del Socorro Ramírez Loera","Mide el desempeño del talento humano"]]},
"5° AE - Enfermería General":{carrera:"Enfermería",semestre:"5°",profes:[["Paola Magaldi Torres Manzanares","Inglés V"],["Cuthberto Villasana Niño","Temas selectos de matemáticas II"],["Uriel Sebastián González Cruz","Conciencia histórica II"],["Felipe De León Reyna","La energía en los procesos de la vida diaria"],["Cristian Sarahi Sánchez Martínez","Enfermería en el cuidado de la mujer y el niño"],["Guillermo Eduardo Loera Bautista","Enfermería en el niño sano y enfermo"],["Liliana Covarrubias Delgado","Cuidados en etapa perinatal y recién nacido"]]},
"5° BE - Enfermería General":{carrera:"Enfermería",semestre:"5°",profes:[["Paola Magaldi Torres Manzanares","Inglés V"],["Marco Antonio Barajas Gómez","Temas selectos de matemáticas II"],["Uriel Sebastián González Cruz","Conciencia histórica II"],["Felipe De León Reyna","La energía en los procesos de la vida diaria"],["Gustavo Capetillo Canizales","Enfermería en el cuidado de la mujer y el niño"],["Guillermo Eduardo Loera Bautista","Enfermería en el niño sano y enfermo"],["Liliana Covarrubias Delgado","Cuidados en etapa perinatal y recién nacido"]]}
};
const P10=[
"¿Explica los temas de forma clara y con ejemplos?",
"¿Llega puntual y aprovecha toda la clase?",
"¿Resuelve tus dudas sin enojarse ni burlarse?",
"¿Deja tareas y trabajos con instrucciones claras y justas?",
"¿Califica de forma justa y explica por qué te puso esa calificación?",
"¿Mantiene orden y respeto en el salón?",
"¿Usa ejemplos, videos, prácticas o actividades y no solo dictar?",
"¿Te motiva a aprender y a no rendirte?",
"¿Trata a todos por igual, sin favoritismos?",
"¿En general, recomendarías a este profe a otros alumnos?"
];
const P5=[
"¿Qué es lo mejor que hace este profe? ¿Qué te gusta de su clase?",
"¿Qué debería mejorar este profe para que su clase sea mejor?",
"¿Cómo te hace sentir en su clase? ¿Te da confianza para preguntar?",
"¿Alguna vez te sentiste tratado injustamente? Cuéntalo si quieres.",
"Si pudieras decirle algo en persona a este profe, ¿qué le dirías?"
];
let grupoActual="", profeActual=0, respuestas={}, temp={};
function renderGrupos(){
  const div=document.getElementById('listaGrupos');div.innerHTML="";
  Object.keys(DATA).forEach(g=>{
    let d=document.createElement('div');d.className='teacher';d.onclick=()=>verProfes(g);
    d.innerHTML=`<div class="avatar">${DATA[g].semestre}</div><div style="flex:1"><b>${g}</b><br><span class="muted">${DATA[g].profes.length} docentes • ${DATA[g].carrera}</span></div><span class="pill">Entrar →</span>`;
    div.appendChild(d);
  });
}
renderGrupos();
function ir(id){['pantalla-grupos','pantalla-profes','pantalla-eval','pantalla-resumen'].forEach(x=>document.getElementById(x).classList.add('hidden'));document.getElementById(id).classList.remove('hidden');window.scrollTo(0,0)}
function verProfes(grupoElegido){
  grupoActual=grupoElegido;respuestas={};
  document.getElementById('tituloGrupo').textContent=grupoActual;
  document.getElementById('subGrupo').textContent="Evalúa a cada profe UNA SOLA VEZ. Cuando termines uno, se bloquea y se pone en verde, ya no lo puedes volver a evaluar.";
  renderProfes();ir('pantalla-profes');
}
function renderProfes(){
  const list=document.getElementById('listaProfes');list.innerHTML="";
  const total=DATA[grupoActual].profes.length; const hechas=Object.keys(respuestas).length;
  document.getElementById('barra').style.width=(hechas/total*100)+"%";
  document.getElementById('textoProgreso').textContent=`Llevas ${hechas} de ${total} profes evaluados`;
  DATA[grupoActual].profes.forEach((p,i)=>{
    let ini=p[0].split(' ').map(w=>w[0]).slice(0,2).join('');
    let ya=respuestas[i];
    let d=document.createElement('div');
    if(ya){
      d.className='teacher bloqueado';
      d.onclick=()=>alert("Ya evaluaste a "+p[0]+". No puedes volver a evaluarlo. Promedio que le pusiste: "+ya.promedio+" / 5");
      d.innerHTML=`<div class="avatar ok">✓</div><div style="flex:1"><b>${p[0]}</b><br><span class="muted">${p[1]}</span><br><span class="pill">🔒 YA EVALUADO • Promedio: ${ya.promedio} / 5 • No se puede repetir</span></div><span>🔒</span>`;
    }else{
      d.className='teacher';
      d.onclick=()=>abrirEval(i);
      d.innerHTML=`<div class="avatar">${ini}</div><div style="flex:1"><b>${p[0]}</b><br><span class="muted">${p[1]}</span><br><span class="pill">⏳ Falta evaluar - Dale click</span></div><span>→</span>`;
    }
    list.appendChild(d);
  });
}
function abrirEval(i){
  if(respuestas[i]){alert("Este profe ya fue evaluado, no se puede repetir.");renderProfes();ir('pantalla-profes');return}
  profeActual=i;temp={op:[],ab:[]};
  const p=DATA[grupoActual].profes[i];
  document.getElementById('headerProfe').innerHTML=`<span class="pill">${grupoActual}</span><h2 style="margin:8px 0 4px">${p[0]}</h2><p class="muted">${p[1]}</p><p style="margin-top:8px"><b>Califica del 1 al 5:</b> 1 = Nunca / Muy mal • 5 = Siempre / Excelente</p>`;
  let h="";
  P10.forEach((q,qi)=>{h+=`<div class="q"><b>${qi+1}. ${q}</b><div class="opts">${[1,2,3,4,5].map(n=>`<button type="button" onclick="setOp(${qi},${n},this)">⭐ ${n}</button>`).join('')}</div></div>`});
  h+=`<h3 style="margin-top:10px">Preguntas abiertas - escribe con tus palabras</h3>`;
  P5.forEach((q,qi)=>{h+=`<label>${qi+11}. ${q}</label><textarea oninput="temp.ab[${qi}]=this.value" placeholder="Escribe aquí..."></textarea>`});
  document.getElementById('preguntas').innerHTML=h;
  document.getElementById('comentFinal').value="";
  ir('pantalla-eval');
}
function setOp(qi,n,btn){
  temp.op[qi]=n;
  btn.parentElement.querySelectorAll('button').forEach(b=>b.classList.remove('on'));
  btn.classList.add('on');
}
function guardarEval(){
  if(respuestas[profeActual]){alert("Este profe ya fue evaluado, no se puede guardar dos veces.");renderProfes();ir('pantalla-profes');return}
  if(temp.op.filter(Boolean).length<10){alert("Te faltan preguntas de opción múltiple, contesta las 10 para guardar.");return}
  let prom=(temp.op.reduce((a,b)=>a+b,0)/10).toFixed(1);
  respuestas[profeActual]={promedio:prom,op:temp.op,ab:temp.ab,coment:document.getElementById('comentFinal').value};
  alert("¡Guardado! Este profe ya quedó bloqueado, no lo puedes volver a evaluar. Promedio: "+prom+" / 5");
  renderProfes();ir('pantalla-profes');
}
function verResumen(){
  const total=DATA[grupoActual].profes.length; const hechas=Object.keys(respuestas).length;
  if(hechas===0){alert("Primero evalúa al menos a un profe.");return}
  document.getElementById('nombreResumen').textContent=document.getElementById('alumno').value||"alumno";
  let sum=0;let det="";
  Object.keys(respuestas).forEach(k=>{
    let p=DATA[grupoActual].profes[k];sum+=parseFloat(respuestas[k].promedio);
    det+=`<div class="teacher bloqueado" style="cursor:default"><div class="avatar ok">✓</div><div style="flex:1"><b>${p[0]}</b><br><span class="muted">${p[1]} • Promedio: <b>${respuestas[k].promedio}/5</b></span><br><span class="muted">${respuestas[k].ab[0]||""}</span></div></div>`;
  });
  document.getElementById('k1').textContent=hechas+"/"+total;
  document.getElementById('k2').textContent=(sum/hechas).toFixed(1);
  document.getElementById('k3').textContent=hechas*15;
  document.getElementById('detalleResumen').innerHTML=`<h3>Grupo: ${grupoActual}</h3>`+det;
  ir('pantalla-resumen');
}