import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { routes } from './routes'
import './index.css'
import { Provider } from 'react-redux'
import { store } from './Shared/store/store.ts'
const router = createBrowserRouter(routes)

export default function App() {
  return (
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  )
}
