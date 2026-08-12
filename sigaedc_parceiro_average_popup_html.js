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
popid_260204954="<p>&nbsp;<\/p>\n\r<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\" style=\"font-weight: normal;\">MV_EMPEXP<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Indica que h<\/span><span class=\"f_CorpodoTexto\">&aacute;<\/span><span class=\"f_CorpodoTexto\"> 2 arquivos fisicamente separados (1 empresa para importa<\/span><span class=\"f_CorpodoTexto\">&ccedil;&atilde;<\/span><span class=\"f_CorpodoTexto\">o e outra empresa com dados separados de exporta<\/span><span class=\"f_CorpodoTexto\">&ccedil;&atilde;<\/span><span class=\"f_CorpodoTexto\">o).O conte<\/span><span class=\"f_CorpodoTexto\">&uacute;<\/span><span class=\"f_CorpodoTexto\">do deste par<\/span><span class=\"f_CorpodoTexto\">&acirc;<\/span><span class=\"f_CorpodoTexto\">metro devera indicar o numero da empresa de exporta<\/span><span class=\"f_CorpodoTexto\">&ccedil;&atilde;<\/span><span class=\"f_CorpodoTexto\">o para o drawback, relacionado a abertura do arquivo de exporta<\/span><span class=\"f_CorpodoTexto\">&ccedil;&atilde;<\/span><span class=\"f_CorpodoTexto\">o com o prefixo da tabela.<\/span><\/p>\n\r<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">&nbsp;<\/span><\/p>\n\r"
popid_1570074871="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\" style=\"font-weight: normal;\">MV_NIVALT<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Define se a estrutura teve ou nao alteracoes. Informar: S -&gt; Sim ou N -&gt; Nao.&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <\/span><\/p>\n\r<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\" style=\"font-weight: normal;\">&nbsp;<\/span><\/p>\n\r"
popid_1845242065X="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\" style=\"font-weight: normal;\">MV_NEGESTR<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Permite incluir itens negativos na estrutura , sendo que estes itens gerar&atilde;o devolu&ccedil;&otilde;es no arquivo de movimentos nos modulos de Estoque\/PCP.&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <\/span><\/p>\n\r<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\" style=\"font-weight: normal;\">&nbsp;<\/span><\/p>\n\r<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">&nbsp;<\/span><\/p>\n\r"
popid_1204579791="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\" style=\"font-weight: normal;\">MV_TPHR<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Define a unidade padr&atilde;o para tempos utilizados pelo sistema de PCP e ESTOQUE. O tipo de hora pode&nbsp; ser &quot;N&quot; -&gt; Normal ou &quot;C&quot; -&gt; Centesimal.&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <\/span><\/p>\n\r"
popid_784449077="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\" style=\"font-weight: normal;\">MV_UNIDMOD<\/span><\/p>\n\r<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_CorpodoTexto\">Unidade de medida da m&atilde;o de obra na&nbsp; estrutura&nbsp; do produto. H = Horas por pe&ccedil;a, P = Pe&ccedil;as por hora.&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <\/span><span class=\"f_Heading1\" style=\"font-weight: normal;\"> &nbsp; <\/span><\/p>\n\r<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">&nbsp;<\/span><\/p>\n\r"
popid_393220165="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\" style=\"font-weight: normal;\">MV_FILEXP<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Indica que h<\/span><span class=\"f_CorpodoTexto\">&aacute;<\/span><span class=\"f_CorpodoTexto\"> 2 arquivos f<\/span><span class=\"f_CorpodoTexto\">&iacute;<\/span><span class=\"f_CorpodoTexto\">sica e\/ou logicamente separados (1 empresa para importa<\/span><span class=\"f_CorpodoTexto\">&ccedil;&atilde;<\/span><span class=\"f_CorpodoTexto\">o e outra empresa com dados separados de exporta<\/span><span class=\"f_CorpodoTexto\">&ccedil;&atilde;<\/span><span class=\"f_CorpodoTexto\">o).O conte<\/span><span class=\"f_CorpodoTexto\">&uacute;<\/span><span class=\"f_CorpodoTexto\">do deste par<\/span><span class=\"f_CorpodoTexto\">&acirc;<\/span><span class=\"f_CorpodoTexto\">metro devera indicar o numero da filial de exporta<\/span><span class=\"f_CorpodoTexto\">&ccedil;&atilde;<\/span><span class=\"f_CorpodoTexto\">o para o drawback, relacionado a localiza<\/span><span class=\"f_CorpodoTexto\">&ccedil;&atilde;<\/span><span class=\"f_CorpodoTexto\">o dos dados para o campo filial gravado nas tabelas.<\/span><\/p>\n\r"
popid_432553310="<p>&nbsp;<\/p>\n\r<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\" style=\"font-weight: normal;\">MV_ATUTX<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Se .T. (True) atualiza o cadastro ECB (Taxas do Sigaeco).<\/span><\/p>\n\r<p>&nbsp;<\/p>\n\r<p>&nbsp;<\/p>\n\r"
