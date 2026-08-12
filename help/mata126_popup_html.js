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
popid_1016494435="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Par&acirc;metros<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Verifique os par&acirc;metros utilizados para a sele&ccedil;&atilde;o dos registros que ser&atilde;o exibidos na aglutina&ccedil;&atilde;o de SC\'s:<\/span><\/p>\n\r<p class=\"p_ExemploTopico\"><span class=\"f_ExemploTopico\">De Solicita&ccedil;&atilde;o \/ At&eacute; Solicita&ccedil;&atilde;o<\/span><\/p>\n\r<p class=\"p_Conttopicos\"><span class=\"f_Conttopicos\">Informe o intervalo de SC\'s a ser considerado para a aglutina&ccedil;&atilde;o.<\/span><\/p>\n\r<p class=\"p_ExemploTopico\"><span class=\"f_ExemploTopico\">De Dt. Entrega \/ At&eacute; Dt. Entrega<\/span><\/p>\n\r<p class=\"p_Conttopicos\"><span class=\"f_Conttopicos\">Informe o intervalo da data de entrega a ser considerado para a aglutina&ccedil;&atilde;o. <\/span><\/p>\n\r<p class=\"p_ExemploTopico\"><span class=\"f_ExemploTopico\">De Armaz&eacute;m \/ At&eacute; Armaz&eacute;m<\/span><\/p>\n\r<p class=\"p_Conttopicos\"><span class=\"f_Conttopicos\">Informe o intervalo dos armaz&eacute;ns.<\/span><\/p>\n\r<p class=\"p_ExemploTopico\"><span class=\"f_ExemploTopico\">De Produto \/ At&eacute; Produto<\/span><\/p>\n\r<p class=\"p_Conttopicos\"><span class=\"f_Conttopicos\">Informe o intervalo dos produtos a ser considerado para a filtragem.<\/span><\/p>\n\r<p class=\"p_ExemploTopico\"><span class=\"f_ExemploTopico\">Grupo de \/ Grupo at&eacute;<\/span><\/p>\n\r<p class=\"p_Conttopicos\"><span class=\"f_Conttopicos\">Informe o intervalo de grupos dos produtos a ser considerado para a filtragem.<\/span><\/p>\n\r<p class=\"p_ExemploTopico\"><span class=\"f_ExemploTopico\">De Tipo \/ At&eacute; Tipo <\/span><\/p>\n\r<p class=\"p_Conttopicos\"><span class=\"f_Conttopicos\">Informe o intervalo dos tipo a ser considerado para a filtragem.<\/span><\/p>\n\r<p class=\"p_ExemploTopico\"><span class=\"f_ExemploTopico\">Considera SC\'s<\/span><\/p>\n\r<p class=\"p_Conttopicos\"><span class=\"f_Conttopicos\">Possibilita selecionar os tipos de Sc\'s que devem ser consideradas, sendo:<\/span><\/p>\n\r<p class=\"p_Conttopicos\"><span class=\"f_Conttopicos\">Firmes: SC\'s liberadas para o pedido de compras. <\/span><\/p>\n\r<p class=\"p_Conttopicos\"><span class=\"f_Conttopicos\">Previstas: SC\'s que ainda n&atilde;o devem ser liberadas para o pedido de compras.<\/span><\/p>\n\r<p class=\"p_Conttopicos\"><span class=\"f_Conttopicos\">Ambas: SC\'s Firmes e Previstas.<\/span><\/p>\n\r<div style=\"text-align: justify; text-indent: 0px; padding: 0px 0px 0px 0px; margin: 11px 0px 11px 38px;\"><table cellspacing=\"0\" cellpadding=\"0\" border=\"0\" style=\"border: none; border-spacing:0px; border-collapse: collapse;\">\n\r<tr style=\"text-align:left;vertical-align:top;\">\n\r<td valign=\"top\" style=\"height:77px; border: solid 1px #4b4e79;\"><p class=\"p_FontedaTabela\"><img src=\"help_button.zoom40.gif\" width=\"24\" height=\"19\" border=\"0\" alt=\"Help_button\"><span class=\"f_FontedaTabela\" style=\"font-style: italic; font-weight: bold;\">Dica<\/span><span class=\"f_FontedaTabela\">:<\/span><\/p>\n\r<p class=\"p_FontedaTabela\"><span class=\"f_FontedaTabela\">Quando n&atilde;o necessitar de nenhum filtro, preencha totalmente os campos: &quot;De&quot; = branco e &quot;At&eacute;&quot; = zzz (quando se tratar de campo caracter), ou &nbsp;&quot;De&quot; = 000 e &quot;At&eacute;&quot; = 999 (quando se tratar de campo num&eacute;rico) .<\/span><\/p>\n\r<\/td>\n\r<\/tr>\n\r<\/table>\n\r<\/div>\n\r"
