import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Content1 from './components/Content1'
import Content2 from './components/Content2'
import Content3 from './components/Content3'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <div className="layout">
      <Header />
      <Sidebar />
      <Content1 />
      <Content2 />
      <Content3 />
      <Footer />
    </div>
  )
}

export default App
