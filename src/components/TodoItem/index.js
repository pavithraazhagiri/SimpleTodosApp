import './index.css'
import {Component} from 'react'

class TodoItem extends Component {
  state = {showEditButton: true, inputText: '', done: false}

  deleteItem = () => {
    const {onDeleteItem, todoItem} = this.props
    const {id} = todoItem
    onDeleteItem(id)
  }

  onClickEdit = () => {
    const {todoItem} = this.props
    this.setState(prevState => ({
      showEditButton: !prevState.showEditButton,
      inputText: todoItem.title,
    }))
  }

  onClickSave = () => {
    const {saveChanges, todoItem} = this.props
    const {id} = todoItem
    const {inputText} = this.state
    this.setState(prevState => ({
      showEditButton: !prevState.showEditButton,
    }))
    saveChanges({id, title: inputText})
  }

  onChangeInputTitle = event => {
    this.setState({inputText: event.target.value})
  }

  onChangeCheckbox = () => {
    this.setState(prevState => ({done: !prevState.done}))
  }

  render() {
    const {todoItem} = this.props
    const {showEditButton, inputText, done} = this.state
    const todoClass = done ? 'todo checked-todo' : 'todo'
    return (
      <li className="eachitem-container">
        <div className="checkbox-title-container">
          <input type="checkbox" onChange={this.onChangeCheckbox} />
          {showEditButton ? (
            <p className={`${todoClass}`}>{todoItem.title}</p>
          ) : (
            <input
              type="text"
              value={inputText}
              onChange={this.onChangeInputTitle}
              className="each-item-input"
            />
          )}
        </div>
        <div className="todo-buttons-container">
          {showEditButton ? (
            <button type="button" onClick={this.onClickEdit}>
              Edit
            </button>
          ) : (
            <button type="button" onClick={this.onClickSave}>
              Save
            </button>
          )}
          <button type="button" onClick={this.deleteItem} className="button">
            Delete
          </button>
        </div>
      </li>
    )
  }
}

export default TodoItem
