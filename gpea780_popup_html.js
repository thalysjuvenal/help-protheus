/* --- Script � 2005-2009 EC Software --- */
var ua = navigator.userAgent;
var dom = (document.getElementById) ? true : false;
var ie4 = (document.all && !dom) ? true : false;
var ie5_5 = ((ua.indexOf("MSIE 5.5")>=0 || ua.indexOf("MSIE 6")>=0) && ua.indexOf("Opera")<0) ? true : false;
var ns4 = (document.layers && !dom) ? true : false;
var offsxy = 6;
function hmshowPopup(e, txt, stick) {
  var tip = '<table  cellpadding="3" cellspacing="0" style="background-color:#F3F3F3; border:1px solid #4B4E79; border-collapse:collapse;"><tr valign=top><td>'+ txt + '<\/td><\/tr><\/table>';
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
popid_119964522="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Emprego<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Permite alterar as informações relacionadas a vínculos empregatícios do empregador, conforme ítens 1 a 1.19 do formulário Balanço Social.<\/span><\/p>\n\r"
popid_2013497788X="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Custos com pessoal<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Permite alterar os dados relacionados a custos com pessoal.<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Ao confirmar a alteração, o sistema exibe uma tela para definição das regras para o cálculo de custos pessoal, conforme definição do ítem 2 do formulário de Balanço Social.<\/span><\/p>\n\r"
popid_1977169848="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Higiene e segurança<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Permite alterar os dados relacionados a higiene e segurança.<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Ao confirmar a alteração, o sistema exibe uma tela para definição das regras para higiene e segurança, conforme definição do ítem 3 do formulário de Balanço Social.<\/span><\/p>\n\r"
popid_946986449X="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Formação profissional<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Permite alterar os dados relativos à formação profissional.<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Ao confirmar a alteração, o sistema exibe uma tela para inclusão de informações sobre a formação profissional, conforme definição do ítem 4 do formulário de Balanço Social.<\/span><\/p>\n\r"
popid_128447026="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Proteção social complementar<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Permite alterar os dados relativos a encargos de responsabilidade\/participação da empresa no âmbito social, conforme definição do ítem 5 do formulário de Balanço Social.<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Ao alterar dados de proteção social complementar, o sistema apresenta a tela <\/span><span class=\"f_CorpodoTexto\" style=\"font-weight: bold;\">Encargos Proteção Social<\/span><span class=\"f_CorpodoTexto\">,<\/span><span class=\"f_CorpodoTexto\"> para seleção dos encargos. <\/span><\/p>\n\r<div style=\"text-align: justify; text-indent: 0px; padding: 0px 0px 0px 0px; margin: 0px 0px 11px 38px;\"><table cellspacing=\"0\" cellpadding=\"0\" border=\"0\" style=\"border: none; border-spacing:0px; border-collapse: collapse;\">\n\r<tr style=\"text-align:left;vertical-align:top;\">\n\r<td valign=\"top\" style=\"border: solid 1px #4b4e79;\"><p class=\"p_FontedaTabela\"><img src=\"help_button.zoom40.gif\" width=\"24\" height=\"19\" border=\"0\" alt=\"Help_button\"><span class=\"f_FontedaTabela\" style=\"font-style: italic; font-weight: bold;\">Dica:<\/span><\/p>\n\r<p class=\"p_FontedaTabela\"><span class=\"f_FontedaTabela\">Utilize duplo clique para selecionar os encargos.<\/span><\/p>\n\r<\/td>\n\r<\/tr>\n\r<\/table>\n\r<\/div>\n\r"
