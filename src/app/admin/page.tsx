import Panel from "./Panel";

export const metadata = {
  title: "Administración · Neo Core IA",
  robots: { index: false, follow: false },
};

export default function Admin() {
  return <Panel demo={process.env.NODE_ENV === "development"} />;
}
