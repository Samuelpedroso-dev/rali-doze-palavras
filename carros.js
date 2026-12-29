/* Catálogo e construtor dos 25 carros.
   Os carros são inventados. Potência, peso, tração e posição do motor seguem a faixa real de cada época do rali.
   Eixos do carro: +z frente, +x esquerda, y para cima, chão em y = 0. Medidas em metros. */
(function () {
'use strict';
const CLASSES = { classico: 'Clássicos', grupob: 'Grupo B', grupoa: 'Grupo A', moderno: 'Modernos', raid: 'Raid' };

/* cores em sRGB hexadecimal: [corpo, faixa, detalhe] */
const C = [];
const car = (o) => C.push(o);

car({ id: 'pulga', nome: 'Pulga', ano: 1965, cl: 'classico', num: 7, motor: 'dianteiro', tr: 'D', cv: 92, kg: 650, vmax: 152, mu: .86, som: ['4', 92, 1],
 txt: 'Minúsculo e leve. Entra em qualquer curva sem frear, mas falta motor na reta.',
 L: 3.06, wb: 2.05, fo: .46, W: 1.44, H: 1.34, r: .27, tw: .15, alt: .19, c: .14, nr: .10, nt: .10, af: .05, ar: .05, fl: .05, flt: 'arco',
 topo: [[0, .62], [.06, .71], [.27, .80], [.9, .83], [1, .76]], cab: { a: .27, b: .43, c: .86, d: .98, wb: .93, wt: .80, p: [.63] },
 luz: ['r2', .085, .48, .58], grade: ['barra', .60, .12, .50], par: 'cromo', pods: ['capo', 2, .085], tras: ['r', .055, .54], asa: 'nada', extra: ['estepe'], roda: ['aco', 8, '#e9e4d6'],
 lib: 2, cores: [['#e8dcc0', '#1f7f7a', '#d9512c'], ['#b7362c', '#efe6d2', '#22242b'], ['#2f4a7d', '#e9e4d6', '#e8a823'], ['#3c4a3a', '#d8c690', '#c4532d']] });

car({ id: 'bolha', nome: 'Bolha', ano: 1963, cl: 'classico', num: 3, motor: 'dianteiro', tr: 'D', cv: 80, kg: 790, vmax: 146, mu: .88, som: ['2t', 78, 1],
 txt: 'Motor de dois tempos e corpo de gota. Calmo, previsível e muito firme na neve funda.',
 L: 4.02, wb: 2.49, fo: .78, W: 1.60, H: 1.46, r: .32, tw: .16, alt: .22, c: .27, nr: .24, nt: .18, af: .16, ar: .18, fl: 0, flt: 'nada', terra: .6,
 topo: [[0, .56], [.05, .72], [.16, .84], [.28, .90], [.7, .95], [.88, .84], [1, .62]], cab: { a: .27, b: .42, c: .60, d: .93, wb: .86, wt: .62, p: [.56], ch: .09 },
 luz: ['r2', .095, .56, .62], grade: ['oval', .52, .22, .34], par: 'cromo', pods: ['para', 2, .09], tras: ['r', .05, .55], asa: 'nada', extra: ['barrosas'], roda: ['aco', 6, '#c9ccd0'],
 lib: 11, cores: [['#7fb2c9', '#f0e7d2', '#d9622b'], ['#8a2f38', '#efe2c6', '#e5a92c'], ['#d8cfae', '#4a6b4d', '#c4482b'], ['#2b2d38', '#d65a31', '#efe2c6']] });

car({ id: 'andorinha', nome: 'Andorinha', ano: 1971, cl: 'classico', num: 18, motor: 'traseiro', tr: 'T', cv: 172, kg: 700, vmax: 176, mu: .92, som: ['4', 104, 1.1],
 txt: 'Motor atrás do eixo. Tração forte na saída, e a traseira gira se você soltar o acelerador no meio da curva.',
 L: 3.86, wb: 2.10, fo: .82, W: 1.56, H: 1.11, r: .30, tw: .19, twt: .25, alt: .15, c: .17, nr: .16, nt: .10, af: .12, ar: .06, fl: .05, flt: 'arco',
 topo: [[0, .43], [.07, .55], [.20, .67], [.32, .73], [.76, .78], [.95, .73], [1, .68]], cab: { a: .30, b: .47, c: .57, d: .90, wb: .84, wt: .62, p: [.56], ch: .07 },
 luz: ['r4', .075, .50, .50], grade: ['nada'], par: 'nada', pods: ['para', 2, .075], tras: ['r', .05, .58], asa: 'pato', extra: ['persiana'], roda: ['raio', 4, '#d9d4c4'],
 lib: 7, cores: [['#6f1f2c', '#efe2c6', '#e8a13a'], ['#efece2', '#2f6b4f', '#e8a13a'], ['#d99b22', '#2a2830', '#efe2c6'], ['#31506b', '#efe2c6', '#cf4a32']] });

car({ id: 'lamina', nome: 'Lâmina', ano: 1974, cl: 'classico', num: 14, motor: 'central', tr: 'T', cv: 280, kg: 890, vmax: 190, mu: .95, som: ['v6', 118, 1.2],
 txt: 'Curto, largo e nervoso. Vira num piscar de olhos e castiga quem acelera cedo demais.',
 L: 3.70, wb: 2.16, fo: .78, W: 1.80, H: 1.10, r: .31, rt: .33, tw: .23, twt: .31, alt: .14, c: .045, nr: .05, nt: .05, af: .16, ar: .03, fl: .07, flt: 'caixa',
 topo: [[0, .40], [.03, .47], [.34, .74], [.60, .86], [1, .84]], cab: { a: .28, b: .49, c: .60, d: .78, wb: .78, wt: .60, p: [.55], q: .10 },
 luz: ['pop', .16, .56, .55], grade: ['fenda', .42, .07, .55], par: 'nada', pods: ['capo', 4, .08], tras: ['r', .065, .52], asa: 'pato', extra: ['orelha', 'persiana'], roda: ['raio', 5, '#c8a24a'],
 lib: 3, cores: [['#7fae2f', '#1d1f24', '#efe9da'], ['#efe9da', '#d3452c', '#2b2d38'], ['#4a3568', '#e8a13a', '#efe9da'], ['#20242c', '#d9622b', '#e9e4d6']] });

car({ id: 'caixote', nome: 'Caixote', ano: 1977, cl: 'classico', num: 22, motor: 'dianteiro', tr: 'T', cv: 250, kg: 1040, vmax: 184, mu: .95, som: ['4', 108, 1.1],
 txt: 'Três volumes e tração traseira. Anda de lado o tempo todo e avisa antes de escapar.',
 L: 4.00, wb: 2.40, fo: .74, W: 1.72, H: 1.37, r: .31, tw: .20, twt: .24, alt: .19, c: .045, nr: .04, nt: .04, af: .03, ar: .03, fl: .08, flt: 'caixa',
 topo: [[0, .68], [.02, .73], [.28, .85], [.78, .90], [1, .88]], cab: { a: .28, b: .43, c: .72, d: .83, wb: .90, wt: .74, p: [.60] },
 luz: ['q2', .22, .62, .57], grade: ['ret', .57, .17, .66], par: 'preto', pods: ['capo', 4, .10], tras: ['q', .25, .68], asa: 'pato', extra: ['barrosas'], roda: ['raio', 8, '#d8d3c6'],
 lib: 1, cores: [['#d9692a', '#4a2c22', '#f0e3c4'], ['#ece7da', '#27518a', '#d9512c'], ['#3f6b4a', '#f0e3c4', '#e0a32a'], ['#e0b02e', '#23252d', '#c8402c']] });

car({ id: 'calango', nome: 'Calango', ano: 1972, cl: 'raid', num: 50, motor: 'traseiro', tr: 'T', cv: 135, kg: 640, vmax: 156, mu: .90, som: ['boxer', 86, 1], tipo: 'buggy',
 txt: 'Buggy aberto de rodas grandes. Pode sair da pista que ele nem sente a neve fofa.',
 L: 3.25, wb: 2.12, fo: .46, W: 1.66, H: 1.42, r: .32, rt: .38, tw: .17, twt: .30, alt: .27, c: .14, nr: .14, nt: .06, af: .20, ar: .10, fl: .30, flt: 'cicle', terra: .2, mole: 1.6,
 topo: [[0, .50], [.10, .60], [.34, .72], [.44, .62], [.70, .62], [.78, .72], [1, .66]],
 luz: ['pe', .10, .40, .5], grade: ['nada'], par: 'tubo', pods: ['teto', 4, .08], tras: ['r', .05, .4], asa: 'nada', extra: [], roda: ['aco', 5, '#e8b730'],
 lib: 9, cores: [['#c2337a', '#f2c230', '#efe9da'], ['#e0702b', '#efe9da', '#23252d'], ['#2f8f8a', '#efe9da', '#e0a32a'], ['#d8d13c', '#2b2d38', '#c8402c']] });

car({ id: 'flecha', nome: 'Flecha', ano: 1983, cl: 'grupob', num: 9, motor: 'central', tr: 'T', cv: 325, kg: 960, vmax: 198, mu: .99, som: ['4s', 112, 1.2],
 txt: 'O último grande carro de tração traseira. Compressor sem atraso, equilíbrio perfeito, zero perdão no gelo.',
 L: 4.00, wb: 2.46, fo: .84, W: 1.86, H: 1.17, r: .31, rt: .33, tw: .23, twt: .30, alt: .14, c: .10, nr: .12, nt: .05, af: .10, ar: .03, fl: .06, flt: 'arco',
 topo: [[0, .44], [.05, .55], [.18, .68], [.34, .80], [.70, .90], [1, .90]], cab: { a: .31, b: .46, c: .58, d: .74, wb: .80, wt: .63, p: [.555], ch: .06 },
 luz: ['r4', .08, .52, .55], grade: ['fenda', .44, .08, .40], par: 'nada', pods: ['nada'], tras: ['r', .06, .58], asa: 'baleia', extra: ['orelha', 'persiana'], roda: ['raio', 10, '#e6e2d8'],
 lib: 8, cores: [['#f0ede4', '#5b3f9b', '#27a6b8'], ['#1f3b5c', '#e8b32e', '#efe9da'], ['#b0302a', '#efe9da', '#24262e'], ['#25272f', '#5fb0a0', '#efe9da']] });

car({ id: 'nevasca', nome: 'Nevasca', ano: 1985, cl: 'grupob', num: 1, motor: 'dianteiro', tr: '4', cv: 510, kg: 1090, vmax: 206, mu: 1.02, som: ['5t', 98, 1.2], lag: .9, nariz: 1,
 txt: 'Cinco cilindros, turbo enorme e peso todo no nariz. Demora para acordar, e quando acorda não para mais.',
 L: 4.18, wb: 2.22, fo: 1.00, W: 1.88, H: 1.36, r: .33, tw: .26, alt: .18, c: .045, nr: .04, nt: .04, af: .02, ar: .02, fl: .10, flt: 'caixa',
 topo: [[0, .76], [.02, .81], [.32, .93], [.80, .98], [1, .95]], cab: { a: .33, b: .46, c: .70, d: .90, wb: .90, wt: .73, p: [.63], q: .09 },
 luz: ['q2', .24, .64, .60], grade: ['ret', .60, .15, .60], par: 'preto', pods: ['para', 4, .095], tras: ['q', .30, .72], asa: 'cisne', extra: ['dian', 'capoar'], roda: ['raio', 8, '#ece7da'],
 lib: 5, cores: [['#5a626d', '#e4662a', '#f0ede4'], ['#efece4', '#2a4a86', '#e0a32a'], ['#7a2430', '#e8dcc0', '#23252d'], ['#1f4d4a', '#e8b32e', '#efe9da']] });

car({ id: 'marimbondo', nome: 'Marimbondo', ano: 1985, cl: 'grupob', num: 5, motor: 'central', tr: '4', cv: 450, kg: 910, vmax: 200, mu: 1.03, som: ['4t', 106, 1.2], lag: .55,
 txt: 'Motor no meio e tração nas quatro. Troca de direção como um kart e pousa bem de qualquer salto.',
 L: 3.82, wb: 2.54, fo: .60, W: 1.76, H: 1.35, r: .32, tw: .23, twt: .26, alt: .19, c: .09, nr: .08, nt: .06, af: .06, ar: .03, fl: .07, flt: 'arco',
 topo: [[0, .60], [.03, .69], [.24, .86], [.94, .94], [1, .88]], cab: { a: .23, b: .38, c: .80, d: .97, wb: .88, wt: .70, p: [.53], q: .20 },
 luz: ['q2', .20, .60, .57], grade: ['fenda', .57, .07, .50], par: 'preto', pods: ['capo', 4, .085], tras: ['q', .20, .64], asa: 'teto', extra: ['orelha', 'entrada'], roda: ['raio', 6, '#e8e3d6'],
 lib: 9, cores: [['#a83c22', '#1f2027', '#f0c43a'], ['#efece4', '#3a8d5d', '#23252d'], ['#23252d', '#e0a32a', '#efe9da'], ['#3a5fa0', '#efe9da', '#d9512c']] });

car({ id: 'trovao', nome: 'Trovão', ano: 1986, cl: 'grupob', num: 2, motor: 'central', tr: '4', cv: 500, kg: 890, vmax: 208, mu: 1.03, som: ['4s', 102, 1.3], lag: .12,
 txt: 'Compressor e turbo juntos. A força chega inteira em qualquer giro e o carro nunca descansa.',
 L: 4.00, wb: 2.44, fo: .74, W: 1.80, H: 1.42, r: .33, tw: .25, alt: .18, c: .035, nr: .03, nt: .03, af: .04, ar: .02, fl: .07, flt: 'caixa',
 topo: [[0, .60], [.02, .70], [.27, .87], [.97, .97], [1, .94]], cab: { a: .26, b: .41, c: .76, d: .93, wb: .88, wt: .70, p: [.55], q: .22 },
 luz: ['r4', .078, .60, .56], grade: ['ret', .54, .12, .46], par: 'preto', pods: ['teto', 4, .08], tras: ['r', .06, .66], asa: 'teto', extra: ['dian', 'orelha', 'teto2'], roda: ['raio', 5, '#d9d4c6'],
 lib: 5, cores: [['#1f4a38', '#d8a83a', '#efe9da'], ['#e9e4d6', '#b0302a', '#23252d'], ['#2c2e38', '#e4662a', '#efe9da'], ['#7f8f9c', '#23314f', '#e8b32e']] });

car({ id: 'cupim', nome: 'Cupim', ano: 1986, cl: 'grupob', num: 33, motor: 'central', tr: '4', cv: 410, kg: 1000, vmax: 188, mu: 1.04, som: ['v6', 124, 1.3],
 txt: 'Um caixote cheio de asas com V6 aspirado. Responde na hora e gruda no chão nas curvas rápidas.',
 L: 3.38, wb: 2.40, fo: .46, W: 1.90, H: 1.50, r: .32, tw: .26, alt: .19, c: .05, nr: .05, nt: .04, af: .03, ar: .02, fl: .17, flt: 'caixa', aero: 1,
 topo: [[0, .62], [.03, .71], [.19, .85], [.97, .92], [1, .88]], cab: { a: .17, b: .34, c: .86, d: .98, wb: .90, wt: .74, p: [.53], q: .18 },
 luz: ['q2', .19, .62, .58], grade: ['ret', .58, .13, .40], par: 'nada', pods: ['para', 4, .08], tras: ['q', .18, .60], asa: 'caixa', extra: ['dian', 'orelha'], roda: ['aco', 10, '#e2ddd0'],
 lib: 6, cores: [['#efe6d0', '#c0392b', '#23252d'], ['#2f6fa8', '#efe9da', '#e8b32e'], ['#23252d', '#7fae2f', '#efe9da'], ['#d9852a', '#23314f', '#efe9da']] });

car({ id: 'cascavel', nome: 'Cascavel', ano: 1986, cl: 'grupob', num: 11, motor: 'central', tr: '4', cv: 450, kg: 1050, vmax: 202, mu: 1.03, som: ['4t', 100, 1.2], lag: .8,
 txt: 'Nasceu para o rali, não veio de carro de rua. Estável em alta, preguiçoso em baixa por causa do turbo.',
 L: 4.02, wb: 2.53, fo: .80, W: 1.78, H: 1.31, r: .33, tw: .24, alt: .18, c: .16, nr: .20, nt: .12, af: .13, ar: .08, fl: .06, flt: 'bolha',
 topo: [[0, .48], [.06, .62], [.18, .76], [.32, .86], [.62, .99], [.88, .98], [1, .88]], cab: { a: .27, b: .43, c: .60, d: .79, wb: .80, wt: .62, p: [.555], ch: .08, q: .06 },
 luz: ['r2', .10, .54, .52], grade: ['fenda', .46, .09, .55], par: 'nada', pods: ['para', 4, .11], tras: ['r', .07, .58], asa: 'baleia', extra: ['periscopio', 'orelha'], roda: ['raio', 8, '#ded9cc'],
 lib: 8, cores: [['#5c4a8f', '#8fd0b0', '#efe9da'], ['#d8cfae', '#8a3b22', '#23252d'], ['#23252d', '#d9512c', '#e8b32e'], ['#4b7f6a', '#efe9da', '#e0702b']] });

car({ id: 'tamandua', nome: 'Tamanduá', ano: 1982, cl: 'grupob', num: 40, motor: 'central', tr: 'T', cv: 300, kg: 910, vmax: 188, mu: .97, som: ['4t', 104, 1.1], lag: .7,
 txt: 'Frente fina, ancas largas. O motor foi morar no banco de trás e a tração traseira faz o resto.',
 L: 3.66, wb: 2.43, fo: .64, W: 1.80, H: 1.32, r: .30, rt: .33, tw: .19, twt: .30, alt: .17, c: .08, nr: .10, nt: .05, af: .06, ar: 0, fl: .14, flt: 'bolha', blf: .3,
 topo: [[0, .54], [.04, .65], [.25, .82], [.95, .90], [1, .84]], cab: { a: .24, b: .40, c: .80, d: .97, wb: .92, wt: .72, p: [.54], q: .16 },
 luz: ['q2', .20, .56, .60], grade: ['fenda', .52, .06, .55], par: 'preto', pods: ['capo', 4, .08], tras: ['q', .17, .56], asa: 'labio', extra: ['entrada'], roda: ['raio', 3, '#e8e3d6'],
 lib: 2, cores: [['#e79a5b', '#23314f', '#efe9da'], ['#c23a5a', '#efe9da', '#23252d'], ['#efece4', '#e0702b', '#23252d'], ['#2f8f8a', '#23252d', '#e8b32e']] });

car({ id: 'cabure', nome: 'Caburé', ano: 1984, cl: 'grupob', num: 64, motor: 'traseiro', tr: 'T', cv: 285, kg: 980, vmax: 194, mu: .98, som: ['boxer', 112, 1.2],
 txt: 'Seis cilindros pendurados atrás. Arranca como um trator e pede coragem para girar a traseira.',
 L: 4.22, wb: 2.27, fo: .92, W: 1.80, H: 1.30, r: .32, tw: .21, twt: .29, alt: .16, c: .22, nr: .22, nt: .16, af: .16, ar: .10, fl: .07, flt: 'bolha',
 topo: [[0, .50], [.06, .63], [.16, .74], [.30, .82], [.70, .88], [.90, .80], [1, .62]], cab: { a: .31, b: .45, c: .60, d: .90, wb: .80, wt: .60, p: [.575], ch: .09 },
 luz: ['o2', .105, .68, .62], grade: ['nada'], par: 'preto', pods: ['capo', 4, .085], tras: ['l', .06, .60], asa: 'baleia', extra: ['barrosas'], roda: ['raio', 5, '#24262e'],
 lib: 7, cores: [['#66703a', '#efe2c6', '#d9512c'], ['#c9ccd0', '#8a2430', '#23252d'], ['#2b3f63', '#efe2c6', '#e0a32a'], ['#d8b45a', '#3a2a22', '#efe2c6']] });

car({ id: 'fortaleza', nome: 'Fortaleza', ano: 1991, cl: 'grupoa', num: 12, motor: 'dianteiro', tr: '4', cv: 300, kg: 1120, vmax: 184, mu: 1.07, som: ['4t', 96, 1], lag: .35,
 txt: 'O carro da casa. Curto, quadrado e grudado no chão. Faz tudo bem e perdoa quase tudo.',
 L: 3.90, wb: 2.48, fo: .72, W: 1.78, H: 1.37, r: .33, tw: .22, alt: .18, c: .065, nr: .06, nt: .05, af: .04, ar: .03, fl: .08, flt: 'bolha',
 topo: [[0, .66], [.02, .75], [.28, .91], [.95, .95], [1, .90]], cab: { a: .28, b: .42, c: .82, d: .96, wb: .88, wt: .71, p: [.55, .75], q: .06 },
 luz: ['r4', .075, .64, .58], grade: ['ret', .60, .13, .44], par: 'cor', pods: ['capo', 4, .09], tras: ['q', .26, .72], asa: 'teto', extra: ['capoar'], roda: ['raio', 6, '#e4dfd2'],
 lib: 0, cores: [['#f2b705', '#1b1b22', '#f3efe4'], ['#7d1f2a', '#efe2c6', '#d8a83a'], ['#efece4', '#2a4a86', '#c0392b'], ['#2f3b34', '#d9692a', '#efe9da']] });

car({ id: 'aurora', nome: 'Aurora', ano: 1994, cl: 'grupoa', num: 8, motor: 'dianteiro', tr: '4', cv: 320, kg: 1230, vmax: 190, mu: 1.07, som: ['boxer', 84, 1], lag: .4,
 txt: 'Sedã de motor deitado e centro de gravidade baixo. Desliza longo, suave, e nunca surpreende.',
 L: 4.35, wb: 2.52, fo: .88, W: 1.75, H: 1.40, r: .33, tw: .22, alt: .18, c: .14, nr: .16, nt: .12, af: .10, ar: .07, fl: .03, flt: 'bolha',
 topo: [[0, .56], [.04, .69], [.14, .80], [.28, .90], [.78, .98], [.95, .98], [1, .90]], cab: { a: .29, b: .43, c: .65, d: .80, wb: .86, wt: .66, p: [.52, .66], ch: .06 },
 luz: ['f2', .24, .62, .60], grade: ['oval', .60, .10, .40], par: 'cor', pods: ['para', 2, .13], tras: ['q', .26, .76], asa: 'pedestal', extra: ['capoar', 'periscopio'], roda: ['raio', 7, '#efece4'],
 lib: 11, cores: [['#efe9da', '#2f7a4e', '#e0a32a'], ['#4a5a72', '#d9d4c6', '#d9512c'], ['#b7a68a', '#3a2a22', '#efe9da'], ['#30343c', '#27a6b8', '#efe9da']] });

car({ id: 'relampago', nome: 'Relâmpago', ano: 1996, cl: 'grupoa', num: 6, motor: 'dianteiro', tr: '4', cv: 295, kg: 1230, vmax: 188, mu: 1.09, som: ['4t', 100, 1.2], lag: .2, ativo: 1,
 txt: 'Diferencial ativo que empurra a roda de fora. Aponta para dentro da curva como nenhum outro sedã.',
 L: 4.36, wb: 2.51, fo: .90, W: 1.78, H: 1.41, r: .33, tw: .22, alt: .17, c: .055, nr: .06, nt: .05, af: .07, ar: .04, fl: .05, flt: 'arco',
 topo: [[0, .60], [.03, .70], [.28, .90], [.78, .97], [1, .96]], cab: { a: .29, b: .44, c: .66, d: .80, wb: .88, wt: .68, p: [.525, .665] },
 luz: ['f2', .27, .64, .58], grade: ['ret', .44, .20, .72], par: 'cor', pods: ['para', 2, .12], tras: ['q', .30, .74], asa: 'cisne', extra: ['capoar'], roda: ['raio', 5, '#d9d4c6'],
 lib: 3, cores: [['#27489a', '#e8762c', '#efe9da'], ['#d9d6cc', '#5b3f9b', '#23252d'], ['#2c2e38', '#8fd0b0', '#efe9da'], ['#a8322c', '#23252d', '#e8b32e']] });

car({ id: 'albatroz', nome: 'Albatroz', ano: 1994, cl: 'grupoa', num: 10, motor: 'dianteiro', tr: '4', cv: 305, kg: 1200, vmax: 190, mu: 1.07, som: ['4t', 94, 1.1], lag: .5, aero: .8,
 txt: 'Uma asa de dois andares segura a traseira. Quanto mais rápido, mais firme ele fica.',
 L: 4.20, wb: 2.55, fo: .82, W: 1.76, H: 1.42, r: .33, tw: .23, alt: .18, c: .11, nr: .12, nt: .06, af: .08, ar: .04, fl: .06, flt: 'arco',
 topo: [[0, .60], [.04, .70], [.29, .90], [.95, .96], [1, .90]], cab: { a: .30, b: .44, c: .74, d: .95, wb: .87, wt: .68, p: [.57] },
 luz: ['q2', .25, .63, .58], grade: ['oval', .58, .10, .46], par: 'cor', pods: ['para', 4, .095], tras: ['q', .22, .74], asa: 'bi', extra: ['capoar', 'lateral'], roda: ['raio', 9, '#c9ccd0'],
 lib: 8, cores: [['#1f7f86', '#ef8a6a', '#f3efe4'], ['#efece4', '#23314f', '#d9512c'], ['#3a2f55', '#e8b32e', '#efe9da'], ['#c44a30', '#efe9da', '#23252d']] });

car({ id: 'grilo', nome: 'Grilo', ano: 1997, cl: 'grupoa', num: 27, motor: 'dianteiro', tr: 'D', cv: 285, kg: 960, vmax: 192, mu: 1.08, som: ['4', 142, 1.5],
 txt: 'Kit car aspirado que grita a nove mil giros. Largo, baixo e puxado pelas rodas da frente.',
 L: 4.00, wb: 2.60, fo: .80, W: 1.88, H: 1.31, r: .33, tw: .25, twt: .20, alt: .13, c: .13, nr: .14, nt: .08, af: .08, ar: .05, fl: .12, flt: 'bolha', blf: 1.15,
 topo: [[0, .50], [.05, .63], [.15, .74], [.30, .86], [.90, .92], [1, .84]], cab: { a: .29, b: .45, c: .74, d: .95, wb: .88, wt: .68, p: [.60], ch: .06 },
 luz: ['f2', .26, .60, .60], grade: ['fenda', .40, .14, .62], par: 'cor', pods: ['nada'], tras: ['q', .22, .70], asa: 'labio', extra: ['periscopio', 'splitter'], roda: ['raio', 10, '#efece4'],
 lib: 4, cores: [['#6fb53a', '#f3efe4', '#23252d'], ['#d9d6cc', '#c0392b', '#23252d'], ['#2f5fa8', '#e8b32e', '#efe9da'], ['#e0702b', '#3a2a55', '#efe9da']] });

car({ id: 'vertice', nome: 'Vértice', ano: 2003, cl: 'moderno', num: 21, motor: 'dianteiro', tr: '4', cv: 320, kg: 1230, vmax: 196, mu: 1.12, som: ['4t', 98, 1.1], lag: .15, ativo: 1,
 txt: 'Torque cheio desde baixo e três diferenciais. O jeito mais fácil de andar rápido.',
 L: 4.02, wb: 2.46, fo: .84, W: 1.78, H: 1.36, r: .33, tw: .22, alt: .17, c: .14, nr: .18, nt: .12, af: .12, ar: .09, fl: .08, flt: 'bolha',
 topo: [[0, .54], [.05, .68], [.16, .81], [.29, .91], [.86, 1.00], [1, .88]], cab: { a: .27, b: .44, c: .72, d: .93, wb: .86, wt: .64, p: [.59], ch: .08 },
 luz: ['f2', .30, .64, .62], grade: ['oval', .52, .16, .52], par: 'cor', pods: ['para', 2, .11], tras: ['v', .20, .74], asa: 'teto', extra: ['periscopio', 'capoar'], roda: ['raio', 7, '#30343c'],
 lib: 5, cores: [['#b9c0c6', '#d9512c', '#23252d'], ['#23314f', '#8fd0b0', '#efe9da'], ['#efece4', '#7fae2f', '#23252d'], ['#8a2430', '#c9ccd0', '#23252d']] });

car({ id: 'falcao', nome: 'Falcão', ano: 2017, cl: 'moderno', num: 17, motor: 'dianteiro', tr: '4', cv: 380, kg: 1190, vmax: 206, mu: 1.18, som: ['4t', 104, 1.3], lag: .12, ativo: 1, aero: 1,
 txt: 'Aerofólio por todo lado. Feio de tão largo, e colado no chão em alta velocidade.',
 L: 4.12, wb: 2.52, fo: .84, W: 1.90, H: 1.35, r: .34, tw: .24, alt: .16, c: .10, nr: .12, nt: .07, af: .08, ar: .05, fl: .13, flt: 'bolha',
 topo: [[0, .60], [.04, .71], [.28, .91], [.92, 1.00], [1, .92]], cab: { a: .27, b: .43, c: .78, d: .95, wb: .90, wt: .69, p: [.55, .74], q: .05 },
 luz: ['f2', .30, .66, .62], grade: ['fenda', .62, .07, .50], par: 'cor', pods: ['nada'], tras: ['l', .06, .74], asa: 'bi', extra: ['splitter', 'canard', 'difusor', 'capoar', 'periscopio', 'retrovisor'], roda: ['raio', 8, '#23252d'],
 lib: 9, cores: [['#b3202c', '#1b1b22', '#f3efe4'], ['#23314f', '#e4662a', '#f3efe4'], ['#efece4', '#23252d', '#27a6b8'], ['#e8b32e', '#5b3f9b', '#23252d']] });

car({ id: 'ion', nome: 'Íon', ano: 2022, cl: 'moderno', num: 69, motor: 'dianteiro', tr: '4', cv: 500, kg: 1260, vmax: 210, mu: 1.18, som: ['hib', 104, 1.2], lag: .02, ativo: 1, aero: .7,
 txt: 'Turbo e motor elétrico somados. Sai das curvas lentas como se alguém empurrasse.',
 L: 4.24, wb: 2.63, fo: .80, W: 1.90, H: 1.36, r: .34, tw: .24, alt: .17, c: .10, nr: .10, nt: .06, af: .07, ar: .03, fl: .11, flt: 'arco',
 topo: [[0, .66], [.03, .76], [.25, .95], [.92, 1.01], [1, .94]], cab: { a: .24, b: .41, c: .77, d: .94, wb: .88, wt: .68, p: [.53], q: .16 },
 luz: ['led', .30, .70, .62], grade: ['ret', .46, .22, .62], par: 'cor', pods: ['nada'], tras: ['l', .05, .78], asa: 'teto', extra: ['splitter', 'difusor', 'entrada', 'periscopio', 'antenas'], roda: ['raio', 5, '#e4dfd2'],
 lib: 12, cores: [['#f0f1ee', '#19a9c9', '#1b1b22'], ['#1b1b22', '#b9e04a', '#f0f1ee'], ['#8a90a0', '#d9512c', '#1b1b22'], ['#5b3f9b', '#f2c230', '#1b1b22']] });

car({ id: 'broto', nome: 'Broto', ano: 2021, cl: 'moderno', num: 77, motor: 'dianteiro', tr: 'D', cv: 212, kg: 1080, vmax: 178, mu: 1.12, som: ['3t', 88, 1], lag: .3,
 txt: 'Categoria de entrada. Tração dianteira honesta para aprender a frear com o pé esquerdo.',
 L: 4.06, wb: 2.50, fo: .82, W: 1.74, H: 1.42, r: .33, tw: .20, alt: .17, c: .15, nr: .17, nt: .13, af: .11, ar: .08, fl: 0, flt: 'nada',
 topo: [[0, .60], [.05, .74], [.15, .85], [.27, .94], [.88, 1.01], [1, .92]], cab: { a: .25, b: .42, c: .80, d: .96, wb: .88, wt: .67, p: [.52, .72], ch: .07 },
 luz: ['f2', .28, .70, .62], grade: ['ret', .48, .16, .48], par: 'cor', pods: ['para', 4, .08], tras: ['v', .17, .80], asa: 'labio', extra: ['barrosas'], roda: ['raio', 6, '#f0ede4'],
 lib: 10, cores: [['#8ccf4d', '#f3efe4', '#23314f'], ['#f2a7b8', '#5b3f9b', '#f3efe4'], ['#efece4', '#d9512c', '#23252d'], ['#3a6fb0', '#f2c230', '#efe9da']] });

car({ id: 'quilowatt', nome: 'Quilowatt', ano: 2023, cl: 'moderno', num: 99, motor: 'elétrico', tr: '4', cv: 680, kg: 1400, vmax: 194, mu: 1.17, som: ['ele', 180, 1], lag: 0, aero: .5,
 txt: 'Elétrico de rallycross. A largada é brutal e silenciosa, mas o peso da bateria cobra na freada.',
 L: 4.10, wb: 2.56, fo: .78, W: 1.88, H: 1.36, r: .34, tw: .25, alt: .16, c: .07, nr: .08, nt: .05, af: .06, ar: .04, fl: .10, flt: 'caixa',
 topo: [[0, .70], [.03, .79], [.22, .96], [.94, 1.03], [1, .96]], cab: { a: .20, b: .39, c: .80, d: .96, wb: .88, wt: .68, p: [.52], q: .12 },
 luz: ['led', .60, .74, .5], grade: ['nada'], par: 'cor', pods: ['nada'], tras: ['l', .045, .82], asa: 'cisne', extra: ['splitter', 'canard', 'difusor'], roda: ['disco', 5, '#24262e'],
 lib: 12, cores: [['#20222a', '#e6317f', '#3fe0c5'], ['#efece4', '#5ad12f', '#20222a'], ['#2a3fd0', '#f0f1ee', '#f2c230'], ['#c9ccd0', '#e4662a', '#20222a']] });

car({ id: 'mandacaru', nome: 'Mandacaru', ano: 2024, cl: 'raid', num: 202, motor: 'central', tr: '4', cv: 365, kg: 2010, vmax: 178, mu: 1.02, som: ['v8', 66, .9], tipo: 'picape',
 txt: 'Picape de deserto com rodas de um metro. Pesada para virar e impossível de parar na neve fofa.',
 L: 4.86, wb: 3.00, fo: .84, W: 2.20, H: 1.86, r: .46, tw: .32, alt: .42, c: .09, nr: .10, nt: .05, af: .08, ar: .03, fl: .14, flt: 'caixa', terra: .15, mole: 2,
 topo: [[0, .98], [.03, 1.08], [.26, 1.27], [.66, 1.32], [1, 1.30]], cab: { a: .25, b: .39, c: .58, d: .65, wb: .82, wt: .64, p: [.50], q: .04 },
 luz: ['led', .26, .96, .60], grade: ['ret', .86, .26, .62], par: 'tubo', pods: ['teto', 6, .075], tras: ['v', .24, .95], asa: 'nada', extra: ['cacamba', 'periscopio', 'orelha'], roda: ['raio', 8, '#24262e'],
 lib: 3, cores: [['#b98a4e', '#23252d', '#e4662a'], ['#efece4', '#b0302a', '#23252d'], ['#3f5a4a', '#d8b45a', '#efe9da'], ['#30343c', '#27a6b8', '#efe9da']] });

/* ───────── construtor ───────── */
function construir(T, d) {
 const P = [], N = [], Cc = [], M = [], K = [];
 const V = (x, y, z) => [x, y, z], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
 const lerp = (a, b, t) => a + (b - a) * t, clamp = (x, a, b) => Math.min(b, Math.max(a, x));
 const PRETO = [.018, .018, .022], VIDRO = [.012, .014, .02], CROMO = [.62, .62, .60], BR = [1, 1, 1];
 // aM = rugosidade, metal, emissão, código (0 fixo, 1 pintura com desenho, 2 cor da faixa, 3 pneu, 4 cor de detalhe, 5 cor do corpo)
 const PT = [.26, 0, 0, 1], CO = [.28, 0, 0, 5], FX = [.30, 0, 0, 2], DT = [.32, 0, 0, 4], PL = [.6, 0, 0, 0], BO = [.95, 0, 0, 0], VI = [.05, 0, 0, 0], ME = [.22, 1, 0, 0], FA = [.1, 0, 1, 0], LA = [.2, 0, .55, 0], LB = [.2, 0, .35, 0];
 const tris = []; // superfície para encaixar peças
 const malha = (ts, col, mt, k, cr = .8, guarda) => {
  const fn = ts.map(t => { const n = cruz(sub(t[1], t[0]), sub(t[2], t[0])), l = Math.hypot(...n) || 1; return { n: [n[0] / l, n[1] / l, n[2] / l], a: l } });
  const mp = new Map(), ch = p => Math.round(p[0] * 2e3) + ',' + Math.round(p[1] * 2e3) + ',' + Math.round(p[2] * 2e3);
  ts.forEach((t, i) => t.forEach(p => { const c = ch(p); (mp.get(c) || mp.set(c, []).get(c)).push(i) }));
  ts.forEach((t, i) => { if (fn[i].a < 1e-7) return; for (const p of t) { const s = [0, 0, 0]; for (const j of mp.get(ch(p))) if (dot(fn[i].n, fn[j].n) > cr) for (let q = 0; q < 3; q++)s[q] += fn[j].n[q] * fn[j].a; const l = Math.hypot(...s) || 1; P.push(...p); N.push(s[0] / l, s[1] / l, s[2] / l); Cc.push(...col); M.push(...mt); K.push(k ? 1 : 0) } });
  if (guarda) tris.push(...ts);
 };
 const m4 = new T.Matrix4();
 const geo = (g, col, mt, mx) => { g = g.index ? g.toNonIndexed() : g; if (mx) g.applyMatrix4(mx); const p = g.attributes.position, n = g.attributes.normal; for (let i = 0; i < p.count; i++) { P.push(p.getX(i), p.getY(i), p.getZ(i)); N.push(n.getX(i), n.getY(i), n.getZ(i)); Cc.push(...col); M.push(...mt); K.push(0) } };
 // caixa de canto arredondado, para a luz correr na quina
 const caixa = (w, h, l) => { const mn = Math.min(w, h, l); if (mn < .035) return new T.BoxGeometry(w, h, l); const r = Math.min(mn * .30, .035), s = [w / 2, h / 2, l / 2], p = [], n = [], E = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  const v = (sg, e) => [0, 1, 2].map(i => sg[i] * (i === e ? s[i] : s[i] - r)), nn = (sg, e) => E[e].map(q => q * sg[e]);
  const tr = (a, b, c) => { const A = v(...a), B = v(...b), D = v(...c), q = cruz(sub(B, A), sub(D, A)), m = nn(...a).map((k, i) => k + nn(...b)[i] + nn(...c)[i]), o = dot(q, m) > 0 ? [a, b, c] : [a, c, b]; for (const k of o) { p.push(...v(...k)); n.push(...nn(...k)) } };
  for (let e = 0; e < 3; e++) for (const g of [-1, 1]) { const a = (e + 1) % 3, b = (e + 2) % 3, k = (i, j) => { const q = [0, 0, 0]; q[e] = g; q[a] = i; q[b] = j; return [q, e] }; tr(k(-1, -1), k(1, -1), k(1, 1)); tr(k(-1, -1), k(1, 1), k(-1, 1)); }
  for (let e = 0; e < 3; e++) for (const i of [-1, 1]) for (const j of [-1, 1]) { const a = (e + 1) % 3, b = (e + 2) % 3, k = (m, f) => { const q = [0, 0, 0]; q[e] = m; q[a] = i; q[b] = j; return [q, f] }; tr(k(-1, a), k(1, a), k(1, b)); tr(k(-1, a), k(1, b), k(-1, b)) }
  for (const i of [-1, 1]) for (const j of [-1, 1]) for (const k of [-1, 1]) tr([[i, j, k], 0], [[i, j, k], 1], [[i, j, k], 2]);
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); return g };
 const cx = (w, h, l, x, y, z, col = PRETO, mt = PL, rx = 0, ry = 0, rz = 0) => { const g = caixa(w, h, l); if (rx || ry || rz) g.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(rx, ry, rz))); geo(g.translate(x, y, z), col, mt) };
 const barra = (A, B, w, h, col = PRETO, mt = PL, tubo) => { const a = new T.Vector3(...A), v = new T.Vector3(...B).sub(a), l = v.length(); const g = tubo ? new T.CylinderGeometry(w / 2, w / 2, l, 7).rotateX(Math.PI / 2) : new T.BoxGeometry(w, h, l + .01); const o = new T.Matrix4().lookAt(new T.Vector3(), v, Math.abs(v.y) > l * .98 ? new T.Vector3(0, 0, 1) : new T.Vector3(0, 1, 0)); o.setPosition(a.addScaledVector(v, .5)); geo(g, col, mt, o) };
 const cil = (r, r2, l, x, y, z, col, mt, seg = 18, rx = Math.PI / 2, rz = 0) => geo(new T.CylinderGeometry(r, r2, l, seg).applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(rx, 0, rz))).translate(x, y, z), col, mt);

 const rt = d.rt || d.r, twt = d.twt || d.tw, zF = d.wb / 2, zR = -d.wb / 2, zn = zF + d.fo, zt = zn - d.L, L = d.L, Z = t => zn - t * L, Tt = z => (zn - z) / L;
 const RaF = d.r + .075, RaR = rt + .075, w0 = d.W / 2 - d.fl;
 const topo = t => { const p = d.topo; if (t <= p[0][0]) return p[0][1]; for (let i = 1; i < p.length; i++)if (t <= p[i][0]) return lerp(p[i - 1][1], p[i][1], (t - p[i - 1][0]) / (p[i][0] - p[i - 1][0])); return p[p.length - 1][1] };
 const fundo = t => d.alt + (t < .09 ? (.09 - t) / .09 * .05 : 0) + (t > .88 ? (t - .88) / .12 * .09 : 0);
 const meia = t => { let w = 1; const f = 1 - t / .27; if (f > 0) w -= d.af * f * f; const r = (t - .74) / .26; if (r > 0) w -= d.ar * r * r; return w0 * w };
 const calo = z => d.flt === 'bolha' ? d.fl * ((d.blf ?? 1) * Math.exp(-Math.pow((z - zF) / (RaF * 1.28), 4)) + Math.exp(-Math.pow((z - zR) / (RaR * 1.28), 4))) : 0;
 const secao = (t, sh = 0) => { const z = Z(t), w = Math.max(.1, meia(t) - sh), yt = topo(t) - sh * .75, yb = fundo(t) + sh * .5, c = Math.min(d.c, (yt - yb) * .45, w * .5), b = calo(z), cr = d.cr ?? .025, tb = .955, ws = w * tb + b * .55;
  const h = [[0, yt + cr], [w * .55, yt + cr * .75], [ws - c * 1.5, yt + cr * .22], ...[0, .2, .4, .6, .8, 1].map(f => { const g = 1 - f, x0 = ws - c, x2 = lerp(ws, w + b, .5); return [g * g * x0 + 2 * f * g * (ws + b * .1) + f * f * x2, g * g * (yt + cr * .1) + 2 * f * g * yt + f * f * (yt - c * 1.05)] }), [w + b, lerp(yt - c, yb, .38)], [w + b, lerp(yt - c, yb, .72)], [w * .94 + b * .8, yb], [0, yb]];
  return h };
 const anel = (h, z) => { const a = h.map(p => V(p[0], p[1], z)); for (let i = h.length - 2; i > 0; i--)a.push(V(-h[i][0], h[i][1], z)); return a };
 const loft = (an, col, mt, k, cr, g) => { const ts = [], n = an[0].length; for (let i = 0; i < an.length - 1; i++)for (let j = 0; j < n; j++) { const a = an[i][j], b = an[i][(j + 1) % n], c = an[i + 1][j], e = an[i + 1][(j + 1) % n]; ts.push([a, c, b], [b, c, e]) }
  for (const [r, s] of [[an[0], 1], [an[an.length - 1], 0]]) { const m = [0, r.reduce((q, p) => q + p[1], 0) / n, r[0][2]]; for (let j = 0; j < n; j++) { const a = r[j], b = r[(j + 1) % n]; ts.push(s ? [m, a, b] : [m, b, a]) } } malha(ts, col, mt, k, cr, g) };
 { const an = [], ts = new Set(d.topo.map(p => p[0])); for (let i = 0; i <= 26; i++)ts.add(i / 26); const tn = d.nr / L, tr = 1 - d.nt / L;
  for (let i = 0; i <= 4; i++) { const f = i / 4 * Math.PI / 2, s = secao(d.nr * (1 - Math.cos(f)) / L, d.nr * (1 - Math.sin(f))); an.push(anel(s, zn - d.nr * (1 - Math.cos(f)))) }
  for (const t of [...ts].sort((a, b) => a - b)) if (t > tn + .004 && t < tr - .004) an.push(anel(secao(t), Z(t)));
  for (let i = 4; i >= 0; i--) { const f = i / 4 * Math.PI / 2; an.push(anel(secao(1 - d.nt * (1 - Math.cos(f)) / L, d.nt * (1 - Math.sin(f))), zt + d.nt * (1 - Math.cos(f)))) }
  loft(an, BR, PT, 1, .62, 1) }
 // encaixe por raio: eixo 0, 1 ou 2, sentido, e as outras duas coordenadas
 const raio = (eixo, sg, u, v) => { const i1 = (eixo + 1) % 3, i2 = (eixo + 2) % 3; let b = -1e9; for (const t of tris) { const [A, B, D] = t, d1 = (B[i1] - A[i1]) * (D[i2] - A[i2]) - (B[i2] - A[i2]) * (D[i1] - A[i1]); if (Math.abs(d1) < 1e-9) continue; const p = ((u - A[i1]) * (D[i2] - A[i2]) - (v - A[i2]) * (D[i1] - A[i1])) / d1, q = ((B[i1] - A[i1]) * (v - A[i2]) - (B[i2] - A[i2]) * (u - A[i1])) / d1; if (p >= -1e-6 && q >= -1e-6 && p + q <= 1.000001) { const h = (A[eixo] + (B[eixo] - A[eixo]) * p + (D[eixo] - A[eixo]) * q) * sg; if (h > b) b = h } } return b < -1e8 ? null : b * sg };
 const fz = (x, y) => raio(2, 1, x, y) ?? zn, tz = (x, y) => raio(2, -1, x, y) ?? zt, ly = (x, z) => raio(1, 1, z, x) ?? topo(Tt(z)), lx = (y, z) => raio(0, 1, y, z) ?? w0;

 // miolo escuro
 const buggy = d.tipo === 'buggy', picape = d.tipo === 'picape';
 cx((w0 - Math.max(d.tw, twt)) * 1.9, .34, L * .84, 0, d.alt + .17, (zn + zt) / 2);

 /* cabine */
 let teto = d.H, ladoCab = null;
 if (d.cab) {
  const q = d.cab, ch = q.ch ?? .045, za = Z(q.a), zb = Z(q.b), zc = Z(q.c), zd = Z(q.d), ya = topo(q.a) - .03, yd = topo(q.d) - .03, WB = q.wb * w0, WT = q.wt * w0, H = d.H - .02;
  const nos = [[za, ya], [lerp(za, zb, .5), lerp(ya, H - .035, .53)], [zb, H - .035], [lerp(zb, zc, .5), H], [zc, H - .035], [lerp(zc, zd, .55), lerp(H - .035, yd, .5)], [zd, yd]];
  const base = z => lerp(ya, yd, clamp((za - z) / (za - zd), 0, 1)), xs = y => lerp(WB, WT, clamp((y - Math.min(ya, yd)) / (H - Math.min(ya, yd)), 0, 1)), prof = z => { for (let i = 1; i < nos.length; i++)if (z >= nos[i][0]) return lerp(nos[i - 1][1], nos[i][1], (nos[i - 1][0] - z) / (nos[i - 1][0] - nos[i][0])); return yd };
  const linha = (z, y) => { const w = xs(y - ch); return [V(w, y - ch, z), V(w - ch * .3, y - ch * .3, z), V(w - ch, y, z), V(0, y + .018, z), V(-w + ch, y, z), V(-w + ch * .3, y - ch * .3, z), V(-w, y - ch, z)] };
  const ts = [], ls = nos.map(n => linha(...n)); for (let i = 0; i < ls.length - 1; i++)for (let j = 0; j < 6; j++)ts.push([ls[i][j], ls[i][j + 1], ls[i + 1][j]], [ls[i][j + 1], ls[i + 1][j + 1], ls[i + 1][j]]);
  const zs = [...new Set([...nos.map(n => n[0]), ...Array.from({ length: 13 }, (_, i) => lerp(za, zd, i / 12))])].sort((a, b) => b - a);
  for (let i = 0; i < zs.length - 1; i++) { const z1 = zs[i], z2 = zs[i + 1]; for (const s of [1, -1]) { const p = (z, y) => V(s * xs(y), y, z), a = p(z1, prof(z1) - ch), b = p(z2, prof(z2) - ch), c = V(s * WB, base(z1) - .05, z1), e = V(s * WB, base(z2) - .05, z2); ts.push(s > 0 ? [a, b, c] : [a, c, b], s > 0 ? [b, e, c] : [b, c, e]) } }
  malha(ts, BR, PT, 0, .66, 1);
  // vidros
  const vidro = (i0, i1, s0, s1, mg) => { const A = nos[i0], B = nos[i1], R = nos[(i0 + i1) / 2], pt = (s, f) => { const z = lerp(A[0], B[0], s), y = prof(z), w = xs(y - ch) - ch - mg; const dz = B[0] - A[0], dy = B[1] - A[1], l = Math.hypot(dz, dy), nx = -dy / l * Math.sign(-dz), ny = Math.abs(dz) / l; return V(f * w, y + (1 - Math.abs(f)) * .018 + ny * .010, z + (i0 === 0 ? 1 : -1) * Math.abs(dy) / l * .010) }; const g = []; const st = [s0, .5, s1]; for (let a = 0; a < 2; a++)for (const [f, h] of [[-1, 0], [0, 1]]) { const p = pt(st[a], f), q2 = pt(st[a], h), r = pt(st[a + 1], f), u = pt(st[a + 1], h); g.push([p, q2, r], [q2, u, r]) } malha(g, VIDRO, VI, 0, .5) };
  vidro(0, 2, .07, .93, .035); vidro(4, 6, .10, d.cab.vt ?? .82, .05);
  const lim = [za, ...q.p.map(Z), zd + (q.q || 0) * L], larg = .075;
  for (let i = 0; i < lim.length - 1; i++) { let z0 = lim[i] - (i ? larg / 2 : .10), z1 = lim[i + 1] + (i === lim.length - 2 ? .10 : larg / 2); const g = []; const n = 9; for (let j = 0; j < n; j++) { const a = lerp(z0, z1, j / n), b = lerp(z0, z1, (j + 1) / n), ta = prof(a) - ch - .035, tb = prof(b) - ch - .035, ba = base(a) + .055, bb = base(b) + .055; if (ta < ba && tb < bb) continue; for (const s of [1, -1]) { const p = (z, y) => V(s * (xs(y) + .007), y, z), A = p(a, Math.max(ta, ba)), B = p(b, Math.max(tb, bb)), D = p(a, ba), E = p(b, bb); g.push([A, B, D], [B, E, D]) } } if (g.length) malha(g, VIDRO, VI, 0, .5) }
  if (d.extra.includes('persiana')) for (let i = 1; i < 7; i++) { const s = i / 7, z = lerp(zc, zd, s), y = prof(z); cx((xs(y) - ch) * 1.8, .018, Math.max(.07, (zc - zd) / 9), 0, y + .035, z, BR, CO, .12) }
  ladoCab = { zs: [za, zb, zc, zd], prof, xs, base, ch };
  // retrovisor
  const mr = d.extra.includes('retrovisor') ? 1.25 : 1; for (const s of [-1, 1]) { const y = ya + .13, x = xs(y); cx(.17 * mr, .10 * mr, .09, s * (x + .12), y, za - (za - zb) * .32, d.ano > 1980 ? BR : CROMO, d.ano > 1980 ? CO : ME); cx(.10, .02, .03, s * (x + .02), y - .02, za - (za - zb) * .32) }
 }
 const yMax = z => { const y = raio(1, 1, z, 0); return y ?? topo(Tt(z)) };

 /* paralamas */
 const arcoF = (R0, R1, dp, x, y, z, col, mt, a0 = -.10) => { const f = new T.Shape(); f.absarc(0, 0, R1, a0, Math.PI - a0, false); f.absarc(0, 0, R0, Math.PI - a0, a0, true); f.closePath(); geo(new T.ExtrudeGeometry(f, { depth: dp, bevelEnabled: true, bevelSize: .012, bevelThickness: .02, bevelSegments: 1, curveSegments: 16 }).translate(0, 0, -dp / 2).rotateY(Math.PI / 2), col, mt, m4.makeTranslation(x, y, z)) };
 for (const [z, r, R0, tw] of [[zF, d.r, RaF, d.tw], [zR, rt, RaR, twt]]) for (const s of [-1, 1]) {
  if (d.flt === 'arco') { const x0 = lx(r + R0 * .5, z), dp = d.W / 2 - x0 + .10; arcoF(R0 - .012, R0 + .085, dp, s * (d.W / 2 - dp / 2), r, z, BR, d.ano < 1980 ? CO : PT) }
  if (d.flt === 'caixa') { const x0 = lx(r + R0 * .3, z), dp = d.W / 2 - x0 + .10, h = Math.min(topo(Tt(z)) - .05, r + R0 + .13) - r, f = new T.Shape(), a = R0 + .22, b = R0 + .02; f.moveTo(-a, -r * .42); f.lineTo(-a, h * .45); f.lineTo(-b * .72, h); f.lineTo(b * .72, h); f.lineTo(a, h * .45); f.lineTo(a, -r * .42); f.lineTo(R0, -r * .42); f.absarc(0, 0, R0 - .01, -.25, Math.PI + .25, false); f.lineTo(-R0, -r * .42); f.closePath();
   geo(new T.ExtrudeGeometry(f, { depth: dp, bevelEnabled: true, bevelSize: .02, bevelThickness: .035, bevelSegments: 1, curveSegments: 14 }).translate(0, 0, -dp / 2).rotateY(Math.PI / 2), BR, PT, m4.makeTranslation(s * (d.W / 2 - dp / 2 - .02), r, z)) }
  if (d.flt === 'cicle') arcoF(r + .05, r + .075, tw * 1.05, s * (d.W / 2 - tw / 2), r, z, BR, CO, .45);
  if (!buggy) cx(tw * .95, .26, .018, s * (d.W / 2 - d.fl * .5 - tw * .55), d.alt + .02, z - R0 - .02, PRETO, BO);
 }

 /* frente */
 const [gt, gy, gh, gw] = d.grade, yMidF = (topo(0) + fundo(0)) / 2;
 const placaZ = (x, y) => fz(Math.min(x, w0 * .8), y);
 if (gt === 'ret') { const z = fz(0, gy); cx(gw * w0 * 2, gh, .06, 0, gy, z - .005); for (let i = -1; i <= 1; i++)cx(gw * w0 * 1.94, .012, .02, 0, gy + i * gh * .28, z + .03, [.2, .2, .21], ME) }
 if (gt === 'barra') { const z = fz(0, gy); cx(gw * w0 * 2, gh, .05, 0, gy, z); for (let i = 0; i < 9; i++)cx(.014, gh * .9, .02, (i - 4) / 4.4 * gw * w0, gy, z + .028, CROMO, ME) }
 if (gt === 'fenda') { const z = fz(0, gy); cx(gw * w0 * 2, gh, .07, 0, gy, z - .012) }
 if (gt === 'oval') { const z = fz(0, gy), g = new T.CylinderGeometry(1, 1, .08, 24).rotateX(Math.PI / 2).scale(gw * w0, gh, 1).translate(0, gy, z - .01); geo(g, PRETO, PL); const a = new T.TorusGeometry(1, .06, 6, 28).scale(gw * w0, gh, .25).translate(0, gy, z + .03); geo(a, d.ano < 1980 ? CROMO : BR, d.ano < 1980 ? ME : CO) }
 const [lt, ls, lyy, lxx] = d.luz, LQ = [1, .93, .78], far = [];
 const olho = (x, y, r, z) => { const zz = z ?? fz(Math.abs(x), y); cil(r * 1.16, r * .9, .16, x, y, zz - .045, d.ano < 1980 ? CROMO : PRETO, d.ano < 1980 ? ME : PL); cil(r, r, .02, x, y, zz + .045, LQ, FA); far.push([x, y, zz + .06]) };
 if (lt === 'r2' || lt === 'o2') for (const s of [-1, 1]) { const x = s * w0 * (lt === 'o2' ? .72 : lxx * 1.28); if (lt === 'o2') { const z = Z(.055), y = ly(Math.abs(x), z); const g = new T.CylinderGeometry(ls * 1.12, ls * 1.2, .42, 18).rotateX(Math.PI / 2 - .30); geo(g.translate(x, y - .02, z - .12), BR, CO); const g2 = new T.CylinderGeometry(ls, ls, .02, 18).rotateX(Math.PI / 2 - .30); geo(g2.translate(x, y + .045, z + .09), LQ, FA); far.push([x, y + .05, z + .12]) } else olho(x, lyy, ls) }
 if (lt === 'r4') for (const s of [-1, 1]) { olho(s * w0 * lxx * 1.42, lyy, ls); olho(s * (w0 * lxx * 1.42 - ls * 2.5), lyy, ls * .92) }
 if (lt === 'q2') for (const s of [-1, 1]) { const x = s * w0 * lxx * 1.24, z = fz(Math.abs(x), lyy); cx(ls * 1.12, ls * .62, .10, x, lyy, z - .03); cx(ls, ls * .5, .02, x, lyy, z + .03, LQ, FA); cx(.05, ls * .5, .09, x + s * ls * .60, lyy, z - .03, [1, .35, .03], LB); far.push([x, lyy, z + .05]) }
 if (lt === 'pop') for (const s of [-1, 1]) { const x = s * w0 * lxx * 1.15, z = Z(.16), y = ly(Math.abs(x), z); cx(ls * 1.5, ls * .8, .16, x, y + ls * .28, z, BR, CO); cx(ls * 1.3, ls * .55, .02, x, y + ls * .32, z + .085, LQ, FA); far.push([x, y + ls * .3, z + .1]) }
 if (lt === 'f2') for (const s of [-1, 1]) { const ts = [], x0 = s * w0 * .46, x1 = s * w0 * .90, hz = (x, y) => fz(Math.min(Math.abs(x), w0 * .90), y) + .012; const n = 5; for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n, xa = lerp(x0, x1, a), xb = lerp(x0, x1, b), al = lyy - .01 + a * .02, bl = lyy - .01 + b * .02, ah = lyy + ls * (.18 + a * .24), bh = lyy + ls * (.18 + b * .24); const p = (x, y) => { const q = raio(2, 1, Math.abs(x), y); return V(x, y, (q ?? hz(x, lyy)) + .012) }; ts.push([p(xa, al), p(xb, bl), p(xa, ah)], [p(xb, bl), p(xb, bh), p(xa, ah)]) } malha(ts, LQ, FA, 0, .5); far.push([s * w0 * .68, lyy + ls * .15, hz(w0 * .68, lyy) + .03]) }
 if (lt === 'led') for (const s of [-1, 1]) { const x = s * w0 * .62, z = fz(Math.abs(x), lyy); cx(w0 * .44, .055, .10, x, lyy, z - .035, PRETO, PL, 0, s * .22); cx(w0 * .40, .022, .02, x, lyy, z + .025, LQ, FA, 0, s * .22); cx(.022, .15, .02, s * w0 * .84, lyy - .09, fz(w0 * .84, lyy - .06) + .02, LQ, FA); far.push([x, lyy, z + .05]); if (d.id === 'quilowatt' && s > 0) cx(w0 * .9, .014, .02, 0, lyy + .03, fz(0, lyy + .03) + .012, LQ, FA) }
 if (lt === 'pe') for (const s of [-1, 1]) { const z = Z(.12), x = s * w0 * .62; barra([x, .55, z], [x, .78, z + .02], .03, .03, CROMO, ME, 1); olho(x, .82, ls, z + .04) }
 // para-choques
 const yp = d.alt + .13;
 if (d.par === 'cromo') { const z = fz(0, yp + .06) + .05; cx(w0 * 1.86, .075, .05, 0, yp + .06, z, CROMO, ME); cx(w0 * 1.86, .075, .05, 0, yp + .10, tz(0, yp + .14) - .04, CROMO, ME); for (const s of [-1, 1]) { cx(.05, .14, .06, s * w0 * .45, yp + .08, z + .01, CROMO, ME); cx(.05, .075, .22, s * w0 * .94, yp + .06, z - .10, CROMO, ME) } }
 if (d.par === 'preto') { cx(w0 * 1.96, .15, .16, 0, yp + .04, fz(0, yp + .08) - .02); cx(w0 * 1.96, .15, .16, 0, yp + .12, tz(0, yp + .16) + .02) }
 if (d.par === 'cor') { const z = fz(0, yp + .06); cx(w0 * 1.1, .13, .10, 0, yp + .06, z - .02); for (const s of [-1, 1]) cx(w0 * .26, .13, .08, s * w0 * .74, yp + .06, fz(w0 * .74, yp + .08) - .015); cx(w0 * 1.5, .10, .10, 0, yp + .10, tz(0, yp + .14) + .03) }
 if (d.par === 'tubo') { const z = fz(0, yp + .1) + .10, k = picape ? 1.4 : 1; for (const y of [yp + .05, yp + .05 + .20 * k]) barra([-w0 * .7, y, z], [w0 * .7, y, z], .05, .05, buggy ? CROMO : PRETO, buggy ? ME : PL, 1); for (const s of [-1, 1]) { barra([s * w0 * .7, yp + .05, z], [s * w0 * .7, yp + .05 + .20 * k, z], .05, .05, buggy ? CROMO : PRETO, buggy ? ME : PL, 1); barra([s * w0 * .5, yp + .05 + .1 * k, z], [s * w0 * .5, yp + .05 + .1 * k, z - .3], .05, .05, PRETO, PL, 1) } if (picape) cx(w0 * 1.5, .02, .5, 0, yp - .02, z - .22, CROMO, ME, -.45) }
 // faróis extras
 const [pl, pn, pr] = d.pods;
 if (pl !== 'nada') for (let i = 0; i < pn; i++) { const f = pn === 2 ? (i ? 1 : -1) * .42 : lerp(-1, 1, i / (pn - 1)) * .74, x = f * w0; let y, z;
  if (pl === 'capo') { z = Z(.035) ; y = ly(Math.abs(x), z - .08) + pr * .92; z += .0 } else if (pl === 'teto') { if (buggy) { y = d.H + .02; z = -.10 } else { z = ladoCab.zs[1] + .02; y = d.H + pr * .8 } } else { y = yp + .15 + pr * .4; z = fz(Math.abs(x), y) + .09 }
  cil(pr * 1.12, pr * .82, .11, x, y, z, PRETO, PL); cil(pr, pr, .016, x, y, z + .058, LQ, FA); far.push([x, y, z + .07]) }
 if (pl === 'capo') cx(w0 * 1.3, .02, .03, 0, ly(0, Z(.035) - .06) + .015, Z(.05), PRETO, PL);
 if (pl === 'teto' && !buggy) cx(w0 * 1.25, .035, .05, 0, d.H + .005, ladoCab.zs[1] - .03);

 /* traseira */
 const [at, as, ay] = d.tras, VM = [1, .03, .02], LJ = [1, .33, .03];
 for (const s of [-1, 1]) {
  if (at === 'q') { const x = s * w0 * .70, z = tz(Math.abs(x), ay); cx(as * 1.12, .19, .05, x, ay, z + .005); cx(as * .64, .15, .02, x + s * as * .19, ay, z - .025, VM, LA); cx(as * .32, .15, .02, x - s * as * .32, ay, z - .025, LJ, LB) }
  if (at === 'r') for (let i = 0; i < 2; i++) { const x = s * w0 * (.80 - i * as * 3.1), z = tz(Math.abs(x), ay); cil(as * 1.2, as * 1.2, .05, x, ay, z + .01, d.ano < 1980 ? CROMO : PRETO, d.ano < 1980 ? ME : PL, 16); cil(as, as, .02, x, ay, z - .02, i ? LJ : VM, i ? LB : LA, 16) }
  if (at === 'v') { const x = s * w0 * .84, z = tz(Math.abs(x), ay); cx(.13, as * 1.1, .06, x, ay, z + .01); cx(.10, as * .62, .02, x, ay + as * .2, z - .025, VM, LA); cx(.10, as * .30, .02, x, ay - as * .32, z - .025, LJ, LB) }
 }
 if (at === 'l') { const z = tz(0, ay); cx(w0 * 1.62, as * 1.7, .05, 0, ay, z + .012); cx(w0 * 1.54, as, .02, 0, ay, z - .018, VM, LA); for (const s of [-1, 1]) cx(.05, as * 2.6, .03, s * w0 * .80, ay - as * .6, tz(w0 * .78, ay - as * .6) - .012, VM, LA) }
 const yEsc = d.alt + .06; const ne = { v8: 2, v6: 3, ele: 0, '2t': 1, '5t': 1 }[d.som[0]] ?? (d.ano > 2000 ? 1 : 2);
 for (let i = 0; i < ne; i++) { const rr = ne === 1 ? .062 : .045, x = (d.som[0] === '5t' ? -.55 : .42) * w0 + i * rr * 2.4; cil(rr, rr, .26, x, yEsc + .03, tz(.2, yEsc + .12) - .04, [.5, .5, .52], ME, 12); cil(rr * .8, rr * .8, .01, x, yEsc + .03, tz(.2, yEsc + .12) - .172, [.01, .01, .01], BO, 12) }

 /* asas */
 const HT = d.H, asaZ = zt + .10; const lam = (w, l, y, z, rx, col = PRETO, mt = PL) => cx(w, .028, l, 0, y, z, col, mt, rx);
 const plc = (x, h, l, y, z, col = BR, mt = FX) => { for (const s of [-1, 1]) cx(.025, h, l, s * x, y, z, col, mt) };
 let painel = null;
 const yb1 = topo(1 - .06);
 if (d.asa === 'pato') { const z = zt + .06; cx(w0 * 1.78, .035, .24, 0, ly(0, zt + .12) + .035, z + .03, BR, CO, .38) }
 if (d.asa === 'labio') { const z = ladoCab.zs[2]; cx(w0 * d.cab.wt * 1.75, .035, .26, 0, ladoCab.prof(z) - .02, z - .09, BR, FX, -.02) }
 if (d.asa === 'baleia') { const z = zt + .10, y = ly(0, zt + .25) + .05; cx(w0 * 1.66, .05, .46, 0, y, z + .04, BR, CO, .16); cx(w0 * 1.70, .09, .05, 0, y + .075, z - .19); for (const s of [-1, 1]) cx(.05, .13, .42, s * w0 * .82, y + .03, z + .03) }
 if (d.asa === 'pedestal') { const y = yb1 + .27, z = zt + .12; for (const s of [-1, 1]) barra([s * w0 * .62, yb1 - .02, z + .05], [s * w0 * .62, y, z - .02], .045, .13, BR, CO); cx(w0 * 1.62, .04, .24, 0, y, z - .03, BR, CO, .10); plc(w0 * .81, .13, .28, y - .02, z - .03, BR, CO) }
 if (d.asa === 'cisne') { const y = HT + (d.H - yb1) * .02 + .02, z = zt - .02; for (const s of [-1, 1]) barra([s * w0 * .52, yb1 - .02, z + .20], [s * w0 * .52, y, z], .035, .16); lam(d.W * .90, .32, y + .03, z - .02, .20); cx(d.W * .90, .13, .025, 0, y + .055, z - .19, PRETO, PL, .25); plc(d.W * .45, .34, .46, y - .01, z, BR, FX); painel = [d.W * .86, .125, y + .055, z - .207, .25] }
 if (d.asa === 'teto') { const z = ladoCab.zs[2] - .10, y = HT + .10; for (const s of [-1, 0, 1]) barra([s * w0 * .42, HT - .06, z + .10], [s * w0 * .42, y, z], .03, .12); lam(w0 * 1.72, .32, y + .01, z - .08, .12, BR, FX); cx(w0 * 1.72, .10, .025, 0, y + .05, z - .245, PRETO, PL, .2); plc(w0 * .86, .26, .42, y - .04, z - .06, BR, DT); painel = [w0 * 1.66, .095, y + .05, z - .262, .2] }
 if (d.asa === 'bi') { const z = zt + .05, y = HT + .06, y2 = lerp(yb1, HT, .45); for (const s of [-1, 1]) barra([s * w0 * .46, yb1 - .03, z + .16], [s * w0 * .46, y, z - .02], .035, .17, BR, CO); lam(w0 * 1.86, .32, y + .02, z - .05, .16, BR, CO); cx(w0 * 1.86, .09, .025, 0, y + .06, z - .21, PRETO, PL, .22); lam(w0 * 1.62, .24, y2, z - .03, .12); plc(w0 * .93, .30, .40, y - .03, z - .04, BR, DT); painel = [w0 * 1.8, .085, y + .06, z - .226, .22] }
 if (d.asa === 'caixa') { const z = ladoCab.zs[2] - .12, y = HT + .17; lam(d.W * .84, .42, y + .05, z - .05, .16, BR, FX); lam(d.W * .84, .30, y - .12, z - .02, .10); plc(d.W * .42, .36, .56, y - .02, z - .03, BR, FX); cx(d.W * .84, .12, .025, 0, y + .10, z - .27, PRETO, PL, .2); for (const s of [-1, 1]) cx(.03, .26, .22, s * w0 * .5, HT, z + .06); painel = [d.W * .82, .115, y + .10, z - .287, .2] }

 /* detalhes */
 const ex = n => d.extra.includes(n);
 if (ex('dian')) { const y = d.alt + .06, z = zn + .08; lam(d.W * .98, .34, y, z - .02, -.10); cx(d.W * .98, .05, .02, 0, y + .035, z + .14, BR, FX); plc(d.W * .49, .24, .40, y + .08, z - .02, BR, FX) }
 if (ex('splitter')) { cx(d.W * .96, .022, .34, 0, d.alt - .01, zn - .10); for (const s of [-1, 1]) cx(.02, .16, .28, s * d.W * .47, d.alt + .06, zn - .16, BR, FX) }
 if (ex('canard')) for (const s of [-1, 1]) for (const k of [0, 1]) { const y = .42 + k * .16, z = zn - .26; cx(.13, .016, .30, s * (lx(y, z) + .05), y, z, PRETO, PL, .30) }
 if (ex('difusor')) { cx(w0 * 1.5, .02, .40, 0, d.alt + .10, zt + .06, PRETO, PL, .40); for (let i = -3; i <= 3; i++)cx(.016, .17, .36, i * w0 * .23, d.alt + .07, zt + .02) }
 if (ex('orelha')) for (const s of [-1, 1]) { const z = zR + (d.wb * .27), y = Math.min(topo(Tt(z)) - .10, .92), x = lx(y - .05, z); cx(.12, .26, .36, s * (x + .02), y - .06, z - .02, BR, CO, 0, s * .10); cx(.10, .21, .02, s * (x + .035), y - .06, z + .165) }
 if (ex('entrada')) for (const s of [-1, 1]) { const z = zR + RaR + .24, y = d.alt + .30, x = lx(y, z); cx(.07, .30, .30, s * (x + .005), y, z, PRETO, PL, 0, s * .14); for (let i = 0; i < 4; i++)cx(.05, .014, .28, s * (x + .03), y - .10 + i * .07, z, BR, CO, 0, s * .14) }
 if (ex('capoar')) { const t = d.cab.a * .56, z = Z(t); for (const s of [-1, 1]) { const x = s * w0 * .34, y = ly(Math.abs(x), z); cx(w0 * .34, .02, .26, x, y + .006, z, PRETO, PL, Math.atan2(topo(t + .03) - topo(t - .03), .06 * L)); for (let i = 0; i < 4; i++)cx(w0 * .33, .012, .03, x, y + .024, z + .09 - i * .06, BR, CO, .5) } }
 if (ex('periscopio')) { const z = d.cab ? lerp(ladoCab.zs[1], ladoCab.zs[2], .22) : 0, k = picape ? 1.4 : 1; cx(.36 * k, .13 * k, .34 * k, 0, HT + .045 * k, z, BR, CO, .10); cx(.30 * k, .09 * k, .02, 0, HT + .06 * k, z + .172 * k) }
 if (ex('teto2')) { const z = lerp(ladoCab.zs[1], ladoCab.zs[2], .72); for (const s of [-1, 1]) { cx(.22, .15, .46, s * .26, HT + .06, z, BR, CO); cx(.18, .11, .02, s * .26, HT + .065, z + .235) } }
 if (ex('lateral')) for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const y = d.alt + .42 + i * .07, z = zF - RaF - .18; cx(.03, .02, .20, s * (lx(y, z) + .008), y, z) }
 if (ex('estepe')) { const z = lerp(ladoCab.zs[1], ladoCab.zs[2], .55), y = HT + .09; for (const s of [-1, 1]) { cx(.02, .02, .72, s * .40, y - .03, z, CROMO, ME); for (const k of [-.3, .3]) cx(.02, .09, .02, s * .40, y - .06, z + k, CROMO, ME) } for (let i = 0; i < 4; i++)cx(.80, .016, .025, 0, y - .025, z - .32 + i * .21, CROMO, ME); geo(new T.TorusGeometry(d.r * .74, d.r * .26, 8, 20).rotateX(Math.PI / 2).translate(0, y + .06, z), PRETO, BO); cil(d.r * .56, d.r * .56, .07, 0, y + .05, z, [.7, .68, .62], [.5, 0, 0, 0], 16, 0) }
 if (ex('antenas')) for (const s of [-1, 1]) cil(.006, .009, .45, s * .25, HT + .22, ladoCab.zs[2] + .12, PRETO, PL, 5, -.2);
 else if (d.cab) cil(.006, .010, .62, -.22, HT + .28, lerp(ladoCab.zs[1], ladoCab.zs[2], .8), PRETO, PL, 5, -.28);
 if (d.cab) { // frisos de porta
  const zp = Z(d.cab.p[0]), zp0 = Math.min(ladoCab.zs[0] - .02, zF - RaF - .05); for (const s of [-1, 1]) { for (const z of [zp0, zp, ...(d.cab.p[1] ? [Math.max(Z(d.cab.p[1]), zR + RaR * .6)] : [])]) { const y0 = d.alt + .12, y1 = topo(Tt(z)) - d.c - .02; for (let i = 0; i < 3; i++) { const a = lerp(y0, y1, i / 3), b = lerp(y0, y1, (i + 1) / 3); barra([s * (lx(a, z) + .001), a, z], [s * (lx(b, z) + .001), b, z], .010, .012) } } const ym = topo(Tt(zp + .16)) - d.c - .09; cx(.028, .028, .13, s * (lx(ym, zp + .16) + .008), ym, zp + .16, d.ano < 1980 ? CROMO : PRETO, d.ano < 1980 ? ME : PL) } }
 if (picape) { const za = Z(.68), zb = zt + .10; cx(w0 * 1.5, .10, za - zb, 0, 1.30, (za + zb) / 2); for (const k of [0, 1]) { const z = lerp(za, zb, .3 + k * .42); geo(new T.TorusGeometry(.30, .13, 10, 24).rotateX(Math.PI / 2 - .25).translate(0, 1.44 + k * .02, z), PRETO, BO); cil(.22, .22, .10, 0, 1.44, z, [.03, .03, .035], [.4, .3, 0, 0], 16, -.25) } for (const s of [-1, 1]) { barra([s * w0 * .60, 1.28, za - .02], [s * w0 * .46, 1.80, za + .06], .06, .06, BR, DT, 1); barra([s * w0 * .46, 1.80, za + .06], [s * w0 * .62, 1.32, zb + .1], .06, .06, BR, DT, 1) } barra([-w0 * .46, 1.80, za + .06], [w0 * .46, 1.80, za + .06], .06, .06, BR, DT, 1) }
 if (buggy) { const G = BR, g = FX, h = d.H, zA = Z(.36), zB = -.10, zC = Z(.76); for (const s of [-1, 1]) { const x = s * w0 * .80, xt = s * w0 * .62; barra([x, .68, zA], [xt, h - .04, zB + .1], .05, 0, G, g, 1); barra([xt, h - .04, zB + .1], [xt, h, zC + .12], .05, 0, G, g, 1); barra([xt, h, zC + .12], [x, .66, zC - .02], .05, 0, G, g, 1); barra([xt, h, zC + .12], [s * w0 * .6, .62, zt + .06], .045, 0, G, g, 1); barra([x, .95, zB + .24], [x * .98, .98, zC], .04, 0, G, g, 1);
   geo(new T.SphereGeometry(.13, 14, 10).translate(s * w0 * .40, 1.10, zC + .34), s > 0 ? [.9, .88, .8] : [.75, .16, .06], [.25, 0, 0, 0]); cx(.20, .07, .03, s * w0 * .40, 1.11, zC + .47, VIDRO, VI); cx(.34, .36, .22, s * w0 * .40, .82, zC + .32, [.10, .11, .16], BO); cx(.36, .60, .09, s * w0 * .40, .84, zC + .16, PRETO, PL, -.18) }
  for (const z of [zB + .1, zC + .12]) barra([-w0 * .62, z > 0 || z === zB + .1 ? h - .04 : h, z], [w0 * .62, z === zB + .1 ? h - .04 : h, z], .05, 0, G, g, 1);
  geo(new T.TorusGeometry(.13, .016, 6, 18).rotateX(-.5).translate(w0 * .40, .92, zC + .66), PRETO, PL); cx(.50, .26, .40, 0, .66, zt + .02, [.10, .10, .11], [.5, .6, 0, 0]); for (const s of [-1, 1]) { cx(.20, .16, .30, s * .34, .60, zt, [.42, .42, .44], ME); cil(.035, .05, .50, s * .24, .86, zt - .10, CROMO, ME, 10, -.45) } cil(.12, .12, .06, 0, .84, zt + .08, CROMO, ME, 18, 0)
  for (const s of [-1, 1]) for (const [z, r, tw] of [[zF, d.r, d.tw], [zR, rt, twt]]) { barra([s * w0 * .7, r + .04, z + .12], [s * (d.W / 2 - tw), r, z], .035, 0, PRETO, PL, 1); barra([s * w0 * .7, r + .04, z - .12], [s * (d.W / 2 - tw), r, z], .035, 0, PRETO, PL, 1); barra([s * w0 * .55, r + .40, z], [s * (d.W / 2 - tw), r + .02, z], .05, 0, BR, DT, 1) } }

 const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setAttribute('aC', new T.Float32BufferAttribute(Cc, 3)); g.setAttribute('aM', new T.Float32BufferAttribute(M, 4)); g.setAttribute('aK', new T.Float32BufferAttribute(K, 1)); g.computeBoundingSphere();

 /* onde vão os adesivos */
 const zNum = d.cab ? lerp(Math.min(ladoCab.zs[0] - .05, zF - RaF), Z(d.cab.p[0]), .5) : .05, hN = topo(Tt(zNum)) - d.alt; const tamN = Math.min(.50, hN * .66) * (buggy ? .7 : 1), yN = d.alt + hN * .52; let xN = 0; for (const a of [-1, 0, 1]) for (const b of [-1, 0, 1]) xN = Math.max(xN, lx(yN + a * tamN * .3, zNum + b * tamN * .4));
 const zNm = zR + RaR + (zNum - tamN / 2 - (zR + RaR)) / 2, lNm = zNum - tamN / 2 - zR - RaR - .08;
 const plaT = { y: Math.min(ay - (at === 'l' ? .16 : 0), topo(1) - .12) - (at === 'l' ? 0 : .02), z: 0 }; plaT.z = tz(0, plaT.y);
 // faróis principais para o facho: no máximo quatro, espalhados
 far.sort((a, b) => a[0] - b[0]); const fac = far.length > 4 ? far.filter(p => p[1] === Math.max(...far.map(q => q[1])) || far.length <= 4).slice(0, 4) : far;
 return { g, rodas: [[d.W / 2 - d.fl * (d.flt === 'bolha' ? .12 : .08) - d.tw / 2 - (d.flt === 'bolha' ? .045 : .015), d.r, zF, d.tw], [d.W / 2 - d.fl * (d.flt === 'bolha' ? .12 : .08) - twt / 2 - (d.flt === 'bolha' ? .045 : .015), rt, zR, twt]], RaF, RaR, zF, zR, rt, numero: [xN + .012, yN, zNum, tamN], nome: lNm > .34 && !buggy ? [Math.max(lx(d.alt + .20, zNm), lx(d.alt + .30, zNm)) + .012, d.alt + .22, zNm, Math.min(lNm, .8)] : null, placa: [plaT.y, plaT.z - .036], painel, fac: fac.length ? fac : [[0, .7, zn]], tris: P.length / 9 };
}

function roda(T, r, tw, est, n, cor) {
 const P = [], N = [], Cc = [], M = [], K = []; const geo = (g, col, mt, mx) => { g = g.index ? g.toNonIndexed() : g; if (mx) g.applyMatrix4(mx); const p = g.attributes.position, q = g.attributes.normal; for (let i = 0; i < p.count; i++) { P.push(p.getX(i), p.getY(i), p.getZ(i)); N.push(q.getX(i), q.getY(i), q.getZ(i)); Cc.push(...col); M.push(...mt); K.push(0) } };
 const B = [.014, .014, .016], Pn = [.95, 0, 0, 3], c = new T.Color(cor), Co = [c.r, c.g, c.b], A = [.35, .15, 0, 0], X = new T.Matrix4(), ar = r * .66, h = tw / 2;
 geo(new T.CylinderGeometry(r * .985, r * .985, tw * .82, 30, 1, true).rotateZ(Math.PI / 2), B, Pn);
 for (const s of [-1, 1]) { const g = new T.CylinderGeometry(s > 0 ? r * .985 : ar, s > 0 ? ar : r * .985, tw * .16, 30, 1, true).rotateZ(Math.PI / 2).translate(-s * -h * .90 * 1, 0, 0); geo(new T.RingGeometry(ar, r * .97, 30).rotateY(s * Math.PI / 2).translate(s * h, 0, 0), B, Pn); geo(new T.CylinderGeometry(r * .985, r * .97, tw * .09, 30, 1, true).rotateZ(-s * Math.PI / 2).translate(s * (h - tw * .045), 0, 0), B, Pn) }
 const ng = Math.round(r * 74); for (let i = 0; i < ng; i++) { const a = i / ng * Math.PI * 2; for (const s of [-1, 1]) { X.makeRotationX(a + (s > 0 ? Math.PI / ng : 0)); geo(new T.BoxGeometry(tw * .47, r * .075, r * .115).translate(s * tw * .27, r * 1.0, 0), B, Pn, X) } }
 for (const s of [-1, 1]) { const x = s * h;
  geo(new T.CircleGeometry(ar, 26).rotateY(s * Math.PI / 2).translate(x * .72, 0, 0), [.02, .02, .024], [.7, 0, 0, 0]); geo(new T.CylinderGeometry(ar, ar * .96, Math.abs(x) * .30, 26, 1, true).rotateZ(Math.PI / 2).translate(x * .86, 0, 0), Co, A); geo(new T.TorusGeometry(ar, r * .035, 6, 28).rotateY(Math.PI / 2).translate(x * 1.0, 0, 0), Co, A);
  if (est === 'raio') { const fino = n > 7, nn = n === 4 ? 4 : n; for (let i = 0; i < nn; i++) { X.makeRotationX(i / nn * Math.PI * 2); const lw = r * (n <= 4 ? .30 : n <= 6 ? .19 : .115); geo(new T.BoxGeometry(tw * .10, ar * .82, lw).translate(x * .93, ar * .56, 0), Co, A, X); if (!fino && n > 4) { X.makeRotationX((i + .5) / nn * Math.PI * 2) } } geo(new T.CylinderGeometry(r * .20, r * .24, tw * .16, 16).rotateZ(-s * Math.PI / 2).translate(x * .95, 0, 0), Co, A) }
  if (est === 'aco') { geo(new T.CylinderGeometry(ar * .97, ar * .70, tw * .10, 26).rotateZ(-s * -Math.PI / 2).translate(x * .86, 0, 0), Co, [.5, 0, 0, 0]); for (let i = 0; i < n; i++) { X.makeRotationX(i / n * Math.PI * 2); geo(new T.CircleGeometry(ar * .11, 10).rotateY(s * Math.PI / 2).translate(x * .86 + s * tw * .054, ar * .68, 0), [.01, .01, .012], [.8, 0, 0, 0], X) } geo(new T.SphereGeometry(r * .24, 14, 8).scale(.45, 1, 1).translate(x * .90, 0, 0), [.62, .62, .60], [.22, 1, 0, 0]) }
  if (est === 'disco') { geo(new T.CylinderGeometry(ar * .98, ar * .98, tw * .05, 28).rotateZ(Math.PI / 2).translate(x * .97, 0, 0), Co, A); for (let i = 0; i < n; i++) { X.makeRotationX(i / n * Math.PI * 2); geo(new T.BoxGeometry(tw * .02, ar * .55, r * .05).translate(x * .97 + s * tw * .03, ar * .60, 0), [1, 1, 1], [.3, 0, 0, 2], X) } geo(new T.CylinderGeometry(r * .12, r * .12, tw * .08, 14).rotateZ(Math.PI / 2).translate(x * .98, 0, 0), [1, 1, 1], [.3, 0, 0, 4]) }
 }
 const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setAttribute('aC', new T.Float32BufferAttribute(Cc, 3)); g.setAttribute('aM', new T.Float32BufferAttribute(M, 4)); g.setAttribute('aK', new T.Float32BufferAttribute(K, 1)); g.computeBoundingSphere(); return g }

/* ───────── ficha técnica virando condução ───────── */
function dinamica(d) {
 const m = d.kg + 150, G = 9.81, tra = d.tr === '4' ? 1 : d.tr === 'D' ? .66 : d.motor === 'traseiro' ? .80 : d.motor === 'central' ? .74 : .66;
 const vm = d.vmax * 1.14 / 3.75, pw = d.cv * 735.5 * 1.18 / m, rol = .30, arr = Math.max(0, pw / vm - rol) / (vm * vm);
 const f = { m, vm, pw, rol, arr, trac: d.mu * G * 1.80 * tra, lat: d.mu * 27 * Math.pow(1050 / m, .10), aero: d.aero || 0, freio: d.mu * G * 2.4 * Math.pow(1150 / m, .12), resp: 8.2 * Math.pow(1050 / m, .45) * (2.45 / d.wb) * (d.motor === 'central' ? 1.18 : d.nariz ? .78 : 1), giro: 1.72 * (2.45 / d.wb) * (d.nariz ? .90 : 1) * (d.ativo ? 1.07 : 1), lag: d.lag || 0, terra: d.terra ?? 1, mole: d.mole ?? (d.ano < 1980 ? 1.35 : d.ano < 2000 ? 1 : .75), tr: d.tr, motor: d.motor, ativo: d.ativo || 0 };
 f.solta = d.tr === '4' ? 3.7 : d.tr === 'D' ? 4.3 : d.motor === 'central' ? 2.9 : 2.7; return f }

const DIN = C.map(dinamica);
// notas de 1 a 10 comparando os 25 entre si, a partir da mesma física usada na corrida
const acel = f => { let v = 0, t = 0, bo = .35; while (v < 26 && t < 30) { bo += (1 - bo) * Math.min(1, .02 / Math.max(.05, f.lag)); v += (Math.min(f.trac, f.pw * (f.lag ? .45 + .55 * bo : 1) / Math.max(v, 3)) - f.rol - f.arr * v * v) * .02; t += .02 } return t };
const bruto = DIN.map((f, i) => ({ vel: f.vm, ace: -acel(f), ade: f.lat * (1 + f.aero * .12), agi: f.resp * f.giro, est: (f.tr === '4' ? 3 : f.tr === 'D' ? 2.5 : f.motor === 'dianteiro' ? 1.5 : 1.0) + f.aero * .5 + C[i].wb * .5 + (f.ativo ? .3 : 0) - (f.lag > .6 ? .4 : 0), fre: f.freio, neve: -f.terra * 2 + (f.tr === '4' ? 1 : 0) + C[i].alt * 3 }));
const NOTAS = C.map((_, i) => { const o = {}; for (const k in bruto[0]) { const v = bruto.map(b => b[k]), a = Math.min(...v), b = Math.max(...v); o[k] = 1.5 + 8.5 * (bruto[i][k] - a) / (b - a) } return o });
// volta lançada de cada carro com o piloto automático, em segundos
const VOLTA_REF = [73.37, 76.97, 65.35, 62.13, 64.48, 68.57, 60.48, 58.98, 58.3, 56.47, 56.03, 59.4, 62.7, 62.13, 62.07, 62.05, 62.23, 59.97, 60.28, 60.65, 55.12, 54.18, 64.28, 54.22, 66.28];
window.RALI = { VOLTA_REF, CLASSES, CARROS: C, construir, roda, DIN, NOTAS, tempo100: DIN.map(acel) };
})();
