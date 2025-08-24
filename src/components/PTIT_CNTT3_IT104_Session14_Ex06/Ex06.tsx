import React, { Component, type FormEvent } from "react";

type InitialState = {
  gender: string;
};
export default class Ex06 extends Component<{}, InitialState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      gender: "",
    };
  }
  handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };
  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({
      gender: e.target.value,
    });
  };
  render() {
    return (
      <div>
        <form action="" onSubmit={this.handleSubmit}>
          <p>Giới tính: {this.state.gender}</p>
          <label htmlFor="">
            <input
              type="radio"
              name="gender"
              value={"Nam"}
              onChange={this.handleChange}
            />
            Nam
          </label>
          <br />
          <label htmlFor="">
            <input
              type="radio"
              name="gender"
              value={"Nữ"}
              onChange={this.handleChange}
            />
            Nữ
          </label>
          <br />
          <label htmlFor="">
            <input
              type="radio"
              name="gender"
              value={"Khác"}
              onChange={this.handleChange}
            />
            Khác
          </label><br />
          <button>Submid</button>
        </form>
      </div>
    );
  }
}
