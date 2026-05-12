import { createStore } from 'vuex'
import divination from './modules/divination'

const store = createStore({
  modules: {
    divination
  }
})

export default store