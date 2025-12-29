import { useState } from 'react';
import { removeContact } from '../store/reducers/contactsSlice';
import { Button } from './styles';
import ContactForm from './ContactForm';
import { useAppDispatch, useAppSelector } from '../store/hooks';

const ContactList = () => {
  const contacts = useAppSelector((state) => state.contacts.items);
  const dispatch = useAppDispatch();

  const [editingId, setEditingId] = useState<number | null>(null);

  return (
    <>
      {contacts.map((contact) => (
        <div key={contact.id}>
          {editingId === contact.id ? (
            <>
              <ContactForm
                contact={contact}
                onFinish={() => setEditingId(null)}
              />

              <Button variant="danger" onClick={() => setEditingId(null)}>
                Cancelar
              </Button>
            </>
          ) : (
            <>
              <p>
                <strong>{contact.name}</strong>
                <br />
                {contact.email}
                <br />
                {contact.phone}
              </p>

              <Button variant="edit" onClick={() => setEditingId(contact.id)}>
                Editar
              </Button>

              <Button
                variant="danger"
                onClick={() => dispatch(removeContact(contact.id))}
              >
                Remover
              </Button>
            </>
          )}
        </div>
      ))}
    </>
  );
};

export default ContactList;
