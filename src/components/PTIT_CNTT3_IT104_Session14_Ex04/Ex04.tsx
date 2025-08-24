import React, { Component } from 'react'

type InitialState = {
    companyName:string
}
export default class Ex03 extends Component<{}, InitialState> {
    constructor(props: {}) {
        super(props);
        this.state = {
            companyName:"Rikkei Academy"
        }
    }
    changeState = () => {
        this.setState({
            companyName:"RikkeiSoft"
        })
    }
    shouldComponentUpdate(nextProps: Readonly<{}>, nextState: Readonly<InitialState>, nextContext: any): boolean {
        console.log("Chuẩn bị up");        
        return false;
    }
    componentDidUpdate(prevProps: Readonly<{}>, prevState: Readonly<InitialState>, snapshot?: any): void {
        console.log("Sau khi up");
        
    }
  render() {
    return (
      <div>
            <h2>Company: {this.state.companyName}</h2>
            <button onClick={this.changeState}>Change state</button>
      </div>
    )
  }
}
