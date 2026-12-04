// Cupons de parceria (Mapa Infantil e consulta). Usado pelas páginas infantil/, agendar/ e relatorio/obrigado.html.
// O desconto de verdade é dado no servidor: supabase/functions/criar-agendamento/cupons.ts (repositório app-astrologia).
// Para criar ou mudar um cupom, mude nos DOIS lugares, com o mesmo nome e o mesmo valor.
window.CUPONS = {
  // nome do cupom (maiúsculas): quem divulga e o preço da consulta com o cupom
  PRISCILA: { parceira: 'Priscila', consulta: 120 }
};
window.PRECO_CONSULTA = 150;
// Lê o cupom do link (?cupom=PRISCILA) ou o último guardado neste aparelho. Devolve o nome válido ou ''.
window.cupomAtual = function () {
  const norm = s => String(s || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  const doLink = norm(new URLSearchParams(location.search).get('cupom'));
  let guardado = '';
  try { guardado = norm(localStorage.getItem('ac_cupom')); } catch (e) {}
  const c = doLink || guardado;
  if (c && window.CUPONS[c]) { try { localStorage.setItem('ac_cupom', c); } catch (e) {} return c; }
  return '';
};
window.guardarCupom = function (c) { try { c ? localStorage.setItem('ac_cupom', c) : localStorage.removeItem('ac_cupom'); } catch (e) {} };
