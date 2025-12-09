import { configureStore, createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { coupons } from "./Coupons";
import axios from "axios";
import apiUrl from "./apiconfig";

/* ---------------- CART SLICE ----------------- */
let cartSlice = createSlice({
  name: "cart",
  initialState: [],
  reducers: {
    addToCart: (state, action) => {
      let existing = state.find(i => i.id === action.payload.id);

      if (existing) {
        existing.quantity = Number(existing.quantity) + 1;
      } else {
        state.push({
          ...action.payload,
          quantity: 1,
          price: Number(action.payload.price) // ensure price is number
        });
      }
    },

    cartIncrement: (state, action) => {
      let item = state.find(i => i.id === action.payload.id);
      if (item) item.quantity = Number(item.quantity) + 1;
    },

    cartDecrement: (state, action) => {
      let item = state.find(i => i.id === action.payload.id);
      if (!item) return;

      item.quantity = Number(item.quantity);

      if (item.quantity > 1) {
        item.quantity -= 1;
      } else {
        const index = state.findIndex(i => i.id === action.payload.id);
        if (index !== -1) state.splice(index, 1);
      }
    },

    removeFromCart: (state, action) => {
      const index = state.findIndex(i => i.id === action.payload.id);
      if (index !== -1) state.splice(index, 1);
    },
  },
});





/* ---------------- COUPON SLICE ----------------- */

let couponSlice = createSlice({
  name: "coupon",
  initialState: {
    code: "",
    discount: "",
    applied: false,
    message: ""
  },
  reducers: {
    applyCoupon: (state, action) => {
      let enteredCode = action.payload.toUpperCase();
      if (coupons[enteredCode]) {
        state.code = enteredCode;
        state.discount = coupons[enteredCode];
        state.applied = true;
        state.message = `Coupon ${enteredCode} is applied`;
      } else {
        state.message = "Invalid coupon";
      }
    }
  }
});

/* ---------------- PLACE ORDER ----------------- */

export const placeOrder = createAsyncThunk(
  "orders/placeOrder",
  async (orderData, { rejectWithValue }) => {
    try {
      const response = await apiUrl.post(
        "/api/v1/products/orders",
        orderData
      );
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Order failed");
    }
  }
);

let orderStatusSlice = createSlice({
  name: "orderStatus",
  initialState: {
    loading: false,
    error: null,
    successMessage: null
  },

  extraReducers: (builder) => {
    builder
      .addCase(placeOrder.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.successMessage = null;
      })
      .addCase(placeOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.successMessage = action.payload.message;
      })
      .addCase(placeOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

/* ---------------- FETCH ORDERS LIST ----------------- */

export const fetchOrders = createAsyncThunk(
  "orders/fetchOrders",
  async (_, { rejectWithValue }) => {
    try {
      const response = await apiUrl.get(
        "/api/v1/products/orders"
      );
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response.data || err.message);
    }
  }
);

let ordersListSlice = createSlice({
  name: "ordersList",
  initialState: {
    loading: false,
    error: null,
    ordersList: []
  },

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchOrders.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.ordersList = action.payload;
      })
      .addCase(fetchOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

/* ---------------- VEG PRODUCTS ----------------- */

export const fetchVegProducts = createAsyncThunk(
  "veg/fetchVegProducts",
  async () => {
    const response = await apiUrl.get(
      "/api/v1/products/getvegproducts"
    );
    return response.data;
  }
);

let vegSlice = createSlice({
  name: "veg",
  initialState: {
    vegItems: [],
    loading: false,
    error: null
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchVegProducts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchVegProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.vegItems = action.payload;
      })
      .addCase(fetchVegProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  }
});

/* ---------------- NONVEG PRODUCTS ----------------- */

export const fetchNonvegProducts = createAsyncThunk(
  "nonveg/fetchNonvegProducts",
  async () => {
    const response = await apiUrl.get(
      "/api/v1/products/getnonvegproducts"
    );
    return response.data;
  }
);

let nonvegSlice = createSlice({
  name: "nonveg",
  initialState: {
    nonvegItems: [],
    loading: false,
    error: null
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchNonvegProducts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchNonvegProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.nonvegItems = action.payload;
      })
      .addCase(fetchNonvegProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  }
});

/* ---------------- DRINKS PRODUCTS ----------------- */

export const fetchDrinks = createAsyncThunk(
  "drinks/fetchDrinks",
  async () => {
    const response = await apiUrl.get(
      "/api/v1/products/getdrinks"
    );
    return response.data;
  }
);

let drinksSlice = createSlice({
  name: "drinks",
  initialState: {
    drinks: [],
    loading: false,
    error: null
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchDrinks.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchDrinks.fulfilled, (state, action) => {
        state.loading = false;
        state.drinks = action.payload;
      })
      .addCase(fetchDrinks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  }
});

/* ---------------- MILK PRODUCTS ----------------- */

export const fetchMilkProducts = createAsyncThunk(
  "milkProducts/fetchMilkProducts",
  async () => {
    const response = await apiUrl.get(
      "/api/v1/products/getmilkproducts"
    );
    return response.data;
  }
);

const milkProductsSlice = createSlice({
  name: "milkProducts",
  initialState: {
    milkProducts: [],
    loading: false,
    error: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchMilkProducts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchMilkProducts.fulfilled, (state, action) => {
        state.milkProducts = action.payload;
      })
      .addCase(fetchMilkProducts.rejected, (state, action) => {
        state.error = action.error.message;
      });
  }
});


export const registerUser = createAsyncThunk(
  "auth/registerUser",
  async (formData, { rejectWithValue }) => {
    try {
      const response = await apiUrl.post(
        "/api/v1/products/register",
        formData
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Registration failed"
      );
    }
  }
);

export const fetchSnacks = createAsyncThunk(
  "snacks/fetchSnacks",
  async () => {
    const response = await apiUrl.get("/api/v1/products/getsnacks");
    return response.data;
  }
);

const snacksSlice = createSlice({
  name: "snacks",
  initialState: {
    snacks: [],
    loading: false,
    error: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchSnacks.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchSnacks.fulfilled, (state, action) => {
        state.loading = false;

        // FIX: Store only array
        state.snacks = action.payload.data || [];
      })
      .addCase(fetchSnacks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  }
});


const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    loading: false,
    message: "",
    error: "",
  },
  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        })

      .addCase(registerUser.fulfilled, (state, action) => {
         state.user = action.payload.data;
        state.message = action.payload.message;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});


export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (formData, { rejectWithValue }) => {
    try {
      const response = await apiUrl.post(
        "/api/v1/products/login",
        formData
      );

      return response.data; // backend returns {success, message, status, user}
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Login failed");
    }
  }
);




export const logoutUser = createAsyncThunk("login/logoutUser", async () => {
  return true;
});

const loginSlice = createSlice({
  name: "login",
  initialState: {
    loading: false,
    user: null,
    message: "",
    isLoggedIn: false,
    token: null,
    error: "",
  },
  reducers: {
    loginFromStorage: (state, action) => {
      state.token = action.payload.token;
      state.isLoggedIn = true;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = "";
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.success) {
          state.isLoggedIn = true;
          state.user = action.payload.user;
          state.message = action.payload.message;
          state.token = action.payload.token;
          localStorage.setItem("token", action.payload.token);
        } else {
          state.isLoggedIn = false;
          state.user = null;
          state.token = null;
          state.error = action.payload.message || "Login failed";
          localStorage.removeItem("token");
        }
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.isLoggedIn = false;
        state.user = null;
        state.token = null;
        state.error = action.payload || "Something went wrong";
        localStorage.removeItem("token");
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.isLoggedIn = false;
        state.user = null;
        state.token = null;
        state.message = "";
        state.error = "";
        localStorage.removeItem("token");
      });
  },
});




/* ---------------- FINAL STORE ----------------- */

const store = configureStore({
  reducer: {
    cart: cartSlice.reducer,
    coupon: couponSlice.reducer,
    veg: vegSlice.reducer,
    nonveg: nonvegSlice.reducer,
    drinks: drinksSlice.reducer,
    orderStatus: orderStatusSlice.reducer,   // creating order
    ordersList: ordersListSlice.reducer,     // fetching orders
    milkProducts: milkProductsSlice.reducer,
    snacks:snacksSlice.reducer,
    auth: authSlice.reducer,
    login:loginSlice.reducer,
  }
});

export const { addToCart, removeFromCart, cartIncrement, cartDecrement } =
  cartSlice.actions;
export const { applyCoupon } = couponSlice.actions;
export const { loginFromStorage } = loginSlice.actions;
export default store;
