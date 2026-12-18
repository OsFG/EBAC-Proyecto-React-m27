import React, { Component } from "react";

export default class Area extends Component{
    constructor(props){
        super(props)

        this.state = {

        }
    }

    render(){
        return(
            <>
                <section className={this.props.clase}>
                    {this.props.children}
                </section>
            </>
                    
        )
    }
}