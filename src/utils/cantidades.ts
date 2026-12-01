// Cantidades con decimales (2,5 m de cable). El backend las guarda con hasta 3 decimales y cada
// línea de dinero se redondea al peso UNA vez; estas funciones hacen lo mismo en pantalla para
// que el total que ve el cajero coincida con el que calcula el servidor.

const MAX_DECIMALES = 3;

const formateador = new Intl.NumberFormat('es-CO', { maximumFractionDigits: MAX_DECIMALES });

/** 2.5 → "2,5"; 3 → "3"; 2.500 → "2,5". Para mostrar cantidades y stock. */
export function formatoCantidad(valor: number): string {
  return formateador.format(valor);
}

/**
 * Convierte lo que escribió el usuario ("2,5", "2.5", " 3 ") en número. Devuelve NaN si no es
 * un número, y también si trae más de 3 decimales (el servidor lo rechazaría).
 */
export function parseCantidad(texto: string): number {
  const limpio = texto.trim().replace(',', '.');
  if (limpio === '' || !/^\d*\.?\d+$|^\d+\.$/.test(limpio)) return Number.NaN;
  const numero = Number(limpio);
  const decimales = limpio.includes('.') ? limpio.split('.')[1].length : 0;
  return decimales > MAX_DECIMALES ? Number.NaN : numero;
}

/** Cantidad válida para vender: mayor que 0 y con máximo 3 decimales. */
export function esCantidadValida(valor: number): boolean {
  return Number.isFinite(valor) && valor > 0 && Math.round(valor * 1000) / 1000 === valor;
}

/** Subtotal de una línea redondeado al peso (mitad hacia arriba), igual que el backend. */
export function subtotalLinea(precioUnitario: number, cantidad: number): number {
  return Math.round(precioUnitario * cantidad);
}

/** Redondea a 3 decimales: evita que 0.1 + 0.2 quede como 0.30000000000000004 al sumar o restar cantidades. */
export function redondearCantidad(valor: number): number {
  return Math.round(valor * 1000) / 1000;
}

/** Limpia lo que el usuario teclea en un campo de cantidad: solo dígitos y un separador decimal ("2,5" → "2.5"). */
export function limpiarTextoCantidad(texto: string): string {
  const soloNumero = texto.replace(',', '.').replace(/[^\d.]/g, '');
  const [entera, ...resto] = soloNumero.split('.');
  return resto.length === 0 ? entera : `${entera}.${resto.join('').slice(0, 3)}`;
}
