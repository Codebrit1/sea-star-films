// components/TalentSubmissionForm.tsx
"use client";

import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { FiUpload } from "react-icons/fi";

const MAX_FILE_BYTES = 2 * 1024 * 1024; // 2MB

export default function TalentSubmissionForm() {
  const [otherRole, setOtherRole] = useState<boolean>(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"success" | "error" | "sizeError" | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const formRef = useRef<HTMLFormElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null;
    if (!file) {
      setSelectedFile(null);
      setStatus(null);
      return;
    }

    if (file.size > MAX_FILE_BYTES) {
      setSelectedFile(null);
      setStatus("sizeError");
      // Keep the file input value cleared so user can pick again
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    setSelectedFile(file);
    setStatus(null);
  }

  function removeSelectedFile() {
    setSelectedFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      // Basic client-side size check again
      if (selectedFile && selectedFile.size > MAX_FILE_BYTES) {
        setStatus("sizeError");
        setLoading(false);
        return;
      }

      const formEl = formRef.current!;
      const formData = new FormData(formEl);

      // If file state exists but input doesn't (shouldn't happen) — add manually
      if (selectedFile && !formData.get("cv")) {
        formData.set("cv", selectedFile, selectedFile.name);
      }

      const res = await fetch("/api/talent", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        setStatus("success");
        formEl.reset();
        setOtherRole(false);
        removeSelectedFile();
      } else {
        console.error("Server error:", await res.text());
        setStatus("error");
      }
    } catch (err) {
      console.error("Fetch error:", err);
      setStatus("error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="px-4 sm:px-0 2xl:max-w-[1340px] md:max-w-[1200px] mx-auto w-full pt-20">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-black font-Inter font-bold text-3xl sm:text-[55px] leading-tight mb-12"
      >
        Sea Star Productions, Talent <br className="hidden sm:block" />
        Submission Form
        <span className="text-[#F05A28]">.</span>
      </motion.p>

      <form ref={formRef} onSubmit={handleSubmit} className="w-full md:w-full space-y-6" encType="multipart/form-data" noValidate>
        <div>
          <label className="block text-2xl font-medium font-Inter text-[#252525] mb-2">Your Name</label>
          <input name="name" type="text" className="w-full bg-[#EEF1F0] px-5 py-4 rounded-xl outline-none text-gray-700" placeholder="Full Name" required />
        </div>

        <div>
          <label className="block text-2xl font-medium font-Inter text-[#252525] mb-2">Email</label>
          <input name="email" type="email" className="w-full bg-[#EEF1F0] px-5 py-4 rounded-xl outline-none text-gray-700" placeholder="contact@test.com" required />
        </div>

        <div>
          <label className="block text-2xl font-medium font-Inter text-[#252525] mb-2">Phone Number</label>
          <input name="phone" type="text" className="w-full bg-[#EEF1F0] px-5 py-4 rounded-xl outline-none text-gray-700" placeholder="Phone Number" required />
        </div>

        <div>
          <label className="block text-2xl font-medium font-Inter text-[#252525] mb-2">Your Role</label>
          <div className="space-y-2 bg-[#EEF1F0] p-4 rounded-xl ">
            <label className="flex items-center gap-2 text-[#252525] font-medium text-xl">
              <input name="role_director" type="checkbox" className="w-4 h-4" value="Director" />
              <span>Director</span>
            </label>
            <label className="flex items-center gap-2 text-[#252525] font-medium text-xl">
              <input name="role_producer" type="checkbox" className="w-4 h-4" value="Producer" />
              <span>Producer</span>
            </label>
            <label className="flex items-center gap-2 text-[#252525] font-medium text-xl">
              <input name="role_writer" type="checkbox" className="w-4 h-4" value="Writer" />
              <span>Writer</span>
            </label>
            <label className="flex items-center gap-2 text-[#252525] font-medium text-xl">
              <input name="role_actor" type="checkbox" className="w-4 h-4" value="Actor" />
              <span>Actor</span>
            </label>
            <label className="flex items-center gap-2 text-[#252525] font-medium text-xl">
              <input name="role_crew" type="checkbox" className="w-4 h-4" value="Crew" />
              <span>Crew</span>
            </label>
            <label className="flex items-center gap-2 text-[#252525] font-medium text-xl">
              <input
                name="role_other_check"
                type="checkbox"
                className="w-4 h-4"
                onChange={(ev) => setOtherRole(ev.target.checked)}
                value="Other"
              />
              <span>Other (please specify)</span>
            </label>
          </div>
        </div>

        {otherRole && (
          <div>
            <input name="role_other_text" type="text" className="w-full bg-[#EEF1F0] px-5 py-4 rounded-xl outline-none text-gray-700" placeholder="Your role" required />
          </div>
        )}

        <div>
          <label className="block text-2xl font-medium font-Inter text-[#252525] mb-2">CV Upload</label>

          {/* Upload box */}
          <div className="flex flex-col gap-3">
            <label
              htmlFor="cv-input"
              className="w-full flex flex-col items-center gap-3 px-12 py-10 border-2 border-dashed border-[#2A2F41] rounded-xl cursor-pointer"
            >
              <FiUpload className="text-[#F05A28] text-2xl" />
              <span className="text-[#2A2F41]">Click to upload CV (PDF, DOC, DOCX - max 2MB)</span>
              {/* hidden input but with ref */}
              <input
                id="cv-input"
                ref={fileInputRef}
                name="cv"
                type="file"
                accept=".pdf,.doc,.docx"
                className="hidden"
                onChange={handleFileChange}
              />
            </label>

            {/* Show selected file name + size + remove button */}
            {selectedFile ? (
              <div className="flex items-center justify-between bg-white px-4 py-3 rounded-md border">
                <div className="text-sm text-[#2A2F41]">
                  <div className="font-medium">{selectedFile.name}</div>
                  <div className="text-xs text-gray-500">{(selectedFile.size / 1024).toFixed(0)} KB</div>
                </div>
                <button
                  type="button"
                  onClick={removeSelectedFile}
                  className="text-sm px-3 py-2 rounded-md border hover:bg-gray-50"
                >
                  Remove
                </button>
              </div>
            ) : (
              <div className="text-sm text-gray-500">No file selected</div>
            )}

            {status === "sizeError" && <div className="text-red-600 text-sm">File is too large. Max 2MB allowed.</div>}
          </div>
        </div>

        <div>
          <label className="block text-2xl font-medium font-Inter text-[#252525] mb-2">Showreel / Supporting Videos</label>
          <input name="video_link" type="text" className="w-full bg-[#EEF1F0] px-5 py-4 rounded-xl outline-none text-gray-700" placeholder="Paste your videos link here" />
          <textarea
            name="video_note"
            className="w-full bg-[#EEF1F0] overflow-hidden px-5 py-6 rounded-xl outline-none text-gray-700 mt-9 border-2 border-[#F05A28] resize-none"
            placeholder={`Paste the link to your video (30 minutes or less). Ensure the link is set to ‘Public’ or ‘Unlisted’, private \nvideos will be disqualified.`}
          />
        </div>

        <div className="space-y-3">
          <label className="block text-2xl font-medium font-Inter text-[#252525] mb-2">Social Media Handles</label>
          <textarea
            name="socials"
            className="w-full bg-[#EEF1F0] px-5 py-10 overflow-hidden rounded-xl outline-none text-gray-700 mt-5 resize-none"
            placeholder={`Instagram: @yourhandle\nFacebook: @yourhandle\nLinkedin: linkedin.com/in/yourprofile`}
          />
        </div>

        <button type="submit" disabled={loading} className="bg-[#F05A28] w-full text-white mt-5 px-10 py-4 rounded-full font-semibold hover:bg-[#d54d22] transition disabled:opacity-60">
          {loading ? "Submitting..." : "Submit Now"}
        </button>

        {status === "success" && <p className="text-green-600 pt-3">Submission received — we'll email you back shortly.</p>}
        {status === "error" && <p className="text-red-600 pt-3">Something went wrong. Try again or contact info@seastarfilm.com</p>}
        {status === "sizeError" && <p className="text-red-600 pt-3">Please upload a file smaller than 2MB.</p>}
      </form>

      <p className="mt-10 text-[#252525] font-Inter text-xl sm:text-2xl font-semibold text-center">
        For questions or support please contact <a href="mailto:info@seastarfilm.com" className="underline">info@seastarfilm.com</a>
      </p>
    </div>
  );
}
