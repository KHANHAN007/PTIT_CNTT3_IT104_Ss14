import React, { Component } from "react";

type Props = {
  visible: boolean;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
};

export default class ConfirmModal extends Component<Props> {
  render() {
    const { visible, message, onConfirm, onCancel } = this.props;
    if (!visible) return null;

    return (
      <div className="modal-backdrop">
        <div className="modal">
          <p>{message}</p>
          <div className="modal-buttons">
            <button onClick={onCancel}>Hủy</button>
            <button onClick={onConfirm}>Đồng ý</button>
          </div>
        </div>
      </div>
    );
  }
}

