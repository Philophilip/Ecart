import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({

    name: "cart",

    initialState: [],

    reducers: {

        addToCart: (state, action) => {

            const existingItem = state.find(
                item => item.id == action.payload.id
            )

            if (existingItem) {

                existingItem.quantity += 1

                existingItem.totalprice =
                    existingItem.quantity *
                    existingItem.price

            }

            else {

                state.push({
                    ...action.payload,
                    quantity: 1,
                    totalprice: action.payload.price
                })

            }

        },

        removeCartItem: (state, action) => {

            return state.filter(
                item => item.id != action.payload
            )

        },

        incrementCart: (state, action) => {

            const existingProduct = state.find(
                item => item.id == action.payload
            )

            if (existingProduct) {

                existingProduct.quantity += 1

                existingProduct.totalprice =
                    existingProduct.quantity *
                    existingProduct.price

            }

        },

        decrementCart: (state, action) => {

            const existingProduct = state.find(
                item => item.id == action.payload
            )

            if (
                existingProduct &&
                existingProduct.quantity > 1
            ) {

                existingProduct.quantity -= 1

                existingProduct.totalprice =
                    existingProduct.quantity *
                    existingProduct.price

            }

        },

        emptyCart: (state)=>{
            return []
        }

    }

})

export const {
    addToCart,
    removeCartItem,
    incrementCart,
    decrementCart,
    emptyCart
} = cartSlice.actions

export default cartSlice.reducer