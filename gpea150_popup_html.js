/* --- Script � 2005-2010 EC Software --- */
var ua = navigator.userAgent;
var dom = (document.getElementById) ? true : false;
var ie4 = (document.all && !dom) ? true : false;
var ie5_5 = ((ua.indexOf("MSIE 5.5")>=0 || ua.indexOf("MSIE 6")>=0) && ua.indexOf("Opera")<0) ? true : false;
var ns4 = (document.layers && !dom) ? true : false;
var offsxy = 6;
function hmshowPopup(e, txt, stick) {
  var tip = '<table  cellpadding="3" cellspacing="0" style="background-color:#F3F3F3; border:1px solid #4B4E79; border-collapse:collapse;"><tr valign=top><td>'+ txt + '<\/td><\/tr><\/table>';
  var tooltip = atooltip();
  e = e?e:window.event;
  var mx = ns4 ? e.PageX : e.clientX;
  var my = ns4 ? e.PageY : e.clientY;
  var obj   = (window.document.compatMode && window.document.compatMode == "CSS1Compat") ? window.document.documentElement : window.document.body;
  var bodyl = (window.pageXOffset) ? window.pageXOffset : obj.scrollLeft;
  var bodyt = (window.pageYOffset) ? window.pageYOffset : obj.scrollTop;
  var bodyw = (window.innerWidth)  ? window.innerWidth  : obj.offsetWidth;
  if (ns4) {
    tooltip.document.write(tip);
    tooltip.document.close();
    if ((mx + offsxy + bodyl + tooltip.width) > bodyw) { mx = bodyw - offsxy - bodyl - tooltip.width; if (mx < 0) mx = 0; }
    tooltip.left = mx + offsxy + bodyl;
    tooltip.top = my + offsxy + bodyt;
  }
  else {
    tooltip.innerHTML = tip;
    if (tooltip.offsetWidth) if ((mx + offsxy + bodyl + tooltip.offsetWidth) > bodyw) { mx = bodyw - offsxy - bodyl - tooltip.offsetWidth; if (mx < 0) mx = 0; }
    tooltip.style.left = (mx + offsxy + bodyl)+"px";
    tooltip.style.top  = (my + offsxy + bodyt)+"px";
  }
  with(tooltip) { ns4 ? visibility="show" : style.visibility="visible" }
  if (stick) document.onmouseup = hmhidePopup;
}
function hmhidePopup() {
  var tooltip = atooltip();
  ns4 ? tooltip.visibility="hide" : tooltip.style.visibility="hidden";
}
function atooltip(){
 return ns4 ? document.hmpopupDiv : ie4 ? document.all.hmpopupDiv : document.getElementById('hmpopupDiv')
}
popid_226678412="<p class=\"p_CodeExample\"><span class=\"f_CodeExample\">Administração&nbsp;Nacional&nbsp;de&nbsp;Seguro&nbsp;Social<\/span><\/p>\n\r"
popid_609498929X="<p class=\"p_CodeExample\"><span class=\"f_CodeExample\">Descanso&nbsp;Semanal&nbsp;Remunerado<\/span><\/p>\n\r"
popid_438513224X="<p class=\"p_CodeExample\"><span class=\"f_CodeExample\">Fundo&nbsp;de&nbsp;Garantia&nbsp;por&nbsp;Tempo&nbsp;de&nbsp;Serviço<\/span><\/p>\n\r"
popid_609493510X="<p class=\"p_CodeExample\"><span class=\"f_CodeExample\">Guia&nbsp;de&nbsp;Previdência&nbsp;Social<\/span><\/p>\n\r"
popid_438417152X="<p class=\"p_CodeExample\"><span class=\"f_CodeExample\">Guia&nbsp;de&nbsp;Previdência&nbsp;Social<\/span><\/p>\n\r"
popid_1665417955X="<p class=\"p_CodeExample\"><span class=\"f_CodeExample\">Instituto&nbsp;Nacional&nbsp;de&nbsp;Colonização&nbsp;e&nbsp;Reforma&nbsp;Agrária<\/span><\/p>\n\r"
popid_438261803X="<p class=\"p_CodeExample\"><span class=\"f_CodeExample\">Instituto&nbsp;Nacional&nbsp;do&nbsp;Seguro&nbsp;Social<\/span><\/p>\n\r"
popid_385357661="<p class=\"p_CodeExample\"><span class=\"f_CodeExample\">Imposto&nbsp;de&nbsp;Renda<\/span><\/p>\n\r"
popid_609477513X="<p class=\"p_CodeExample\"><span class=\"f_CodeExample\">Programa&nbsp;de&nbsp;Alimentação&nbsp;do&nbsp;Trabalhador<\/span><\/p>\n\r"
popid_609477170X="<p class=\"p_CodeExample\"><span class=\"f_CodeExample\">Programa&nbsp;de&nbsp;Integração&nbsp;Social<\/span><\/p>\n\r"
popid_437570707X="<p class=\"p_CodeExample\"><span class=\"f_CodeExample\">Relação&nbsp;Anual&nbsp;de&nbsp;Informações&nbsp;Sociais<\/span><\/p>\n\r"
popid_1454259594X="<p class=\"p_CodeExample\"><span class=\"f_CodeExample\">Serviço&nbsp;Brasileiro&nbsp;de&nbsp;Apoio&nbsp;às&nbsp;Micro&nbsp;e&nbsp;Pequenas&nbsp;Empresas<\/span><\/p>\n\r"
popid_1631940333X="<p class=\"p_CodeExample\"><span class=\"f_CodeExample\">Sistema&nbsp;Empresa&nbsp;de&nbsp;Recolhimento&nbsp;do&nbsp;FGTS&nbsp;e&nbsp;Informações&nbsp;à&nbsp;Previdência&nbsp;Social<\/span><\/p>\n\r"
popid_1631925898X="<p class=\"p_CodeExample\"><span class=\"f_CodeExample\">Serviço&nbsp;Nacional&nbsp;de&nbsp;Aprendizagem&nbsp;Comercial<\/span><\/p>\n\r"
popid_1631925892X="<p class=\"p_CodeExample\"><span class=\"f_CodeExample\">Serviço&nbsp;Nacional&nbsp;de&nbsp;Aprendizagem&nbsp;Industrial<\/span><\/p>\n\r"
popid_1631925883X="<p class=\"p_CodeExample\"><span class=\"f_CodeExample\">Serviço&nbsp;Nacional&nbsp;de&nbsp;Aprendizagem&nbsp;Rural<\/span><\/p>\n\r"
popid_1631925881X="<p class=\"p_CodeExample\"><span class=\"f_CodeExample\">Serviço&nbsp;Nacional&nbsp;de&nbsp;Aprendizagem&nbsp;do&nbsp;Transporte<\/span><\/p>\n\r"
popid_437483390X="<p class=\"p_CodeExample\"><span class=\"f_CodeExample\">Serviço&nbsp;Social&nbsp;do&nbsp;Comércio<\/span><\/p>\n\r"
popid_437483384X="<p class=\"p_CodeExample\"><span class=\"f_CodeExample\">Serviço&nbsp;Social&nbsp;da&nbsp;Indústria<\/span><\/p>\n\r"
popid_437483373X="<p class=\"p_CodeExample\"><span class=\"f_CodeExample\">Serviço&nbsp;Social&nbsp;do&nbsp;Transporte<\/span><\/p>\n\r"
popid_1778118455X="<p class=\"p_CodeExample\"><span class=\"f_CodeExample\">Sistema&nbsp;Integrado&nbsp;de&nbsp;Pagamento&nbsp;de&nbsp;Impostos&nbsp;e&nbsp;Contribuições&nbsp;das&nbsp;Microempresas&nbsp;e&nbsp;das&nbsp;Empresas&nbsp;de&nbsp;Pequeno&nbsp;Porte<\/span><\/p>\n\r"
