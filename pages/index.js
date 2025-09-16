
import { Breadcrumb } from "antd";

export default function Home() {
  return (
    <>
      <Breadcrumb
        items={[
          {
            href: "./",
            title: "Home",
          },
          {
            href: "./about",
            title: "About",
          },
          {
            href: "./contact",
            title: "Contact",
          },
        ]}
      />

      <div>
        <h1>Home Page</h1>
        <p>Welcome to the home page of the website.</p>
      </div>
    </>
  );
}
