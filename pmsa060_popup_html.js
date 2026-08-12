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
popid_447269905="<p style=\"border-color: #4b4e79; border-style: solid; border-width: 1px; border-top: none; border-right: none; border-bottom: none; border-left: none; padding: 5px 5px 5px 5px; margin: 14px -5px 14px 33px;\"><span style=\"font-size: 9pt; font-weight: bold; color: #4b4e79;\">Pasta dados gerais<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Nesta pasta, deve-se informar dados gerais da fase do or&ccedil;amento, como&nbsp; c&oacute;digo, cor de legenda que ser&aacute; apresentada para o or&ccedil;amento nessa fase, mensagem que ser&aacute; apresentada, entre outros dados.<\/span><\/p>\n\r"
popid_1947320443X="<p style=\"border-color: #4b4e79; border-style: solid; border-width: 1px; border-top: none; border-right: none; border-bottom: none; border-left: none; padding: 5px 5px 5px 5px; margin: 14px -5px 14px 33px;\"><span style=\"font-size: 9pt; font-weight: bold; color: #4b4e79;\">Pasta gerenciamento de documentos<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Nesta pasta, deve-se informar se, nesta fase, os documentos do or&ccedil;amento poder&atilde;o ou n&atilde;o ser alterados ou exclu&iacute;dos.<\/span><\/p>\n\r"
popid_864545875X="<p style=\"border-color: #4b4e79; border-style: solid; border-width: 1px; border-top: none; border-right: none; border-bottom: none; border-left: none; padding: 5px 5px 5px 5px; margin: 14px -5px 14px 33px;\"><span style=\"font-size: 9pt; font-weight: bold; color: #4b4e79;\">Pasta gerenciamento de or&ccedil;amentos<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Nesta pasta, deve-se informar quais opera&ccedil;&otilde;es ser&atilde;o permitidas ou proibidas para o or&ccedil;amento, quando ele estiver na fase cadastrada.<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Todos os campos desta pasta s&atilde;o campos obrigat&oacute;rios para a conclus&atilde;o do cadastro, portanto, n&atilde;o podem ser deixados em branco.<\/span><\/p>\n\r"
popid_1283194014="<p style=\"border-color: #4b4e79; border-style: solid; border-width: 1px; border-top: none; border-right: none; border-bottom: none; border-left: none; padding: 5px 5px 5px 5px; margin: 14px -5px 14px 33px;\"><span style=\"font-size: 9pt; font-weight: bold; color: #4b4e79;\">Pasta gerar planejamento<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Nesta pasta, deve-se informar se &eacute; poss&iacute;vel gerar o projeto a partir do or&ccedil;amento que est&aacute; nesta fase.<\/span><\/p>\n\r"
