import React, { createContext, useState } from 'react'
import MyRoutes from './MyRoutes'
import { MyContextProvider } from './hooks/MyContext'
import './App.css'
import { Provider } from 'react-redux'
import myStore, { persistor } from './redux/myStore'
import { PersistGate } from 'redux-persist/es/integration/react'


export const MyThemeContext = createContext()

const App = () => {
  let [theme, setTheme] = useState('light')

  return (
    <>
      <Provider store={myStore}>
        <PersistGate loading={null} persistor={persistor}>


          <MyThemeContext.Provider value={{ theme, setTheme }}>

            <MyContextProvider>
              <MyRoutes />
            </MyContextProvider>
          </MyThemeContext.Provider>

        </PersistGate>
      </Provider>
    </>
  )
}

export default App


