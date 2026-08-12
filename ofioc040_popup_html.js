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
popid_567662648="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Kits<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Nesta parte da tela ser&atilde;o exibidos todos os Kits existentes para comercializa&ccedil;&atilde;o. Ser&atilde;o exibidas as seguintes informa&ccedil;&otilde;es:<\/span><\/p>\n\r<p class=\"p_Topicos\" style=\"text-indent: 0px;\"><span class=\"f_Topicos\">Grupo - Grupo do Kit<\/span><\/p>\n\r<p class=\"p_Topicos\" style=\"text-indent: 0px;\"><span class=\"f_Topicos\">C&oacute;digo - C&oacute;digo do Kit<\/span><\/p>\n\r<p class=\"p_Topicos\" style=\"text-indent: 0px;\"><span class=\"f_Topicos\">Descri&ccedil;&atilde;o - Descri&ccedil;&atilde;o do Kit<\/span><\/p>\n\r<p class=\"p_Topicos\" style=\"text-indent: 0px;\"><span class=\"f_Topicos\">Valor unit&aacute;rio - Valor unit&aacute;rio do Kit<\/span><\/p>\n\r<p class=\"p_Topicos\" style=\"text-indent: 0px;\"><span class=\"f_Topicos\">Valor calculado - Soma dos valores unit&aacute;rios de cada item da composi&ccedil;&atilde;o do Kit<\/span><\/p>\n\r<p class=\"p_Topicos\" style=\"text-indent: 0px;\"><span class=\"f_Topicos\">Dispon&iacute;vel - Quantidade dispon&iacute;vel para comercializa&ccedil;&atilde;o do Kit. Essa quantidade &eacute; atribu&iacute;da, levando-se em considera&ccedil;&atilde;o a menor quantidade dos itens que comp&otilde;e o Kit.<\/span><\/p>\n\r"
popid_1288571683="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Itens Correlatos\/Mandat&oacute;rios<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Nesta parte da tela de consulta, o usu&aacute;rio poder&aacute; visualizar todos os itens correlatos e mandat&oacute;rios, dispon&iacute;veis para comercializa&ccedil;&atilde;o. Ser&atilde;o exibidas as seguintes informa&ccedil;&otilde;es:<\/span><\/p>\n\r<p class=\"p_Topicos\" style=\"text-indent: -1px;\"><span class=\"f_Topicos\">Grupo - Grupo do item consultado.<\/span><\/p>\n\r<p class=\"p_Topicos\" style=\"text-indent: -1px;\"><span class=\"f_Topicos\">C&oacute;digo - C&oacute;digo do item consultado.<\/span><\/p>\n\r<p class=\"p_Topicos\" style=\"text-indent: -1px;\"><span class=\"f_Topicos\">Descri&ccedil;&atilde;o - Descri&ccedil;&atilde;o do item consultado.<\/span><\/p>\n\r<p class=\"p_Topicos\" style=\"text-indent: -1px;\"><span class=\"f_Topicos\">Quantidade - Quantidade do item consultado.<\/span><\/p>\n\r<p class=\"p_Topicos\" style=\"text-indent: -1px;\"><span class=\"f_Topicos\">Valor unit&aacute;rio - Valor do item consultado, para venda unit&aacute;ria.<\/span><\/p>\n\r<p class=\"p_Topicos\" style=\"text-indent: -1px;\"><span class=\"f_Topicos\">Valor total - Valor unit&aacute;rio multiplicado pela quantidade de itens. Se o item fizer parte da composi&ccedil;&atilde;o de um kit e se a quantidade utilizada for maior do que um.<\/span><\/p>\n\r<p class=\"p_Topicos\" style=\"text-indent: -1px;\"><span class=\"f_Topicos\">Estoque atual - Saldo atual do item no estoque.<\/span><\/p>\n\r"
popid_1275946542X="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Mandat&oacute;rios<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">&Eacute; o tipo de item que tem sua utiliza&ccedil;&atilde;o obrigat&oacute;ria dentro de um kit de produtos. Quando o item for mandat&oacute;rio, o sistema exibira um indicativo atrav&eacute;s da cor azul, na visualiza&ccedil;&atilde;o.<\/span><\/p>\n\r"
popid_908602871X="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Correlatos<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">&Eacute; o tipo de item que tem sua utiliza&ccedil;&atilde;o relacionada &agrave; um item <a href=\"javascript:void(0);\" onclick=\"return hmshowPopup(event, popid_1275946542X, true);\" class=\"popuplink\">mandat&oacute;rio<\/a>. Quando o item for correlato, o sistema exibir&aacute; essa informa&ccedil;&atilde;o atrav&eacute;s da cor cinza. Ficar&aacute; sob responsabilidade do usu&aacute;rio a utiliza&ccedil;&atilde;o deste tipo de item.<\/span><\/p>\n\r"
