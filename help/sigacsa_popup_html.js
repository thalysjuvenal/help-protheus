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
popid_446167868X="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Pasta \"Descrição da Função\"<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Nesta pasta devem ser informados os dados principais da função.<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">O código da função pode ser escolhido aleatoriamente, entretanto a Classificação Brasileira de Ocupações (CBO), deve ser informada de acordo com a legislação vigente.<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">O CBO, ao ser informado no Cadastro de Funcionários junto ao código da função, será de grande utilidade em rotinas como: RAIS, CAGED, no preenchimento do certificado de dispensa do Seguro Desemprego (CD), no preenchimento do contrato de trabalho, etc.<\/span><\/p>\n\r"
popid_667632925="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Pasta \"Cursos\"<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Nesta pasta devem ser relacionados os cursos necessários para o exercício da função, e suas características, tais como:<\/span><\/p>\n\r<div style=\"text-align: justify; text-indent: 0px; padding: 0px 0px 0px 0px; margin: 8px 0px 4px 38px;\"><table border=\"0\" cellpadding=\"0\" cellspacing=\"0\" style=\"line-height: normal;\"><tr style=\"vertical-align:baseline\" valign=\"baseline\"><td width=\"19\"><span style=\"font-size: 8pt; font-family: \'Arial Unicode MS\', \'Lucida Sans Unicode\', \'Arial\'; color: #515151;\">&#8226;<\/span><\/td><td><span class=\"f_Topicos\">Número mínimo de horas exigido para o curso;<\/span><\/td><\/tr><\/table><\/div><div style=\"text-align: justify; text-indent: 0px; padding: 0px 0px 0px 0px; margin: 8px 0px 4px 38px;\"><table border=\"0\" cellpadding=\"0\" cellspacing=\"0\" style=\"line-height: normal;\"><tr style=\"vertical-align:baseline\" valign=\"baseline\"><td width=\"19\"><span style=\"font-size: 8pt; font-family: \'Arial Unicode MS\', \'Lucida Sans Unicode\', \'Arial\'; color: #515151;\">&#8226;<\/span><\/td><td><span class=\"f_Topicos\">Dias de validade - Tempo que o curso será considerado, para efeitos de reciclagem, pois alguns cursos podem ter validade maior que outros, que precisam ser refeitos periodicamente;<\/span><\/td><\/tr><\/table><\/div><div style=\"text-align: justify; text-indent: 0px; padding: 0px 0px 0px 0px; margin: 8px 0px 4px 38px;\"><table border=\"0\" cellpadding=\"0\" cellspacing=\"0\" style=\"line-height: normal;\"><tr style=\"vertical-align:baseline\" valign=\"baseline\"><td width=\"19\"><span style=\"font-size: 8pt; font-family: \'Arial Unicode MS\', \'Lucida Sans Unicode\', \'Arial\'; color: #515151;\">&#8226;<\/span><\/td><td><span class=\"f_Topicos\">Nota mínima exigida no curso para o exercício da função;<\/span><\/td><\/tr><\/table><\/div><div style=\"text-align: justify; text-indent: 0px; padding: 0px 0px 0px 0px; margin: 8px 0px 4px 38px;\"><table border=\"0\" cellpadding=\"0\" cellspacing=\"0\" style=\"line-height: normal;\"><tr style=\"vertical-align:baseline\" valign=\"baseline\"><td width=\"19\"><span style=\"font-size: 8pt; font-family: \'Arial Unicode MS\', \'Lucida Sans Unicode\', \'Arial\'; color: #515151;\">&#8226;<\/span><\/td><td><span class=\"f_Topicos\">Percentual de freqüência mínima necessário para que o curso tenha validade para a função.<\/span><\/td><\/tr><\/table><\/div>"
popid_703667471="<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Este programa é enviado aos participantes da pesquisa salarial que não são clientes Microsiga. Neste programa o participante preenche os dados e a empresa patrocinadora consegue visualizá-los através da rotina \"Leitura dos Dados\".<\/span><\/p>\n\r"
popid_732081045X="<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\" style=\"font-style: italic;\">Pixel<\/span><span class=\"f_CorpodoTexto\"> é a menor unidade gráfica de uma imagem matricial, e que só pode assumir uma única cor por vez. Ou seja, é o tamanho ou extensão do <\/span><span class=\"f_CorpodoTexto\" style=\"font-style: italic;\">pixel<\/span><span class=\"f_CorpodoTexto\"> que determina o grau de resolução da imagem: quanto menor for aquele, maior será esta.<\/span><\/p>\n\r"
