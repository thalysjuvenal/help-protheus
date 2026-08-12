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
popid_229534318X="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Bloco Cargas Disponíveis (Bloco Superior Direito)<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Neste bloco o sistema apresenta o número de pontos de entrega, valor, peso e capacidade volumétrica de acordo com os pedidos escolhidos para a mesma.<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">O status inicial na montagem da carga é igual a \"Verde\" (Carga em aberto), ao término do processo onde a carga sera efetivamente gerada o status é alterado para \"Vermelho\" (Carga Gerada). Neste momento o sistema não aceita mais inclusões de pedidos para esta carga gerada. Caso hajam ainda mais pedidos a serem atendidos, deve-se abrir uma nova carga.<\/span><\/p>\n\r"
popid_1875271117="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Bloco Pedido (Bloco Inferior)<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">De acordo com os setores selecionados no Bloco \"Setores\" o sistema marca automaticamente todas os pedidos dos clientes pertencentes aos respectivas setores.<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Pode-se configurar a montagem de carga desmarcando pedidos selecionadas automaticamente pelo sistema ou até mesmo marcando um pedido &nbsp;não pertencente aos setores selecionadas anteriormente.<\/span><\/p>\n\r"
popid_348258959X="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Bloco Rotas (Bloco Superior Direito)<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">O sistema apresenta neste bloco todas as rotas necessárias para atender o pedidos que estão sendo incluídos.<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Marque as caixas de verificação das rotas que deseja incluir no carregamento.<\/span><\/p>\n\r"
popid_871702719="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Bloco Setores (Bloco Central Direito)<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">De acordo com as zonas selecionadas no Bloco \"Zonas\" o sistema marca automaticamente todas os setores pertencentes as respectivas zonas.<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Pode-se configurar a montagem de carga desmarcando setores selecionadas automaticamente pelo sistema ou até mesmo marcando um setor &nbsp;não pertencente às zonas selecionadas anteriormente.<\/span><\/p>\n\r"
popid_320919645X="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Blocos Zonas (Bloco Central Esquerdo)<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">De acordo com as rotas selecionadas no Bloco \"Rotas\" o sistema marca automaticamente todas as zonas pertencentes as respectivas rotas.<\/span><\/p>\n\r<p class=\"p_CorpodoTexto\"><span class=\"f_CorpodoTexto\">Pode-se configurar a montagem de carga desmarcando zonas selecionadas automaticamente pelo sistema ou até mesmo marcando uma zona não pertencente às rotas selecionadas anteriormente.<\/span><\/p>\n\r"
