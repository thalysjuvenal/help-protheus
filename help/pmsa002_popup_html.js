/* --- Script © 2005-2007 EC Software --- */
var ua = navigator.userAgent;
var dom = (document.getElementById) ? true : false;
var ie4 = (document.all && !dom) ? true : false;
var ie5_5 = ((ua.indexOf("MSIE 5.5")>=0 || ua.indexOf("MSIE 6")>=0) && ua.indexOf("Opera")<0) ? true : false;
var ns4 = (document.layers && !dom) ? true : false;
var offsxy = 6;
function hmshowPopup(e, txt, stick) {
  var tip = '<table  border="1" cellpadding="3" cellspacing="0" bgcolor="#F3F3F3" style="{border-width:1px; border-color:#4B4E79; border-collapse:collapse;}"><tr valign=top><td>'+ txt + '<\/td><\/tr><\/table>';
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
popid_1642030024X="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">CSV<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">CSV <\/span><span class=\"f_CorpodoTexto\">&eacute;<\/span><span class=\"f_CorpodoTexto\"> o formato de arquivo de valores separados por v<\/span><span class=\"f_CorpodoTexto\">&iacute;<\/span><span class=\"f_CorpodoTexto\">rgula. <\/span><span class=\"f_CorpodoTexto\">&Eacute;<\/span><span class=\"f_CorpodoTexto\"> um formato de texto em ASCII baseado em registros no qual cada campo de um registro de tarefa ou recurso <\/span><span class=\"f_CorpodoTexto\">&eacute;<\/span><span class=\"f_CorpodoTexto\"> separado por um caractere separador de lista, geralmente uma v<\/span><span class=\"f_CorpodoTexto\">&iacute;<\/span><span class=\"f_CorpodoTexto\">rgula ou um ponto e v<\/span><span class=\"f_CorpodoTexto\">&iacute;<\/span><span class=\"f_CorpodoTexto\">rgula.<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Cada registro de tarefa ou de recurso termina com um caractere de retorno de carro e alimenta<\/span><span class=\"f_CorpodoTexto\">&ccedil;&atilde;<\/span><span class=\"f_CorpodoTexto\">o de linha.<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Este <\/span><span class=\"f_CorpodoTexto\">&eacute;<\/span><span class=\"f_CorpodoTexto\"> um formato e texto gen<\/span><span class=\"f_CorpodoTexto\">&eacute;<\/span><span class=\"f_CorpodoTexto\">rico usado com processadores de texto e outros programas. Usa a extens<\/span><span class=\"f_CorpodoTexto\">&atilde;<\/span><span class=\"f_CorpodoTexto\">o .csv e <\/span><span class=\"f_CorpodoTexto\">&eacute;<\/span><span class=\"f_CorpodoTexto\"> delimitado por v<\/span><span class=\"f_CorpodoTexto\">&iacute;<\/span><span class=\"f_CorpodoTexto\">rgula, onde os valores s<\/span><span class=\"f_CorpodoTexto\">&atilde;<\/span><span class=\"f_CorpodoTexto\">o separados pelo separador de lista do sistema. <\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Pode-se exportar dados de campos de uma <\/span><span class=\"f_CorpodoTexto\">&uacute;<\/span><span class=\"f_CorpodoTexto\">nica tabela do MSProject<\/span><span class=\"f_CorpodoTexto\">&reg;<\/span><span class=\"f_CorpodoTexto\"> para este formato, mas n<\/span><span class=\"f_CorpodoTexto\">&atilde;<\/span><span class=\"f_CorpodoTexto\">o o projeto inteiro.<\/span><\/p>\n\r"
