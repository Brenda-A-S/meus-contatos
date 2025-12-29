import ContactForm from './components/ContactForm'
import ContactList from './components/ContactList'
import { Container } from './components/styles'

function App() {
  return (
    <Container>
      <h1>Lista de Contatos</h1>
      <ContactForm />
      <hr />
      <ContactList />
    </Container>
  )
}

export default App
