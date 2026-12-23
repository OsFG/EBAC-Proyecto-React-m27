import React, {Component} from "react";
import Boton from "../Boton/Boton";

export default class Header extends Component{  
    /*
    constructor(props){
        super(props)
    }
    */

    render(){
        return(
            <header className="Header hdr">
                <section className="hdr__menu--1">
                    <Boton clase="btn-spotify"> 
                        <svg viewBox="-2 -2 24 24" preserveAspectRatio="xMinYMin" className="jam jam-spotify" style={{ backgroundColor: '#000000' }}><circle cx="9.992" cy="9.992" r="9.992" style={{ fill: '#ffffff' }}/><path style={{ fill: '#000000' }} d="M14.34 15.683c-.127.329-.355.512-.59.512a.52.52 0 0 1-.344-.141c-1.796-1.588-3.87-1.843-5.294-1.778-1.578.073-2.735.544-2.747.549-.363.15-.74-.174-.839-.724-.1-.55.114-1.119.477-1.27.052-.022 1.297-.534 3.029-.62a9 9 0 0 1 2.917.32 8.1 8.1 0 0 1 3.146 1.737c.326.289.436.922.245 1.415m1.27-3.063c-.15.329-.42.512-.699.512a.68.68 0 0 1-.407-.141c-2.127-1.588-4.584-1.843-6.271-1.778-1.87.073-3.24.544-3.253.549-.431.15-.876-.174-.995-.724-.118-.55.135-1.119.566-1.27.061-.022 1.536-.534 3.587-.62 1.208-.051 2.37.057 3.456.32a10.2 10.2 0 0 1 3.726 1.737c.386.288.516.922.29 1.415m.782-2.996a.96.96 0 0 1-.5-.142C10.835 6.404 4.276 8.234 4.21 8.252c-.528.153-1.075-.17-1.22-.721s.165-1.12.693-1.272c.076-.022 1.885-.534 4.4-.62a18.6 18.6 0 0 1 4.24.32c1.686.333 3.223.917 4.57 1.738.474.288.633.921.357 1.414a.99.99 0 0 1-.858.513"/></svg>
                    </Boton>
                    <h3 className="titulo-app"> Mi biblioteca musical</h3>
                </section>

                <section className="hdr__menu--2">

                    <div className="hdr-menu2__sctn1">
                        <Boton clase="btn-home">
                            <svg width="21" height="21" viewBox="0 0 16 16" fill={"none"}><path d="M1 6v9h5v-4a2 2 0 1 1 4 0v4h5V6L8 0z" stroke="#b1b1b1"/></svg>
                        </Boton>
                        
                        <div className="area-busqueda">
                            <form className="barra-bsqd" role="search">
                                <Boton>
                                    <svg width="28" height="28" viewBox="0 0 24 24" fill={"#282828"}><g clipPath="url(#a)"><path d="m21 21-4.343-4.343m0 0A8 8 0 1 0 5.343 5.343a8 8 0 0 0 11.314 11.314" stroke={"#b1b1b1"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></g><defs><clipPath id="a"><path fill={"#fff"} d="M0 0h24v24H0z"/></clipPath></defs></svg>
                                </Boton>
                                <input className="input-bsqd" type="search" placeholder="¿Qué queres reproducir?"></input>
                                <label aria-label="Buscar"></label>
                                
                            </form>
                        </div>
                        
                    </div>
                    <div className="hdr-menu2__sctn2">
                        <article className="hdr__sub-menu sub-menu--1">
                            <Boton clase="btn-premium">Descubrir Premium</Boton>
                            <div className="btn-instalar-ops">
                                <svg width="28" height="28" viewBox="0 0 24 24" fill={"none"}><path d="m8 12 4 4m0 0 4-4m-4 4V8m10 4c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2s10 4.477 10 10" stroke={"#b1b1b1"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                <Boton clase="btn-instalar">
                                    Instalar app
                                </Boton>                            

                            </div>
                        </article>
                        <article className="hdr__sub-menu sub-menu--2">
                            <Boton><svg width="21" height="21" viewBox="0 0 32 32"><path d="M28.3 22.247c-1.167-1.419-2.765-3.429-2.765-5.48v-6.53c0-5.625-4.207-10.202-9.584-10.202-5.378 0-9.552 4.577-9.552 10.202v6.53c0 2.016-1.734 3.921-2.833 5.4-.989 1.328-1.77 2.378-1.242 3.427.463.923 1.624 1.041 2.583 1.041h5.73a5.334 5.334 0 0 0 10.667 0h5.864c.61 0 2.036 0 2.527-1.038.495-1.05-.297-2.016-1.395-3.351zm-12.331 7.624a3.24 3.24 0 0 1-3.241-3.235h6.482a3.24 3.24 0 0 1-3.241 3.235m11.199-5.365H4.906q-.229 0-.386-.012c.206-.319.508-.727.755-1.058 1.218-1.637 3.255-3.949 3.255-6.669v-6.53c0-4.452 3.22-8.073 7.423-8.073s7.455 3.622 7.455 8.073v6.53c0 2.813 1.878 5.164 3.249 6.832.231.281.507.617.722.905l-.209.003z"/></svg></Boton>
                            <Boton><svg width="21" height="21" viewBox="0 0 28 28"><title>ic_fluent_people_community_28_filled</title><path stroke={"#b1b1b1"} strokeWidth="1.5" d="M17.75 18c.966 0 1.75.784 1.75 1.75v2.002l-.008.108c-.31 2.127-2.22 3.149-5.425 3.149-3.193 0-5.134-1.01-5.553-3.112L8.5 21.75v-2c0-.966.784-1.75 1.75-1.75zm.494-6h6.006c.966 0 1.75.784 1.75 1.75v2.002l-.008.108c-.31 2.127-2.22 3.149-5.425 3.149l-.168-.002a2.75 2.75 0 0 0-2.47-2.001L17.75 17h-.922a4.5 4.5 0 0 0 1.672-3.5c0-.526-.09-1.03-.256-1.5M3.75 12h6.006c-.166.47-.256.974-.256 1.5 0 1.33.578 2.527 1.496 3.35l.176.15h-.922c-1.262 0-2.326.85-2.65 2.01l-.033-.001c-3.193 0-5.134-1.01-5.553-3.112L2 15.75v-2c0-.966.784-1.75 1.75-1.75M14 10a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7m6.5-6a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7m-13 0a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7" fill={"#212121"}/></svg></Boton>                            
                            <Boton><svg width="21" height="21" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M15.71 12.71a6 6 0 1 0-7.42 0 10 10 0 0 0-6.22 8.18 1 1 0 0 0 2 .22 8 8 0 0 1 15.9 0 1 1 0 0 0 1 .89h.11a1 1 0 0 0 .88-1.1 10 10 0 0 0-6.25-8.19M12 12a4 4 0 1 1 4-4 4 4 0 0 1-4 4"/></svg></Boton>
                        </article>
                    </div>
                </section>
            </header>
        );
    }
}

