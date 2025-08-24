import React, { Component } from "react";

type InitialState = {
  email: string;
  password: string;
};
export default class Form extends Component<{}, InitialState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      email: "",
      password: "",
    };
  }
  handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      console.log(`Thông tin người dùng nhập:
        Email: ${this.state.email} _Pass: ${this.state.password}`);
      
  };
  handleChangeEmail = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log(e.target.value);
      this.setState({ email: e.target.value });
    };
    handleChangePassword = (e: React.ChangeEvent<HTMLInputElement>) => {
      this.setState({password:e.target.value})
        
    }
  render() {
    return (
      <div>
        <form action="" onSubmit={this.handleSubmit}>
          <h1>Form đăng nhập</h1>
          <label htmlFor="">Email</label>
          <input type="text" onChange={this.handleChangeEmail} />
          <br />
          <label htmlFor="">Password</label>
          <input type="text" onChange={this.handleChangePassword} />
          <br />
          <button>Login</button>
        </form>
      </div>
    );
  }
}
