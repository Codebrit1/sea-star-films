"use client";

import Collaborate from "@/components/contact/Collaborate";
import ContactHero from "@/components/contact/ContactHero";
import Newsletter from "@/components/contact/Newsletter";
import TalentSubmissionForm from "@/components/contact/TalentSubmissionForm";
import FAQs from "@/components/sections/FAQs";

export default function Contact() {
  return (
    <div>
      <ContactHero />
      <Collaborate/>
      <TalentSubmissionForm/>
      <FAQs/>
      <Newsletter/>
    </div>
  );
}
