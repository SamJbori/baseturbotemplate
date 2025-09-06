import { redirect } from "next/navigation";
export { metadata } from "./metadata";

const RootLayout = () => {
  redirect("https://hamem.com");
};

export default RootLayout;
