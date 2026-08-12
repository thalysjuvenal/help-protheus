/* --- Script � 2005-2010 EC Software --- */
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
popid_1298350572="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Parâmetros<\/span><\/p>\n\r<div style=\"text-align: justify; text-indent: 0px; padding: 0px 0px 0px 0px; margin: 8px 0px 4px 38px;\"><table border=\"0\" cellpadding=\"0\" cellspacing=\"0\" style=\"line-height: normal;\"><tr style=\"vertical-align:baseline\" valign=\"baseline\"><td width=\"19\"><span style=\"font-size: 8pt; font-family: \'Arial Unicode MS\', \'Lucida Sans Unicode\', \'Arial\'; color: #515151;\">&#8226;<\/span><\/td><td><span class=\"f_Topicos\"><a href=\"sigafin_p.htm\" class=\"weblink\">MV_POSCLFT<\/a><\/span><\/td><\/tr><\/table><\/div>"
popid_567662648="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Kits<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Nesta parte da tela serão exibidos todos os Kits existentes para comercialização. Serão exibidas as seguintes informações:<\/span><\/p>\n\r<p class=\"p_Topicos\" style=\"text-indent: 0px;\"><span class=\"f_Topicos\">Grupo - Grupo do Kit<\/span><\/p>\n\r<p class=\"p_Topicos\" style=\"text-indent: 0px;\"><span class=\"f_Topicos\">Código - Código do Kit<\/span><\/p>\n\r<p class=\"p_Topicos\" style=\"text-indent: 0px;\"><span class=\"f_Topicos\">Descrição - Descrição do Kit<\/span><\/p>\n\r<p class=\"p_Topicos\" style=\"text-indent: 0px;\"><span class=\"f_Topicos\">Valor unitário - Valor unitário do Kit<\/span><\/p>\n\r<p class=\"p_Topicos\" style=\"text-indent: 0px;\"><span class=\"f_Topicos\">Valor calculado - Soma dos valores unitários de cada item da composição do Kit<\/span><\/p>\n\r<p class=\"p_Topicos\" style=\"text-indent: 0px;\"><span class=\"f_Topicos\">Disponível - Quantidade disponível para comercialização do Kit. Essa quantidade é atribuída, levando-se em consideração a menor quantidade dos itens que compõe o Kit.<\/span><\/p>\n\r"
popid_1288571683="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Itens Correlatos\/Mandatórios<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Nesta parte da tela de consulta, o usuário poderá visualizar todos os itens correlatos e mandatórios, disponíveis para comercialização. Serão exibidas as seguintes informações:<\/span><\/p>\n\r<p class=\"p_Topicos\" style=\"text-indent: -1px;\"><span class=\"f_Topicos\">Grupo - Grupo do item consultado.<\/span><\/p>\n\r<p class=\"p_Topicos\" style=\"text-indent: -1px;\"><span class=\"f_Topicos\">Código - Código do item consultado.<\/span><\/p>\n\r<p class=\"p_Topicos\" style=\"text-indent: -1px;\"><span class=\"f_Topicos\">Descrição - Descrição do item consultado.<\/span><\/p>\n\r<p class=\"p_Topicos\" style=\"text-indent: -1px;\"><span class=\"f_Topicos\">Quantidade - Quantidade do item consultado.<\/span><\/p>\n\r<p class=\"p_Topicos\" style=\"text-indent: -1px;\"><span class=\"f_Topicos\">Valor unitário - Valor do item consultado, para venda unitária.<\/span><\/p>\n\r<p class=\"p_Topicos\" style=\"text-indent: -1px;\"><span class=\"f_Topicos\">Valor total - Valor unitário multiplicado pela quantidade de itens. Se o item fizer parte da composição de um kit e se a quantidade utilizada for maior do que um.<\/span><\/p>\n\r<p class=\"p_Topicos\" style=\"text-indent: -1px;\"><span class=\"f_Topicos\">Estoque atual - Saldo atual do item no estoque.<\/span><\/p>\n\r"
popid_225172974="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Primeira Visita<\/span><\/p>\n\r<p style=\"margin: 0px 0px 11px 38px;\"><span class=\"f_CorpodoTexto\">Nessa coluna é exibida a quantidade de todos os primeiros contatos realizados por cliente.<\/span><\/p>\n\r"
popid_359452325X="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Demais Visitas<\/span><\/p>\n\r<p style=\"margin: 0px 0px 11px 38px;\"><span class=\"f_CorpodoTexto\">Nessa coluna é exibida a quantidade dos demais contatos realizados por cliente. Só serão exibidas as visitas realizadas para clientes já contatados anteriormente, independentemente do período do contato anterior.<\/span><\/p>\n\r"
popid_494633637="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Veículos Vendidos<\/span><\/p>\n\r<p style=\"margin: 0px 0px 11px 38px;\"><span class=\"f_CorpodoTexto\">Nessa coluna é exibida a quantidade de veículos vendidos dentro do período selecionado.<\/span><\/p>\n\r"
popid_908602871X="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Correlatos<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">É o tipo de item que tem sua utilização relacionada à um item <a href=\"javascript:void(0);\" onclick=\"return hmshowPopup(event, popid_1275946542X, true);\" class=\"popuplink\">mandatório<\/a>. Quando o item for correlato, o sistema exibirá essa informação através da cor cinza. Ficará sob responsabilidade do usuário a utilização deste tipo de item.<\/span><\/p>\n\r"
popid_1275946542X="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Mandatórios<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">É o tipo de item que tem sua utilização obrigatória dentro de um kit de produtos. Quando o item for mandatório, o sistema exibira um indicativo através da cor azul, na visualização.<\/span><\/p>\n\r"
