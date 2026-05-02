function actualizarPokemon(nombrePokemon){
    if (nombrePokemon === "Bulbasaur"){
        document.getElementById('pokedex-img').setAttribute('src', 'img\\p-01.png')
        document.getElementById('detalle-nombre').textContent = "Bulbasaur"
    }
    
    if (nombrePokemon === "Ivysaur"){
        document.getElementById('pokedex-img').setAttribute('src', 'img\\p-02.png')
        document.getElementById('detalle-nombre').textContent = "Ivysaur"
    }
    if (nombrePokemon === "Venusaur"){
        document.getElementById('pokedex-img').setAttribute('src', 'img\\p-03.png')
        document.getElementById('detalle-nombre').textContent = "Venusaur"
    }
    if (nombrePokemon === "Charmander"){
        document.getElementById('pokedex-img').setAttribute('src', 'img\\p-04.png')
        document.getElementById('detalle-nombre').textContent = "Charmander"
    }
    if (nombrePokemon === "Charmeleon"){
        document.getElementById('pokedex-img').setAttribute('src', 'img\\p-05.png')
        document.getElementById('detalle-nombre').textContent = "Charmeleon"
    }
    if (nombrePokemon === "Charizard"){
        document.getElementById('pokedex-img').setAttribute('src', 'img\\p-06.png')
        document.getElementById('detalle-nombre').textContent = "Charizard"
    }
    if (nombrePokemon === "Squirtle"){
        document.getElementById('pokedex-img').setAttribute('src', 'img\\p-07.png')
        document.getElementById('detalle-nombre').textContent = "Squirtle"
    }
    if (nombrePokemon === "Wartortle"){
        document.getElementById('pokedex-img').setAttribute('src', 'img\\p-08.png')
        document.getElementById('detalle-nombre').textContent = "Wartortle"
    }
    if (nombrePokemon === "Blastoise"){
        document.getElementById('pokedex-img').setAttribute('src', 'img\\p-09.png')
        document.getElementById('detalle-nombre').textContent = "Blastoise"
    }
 
}