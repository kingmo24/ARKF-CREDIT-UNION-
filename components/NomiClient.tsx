"use client";
import dynamic from "next/dynamic";

const ClientNomi = dynamic(() => import("./NomiWidget"), { ssr: false });

export default function NomiClient(props: { values?: number[] }) {
  return <ClientNomi {...props} />;
}
