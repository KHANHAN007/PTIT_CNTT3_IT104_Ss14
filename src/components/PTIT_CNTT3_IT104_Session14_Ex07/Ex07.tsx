import React, {
  Component,
  type ChangeEvent,
  type FormEvent,
  createRef,
} from "react";
import InputField from "./InputField";

interface User {
  name: string;
  email: string;
  password: string;
  phone: string;
}
type InitialState = {
  users: User[];
  newUser: User;
  errors: {
    name?: string;
    email?: string;
    password?: string;
    phone?: string;
  };
};

export default class Ex07 extends Component<{}, InitialState> {
  nameInputRef = createRef<HTMLInputElement>();

  constructor(props: {}) {
    super(props);
    this.state = {
      users: JSON.parse(localStorage.getItem("users") || "[]"),
      newUser: { name: "", email: "", password: "", phone: "" },
      errors: {},
    };
  }

  handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    this.setState((prev) => ({
      newUser: { ...prev.newUser, [name]: value },
    }));
  };

  handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const { name, email, password, phone } = this.state.newUser;
    const { users } = this.state;

    const errors: InitialState["errors"] = {};

    if (!name) errors.name = "Tên không được để trống!";
    if (!email) errors.email = "Email không được để trống!";
    if (!password) errors.password = "Mật khẩu không được để trống!";

    if (Object.keys(errors).length > 0) {
      this.setState({ errors });
      return;
    }

    if (users.some((u) => u.email === email)) {
      this.setState({ errors: { email: "Email đã tồn tại!" } });
      return;
    }

    const updatedUsers = [...users, { name, email, password, phone }];
    this.setState({
      users: updatedUsers,
      newUser: { name: "", email: "", password: "", phone: "" },
      errors: {},
    });

    localStorage.setItem("users", JSON.stringify(updatedUsers));
    alert("Đăng ký tài khoản thành công");
    this.nameInputRef.current?.focus();
  };

  render() {
    const { name, email, password, phone } = this.state.newUser;
    const { errors } = this.state;
    return (
      <div>
        <h2>Form Đăng Ký</h2>
        <form onSubmit={this.handleSubmit}>
          <div>
            <label>
              Tên:{" "}
              <input
                ref={this.nameInputRef}
                type="text"
                name="name"
                value={name}
                onChange={this.handleChange}
              />
            </label>
            {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}
          </div>
          <div>
            <InputField
              label="Email"
              name="email"
              value={email}
              type="email"
              onChange={this.handleChange}
            />
            {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}
          </div>
          <div>
            <InputField
              label="Mật khẩu"
              name="password"
              value={password}
              type="password"
              onChange={this.handleChange}
            />
            {errors.password && (
              <p style={{ color: "red" }}>{errors.password}</p>
            )}
          </div>
          <InputField
            label="Số điện thoại"
            name="phone"
            value={phone}
            onChange={this.handleChange}
          />
          <button type="submit">Đăng ký</button>
        </form>
      </div>
    );
  }
}
