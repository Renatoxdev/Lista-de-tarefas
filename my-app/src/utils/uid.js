export function uid() {
  // simples id único para exemplo (não use em produção obrigatório)
  return Date.now().toString(36) + Math.random().toString(36).slice(2,8);
}
