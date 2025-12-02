import { getNoticiaIBGE, getFeriados, getFatoGato } from './api.js';

const grid = document.getElementById('gridArea');
const loader = document.getElementById('loader');
const errorDisplay = document.getElementById('dashError');

(async () => {
    try {
   
        const [noticia, listaFeriados, fatoGato] = await Promise.all([
            getNoticiaIBGE(),
            getFeriados(),
            getFatoGato()
        ]);

        if (loader) loader.style.display = 'none';
        if (grid) grid.classList.remove('hidden');


        const feriadoDestaque = listaFeriados[listaFeriados.length - 1];

        const dataFormatada = feriadoDestaque.date.split('-').reverse().join('/');

        const resumo = noticia.introducao.length > 150 
            ? noticia.introducao.substring(0, 150) + "..." 
            : noticia.introducao;

        const card1 = createCard(
            '📰 IBGE Notícias',
            `<p style="font-weight:bold; font-size:1rem; margin-bottom:10px;">${noticia.titulo}</p>
             <p style="font-size:0.9rem; color:#cbd5e1;">${resumo}</p>
             <small style="color:#6366f1;">Fonte: Editoria ${noticia.editorias}</small>`
        );


        const card2 = createCard(
            '📅 Próximo Feriado',
            `<h2 style="color:#22c55e; margin:10px 0;">${feriadoDestaque.name}</h2>
             <p style="font-size:1.2rem;">Data: <strong>${dataFormatada}</strong></p>
             <p style="color:#94a3b8; font-size:0.9rem;">Tipo: Feriado Nacional</p>`
        );


        const card3 = createCard(
            '😺 Sabia disso?',
            `<p style="font-style:italic; font-size:1.1rem; line-height:1.5;">"${fatoGato}"</p>
             <div style="margin-top:15px; text-align:right;">
                <span style="font-size:2rem;">🐈</span>
             </div>`
        );

        grid.innerHTML = '';
        grid.append(card1, card2, card3);

    } catch (error) {
        if (loader) loader.style.display = 'none';
        if (errorDisplay) {
            errorDisplay.textContent = "Ops! Erro ao carregar dados do Brasil. Tente recarregar.";
            errorDisplay.classList.remove('hidden');
        }
        console.error(error);
    }
})();


function createCard(title, contentHTML) {
    const div = document.createElement('div');
    div.className = 'card';
    div.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center;">
            <h3 style="color: #6366f1; margin:0;">${title}</h3>
            <span style="font-size:0.8rem; opacity:0.5;">🇧🇷 PT-BR</span>
        </div>
        <hr style="border-color:#334155; margin:10px 0 15px 0;">
        ${contentHTML}
    `;
    return div;
}