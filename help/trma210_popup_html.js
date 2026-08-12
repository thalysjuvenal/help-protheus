/* --- Script © 2005 EC Software --- */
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
  var bodyl = (window.pageXOffset) ? window.pageXOffset : document.body.scrollLeft;
  var bodyt = (window.pageYOffset) ? window.pageYOffset : document.body.scrollTop;
  var bodyw = (window.innerWidth)  ? window.innerWidth  : document.body.offsetWidth;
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
popid_446167868X="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Pasta \"Descri&#231;&#227;o da Fun&#231;&#227;o\"<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Nesta pasta devem ser informados os dados principais da fun&#231;&#227;o.<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">O c&#243;digo da fun&#231;&#227;o pode ser escolhido aleatoriamente, entretanto a Classifica&#231;&#227;o Brasileira de Ocupa&#231;&#245;es (CBO), deve ser informada de acordo com a legisla&#231;&#227;o vigente.<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">O CBO, ao ser informado no Cadastro de Funcion&#225;rios junto ao c&#243;digo da fun&#231;&#227;o, ser&#225; de grande utilidade em rotinas como: RAIS, CAGED, no preenchimento do certificado de dispensa do Seguro Desemprego (CD), no preenchimento do contrato de trabalho, etc.<\/span><\/p>\n\r"
popid_667632925="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Pasta \"Cursos\"<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Nesta pasta devem ser relacionados os cursos necess&#225;rios para o exerc&#237;cio da fun&#231;&#227;o, e suas caracter&#237;sticas, tais como:<\/span><\/p>\n\r<div style=\"text-align: justify; text-indent: 0px; padding: 0px 0px 0px 0px; margin: 8px 0px 4px 38px;\"><table border=\"0\" cellpadding=\"0\" cellspacing=\"0\" style=\"line-height: normal;\"><tr style=\"vertical-align:baseline\" valign=\"baseline\"><td width=\"19\"><span style=\"font-size: 8pt; font-family: \'Arial Unicode MS\', \'Lucida Sans Unicode\', \'Arial\'; color: #515151;\">&#8226;<\/span><\/td><td><span class=\"f_Topicos\">N&#250;mero m&#237;nimo de horas exigido para o curso;<\/span><\/td><\/tr><\/table><\/div><div style=\"text-align: justify; text-indent: 0px; padding: 0px 0px 0px 0px; margin: 8px 0px 4px 38px;\"><table border=\"0\" cellpadding=\"0\" cellspacing=\"0\" style=\"line-height: normal;\"><tr style=\"vertical-align:baseline\" valign=\"baseline\"><td width=\"19\"><span style=\"font-size: 8pt; font-family: \'Arial Unicode MS\', \'Lucida Sans Unicode\', \'Arial\'; color: #515151;\">&#8226;<\/span><\/td><td><span class=\"f_Topicos\">Dias de validade - Tempo que o curso ser&#225; considerado, para efeitos de reciclagem, pois alguns cursos podem ter validade maior que outros, que precisam ser refeitos periodicamente;<\/span><\/td><\/tr><\/table><\/div><div style=\"text-align: justify; text-indent: 0px; padding: 0px 0px 0px 0px; margin: 8px 0px 4px 38px;\"><table border=\"0\" cellpadding=\"0\" cellspacing=\"0\" style=\"line-height: normal;\"><tr style=\"vertical-align:baseline\" valign=\"baseline\"><td width=\"19\"><span style=\"font-size: 8pt; font-family: \'Arial Unicode MS\', \'Lucida Sans Unicode\', \'Arial\'; color: #515151;\">&#8226;<\/span><\/td><td><span class=\"f_Topicos\">Nota m&#237;nima exigida no curso para o exerc&#237;cio da fun&#231;&#227;o;<\/span><\/td><\/tr><\/table><\/div><div style=\"text-align: justify; text-indent: 0px; padding: 0px 0px 0px 0px; margin: 8px 0px 4px 38px;\"><table border=\"0\" cellpadding=\"0\" cellspacing=\"0\" style=\"line-height: normal;\"><tr style=\"vertical-align:baseline\" valign=\"baseline\"><td width=\"19\"><span style=\"font-size: 8pt; font-family: \'Arial Unicode MS\', \'Lucida Sans Unicode\', \'Arial\'; color: #515151;\">&#8226;<\/span><\/td><td><span class=\"f_Topicos\">Percentual de freq&#252;&#234;ncia m&#237;nima necess&#225;rio para que o curso tenha validade para a fun&#231;&#227;o.<\/span><\/td><\/tr><\/table><\/div>"
