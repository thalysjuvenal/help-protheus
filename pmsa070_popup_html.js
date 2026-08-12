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
popid_491063785X="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Pasta Controle de Execução<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Nesta pasta deve-se informar se nesta fase, será possível realizar confirmações de execução das tarefas do projeto.<\/span><\/p>\n\r<p style=\"margin: 14px 0px 0px 0px;\"><span style=\"font-size: 12pt; font-family: \'Times New Roman\';\">&nbsp;<\/span><\/p>\n\r<p style=\"margin: 14px 0px 14px 0px;\"><span style=\"font-size: 12pt; font-family: \'Times New Roman\';\">&nbsp;<\/span><\/p>\n\r"
popid_1972880683X="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Pasta Controle de Revisão<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Nesta pasta deve-se informar se será possível controlar a revisão nesta fase do projeto e, caso seja possível, qual tipo de controle será efetuado sobre o projeto nesta fase.<\/span><\/p>\n\r"
popid_1734819424="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Pasta Gerenciamento de Execução<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Nesta pasta deve-se informar quais operações poderão ou não ser efetuadas pelo projeto, quando este se encontrar na fase cadastrada.<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Todos os campos desta pasta são campos obrigatórios para a conclusão do cadastro, portanto, não podem ser deixados em branco.<\/span><\/p>\n\r"
popid_476735993X="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Pasta Outros<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Esta pasta abrange demais campos pertinentes ao cadastro de fases do projeto, como informações gerenciais, administrativo-financeiras etc.<\/span><\/p>\n\r"
popid_1771006120="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Pasta Apontamentos do Projeto<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Nesta pasta deve-se informar se nesta fase do projeto será possível incluir os movimentos de estoque e movimentos financeiros, como Nota Fiscal de Entrada, Pedido de Venda, Contas a pagar e a Receber, etc.<\/span><\/p>\n\r<p style=\"margin: 14px 0px 14px 0px;\"><span style=\"font-size: 12pt; font-family: \'Times New Roman\';\">&nbsp;<\/span><\/p>\n\r"
popid_1169376382X="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Pasta Dados gerais<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Nesta pasta deve-se informar dados gerais da fase do projeto, como código, cor de legenda que será apresentada para o projeto nesta fase, mensagem que será apresentada etc.<\/span><\/p>\n\r"
popid_437091688X="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Pasta Gerenciamento de Documentos<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Nesta pasta deve-se informar se nesta fase, os documentos do projeto poderão ou não ser alterados ou excluídos.<\/span><\/p>\n\r"
popid_26825521="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Pasta Gerenciamento de Projetos<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Nesta pasta deve-se informar quais operações poderão ou não ser efetuadas sobre o projeto, quando este se encontrar nesta fase.<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Todos os campos desta pasta são campos obrigatórios para a conclusão do cadastro, portanto, não podem ser deixados em branco.<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">O campo  <\/span><span class=\"f_CorpodoTexto\" style=\"font-weight: bold;\">Trf. Monitor (AEA_EVEN36)<\/span><span class=\"f_CorpodoTexto\"> define se a fase do projeto será exibida ou não no <a href=\"pmsmonit.htm\" target=\"_top\" class=\"weblink\">Monitor de Tarefas<\/a>.<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">&nbsp;<\/span><\/p>\n\r"
