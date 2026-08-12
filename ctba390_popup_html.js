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
popid_80645910X="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Entidades Or&ccedil;adas<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Nesta &aacute;rea, s&atilde;o informadas as entidades a serem or&ccedil;adas, tais como: conta cont&aacute;bil inicio, conta cont&aacute;bil fim, centro de custo in&iacute;cio, centro de custo fim, item cont&aacute;bil in&iacute;cio, item cont&aacute;bil fim, classe de valor in&iacute;cio, classe de valor fim, etc.<\/span><\/p>\n\r<p class=\"p_Exemplo\"><span class=\"f_Exemplo\">Exemplo:<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Vamos supor que se deseje or&ccedil;ar uma conta e seus centros de custo. Para tal, deve-se informar a conta inicial\/final e centros de custo iniciais\/finais envolvidos.<\/span><\/p>\n\r<div style=\"text-align: justify; text-indent: 0px; padding: 0px 0px 0px 0px; margin: 0px 0px 11px 38px;\"><table cellspacing=\"0\" cellpadding=\"0\" border=\"0\" style=\"border: none; border-spacing:0px; border-collapse: collapse;\">\n\r<tr style=\"text-align:left;vertical-align:top;\">\n\r<td valign=\"top\" style=\"border: solid 1px #4b4e79;\"><p class=\"p_FontedaTabela\"><img src=\"help_button.zoom40.gif\" width=\"24\" height=\"19\" border=\"0\" alt=\"Help_button\"><span class=\"f_FontedaTabela\" style=\"font-style: italic; font-weight: bold;\">Importante:<\/span><\/p>\n\r<p class=\"p_FontedaTabela\" style=\"margin: 4px 8px 4px 32px;\"><span class=\"f_FontedaTabela\">Para or&ccedil;ar somente o centro de custo, n&atilde;o digite as demais entidades<\/span><\/p>\n\r<\/td>\n\r<\/tr>\n\r<\/table>\n\r<\/div>\n\r<p style=\"text-align: justify; line-height: 1.45; margin: 16px 0px 0px 56px;\"><span style=\"font-size: 8pt; font-family: \'Verdana\'; color: #000000;\">&nbsp;<\/span><\/p>\n\r"
popid_1399118432="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Rodap&eacute;<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Apresenta o total do or&ccedil;amento de todas as contas e o total or&ccedil;ado por conta\/per&iacute;odo.<\/span><\/p>\n\r<p style=\"margin: 19px 0px 0px 12px;\"><span style=\"font-family: \'Verdana\'; color: #00468c;\">&nbsp;<\/span><\/p>\n\r<p style=\"margin: 19px 0px 0px 12px;\"><span style=\"font-size: 11pt; font-family: \'Verdana\'; font-weight: bold; color: #0083ae;\">&nbsp;<\/span><\/p>\n\r"
popid_866480745X="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Valores or<\/span><span class=\"f_Heading1\">&ccedil;<\/span><span class=\"f_Heading1\">ados<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Nesta &aacute;rea, s&atilde;o apresentados os per&iacute;odos cadastrados para o calend&aacute;rio escolhido na capa do or&ccedil;amento e devem ser informados os valores or&ccedil;ados para cada linha (data inicio, data fim e valor or&ccedil;ado).<\/span><\/p>\n\r"
