export async function getPokemon(name) {
    if (!name) throw new Error("Por favor, digite o nome de um Pokémon.");
    const formattedName = name.toLowerCase().trim();
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${formattedName}`);
    if (!response.ok) throw new Error("Pokémon não encontrado.");
    return await response.json();
}
export async function getNoticiaIBGE() {

    const response = await fetch('https://servicodados.ibge.gov.br/api/v3/noticias/?qtd=1');
    if (!response.ok) throw new Error("Erro ao buscar notícias do IBGE");
    const data = await response.json();
    return data.items[0]; 
}

export async function getFeriados() {
    const ano = new Date().getFullYear();
    const response = await fetch(`https://brasilapi.com.br/api/feriados/v1/${ano}`);
    if (!response.ok) throw new Error("Erro ao buscar feriados");
    return await response.json();
}


export async function getFatoGato() {
    const response = await fetch('https://meowfacts.herokuapp.com/?lang=por-br');
    if (!response.ok) throw new Error("Erro ao buscar fato sobre gatos");
    const data = await response.json();
    return data.data[0];
}