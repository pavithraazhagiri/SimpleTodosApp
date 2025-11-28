import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import './index.css'
import TodoItem from '../TodoItem'

const initialTodosList = [
  {
    id: uuidv4(),
    title: 'Book the ticket for today evening',
  },
  {
    id: uuidv4(),
    title: 'Rent the movie for tomorrow movie night',
  },
  {
    id: uuidv4(),
    title: 'Confirm the slot for the yoga session tomorrow morning',
  },
  {
    id: uuidv4(),
    title: 'Drop the parcel at Bloomingdale',
  },
  {
    id: uuidv4(),
    title: 'Order fruits on Big Basket',
  },
  {
    id: uuidv4(),
    title: 'Fix the production issue',
  },
  {
    id: uuidv4(),
    title: 'Confirm my slot for Saturday Night',
  },
  {
    id: uuidv4(),
    title: 'Get essentials for Sunday car wash',
  },
]

class SimpleTodos extends Component {
  state = {inputList: initialTodosList, todoText: ''}

  onChangeTodoInput = event => {
    this.setState({todoText: event.target.value})
  }

  addTodoItem = () => {
    const {todoText} = this.state
    const wordsArray = todoText.split(' ')
    console.log(wordsArray)
    const lastPart = wordsArray[wordsArray.length - 1]
    console.log(lastPart)
    console.log(parseInt(lastPart))
    console.log(Number.isNaN(parseInt(lastPart)))
    const duplicateArray = []
    if (!Number.isNaN(parseInt(lastPart))) {
      for (let i = 0; i < lastPart; i += 1) {
        duplicateArray.push({
          id: uuidv4(),
          title: wordsArray.slice(0, -1).join(' '),
        })
      }
      console.log(duplicateArray)
      this.setState(prevState => ({
        inputList: [...prevState.inputList, ...duplicateArray],
        todoText: '',
      }))
    } else {
      this.setState(prevState => {
        const inputList = [
          ...prevState.inputList,
          {id: uuidv4(), title: todoText},
        ]
        return {inputList, todoText: ''}
      })
    }
  }

  onDeleteItem = id => {
    const {inputList} = this.state
    const updatedList = inputList.filter(eachTodoItem => eachTodoItem.id !== id)
    this.setState({inputList: updatedList})
  }

  saveChanges = itemDetails => {
    const {inputList} = this.state
    const updatedInputList = inputList.map(eachItem => {
      if (eachItem.id !== itemDetails.id) {
        return eachItem
      }
      return {...eachItem, title: itemDetails.title}
    })
    this.setState({inputList: updatedInputList})
  }

  render() {
    const {inputList, todoText} = this.state
    return (
      <div className="bg-container">
        <div className="todos-container">
          <h1 className="heading">Simple Todos</h1>
          <div className="input-container">
            <input
              type="text"
              value={todoText}
              onChange={this.onChangeTodoInput}
              className="text-input"
            />
            <button type="button" onClick={this.addTodoItem}>
              Add
            </button>
          </div>
          <ul className="unordered-list-container">
            {inputList.map(eachtodo => (
              <TodoItem
                todoItem={eachtodo}
                key={eachtodo.id}
                onDeleteItem={this.onDeleteItem}
                saveChanges={this.saveChanges}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}
export default SimpleTodos
