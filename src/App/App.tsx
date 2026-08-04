import { useState } from "react";
import { Toaster } from "react-hot-toast";
import SearchBar from "../SearchBar/SearchBar";

const notify = () => toast("Please enter your search query.");

export default function App() {
  return (
    <>
      <SearchBar onSubmit={handeleSearch} />
      <Toaster />
    </>
  );
}
