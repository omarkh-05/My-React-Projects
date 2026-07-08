import { configureStore } from '@reduxjs/toolkit'
import weatherReducer from './components/WeatherApp/WeatherSlice'

export const store = configureStore({
  reducer: {
    weather:weatherReducer,
  },
})