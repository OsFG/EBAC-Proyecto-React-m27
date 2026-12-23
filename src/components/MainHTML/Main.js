import React, {Component} from "react"
import Central from "./Central/Central"
import Lateral from "./Lateral/Lateral"
import Boton from "../Boton/Boton"
import Area from "../MainHTML/Area/Area"
import Songs from "./SongCmpt/Song"
import portada1 from '../../assets/playlist-electronico.jpg';
import portada2 from '../../assets/playlist-rock.jpg';
import portada3 from '../../assets/playlist-urbano.jpg';
import parcelsImg from '../../assets/parcels.jpg';
import bannerAlter from '../../assets/portada2.jpg';

export default class Main extends Component{

/*
    constructor(props){
        super(props)
    }
*/
    componentDidMount(){
        console.log("Componente Montado [desde Main.js]")
    }
    render(){
        return(
            <main className="Main">
                <Lateral clase="Lateral-izq lat-izq">

                    <div className="lat-izq__submenu">
                        <div className="lat-izq__opciones1">
                            <h3 className="titulo-lat-izq"> Tu biblioteca </h3>
                            <div className="btns-ops1">
                                <Boton clase="btn-pildora btn-crear"> 
                                    <svg width="21" height="21" viewBox="0 0 24 24"><path d="M4 12h16m-8-8v16" stroke={"#b1b1b1"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                    Crear  
                                </Boton>
                                <Boton >
                                    <svg width="21" height="21" viewBox="0 0 16 16"><path d="M5.293 9.272a1 1 0 0 1 1.414 1.415L4.394 13H5a1 1 0 1 1 0 2H1v-4a1 1 0 1 1 2 0v.565zM15 1v4a1 1 0 0 1-2 0v-.565l-2.293 2.293a1 1 0 0 1-1.414-1.414L11.607 3H11a1 1 0 1 1 0-2z"/></svg>
                                </Boton>
                            </div>
                        </div>

                        <div className="lat-izq__opciones2">
                            <Boton clase="btn-pildora op-cerrar">X</Boton>
                            <Boton clase="btn-pildora op-listas">Listas</Boton>
                            <Boton clase="btn-pildora op-deSpotify">De Spotify</Boton>
                            <Boton clase="btn-pildora op-tuyas">Tuyas</Boton>
                        </div>

                        <div className="lat-izq__opciones3">
                            <Boton clase="op-lupa">
                                <svg width="21" height="21" viewBox="0 0 24 24" fill={"none"}><g clipPath="url(#a)"><path d="m21 21-4.343-4.343m0 0A8 8 0 1 0 5.343 5.343a8 8 0 0 0 11.314 11.314" stroke={"#b1b1b1"} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></g><defs><clipPath id="a"><path fill={"#fff"} d="M0 0h24v24H0z"/></clipPath></defs></svg>
                            </Boton>
                            <Boton clase="op-recientes"></Boton>
                        </div>

                    </div>
                    <Area clase="song-area">
                        <Songs pathImg={portada1} titulo="Noches de neón">
                            <p className="autor-Playlist">Oscar Fano</p>
                        </Songs>
                    </Area>
                    <Area clase="song-area">
                        <Songs pathImg={bannerAlter} titulo="Noches de neón">
                            <p className="autor-Playlist">Oscar Fano</p>
                        </Songs>
                    </Area>
                    <Area clase="song-area">
                        <Songs pathImg={portada3} titulo="Noches de neón">
                            <p className="autor-Playlist">Recomendación de Spotify</p>
                        </Songs>
                    </Area>
                    
                    <Area clase="song-area">
                        <Songs pathImg={bannerAlter} titulo="Noches de neón">
                            <p className="autor-Playlist">Oscar Fano</p>
                        </Songs>
                    </Area>
                    <Area clase="song-area">
                        <Songs pathImg={portada2} titulo="Noches de neón">
                            <p className="autor-Playlist">Oscar Fano</p>
                        </Songs>
                    </Area>

                </Lateral>

                <Central />

                <Lateral clase="Lateral-der lat-der">
                    <h3 className="lat-der-titulo">Playlist</h3>
                    <div className="fondo">
                        <img className="poster-lat-der" src={parcelsImg} alt="Parcels"/>
                    </div>
                </Lateral>

            </main>
        )
    }
    
}