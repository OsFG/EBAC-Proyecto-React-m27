import React, {Component} from "react";
import './Boton.css';

export default class Boton extends Component{
    
    constructor(props){
        super(props);

        this.state ={

        }
    }
    

    render(){
        return(
            <button className={this.props.clase}>
                {this.props.children}           
            </button>
        );
    }

}

Boton.defaultProps ={
    clase: "btn-general"
}