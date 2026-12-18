import { Component } from "react";

export default class Lateral extends Component{
    constructor(props){
        super(props);
        
        this.state = {}
    }

    render(){
        return(
            <section className={this.props.clase}>
                {this.props.children}
            </section>
        );
    }
}