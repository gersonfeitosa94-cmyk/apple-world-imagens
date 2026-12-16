// Recebe o JSON carregado pelo site e os campos do produto.
export const slug = (v) => String(v ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\+/g,' plus ').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
export function resolverImagem(indice, {modelo, rede, memoria, ram, armazenamento, cor}, {permitirNovaCapacidade=false}={}) {
  const nome = slug(modelo);
  const r = String(rede ?? '').trim().toLowerCase();
  const temRede = /-(4g|5g)$/.test(nome);
  if (r && !/^(4g|5g)$/.test(r)) return null;
  if (r && temRede && !nome.endsWith('-'+r)) return null;
  let canonico;
  if (r && !temRede) {
    canonico = indice.model_aliases[nome+'-'+r];
  } else {
    canonico = indice.model_aliases[nome];
  }
  if (!canonico) return null;
  const c = slug(cor);
  const formatoRam = (s) => String(s??'').toLowerCase().replace(/\s|gb/g,'');
  const formatoArmazenamento = (s) => {
    const a = String(s??'').toLowerCase().replace(/\s/g,'');
    return /^\d+$/.test(a) ? a+'gb' : a;
  };
  if (memoria) {
    const partes=String(memoria).match(/^\s*(\d+(?:\s*\+\s*\d+)?)\s*(?:gb)?\s*\/\s*(\d+\s*(?:gb|tb)?)(?:\s|$)/i);
    if (!partes) return null;
    ram = partes[1];
    armazenamento = partes[2];
  }
  const chave = [canonico,formatoRam(ram),formatoArmazenamento(armazenamento),c].join('|');
  return indice.variants[chave] ?? (permitirNovaCapacidade ? indice.models[canonico]?.[c] : null) ?? null;
}
