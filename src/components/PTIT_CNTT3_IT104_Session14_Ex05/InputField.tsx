import React, { Component, type ChangeEvent } from "react";

interface InputFieldProps {
  label: string;
  name: string;
  type?: "type"|"number";
  value: string | number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}
export default class InputField extends Component<InputFieldProps> {
  render() {
    const { label, name, type = "text", value, onChange } = this.props;
    return (
      <div>
        <label htmlFor="">
          {label}:{" "}
          <input type={type} name={name} value={value} onChange={onChange} />
        </label>
      </div>
    );
  }
}
