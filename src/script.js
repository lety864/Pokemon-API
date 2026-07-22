import { LitElement, html, css} from 'https://cdn.jsdelivr.net/gh/lit/dist@3/core/lit-core.min.js';


class PokemonApp extends LitElement {
    static properties = {
        buscar: { type: String},
        pokemon: {type: Object},
        equipo: {type: Array},
        mostrarDetalles: {type: Boolean},
        error: {type: String},
        cargando: {type: Boolean},
    }

    constructor(){
        super();
        this.buscar = '';
        this.pokemon = null;
        this.equipo = [];   
        this.mostrarDetalles = false;
        this.error = '';
        this.cargando = false;
    }

    //permite estilos de boostrap entren al componente
    createRenderRoot(){
        return this;
    }

    actualizarBusqueda(event){
        this.buscar = event.target.value;
    }

    async buscarPokemon(){
        const parametro = String(this.buscar).trim().toLowerCase();

        if (!parametro) {
            this.error = 'Escribe un nombre o un ID.';
            return;
        }

        this.cargando = true;
        this.error = '';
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
            this.pokemon = null;
        } finally {
            this.cargando = false;
        }

    }

    buscarAleatorio(){
        const idAleatorio = Math.floor(Math.random()*150)+1;

        this.buscar = String(idAleatorio);
        this.buscarPokemon();
    }

    cambiarDetalles(){
        this.mostrarDetalles = !this.mostrarDetalles;
    }

    eliminarPokemon(id) {
        this.equipo = this.equipo.filter(pokemon => pokemon.id !== id);
    }

    agregarAlequipo(){
        if(!this.pokemon){
            return;
        }

        const estaRepetido = this.equipo.some(p => p.id === this.pokemon.id);
        if(estaRepetido){
            this.error = 'Este pokemon ya está en tu equipo';
            return;
        }

        if(this.equipo.length >= 6){
            this.error = 'No puedes agregar más de 6 pokemones a tu equipo';
            return;
        }

        this.equipo = [...this.equipo, this.pokemon];

        this.error = '';
    }

    renderDetalles(){
        if(!this.mostrarDetalles){
            return '';  
        }

        const tipos = this.pokemon.types.map(t => t.type.name).join(', ');
        const habilidades = this.pokemon.abilities.map(a => a.ability.name).join(', ');

        return html`
        <div class="alert alert-info mt-3">
            <p class="mb-2"><strong>Experiencia base:</strong>${this.pokemon.base_experience}</p>
            <p class="mb-2 text-capitalize"><strong>Tipos:</strong>${tipos}</p>
            <p class="mb-0 text-capitalize"><strong>Habilidades:</strong>${habilidades}</p>
        </div>
        `
    }

    renderPokemon(){
        if(!this.pokemon){
            return '';
        }

        return html`

        <div class="card mb-3" style="max-width: 540px;">
            <div class="row g-0">
                <div class="col-md-4">
                    <img 
                    src="${this.pokemon.sprites.front_default}" 
                    class="card-img-top" 
                    alt="${this.pokemon.name}"
                    >
                </div>
                <div class="col-md-8">
                    <div class="card-body">
                        <h5 class="card-title">${this.pokemon.name}</h5>
                        <h6 class="card-subtitle mb-2 text-body-secondary"><strong>ID</strong>: ${this.pokemon.id}</h6>
                        <p class="card-text"><strong>Altura</strong>: ${this.pokemon.height}</p>
                        <p class="card-text"><strong>Peso</strong>: ${this.pokemon.weight}</p>
                        <button 
                        class="btn btn-outline-secondary" 
                        type="button" 
                        @click=${this.cambiarDetalles}
                        >
                        ${this.mostrarDetalles ? 'Ocultar Detalles' : 'Mostrar Detalles'}
                        </button>

                        <button 
                        class="btn btn-outline-success" 
                        type="button" 
                        @click=${this.agregarAlequipo}
                        >
                        Agregar al Equipo
                        </button>
                        
                        ${this.renderDetalles()}
                    </div>
                </div>
            </div>
        </div>
        `
    }

    renderTabla(){
        if(this.equipo.length === 0){
            return html`
            <div class="alert alert-warning mt-3">
                <p class="mb-0">No hay pokemones en tu equipo</p>
            </div>
            `
        }
        
        return html`
            <div class="table-responsive">
              <table
                class="table table-striped table-hover align-middle"
              >
                <thead class="table-dark">
                  <tr>
                    <th>Imagen</th>
                    <th>ID</th>
                    <th>Nombre</th>
                    <th>Tipo</th>
                    <th>Acción</th>
                  </tr>
                </thead>

                <tbody>
                  ${this.equipo.map(pokemon => html`
                    <tr>
                      <td>
                        <img
                          src=${pokemon.sprites.front_default}
                          alt=${pokemon.name}
                          width="70"
                        >
                      </td>
                      <td>${pokemon.id}</td>
                      <td class="text-capitalize">${pokemon.name}</td>
                      <td class="text-capitalize">${pokemon.types.map(item => item.type.name).join(', ')}</td>
                      <td>
                        <button
                          class="btn btn-danger btn-sm"
                          @click=${() =>this.eliminarPokemon(pokemon.id)}
                        >
                          Eliminar
                        </button>
                      </td>
                    </tr>
                  `)}
                </tbody>
              </table>
            </div>
        `;        
    }   

    render() {
        return html`
        <br><br>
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
                .value=${this.buscar}
                @input=${this.actualizarBusqueda}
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

        ${this.error 
            ? html`<div class="alert alert-danger" role="alert">${this.error}</div>`
            : ''
        }

        ${this.cargando
            ? html`<div class="text-center my-4"><div class="spinner-border text-primary" role="status"></div><p class="mt-2">Buscando Pokemon...</p></div>`
            : ''
        }

        ${this.renderPokemon()}
        <br>
        <div class="card shadow-sm">
            <div class="card-body">
                <h2 class="card-title">
                    Mi equipo
                    <span class="badge text-bg-primary">
                    ${this.equipo.length}/6
                    </span>
                </h2>
                ${this.renderTabla()}
            </div>
        </div>
        `
    }
}

customElements.define("pokemon-app", PokemonApp);
