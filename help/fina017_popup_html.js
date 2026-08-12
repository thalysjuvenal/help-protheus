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
popid_735545738X="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">&Iacute;ndices Financeiros<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><img src=\"bra.jpg\" width=\"27\" height=\"15\" border=\"0\" alt=\"bra\"><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Esta rotina efetua o cadastro dos &iacute;ndices financeiros a serem utilizados como taxa de desconto para o ajuste a valor presente.<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">O Valor Presente &eacute; a estimativa do valor corrente de um fluxo de caixa futuro, no curso normal das opera&ccedil;&otilde;es da entidade.<\/span><\/p>\n\r<p class=\"p_Subtitulo\" style=\"border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Subtitulo\">Procedimentos<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Para incluir &iacute;ndices financeiros:<\/span><\/p>\n\r<div style=\"text-align: justify; text-indent: 0px; padding: 0px 0px 0px 0px; margin: 8px 0px 4px 38px;\"><table border=\"0\" cellpadding=\"0\" cellspacing=\"0\" style=\"line-height: normal;\"><tr style=\"vertical-align:baseline\" valign=\"baseline\"><td width=\"19\"><span style=\"font-size: 8pt; font-family: \'Verdana\'; color: #515151;\">1.<\/span><\/td><td><span class=\"f_Topicos\">Em &Iacute;ndices Financeiros, clique em <\/span><span class=\"f_Topicos\" style=\"font-weight: bold;\">&quot;Incluir&quot;<\/span><span class=\"f_Topicos\">.<\/span><\/td><\/tr><\/table><\/div><p class=\"p_Conttopicos\"><span class=\"f_Conttopicos\">Ser&aacute; apresentada a tela para inclus&atilde;o dos dados.<\/span><\/p>\n\r<div style=\"text-align: justify; text-indent: 0px; padding: 0px 0px 0px 0px; margin: 8px 0px 4px 38px;\"><table border=\"0\" cellpadding=\"0\" cellspacing=\"0\" style=\"line-height: normal;\"><tr style=\"vertical-align:baseline\" valign=\"baseline\"><td width=\"19\"><span style=\"font-size: 8pt; font-family: \'Verdana\'; color: #515151;\">2.<\/span><\/td><td><span class=\"f_Topicos\">Preencha os seguintes campos:<\/span><\/td><\/tr><\/table><\/div><div style=\"text-align: justify; text-indent: 0px; padding: 0px 0px 0px 0px; margin: 8px 0px 4px 57px;\"><table border=\"0\" cellpadding=\"0\" cellspacing=\"0\" style=\"line-height: normal;\"><tr style=\"vertical-align:baseline\" valign=\"baseline\"><td width=\"13\"><span style=\"font-size: 8pt; font-family: \'Arial Unicode MS\', \'Lucida Sans Unicode\', \'Arial\'; color: #515151;\">&#8226;<\/span><\/td><td><span class=\"f_Conttopicos\">&quot;&Iacute;ndice&quot; - c&oacute;digo do &iacute;ndice financeiro.<\/span><\/td><\/tr><\/table><\/div><div style=\"text-align: justify; text-indent: 0px; padding: 0px 0px 0px 0px; margin: 8px 0px 4px 57px;\"><table border=\"0\" cellpadding=\"0\" cellspacing=\"0\" style=\"line-height: normal;\"><tr style=\"vertical-align:baseline\" valign=\"baseline\"><td width=\"13\"><span style=\"font-size: 8pt; font-family: \'Arial Unicode MS\', \'Lucida Sans Unicode\', \'Arial\'; color: #515151;\">&#8226;<\/span><\/td><td><span class=\"f_Conttopicos\">&quot;Descri&ccedil;&atilde;o&quot; - descri&ccedil;&atilde;o do &iacute;ndice financeiro.<\/span><\/td><\/tr><\/table><\/div><div style=\"text-align: justify; text-indent: 0px; padding: 0px 0px 0px 0px; margin: 8px 0px 4px 57px;\"><table border=\"0\" cellpadding=\"0\" cellspacing=\"0\" style=\"line-height: normal;\"><tr style=\"vertical-align:baseline\" valign=\"baseline\"><td width=\"13\"><span style=\"font-size: 8pt; font-family: \'Arial Unicode MS\', \'Lucida Sans Unicode\', \'Arial\'; color: #515151;\">&#8226;<\/span><\/td><td><span class=\"f_Conttopicos\">&quot;Bloqueado&quot; -&nbsp; informe se o &iacute;ndice est&aacute; ou n&atilde;o bloqueado.<\/span><\/td><\/tr><\/table><\/div><div style=\"text-align: justify; text-indent: 0px; padding: 0px 0px 0px 0px; margin: 8px 0px 4px 57px;\"><table border=\"0\" cellpadding=\"0\" cellspacing=\"0\" style=\"line-height: normal;\"><tr style=\"vertical-align:baseline\" valign=\"baseline\"><td width=\"13\"><span style=\"font-size: 8pt; font-family: \'Arial Unicode MS\', \'Lucida Sans Unicode\', \'Arial\'; color: #515151;\">&#8226;<\/span><\/td><td><span class=\"f_Conttopicos\">&quot;Per&iacute;odo&quot; - defina a periodicidade, que pode ser: di&aacute;rio, anual ou mensal.<\/span><\/td><\/tr><\/table><\/div><div style=\"text-align: justify; text-indent: 0px; padding: 0px 0px 0px 0px; margin: 8px 0px 4px 38px;\"><table border=\"0\" cellpadding=\"0\" cellspacing=\"0\" style=\"line-height: normal;\"><tr style=\"vertical-align:baseline\" valign=\"baseline\"><td width=\"19\"><span style=\"font-size: 8pt; font-family: \'Verdana\'; color: #515151;\">3.<\/span><\/td><td><span class=\"f_Topicos\">Confira os dados e confirme.<\/span><\/td><\/tr><\/table><\/div>"
