
import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import { useContext } from "react";
import { server } from "./server";
import { AuthProvider, AuthContext } from "../context/AuthContext";

const API = "http://localhost:5173/api/v1";

function AuthTest() {
  const { user, loading, login, logout } = useContext(AuthContext);

  if (loading) return <p>Chargement...</p>;

  return (
    <div>
      {user ? (
        <>
          <p>Bienvenue {user.nom}</p>
          <button onClick={logout}>Déconnexion</button>
        </>
      ) : (
        <>
          <p>Utilisateur non connecté</p>
          <button
            onClick={() =>
              login({
                email: "admin@test.com",
                password: "Password123",
              })
            }
          >
            Connexion
          </button>
        </>
      )}
    </div>
  );
}

describe("Intégration de l'authentification", () => {
  it("restaure la session avec /auth/me", async () => {
    server.use(
      http.get(`${API}/auth/me`, () =>
        HttpResponse.json({
          user: {
            id: "123",
            nom: "Admin Test",
            email: "admin@test.com",
            role: "admin",
          },
        }),
      ),
    );

    render(
      <AuthProvider>
        <AuthTest />
      </AuthProvider>,
    );

    expect(await screen.findByText("Bienvenue Admin Test")).toBeInTheDocument();
  });

  it("connecte l'utilisateur", async () => {
    server.use(
      http.get(`${API}/auth/me`, () =>
        HttpResponse.json({ message: "Non connecté" }, { status: 401 }),
      ),
      http.post(`${API}/auth/login`, () =>
        HttpResponse.json({
          user: {
            id: "123",
            nom: "Admin Test",
            email: "admin@test.com",
            role: "admin",
          },
        }),
      ),
    );

    render(
      <AuthProvider>
        <AuthTest />
      </AuthProvider>,
    );

    fireEvent.click(await screen.findByRole("button", { name: "Connexion" }));

    expect(await screen.findByText("Bienvenue Admin Test")).toBeInTheDocument();
  });

  it("déconnecte l'utilisateur", async () => {
    server.use(
      http.get(`${API}/auth/me`, () =>
        HttpResponse.json({
          user: {
            id: "123",
            nom: "Admin Test",
            email: "admin@test.com",
            role: "admin",
          },
        }),
      ),
      http.post(`${API}/auth/logout`, () =>
        HttpResponse.json({ message: "Déconnexion réussie" }),
      ),
    );

    render(
      <AuthProvider>
        <AuthTest />
      </AuthProvider>,
    );

    fireEvent.click(
      await screen.findByRole("button", { name: "Déconnexion" }),
    );

    expect(
      await screen.findByText("Utilisateur non connecté"),
    ).toBeInTheDocument();
  });
});
