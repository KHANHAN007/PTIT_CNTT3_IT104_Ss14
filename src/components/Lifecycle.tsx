import React, { Component } from 'react'

type InitialState = {
    fullName:string
}
export default class Lifecycle extends Component<{}, InitialState> {
    constructor(props: {}) {
        super(props);
        this.state = {
            fullName:"Đặng Khánh An"
        }
  }
  componentDidMount(): void {
      console.log("componentDidMount được gọi");
      
  }
  changeName=()=>{
    this.setState({ fullName: "a" });
  }
  shouldComponentUpdate(nextProps: Readonly<{}>, nextState: Readonly<InitialState>, nextContext: any): boolean {
    return true;
  }
  componentDidUpdate(prevProps: Readonly<{}>, prevState: Readonly<InitialState>, snapshot?: any): void {
      console.log("Quay về did");
      
  }
  componentWillUnmount(): void {
      
  }
  render() {
    console.log("aaa");
    return (
      <div>
        {this.state.fullName}
        <button onClick={this.changeName}>changeName</button>
      </div>
    )
  }
}
