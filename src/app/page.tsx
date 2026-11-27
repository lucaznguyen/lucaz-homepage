import DesignOptionPage from "./design-options/[option]/page";

export default function Home() {
  return <DesignOptionPage params={Promise.resolve({ option: "5" })} />;
}
