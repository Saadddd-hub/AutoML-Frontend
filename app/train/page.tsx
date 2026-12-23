import type { Metadata } from "next";
import Workspace from "@/components/Workspace";

export const metadata: Metadata = { title: "Workspace | AutoML" };

export default function TrainPage() {
  return <Workspace />;
}
