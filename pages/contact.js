
import { Breadcrumb } from "antd";

export default function Contact() {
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
        <h1>Contact Page</h1>
        <p>This is the contact page of the website.</p>
      </div>
    </>
  );
}