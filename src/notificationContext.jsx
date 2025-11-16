import { useReducer } from "react";
import { createContext } from "react";

const notificationReducer = (state, action) => {
    switch (action.type) {
        case 'SET': 
            return action.payload
        case 'CLEAR':
            return ''
        default:
            return state
    }
}

const NotificationContext = createContext()

export const NotificationContextProvider = (props) => {
    const [notification, notificationDispatch] = useReducer(notificationReducer, '')

    const setNotification = (message, seconds = 5) => {
        notificationDispatch({ type: 'SET', payload: message})
        
        setTimeout(() => {
            notificationDispatch({ type: 'CLEAR' })
        }, seconds * 1000)
    }
    return (
        <NotificationContext.Provider value={{ notification, setNotification}}>
            {props.children}
        </NotificationContext.Provider>
    )
}

export default NotificationContext