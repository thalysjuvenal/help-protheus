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
popid_1980849658="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Remito de Beneficiamento<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Trata-se do remito enviado para um fornecedor por motivo de uma contrata&ccedil;&atilde;o de servi&ccedil;os de beneficiamento de mercadoria.<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Esse remito aumentar&aacute; o saldo de mercadorias em poder de terceiros e esse saldo ser&aacute; diminu&iacute;do (baixado) quando for recebida a mercadoria beneficiada, por meio de <\/span><span class=\"f_CorpodoTexto\" style=\"font-weight: bold;\">Notas Fiscais de Entrada<\/span><span class=\"f_CorpodoTexto\"> ou de <\/span><span class=\"f_CorpodoTexto\" style=\"font-weight: bold;\">Remitos de Entrada<\/span><span class=\"f_CorpodoTexto\">.  <\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Esta amarra&ccedil;&atilde;o &eacute; feita por meio da op&ccedil;ao &quot;Devolu&ccedil;&atilde;o\/Beneficiamento&quot; constante em <\/span><span class=\"f_CorpodoTexto\" style=\"font-weight: bold;\">&quot;NF de Entrada&quot;<\/span><span class=\"f_CorpodoTexto\"> e<\/span><span class=\"f_CorpodoTexto\"> &quot;<\/span><span class=\"f_CorpodoTexto\" style=\"font-weight: bold;\">Remito de Entrada&quot;<\/span><\/p>\n\r"
