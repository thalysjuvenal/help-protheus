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
popid_43911029X="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Despesas<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Deve-se cadastrar como despesa de uma composi&ccedil;&atilde;o, itens que n&atilde;o podem ter seus valores previstos, que n&atilde;o ocorrem com grande freq&uuml;&ecirc;ncia ou que, por algum motivo, n&atilde;o seja interessante informar no Cadastro de Produtos.<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">O campo &quot;Tipo Despesa&quot; pode ser preenchido atrav&eacute;s da tecla F3, acessando a tabela AE3 - Despesas da Composi&ccedil;&atilde;o. Esta tabela &eacute; preenchida com alguns exemplos de despesas. A utiliza&ccedil;&atilde;o da tabela &eacute; facultativa.<\/span><\/p>\n\r<p style=\"margin: 14px 0px 14px 0px;\"><span style=\"font-size: 12pt; font-family: \'Times New Roman\'; color: #000000;\">&nbsp;<\/span><\/p>\n\r"
popid_1244081698="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Itens<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Na pasta &quot;Itens&quot; deve-se informar os produtos contidos em cada composi&ccedil;&atilde;o, bem como as respectivas quantidades utilizadas.<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">A m&atilde;o-de-obra utilizada na composi&ccedil;&atilde;o, previamente informada no Cadastro de Produtos, tamb&eacute;m deve ser informada como um item da composi&ccedil;&atilde;o.<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Al&eacute;m de produtos e m&atilde;o-de-obra, deve ser considerado um item da composi&ccedil;&atilde;o qualquer servi&ccedil;o terceirizado utilizado.<\/span><\/p>\n\r"
popid_610456869="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Sub-Composi&ccedil;&otilde;es<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Nesta pasta, &eacute; poss&iacute;vel cadastrar outras composi&ccedil;&otilde;es como itens da composi&ccedil;&atilde;o que est&aacute; sendo cadastrada. No nosso exemplo, o item &quot;Acabamento&quot; &eacute; composto por massa fina, lixa e esp&aacute;tula.<\/span><\/p>\n\r"
