import React, { Component } from "react";

export default class Songs extends Component{

    constructor(props){
        super(props)

        this.state = {}
    }

    render(){
        return(
            <article className={this.props.clase}>
                <img src={this.props.pathImg} />
                <div className="datos-cancion">
                    <h5> {this.props.titulo} </h5>
                    <p>{this.props.artista}</p>
                    <p>{this.props.album}</p>
                    {this.props.children}
                </div>
            </article>
        );
    }
}

Songs.defaultProps = {
      clase: 'song-tarjeta'
    };