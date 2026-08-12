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
popid_67986476X="<p class=\"p_Subtítulo2\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Subtítulo2\">Exce&ccedil;&atilde;o para todos os recursos em todos os projetos<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">A exce&ccedil;&atilde;o ser&aacute; v&aacute;lida para o todos os recursos em qualquer projeto.<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Para criar esta exce&ccedil;&atilde;o os campos &quot;Recurso&quot; e &quot;Projeto&quot; devem permanecer em branco.<\/span><\/p>\n\r"
popid_1933687301="<p class=\"p_Subtítulo2\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Subtítulo2\">Exce&ccedil;&atilde;o para um projeto<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">A exce&ccedil;&atilde;o ser&aacute; v&aacute;lida para qualquer recurso dentro do projeto.<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Para criar esta exce&ccedil;&atilde;o deve-se preencher apenas o campo &quot;Projeto&quot;.<\/span><\/p>\n\r"
popid_259725289X="<p class=\"p_Subtítulo2\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Subtítulo2\">Exce&ccedil;&atilde;o para um recurso<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">A exce&ccedil;&atilde;o ser&aacute; v&aacute;lida para o recurso informado em qualquer projeto.<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Para criar esta exce&ccedil;&atilde;o deve-se preencher apenas o campo &quot;Recurso&quot;.<\/span><\/p>\n\r"
popid_869890514="<p class=\"p_Subtítulo2\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Subtítulo2\">Exce&ccedil;&atilde;o para um recurso em um projeto espec&iacute;fico<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">A exce&ccedil;&atilde;o ser&aacute; v&aacute;lida para o recurso apenas no projeto informado.<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Para criar esta exce&ccedil;&atilde;o deve-se preencher os campos &quot;Recurso&quot; e &quot;Projeto&quot;.<\/span><\/p>\n\r"
