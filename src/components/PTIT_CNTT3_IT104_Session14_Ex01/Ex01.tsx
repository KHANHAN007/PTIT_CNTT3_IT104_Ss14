import React, { Component } from 'react'
type InitalState = {
    userName:string,
}
export default class Ex01 extends Component<{}, InitalState> {
    constructor(props: {}) {
        super(props);
        this.state = {
            userName:"Đặng Khánh An"
        }
  }
  componentDidMount(): void {
    this.setState({
      userName: "an"
      })
  }
  render() {
    return (
      <div>
        {this.state.userName}
      </div>
    )
  }
}
