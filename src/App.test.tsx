import React from "react";
import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders the correct title", () => {
  render(<App />);
  const titleElement = screen.getByText(/Выделением области/i);
  expect(titleElement).toBeInTheDocument();
});
