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
popid_226276448X="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Fórmulas<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">As fórmulas facilitam o preenchimento dos valores planejados.<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">O conceito de fórmula do planejamento é controlado pelo campo \"Tipo de fórmula, que define o tratamento desta fórmula no planejamento:<\/span><\/p>\n\r<div style=\"text-align: justify; text-indent: 0px; padding: 0px 0px 0px 0px; margin: 8px 0px 4px 38px;\"><table border=\"0\" cellpadding=\"0\" cellspacing=\"0\" style=\"line-height: normal;\"><tr style=\"vertical-align:baseline\" valign=\"baseline\"><td width=\"19\"><span style=\"font-size: 8pt; font-family: \'Arial Unicode MS\', \'Lucida Sans Unicode\', \'Arial\'; color: #515151;\">&#8226;<\/span><\/td><td><span class=\"f_Topicos\" style=\"font-weight: bold;\">Vigência<\/span><span class=\"f_Topicos\">: &nbsp;executará a fórmula para cada linha da distribuição de entidades, dividindo o valor retornado pelo número de períodos do planejamento. O resultado será gravado nos períodos de planejamento para cada linha.<\/span><\/td><\/tr><\/table><\/div><div style=\"text-align: justify; text-indent: 0px; padding: 0px 0px 0px 0px; margin: 8px 0px 4px 38px;\"><table border=\"0\" cellpadding=\"0\" cellspacing=\"0\" style=\"line-height: normal;\"><tr style=\"vertical-align:baseline\" valign=\"baseline\"><td width=\"19\"><span style=\"font-size: 8pt; font-family: \'Arial Unicode MS\', \'Lucida Sans Unicode\', \'Arial\'; color: #515151;\">&#8226;<\/span><\/td><td><span class=\"f_Topicos\" style=\"font-weight: bold;\">Período<\/span><span class=\"f_Topicos\">: executará a fórmula para cada período de todas as linhas da distribuição de entidades. O valor retornado da fórmula será gravado em todos os períodos da distribuição planejada.<\/span><\/td><\/tr><\/table><\/div>"
popid_1720940477X="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Fórmulas<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">As fórmulas facilitam o preenchimento dos valores planejados.<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">O conceito de fórmula do planejamento será controlado pelo campo \"Tipo de fórmula, que definirá como será tratada esta fórmula no planejamento:<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\" style=\"margin: 0px 0px 11px 62px;\"><span class=\"f_Exemplo\">Vigência:<\/span><span class=\"f_CorpodoTexto\"> &nbsp;Executará a fórmula para cada linha da distribuição de entidades, dividindo o valor retornado pelo número de períodos do planejamento. O resultado será gravado nos períodos de planejamento para cada linha.<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\" style=\"margin: 0px 0px 11px 62px;\"><span class=\"f_Exemplo\">Período<\/span><span class=\"f_CorpodoTexto\">: Executará a fórmula para cada período de todas as linhas da distribuição de entidades. O valor retornado da fórmula será gravado em todos os períodos da distribuição planejada.<\/span><\/p>\n\r"
popid_1125264810="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Fórmulas<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">As fórmulas facilitam o preenchimento dos valores planejados.<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">O conceito de fórmula do planejamento será controlado pelo campo \"Tipo de fórmula, que definirá como será tratada esta fórmula no planejamento:<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\" style=\"margin: 0px 0px 11px 62px;\"><span class=\"f_Exemplo\">Vigência:<\/span><span class=\"f_CorpodoTexto\"> &nbsp;Executará a fórmula para cada linha da distribuição de entidades, dividindo o valor retornado pelo número de períodos do planejamento. O resultado será gravado nos períodos de planejamento para cada linha.<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\" style=\"margin: 0px 0px 11px 62px;\"><span class=\"f_Exemplo\">Período<\/span><span class=\"f_CorpodoTexto\">: Executará a fórmula para cada período de todas as linhas da distribuição de entidades. O valor retornado da fórmula será gravado em todos os períodos da distribuição planejada.<\/span><\/p>\n\r"
