import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

type Contact = {
  id: number
  name: string
  email: string
  phone: string
}

type ContactsState = {
  items: Contact[]
}

const initialState: ContactsState = {
  items: []
}

const contactsSlice = createSlice({
  name: 'contacts',
  initialState,
  reducers: {
    addContact: (state, action: PayloadAction<Contact>) => {
      state.items.push(action.payload)
    },
    removeContact: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(
        contact => contact.id !== action.payload
      )
    },
    editContact: (state, action: PayloadAction<Contact>) => {
      const index = state.items.findIndex(
        contact => contact.id === action.payload.id
      )
      if (index >= 0) {
        state.items[index] = action.payload
      }
    }
  }
})

export const { addContact, removeContact, editContact } =
  contactsSlice.actions

export default contactsSlice.reducer
