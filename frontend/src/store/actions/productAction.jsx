import axios from "../../api/apiconfig"
import { loadproduct } from "../reducers/productSlice";

export const asycloadproduct = () => async(dispatch,getState) =>{
  try {
    const res = await axios.get("/product");
    dispatch(loadproduct(res.data));
  } catch (error) {
    console.log(error)
  }
}
export const asynccreateproduct = (product) => async (dispatch,getState) =>{
    try {
        const res = await axios.post("/product",product)
        dispatch(asycloadproduct());
    } catch (error) {
        console.log(error)
    }

}

export const asyncupdateproduct = (product) => async (dispatch,getState) =>{
    try {
        await axios.patch("/product/" + product.id,product)
        dispatch(asycloadproduct());
    } catch (error) {
        console.log(error)
    }

}

export const asyncdeleteproduct = (id) => async (dispatch,getState) =>{
    try {
        await axios.delete("/product/" + id)
        dispatch(asycloadproduct());
    } catch (error) {
        console.log(error)
    }

}