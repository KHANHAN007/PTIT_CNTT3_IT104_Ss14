import React, { Component } from "react";
import TodoInput from "./components/TodoInput";
import TodoItem from "./components/TodoItem";
import ConfirmModal from "./components/ConfirmModal";
import "./components/index.css";
import EditModal from "./components/EditModal";
type Task = {
  name: string;
  done: boolean
};

type State = {
  tasks: Task[];
  error: string;
  modalVisible: boolean;
  taskToDeleteIndex: number | null;
  editModalVisible: boolean;
  taskToEditIndex: number | null;
  editError: string;
};

export default class Ex09 extends Component<{}, State> {
  state: State = {
    tasks: JSON.parse(localStorage.getItem("tasks") || "[]"),
    error: "",
    modalVisible: false,
    taskToDeleteIndex: null,
    editModalVisible: false,
    taskToEditIndex: null,
    editError: "",
  };
  openEditModal = (index: number) => {
    this.setState({
      editModalVisible: true,
      taskToEditIndex: index,
      editError: "",
    });
  };
  handleUpdate = (newName: string) => {
    const { taskToEditIndex, tasks } = this.state;

    if (taskToEditIndex === null) return;

    if (!newName) {
      this.setState({ editError: "Tên công việc không được để trống" });
      return;
    }

    if (tasks.some((t, idx) => t.name === newName && idx !== taskToEditIndex)) {
      this.setState({ editError: "Tên công việc đã tồn tại" });
      return;
    }

    const updatedTasks = [...tasks];
    updatedTasks[taskToEditIndex].name = newName;

    this.setState({
      tasks: updatedTasks,
      editModalVisible: false,
      taskToEditIndex: null,
      editError: "",
    });
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
  };
  cancelEdit = () => {
    this.setState({
      editModalVisible: false,
      taskToEditIndex: null,
      editError: "",
    });
  };

  handleAdd = (name: string) => {
    if (!name.trim()) {
      this.setState({ error: "Tên công việc không được để trống" });
      return;
    }
    if (this.state.tasks.some((t) => t.name === name)) {
      this.setState({ error: "Tên công việc đã tồn tại" });
      return;
    }
    const updatedTasks = [...this.state.tasks, { name, done: false }];
    this.setState({ tasks: updatedTasks, error: "" });
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
  };

  handleToggle = (index: number) => {
    const tasks = [...this.state.tasks];
    tasks[index].done = !tasks[index].done;
    this.setState({ tasks });
    localStorage.setItem("tasks", JSON.stringify(tasks));
  };

  confirmDelete = (index: number) => {
    this.setState({ modalVisible: true, taskToDeleteIndex: index });
  };

  handleDelete = () => {
    if (this.state.taskToDeleteIndex === null) return;
    const tasks = [...this.state.tasks];
    tasks.splice(this.state.taskToDeleteIndex, 1);
    this.setState({ tasks, modalVisible: false, taskToDeleteIndex: null });
    localStorage.setItem("tasks", JSON.stringify(tasks));
  };

  cancelDelete = () => {
    this.setState({ modalVisible: false, taskToDeleteIndex: null });
  };

  render() {
    const { tasks, error, modalVisible } = this.state;
    const completed = tasks.filter((t) => t.done).length;
    return (
      <div>
        <h2>Danh sách công việc</h2>
        <TodoInput onAdd={this.handleAdd} error={error} />
        {tasks.map((task, idx) => (
          <TodoItem
            key={idx}
            task={task}
            onToggle={() => this.handleToggle(idx)}
            onDelete={() => this.confirmDelete(idx)}
            onEdit={() => this.openEditModal(idx)}
          />
        ))}
        <p>
          Công việc đã hoàn thành: {completed}/{tasks.length}
        </p>
        {tasks.length > 0 && completed === tasks.length && (
          <p style={{ color: "green", fontWeight: "bold" }}>
            Hoàn thành công việc!
          </p>
        )}

        <ConfirmModal
          visible={modalVisible}
          message={`Bạn có xác nhận xóa công việc <${
            tasks[this.state.taskToDeleteIndex ?? -1]?.name ?? ""
          }> không?`}
          onConfirm={this.handleDelete}
          onCancel={this.cancelDelete}
        />
        <EditModal
          visible={this.state.editModalVisible}
          taskName={
            this.state.taskToEditIndex !== null
              ? this.state.tasks[this.state.taskToEditIndex].name
              : ""
          }
          onCancel={this.cancelEdit}
          onUpdate={this.handleUpdate}
          error={this.state.editError}
        />
      </div>
    );
  }
}
