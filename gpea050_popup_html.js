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
popid_88330948="<p class=\"p_Subtitulo2\"><span class=\"f_Subtitulo2\">Férias Coletivas<\/span><\/p>\n\r<p class=\"p_TextoPopup\"><span class=\"f_TextoPopup\">A partir do campo <\/span><span class=\"f_TextoPopup\" style=\"font-weight: bold;\">Fer. Coletivas<\/span><span class=\"f_TextoPopup\"> (conteúdo <\/span><span class=\"f_TextoPopup\" style=\"font-weight: bold;\">S<\/span><span class=\"f_TextoPopup\"> ou <\/span><span class=\"f_TextoPopup\" style=\"font-weight: bold;\">N<\/span><span class=\"f_TextoPopup\">) vários funcionários, de um mesmo centro de custo por exemplo, poderão ser calculados de uma só vez.<\/span><\/p>\n\r"
popid_1029502857X="<p class=\"p_Subtitulo2\"><span class=\"f_Subtitulo2\">Férias Programadas<\/span><\/p>\n\r<p class=\"p_TextoPopup\"><span class=\"f_TextoPopup\">Após preencher os campos <\/span><span class=\"f_TextoPopup\" style=\"font-weight: bold;\">Ini. 1ª Prog<\/span><span class=\"f_TextoPopup\">., <\/span><span class=\"f_TextoPopup\" style=\"font-weight: bold;\">Ini. 2ª Prog.<\/span><span class=\"f_TextoPopup\"> e <\/span><span class=\"f_TextoPopup\" style=\"font-weight: bold;\">Ini. 3ª Prog.<\/span><span class=\"f_TextoPopup\">, o usuário deve definir os dias de férias e de abono pecuniário, para cada período de gozo. Feito isto, o sistema irá efetuar o cálculo para todos os funcionários a partir das informações cadastradas.<\/span><\/p>\n\r"
popid_153978573X="<p class=\"p_Subtitulo2\"><span class=\"f_Subtitulo2\">Provisão de Férias<\/span><\/p>\n\r<p class=\"p_TextoPopup\"><span class=\"f_TextoPopup\">A partir do campo <\/span><span class=\"f_TextoPopup\" style=\"font-weight: bold;\">Dt. Bas. Fer<\/span><span class=\"f_TextoPopup\"> (data que indica o início do período aquisitivo do funcionário) será &nbsp;calculada a provisão de férias que atualizará este cadastro mês a mês com as informações de dias e faltas de férias vencidas, dias e faltas de férias proporcionais e valor da 1ª parcela do 13º salário.<\/span><\/p>\n\r"
