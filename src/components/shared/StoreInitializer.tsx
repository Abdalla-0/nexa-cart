"use client";
import { useAppDispatch } from "@/store/hooks";
import { setCurrency } from "@/store/settings/settingsSlice";
import { useEffect } from "react";

export default function StoreInitializer({ currency }: { currency: string }) {
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(setCurrency(currency));
  }, [currency, dispatch]);

  return null;
}
