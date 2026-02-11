import { createSlice, configureStore } from '@reduxjs/toolkit';


const cartSlice = createSlice({
	name: 'cart',
	initialState: {
		showCart: false,
		items: [],
		totalQuantity: 0
	},
	reducers: {
		toggleCart: (state) => {
			state.showCart = !state.showCart
		},

		addItemsToCart: (state, action) => {
			const newItem = action.payload
			const existingItem = state.items.find(itm => itm.id === newItem.id);
			state.totalQuantity++;
			if(!existingItem) {
				state.items.push({
					id: newItem.id,
					price: newItem.price,
					quantity: 1,
					totalPrice: newItem.price,
					name: newItem.title
				})
			} else {
				existingItem.quantity++;
				existingItem.totalPrice = existingItem.totalPrice + newItem.price;
			}
		},

		removeItemFromCart: (state, action) => {
			const existingItem = state.items.find(itm => itm.id === action.payload);
			state.totalQuantity--;
			if(existingItem.quantity > 1) {
				existingItem.quantity--;
				existingItem.totalPrice = existingItem.totalPrice - existingItem.price
			} else {
				state.items.filter((itm) => itm.id !== action.payload)
				
			}
		},
	}
});


const store = configureStore({
	reducer: { cart: cartSlice.reducer }
})


export const cartActions = cartSlice.actions;

export default store;