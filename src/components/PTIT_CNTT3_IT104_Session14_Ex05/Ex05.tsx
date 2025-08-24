import React, { Component } from "react";
import InputField from "./InputField";

type Product = {
  id: string;
  name: string;
  price: number | string;
  quantity: number | string;
};
type InitialState = {
  product: Product;
};
export default class Ex05 extends Component<{}, InitialState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      product: {
        id: "",
        name: "",
        price: "",
        quantity: "",
      },
    };
  }
  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    this.setState({
      product: {
        ...this.state.product,
        [name]: value,
      },
    });
  };
  handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Thông tin sản phẩm:", this.state.product);
  };
  render() {
    const { id, name, price, quantity } = this.state.product;
    return (
      <div>
        <form action="" onSubmit={this.handleSubmit}>
          <InputField
            label="Mã sản phẩm "
            name="id"
            value={id}
            onChange={this.handleChange}
          />
          <InputField
            label="Tên sản phẩm "
            name="name"
            value={name}
            onChange={this.handleChange}
          />
          <InputField
            label="Giá"
            name="price"
            value={price}
            onChange={this.handleChange}
          />
          <InputField
            label="Số lượng"
            name="quantity"
            type="number"
            value={quantity}
            onChange={this.handleChange}
                />
                <button onClick={this.handleSubmit}>Đăng ký</button>
        </form>
      </div>
    );
  }
}
