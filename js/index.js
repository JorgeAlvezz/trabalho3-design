import { getPokemon } from './api.js';

const btn = document.getElementById('btnSearch');
const input = document.getElementById('inputSearch');
const resultBox = document.getElementById('resultBox');
const errorMsg = document.getElementById('errorMsg');

btn.addEventListener('click', async () => {
    resultBox.classList.add('hidden');
    errorMsg.classList.add('hidden');
    resultBox.innerHTML = '';

    const name = input.value;

    try {
        const data = await getPokemon(name);


        const image = data.sprites.front_default;
        const types = data.types.map(t => t.type.name).join(', ');

        resultBox.innerHTML = `
            <div class="card highlight-card">
                <h3>${data.name.toUpperCase()}</h3>
                <img src="${image}" alt="${data.name}" style="width: 150px; height: 150px;">
                <p><strong>Tipo:</strong> ${types}</p>
                <p><strong>ID:</strong> #${data.id}</p>
            </div>
        `;
        resultBox.classList.remove('hidden');

    } catch (err) {
        errorMsg.textContent = "Erro: " + err.message;
        errorMsg.classList.remove('hidden');
    }
});