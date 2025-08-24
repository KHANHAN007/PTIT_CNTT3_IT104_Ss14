import React, { Component, type ChangeEvent, type FormEvent } from "react";
type Props = {
  onAdd: (taskName: string) => void;
  error?: string;
};

type State = {
  input: string;
};

export default class TodoInput extends Component<Props, State> {
  state = { input: "" };

  handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    this.setState({ input: e.target.value });
  };

  handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    this.props.onAdd(this.state.input);
    this.setState({ input: "" });
  };

  render() {
    return (
      <form onSubmit={this.handleSubmit} className="todo-input">
        <input
          type="text"
          placeholder="Nhập tên công việc"
          value={this.state.input}
          onChange={this.handleChange}
        />
        <button type="submit">Thêm</button>
        {this.props.error && <p className="error">{this.props.error}</p>}
      </form>
    );
  }
}
