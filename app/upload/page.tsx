"use client";
import { CldImage, CldUploadWidget } from "next-cloudinary";
import { useState } from "react";

interface ResultProps {
  public_id: string;
}
const UploadPage = () => {
  const [publicId, setPublicId] = useState("");

  return (
    <>
      {publicId && (
        <CldImage src={publicId} alt="bird" width={200} height={300} />
      )}
      <CldUploadWidget
        options={{ sources: ["local"] }}
        uploadPreset="uploadpreset1"
        onSuccess={(results) => {
          if (results.event !== "success") return;
          const info = results.info as ResultProps;
          setPublicId(info.public_id);
        }}
      >
        {({ open }) => (
          <button className="btn btn-soft" onClick={() => open()}>
            Upload
          </button>
        )}
      </CldUploadWidget>
    </>
  );
};

export default UploadPage;
