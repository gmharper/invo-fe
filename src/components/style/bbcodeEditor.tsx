import { useEffect, useRef } from "react";

import "sceditor/src/formats/bbcode.js";
import "sceditor/src/icons/material.js";
import "@/styles/sceditor-override.css"

function BBCodeEditor({ value, onChange }:{ value:string, onChange:()=>{} }) {
  const textareaRef = useRef(null);
  const editorRef = useRef(null);

  useEffect(() => {
    if (!textareaRef.current) return;

    editorRef.current = window.sceditor.create(textareaRef.current, {
      format: "bbcode",
      icons: "material",
      style: "/sceditor.css",
      resizeEnabled: true,
      toolbar: "bold,italic,underline,strike|font,size,color|left,center,right|source",
    });

    if (!editorRef.current) return;

    // Listen for changes
    editorRef.current.bind("valuechange", () => {
      const bbcode = editorRef.current.val(value);
      onChange && onChange(bbcode);
    });

    return () => {
      editorRef.current.destroy();
    };
  }, []);

  return (
    <textarea
      ref={textareaRef}
      style={{ width:"100%", height:"100%" }}
    />
  );
};

export default BBCodeEditor
