import { LitElement, html, css} from 'https://cdn.jsdelivr.net/gh/lit/dist@3/core/lit-core.min.js';


class PokemonApp extends LitElement {
    static properties = {
        buscar: { type: String},
        pokemon: {type: Object},
        mostrarDetalles: {type: Boolean},
        error: {type: String},
        cargando: {type: Boolean},
    }

    constructor(){
        super();
        this.buscar = '';
        this.pokemon = null;
        this.mostrarDetalles = false;
        this.error = '';
        this.cargando = false;
    }

    //permite estilos de boostrap entren al componente
    createRenderRoot(){
        return this;
    }

    actualizarBusqueda(){

    }

    async buscarPokemon(){
        const parametro = this.buscar.trim().toLowerCase();

        this.pokemon = null;
        this.mostrarDetalles = false;

        try {
            const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon/${parametro}`);

            if(!respuesta.ok){
                throw new Error('Pokemon no encontrado');
            }

            this.pokemon = await respuesta.json();
        } catch (e) {
            this.error = e.message;
        } finally {
            this.cargando = false;
        }

    }

    buscarAleatorio(){
        const idAleatorio = Math.floor(Math.random()*150)+1;

        this.buscar = String(idAleatorio);
        this.buscarPokemon();
    }

    renderPokemon(){
        if(!this.pokemon){
            return '';
        }

        return html`
        <div class="card" style="width: 18rem;">
        <img 
        src="${this.pokemon.sprites.front_default}" 
        class="card-img-top" 
        alt="${this.pokemon.name}">
        <div class="card-body">
            <h5 class="card-title">${this.pokemon.name}</h5>
            <h6 class="card-subtitle mb-2 text-body-secondary"><strong>ID</strong>: ${this.pokemon.id}</h6>
            <p class="card-text"><strong>Altura</strong>: ${this.pokemon.height}</p>
            <p class="card-text"><strong>Peso</strong>: ${this.pokemon.weight}</p>
            <a href="#" class="btn btn-primary">Go somewhere</a>
        </div>
        </div>
        `
    }

    render() {
        return html`
        <div class="containers">
            <h1 class="text-center mb-4">Buscador Pokemon</h1>
        </div>

        <div class="card-body">
            <label class="card-title">Nombre o Id del Pokemon</label>
            <div class="input-group mb-3">
            <input 
            id="pokemon" 
            type="text" 
            class="form-control" 
            placeholder="Ejemplo: pikachu o 1" 
            @input=${this.actualizarBusqueda}
            .value=${this.buscar}
            >

            <button 
            class="btn btn-outline-secondary" 
            type="button" 
            @click=${this.buscarPokemon}
            >
            Buscar
            </button>

            <button 
            class="btn btn-outline-secondary" 
            type="button" 
            @click=${this.buscarAleatorio}
            >
            Aleatorio
            </button>
            </div>
        </div>
        `
    }
}

customElements.define("pokemon-app", PokemonApp);
