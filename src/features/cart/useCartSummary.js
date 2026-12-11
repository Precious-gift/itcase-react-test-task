import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useProducts, useSizes } from "../catalogue/queries.js";
import { selectCart } from "./cartSlice.js";
import { reconcileCart, summarizeCart } from "./selectors.js";

export function useCartSummary() {
  const cart = useSelector(selectCart);
  const storage = useSelector((state) => state.cartStorage);
  const dispatch = useDispatch();
  const hasLines = cart.lines.length > 0;
  const products = useProducts(hasLines);
  const sizes = useSizes(hasLines);

  useEffect(() => {
    if (
      !storage.ready &&
      products.data &&
      sizes.data &&
      !products.isError &&
      !sizes.isError
    ) {
      dispatch(reconcileCart(products.data, sizes.data));
    }
  }, [
    dispatch,
    products.data,
    products.isError,
    sizes.data,
    sizes.isError,
    storage.ready,
  ]);

  const pending = !storage.ready;
  const error = pending && (products.isError || sizes.isError);
  return {
    cart,
    storage,
    pending,
    error,
    refreshingWithError:
      !pending && hasLines && (products.isError || sizes.isError),
    retrying: products.isFetching || sizes.isFetching,
    retry() {
      if (products.isError) products.refetch();
      if (sizes.isError) sizes.refetch();
    },
    data: { products: products.data, sizes: sizes.data },
    summary: pending ? null : summarizeCart(cart, products.data, sizes.data),
  };
}
