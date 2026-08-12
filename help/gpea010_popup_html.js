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
popid_1425814257="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Legenda<\/span><\/p>\n\r<p class=\"p_Topicos\"><span class=\"f_Topicos\">A legenda classifica a situação dos funcionários, que podem ser:<\/span><\/p>\n\r<p class=\"p_Topicos\"><img src=\"br_verde.png\" width=\"14\" height=\"14\" border=\"0\" alt=\"br_verde\"><span class=\"f_Topicos\"> - Situação Normal;<\/span><\/p>\n\r<p class=\"p_Topicos\"><img src=\"br_pink.png\" width=\"14\" height=\"14\" border=\"0\" alt=\"br_pink\"><span class=\"f_Topicos\"> - Transferido;<\/span><\/p>\n\r<p class=\"p_Topicos\"><img src=\"br_vermelho.png\" width=\"14\" height=\"14\" border=\"0\" alt=\"br_vermelho\"><span class=\"f_Topicos\"> - Demitido;<\/span><\/p>\n\r<p class=\"p_Topicos\"><img src=\"br_amarelo.png\" width=\"14\" height=\"14\" border=\"0\" alt=\"br_amarelo\"><span class=\"f_Topicos\"> - Afastado;<\/span><\/p>\n\r<p class=\"p_Topicos\"><img src=\"br_azul.png\" width=\"14\" height=\"14\" border=\"0\" alt=\"br_azul\"><span class=\"f_Topicos\"> - Férias.<\/span><\/p>\n\r"
popid_1161674292X="<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\" style=\"font-style: italic;\">Pixel<\/span><span class=\"f_CorpodoTexto\"> é a menor unidade gráfica de uma imagem matricial, e que só pode assumir uma única cor por vez. Ou seja, é o tamanho ou extensão do <\/span><span class=\"f_CorpodoTexto\" style=\"font-style: italic;\">pixel<\/span><span class=\"f_CorpodoTexto\"> que determina o grau de resolução da imagem: quanto menor for aquele, maior será esta.<\/span><\/p>\n\r"
