/* As seis pistas. Cada uma traz o traçado principal, as rotas internas, o relevo, o clima e o piso.
   Pontos em metros no plano do chão. Uma rota interna sai do ponto "de" e volta no ponto "ate" do traçado principal. */
(function () {
'use strict';
const P = [];
const ss = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x) }, mix = (a, b, t) => a + (b - a) * t;

/* Pisos. ad aderência, so quanto a traseira volta sozinha, ro resistência, fo castigo fora da pista, t2 perda de tração em carro de duas rodas motrizes */
const PISOS = {
 neve: { nome: 'Neve e gelo', ad: 1, so: 1, ro: 0, fo: 1, t2: 1, som: 1500 },
 barro: { nome: 'Barro', ad: .98, so: .88, ro: .45, fo: 1.15, t2: .92, som: 900 },
 lama: { nome: 'Lama', ad: .92, so: .80, ro: 1.0, fo: 1.2, t2: .86, som: 700 },
 areia: { nome: 'Areia', ad: .95, so: .84, ro: .75, fo: .55, t2: .88, som: 1900 },
 cascalho: { nome: 'Cascalho', ad: 1.09, so: 1.08, ro: .1, fo: 1, t2: .97, som: 2300 },
 rio: { nome: 'Leito de rio', ad: 1.0, so: 1, ro: 2.3, fo: 1.2, t2: .9, som: 600 },
 asfalto: { nome: 'Asfalto', ad: 1.38, so: 1.9, ro: 0, fo: 1.15, t2: 1.04, som: 420 },
 paralelo: { nome: 'Paralelepípedo', ad: 1.22, so: 1.5, ro: .1, fo: 1.15, t2: 1, som: 520 },
 cinza: { nome: 'Cinza vulcânica', ad: 1.03, so: .94, ro: .35, fo: 1, t2: .93, som: 1300 }
};

P.push({
 id: 'lago', nome: 'Lago Branco', piso: 'neve', hw: 6.4, gelo: true,
 txt: 'Neve, floresta de pinheiros e uma travessia sobre o lago congelado. A pista para aprender cada carro.',
 pts: [[-60, -260], [60, -270], [190, -250], [300, -170], [310, -50], [230, 30], [250, 130], [350, 200], [330, 300], [210, 320], [90, 250], [-20, 290], [-150, 310], [-270, 250], [-290, 130], [-200, 60], [-210, -40], [-310, -110], [-270, -230]],
 rotas: [], relevo: (x, z, n) => n.fbm(x * .0085 + 9, z * .0085 + 9, 4) * 30 - 7, enc: [9, 50], sobe: 3, grao: 2.6, berma: 1.15, saia: 2,
 sol: [.78, .235, .4], solC: [3.5, 1.95, .98], amb: [[.25, .19, .23], [.29, .31, .47], [.36, .19, .08]], nevoa: 1,
 ceu: { h0: [.78, .53, .42], h1: [1.40, .80, .36], m0: [.52, .39, .40], m1: [.92, .58, .36], t: [.24, .21, .31], nu: .62, n0: [.42, .33, .42], n1: [1.7, .98, .60], disco: 1, chao: [.42, .36, .44], est: 0 },
 chao: { fl: [.55, .735, .80], o1: [.60, .66, .76], o2: [.86, .89, .93], e1: [.48, .558, .684], e2: [.688, .752, .837], ro: [.35, .33, .38], decl: [9, 10], est: 0, ag: [.10, .20, .24], k: [.86, .86, 1, 1], k2: [.75, 1, 1, 0], lava: 0 },
 suj: [.80, .84, .90, 1], po: [.50, .47, .62, .92, .95, 1], ar: { q: 1, v: [1.6, -1.6, .6], c: [1.05, .86, .80], br: 0 },
 grade: { s: [.96, .92, 1.08], h: [1.09, 1, .83], ex: .80, raio: [1, .66, .34] },
 serra: { tipo: 'alpes', r: [.16, .16, .22], c: [.74, .77, .85], lim: 120 },
 flora: [{ g: 'pinheiro', n: 1500, d: [14, 60], e: [.62, 1.4] }, { g: 'capim', n: 1800, d: [7.6, 19], e: [1.2, 2.5], cor: [.26,.19,.11] }], neveArv: 1, marcos: '#e8431a'
});

P.push({
 id: 'mata', escala: 1.1, nome: 'Mata Vermelha', piso: 'barro', hw: 6.2,
 txt: 'Terra vermelha encharcada no meio da floresta. A pista estreita, as poças enganam e as trilhas internas são só lama.',
 pts: [[-80, -380], [90, -390], [240, -350], [330, -250], [290, -130], [390, -40], [520, 10], [540, 140], [430, 230], [290, 190], [180, 260], [220, 370], [100, 440], [-70, 420], [-160, 330], [-90, 220], [-170, 120], [-310, 150], [-430, 240], [-540, 160], [-520, 20], [-400, -50], [-430, -180], [-360, -310], [-220, -340]],
 rotas: [
  { nome: 'Trilha do Igarapé', zig: [5, 90], de: 4, ate: 9, piso: 'lama', hw: 4.4, pts: [[232, -52], [300, 40], [392, 92], [322, 134]] },
  { nome: 'Trilha da Anta', zig: [7, 95], desv: 16, de: 10, ate: 15, piso: 'lama', hw: 4.4, pts: [[112, 178], [46, 254], [0, 322], [-38, 262]] },
  { nome: 'Morro do Mirante', zig: [17, 112], de: 14, ate: 18, piso: 'barro', hw: 4.8, pts: [[-212, 392], [-302, 404], [-384, 338]] },
  { nome: 'Estrada do Barranco', de: 20, ate: 23, piso: 'barro', hw: 5.6, pts: [[-590, -76], [-572, -204], [-476, -296]] }],
 relevo: (x, z, n) => n.fbm(x * .0052 + 3, z * .0052 + 21, 4) * 74 - 14, enc: [8.5, 34], sobe: 2.4, grao: 3.4, berma: .7, saia: 14, suave: 95, saltos: [[0, .21, 1.1], [0, .66, 1.3], [3, .5, 1.6]],
 sol: [-.62, .44, .52], solC: [2.7, 2.35, 1.75], amb: [[.17, .19, .13], [.40, .47, .50], [.20, .18, .10]], nevoa: 1.45,
 ceu: { h0: [.70, .77, .76], h1: [1.10, 1.02, .82], m0: [.52, .63, .70], m1: [.82, .84, .80], t: [.30, .42, .54], nu: .85, n0: [.55, .60, .63], n1: [1.25, 1.18, 1.05], disco: .5, chao: [.24, .28, .22], est: 0 },
 chao: { fl: [.20, .42, .13], o1: [.045, .105, .03], o2: [.13, .22, .055], e1: [.20, .062, .025], e2: [.40, .145, .06], ro: [.22, .10, .055], decl: [.16, .34], est: 0, ag: [.10, .045, .022], k: [.92, .74, 1.15, .25], k2: [2.1, 1.15, 0, 0], lava: 0 },
 suj: [.30, .10, .04, 1.05], po: [.30, .15, .08, .42, .20, .10], ar: { q: .55, v: [.5, -.35, .4], c: [1.0, 1.05, .85], br: 0 },
 grade: { s: [.90, 1.02, 1.02], h: [1.05, 1.02, .90], ex: .92, raio: [1, .92, .70] },
 serra: { tipo: 'morros', r: [.055, .115, .06], c: [.09, .17, .09], lim: 400 },
 flora: [{ g: 'copa', n: 3000, d: [12.6, 62], e: [.8, 1.6] }, { g: 'palmeira', n: 420, d: [12, 40], e: [.8, 1.4] }, { g: 'arbusto', n: 1700, d: [9.8, 30], e: [.6, 1.7] }, { g: 'capim', n: 16000, d: [7.6, 19], e: [1.2, 2.5], cor: [.085,.18,.035] }], neveArv: 0, marcos: '#f0e3c4',
 lago: { lado: 1, r: 30 }, ag: [.05, .055, .03],
 fx: { 0: 'o chão liso vira barro', 2: 'a poça brilha, a borracha não', 4: 'o sol fura a neblina', 5: 'a copa das árvores desce na estrada', 6: 'o lago vira espelho', 7: 'as folhas acendem por dentro', 8: 'cada roda joga lama' }
});

P.push({
 id: 'dunas', escala: 1.1, nome: 'Mar de Dunas', piso: 'areia', hw: 9.5,
 txt: 'Pista larga, velocidade alta e areia que segura o carro. Nas cristas dá para voar, se você tiver coragem de não frear.',
 pts: [[0, -420], [180, -430], [350, -380], [480, -280], [560, -130], [500, 20], [380, 60], [340, 180], [440, 290], [400, 410], [240, 430], [100, 350], [-40, 380], [-160, 450], [-320, 420], [-440, 320], [-420, 190], [-520, 80], [-570, -80], [-480, -220], [-330, -240], [-260, -340], [-130, -400]],
 rotas: [
  { nome: 'Vale Fundo', de: 1, ate: 6, piso: 'areia', hw: 6.5, pts: [[246, -312], [178, -196], [276, -96], [246, 12]] },
  { nome: 'Crista da Duna', zig: [16, 175], de: 4, ate: 8, piso: 'areia', hw: 7, pts: [[622, -10], [612, 126], [546, 232]] },
  { nome: 'Caminho do Oásis', de: 11, ate: 15, piso: 'areia', hw: 7, pts: [[36, 246], [-92, 214], [-222, 268], [-336, 250]] },
  { nome: 'Rota das Caravanas', zig: [8, 140], de: 17, ate: 21, piso: 'areia', hw: 7, pts: [[-404, 26], [-322, -72], [-206, -132], [-176, -256]] }],
 relevo: (x, z, n) => { const w = n.fbm(x * .004 + 7, z * .004, 3) * 5.5, a = Math.sin(x * .0125 + z * .0062 + w), b = Math.sin(x * .021 - z * .017 + w * 1.7 + 2); const f = v => Math.pow(1 - Math.abs(v), 1.35); return f(a) * 27 + f(b) * 8 + n.fbm(x * .003, z * .003 + 5, 3) * 26 - 8 }, enc: [9, 30], sobe: 1.2, grao: .5, berma: .35, saia: 6, suave: 70,
 saltos: [[0, .085, 1.9], [0, .335, 2.0], [0, .56, 1.7], [0, .80, 2.1], [2, .30, 2.4], [2, .68, 2.4], [4, .5, 1.8]],
 sol: [.62, .40, -.60], solC: [3.5, 2.65, 1.65], amb: [[.42, .28, .16], [.42, .54, .72], [.24, .17, .08]], nevoa: .62,
 ceu: { h0: [.88, .80, .66], h1: [1.25, 1.05, .74], m0: [.42, .62, .84], m1: [.66, .76, .84], t: [.11, .29, .62], nu: .16, n0: [.8, .82, .86], n1: [1.4, 1.3, 1.15], disco: 1, chao: [.55, .40, .24], est: 0 },
 chao: { fl: [.80, .56, .27], o1: [.50, .265, .10], o2: [.74, .45, .20], e1: [.38, .205, .085], e2: [.56, .335, .155], ro: [.70, .43, .20], decl: [9, 10], est: 0, ag: [.3, .2, .1], k: [.94, .92, 1.1, .55], k2: [0, .95, .35, 0], lava: 0, ond: 1 },
 suj: [.66, .45, .25, .9], po: [.60, .46, .32, .86, .66, .44], ar: { q: .8, v: [7.5, -.3, 2.5], c: [1.1, .85, .58], br: 0 },
 grade: { s: [.94, .98, 1.08], h: [1.05, 1, .90], ex: .60, raio: [1, .80, .52] },
 serra: { tipo: 'dunas', r: [.62, .39, .18], c: [.80, .54, .27], lim: 500 },
 flora: [{ g: 'cacto', n: 260, d: [15, 70], e: [.7, 1.4] }, { g: 'arbusto', n: 420, d: [13, 60], e: [.35, .8], cor: [.20, .20, .07] }, { g: 'pedra', n: 190, d: [14, 80], e: [.5, 2.6], cor: [.50, .30, .14] }, { g: 'palmeira', n: 70, d: [13, 30], e: [.8, 1.25], perto: 'lago' }, { g: 'capim', n: 2600, d: [7.6, 19], e: [1.2, 2.5], cor: [.42,.31,.12] }], neveArv: 0, marcos: '#c0392b',
 lago: { lado: -1, r: 26 }, ag: [.02, .12, .12],
 fx: { 0: 'o chão liso vira areia', 2: 'o vidro brilha, a areia não', 3: 'sombra embaixo das pedras', 4: 'o deserto ganha céu', 5: 'a duna faz sombra', 6: 'o oásis vira espelho', 7: 'a crista da duna acende', 8: 'cada roda levanta areia' }
});

const degrau = (v, h) => { const q = v / h, i = Math.floor(q); return (i + ss(.36, .60, q - i)) * h };
P.push({
 id: 'canion', escala: 1.1, nome: 'Cânion do Eco', piso: 'cascalho', hw: 6.2,
 txt: 'Cascalho entre paredões vermelhos. Curvas cegas, um túnel cortado na pedra e um caminho por dentro do rio.',
 pts: [[-60, -360], [110, -370], [250, -300], [230, -180], [340, -90], [480, -130], [570, -20], [500, 100], [370, 120], [330, 240], [430, 340], [340, 430], [180, 400], [110, 290], [-10, 250], [-90, 350], [-230, 400], [-360, 330], [-330, 200], [-440, 110], [-560, 50], [-540, -90], [-410, -130], [-380, -260], [-230, -330]],
 rotas: [
  { nome: 'Túnel do Eco', zig: [14, 112], de: 3, ate: 8, piso: 'cascalho', hw: 4.8, pts: [[172, -78], [250, 24], [286, 98]], tunel: [.24, .70] },
  { nome: 'Leito do Rio', desv: 24, de: 9, ate: 14, piso: 'rio', hw: 5.6, pts: [[244, 168], [172, 92], [62, 110], [14, 178]], rio: true },
  { nome: 'Garganta', zig: [17, 112], de: 16, ate: 22, piso: 'cascalho', hw: 4.6, pts: [[-198, 272], [-206, 132], [-292, 18], [-362, -46]] }],
 relevo: (x, z, n) => { const v = n.fbm(x * .0062 + 40, z * .0062 + 11, 4) * 128 - 40; return degrau(Math.max(0, v), 17) * .92 + Math.max(0, v) * .08 }, enc: [9.5, 23], sobe: 5, grao: 2.2, berma: .5, saia: 10, suave: 130, saltos: [[0, .12, 1.2], [0, .47, 1.4], [0, .86, 1.2]],
 sol: [-.70, .30, -.36], solC: [3.6, 2.35, 1.35], amb: [[.36, .19, .12], [.36, .42, .58], [.30, .17, .08]], nevoa: .8,
 ceu: { h0: [.78, .66, .60], h1: [1.35, .88, .52], m0: [.40, .52, .72], m1: [.74, .66, .64], t: [.13, .24, .47], nu: .35, n0: [.62, .56, .60], n1: [1.5, 1.05, .78], disco: 1, chao: [.42, .26, .18], est: 0 },
 chao: { fl: [.70, .36, .18], o1: [.36, .155, .072], o2: [.55, .28, .135], e1: [.33, .20, .135], e2: [.52, .355, .25], ro: [.52, .20, .085], decl: [.10, .26], est: 1, ag: [.10, .10, .08], k: [.93, .88, .9, .10], k2: [0, 1.25, 0, 0], lava: 0 },
 suj: [.50, .30, .19, .9], po: [.50, .34, .24, .68, .46, .32], ar: { q: .45, v: [2.2, -.2, 1.2], c: [1.1, .8, .55], br: 0 },
 grade: { s: [.94, .95, 1.10], h: [1.08, 1, .87], ex: .72, raio: [1, .74, .44] },
 serra: { tipo: 'mesas', r: [.46, .19, .09], c: [.60, .30, .15], lim: 500 },
 flora: [{ g: 'torre', n: 70, d: [24, 80], e: [.7, 1.8] }, { g: 'pedra', n: 420, d: [11, 50], e: [.4, 2.4], cor: [.42, .17, .075] }, { g: 'arbusto', n: 620, d: [10, 50], e: [.35, .9], cor: [.13, .15, .06] }, { g: 'cacto', n: 110, d: [13, 40], e: [.6, 1.1] }, { g: 'capim', n: 3200, d: [7.6, 19], e: [1.2, 2.5], cor: [.36,.24,.09] }], neveArv: 0, marcos: '#efe9da',
 lago: { lado: 1, r: 25 }, ag: [.03, .09, .09],
 fx: { 0: 'o chão liso vira cascalho', 2: 'a água brilha, a pedra não', 3: 'sombra no pé do paredão', 4: 'o sol nasce no cânion', 5: 'o paredão deita na estrada', 6: 'a água vira espelho', 7: 'a pedra acende na borda', 8: 'cada roda levanta poeira' }
});

P.push({
 id: 'costa', escala: 1.1, nome: 'Costa do Farol', piso: 'asfalto', hw: 5.8,
 txt: 'Asfalto entre a serra e o mar. A aderência é outra, dá para frear bem mais tarde, e o desvio pela praia troca tudo por areia.',
 pts: [[-420, -220], [-270, -250], [-120, -200], [20, -240], [170, -210], [300, -260], [440, -220], [560, -130], [570, 20], [460, 90], [480, 210], [560, 310], [470, 420], [310, 400], [250, 280], [130, 220], [60, 330], [-60, 420], [-200, 380], [-210, 250], [-330, 190], [-460, 260], [-570, 170], [-560, 20], [-470, -60], [-530, -160]],
 rotas: [
  { nome: 'Desvio da Praia', de: 1, ate: 5, piso: 'areia', hw: 8, pts: [[-168, -312], [-20, -326], [126, -322], [232, -312]] },
  { nome: 'Ruas da Vila', zig: [4, 90], de: 9, ate: 15, piso: 'paralelo', hw: 4.6, pts: [[364, 22], [286, 86], [334, 176], [222, 158]], vila: true },
  { nome: 'Estrada da Serra', zig: [9, 150], de: 18, ate: 22, piso: 'asfalto', hw: 4.8, pts: [[-318, 356], [-408, 376], [-524, 340], [-612, 262]] }],
 relevo: (x, z, n) => { const c = -398 + (n.fbm(x * .006 + 3, 2, 3) - .5) * 44, d = z - c; if (d < 0) return Math.max(-9, d * .11); return d * .035 + Math.pow(Math.max(0, d - 46) / 300, 1.25) * 46 * (.45 + n.fbm(x * .005 + 8, z * .005, 4) * 1.15) }, enc: [8, 32], sobe: 1.6, grao: 1.6, berma: .25, saia: -14, suave: 110, minY: 1.1, saltos: [], mar: 0,
 sol: [-.50, .62, -.52], solC: [3.5, 3.1, 2.45], amb: [[.26, .25, .20], [.36, .50, .70], [.18, .15, .09]], nevoa: .62,
 ceu: { h0: [.66, .79, .90], h1: [1.02, 1.02, .96], m0: [.32, .56, .84], m1: [.56, .72, .88], t: [.08, .25, .60], nu: .42, n0: [.78, .84, .92], n1: [1.6, 1.55, 1.45], disco: 1, chao: [.20, .32, .38], est: 0 },
 chao: { fl: [.46, .56, .24], o1: [.115, .135, .045], o2: [.33, .30, .125], e1: [.055, .056, .062], e2: [.115, .115, .122], ro: [.52, .47, .38], decl: [.13, .30], est: 0, ag: [.03, .03, .035], k: [.92, .62, .15, .12], k2: [.35, .85, 0, 1], lava: 0, praia: 1 },
 suj: [.42, .36, .27, .35], po: [.52, .50, .46, .74, .70, .62], ar: { q: .3, v: [1.4, .1, .8], c: [1.05, 1.05, 1.0], br: 0 },
 grade: { s: [.92, .98, 1.10], h: [1.05, 1.01, .93], ex: .62, raio: [1, .92, .74] },
 serra: { tipo: 'morros', r: [.16, .19, .13], c: [.36, .33, .24], lim: 170, meia: true },
 flora: [{ g: 'cipreste', n: 620, d: [11, 60], e: [.7, 1.3] }, { g: 'copa', n: 520, d: [12.5, 64], e: [.45, .85], cor: [.13, .17, .07] }, { g: 'arbusto', n: 760, d: [9.6, 46], e: [.4, 1], cor: [.16, .17, .06] }, { g: 'palmeira', n: 150, d: [10.5, 26], e: [.75, 1.15], yMax: 9 }, { g: 'pedra', n: 200, d: [11, 60], e: [.4, 1.8], cor: [.50, .45, .37] }, { g: 'capim', n: 15000, d: [7.6, 19], e: [1.2, 2.5], cor: [.21,.23,.075] }], neveArv: 0, marcos: 'mureta',
 lago: { lado: 1, r: 22 }, ag: [.012, .085, .115], farol: [-352, -352],
 fx: { 0: 'o chão liso vira asfalto', 2: 'a pintura brilha, a borracha não', 4: 'o céu abre sobre o mar', 5: 'os ciprestes deitam na estrada', 6: 'o lago vira espelho', 7: 'as folhas acendem por dentro', 8: 'cada roda levanta poeira' }
});

P.push({
 id: 'caldeira', escala: 1.1, nome: 'Caldeira', piso: 'cinza', hw: 6.4,
 txt: 'Noite, cinza preta e rios de lava. Você enxerga até onde o farol alcança, e o atalho passa pela borda da cratera.',
 pts: [[60, -400], [220, -420], [350, -330], [330, -200], [450, -110], [560, 0], [480, 120], [340, 130], [330, 260], [440, 350], [340, 450], [170, 420], [80, 310], [-60, 330], [-150, 440], [-310, 420], [-400, 310], [-340, 190], [-450, 90], [-570, 0], [-500, -140], [-350, -130], [-310, -260], [-400, -370], [-260, -450], [-90, -430]],
 rotas: [
  { nome: 'Borda da Cratera', zig: [15, 118], de: 3, ate: 8, piso: 'cinza', hw: 4.8, pts: [[232, -112], [172, 0], [190, 112], [252, 196]] },
  { nome: 'Tubo de Lava', zig: [14, 108], de: 12, ate: 17, piso: 'cinza', hw: 4.6, pts: [[26, 222], [-82, 184], [-190, 214], [-262, 172]], tunel: [.30, .66] },
  { nome: 'Encosta Norte', zig: [14, 112], de: 18, ate: 22, piso: 'cinza', hw: 5.2, pts: [[-344, 44], [-262, -34], [-222, -138], [-246, -222]] }],
 relevo: (x, z, n) => { x /= 1.1; z /= 1.1; const r = Math.hypot(x, z), w = (n.fbm(x * .008 + 2, z * .008 + 9, 4) - .5), q = r + w * 46; const cone = 78 * Math.exp(-Math.pow(q / 250, 2)), cra = 62 * (1 - ss(62, 138, q)); return cone - cra + n.fbm(x * .009 + 5, z * .009, 4) * 26 - 5 }, enc: [9, 34], sobe: 1.8, grao: 3, berma: .6, saia: 2, suave: 100, saltos: [[0, .17, 1.5], [0, .60, 1.5], [1, .45, 1.6]],
 sol: [-.55, .42, .60], solC: [.42, .54, .95], amb: [[.085, .035, .03], [.055, .075, .155], [.02, .02, .03]], nevoa: 1.05,
 ceu: { h0: [.105, .060, .085], h1: [.21, .12, .15], m0: [.040, .045, .095], m1: [.07, .075, .14], t: [.010, .015, .045], nu: .55, n0: [.045, .035, .055], n1: [.30, .30, .42], disco: .10, chao: [.05, .03, .035], est: 1, brasa: [.95, .22, .05] },
 chao: { fl: [.23, .22, .26], o1: [.022, .021, .025], o2: [.070, .064, .070], e1: [.045, .042, .046], e2: [.105, .096, .098], ro: [.055, .046, .048], decl: [.14, .34], est: 0, ag: [.02, .02, .03], k: [.88, .90, 1.1, 0], k2: [0, 1.3, 0, 0], lava: 1 },
 suj: [.12, .11, .115, .95], po: [.11, .10, .12, .34, .32, .34], ar: { q: .8, v: [.8, 1.1, .5], c: [3.2, .75, .16], br: 1 },
 grade: { s: [.92, .96, 1.12], h: [1.10, 1, .86], ex: 1.25, raio: [.55, .66, 1] },
 serra: { tipo: 'vulcao', r: [.022, .020, .026], c: [.045, .038, .045], lim: 500 },
 flora: [{ g: 'tronco', n: 420, d: [12, 60], e: [.6, 1.3] }, { g: 'pedra', n: 620, d: [10.5, 60], e: [.4, 2.8], cor: [.045, .040, .044] }, { g: 'torre', n: 40, d: [26, 80], e: [.4, .9], cor: [.05, .042, .045] }], neveArv: 0, marcos: '#ffb01a',
 lago: { lado: -1, r: 24, lava: true }, ag: [.02, .02, .03], noite: 1,
 fx: { 0: 'o chão liso vira cinza e lava', 2: 'o metal brilha, a cinza não', 3: 'sombra embaixo das pedras', 4: 'cai a noite', 5: 'a lua faz sombra', 6: 'a lava reflete o céu', 7: 'a borda acende contra a lua', 8: 'cada roda levanta cinza', 9: 'agora o farol faz falta' }
});

/* Traça a pista principal e as rotas internas em passos iguais, com tangente e curvatura.
   A rota interna procura, perto do ponto pedido, o lugar em que a pista já aponta para ela, assim a entrada fica aberta. */
const PASSO = 1.5, ang = (a, b) => { let d = (a - b) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return d };
const passos = (q, fech) => { // reparte uma linha em trechos do mesmo tamanho
 const n = q.length, ac = [0]; for (let i = 1; i <= (fech ? n : n - 1); i++) { const a = q[i - 1], b = q[i % n]; ac.push(ac[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1])) }
 const len = ac[ac.length - 1], m = Math.round(len / PASSO), ds = len / m, N = fech ? m : m + 1, r = { x: new Float32Array(N), z: new Float32Array(N), y: new Float32Array(N), tx: new Float32Array(N), tz: new Float32Array(N), k: new Float32Array(N), n: N, ds, len, fech: !!fech };
 let j = 1; for (let i = 0; i < N; i++) { const s = Math.min(len - 1e-6, i * ds); while (ac[j] < s) j++; const t = (s - ac[j - 1]) / (ac[j] - ac[j - 1] || 1), a = q[j - 1], b = q[j % n]; r.x[i] = mix(a[0], b[0], t); r.z[i] = mix(a[1], b[1], t) }
 const w = i => fech ? (i + N * 4) % N : Math.max(0, Math.min(N - 1, i)); for (let i = 0; i < N; i++) { const a = w(i - 1), b = w(i + 1), dx = r.x[b] - r.x[a], dz = r.z[b] - r.z[a], l = Math.hypot(dx, dz) || 1; r.tx[i] = dx / l; r.tz[i] = dz / l }
 for (let i = 0; i < N; i++) { const a = w(i - 4), b = w(i + 4); r.k[i] = ang(Math.atan2(r.tx[b], r.tz[b]), Math.atan2(r.tx[a], r.tz[a])) / (Math.max(1, fech ? 8 : b - a) * ds) } return r };
const curva = (T, pts, fech) => { const c = new T.CatmullRomCurve3(pts.map(p => new T.Vector3(p[0], 0, p[1])), !!fech, 'centripetal'); return c.getPoints(pts.length * 40).map(p => [p.x, p.z]).slice(0, fech ? -1 : undefined) };
const alisa = (q, v) => { for (; v > 0; v--) { const o = q.map(p => p.slice()); for (let i = 1; i < q.length - 1; i++)for (const e of [0, 1]) q[i][e] = o[i][e] * .5 + (o[i - 1][e] + o[i + 1][e]) * .25 } return q };
function tracar(T, d) {
 if (d._t) return d._t; const E = d.escala || 1, es = p => [p[0] * E, p[1] * E], M = passos(curva(T, d.pts.map(es), true), true), N = M.n;
 const perto = p => { let b = 0, bd = 1e9; for (let i = 0; i < N; i++) { const e = (M.x[i] - p[0]) ** 2 + (M.z[i] - p[1]) ** 2; if (e < bd) { bd = e; b = i } } return b };
 const R = d.rotas.map(r => { const q = r.pts.map(es), i0 = perto(es(d.pts[r.de])), i1 = perto(es(d.pts[r.ate])); const melhor = (ic, alvo, sg, V = 80) => { let b = ic, bv = 1e9; for (let o = -V; o <= V; o += 2) { const i = (ic + o + N) % N, dx = (alvo[0] - M.x[i]) * sg, dz = (alvo[1] - M.z[i]) * sg, l = Math.hypot(dx, dz); if (l < 58) continue; const v = Math.abs(ang(Math.atan2(dx, dz), Math.atan2(M.tx[i], M.tz[i]))) + Math.abs(o) * .0022; if (v < bv) { bv = v; b = i } } return b };
  const a = melhor(i0, q[0], 1, r.desv), b = melhor(i1, q[q.length - 1], -1), g = 20, A = [M.x[a], M.z[a]], B = [M.x[b], M.z[b]], A1 = [A[0] + M.tx[a] * g, A[1] + M.tz[a] * g], B1 = [B[0] - M.tx[b] * g, B[1] - M.tz[b] * g];
  let l = curva(T, [A, A1, ...q, B1, B]); let f = passos(l); const [zA, zW] = r.zig || [0, 100], vs = Math.max(1, Math.round((f.len - 150) / zW)); // zig deixa o atalho sinuoso
  l = Array.from({ length: f.n }, (_, i) => { const e = i * f.ds, o = zA * Math.sin(Math.max(0, Math.min(1, (e - 75) / (f.len - 150))) * vs * Math.PI * 2) * ss(60, 120, e) * (1 - ss(f.len - 120, f.len - 60, e)); return [f.x[i] + f.tz[i] * o, f.z[i] - f.tx[i] * o] }); f = passos(alisa(l, 70)); f.s0 = a * M.ds; f.s1 = b * M.ds; f.def = r; return f });
 return d._t = { M, R } }
window.RALI_PISTAS = { PISTAS: P, PISOS, tracar, ss, mix };
})();
