import { useState, useRef } from 'react';
import { addContact, editContact } from '../store/reducers/contactsSlice';
import { Input, Button } from './styles';
import { useAppDispatch, useAppSelector } from '../store/hooks';

type Contact = {
  id: number;
  name: string;
  email: string;
  phone: string;
};

type Props = {
  contact?: Contact;
  onFinish?: () => void;
};

const formatPhone = (value: string) => {
  return value
    .replace(/\D/g, '')
    .replace(/^(\d{2})(\d)/, '($1) $2')
    .replace(/(\d{5})(\d)/, '$1-$2')
    .replace(/(-\d{4})\d+?$/, '$1');
};

const isValidEmail = (email: string) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

const contactAlreadyExists = (
  contacts: Contact[],
  email: string,
  phone: string,
  currentId?: number,
) => {
  return contacts.some((contact) => {
    if (currentId && contact.id === currentId) return false;

    return (
      contact.email.toLowerCase() === email.toLowerCase() ||
      contact.phone === phone
    );
  });
};

const ContactForm = ({ contact, onFinish }: Props) => {
  const dispatch = useAppDispatch();
  const contacts = useAppSelector((state) => state.contacts.items);

  const idRef = useRef<number>(contact?.id ?? crypto.randomUUID().length);

  const [name, setName] = useState(contact?.name ?? '');
  const [email, setEmail] = useState(contact?.email ?? '');
  const [phone, setPhone] = useState(contact?.phone ?? '');
  const [error, setError] = useState('');

  const submit = () => {
    if (!name.trim() || !email.trim() || phone.length < 15) {
      setError('Preencha todos os campos corretamente.');
      return;
    }

    if (!isValidEmail(email)) {
      setError('Digite um e-mail válido.');
      return;
    }

    if (contactAlreadyExists(contacts, email, phone, contact?.id)) {
      setError('Já existe um contato com este e-mail ou telefone.');
      return;
    }

    setError('');

    if (contact) {
      dispatch(
        editContact({
          id: contact.id,
          name,
          email,
          phone,
        }),
      );
    } else {
      dispatch(
        addContact({
          id: idRef.current,
          name,
          email,
          phone,
        }),
      );
    }

    setName('');
    setEmail('');
    setPhone('');
    onFinish?.();
  };

  return (
    <>
      <Input
        placeholder="Nome completo"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <Input
        placeholder="E-mail"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <Input
        placeholder="Telefone"
        value={phone}
        onChange={(e) => setPhone(formatPhone(e.target.value))}
        maxLength={15}
      />

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <Button variant="add" onClick={submit}>
        {contact ? 'Salvar' : 'Adicionar'}
      </Button>
    </>
  );
};

export default ContactForm;
