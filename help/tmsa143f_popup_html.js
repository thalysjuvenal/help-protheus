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
popid_709360069="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Atualiza dados das viagens<\/span><\/p>\n\r<p class=\"p_Subtitulo\" style=\"border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Subtitulo\">Para atualizar os dados das viagens:<\/span><\/p>\n\r<div style=\"text-align: justify; text-indent: 0px; padding: 0px 0px 0px 0px; margin: 8px 0px 4px 38px;\"><table border=\"0\" cellpadding=\"0\" cellspacing=\"0\" style=\"line-height: normal;\"><tr style=\"vertical-align:baseline\" valign=\"baseline\"><td width=\"19\"><span style=\"font-size: 8pt; font-family: \'Verdana\'; color: #515151;\">1.<\/span><\/td><td><span class=\"f_Topicos\">O sistema atualiza os dados das viagens apresentadas no gr&aacute;fico.<\/span><\/td><\/tr><\/table><\/div><p style=\"margin: 0px 0px 0px 70px;\"><span style=\"font-size: 8pt; font-family: \'Verdana\'; font-style: italic; color: #0066cc;\">&nbsp;<\/span><\/p>\n\r<p class=\"p_Exemplo\"><span class=\"f_Exemplo\">Exemplo:<\/span><\/p>\n\r<p class=\"p_ExemploTexto\"><span class=\"f_ExemploTexto\">Ao visualizar o gr&aacute;fico a viagem &quot;000001&quot; &eacute; apresentada com o status <\/span><span class=\"f_ExemploTexto\" style=\"font-weight: bold;\">Em tr&acirc;nsito<\/span><span class=\"f_ExemploTexto\">, minutos depois &eacute; registrado no sistema a entrada desta viagem na filial destino, alterando assim o seu status para <\/span><span class=\"f_ExemploTexto\" style=\"font-weight: bold;\">Chegada em filial<\/span><span class=\"f_ExemploTexto\">.<\/span><\/p>\n\r<p class=\"p_ExemploTexto\"><span class=\"f_ExemploTexto\">Neste caso, ao selecionar o bot&atilde;o <\/span><img src=\"reload.png\" width=\"25\" height=\"25\" border=\"0\" alt=\"reload\"><span class=\"f_ExemploTexto\">, o sistema altera o status da viagem de <\/span><span class=\"f_ExemploTexto\" style=\"font-weight: bold;\">Em tr&acirc;nsito<\/span><span class=\"f_ExemploTexto\"> para <\/span><span class=\"f_ExemploTexto\" style=\"font-weight: bold;\">Chegada em filial<\/span><span class=\"f_ExemploTexto\">.<\/span><\/p>\n\r<p style=\"text-align: justify; margin: 0px 0px 13px 13px;\"><span style=\"font-size: 8pt; font-family: \'Verdana\'; color: #000000;\">&nbsp;<\/span><\/p>\n\r"
popid_318476768="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Calend&aacute;rio<\/span><\/p>\n\r<p class=\"p_Subtitulo\" style=\"border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Subtitulo\">Para avan&ccedil;ar ou retroceder calend&aacute;rios:<\/span><\/p>\n\r<div style=\"text-align: justify; text-indent: 0px; padding: 0px 0px 0px 0px; margin: 8px 0px 4px 38px;\"><table border=\"0\" cellpadding=\"0\" cellspacing=\"0\" style=\"line-height: normal;\"><tr style=\"vertical-align:baseline\" valign=\"baseline\"><td width=\"19\"><span style=\"font-size: 8pt; font-family: \'Verdana\'; color: #515151;\">1.<\/span><\/td><td><span class=\"f_Topicos\">O gr&aacute;fico na tela se movimenta, apresentando a varia&ccedil;&atilde;o das informa&ccedil;&otilde;es conforme as datas v&atilde;o sendo alteradas, respectivamente.<\/span><\/td><\/tr><\/table><\/div><p style=\"margin: 27px 0px 19px 12px;\"><span style=\"font-size: 12pt; font-family: \'Verdana\'; font-weight: bold; color: #00468c;\">&nbsp;<\/span><\/p>\n\r"
popid_1726038230X="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Data<\/span><\/p>\n\r<p class=\"p_Subtitulo\" style=\"border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Subtitulo\">Para apresentar datas do gr&aacute;fico:<\/span><\/p>\n\r<div style=\"text-align: justify; text-indent: 0px; padding: 0px 0px 0px 0px; margin: 8px 0px 4px 38px;\"><table border=\"0\" cellpadding=\"0\" cellspacing=\"0\" style=\"line-height: normal;\"><tr style=\"vertical-align:baseline\" valign=\"baseline\"><td width=\"19\"><span style=\"font-size: 8pt; font-family: \'Verdana\'; color: #515151;\">1.<\/span><\/td><td><span class=\"f_Topicos\">As datas do gr&aacute;fico ser&atilde;o alteradas e apresentadas na tela. <\/span><\/td><\/tr><\/table><\/div>"
popid_445165681X="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Imprimir Gr&aacute;fico<\/span><\/p>\n\r<p class=\"p_Subtitulo\" style=\"border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Subtitulo\">Para imprimir gr&aacute;ficos:<\/span><\/p>\n\r<div style=\"text-align: justify; text-indent: 0px; padding: 0px 0px 0px 0px; margin: 8px 0px 4px 38px;\"><table border=\"0\" cellpadding=\"0\" cellspacing=\"0\" style=\"line-height: normal;\"><tr style=\"vertical-align:baseline\" valign=\"baseline\"><td width=\"19\"><span style=\"font-size: 8pt; font-family: \'Verdana\'; color: #515151;\">1.<\/span><\/td><td><span class=\"f_Topicos\">O sistema apresenta uma tela semelhante &agrave; tela do spool de impress&atilde;o do sistema (dispon&iacute;vel no menu principal), exibindo o gr&aacute;fico gerado.<\/span><\/td><\/tr><\/table><\/div><p style=\"text-align: justify; margin: 0px 0px 13px 13px;\"><span style=\"font-size: 8pt; font-family: \'Verdana\'; color: #000000;\">&nbsp;<\/span><\/p>\n\r"
popid_248749756="<p class=\"p_Subtitulo2\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Subtitulo2\">Status<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><img src=\"br_verde.png\" width=\"14\" height=\"14\" border=\"0\" alt=\"br_verde\"><span class=\"f_CorpodoTexto\"> Em aberto<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><img src=\"br_vermelho.png\" width=\"14\" height=\"14\" border=\"0\" alt=\"br_vermelho\"><span class=\"f_CorpodoTexto\"> Fechada<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><img src=\"br_amarelo.png\" width=\"14\" height=\"14\" border=\"0\" alt=\"br_amarelo\"><span class=\"f_CorpodoTexto\"> Em tr&acirc;nsito<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><img src=\"br_laranja.png\" width=\"14\" height=\"14\" border=\"0\" alt=\"br_laranja\"><span class=\"f_CorpodoTexto\"> Chegada em filial<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><img src=\"br_azul.png\" width=\"14\" height=\"14\" border=\"0\" alt=\"br_azul\"><span class=\"f_CorpodoTexto\"> Encerrada<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><img src=\"br_preto.png\" width=\"14\" height=\"14\" border=\"0\" alt=\"br_preto\"><span class=\"f_CorpodoTexto\"> Cancelada<\/span><\/p>\n\r"
