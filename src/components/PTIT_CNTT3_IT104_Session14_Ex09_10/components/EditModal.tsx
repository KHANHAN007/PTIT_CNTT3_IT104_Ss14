import React, { Component,type ChangeEvent,type FormEvent } from "react";

type Props = {
  visible: boolean;
  taskName: string;
  onCancel: () => void;
  onUpdate: (newName: string) => void;
  error?: string;
};

type State = {
  input: string;
};

export default class EditModal extends Component<Props, State> {
  state: State = { input: this.props.taskName };

  componentDidUpdate(prevProps: Props) {
    if (prevProps.taskName !== this.props.taskName) {
      this.setState({ input: this.props.taskName });
    }
  }

  handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    this.setState({ input: e.target.value });
  };

  handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    this.props.onUpdate(this.state.input.trim());
  };

  render() {
    const { visible, onCancel, error } = this.props;
    if (!visible) return null;

    return (
      <div className="modal-backdrop">
        <div className="modal">
          <h3>Cập nhật công việc</h3>
          <form onSubmit={this.handleSubmit}>
            <input
              type="text"
              value={this.state.input}
              onChange={this.handleChange}
            />
            <div className="modal-buttons">
              <button type="button" onClick={onCancel}>
                Hủy
              </button>
              <button type="submit">Cập nhật</button>
            </div>
            {error && <p className="error">{error}</p>}
          </form>
        </div>
      </div>
    );
  }
}
