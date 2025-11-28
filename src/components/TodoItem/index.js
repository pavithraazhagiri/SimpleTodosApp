import './index.css'
import {Component} from 'react'

class TodoItem extends Component {
  deleteItem = () => {
    const {onDeleteItem, todoItem} = this.props
    const {id} = todoItem
    onDeleteItem(id)
  }

  render() {
    const {todoItem} = this.props
    return (
      <li className="eachitem-container">
        <p className="todo">{todoItem.title}</p>
        <button type="button" onClick={this.deleteItem} className="button">
          Delete
        </button>
      </li>
    )
  }
}

export default TodoItem
