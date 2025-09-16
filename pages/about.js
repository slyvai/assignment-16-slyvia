
import { Breadcrumb } from "antd";

export default function About() {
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
        <h1>About Page</h1>
        <p>This is the about page of the website.</p>
      </div>
    </>
  );
}