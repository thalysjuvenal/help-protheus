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
popid_193391468="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Seq&uuml;encial<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">A exibi&ccedil;&atilde;o seq&uuml;encial relaciona as alternativas de respostas de forma seq&uuml;encial. &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;  <\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Neste tipo de exibi&ccedil;&atilde;o &eacute; poss&iacute;vel estipular um limite de sele&ccedil;&atilde;o, n&atilde;o permitindo selecionar respostas a mais.<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\" style=\"text-align: center;\"><span class=\"f_ImageCaption\">&nbsp;<\/span><\/p>\n\r"
popid_452823603X="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Linhas<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">A exibi&ccedil;&atilde;o de alternativas e linhas, relaciona as op&ccedil;&otilde;es de resposta em linhas paralelas, uma abaixo da outra.<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Neste tipo de exibi&ccedil;&atilde;o pode-se definir se poder&aacute; repetir respostas e tamb&eacute;m delimitar o n&uacute;mero de sele&ccedil;&otilde;es.<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\" style=\"text-align: center;\"><span class=\"f_ImageCaption\">&nbsp;<\/span><\/p>\n\r"
popid_1821998903="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Colunas<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">As respostas em colunas permite informar as alternativas em colunas, considerando-se a <\/span><span class=\"f_CorpodoTexto\"><a href=\"javascript:void(0);\" onclick=\"return hmshowPopup(event, popid_453066939X, true);\" class=\"popuplink\">Escala de Likert<\/a><\/span><span class=\"f_CorpodoTexto\">.<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Este tipo de quest&atilde;o n&atilde;o permite repeti&ccedil;&atilde;o de resposta para as alternativas.<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\" style=\"text-align: center;\"><span class=\"f_ImageCaption\">&nbsp;<\/span><\/p>\n\r"
popid_611480826X="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Complemento de Alternativas<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Tanto no tipo de quest&atilde;o &quot;&uacute;nica escolha&quot; como no &quot;m&uacute;ltipla escolha&quot; pode ser agregado &agrave; alternativa um complemento, contanto que a exibi&ccedil;&atilde;o n&atilde;o seja efetuada em linhas. Assim temos:<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">&Eacute; poss&iacute;vel delimitar o n&uacute;mero de caracteres poss&iacute;vel para digita&ccedil;&atilde;o no complemento, lembrando que o contador, neste caso, n&atilde;o &eacute; exibido.<\/span><\/p>\n\r"
popid_1033765993X="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Observa&ccedil;&atilde;o de Quest&otilde;es<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Permite a inclus&atilde;o de uma observa&ccedil;&atilde;o, exceto para as quest&otilde;es do tipo &quot;dissertativa&quot;. Esta observa&ccedil;&atilde;o poder&aacute; ser feita para solicitar uma justificativa ou coment&aacute;rios sobre as respostas selecionadas. <\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">No exemplo a seguir, na quest&atilde;o do tipo &quot;&uacute;nica escolha&quot; exibida em linhas, foi disponibilizada a &aacute;rea de observa&ccedil;&atilde;o &quot;Descreva outros&quot; em seu cadastro. Desta forma, o sistema apresenta uma caixa de texto para que o usu&aacute;rio possa atender &agrave; observa&ccedil;&atilde;o da quest&atilde;o. Para este formato, tamb&eacute;m &eacute; v&aacute;lido o limite de caracteres utilizado nas dissertativas.<\/span><\/p>\n\r<p class=\"p_Exemplo\"><span class=\"f_Exemplo\">Exemplo:<\/span><\/p>\n\r<p class=\"p_ExemploTexto\" style=\"text-align: center;\"><img src=\"gpra030_ambiente_utilizado.jpg\" width=\"32\" height=\"32\" border=\"0\" alt=\"gpra030_ambiente_utilizado\"><\/p>\n\r<p style=\"text-align: center; margin: 11px 0px 0px 56px;\"><span class=\"f_ImageCaption\">&nbsp;<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Neste pr&oacute;ximo exemplo, na quest&atilde;o do tipo &quot;m&uacute;ltipla escolha&quot; seq&uuml;encial, foi adicionada a observa&ccedil;&atilde;o &quot;Coment&aacute;rios&quot;, dessa forma o browser apresenta uma caixa de texto para que se possa comentar a quest&atilde;o. Para este formato tamb&eacute;m &eacute; v&aacute;lido o limite de caracteres utilizado nas dissertativas.<\/span><\/p>\n\r<p class=\"p_Exemplo\"><span class=\"f_Exemplo\">Exemplo:<\/span><\/p>\n\r<p class=\"p_ExemploTexto\" style=\"text-align: center;\"><img src=\"gpra030_atividade_comentarios.jpg\" width=\"32\" height=\"32\" border=\"0\" alt=\"gpra030_atividade_comentarios\"><\/p>\n\r"
popid_453066939X="<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">&nbsp;<\/span><\/p>\n\r<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Escala Likert<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">A<\/span><span class=\"f_CorpodoTexto\"> Escala de Likert<\/span><span class=\"f_CorpodoTexto\"> &eacute; um instrumento constru&iacute;do para indicar quantidades diferentes de algum atributo ou propriedade.<\/span><\/p>\n\r"
