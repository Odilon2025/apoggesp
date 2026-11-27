import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import WikiLegacyRedirect from "@/components/wiki/WikiLegacyRedirect";

afterEach(cleanup);

function Destination() {
  const { pathname, search, hash } = useLocation();
  return <output data-testid="destination">{pathname}{search}{hash}</output>;
}

describe("Public wiki legacy links", () => {
  it.each([
    ["/area-associado/wiki", "/wiki"],
    ["/area-associado/wiki/carreira?origem=link#secao=historia", "/wiki/carreira?origem=link#secao=historia"],
  ])("redirects %s without requiring sign-in", (from, expected) => {
    render(<MemoryRouter initialEntries={[from]}><Routes>
      <Route path="/area-associado/wiki" element={<WikiLegacyRedirect />} />
      <Route path="/area-associado/wiki/:slug" element={<WikiLegacyRedirect />} />
      <Route path="/wiki" element={<Destination />} />
      <Route path="/wiki/:slug" element={<Destination />} />
    </Routes></MemoryRouter>);
    expect(screen.getByTestId("destination").textContent).toBe(expected);
  });
});