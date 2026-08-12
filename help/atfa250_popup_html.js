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
popid_946533510X="<p class=\"p_Heading1\" style=\"border-top: none; border-right: none; border-bottom: none; border-left: none;\"><span class=\"f_Heading1\">Ações Relacionadas<\/span><\/p>\n\r<div style=\"text-align: justify; text-indent: 0px; padding: 0px 0px 0px 0px; margin: 8px 0px 4px 38px;\"><table border=\"0\" cellpadding=\"0\" cellspacing=\"0\" style=\"line-height: normal;\"><tr style=\"vertical-align:baseline\" valign=\"baseline\"><td width=\"19\"><span style=\"font-size: 8pt; font-family: \'Arial Unicode MS\', \'Lucida Sans Unicode\', \'Arial\'; color: #515151;\">&#8226;<\/span><\/td><td><span class=\"f_Topicos\" style=\"font-weight: bold;\">Atribuir<\/span><\/td><\/tr><\/table><\/div><p class=\"p_Conttopicos\"><span class=\"f_Conttopicos\">Atribui a descrição estendida do bem selecionado na grid de bens originais ao campo memo que contém a descrição estendida do novo bem posicionado na grid de digitação das informações.<\/span><\/p>\n\r<p class=\"p_Conttopicos\"><span class=\"f_Conttopicos\">Descrições estendidas podem ser atribuídas apenas 01 (uma) vez, pois este é o controle que garante que todas as descrições originais estão vinculadas aos novos bens gerados.<\/span><\/p>\n\r<p class=\"p_Conttopicos\"><span class=\"f_Conttopicos\">Para utilizar a descrição de um bem original em outros bens mais do que uma vez, deverá ser utilizada a opção “Copiar”.<\/span><\/p>\n\r<div style=\"text-align: justify; text-indent: 0px; padding: 0px 0px 0px 0px; margin: 8px 0px 4px 38px;\"><table border=\"0\" cellpadding=\"0\" cellspacing=\"0\" style=\"line-height: normal;\"><tr style=\"vertical-align:baseline\" valign=\"baseline\"><td width=\"19\"><span style=\"font-size: 8pt; font-family: \'Arial Unicode MS\', \'Lucida Sans Unicode\', \'Arial\'; color: #515151;\">&#8226;<\/span><\/td><td><span class=\"f_Topicos\" style=\"font-weight: bold;\">Desatribuir<\/span><\/td><\/tr><\/table><\/div><p class=\"p_Conttopicos\"><span class=\"f_Conttopicos\">Remove a descrição estendida do bem selecionado na grid de bens originais do campo memo que contém a descrição estendida do novo bem posicionado na grid de digitação das informações.<\/span><\/p>\n\r<div style=\"text-align: justify; text-indent: 0px; padding: 0px 0px 0px 0px; margin: 8px 0px 4px 38px;\"><table border=\"0\" cellpadding=\"0\" cellspacing=\"0\" style=\"line-height: normal;\"><tr style=\"vertical-align:baseline\" valign=\"baseline\"><td width=\"19\"><span style=\"font-size: 8pt; font-family: \'Arial Unicode MS\', \'Lucida Sans Unicode\', \'Arial\'; color: #515151;\">&#8226;<\/span><\/td><td><span class=\"f_Topicos\" style=\"font-weight: bold;\">Copiar<\/span><\/td><\/tr><\/table><\/div><p class=\"p_Conttopicos\"><span class=\"f_Conttopicos\">Copia a descrição estendida do bem selecionado na grid de bens originais ao campo memo que contém a descrição estendida do novo bem posicionado na grid de digitação das informações.<\/span><\/p>\n\r<div style=\"text-align: justify; text-indent: 0px; padding: 0px 0px 0px 0px; margin: 8px 0px 4px 38px;\"><table border=\"0\" cellpadding=\"0\" cellspacing=\"0\" style=\"line-height: normal;\"><tr style=\"vertical-align:baseline\" valign=\"baseline\"><td width=\"19\"><span style=\"font-size: 8pt; font-family: \'Arial Unicode MS\', \'Lucida Sans Unicode\', \'Arial\'; color: #515151;\">&#8226;<\/span><\/td><td><span class=\"f_Topicos\" style=\"font-weight: bold;\">Editar<\/span><\/td><\/tr><\/table><\/div><p class=\"p_Conttopicos\"><span class=\"f_Conttopicos\">Permite que o texto do campo Memo seja editado pelo usuário. Ao utilizar esta opção será desabilitada a opção de “Desatribuir”, pois a rotina não terá como eliminar somente a descrição estendida de um determinado bem após a edição do campo Memo.<\/span><\/p>\n\r<div style=\"text-align: justify; text-indent: 0px; padding: 0px 0px 0px 0px; margin: 8px 0px 4px 38px;\"><table border=\"0\" cellpadding=\"0\" cellspacing=\"0\" style=\"line-height: normal;\"><tr style=\"vertical-align:baseline\" valign=\"baseline\"><td width=\"19\"><span style=\"font-size: 8pt; font-family: \'Arial Unicode MS\', \'Lucida Sans Unicode\', \'Arial\'; color: #515151;\">&#8226;<\/span><\/td><td><span class=\"f_Topicos\" style=\"font-weight: bold;\">Limpar<\/span><\/td><\/tr><\/table><\/div><p class=\"p_Conttopicos\"><span class=\"f_Conttopicos\">Elimina todo o conteúdo do campo Memo, removendo os vínculos de atribuição de descrição daquele item posicionado.<\/span><\/p>\n\r<p class=\"p_Conttopicos\"><span class=\"f_Conttopicos\">Com esta opção o usuário pode desfazer atribuições e edições incoerentes e recomeçar o processo de compor a descrição estendida daquele item.<\/span><\/p>\n\r<p class=\"p_Topicos\"><span class=\"f_Topicos\">&nbsp;<\/span><\/p>\n\r"
