import { loginUser, registerUser } from "../../action/authAction"
import { createSlice } from "@reduxjs/toolkit"




const initialState = {
  user: [],
  isError: false,
  isSuccess: false,
  isLoading: false,
  isLoggedIn: false,
  message: "",
  isProfileFetched:false,
  connection: [],
  connectionRequest: []
}

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers:{
    reset : () => initialState,
    handleLoginUser: (state) => {
      state.message = "hello"
    }
  },

  extraReducers: (builder) => {
    builder
    .addCase(loginUser.pending, (state) => {
      state.isLoading = true;
      state.message = "Knocking the login door..."
    })
    .addCase(loginUser.fulfilled,  (state, action) => {
      state.isLoading = false;
      state.isError = false;
      state.isSuccess = true;
      state.isLoggedIn = true;
      state.message = "Login is successfull"
    })
    .addCase(loginUser.rejected, (state, action) => {      
      state.isLoading = false;
      state.isError = false;
      state.message = action.payload
    })

    .addCase(registerUser.pending, (state) => {
      state.isLoading = true;
      state.message = "Registering you..."
    })
    .addCase(registerUser.fulfilled, (state, action) => {
      state.isLoading = false;
      state.isError = false;
      state.isSuccess = true;
      state.isLoggedIn = true;
      state.message = "Registration is successfull"
    })
    .addCase(registerUser.rejected, (state, action) => {      
      state.isLoading = false;
      state.isError = false;
      state.message = action.payload
    })
  }
})




export default authSlice.reducer;