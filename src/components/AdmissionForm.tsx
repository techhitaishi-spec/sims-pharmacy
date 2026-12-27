"use client";
import { useEffect, useState } from "react";
import { topics } from "@/lib/enquiry";
import { EnquiryForm } from "./EnquiryForm";

/** Fills in the course when someone arrives from a course page. */
export function AdmissionForm() {
  const [topic, setTopic] = useState("");
  useEffect(() => {
    const asked = new URLSearchParams(location.search).get("course");
    if (asked && topics.admission.includes(asked)) setTopic(asked);
  }, []);
  return <EnquiryForm key={topic} kind="admission" topic={topic} />;
}
