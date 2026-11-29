import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import ProtectedRoutes from "../components/Routes/ProtectedRoutes";

function renderRoute(user, allowedRole) {
  return render(
    <MemoryRouter initialEntries={["/admin"]}>
      <Routes>
        <Route path="/login" element={<p>Page connexion</p>} />
        <Route path="/403" element={<p>Accès interdit</p>} />

        <Route
          element={<ProtectedRoutes user={user} allowedRole={allowedRole} />}
        >
          <Route path="/admin" element={<p>Dashboard Admin</p>} />
        </Route>
      </Routes>
    </MemoryRouter>,
  );
}

describe("Protection des routes", () => {
  it("redirige un utilisateur non connecté vers login", () => {
    renderRoute(null, "admin");
    expect(screen.getByText("Page connexion")).toBeInTheDocument();
  });

  it("autorise un administrateur à accéder au dashboard", () => {
    renderRoute({ role: "admin" }, "admin");
    expect(screen.getByText("Dashboard Admin")).toBeInTheDocument();
  });

  it("refuse l'accès au chauffeur sur une route admin", () => {
    renderRoute({ role: "driver" }, "admin");
    expect(screen.getByText("Accès interdit")).toBeInTheDocument();
  });
});
