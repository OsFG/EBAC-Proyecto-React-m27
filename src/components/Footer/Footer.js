import { render } from "@testing-library/react";
import { Component } from "react";

export default class Footer extends Component{
    constructor(props){
        super(props);

        this.state = {}
    }
    render(){
        return( 
            <>
                <p>Spotify</p>
            </>
        );
    }
}
