"use client";

import { useState, ChangeEvent } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

const sampleHTML = `
<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
        font-family: Arial;
        background: #f4f4f4;
        padding: 20px;
      }
      h1 {
        color: #2563eb;
      }
      p {
        color: #333;
      }
    </style>
  </head>
  <body>
    <h1>Hello HTML Previewer 🚀</h1>
    <p>This is a live HTML preview using Next.js</p>
  </body>
</html>
`;

export default function HTMLPreviewer() {
  const [htmlCode, setHtmlCode] = useState<string>("");
  const [previewHtml, setPreviewHtml] = useState<string>("");

  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setHtmlCode(e.target.value);
  };

  const handlePreview = () => {
    setPreviewHtml(htmlCode);
  };

  const handlePasteSample = () => {
    setHtmlCode(sampleHTML);
    setPreviewHtml(sampleHTML);
  };

  return (
    <div className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-2xl font-bold text-center mb-4">
        HTML Previewer App
      </h1>

      <div className="grid md:grid-cols-2 gap-6">
        {/* HTML Input */}
        <div>
          <h2 className="font-semibold mb-2">HTML Code</h2>
          <Textarea
            value={htmlCode}
            onChange={handleChange}
            placeholder="Write your HTML here..."
            rows={15}
            className="bg-white"
          />

          <div className="flex gap-3 mt-3">
            <Button onClick={handlePreview}>Generate Preview</Button>
            <Button variant="outline" onClick={handlePasteSample}>
              Paste Sample HTML
            </Button>
          </div>
        </div>

        {/* Preview */}
        <div>
          <h2 className="font-semibold mb-2">Preview</h2>
          <div className="bg-white border rounded-md p-4 min-h-87.5 overflow-auto">
            <div
              dangerouslySetInnerHTML={{ __html: previewHtml }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
