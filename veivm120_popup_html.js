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
popid_328052018X="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Tipo de Inclus&atilde;o<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Por meio desta op&ccedil;&atilde;o o usu&aacute;rio poder&aacute; escolher o tipo de movimenta&ccedil;&atilde;o a ser realizada, de acordo com o seguinte crit&eacute;rio:<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\" style=\"font-weight: bold;\">Sa&iacute;da por consigna&ccedil;&atilde;o<\/span><span class=\"f_CorpodoTexto\"> -&gt; Esta op&ccedil;&atilde;o permite ao usu&aacute;rio emitir uma nota fiscal de sa&iacute;da do ve&iacute;culo que est&aacute; enviando para consigna&ccedil;&atilde;o.<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\" style=\"font-weight: bold;\">Retorno da entrada por consigna&ccedil;&atilde;o<\/span><span class=\"f_CorpodoTexto\"> -&gt; Esta op&ccedil;&atilde;o possibilita ao usu&aacute;rio realizar a opera&ccedil;&atilde;o de retorno de um ve&iacute;culo, de terceiros, que se encontra na empresa com a finalidade de ser vendido.<\/span><\/p>\n\r"
popid_82165606="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Tipo de Frete<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Por meio desta op&ccedil;&atilde;o o usu&aacute;rio poder&aacute; escolher o tipo de frete nas sa&iacute;das de ve&iacute;culo.<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Para preencher o tipo de frete, o campo Transportadora tamb&eacute;m deve ser preenchido.<\/span><\/p>\n\r"
