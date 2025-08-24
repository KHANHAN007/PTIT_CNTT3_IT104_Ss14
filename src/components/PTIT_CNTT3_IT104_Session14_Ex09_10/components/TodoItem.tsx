import React, { Component } from "react";

type Props = {
  task: { name: string; done: boolean };
  onToggle: () => void;
  onDelete: () => void;
  onEdit: () => void;
};

export default class TodoItem extends Component<Props> {
  render() {
    const { task, onToggle, onDelete, onEdit } = this.props;
    return (
      <div className="todo-item">
        <input type="checkbox" checked={task.done} onChange={onToggle} />
        <span className={task.done ? "done" : ""}>{task.name}</span>
        <button className="edit-btn" onClick={onEdit}>✏️</button>
        <button className="delete-btn" onClick={onDelete}>🗑️</button>
      </div>
    );
  }
}
