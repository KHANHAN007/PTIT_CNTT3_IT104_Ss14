import React, { Component, type ChangeEvent, type FormEvent } from "react";
import InputField from "./InputField";

interface User {
  name: string;
  email: string;
  password: string;
  phone: string;
}

type LoginState = {
  email: string;
  password: string;
  message: string;
  isError: boolean;
};

export default class Login extends Component<{}, LoginState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      email: "",
      password: "",
      message: "",
      isError: false,
    };
  }

  handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    this.setState((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const { email, password } = this.state;
    if (!email || !password) {
      this.setState({
        message: "Email và Mật khẩu không được để trống!",
        isError: true,
      });
      return;
    }
    const users: User[] = JSON.parse(localStorage.getItem("users") || "[]");
    const foundUser = users.find(
      (user) => user.email === email && user.password === password
    );
    if (foundUser) {
      this.setState({
        message: `Đăng nhập thành công! Chào mừng ${foundUser.name}`,
        isError: false,
        email: "",
        password: "",
      });
    } else {
      this.setState({
        message: "Đăng nhập thất bại! Sai Email hoặc Mật khẩu.",
        isError: true,
      });
    }
  };

  render() {
    const { email, password, message, isError } = this.state;
    return (
      <div>
        <h2>Đăng Nhập</h2>
        <form onSubmit={this.handleSubmit}>
          <InputField
            label="Email"
            name="email"
            type="email"
            value={email}
            onChange={this.handleChange}
          />
          <InputField
            label="Mật khẩu"
            name="password"
            type="password"
            value={password}
            onChange={this.handleChange}
          />
          {message && (
            <p style={{ color: isError ? "red" : "green" }}>{message}</p>
          )}
          <button type="submit">Đăng nhập</button>
        </form>
      </div>
    );
  }
}
