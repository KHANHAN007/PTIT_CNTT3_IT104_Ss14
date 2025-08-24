import React, { Component } from "react";

type InputFieldProps = {
  label: string;
  name: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

export default class InputField extends Component<InputFieldProps> {
  render() {
    const { label, name, type = "text", value, onChange } = this.props;
    return (
      <div>
        <label>
          {label}:{" "}
          <input
            type={type}
            name={name}
            value={value}
            onChange={onChange}
          />
        </label>
      </div>
    );
  }
}
